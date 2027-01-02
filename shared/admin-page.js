(function () {
      "use strict";

      var TOTAL_VOCAB = 3698;
      var CTV_COMMISSION_PCT = 25;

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

      function isAdminEmail(em) {
        var norm = String(em || "").trim().toLowerCase();
        if (!norm) return false;
        var list = (window.KET_AUTH_SETTINGS && Array.isArray(window.KET_AUTH_SETTINGS.adminEmails))
          ? window.KET_AUTH_SETTINGS.adminEmails
          : ["nguyenducthinh1128@gmail.com"];
        return list.some(function (x) { return String(x || "").trim().toLowerCase() === norm; });
      }

      function getCurrentAdminEmail() {
        var u = window.KETAuth && typeof window.KETAuth.getUser === "function" ? window.KETAuth.getUser() : null;
        return (u && u.email ? String(u.email).trim().toLowerCase() : "") || "nguyenducthinh1128@gmail.com";
      }

      function normalizeCommPct(v) {
        if (v === "" || v === null || v === undefined) return CTV_COMMISSION_PCT;
        var n = Number(v);
        if (!Number.isFinite(n)) return CTV_COMMISSION_PCT;
        return Math.min(80, Math.max(0, Math.round(n)));
      }

      function getCtvCommissionPct(email) {
        var em = String(email || "").trim().toLowerCase();
        if (!em) return CTV_COMMISSION_PCT;
        var hit = (state.ctvStaff || []).find(function (c) {
          return String(c.email || "").trim().toLowerCase() === em;
        });
        return hit ? normalizeCommPct(hit.commissionPct) : CTV_COMMISSION_PCT;
      }

      function calcOrderCommission(order, overridePct) {
        if (!order) return 0;
        if (order.commissionSettled && (Number(order.commissionAmount) > 0 || order.commissionAmount === 0)) {
          return Math.round(Number(order.commissionAmount));
        }
        var pct = overridePct != null ? normalizeCommPct(overridePct) : getCtvCommissionPct(order.reviewedBy);
        return Math.round((Number(order.amount) || 0) * pct / 100);
      }

      function isCtvApprovedOrder(order) {
        if (!order || order.status !== "approved") return false;
        if (String(order.reviewedByRole || "").toLowerCase() === "admin") return false;
        var by = String(order.reviewedBy || "").trim().toLowerCase();
        return by.indexOf("@") > 0 && !isAdminEmail(by);
      }

      function formatDateTimeVi(ms) {
        if (!ms) return "—";
        try {
          return new Intl.DateTimeFormat("vi-VN", {
            timeZone: "Asia/Ho_Chi_Minh",
            hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", year: "numeric"
          }).format(new Date(ms));
        } catch (_e) {
          var vn = new Date(ms + 7 * 3600000);
          return String(vn.getUTCDate()).padStart(2, "0") + "/" + String(vn.getUTCMonth() + 1).padStart(2, "0") + "/" + vn.getUTCFullYear();
        }
      }

      function csvCell(v) {
        var s = String(v == null ? "" : v);
        if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
        return '"' + s.replace(/"/g, '""') + '"';
      }

      function copyTextWithFeedback(btn, text, origLabel) {
        var done = function () {
          btn.textContent = "✓ Đã copy";
          setTimeout(function () { btn.textContent = origLabel; }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(fb);
        } else fb();
        function fb() {
          var ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); } catch (_e) {}
          ta.remove();
          done();
        }
      }

      var NOTIFY_KEY_STORAGE = "ket_notify_admin_key_v1";
      try { localStorage.removeItem(NOTIFY_KEY_STORAGE); } catch (_e) {}
      function saveDraftAdminKey(key) {
        var clean = String(key || "").trim();
        if (clean.length < 8) return clean;
        try { sessionStorage.setItem(NOTIFY_KEY_STORAGE, clean); } catch (_e) {}
        return clean;
      }
      function loadDraftAdminKey() {
        try {
          var saved = String(sessionStorage.getItem(NOTIFY_KEY_STORAGE) || "").trim();
          if (saved.length >= 8) return saved;
        } catch (_e) {}
        var fresh = window.KETOrderNotify ? window.KETOrderNotify.generateAdminKey() : "LMS_NDT_KEY_DEMO";
        saveDraftAdminKey(fresh);
        return fresh;
      }
      function isSafePhotoUrl(url) {
        if (typeof url !== "string" || !url) return false;
        if (/^https:\/\/(lh\d+\.googleusercontent\.com|[\w.-]+\.gstatic\.com)\//i.test(url)) return true;
        if (/^preset:[a-z0-9_-]{2,24}$/i.test(url)) return true;
        if (url.length <= 48000 && /^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(url)) return true;
        return false;
      }
      function renderAdminAvatar(photoURL, name, cls) {
        var c = cls || "u-ava";
        if (window.KETAuth && typeof window.KETAuth.renderAvatarMarkup === "function") {
          return window.KETAuth.renderAvatarMarkup(photoURL, name, c);
        }
        var p = String(photoURL || "");
        if (isSafePhotoUrl(p) && !/^preset:/i.test(p)) {
          return '<img class="' + esc(c) + '" src="' + esc(p) + '" alt="" referrerpolicy="no-referrer" />';
        }
        return '<span class="' + esc(c) + '">' + esc(String(name || "H").charAt(0).toUpperCase()) + "</span>";
      }

      var state = {
        demo: false,
        deviceLock: null,
        deviceLockVerified: false,
        deviceLockVerifyRes: null,
        _fullLoadedAt: 0,
        summary: { totalVisits: 0, uniqueBrowsers: 0, pages: {} },
        daily: [],
        learners: [],
        nickFilter: "all",
        nickSearch: "",
        transferFromUid: null,
        entitlements: {},     // { [uid]: { active, plan, grantedAt } }
        paymentRequests: [],  // [{ id, uid, email, displayName, amount, txCode, note, status, createdMs }]
        payCfg: { payMethod: "momo", bankId: "MOMO", bankName: "Ví điện tử MoMo", accountNo: "", accountName: "NGUYEN DUC THINH", momoPhone: "0876526310", momoName: "NGUYEN DUC THINH", momoEnabled: true, amount: 20000, notePrefix: "KETVIP", contactZalo: "0876526310" },
        coursePrices: window.LMSCoursePrices ? window.LMSCoursePrices.getAll() : {},
        referralCodes: window.KETReferral ? window.KETReferral.getDefaultCodes() : [],
        ctvPromoCodes: [],
        ctvStaff: [],
        ctvSettlements: [],
        commPeriod: "unpaid",
        expandedCommEmail: null,
        activeSettleCtx: null,
        notifyCfg: {
          enabled: false,
          webhookUrl: "",
          adminEmail: "nguyenducthinh1128@gmail.com",
          extraEmails: "",
          includeCtvs: true,
          notifyStudentOnApprove: true,
          adminKey: loadDraftAdminKey()
        },
        revMonth: "",
        monthlyVip: { cycleMode: "30days", entries: [] },
        leaderboardPublic: [],
        lbMonth: "",
        customTests: [],
        b2bTenants: [],
        expandedUid: null,
        activeTab: null,
        payFilter: "all",
        paySearch: "",
        selectedPayIds: Object.create(null),
        pricesSearch: "",
        sortKey: "uniqueMastered",
        sortDir: "desc"
      };

      var VALID_ADMIN_TABS = ["ops", "vip", "pricing", "ctv", "content", "system", "all"];
      var ADMIN_TAB_KEY = "lms_admin_tab_v1";

      function normalizeSearchText(str) {
        return String(str || "")
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/đ/g, "d")
          .trim();
      }

      function setTabBadgeCount(tabKey, count) {
        var el = $("tab-badge-" + tabKey);
        if (!el) return;
        var n = Math.max(0, Number(count) || 0);
        el.textContent = n > 99 ? "99+" : String(n);
        el.classList.toggle("hidden", n <= 0);
      }

      function countChangedCoursePrices() {
        var cp = window.LMSCoursePrices;
        if (!cp) return 0;
        var cat = cp.getCatalog();
        var changed = 0;
        cat.forEach(function (it) {
          var inp = document.querySelector('[data-price-input="' + it.key + '"]');
          var v = inp ? cp.normalizePrice(inp.value) : getCoursePrice(it.key);
          if (v !== null && v !== it.defaultPrice) changed++;
        });
        return changed;
      }

      function updateTabBadges() {
        var pendingPay = (state.paymentRequests || []).filter(function (r) { return r.status === "pending"; }).length;
        setTabBadgeCount("ops", pendingPay);

        var lbRows = computeAdminLeaderboardRows();
        var curYm = (window.KETAuth && window.KETAuth.getCurrentMonthKey) ? window.KETAuth.getCurrentMonthKey() : revMonthKeyFromMs(Date.now());
        var lbPeriod = state.lbMonth || curYm;
        var capAlerts = lbRows.filter(function (r) { return lbMetricsForPeriod(r, lbPeriod).captures > 0; }).length;
        setTabBadgeCount("vip", capAlerts);

        setTabBadgeCount("pricing", countChangedCoursePrices());

        var unpaidCtvOrders = (state.paymentRequests || []).filter(function (r) {
          return r && r.status === "approved" && r.reviewedByRole === "ctv" && !r.commissionSettled;
        }).length;
        setTabBadgeCount("ctv", unpaidCtvOrders);

        setTabBadgeCount("content", 0);
      }

      function resolveTabForSection(sectionId) {
        if (!sectionId) return null;
        var el = document.getElementById(sectionId);
        if (!el) return null;
        var target = el.hasAttribute("data-admin-tab") ? el : (el.closest ? el.closest("[data-admin-tab]") : null);
        if (!target) return null;
        var tab = target.getAttribute("data-admin-tab");
        return VALID_ADMIN_TABS.indexOf(tab) >= 0 ? tab : null;
      }

      function resolveInitialTab() {
        try {
          var params = new URLSearchParams(window.location.search || "");
          var qTab = String(params.get("tab") || "").trim().toLowerCase();
          if (VALID_ADMIN_TABS.indexOf(qTab) >= 0) return qTab;
        } catch (_e) {}
        if (window.location.hash && window.location.hash.length > 1) {
          var hTab = resolveTabForSection(window.location.hash.slice(1));
          if (hTab) return hTab;
        }
        if (state.demo) return "all";
        try {
          var saved = String(localStorage.getItem(ADMIN_TAB_KEY) || "").trim().toLowerCase();
          if (VALID_ADMIN_TABS.indexOf(saved) >= 0) return saved;
        } catch (_e) {}
        return "ops";
      }

      function applyAdminTab(tabId, opts) {
        var next = VALID_ADMIN_TABS.indexOf(tabId) >= 0 ? tabId : "ops";
        state.activeTab = next;
        document.querySelectorAll("[data-admin-nav-tab]").forEach(function (btn) {
          var isAct = btn.getAttribute("data-admin-nav-tab") === next;
          btn.classList.toggle("active", isAct);
          btn.setAttribute("aria-selected", isAct ? "true" : "false");
        });
        document.querySelectorAll("#dashboard-section [data-admin-tab]").forEach(function (sec) {
          var secTab = sec.getAttribute("data-admin-tab");
          var hide = next !== "all" && secTab !== next;
          sec.classList.toggle("admin-tab-hidden", hide);
        });
        var shouldSave = opts && opts.save !== undefined ? Boolean(opts.save) : (!state.demo && !(opts && opts.skipSave));
        if (shouldSave) {
          try { localStorage.setItem(ADMIN_TAB_KEY, next); } catch (_e) {}
        }
      }

      function applyPricesSearchFilter() {
        var tbody = $("course-prices-tbody");
        if (!tbody) return;
        var q = normalizeSearchText(state.pricesSearch);
        tbody.querySelectorAll("tr").forEach(function (tr) {
          if (!q) {
            tr.classList.remove("hidden");
            return;
          }
          var hay = tr.getAttribute("data-price-search-text") || normalizeSearchText(tr.textContent);
          tr.classList.toggle("hidden", hay.indexOf(q) < 0);
        });
      }

      var $ = function (id) { return document.getElementById(id); };

      function esc(s) {
        return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
      }

      var PRODUCT_META = {
        listening_vip: { label: "🎧 Listening 20k", short: "Listening VIP", cls: "vip", patch: { active: true, plan: "vip_20k" } },
        quiz_ktdl: { label: "📘 Kinh tế DL 10k", short: "Kinh tế DL", cls: "ktdl", patch: { quizKtdl: true } },
        quiz_dldl: { label: "🗺 Địa lý DL 10k", short: "Địa lý DL", cls: "dldl", patch: { quizDldl: true } },
        quiz_tourism_combo: { label: "🔥 Combo 2 môn 15k", short: "Combo 2 môn DL", cls: "combo", patch: { quizKtdl: true, quizDldl: true } },
        speaking_ta12: { label: "🗣 Speaking 1–2 10k", short: "Speaking TA 1–2", cls: "sp12", patch: { speakingTa12: true } },
        speaking_ta34: { label: "🎙 Speaking 3–4 10k", short: "Speaking TA 3–4", cls: "sp34", patch: { speakingTa34: true } },
        speaking_ta_combo: { label: "🔥 Combo Speaking 15k", short: "Combo Speaking 1–4", cls: "combo", patch: { speakingTa12: true, speakingTa34: true } },
        quiz_csvh: { label: "🏛️ Cơ sở VH VN 35k", short: "Cơ sở VH VN", cls: "csvh", patch: { quizCsvh: true } },
        toeic_300: { label: "🎯 TOEIC 0–300+ 60k", short: "TOEIC 0–300+", cls: "toeic", patch: { toeic300: true } },
        ielts_listening: { label: "🎧 IELTS Listening 60k", short: "IELTS Listening", cls: "ielts", patch: { ieltsListening: true } },
        quiz_qth: { label: "📊 Quản trị học 25k", short: "Quản trị học", cls: "qth", patch: { quizQth: true } },
        quiz_ktcb: { label: "📑 Kiểm toán CB 30k", short: "Kiểm toán CB", cls: "ktcb", patch: { quizKtcb: true } },
        quiz_ctdl: { label: "💻 CTDL&GT 20k", short: "CTDL&GT", cls: "ctdl", patch: { quizCtdl: true } },
        quiz_triet: { label: "📕 Triết học MLN 20k", short: "Triết học MLN", cls: "triet", patch: { quizTriet: true } },
        quiz_tlgt: { label: "🎭 Tâm lý & GT DL 25k", short: "Tâm lý & GT DL", cls: "tlgt", patch: { quizTlgt: true } },
        quiz_tlhdc: { label: "🧠 Tâm lý học ĐC 25k", short: "Tâm lý học ĐC", cls: "tlhdc", patch: { quizTlhdc: true } },
        quiz_pldc: { label: "⚖️ Pháp luật ĐC 25k", short: "Pháp luật ĐC", cls: "pldc", patch: { quizPldc: true } },
        priv_ctcn2_p168: { label: "🧬 CTCN Cơ thể 2 (Riêng · 20k)", short: "CTCN Cơ thể 2 (Riêng)", cls: "privctcn2", patch: { privCtcn2P168: true } },
        combo_all_vip: { label: "👑 Combo VIP Full 99k", short: "Combo VIP Full", cls: "combo", patch: { vipAll: true, active: true, plan: "combo_all_vip", quizKtdl: true, quizDldl: true, speakingTa12: true, speakingTa34: true, quizCsvh: true, toeic300: true, ieltsListening: true, quizQth: true, quizKtcb: true, quizCtdl: true, quizTriet: true, quizTlgt: true, quizTlhdc: true, quizPldc: true } },
        group_class_pack: { label: "👥 Gói Nhóm 3–5 199k", short: "Gói Nhóm 3–5 bạn", cls: "combo", patch: { vipAll: true, active: true, plan: "group_class_pack", quizKtdl: true, quizDldl: true, speakingTa12: true, speakingTa34: true, quizCsvh: true, toeic300: true, ieltsListening: true, quizQth: true, quizKtcb: true, quizCtdl: true, quizTriet: true, quizTlgt: true, quizTlhdc: true, quizPldc: true } },
        vip_all_lifetime: { label: "👑 VIP Toàn Web VV", short: "VIP Toàn Web (auto môn mới)", cls: "vip", patch: { vipAll: true, active: true, plan: "vip_all_lifetime", quizKtdl: true, quizDldl: true, speakingTa12: true, speakingTa34: true, quizCsvh: true, toeic300: true, ieltsListening: true, quizQth: true, quizKtcb: true, quizCtdl: true, quizTriet: true, quizTlgt: true, quizTlhdc: true, quizPldc: true } }
      };

      function getCoursePrice(key) {
        if (key === "priv_ctcn2_p168") return 20000;
        if (state.coursePrices && Object.prototype.hasOwnProperty.call(state.coursePrices, key)) {
          var v = Number(state.coursePrices[key]);
          if (isFinite(v) && v >= 1000 && v <= 500000) return Math.round(v);
        }
        if (window.LMSCoursePrices) return window.LMSCoursePrices.get(key);
        return 20000;
      }

      function formatShortPrice(n) {
        if (window.LMSCoursePrices) return window.LMSCoursePrices.formatShort(n);
        var v = Math.round(Number(n) || 0);
        return (v >= 1000 && v % 1000 === 0) ? ((v / 1000) + "k") : formatVnd(v);
      }

      var PRODUCT_BADGE_BASE = {
        listening_vip: "🎧 Listening",
        quiz_ktdl: "📘 Kinh tế DL",
        quiz_dldl: "🗺 Địa lý DL",
        quiz_tourism_combo: "🔥 Combo 2 môn",
        speaking_ta12: "🗣 Speaking 1–2",
        speaking_ta34: "🎙 Speaking 3–4",
        speaking_ta_combo: "🔥 Combo Speaking",
        quiz_csvh: "🏛️ Cơ sở VH VN",
        toeic_300: "🎯 TOEIC 0–300+",
        ielts_listening: "🎧 IELTS Listening",
        quiz_qth: "📊 Quản trị học",
        quiz_ktcb: "📑 Kiểm toán CB",
        quiz_ctdl: "💻 CTDL&GT",
        quiz_triet: "📕 Triết học MLN",
        quiz_tlgt: "🎭 Tâm lý & GT DL",
        quiz_tlhdc: "🧠 Tâm lý học ĐC",
        quiz_pldc: "⚖️ Pháp luật ĐC",
        priv_ctcn2_p168: "🧬 CTCN Cơ thể 2 (Riêng)",
        combo_all_vip: "👑 Combo VIP Full",
        group_class_pack: "👥 Gói Nhóm 3–5"
      };

      function getProductMeta(product) {
        var key = PRODUCT_META[product] ? product : "listening_vip";
        var base = PRODUCT_META[key];
        if (key === "vip_all_lifetime") return base;
        var priceStr = formatShortPrice(getCoursePrice(key));
        return Object.assign({}, base, {
          label: (PRODUCT_BADGE_BASE[key] || base.short) + " " + priceStr
        });
      }

      var SELECT_OPT_BASE = {
        listening_vip: "🎧 Listening VIP",
        quiz_ktdl: "📘 Kinh tế DL",
        quiz_dldl: "🗺 Địa lý DL",
        quiz_tourism_combo: "🔥 Combo 2 môn DL",
        speaking_ta12: "🗣 Speaking TA 1–2",
        speaking_ta34: "🎙 Speaking TA 3–4",
        speaking_ta_combo: "🔥 Combo Speaking 1–4",
        quiz_csvh: "🏛️ Cơ sở VH VN",
        toeic_300: "🎯 TOEIC 0–300+",
        ielts_listening: "🎧 IELTS Listening",
        quiz_qth: "📊 Quản trị học",
        quiz_ktcb: "📑 Kiểm toán CB",
        quiz_ctdl: "💻 CTDL&GT",
        quiz_triet: "📕 Triết học MLN",
        quiz_tlgt: "🎭 Tâm lý & GT DL",
        quiz_tlhdc: "🧠 Tâm lý học ĐC",
        quiz_pldc: "⚖️ Pháp luật ĐC",
        priv_ctcn2_p168: "🧬 CTCN Cơ thể 2 — Riêng tư",
        combo_all_vip: "👑 Combo VIP Trọn Bộ",
        group_class_pack: "👥 Gói Nhóm 3–5 Bạn"
      };

      var REF_SCOPE_MAP = {
        listening: { name: "Listening A1–C2", key: "listening_vip" },
        ktdl: { name: "Kinh tế DL", key: "quiz_ktdl" },
        dldl: { name: "Địa lý DL VN", key: "quiz_dldl" },
        ta12: { name: "Speaking TA 1–2", key: "speaking_ta12" },
        ta34: { name: "Speaking TA 3–4", key: "speaking_ta34" },
        csvh: { name: "Cơ sở VH VN", key: "quiz_csvh" },
        toeic300: { name: "TOEIC 0–300+", key: "toeic_300" },
        ielts_listening: { name: "IELTS Listening", key: "ielts_listening" },
        qth: { name: "Quản trị học", key: "quiz_qth" },
        ktcb: { name: "Kiểm toán CB", key: "quiz_ktcb" },
        ctdl: { name: "CTDL&GT", key: "quiz_ctdl" },
        triet: { name: "Triết học MLN", key: "quiz_triet" },
        tlgt: { name: "Tâm lý & GT DL", key: "quiz_tlgt" },
        tlhdc: { name: "Tâm lý học ĐC", key: "quiz_tlhdc" },
        pldc: { name: "Pháp luật ĐC", key: "quiz_pldc" }
      };

      function syncDynamicPriceLabels() {
        ["manual-vip-plan", "lb-top1-plan"].forEach(function (selId) {
          var sel = $(selId);
          if (!sel) return;
          Array.from(sel.options).forEach(function (opt) {
            var baseTxt = SELECT_OPT_BASE[opt.value];
            if (!baseTxt) return;
            opt.textContent = baseTxt + " (" + formatShortPrice(getCoursePrice(opt.value)) + ")";
          });
        });

        document.querySelectorAll("[data-ref-scope]").forEach(function (cb) {
          var sc = cb.getAttribute("data-ref-scope");
          var info = REF_SCOPE_MAP[sc];
          if (!info || !cb.parentElement) return;
          var lbl = cb.parentElement;
          var txt = " " + info.name + " (" + formatShortPrice(getCoursePrice(info.key)) + ")";
          var updated = false;
          for (var i = lbl.childNodes.length - 1; i >= 0; i--) {
            if (lbl.childNodes[i].nodeType === 3) {
              lbl.childNodes[i].nodeValue = txt;
              updated = true;
              break;
            }
          }
          if (!updated) lbl.appendChild(document.createTextNode(txt));
        });
      }

      function formatVnd(n) {
        return (Number(n) || 0).toLocaleString("vi-VN") + "đ";
      }

      function showBoxMsg(id, kind, text) {
        var el = $(id);
        if (!el) return;
        el.className = "banner " + kind;
        el.textContent = text;
        el.classList.remove("hidden");
      }

      function openRulesPanel() {
        $("setup-section").classList.remove("hidden");
        $("setup-warn-banner").classList.toggle("hidden", Boolean(window.KETAuth && window.KETAuth.configured));
        $("btn-hide-rules").classList.toggle("hidden", !(window.KETAuth && window.KETAuth.configured));
        $("setup-section").scrollIntoView({ behavior: "smooth", block: "start" });
      }

      function handleFirestoreErr(boxId, label, err) {
        var msg = err && err.message ? err.message : String(err);
        if (/permission|insufficient/i.test(msg)) {
          openRulesPanel();
          showBoxMsg(boxId, "err", "Thiếu quyền Firestore Rules! Hãy bấm nút 🔐 Firestore Rules ở góc trên → Copy Rules → dán vào Firebase Console → Publish rồi bấm lưu lại.");
          return;
        }
        showBoxMsg(boxId, "err", label + ": " + msg);
      }

      function dayKeyOffset(offsetDays) {
        var d = new Date();
        d.setDate(d.getDate() - offsetDays);
        try {
          return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
        } catch (_e) { return d.toISOString().slice(0, 10); }
      }

      function shortDay(key) {
        var p = String(key || "").split("-");
        return p.length === 3 ? p[2] + "/" + p[1] : key;
      }

      function tsToMs(v) {
        if (!v) return 0;
        if (typeof v === "number") return v;
        if (typeof v.toMillis === "function") return v.toMillis();
        if (v.seconds) return v.seconds * 1000;
        var parsed = Date.parse(String(v));
        return isNaN(parsed) ? 0 : parsed;
      }

      function formatAgo(ms) {
        if (!ms) return "Chưa rõ";
        var min = Math.floor(Math.max(0, Date.now() - ms) / 60000);
        if (min < 1) return "Vừa xong";
        if (min < 60) return min + " phút trước";
        var hr = Math.floor(min / 60);
        if (hr < 24) return hr + " giờ trước";
        return Math.floor(hr / 24) + " ngày trước";
      }

      function buildDemoData() {
        var counts = [4, 7, 12, 9, 15, 18, 14, 21, 19, 26, 22, 31, 28, 38];
        var daily = [];
        var total = 0;
        for (var i = 13; i >= 0; i--) {
          var c = counts[13 - i];
          total += c;
          daily.push({ date: dayKeyOffset(i), total: c, uniqueBrowsers: Math.max(1, Math.round(c * 0.58)) });
        }
        var now = Date.now();
        return {
          summary: {
            totalVisits: total,
            uniqueBrowsers: 129,
            pages: { hub: 96, "ket-krunker": 88, "ket-fire": 49, "ket-play": 29, "listening-tests": 44, "quiz-ktdl": 31, "quiz-dldl": 27, "speaking-ta12": 21, "speaking-ta34": 18 }
          },
          daily: daily,
          learners: [
            {
              uid: "demo-1", displayName: "Nguyễn Minh Anh", email: "minhanh.demo@gmail.com",
              uniqueMastered: 642, lastPage: "quiz-ktdl", lastSeenMs: now - 14 * 60000,
              ketPlay: { mastered: 420, score: 12850, bestStreak: 27, mistakes: 11 },
              ketFire: { mastered: 310, kills: 84, headshots: 39, booyahs: 6, mistakes: 7 },
              ketKrunker: { mastered: 270, kr: 5400, totalKills: 92, totalHs: 31, matches: 9, passedCount: 20, batchCount: 30 },
              ketListening: { testsCompleted: 4, avgAccuracy: 78, totalAttempts: 5, weakestSkill: "distractor", freeDone: 2 },
              quizKtdl: { mastered: 68, wrong: 7, bestAvg: 84, attempts: 3 },
              quizDldl: { mastered: 54, wrong: 9, bestAvg: 79, attempts: 2 },
              speakingTa12: { learned: 12, bookmarked: 4 },
              speakingTa34: { learned: 9, bookmarked: 2 },
              referralCode: "DAIHOCHALONGUHL"
            },
            {
              uid: "demo-2", displayName: "Trần Quốc Bảo", email: "quocbao.demo@gmail.com",
              uniqueMastered: 390, lastPage: "listening-tests", lastSeenMs: now - 90 * 60000,
              ketPlay: { mastered: 210, score: 6320, bestStreak: 16, mistakes: 14 },
              ketFire: { mastered: 265, kills: 61, headshots: 24, booyahs: 4, mistakes: 10 },
              ketKrunker: { mastered: 150, kr: 2800, totalKills: 48, totalHs: 14, matches: 5, passedCount: 10, batchCount: 30 },
              ketListening: { testsCompleted: 2, avgAccuracy: 67, totalAttempts: 2, weakestSkill: "paraphrase", freeDone: 2 },
              quizKtdl: { mastered: 42, wrong: 6, bestAvg: 72, attempts: 2 },
              quizDldl: { mastered: 0, wrong: 0, bestAvg: 0, attempts: 0 },
              speakingTa12: { learned: 5, bookmarked: 1 },
              speakingTa34: { learned: 3, bookmarked: 0 }
            },
            {
              uid: "demo-3", displayName: "Lê Thu Hà", email: "thuha.demo@gmail.com",
              uniqueMastered: 915, lastPage: "ket-play", lastSeenMs: now - 26 * 3600000,
              ketPlay: { mastered: 871, score: 24100, bestStreak: 44, mistakes: 5 },
              ketFire: { mastered: 190, kills: 29, headshots: 11, booyahs: 2, mistakes: 4 },
              ketKrunker: { mastered: 120, kr: 2100, totalKills: 30, totalHs: 8, matches: 4, passedCount: 30, batchCount: 30 },
              ketListening: { testsCompleted: 6, avgAccuracy: 88, totalAttempts: 7, weakestSkill: "inference", freeDone: 2 },
              quizKtdl: { mastered: 110, wrong: 4, bestAvg: 91, attempts: 5 },
              quizDldl: { mastered: 88, wrong: 5, bestAvg: 86, attempts: 4 },
              speakingTa12: { learned: 32, bookmarked: 8 },
              speakingTa34: { learned: 28, bookmarked: 6 }
            },
            {
              uid: "demo-nick-1", authProvider: "nickname", nickname: "Minh Quân 2K6", usernameSlug: "minhquan2k6",
              displayName: "Minh Quân 2K6", email: "minhquan2k6@nick.lmsndt.local", linkedEmail: "",
              photoURL: "preset:cat", themeAccent: "emerald", recoveryHint: "7K2P", disabled: false,
              uniqueMastered: 120, lastPage: "quiz-csvh", createdAtMs: now - 5 * 86400000, lastSeenMs: now - 25 * 60000,
              rawJson: JSON.stringify({ ketPlay: { mastered: 120 } }),
              ketPlay: { mastered: 120, score: 3100, bestStreak: 11, mistakes: 4 }
            },
            {
              uid: "demo-nick-2", authProvider: "nickname", nickname: "Linh Chi", usernameSlug: "linhchi",
              displayName: "Linh Chi", email: "linhchi@nick.lmsndt.local", linkedEmail: "linhchi.nick@gmail.com",
              photoURL: "preset:owl", themeAccent: "cobalt", recoveryHint: "4M9X", disabled: false,
              uniqueMastered: 45, lastPage: "hub", createdAtMs: now - 2 * 86400000, lastSeenMs: now - 10 * 60000,
              ketPlay: { mastered: 45, score: 920, bestStreak: 6, mistakes: 2 }
            }
          ],
          entitlements: {
            "demo-3": { active: true, plan: "vip_20k", quizKtdl: true, quizDldl: false, speakingTa12: true, speakingTa34: false },
            "demo-nick-1": { quizCsvh: true, plan: "csvh_35k" }
          },
          paymentRequests: [
            { id: "req-demo-sp-combo", uid: "demo-2", displayName: "Trần Quốc Bảo", email: "quocbao.demo@gmail.com", product: "speaking_ta_combo", productLabel: "Combo Full Speaking TA 1–4", txCode: "COMBOTA DEMO02", amount: 15000, note: "[MoMo] Chuyển MoMo combo Speaking 15k", proofImage: window.KETProof ? window.KETProof.makeDemoReceiptDataUrl({ txCode: "COMBOTA DEMO02", amount: 15000, displayName: "Trần Quốc Bảo", bank: "Ví MoMo", time: "Hôm nay · 10:12" }) : "", status: "pending", createdMs: now - 2 * 60000 },
            { id: "req-demo-combo", uid: "demo-1", displayName: "Nguyễn Minh Anh", email: "minhanh.demo@gmail.com", product: "quiz_tourism_combo", productLabel: "Combo Full 2 môn Du lịch (285 câu)", txCode: "COMBODL DEMO01", amount: 15000, note: "[MoMo] Em chuyển MoMo combo 2 môn 15k ạ", proofImage: window.KETProof ? window.KETProof.makeDemoReceiptDataUrl({ txCode: "COMBODL DEMO01", amount: 15000, displayName: "Nguyễn Minh Anh", bank: "Ví MoMo", time: "Hôm nay · 10:08" }) : "", status: "pending", createdMs: now - 4 * 60000 },
            { id: "req-demo-ktdl", uid: "demo-2", displayName: "Trần Quốc Bảo", email: "quocbao.demo@gmail.com", product: "quiz_ktdl", productLabel: "Mở Full Kinh tế Du lịch (150 câu)", txCode: "KTDL DEMO02", amount: 10000, note: "[MoMo] MoMo 10k lúc 09:20", proofImage: window.KETProof ? window.KETProof.makeDemoReceiptDataUrl({ txCode: "KTDL DEMO02", amount: 10000, displayName: "Trần Quốc Bảo", bank: "Ví MoMo", time: "Hôm nay · 09:20" }) : "", status: "pending", createdMs: now - 11 * 60000 },
            { id: "req-demo-2", uid: "demo-3", displayName: "Lê Thu Hà", email: "thuha.demo@gmail.com", product: "listening_vip", productLabel: "Listening VIP (20k)", txCode: "KETVIP DEMO03", amount: 20000, note: "[MoMo] Chuyển từ Ví MoMo", proofImage: window.KETProof ? window.KETProof.makeDemoReceiptDataUrl({ txCode: "KETVIP DEMO03", amount: 20000, displayName: "Lê Thu Hà", bank: "Ví MoMo", time: "2 ngày trước" }) : "", status: "approved", createdMs: now - 2 * 86400000 },
            { id: "req-demo-hist1", uid: "demo-1", displayName: "Nguyễn Minh Anh", email: "minhanh.demo@gmail.com", product: "quiz_tourism_combo", productLabel: "Combo 2 môn DL (15k)", txCode: "COMBODL DEMO01 CTV20", referralCode: "CTV20", amount: 15000, note: "[MoMo] Đã duyệt qua CTV", proofImage: window.KETProof ? window.KETProof.makeDemoReceiptDataUrl({ txCode: "COMBODL DEMO01 CTV20", amount: 15000, displayName: "Nguyễn Minh Anh", bank: "Ví MoMo", time: "3 ngày trước" }) : "", status: "approved", createdMs: now - 3 * 86400000, reviewedMs: now - 3 * 86400000, reviewedBy: "ctv.demo@gmail.com", reviewedByRole: "ctv", commissionSettled: false },
            { id: "req-demo-hist2", uid: "demo-2", displayName: "Trần Quốc Bảo", email: "quocbao.demo@gmail.com", product: "quiz_ktdl", productLabel: "Kinh tế DL (10k)", txCode: "KTDL DEMO02 UHL50", referralCode: "UHL50", amount: 10000, note: "Đơn tháng trước", status: "approved", createdMs: (function () { var vn = new Date(now + 7 * 3600000); return Date.UTC(vn.getUTCFullYear(), vn.getUTCMonth() - 1, 15, 5, 0, 0); })(), reviewedMs: (function () { var vn = new Date(now + 7 * 3600000); return Date.UTC(vn.getUTCFullYear(), vn.getUTCMonth() - 1, 15, 5, 0, 0); })(), reviewedBy: "admin" }
          ],
          payCfg: { payMethod: "momo", bankId: "MOMO", bankName: "Ví điện tử MoMo", accountNo: "", accountName: "NGUYEN DUC THINH", momoPhone: "0876526310", momoName: "NGUYEN DUC THINH", momoEnabled: true, amount: 20000, notePrefix: "KETVIP", contactZalo: "Zalo 0876526310" },
          referralCodes: [
            { code: "DAIHOCHALONGUHL", type: "free", discountPct: 100, scopes: ["listening"], active: true, note: "Sinh viên Đại học Hạ Long (UHL) — Mở FREE 100% Listening A1–C2" },
            { code: "UHL50", type: "discount", discountPct: 50, scopes: ["ktdl", "dldl", "ta12", "ta34"], active: true, note: "Giảm 50% cho 4 môn Đại học" }
          ],
          ctvPromoCodes: [],
          ctvStaff: [
            { email: "ctv.demo@gmail.com", name: "Trần Lan Anh", refCode: "CTV20", promoCode: "CTV20", commissionPct: 25, active: true, payoutBankId: "MB", payoutBankName: "MBBank", payoutAccNo: "0912345678", payoutAccName: "TRAN LAN ANH" }
          ],
          ctvSettlements: [],
          notifyCfg: {
            enabled: false,
            webhookUrl: "",
            adminEmail: "nguyenducthinh1128@gmail.com",
            extraEmails: "",
            includeCtvs: true,
            notifyStudentOnApprove: true,
            adminKey: loadDraftAdminKey()
          },
          monthlyVip: {
            cycleMode: "30days",
            entries: [
              {
                email: "minhanh.demo@gmail.com",
                hash: window.KETMonthlyVip ? window.KETMonthlyVip.hashEmail("minhanh.demo@gmail.com") : "",
                grantedAt: now - 8 * 86400000,
                expiresAt: now + 22 * 86400000,
                note: "SV lớp Du lịch K10"
              },
              {
                email: "expired.demo@gmail.com",
                hash: window.KETMonthlyVip ? window.KETMonthlyVip.hashEmail("expired.demo@gmail.com") : "",
                grantedAt: now - 35 * 86400000,
                expiresAt: now - 5 * 86400000,
                note: "Đợt tháng trước"
              }
            ]
          },
          customTests: [
            { id: "a2-custom-1", level: "A2", index: 6, free: false, title: "Weekend Museum Tour (Đề mẫu Admin)", topic: "Culture & Travel", durationMin: 10, parts: [{ num: 1, questions: [{}] }] }
          ],
          deviceLock: {
            locked: true,
            devices: [
              { slot: 1, deviceId: "demo_pc_win", label: "PC Windows (Máy chính)", osFamily: "windows", uaSummary: "Windows PC · Chrome · 1920×1080", publicKeyJwk: { kty: "EC", crv: "P-256", x: "demo", y: "demo" }, webauthnCredId: "demo_wh", addedAtMs: now - 3 * 86400000, lastSeenMs: now - 5 * 60000 },
              { slot: 2, deviceId: "demo_xsmax", label: "iPhone XS Max", osFamily: "ios", uaSummary: "iPhone (iOS) · Safari · 414×896", publicKeyJwk: { kty: "EC", crv: "P-256", x: "demo2", y: "demo2" }, webauthnCredId: "demo_fi", addedAtMs: now - 2 * 86400000, lastSeenMs: now - 42 * 60000 }
            ],
            pairing: null,
            recoveryHash: "demo_hash",
            blockedAttempts: [
              { atMs: now - 2 * 3600000, page: "admin", uaSummary: "Android · Chrome · 390×844", osFamily: "android", deviceIdHint: "none" }
            ],
            updatedAtMs: now - 5 * 60000
          },
          leaderboardPublic: (function () {
            var curYm = window.KETAuth && window.KETAuth.getCurrentMonthKey ? window.KETAuth.getCurrentMonthKey() : revMonthKeyFromMs(now);
            var prevYm = revShiftMonth(curYm, -1);
            var mk = function (cObj, pObj) { var o = {}; if (pObj) o[prevYm] = pObj; if (cObj) o[curYm] = cObj; return o; };
            return [
              { uid: "demo-3", displayName: "Lê Thu Hà", visitCount: 28, studyPoints: 2490, activeDays: 18, activeMonths: 2, lastMonth: curYm, totalMastered: 1179, lastSeenMs: now - 26 * 3600000, lastStudyMs: now - 26 * 3600000, captureCount: 0, captureRecordCount: 0, captureShotCount: 0, capturePrintCount: 0, top1PrizeGranted: false, monthlyStats: mk({ points: 1620, mastered: 720, visits: 18, activeDays: 12, captures: 0, rec: 0, shot: 0, prt: 0 }, { points: 870, mastered: 459, visits: 10, activeDays: 6, captures: 0, rec: 0, shot: 0, prt: 0 }) },
              { uid: "demo-1", displayName: "Nguyễn Minh Anh", visitCount: 19, studyPoints: 1820, activeDays: 12, activeMonths: 2, lastMonth: curYm, totalMastered: 789, lastSeenMs: now - 14 * 60000, lastStudyMs: now - 14 * 60000, captureCount: 0, captureRecordCount: 0, captureShotCount: 0, capturePrintCount: 0, top1PrizeGranted: false, monthlyStats: mk({ points: 1120, mastered: 489, visits: 12, activeDays: 8, captures: 0, rec: 0, shot: 0, prt: 0 }, { points: 700, mastered: 300, visits: 7, activeDays: 4, captures: 0, rec: 0, shot: 0, prt: 0 }) },
              { uid: "demo-2", displayName: "Trần Quốc Bảo", visitCount: 9, studyPoints: 980, activeDays: 6, activeMonths: 1, lastMonth: curYm, totalMastered: 442, lastSeenMs: now - 90 * 60000, lastStudyMs: now - 90 * 60000, captureCount: 3, captureRecordCount: 1, captureShotCount: 2, capturePrintCount: 0, lastCaptureMs: now - 35 * 60000, lastCaptureType: "screen_record", lastCapturePage: "quiz-csvh", top1PrizeGranted: false, monthlyStats: mk({ points: 980, mastered: 442, visits: 9, activeDays: 6, captures: 3, rec: 1, shot: 2, prt: 0 }, null) }
            ];
          })()
        };
      }

      var didHashScroll = false;
      function renderDashboard(opts) {
        var isSilent = Boolean(opts && opts.silent);
        $("dashboard-section").classList.remove("hidden");
        $("btn-export-csv").classList.remove("hidden");
        $("demo-banner").classList.toggle("hidden", !state.demo);
        if (!state.activeTab) {
          applyAdminTab(resolveInitialTab(), { skipSave: true });
        } else {
          applyAdminTab(state.activeTab, { skipSave: true });
        }
        if (!didHashScroll && window.location.hash && window.location.hash.length > 1) {
          var hId = window.location.hash.slice(1);
          var hEl = document.getElementById(hId);
          if (hEl) {
            var hTab = resolveTabForSection(hId);
            if (hTab && state.activeTab !== "all" && state.activeTab !== hTab) {
              applyAdminTab(hTab, { skipSave: true });
            }
            didHashScroll = true;
            setTimeout(function () { hEl.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
          }
        }

        var s = state.summary || {};
        $("kpi-total-visits").textContent = (Number(s.totalVisits) || 0).toLocaleString("vi-VN");
        $("kpi-unique-browsers").textContent = (Number(s.uniqueBrowsers) || 0).toLocaleString("vi-VN");

        var pages = s.pages || {};
        var pageLabels = { hub: "Hub", "toeic-300": "TOEIC 0–300+", "ielts-listening": "IELTS Listening", "ket-krunker": "Krunker", "ket-fire": "KET FIRE", "ket-play": "KET Play", "listening-tests": "Listening", "quiz-ktdl": "KT Du lịch", "quiz-dldl": "ĐL Du lịch", "speaking-ta12": "Speaking 1–2", "speaking-ta34": "Speaking 3–4", "quiz-csvh": "Cơ sở VH", "quiz-qth": "Quản trị học", "quiz-ktcb": "Kiểm toán CB", "quiz-ctdl": "CTDL&GT", "quiz-triet": "Triết học MLN", "quiz-tlgt": "Tâm lý & GT DL", "quiz-tlhdc": "Tâm lý học ĐC", "quiz-pldc": "Pháp luật ĐC", "priv-ctcn2": "CTCN2 (Riêng)" };
        var pageKeys = Object.keys(pageLabels);
        var fullPagesTitle = pageKeys.map(function (k) { return pageLabels[k] + ": " + (Number(pages[k]) || 0); }).join(" · ");
        var nonZeroPages = pageKeys
          .map(function (k) { return { k: k, label: pageLabels[k], cnt: Number(pages[k]) || 0 }; })
          .filter(function (x) { return x.cnt > 0; })
          .sort(function (a, b) { return b.cnt - a.cnt; });
        var chipHtml = "";
        if (nonZeroPages.length) {
          chipHtml = nonZeroPages.slice(0, 4).map(function (x) {
            return '<span class="pchip" title="' + esc(fullPagesTitle) + '">' + esc(x.label) + ": " + x.cnt + "</span>";
          }).join("");
          if (nonZeroPages.length > 4) {
            chipHtml += '<span class="pchip" title="' + esc(fullPagesTitle) + '">+' + (nonZeroPages.length - 4) + " trang</span>";
          }
        } else {
          chipHtml = ["hub", "listening-tests", "quiz-csvh"].map(function (k) {
            return '<span class="pchip" title="' + esc(fullPagesTitle) + '">' + esc(pageLabels[k]) + ": 0</span>";
          }).join("");
        }
        $("kpi-page-chips").innerHTML = chipHtml;

        var todayKey = dayKeyOffset(0);
        var todayRow = state.daily.find(function (d) { return d.date === todayKey; });
        $("kpi-today-visits").textContent = (todayRow ? Number(todayRow.total) || 0 : 0).toLocaleString("vi-VN");
        $("kpi-today-date").textContent = "Ngày " + shortDay(todayKey) + " (giờ VN)";

        var learners = state.learners || [];
        var active7 = learners.filter(function (u) { return u.lastSeenMs && (Date.now() - u.lastSeenMs) <= 7 * 86400000; }).length;
        var entIds = Object.keys(state.entitlements);
        var ltVip = entIds.filter(function (uid) { return state.entitlements[uid] && state.entitlements[uid].active; }).length;
        var ktVip = entIds.filter(function (uid) { return state.entitlements[uid] && state.entitlements[uid].quizKtdl; }).length;
        var dlVip = entIds.filter(function (uid) { return state.entitlements[uid] && state.entitlements[uid].quizDldl; }).length;
        var s12Vip = entIds.filter(function (uid) { return state.entitlements[uid] && state.entitlements[uid].speakingTa12; }).length;
        var s34Vip = entIds.filter(function (uid) { return state.entitlements[uid] && state.entitlements[uid].speakingTa34; }).length;
        var csvhVip = entIds.filter(function (uid) { return state.entitlements[uid] && state.entitlements[uid].quizCsvh; }).length;
        var t3Vip = entIds.filter(function (uid) { return state.entitlements[uid] && state.entitlements[uid].toeic300; }).length;
        var ilVip = entIds.filter(function (uid) { return state.entitlements[uid] && state.entitlements[uid].ieltsListening; }).length;
        var qthVip = entIds.filter(function (uid) { return state.entitlements[uid] && state.entitlements[uid].quizQth; }).length;
        var ktcbVip = entIds.filter(function (uid) { return state.entitlements[uid] && state.entitlements[uid].quizKtcb; }).length;
        var ctdlVip = entIds.filter(function (uid) { return state.entitlements[uid] && state.entitlements[uid].quizCtdl; }).length;
        var trietVip = entIds.filter(function (uid) { return state.entitlements[uid] && state.entitlements[uid].quizTriet; }).length;
        var tlgtVip = entIds.filter(function (uid) { return state.entitlements[uid] && state.entitlements[uid].quizTlgt; }).length;
        var tlhdcVip = entIds.filter(function (uid) { return state.entitlements[uid] && state.entitlements[uid].quizTlhdc; }).length;
        var pldcVip = entIds.filter(function (uid) { return state.entitlements[uid] && state.entitlements[uid].quizPldc; }).length;
        var vipUserCount = entIds.filter(function (uid) {
          var e = state.entitlements[uid];
          return Boolean(e && (e.active || e.quizKtdl || e.quizDldl || e.speakingTa12 || e.speakingTa34 || e.quizCsvh || e.toeic300 || e.ieltsListening || e.quizQth || e.quizKtcb || e.quizCtdl || e.quizTriet || e.quizTlgt || e.quizTlhdc || e.quizPldc || e.vipAll || e.allLifetime));
        }).length;
        var mvActiveCount = getActiveMonthlyVipEntries().length;
        var fullVipTitle = "7n: " + active7 + " · LT:" + ltVip + " KT:" + ktVip + " ĐL:" + dlVip + " S12:" + s12Vip + " S34:" + s34Vip + " VH:" + csvhVip + " T3:" + t3Vip + " IL:" + ilVip + " QT:" + qthVip + " KT2:" + ktcbVip + " CT:" + ctdlVip + " TR:" + trietVip + " TL:" + tlgtVip + " TLĐC:" + tlhdcVip + " PLĐC:" + pldcVip + " · VIP tháng:" + mvActiveCount;
        $("kpi-learners").textContent = learners.length.toLocaleString("vi-VN");
        $("kpi-active-sub").textContent = "Hoạt động 7 ngày: " + active7 + " · Đã mở VIP: " + vipUserCount + " · VIP tháng:" + mvActiveCount;
        $("kpi-active-sub").setAttribute("title", fullVipTitle);

        var pendingPay = state.paymentRequests.filter(function (r) { return r.status === "pending"; }).length;
        $("kpi-pending-pay").textContent = pendingPay.toLocaleString("vi-VN");
        var avg = learners.length ? Math.round(learners.reduce(function (sum, u) { return sum + (Number(u.uniqueMastered) || 0); }, 0) / learners.length) : 0;
        $("kpi-avg-sub").textContent = "TB từ thuộc: " + avg + " (" + ((avg / TOTAL_VOCAB) * 100).toFixed(1) + "%)";

        renderChart(todayKey);
        syncDynamicPriceLabels();
        renderRevenue();
        renderPayments();
        renderMonthlyVip();
        if (!isSilent) renderCoursePrices();
        if (!isSilent) fillQrForm();
        renderReferrals();
        renderCtvStaff();
        renderCtvCommission();
        if (!isSilent) fillNotifyForm();
        renderNotifyPanel();
        renderBroadcastPanel();
        renderLeaderboardAdmin();
        renderNickAccounts();
        renderTable();
        renderB2bTenants();
        renderCustomTests();
        renderDeviceLockSection();
        updateTabBadges();
      }

      var B2B_PLAN_LABELS = {
        starter_199k: { label: "Starter · 199k/tháng", max: 30 },
        pro_299k: { label: "Pro · 299k/tháng", max: 80 },
        setup_2500k: { label: "Setup · 2,5 triệu", max: 100 }
      };
      var B2B_ACCENT_HEX = {
        crimson: "#9B1C2C", emerald: "#047857", cobalt: "#1D4ED8",
        violet: "#6D28D9", amber: "#B45309", plum: "#9D174D"
      };

      function getDemoB2bTenants() {
        return [
          { slug: "demo-class", name: "Lớp IELTS & Tiếng Anh Cô Minh Anh", ownerEmail: "minhanh.demo@gmail.com", accent: "crimson", plan: "starter_199k", maxStudents: 30, active: true, tuitionVnd: 199000 },
          { slug: "demo-other", name: "Lớp Toán & Tư Duy Thầy Hải", ownerEmail: "thayhai.demo@gmail.com", accent: "cobalt", plan: "pro_299k", maxStudents: 40, active: true, tuitionVnd: 250000 }
        ];
      }

      function renderB2bTenants() {
        var tbody = $("b2b-tenants-tbody");
        if (!tbody) return;
        var list = Array.isArray(state.b2bTenants) ? state.b2bTenants : [];
        if ($("b2b-count-lbl")) {
          var activeCnt = list.filter(function (t) { return t && t.active !== false; }).length;
          $("b2b-count-lbl").textContent = list.length + " lớp B2B (" + activeCnt + " đang mở) · tạo lớp mới dưới 2 phút";
        }
        if (!list.length) {
          tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:1rem;">Chưa có lớp B2B nào. Nhập slug, tên lớp, Gmail giáo viên ở form trên để tạo nhanh.</td></tr>';
          return;
        }
        var base = getSiteBaseUrl();
        tbody.innerHTML = list.map(function (t) {
          var sl = String(t.slug || "").trim().toLowerCase();
          var planInfo = B2B_PLAN_LABELS[t.plan] || { label: t.plan || "starter_199k", max: 30 };
          var accentHex = B2B_ACCENT_HEX[t.accent] || "#9B1C2C";
          var isOn = t.active !== false;
          var classUrl = "./class.html?t=" + encodeURIComponent(sl);
          var teacherUrl = "./teacher.html?t=" + encodeURIComponent(sl) + (state.demo && (sl === "demo-class" || sl === "demo-other") ? "&demo=1" : "");
          var fullClassUrl = base + "class.html?t=" + encodeURIComponent(sl);
          return '<tr>' +
            '<td><strong><span class="b2b-accent-dot" style="background:' + esc(accentHex) + '"></span>' + esc(t.name || sl) + '</strong><br><small style="color:var(--muted);"><code>?t=' + esc(sl) + '</code></small></td>' +
            '<td>' + esc(t.ownerEmail || "—") + '</td>' +
            '<td>' + esc(planInfo.label) + '<br><small style="color:var(--muted);">Tối đa ' + (Number(t.maxStudents) || planInfo.max) + ' HV</small></td>' +
            '<td><span class="badge ' + (isOn ? "b2b-on" : "b2b-off") + '">' + (isOn ? "✓ Đang mở" : "⛔ Tạm khóa") + '</span></td>' +
            '<td><div class="b2b-actions">' +
              '<a class="btn xs" href="' + esc(classUrl) + '" target="_blank" rel="noopener noreferrer">↗ Lớp</a>' +
              '<a class="btn xs" href="' + esc(teacherUrl) + '" target="_blank" rel="noopener noreferrer">⚙ GV</a>' +
              '<button type="button" class="btn xs" data-b2b-copy="' + esc(fullClassUrl) + '">📋 Copy</button>' +
              '<button type="button" class="btn xs" data-b2b-toggle="' + esc(sl) + '" data-next="' + (isOn ? "0" : "1") + '">' + (isOn ? "Tạm khóa" : "Mở lại") + '</button>' +
              '<button type="button" class="btn xs red" data-b2b-del="' + esc(sl) + '">Xóa</button>' +
            '</div></td>' +
          '</tr>';
        }).join("");

        tbody.querySelectorAll("[data-b2b-copy]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            copyTextWithFeedback(btn, btn.getAttribute("data-b2b-copy") || "", "📋 Copy");
          });
        });
        tbody.querySelectorAll("[data-b2b-toggle]").forEach(function (btn) {
          btn.addEventListener("click", async function () {
            var sl = btn.getAttribute("data-b2b-toggle");
            var nextOn = btn.getAttribute("data-next") === "1";
            if (!sl) return;
            if (state.demo) {
              var hit = state.b2bTenants.find(function (x) { return x.slug === sl; });
              if (hit) hit.active = nextOn;
              renderB2bTenants();
              showBoxMsg("b2b-msg", "ok", "✓ (Demo) Đã " + (nextOn ? "mở lại" : "tạm khóa") + " lớp " + sl + ".");
              return;
            }
            try {
              if (!window.LMSTenantCore || typeof window.LMSTenantCore.adminToggleTenant !== "function") {
                throw new Error("Thiếu module shared/tenant-core.js");
              }
              await window.LMSTenantCore.adminToggleTenant(sl, nextOn);
              var hitLive = state.b2bTenants.find(function (x) { return x.slug === sl; });
              if (hitLive) hitLive.active = nextOn;
              renderB2bTenants();
              showBoxMsg("b2b-msg", "ok", "✓ Đã " + (nextOn ? "mở lại" : "tạm khóa") + " lớp " + sl + ".");
            } catch (err) {
              handleFirestoreErr("b2b-msg", "Lỗi cập nhật lớp B2B", err);
            }
          });
        });
        tbody.querySelectorAll("[data-b2b-del]").forEach(function (btn) {
          btn.addEventListener("click", async function () {
            var sl = btn.getAttribute("data-b2b-del");
            if (!sl) return;
            if (!window.confirm("Xóa lớp B2B '" + sl + "'? (Học viên sẽ không vào được nữa.)")) return;
            if (state.demo) {
              state.b2bTenants = state.b2bTenants.filter(function (x) { return x.slug !== sl; });
              renderB2bTenants();
              showBoxMsg("b2b-msg", "ok", "✓ (Demo) Đã xóa lớp " + sl + ".");
              return;
            }
            try {
              if (!window.LMSTenantCore || typeof window.LMSTenantCore.adminDeleteTenant !== "function") {
                throw new Error("Thiếu module shared/tenant-core.js");
              }
              await window.LMSTenantCore.adminDeleteTenant(sl);
              state.b2bTenants = state.b2bTenants.filter(function (x) { return x.slug !== sl; });
              renderB2bTenants();
              showBoxMsg("b2b-msg", "ok", "✓ Đã xóa lớp " + sl + ".");
            } catch (err) {
              handleFirestoreErr("b2b-msg", "Lỗi xóa lớp B2B", err);
            }
          });
        });
      }

      if ($("b2b-plan")) {
        $("b2b-plan").addEventListener("change", function () {
          var p = B2B_PLAN_LABELS[$("b2b-plan").value];
          if (p && $("b2b-max-students")) $("b2b-max-students").value = String(p.max);
        });
      }
      if ($("btn-b2b-create")) {
        $("btn-b2b-create").addEventListener("click", async function () {
          var rawSlug = $("b2b-slug") ? $("b2b-slug").value : "";
          var slug = window.LMSTenantCore && typeof window.LMSTenantCore.normalizeSlug === "function"
            ? window.LMSTenantCore.normalizeSlug(rawSlug)
            : String(rawSlug || "").trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "");
          var name = $("b2b-name") ? $("b2b-name").value.trim() : "";
          var ownerEmail = $("b2b-owner-email") ? $("b2b-owner-email").value.trim().toLowerCase() : "";
          var accent = $("b2b-accent") ? $("b2b-accent").value : "crimson";
          var plan = $("b2b-plan") ? $("b2b-plan").value : "starter_199k";
          var maxStudents = Math.max(5, Math.min(500, Math.round(Number($("b2b-max-students") ? $("b2b-max-students").value : 30) || 30)));
          if (!/^[a-z0-9-]{3,40}$/.test(slug)) {
            showBoxMsg("b2b-msg", "err", "Slug không hợp lệ. Chỉ dùng 3–40 ký tự a–z, 0–9 và gạch ngang (VD: co-lan-ielts).");
            return;
          }
          if (!name) {
            showBoxMsg("b2b-msg", "err", "Vui lòng nhập Tên lớp học.");
            return;
          }
          if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(ownerEmail)) {
            showBoxMsg("b2b-msg", "err", "Vui lòng nhập Gmail giáo viên chủ lớp hợp lệ.");
            return;
          }
          var doc = {
            slug: slug,
            name: name.slice(0, 80),
            tagline: "Lớp học trực tuyến · Ôn tập & Thi thử",
            logoUrl: "",
            accent: accent,
            ownerEmail: ownerEmail,
            plan: plan,
            maxStudents: maxStudents,
            active: true,
            freePreviewCount: 5,
            notice: "",
            bankId: "",
            bankAccNo: "",
            bankAccName: "",
            tuitionVnd: plan === "pro_299k" ? 299000 : (plan === "setup_2500k" ? 2500000 : 199000)
          };
          if (state.demo) {
            var idx = state.b2bTenants.findIndex(function (x) { return x.slug === slug; });
            if (idx >= 0) state.b2bTenants[idx] = doc;
            else state.b2bTenants.unshift(doc);
            renderB2bTenants();
            if ($("b2b-slug")) $("b2b-slug").value = "";
            if ($("b2b-name")) $("b2b-name").value = "";
            if ($("b2b-owner-email")) $("b2b-owner-email").value = "";
            showBoxMsg("b2b-msg", "ok", "✓ (Demo) Đã tạo lớp B2B '" + doc.name + "' (class.html?t=" + slug + ").");
            return;
          }
          try {
            if (!window.LMSTenantCore || typeof window.LMSTenantCore.createTenant !== "function") {
              throw new Error("Thiếu module shared/tenant-core.js");
            }
            await window.LMSTenantCore.createTenant(doc);
            var liveIdx = state.b2bTenants.findIndex(function (x) { return x.slug === slug; });
            if (liveIdx >= 0) state.b2bTenants[liveIdx] = doc;
            else state.b2bTenants.unshift(doc);
            renderB2bTenants();
            if ($("b2b-slug")) $("b2b-slug").value = "";
            if ($("b2b-name")) $("b2b-name").value = "";
            if ($("b2b-owner-email")) $("b2b-owner-email").value = "";
            showBoxMsg("b2b-msg", "ok", "✓ Đã tạo lớp B2B '" + doc.name + "' lên Firestore! Link lớp: class.html?t=" + slug);
          } catch (err) {
            handleFirestoreErr("b2b-msg", "Lỗi tạo lớp B2B", err);
          }
        });
      }

      var _pairTimer = null;
      var _activePairUi = null;
      var _lastRecCodePlain = "";
      var _enrollBioSupported = false;

      function fmtDevTime(ms) {
        var n = Number(ms) || 0;
        if (!n) return "Chưa rõ";
        try { return new Date(n).toLocaleString("vi-VN"); } catch (_e) { return String(n); }
      }

      function stopPairTimer() {
        if (_pairTimer) { clearInterval(_pairTimer); _pairTimer = null; }
      }

      function renderActivePairBox() {
        var box = $("dl-pair-qr-box");
        var svgEl = $("dl-pair-qr-svg");
        var metaEl = $("dl-pair-qr-meta");
        var copyBtn = $("btn-dl-copy-pair");
        if (!box || !svgEl || !metaEl) return;
        if (!_activePairUi || !_activePairUi.qrSvg) {
          stopPairTimer();
          box.classList.add("hidden");
          if (copyBtn) copyBtn.classList.add("hidden");
          return;
        }
        svgEl.innerHTML = _activePairUi.qrSvg;
        box.classList.remove("hidden");
        if (copyBtn) copyBtn.classList.remove("hidden");

        function updateTick() {
          var rem = Math.max(0, Math.floor((_activePairUi.expiresAtMs - Date.now()) / 1000));
          if (rem <= 0) {
            metaEl.textContent = "⌛ Mã QR đã hết hạn 5 phút. Hãy tạo mã mới.";
            stopPairTimer();
            return;
          }
          var mm = String(Math.floor(rem / 60));
          var ss = String(rem % 60);
          if (ss.length < 2) ss = "0" + ss;
          metaEl.textContent = "Slot " + _activePairUi.slot + " · " + _activePairUi.label + " · Còn " + mm + ":" + ss;
        }
        stopPairTimer();
        updateTick();
        _pairTimer = setInterval(updateTick, 1000);
      }

      function renderDeviceLockSection() {
        var sec = $("device-lock-section");
        if (!sec) return;
        var dlApi = window.LMSAdminDeviceLock;
        var rawDoc = state.deviceLock || { locked: false, devices: [], blockedAttempts: [] };
        var doc = (dlApi && typeof dlApi.normalizeDoc === "function") ? dlApi.normalizeDoc(rawDoc) : rawDoc;
        var devList = Array.isArray(doc.devices) ? doc.devices : [];
        var isLocked = Boolean(doc.locked);
        var ver = state.deviceLockVerifyRes || {};
        var selfSlotNum = (ver.matched && ver.slot) ? Number(ver.slot.slot) : 0;

        var warnBanner = $("device-lock-warn-banner");
        if (warnBanner) warnBanner.classList.toggle("hidden", state.demo || isLocked);

        var pill = $("dl-status-pill");
        if (pill) {
          pill.className = "dev-pill " + (isLocked ? "ok" : "warn");
          pill.textContent = (isLocked ? "🔒 Đã khóa cứng · " : "🔓 Chưa khóa cứng · ") + devList.length + "/2 thiết bị";
        }

        var prof = (dlApi && typeof dlApi.detectDeviceProfile === "function")
          ? dlApi.detectDeviceProfile()
          : { suggestedLabel: "PC Windows (Máy chính)", uaSummary: "Trình duyệt hiện tại" };
        var lblInp = $("dl-enroll-label");
        if (lblInp && !lblInp.value) lblInp.value = prof.suggestedLabel || "PC Windows (Máy chính)";
        var selfSum = $("dl-self-summary");
        if (selfSum) {
          selfSum.textContent = "Máy đang mở: " + prof.uaSummary + (selfSlotNum ? (" · Đã khớp Slot " + selfSlotNum) : " · Chưa đăng ký vào danh sách");
        }
        if (dlApi && typeof dlApi.isPlatformBiometricAvailable === "function") {
          dlApi.isPlatformBiometricAvailable().then(function (ok) {
            _enrollBioSupported = ok;
            var w = $("dl-enroll-bio-wrap");
            if (w) w.classList.toggle("hidden", !ok);
          });
        }

        var grid = $("dl-slot-grid");
        if (grid) {
          grid.innerHTML = [1, 2].map(function (slotNum) {
            var d = devList.find(function (x) { return Number(x.slot) === slotNum; });
            if (!d) {
              return '<div class="dev-slot-card">' +
                '<div class="dev-slot-top"><span class="dev-slot-title">Slot ' + slotNum + ' · Trống</span><span class="dev-pill warn">Chưa cấp</span></div>' +
                '<div class="dev-slot-meta">' + (slotNum === 1 ? "Khuyên dùng: PC Windows này" : "Khuyên dùng: iPhone XS Max (quét QR)") + '</div>' +
              '</div>';
            }
            var isCur = selfSlotNum === slotNum || (state.demo && slotNum === 1);
            var bioLabel = d.webauthnCredId ? (d.osFamily === "ios" ? "Face ID" : "Windows Hello") : "ECDSA Vault";
            return '<div class="dev-slot-card filled' + (isCur ? " current" : "") + '">' +
              '<div class="dev-slot-top">' +
                '<span class="dev-slot-title">Slot ' + slotNum + ' · ' + esc(d.label || "Thiết bị") + '</span>' +
                '<div style="display:flex;gap:4px;flex-wrap:wrap;">' +
                  (isCur ? '<span class="dev-pill ok">Máy này</span>' : '') +
                  '<span class="dev-pill bio">' + esc(bioLabel) + '</span>' +
                '</div>' +
              '</div>' +
              '<div class="dev-slot-meta">' + esc(d.uaSummary || d.osFamily || "") + '<br/>Hoạt động gần nhất: ' + esc(fmtDevTime(d.lastSeenMs)) + '</div>' +
              '<div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.2rem;">' +
                '<button type="button" class="btn red xs" data-dl-remove="' + slotNum + '">Gỡ thiết bị</button>' +
              '</div>' +
            '</div>';
          }).join("");
        }

        var enableBtn = $("btn-dl-enable-lock");
        var disableBtn = $("btn-dl-disable-lock");
        if (enableBtn) enableBtn.classList.toggle("hidden", isLocked);
        if (disableBtn) disableBtn.classList.toggle("hidden", !isLocked);

        var recBox = $("dl-rec-code-box");
        var recVal = $("dl-rec-code-val");
        if (recBox && recVal) {
          recBox.classList.toggle("hidden", !_lastRecCodePlain);
          recVal.textContent = _lastRecCodePlain || "";
        }

        var logs = Array.isArray(doc.blockedAttempts) ? doc.blockedAttempts : [];
        var clearBtn = $("btn-dl-clear-logs");
        if (clearBtn) clearBtn.classList.toggle("hidden", !logs.length);
        var logsEl = $("dl-blocked-logs");
        if (logsEl) {
          if (!logs.length) {
            logsEl.innerHTML = '<div class="dev-log-item"><span>Chưa ghi nhận thiết bị lạ nào bị chặn.</span></div>';
          } else {
            logsEl.innerHTML = logs.map(function (it) {
              return '<div class="dev-log-item">' +
                '<span>⛔ <strong>' + esc(it.page || "admin") + '</strong> · ' + esc(it.uaSummary || it.osFamily || "Thiết bị lạ") + '</span>' +
                '<span>' + esc(fmtDevTime(it.atMs)) + '</span>' +
              '</div>';
            }).join("");
          }
        }
        renderActivePairBox();
      }

      function computeAdminLeaderboardRows() {
        var pubMap = Object.create(null);
        (state.leaderboardPublic || []).forEach(function (p) {
          if (p && p.uid) pubMap[p.uid] = p;
        });
        var rows = [];
        var seen = Object.create(null);
        (state.learners || []).forEach(function (u) {
          if (!u || !u.uid) return;
          seen[u.uid] = true;
          var pub = pubMap[u.uid] || {};
          var cap = {
            captureCount: Math.max(Number(u.captureCount) || 0, Number(pub.captureCount) || 0),
            captureRecordCount: Math.max(Number(u.captureRecordCount) || 0, Number(pub.captureRecordCount) || 0),
            captureShotCount: Math.max(Number(u.captureShotCount) || 0, Number(pub.captureShotCount) || 0),
            capturePrintCount: Math.max(Number(u.capturePrintCount) || 0, Number(pub.capturePrintCount) || 0),
            lastCaptureMs: Math.max(Number(u.lastCaptureMs) || 0, Number(pub.lastCaptureMs) || 0),
            lastCaptureType: pub.lastCaptureType || u.lastCaptureType || "",
            lastCapturePage: pub.lastCapturePage || u.lastCapturePage || ""
          };
          var payload = (window.KETAuth && typeof window.KETAuth.computeLeaderboardPayload === "function")
            ? window.KETAuth.computeLeaderboardPayload(u, u, u.studyActivity || {}, cap, pub)
            : Object.assign({}, pub, cap, { uid: u.uid, displayName: u.displayName || "Học viên" });
          if (Number(pub.studyPoints) > Number(payload.studyPoints)) payload.studyPoints = Number(pub.studyPoints);
          if (Number(pub.activeDays) > Number(payload.activeDays)) payload.activeDays = Number(pub.activeDays);
          payload.top1PrizeGranted = Boolean(pub.top1PrizeGranted);
          payload.top1PrizeMonth = String(pub.top1PrizeMonth || "");
          payload.top1PrizeLabel = String(pub.top1PrizeLabel || "");
          payload._email = u.email || "";
          rows.push(payload);
        });
        Object.keys(pubMap).forEach(function (uid) {
          if (uid === "_site_stats") return;
          if (!seen[uid]) {
            rows.push(Object.assign({}, pubMap[uid], { _email: "" }));
          }
        });
        return rows;
      }

      function lbMetricsForPeriod(r, ym) {
        if (ym === "all") {
          return {
            points: Number(r.studyPoints) || 0,
            mastered: Number(r.totalMastered) || 0,
            visits: Math.max(1, Number(r.visitCount) || 1),
            activeDays: Number(r.activeDays) || 0,
            captures: Number(r.captureCount) || 0,
            rec: Number(r.captureRecordCount) || 0,
            shot: Number(r.captureShotCount) || 0,
            prt: Number(r.capturePrintCount) || 0
          };
        }
        var ms = r && r.monthlyStats && typeof r.monthlyStats === "object" ? r.monthlyStats : null;
        var b = ms && ms[ym] ? ms[ym] : null;
        if (!b && !ms && r.lastMonth === ym) {
          b = {
            points: Number(r.studyPoints) || 0,
            mastered: Number(r.totalMastered) || 0,
            visits: Math.max(1, Number(r.visitCount) || 1),
            activeDays: Number(r.activeDays) || 0,
            captures: Number(r.captureCount) || 0,
            rec: Number(r.captureRecordCount) || 0,
            shot: Number(r.captureShotCount) || 0,
            prt: Number(r.capturePrintCount) || 0
          };
        }
        return {
          points: b ? (Number(b.points) || 0) : 0,
          mastered: b ? (Number(b.mastered) || 0) : 0,
          visits: b ? (Number(b.visits) || 0) : 0,
          activeDays: b ? (Number(b.activeDays) || 0) : 0,
          captures: b ? (Number(b.captures) || 0) : 0,
          rec: b ? (Number(b.rec) || 0) : 0,
          shot: b ? (Number(b.shot) || 0) : 0,
          prt: b ? (Number(b.prt) || 0) : 0
        };
      }

      function renderLeaderboardAdmin() {
        var tbody = $("lb-capture-tbody");
        var top1El = $("lb-top1-info");
        var sumEl = $("lb-admin-summary");
        var sel = $("lb-admin-month");
        if (!tbody || !top1El) return;

        var rows = computeAdminLeaderboardRows();
        var curYm = (window.KETAuth && window.KETAuth.getCurrentMonthKey) ? window.KETAuth.getCurrentMonthKey() : revMonthKeyFromMs(Date.now());
        var monthSet = Object.create(null);
        monthSet[curYm] = true;
        rows.forEach(function (r) {
          if (r.monthlyStats && typeof r.monthlyStats === "object") {
            Object.keys(r.monthlyStats).forEach(function (k) { if (/^\d{4}-\d{2}$/.test(k)) monthSet[k] = true; });
          }
          if (/^\d{4}-\d{2}$/.test(String(r.lastMonth || ""))) monthSet[r.lastMonth] = true;
        });
        var months = Object.keys(monthSet).sort().reverse();
        if (!state.lbMonth || (state.lbMonth !== "all" && months.indexOf(state.lbMonth) < 0)) {
          state.lbMonth = curYm;
        }
        if (sel) {
          var opts = months.map(function (ym) {
            var p = ym.split("-");
            return '<option value="' + esc(ym) + '">Tháng ' + Number(p[1]) + "/" + p[0] + (ym === curYm ? " (Tháng này)" : "") + "</option>";
          });
          opts.push('<option value="all">📊 Từ trước tới nay</option>');
          sel.innerHTML = opts.join("");
          sel.value = state.lbMonth;
        }

        var period = state.lbMonth;
        var periodLbl = period === "all" ? "Từ trước tới nay" : ("Tháng " + Number(period.split("-")[1]) + "/" + period.split("-")[0]);

        var enriched = rows.map(function (r) { return { r: r, m: lbMetricsForPeriod(r, period) }; });
        var topStudy = enriched
          .filter(function (x) { return x.m.points > 0 || x.m.mastered > 0; })
          .sort(function (a, b) {
            var sa = a.m.points + a.m.activeDays * 25 + a.m.visits * 5;
            var sb = b.m.points + b.m.activeDays * 25 + b.m.visits * 5;
            return sb - sa;
          });
        var sleepers = enriched.filter(function (x) { return x.m.points === 0 && x.m.mastered === 0; });
        var captures = enriched
          .filter(function (x) { return x.m.captures > 0; })
          .sort(function (a, b) { return b.m.captures - a.m.captures; });
        setTabBadgeCount("vip", captures.length);

        if (sumEl) {
          sumEl.textContent = periodLbl + ": " + topStudy.length + " chăm học · " + sleepers.length + " ngủ đông · " + captures.length + " cảnh báo chụp/quay";
        }

        var top1Item = topStudy[0] || null;
        if (top1Item) {
          var top1 = top1Item.r;
          var grantedHere = Boolean(top1.top1PrizeGranted && (!top1.top1PrizeMonth || top1.top1PrizeMonth === period || period === "all"));
          var prizeNote = grantedHere
            ? ' · <span class="badge approved">✓ Đã tặng gói Free VV' + (top1.top1PrizeLabel ? " (" + esc(top1.top1PrizeLabel) + ")" : "") + "</span>"
            : ' · <span class="badge vip">Chưa trao quà</span>';
          top1El.innerHTML =
            "👑 <strong>Top 1 (" + esc(periodLbl) + "):</strong> " + esc(top1.displayName) +
            (top1._email ? " (<code>" + esc(top1._email) + "</code>)" : "") +
            " · 📅 <strong>" + Math.max(1, top1Item.m.activeDays) + " ngày học</strong> · ⭐ <strong>" +
            top1Item.m.points.toLocaleString("vi-VN") + " điểm</strong>" + prizeNote;
          if ($("btn-grant-top1-prize")) $("btn-grant-top1-prize").setAttribute("data-top1-uid", top1.uid);
        } else {
          top1El.textContent = "👑 Chưa có học viên nào ghi nhận tiến độ trong " + periodLbl + ".";
          if ($("btn-grant-top1-prize")) $("btn-grant-top1-prize").removeAttribute("data-top1-uid");
        }

        if (!captures.length) {
          tbody.innerHTML = '<tr><td colspan="6" class="empty-row">✨ Chưa ghi nhận tài khoản nào chụp ảnh hay quay màn hình trong ' + esc(periodLbl) + ".</td></tr>";
          return;
        }
        tbody.innerHTML = captures.map(function (item) {
          var r = item.r;
          var m = item.m;
          return (
            "<tr>" +
              "<td><strong>" + esc(r.displayName) + "</strong><br><span class=\"u-mail\">" + esc(r._email || r.uid) + "</span></td>" +
              "<td><span class=\"badge rejected\">🚨 " + m.captures + " lần</span></td>" +
              "<td>🎥 Quay: <strong>" + m.rec + "</strong> · 📸 Chụp: <strong>" + m.shot + "</strong> · 🖨 In/Lưu: <strong>" + m.prt + "</strong></td>" +
              "<td><code>" + esc(r.lastCapturePage || "—") + "</code></td>" +
              "<td>" + esc(formatAgo(r.lastCaptureMs)) + "</td>" +
              '<td><button type="button" class="btn xs" data-clear-capture="' + esc(r.uid) + '">↺ Xóa cảnh báo</button></td>' +
            "</tr>"
          );
        }).join("");

        tbody.querySelectorAll("[data-clear-capture]").forEach(function (btn) {
          btn.addEventListener("click", async function () {
            var uid = btn.getAttribute("data-clear-capture");
            if (!uid) return;
            var zeroPatch = { captureCount: 0, captureRecordCount: 0, captureShotCount: 0, capturePrintCount: 0, lastCaptureMs: 0, lastCaptureType: "", lastCapturePage: "" };
            function stripMonthlyCaps(ms) {
              if (!ms || typeof ms !== "object") return ms;
              var out = {};
              Object.keys(ms).forEach(function (k) {
                out[k] = Object.assign({}, ms[k], { captures: 0, rec: 0, shot: 0, prt: 0 });
              });
              return out;
            }
            if (state.demo) {
              state.leaderboardPublic = (state.leaderboardPublic || []).map(function (x) {
                return x.uid === uid ? Object.assign({}, x, zeroPatch, { monthlyStats: stripMonthlyCaps(x.monthlyStats) }) : x;
              });
              state.learners = (state.learners || []).map(function (x) {
                return x.uid === uid ? Object.assign({}, x, zeroPatch) : x;
              });
              renderLeaderboardAdmin();
              showBoxMsg("lb-admin-msg", "ok", "✓ (Demo) Đã xóa cảnh báo chụp/quay màn hình cho UID " + uid + ".");
              return;
            }
            try {
              var api = window.KETAuth;
              var fs = api._fb.fsMod;
              var curDoc = (state.leaderboardPublic || []).find(function (x) { return x.uid === uid; });
              var lbUpdate = Object.assign({}, zeroPatch, { updatedAt: fs.serverTimestamp() });
              if (curDoc && curDoc.monthlyStats) lbUpdate.monthlyStats = stripMonthlyCaps(curDoc.monthlyStats);
              await Promise.all([
                fs.setDoc(fs.doc(api._fb.db, "leaderboard_public", uid), lbUpdate, { merge: true }),
                fs.setDoc(fs.doc(api._fb.db, "users", uid), zeroPatch, { merge: true }).catch(function () {})
              ]);
              state.leaderboardPublic = (state.leaderboardPublic || []).map(function (x) {
                return x.uid === uid ? Object.assign({}, x, zeroPatch, { monthlyStats: stripMonthlyCaps(x.monthlyStats) }) : x;
              });
              state.learners = (state.learners || []).map(function (x) {
                return x.uid === uid ? Object.assign({}, x, zeroPatch) : x;
              });
              renderLeaderboardAdmin();
              showBoxMsg("lb-admin-msg", "ok", "✓ Đã xóa cảnh báo chụp/quay màn hình cho UID " + uid + ".");
            } catch (err) {
              handleFirestoreErr("lb-admin-msg", "Lỗi xóa cảnh báo", err);
            }
          });
        });
      }

      function isMonthlyEntryPermanent(e) {
        if (!e) return false;
        if (e.permanent === true) return true;
        return Boolean(window.KETMonthlyVip && window.KETMonthlyVip.isPermanentExp(e.expiresAt));
      }

      function getActiveMonthlyVipEntries() {
        var now = Date.now();
        var list = (state.monthlyVip && Array.isArray(state.monthlyVip.entries)) ? state.monthlyVip.entries : [];
        return list.filter(function (e) { return e && (isMonthlyEntryPermanent(e) || Number(e.expiresAt) > now); });
      }

      function findActiveMonthlyVip(email) {
        var norm = window.KETMonthlyVip ? window.KETMonthlyVip.normalizeEmail(email) : String(email || "").trim().toLowerCase();
        if (!norm) return null;
        var now = Date.now();
        var list = (state.monthlyVip && Array.isArray(state.monthlyVip.entries)) ? state.monthlyVip.entries : [];
        for (var i = 0; i < list.length; i++) {
          var e = list[i];
          if (e && String(e.email || "").toLowerCase() === norm && (isMonthlyEntryPermanent(e) || Number(e.expiresAt) > now)) return e;
        }
        return null;
      }

      function isActiveCtvEmail(email) {
        var norm = String(email || "").trim().toLowerCase();
        if (!norm) return false;
        var list = state.ctvStaff || [];
        for (var i = 0; i < list.length; i++) {
          var c = list[i];
          if (c && c.active !== false && String(c.email || "").trim().toLowerCase() === norm) return true;
        }
        return false;
      }

      function sanitizeMonthlyEntries(arr) {
        var mv = window.KETMonthlyVip;
        var seen = Object.create(null);
        var out = [];
        (Array.isArray(arr) ? arr : []).forEach(function (e) {
          if (!e || typeof e !== "object") return;
          var em = mv ? mv.normalizeEmail(e.email) : String(e.email || "").trim().toLowerCase();
          if (!em || em.indexOf("@") < 0 || seen[em]) return;
          seen[em] = true;
          var perm = Boolean(e.permanent === true || (mv && mv.isPermanentExp(e.expiresAt)));
          var row = {
            email: em,
            hash: /^[a-f0-9]{64}$/i.test(String(e.hash || "")) ? String(e.hash).toLowerCase() : (mv ? mv.hashEmail(em) : ""),
            grantedAt: Number(e.grantedAt) || Date.now(),
            expiresAt: perm ? (mv ? mv.LIFETIME_EXP_MS : 4102444800000) : (Number(e.expiresAt) || 0),
            permanent: perm,
            note: String(e.note || "").trim().slice(0, 100)
          };
          if (typeof e.salt === "string" && e.salt.trim().length >= 8) row.salt = e.salt.trim();
          out.push(row);
        });
        return out;
      }

      async function saveMonthlyVip(nextEntries, nextMode, successText) {
        var mv = window.KETMonthlyVip;
        var mode = (nextMode === "calendar_month" || nextMode === "lifetime") ? nextMode : "30days";
        var cleaned = sanitizeMonthlyEntries(nextEntries);
        var activeHashes = mv ? mv.buildPublicHashes(cleaned) : [];
        state.monthlyVip = { cycleMode: mode, entries: cleaned };
        if (mv) mv.setHashesFromConfig(activeHashes);

        if (state.demo) {
          renderDashboard();
          showBoxMsg("mv-msg", "ok", "✓ (Demo) " + successText);
          return;
        }
        try {
          var api = window.KETAuth;
          var fs = api._fb.fsMod;
          var db = api._fb.db;
          await Promise.all([
            fs.setDoc(fs.doc(db, "entitlements", "_monthly_vip_admin"), {
              cycleMode: mode,
              entries: cleaned,
              updatedAt: fs.serverTimestamp()
            }),
            fs.setDoc(fs.doc(db, "config", "payment"), {
              monthlyVipHashes: activeHashes
            }, { merge: true })
          ]);
          if (api.invalidateCache) api.invalidateCache("payment");
          renderDashboard();
          showBoxMsg("mv-msg", "ok", "✓ " + successText);
        } catch (err) {
          handleFirestoreErr("mv-msg", "Lỗi lưu VIP tháng", err);
        }
      }

      function renderMonthlyVip() {
        var mv = window.KETMonthlyVip;
        var now = Date.now();
        var rawMode = state.monthlyVip && state.monthlyVip.cycleMode;
        var mode = (rawMode === "calendar_month" || rawMode === "lifetime") ? rawMode : "30days";
        if ($("mv-cycle-mode")) $("mv-cycle-mode").value = mode;
        var all = (state.monthlyVip && Array.isArray(state.monthlyVip.entries)) ? state.monthlyVip.entries : [];
        var permCnt = all.filter(function (e) { return isMonthlyEntryPermanent(e); }).length;
        var activeCnt = all.filter(function (e) { return isMonthlyEntryPermanent(e) || Number(e.expiresAt) > now; }).length;
        var expiredCnt = all.length - activeCnt;
        $("mv-count-lbl").textContent = activeCnt + " đang hiệu lực" + (permCnt ? (" (" + permCnt + " vĩnh viễn)") : "") + " · " + expiredCnt + " hết hạn";

        var q = String($("mv-search").value || "").trim().toLowerCase();
        var rows = all.filter(function (e) {
          if (!q) return true;
          return String(e.email || "").toLowerCase().indexOf(q) >= 0 || String(e.note || "").toLowerCase().indexOf(q) >= 0;
        }).slice().sort(function (a, b) {
          var aRank = isMonthlyEntryPermanent(a) ? 2 : (Number(a.expiresAt) > now ? 1 : 0);
          var bRank = isMonthlyEntryPermanent(b) ? 2 : (Number(b.expiresAt) > now ? 1 : 0);
          if (aRank !== bRank) return bRank - aRank;
          return (Number(b.grantedAt) || 0) - (Number(a.grantedAt) || 0);
        });

        if (!rows.length) {
          $("mv-tbody").innerHTML = '<tr><td colspan="6" class="empty-row">' + (all.length ? "Không có Gmail nào khớp từ khóa." : "Chưa có Gmail nào trong danh sách VIP. Dán Gmail ở ô trên để duyệt 1 tháng hoặc vĩnh viễn.") + '</td></tr>';
          return;
        }

        $("mv-tbody").innerHTML = rows.map(function (e) {
          var isPerm = isMonthlyEntryPermanent(e);
          var dl = (!isPerm && mv) ? mv.daysLeft(e.expiresAt, now) : 0;
          var isAct = isPerm || Number(e.expiresAt) > now;
          var stBadge = isPerm
            ? '<span class="badge vip">♾ Vĩnh viễn · Auto môn mới</span>'
            : (isAct
              ? '<span class="badge approved">✓ Còn ' + dl + ' ngày</span>'
              : '<span class="badge rejected">⏰ Hết hạn</span>');
          var expTxt = isPerm ? "♾ Vĩnh viễn" : (mv ? mv.formatDateVi(e.expiresAt) : "—");
          var acts = isPerm
            ? '<button type="button" class="btn xs red" data-mv-del="' + esc(e.email) + '">Xóa</button>'
            : '<button type="button" class="btn xs green" data-mv-extend="' + esc(e.email) + '">+1 tháng</button> ' +
              '<button type="button" class="btn xs amber" data-mv-perm="' + esc(e.email) + '" title="Đổi sang VIP Vĩnh viễn (auto mở cả môn mới)">♾ VV</button> ' +
              '<button type="button" class="btn xs red" data-mv-del="' + esc(e.email) + '">Xóa</button>';
          return '<tr data-mv-email="' + esc(e.email) + '">' +
            '<td><strong>' + esc(e.email) + '</strong></td>' +
            '<td>' + esc(mv ? mv.formatDateVi(e.grantedAt) : "—") + '</td>' +
            '<td>' + esc(expTxt) + '</td>' +
            '<td>' + esc(e.note || "—") + '</td>' +
            '<td>' + stBadge + '</td>' +
            '<td style="white-space:nowrap;">' + acts + '</td>' +
          '</tr>';
        }).join("");

        $("mv-tbody").querySelectorAll("[data-mv-extend]").forEach(function (b) {
          b.addEventListener("click", function () {
            var email = b.getAttribute("data-mv-extend");
            var rawM = $("mv-cycle-mode").value;
            var curMode = rawM === "calendar_month" ? "calendar_month" : "30days";
            var tNow = Date.now();
            var next = all.map(function (e) {
              if (e.email !== email || isMonthlyEntryPermanent(e)) return e;
              return Object.assign({}, e, {
                permanent: false,
                expiresAt: mv ? mv.extendExpiresAt(e.expiresAt, curMode, tNow) : (Math.max(tNow, e.expiresAt) + 30 * 86400000)
              });
            });
            saveMonthlyVip(next, $("mv-cycle-mode").value, "Đã gia hạn +1 tháng cho " + email + ".");
          });
        });

        $("mv-tbody").querySelectorAll("[data-mv-perm]").forEach(function (b) {
          b.addEventListener("click", function () {
            var email = b.getAttribute("data-mv-perm");
            var next = all.map(function (e) {
              if (e.email !== email) return e;
              return Object.assign({}, e, {
                permanent: true,
                expiresAt: mv ? mv.LIFETIME_EXP_MS : 4102444800000
              });
            });
            saveMonthlyVip(next, $("mv-cycle-mode").value, "Đã nâng cấp " + email + " lên VIP Vĩnh viễn (auto mở cả môn mới).");
          });
        });

        $("mv-tbody").querySelectorAll("[data-mv-del]").forEach(function (b) {
          b.addEventListener("click", function () {
            var email = b.getAttribute("data-mv-del");
            var next = all.filter(function (e) { return e.email !== email; });
            saveMonthlyVip(next, $("mv-cycle-mode").value, "Đã xóa " + email + " khỏi danh sách VIP.");
          });
        });
      }

      async function saveReferralCodes(nextList, successText) {
        state.referralCodes = nextList;
        if (window.KETReferral) window.KETReferral.setCodesFromConfig(nextList);
        if (state.demo) {
          renderReferrals();
          showBoxMsg("ref-msg", "ok", "✓ (Demo) " + successText);
          return;
        }
        try {
          var api = window.KETAuth;
          var fs = api._fb.fsMod;
          var db = api._fb.db;
          var publicList = (window.KETReferral && typeof window.KETReferral.toPublicConfig === "function")
            ? window.KETReferral.toPublicConfig(nextList)
            : nextList;
          await Promise.all([
            fs.setDoc(fs.doc(db, "config", "payment"), { referralCodes: publicList }, { merge: true }),
            fs.setDoc(fs.doc(db, "entitlements", "_referral_admin"), { codes: nextList, updatedAt: fs.serverTimestamp() }, { merge: true })
          ]);
          if (api.invalidateCache) api.invalidateCache("payment");
          renderReferrals();
          showBoxMsg("ref-msg", "ok", "✓ " + successText);
        } catch (err) {
          handleFirestoreErr("ref-msg", "Lỗi lưu mã giới thiệu", err);
        }
      }

      function getNotifyRecipients() {
        var nf = state.notifyCfg || {};
        var api = window.KETOrderNotify;
        var adminEmail = String(nf.adminEmail || "nguyenducthinh1128@gmail.com").trim().toLowerCase() || "nguyenducthinh1128@gmail.com";
        var ctvEmails = nf.includeCtvs !== false
          ? (state.ctvStaff || []).filter(function (c) { return c && c.active !== false && c.email; }).map(function (c) { return String(c.email).trim().toLowerCase(); })
          : [];
        var extraEmails = api ? api.parseEmailList(nf.extraEmails || "") : [];
        return { adminEmail: adminEmail, ctvEmails: ctvEmails, extraEmails: extraEmails };
      }

      function fillNotifyForm() {
        var nf = state.notifyCfg || {};
        if ($("nf-admin-email") && document.activeElement !== $("nf-admin-email")) $("nf-admin-email").value = nf.adminEmail || "nguyenducthinh1128@gmail.com";
        if ($("nf-extra-emails") && document.activeElement !== $("nf-extra-emails")) $("nf-extra-emails").value = nf.extraEmails || "";
        if ($("nf-webhook-url") && document.activeElement !== $("nf-webhook-url")) $("nf-webhook-url").value = nf.webhookUrl || "";
        if ($("nf-admin-key") && document.activeElement !== $("nf-admin-key")) $("nf-admin-key").value = nf.adminKey || "";
        if ($("nf-enabled")) $("nf-enabled").checked = Boolean(nf.enabled);
        if ($("nf-notify-student-approve")) $("nf-notify-student-approve").checked = nf.notifyStudentOnApprove !== false;
        if ($("nf-include-ctv")) $("nf-include-ctv").checked = nf.includeCtvs !== false;
      }

      function renderNotifyPanel() {
        var api = window.KETOrderNotify;
        var nf = state.notifyCfg || {};
        var rec = getNotifyRecipients();
        var activeOn = Boolean(nf.enabled) && api && api.isValidWebhookUrl(nf.webhookUrl);
        if ($("nf-status-badge")) {
          $("nf-status-badge").className = "badge " + (activeOn ? "approved" : "free");
          $("nf-status-badge").textContent = activeOn ? "🟢 Đang bật" : "⚪ Chưa bật";
        }
        var chips = ['<span class="badge vip">👑 Admin: ' + esc(rec.adminEmail) + '</span>'];
        rec.ctvEmails.forEach(function (em) {
          if (em !== rec.adminEmail) chips.push('<span class="badge ktdl">🤝 CTV: ' + esc(em) + '</span>');
        });
        rec.extraEmails.forEach(function (em) {
          if (em !== rec.adminEmail && rec.ctvEmails.indexOf(em) < 0) {
            chips.push('<span class="badge pending">➕ Thêm: ' + esc(em) + '</span>');
          }
        });
        if ($("nf-recipient-chips")) $("nf-recipient-chips").innerHTML = chips.join("");
        if ($("nf-script-code") && api) {
          $("nf-script-code").textContent = api.generateAppsScriptCode({
            adminKey: nf.adminKey,
            adminEmail: rec.adminEmail,
            ctvEmails: rec.ctvEmails,
            extraEmails: rec.extraEmails
          });
        }
      }

      function syncNotifyIfLive() {
        var api = window.KETOrderNotify;
        var nf = state.notifyCfg || {};
        if (state.demo || !api || !nf.enabled || !api.isValidWebhookUrl(nf.webhookUrl)) return;
        var rec = getNotifyRecipients();
        api.syncRecipients(nf.webhookUrl, nf.adminKey, rec).catch(function () {});
      }

      function getStaffPersonalRefCode(c) {
        if (!c) return "";
        var em = String(c.email || "").trim().toLowerCase();
        var direct = String(c.refCode || "").trim().toUpperCase();
        if (direct) return direct;
        var owned = (state.ctvPromoCodes || []).find(function (p) {
          return p && p.type === "track" && (
            String(p.ownerEmail || "").toLowerCase() === em ||
            (p.source === "ctv_ref" && String(p.createdBy || "").toLowerCase() === em)
          );
        });
        return owned ? String(owned.code || "").trim().toUpperCase() : "";
      }

      function renderCtvStaff() {
        var rows = state.ctvStaff || [];
        $("ctv-staff-count").textContent = rows.length + " CTV (" + rows.filter(function (c) { return c.active !== false; }).length + " đang hoạt động)";
        if (!rows.length) {
          $("ctv-staff-tbody").innerHTML = '<tr><td colspan="6" class="empty-row">Chưa có cộng tác viên nào. Nhập Gmail CTV ở khung trên để cấp quyền truy cập <code>ctv.html</code>.</td></tr>';
          return;
        }
        $("ctv-staff-tbody").innerHTML = rows.map(function (c) {
          var active = c.active !== false;
          var personalRef = getStaffPersonalRefCode(c);
          var displayCode = personalRef || String(c.promoCode || "").trim().toUpperCase();
          var approvedCnt = state.paymentRequests.filter(function (r) {
            return r.status === "approved" && (
              String(r.reviewedBy || "").toLowerCase() === String(c.email || "").toLowerCase() ||
              (displayCode && String(r.referralCode || "").toUpperCase() === displayCode)
            );
          }).length;
          var codeCell = personalRef
            ? '<span class="badge approved">🏷 ' + esc(personalRef) + '</span><br><small style="color:#94A3B8;">Mã riêng 1/1</small>'
            : (displayCode ? '<span class="badge ref-tag">🎟 ' + esc(displayCode) + '</span>' : '<span style="color:#94A3B8;">Chưa tạo</span>');
          var resetBtn = personalRef
            ? '<button type="button" class="btn xs" data-ctvs-reset-ref="' + esc(c.email) + '" title="Xóa mã giới thiệu hiện tại để CTV được tạo lại 1 mã mới">♻ Reset mã</button> '
            : '';
          var commPct = normalizeCommPct(c.commissionPct);
          return '<tr data-ctv-email="' + esc(c.email) + '">' +
            '<td><strong>' + esc(c.name || "Cộng tác viên") + '</strong><br><small style="color:#94A3B8;">' + esc(c.email) + '</small></td>' +
            '<td>' + codeCell + '</td>' +
            '<td>' +
              '<div class="price-quick-row">' +
                '<input type="number" class="input ctv-comm-inline" data-ctvs-comm-input="' + esc(c.email) + '" value="' + commPct + '" min="0" max="80" step="1" aria-label="Phần trăm hoa hồng của ' + esc(c.name || c.email) + '" style="width:68px;padding:0.28rem 0.45rem;font-size:0.82rem;text-align:center;" />' +
                '<span style="font-weight:700;font-size:0.82rem;">%</span>' +
                '<button type="button" class="btn xs primary" data-ctvs-comm-save="' + esc(c.email) + '">💾 Lưu</button>' +
              '</div>' +
            '</td>' +
            '<td><strong>' + approvedCnt + '</strong></td>' +
            '<td>' + (active ? '<span class="badge approved">Hoạt động</span> <span class="badge vip" style="margin-top:3px;">👑 VIP Full · Auto môn mới</span>' : '<span class="badge rejected">Tạm khóa</span>') + '</td>' +
            '<td style="white-space:nowrap;">' +
              resetBtn +
              '<button type="button" class="btn xs ' + (active ? "amber" : "green") + '" data-ctvs-toggle="' + esc(c.email) + '">' + (active ? "Tạm khóa" : "Mở lại") + '</button> ' +
              '<button type="button" class="btn xs red" data-ctvs-del="' + esc(c.email) + '">🗑 Xóa</button>' +
            '</td>' +
          '</tr>';
        }).join("");

        async function saveCtvCommInline(em, btnEl) {
          var row = state.ctvStaff.find(function (x) { return x.email === em; });
          if (!row) return;
          var inp = $("ctv-staff-tbody").querySelector('[data-ctvs-comm-input="' + em.replace(/"/g, '\\"') + '"]');
          var rawStr = inp ? String(inp.value).trim() : "";
          var rawNum = Number(rawStr);
          if (rawStr === "" || !Number.isFinite(rawNum) || rawNum < 0 || rawNum > 80) {
            showBoxMsg("ctv-staff-msg", "warn", "Vui lòng nhập % hoa hồng hợp lệ từ 0% đến 80%.");
            if (inp) inp.focus();
            return;
          }
          var pct = Math.round(rawNum);
          var label = row.name || em;
          if (state.demo) {
            state.ctvStaff = state.ctvStaff.map(function (x) {
              return x.email === em ? Object.assign({}, x, { commissionPct: pct }) : x;
            });
            renderCtvStaff();
            renderCtvCommission();
            showBoxMsg("ctv-staff-msg", "ok", "✓ (Demo) Đã đổi hoa hồng của " + label + " (" + em + ") thành " + pct + "%.");
            return;
          }
          var origTxt = btnEl ? btnEl.textContent : "💾 Lưu";
          if (btnEl) { btnEl.disabled = true; btnEl.textContent = "Đang lưu..."; }
          try {
            var api = window.KETAuth;
            var fs = api._fb.fsMod;
            await fs.setDoc(fs.doc(api._fb.db, "ctv_staff", em), { commissionPct: pct }, { merge: true });
            state.ctvStaff = state.ctvStaff.map(function (x) {
              return x.email === em ? Object.assign({}, x, { commissionPct: pct }) : x;
            });
            renderCtvStaff();
            renderCtvCommission();
            showBoxMsg("ctv-staff-msg", "ok", "✓ Đã cập nhật hoa hồng của " + label + " (" + em + ") thành " + pct + "% (đồng bộ sang Tất toán & Cổng CTV).");
          } catch (err) {
            if (btnEl) { btnEl.disabled = false; btnEl.textContent = origTxt; }
            handleFirestoreErr("ctv-staff-msg", "Lỗi cập nhật % hoa hồng CTV", err);
          }
        }

        $("ctv-staff-tbody").querySelectorAll("[data-ctvs-comm-save]").forEach(function (b) {
          b.addEventListener("click", function () {
            saveCtvCommInline(b.getAttribute("data-ctvs-comm-save"), b);
          });
        });

        $("ctv-staff-tbody").querySelectorAll("[data-ctvs-comm-input]").forEach(function (inp) {
          inp.addEventListener("keydown", function (e) {
            if (e.key === "Enter") {
              e.preventDefault();
              var em = inp.getAttribute("data-ctvs-comm-input");
              var saveBtn = $("ctv-staff-tbody").querySelector('[data-ctvs-comm-save="' + em.replace(/"/g, '\\"') + '"]');
              saveCtvCommInline(em, saveBtn);
            }
          });
        });

        $("ctv-staff-tbody").querySelectorAll("[data-ctvs-reset-ref]").forEach(function (b) {
          b.addEventListener("click", async function () {
            var em = b.getAttribute("data-ctvs-reset-ref");
            var row = state.ctvStaff.find(function (x) { return x.email === em; });
            if (!row) return;
            var oldCode = getStaffPersonalRefCode(row);
            if (!oldCode) return;
            if (state.demo) {
              state.ctvStaff = state.ctvStaff.map(function (x) { return x.email === em ? Object.assign({}, x, { refCode: "" }) : x; });
              state.ctvPromoCodes = (state.ctvPromoCodes || []).filter(function (p) { return p.code !== oldCode; });
              if (window.KETReferral) window.KETReferral.setCtvCodesFromCloud(state.ctvPromoCodes);
              renderCtvStaff();
              renderReferrals();
              showBoxMsg("ctv-staff-msg", "ok", "✓ (Demo) Đã reset mã " + oldCode + " của CTV " + em + ". Họ có thể tạo lại 1 mã giới thiệu mới.");
              return;
            }
            try {
              var api = window.KETAuth;
              var fs = api._fb.fsMod;
              await fs.deleteDoc(fs.doc(api._fb.db, "promo_codes", oldCode)).catch(function () {});
              await fs.setDoc(fs.doc(api._fb.db, "ctv_staff", em), { refCode: "" }, { merge: true });
              state.ctvStaff = state.ctvStaff.map(function (x) { return x.email === em ? Object.assign({}, x, { refCode: "" }) : x; });
              state.ctvPromoCodes = (state.ctvPromoCodes || []).filter(function (p) { return p.code !== oldCode; });
              if (window.KETReferral) window.KETReferral.setCtvCodesFromCloud(state.ctvPromoCodes);
              renderCtvStaff();
              renderReferrals();
              showBoxMsg("ctv-staff-msg", "ok", "✓ Đã xóa mã " + oldCode + " và reset hạn mức cho CTV " + em + ".");
            } catch (err) {
              handleFirestoreErr("ctv-staff-msg", "Lỗi reset mã CTV", err);
            }
          });
        });

        $("ctv-staff-tbody").querySelectorAll("[data-ctvs-toggle]").forEach(function (b) {
          b.addEventListener("click", async function () {
            var em = b.getAttribute("data-ctvs-toggle");
            var row = state.ctvStaff.find(function (x) { return x.email === em; });
            if (!row) return;
            var next = Object.assign({}, row, { active: row.active === false });
            var ownCode = getStaffPersonalRefCode(row);
            if (state.demo) {
              state.ctvStaff = state.ctvStaff.map(function (x) { return x.email === em ? next : x; });
              if (ownCode) {
                state.ctvPromoCodes = (state.ctvPromoCodes || []).map(function (p) { return p.code === ownCode ? Object.assign({}, p, { active: next.active }) : p; });
                if (window.KETReferral) window.KETReferral.setCtvCodesFromCloud(state.ctvPromoCodes);
              }
              renderCtvStaff();
              renderReferrals();
              renderCtvCommission();
              renderNotifyPanel();
              renderTable();
              showBoxMsg("ctv-staff-msg", "ok", "✓ (Demo) Đã " + (next.active ? "mở lại" : "tạm khóa") + " CTV " + em + ".");
              return;
            }
            try {
              var api = window.KETAuth;
              var fs = api._fb.fsMod;
              await fs.setDoc(fs.doc(api._fb.db, "ctv_staff", em), { active: next.active }, { merge: true });
              if (ownCode) {
                await fs.setDoc(fs.doc(api._fb.db, "promo_codes", ownCode), { active: next.active }, { merge: true }).catch(function () {});
                state.ctvPromoCodes = (state.ctvPromoCodes || []).map(function (p) { return p.code === ownCode ? Object.assign({}, p, { active: next.active }) : p; });
                if (window.KETReferral) window.KETReferral.setCtvCodesFromCloud(state.ctvPromoCodes);
              }
              state.ctvStaff = state.ctvStaff.map(function (x) { return x.email === em ? next : x; });
              renderCtvStaff();
              renderReferrals();
              renderCtvCommission();
              renderNotifyPanel();
              syncNotifyIfLive();
              renderTable();
              showBoxMsg("ctv-staff-msg", "ok", "✓ Đã cập nhật trạng thái CTV " + em + (ownCode ? (" & mã " + ownCode) : "") + ".");
            } catch (err) {
              handleFirestoreErr("ctv-staff-msg", "Lỗi cập nhật CTV", err);
            }
          });
        });

        $("ctv-staff-tbody").querySelectorAll("[data-ctvs-del]").forEach(function (b) {
          b.addEventListener("click", async function () {
            var em = b.getAttribute("data-ctvs-del");
            var row = state.ctvStaff.find(function (x) { return x.email === em; });
            var ownCode = getStaffPersonalRefCode(row);
            if (state.demo) {
              state.ctvStaff = state.ctvStaff.filter(function (x) { return x.email !== em; });
              if (ownCode) {
                state.ctvPromoCodes = (state.ctvPromoCodes || []).filter(function (p) { return p.code !== ownCode; });
                if (window.KETReferral) window.KETReferral.setCtvCodesFromCloud(state.ctvPromoCodes);
              }
              renderCtvStaff();
              renderReferrals();
              renderCtvCommission();
              renderNotifyPanel();
              renderTable();
              showBoxMsg("ctv-staff-msg", "ok", "✓ (Demo) Đã xóa CTV " + em + ".");
              return;
            }
            try {
              var api = window.KETAuth;
              var fs = api._fb.fsMod;
              await fs.deleteDoc(fs.doc(api._fb.db, "ctv_staff", em));
              if (ownCode) {
                await fs.deleteDoc(fs.doc(api._fb.db, "promo_codes", ownCode)).catch(function () {});
                state.ctvPromoCodes = (state.ctvPromoCodes || []).filter(function (p) { return p.code !== ownCode; });
                if (window.KETReferral) window.KETReferral.setCtvCodesFromCloud(state.ctvPromoCodes);
              }
              state.ctvStaff = state.ctvStaff.filter(function (x) { return x.email !== em; });
              renderCtvStaff();
              renderReferrals();
              renderCtvCommission();
              renderNotifyPanel();
              syncNotifyIfLive();
              renderTable();
              showBoxMsg("ctv-staff-msg", "ok", "✓ Đã thu hồi quyền, xóa CTV " + em + (ownCode ? (" và xóa mã " + ownCode) : "") + ".");
            } catch (err) {
              handleFirestoreErr("ctv-staff-msg", "Lỗi xóa CTV", err);
            }
          });
        });
      }

      function commPeriodMatch(order) {
        var mode = state.commPeriod || "unpaid";
        if (mode === "unpaid") return !order.commissionSettled;
        if (mode === "all") return true;
        var cur = revMonthKeyFromMs(Date.now());
        var target = mode === "prev_month" ? revShiftMonth(cur, -1) : cur;
        return revOrderMonth(order) === target;
      }

      function buildCtvCommissionRows() {
        var staffMap = Object.create(null);
        var orderMap = Object.create(null);
        (state.ctvStaff || []).forEach(function (c) {
          var em = String(c.email || "").trim().toLowerCase();
          if (!em) return;
          staffMap[em] = Object.assign({}, c, { email: em, _unlisted: false });
          orderMap[em] = [];
        });
        (state.paymentRequests || []).forEach(function (r) {
          if (!isCtvApprovedOrder(r)) return;
          var em = String(r.reviewedBy || "").trim().toLowerCase();
          if (!staffMap[em]) {
            staffMap[em] = { email: em, name: em.split("@")[0], active: false, _unlisted: true };
            orderMap[em] = [];
          }
          orderMap[em].push(r);
        });
        return Object.keys(staffMap).map(function (em) {
          var staff = staffMap[em];
          var allApproved = (orderMap[em] || []).slice().sort(function (a, b) {
            return (Number(b.reviewedMs || b.createdMs) || 0) - (Number(a.reviewedMs || a.createdMs) || 0);
          });
          var unpaidOrders = allApproved.filter(function (o) { return !o.commissionSettled; });
          var settledOrders = allApproved.filter(function (o) { return Boolean(o.commissionSettled); });
          var periodOrders = allApproved.filter(commPeriodMatch);
          var commissionPct = normalizeCommPct(staff.commissionPct);
          var unpaidRev = unpaidOrders.reduce(function (s, o) { return s + (Number(o.amount) || 0); }, 0);
          var unpaidComm = unpaidOrders.reduce(function (s, o) { return s + calcOrderCommission(o, commissionPct); }, 0);
          var settledComm = settledOrders.reduce(function (s, o) { return s + calcOrderCommission(o, commissionPct); }, 0);
          return {
            email: em,
            staff: staff,
            commissionPct: commissionPct,
            allApproved: allApproved,
            periodOrders: periodOrders,
            unpaidOrders: unpaidOrders,
            settledOrders: settledOrders,
            unpaidRev: unpaidRev,
            unpaidComm: unpaidComm,
            settledComm: settledComm
          };
        }).sort(function (a, b) {
          if (b.unpaidComm !== a.unpaidComm) return b.unpaidComm - a.unpaidComm;
          return a.email.localeCompare(b.email);
        });
      }

      function renderCtvCommission() {
        var tbody = $("comm-ctv-tbody");
        if (!tbody) return;
        var rows = buildCtvCommissionRows();
        var allCtvOrders = (state.paymentRequests || []).filter(isCtvApprovedOrder);
        var totalUnpaidOrders = allCtvOrders.filter(function (o) { return !o.commissionSettled; });
        var totalUnpaidComm = totalUnpaidOrders.reduce(function (s, o) { return s + calcOrderCommission(o); }, 0);
        var totalPaidComm = (state.ctvSettlements || []).reduce(function (s, x) { return s + (Number(x.commissionAmount) || 0); }, 0);
        if (!totalPaidComm) {
          totalPaidComm = allCtvOrders.filter(function (o) { return o.commissionSettled; })
            .reduce(function (s, o) { return s + calcOrderCommission(o); }, 0);
        }
        var periodOrders = allCtvOrders.filter(commPeriodMatch);
        var periodRev = periodOrders.reduce(function (s, o) { return s + (Number(o.amount) || 0); }, 0);

        if ($("comm-kpi-unpaid")) $("comm-kpi-unpaid").textContent = formatVnd(totalUnpaidComm);
        if ($("comm-kpi-unpaid-sub")) $("comm-kpi-unpaid-sub").textContent = totalUnpaidOrders.length + " đơn chờ trả (theo % từng CTV)";
        if ($("comm-kpi-paid")) $("comm-kpi-paid").textContent = formatVnd(totalPaidComm);
        if ($("comm-kpi-paid-sub")) $("comm-kpi-paid-sub").textContent = (state.ctvSettlements || []).length + " đợt đã chuyển khoản";
        if ($("comm-kpi-orders")) $("comm-kpi-orders").textContent = String(periodOrders.length);
        if ($("comm-kpi-orders-sub")) {
          var pLabels = { unpaid: "Đơn chưa tất toán", cur_month: "Trong tháng này", prev_month: "Trong tháng trước", all: "Tất cả thời gian" };
          $("comm-kpi-orders-sub").textContent = pLabels[state.commPeriod || "unpaid"] || "Theo kỳ chọn";
        }
        if ($("comm-kpi-rev")) $("comm-kpi-rev").textContent = formatVnd(periodRev);

        if (!rows.length) {
          tbody.innerHTML = '<tr><td colspan="6" class="empty-row">Chưa có CTV hoặc đơn CTV đã duyệt nào.</td></tr>';
        } else {
          var html = "";
          rows.forEach(function (row) {
            var c = row.staff;
            var hasBank = Boolean(c.payoutBankId && c.payoutAccNo);
            var bankTxt = hasBank
              ? '<span class="badge approved">📱 Có VietQR</span><br><small style="color:var(--muted);">' + esc(c.payoutBankName || BANK_NAMES[c.payoutBankId] || c.payoutBankId) + " · " + esc(c.payoutAccNo) + (c.payoutAccName ? "<br>" + esc(c.payoutAccName) : "") + "</small>"
              : '<span class="badge rejected">Chưa có QR</span>';
            var extraTag = c._unlisted ? ' <span class="badge admin-ro">Ngoài DS CTV</span>' : "";
            var disableSettle = row.unpaidComm <= 0 ? " disabled" : "";
            html += '<tr data-comm-email="' + esc(row.email) + '">' +
              '<td><strong>' + esc(c.name || row.email) + '</strong>' + extraTag + ' <span class="badge vip">' + row.commissionPct + '%</span><br><small style="color:var(--muted);">' + esc(row.email) + '</small></td>' +
              '<td>' + bankTxt + '</td>' +
              '<td><strong>' + row.unpaidOrders.length + ' đơn</strong><br><small style="color:var(--muted);">Doanh thu: ' + esc(formatVnd(row.unpaidRev)) + '</small></td>' +
              '<td><strong style="font-size:0.95rem;">' + esc(formatVnd(row.unpaidComm)) + '</strong><br><small style="color:var(--muted);">' + row.commissionPct + '% × ' + esc(formatVnd(row.unpaidRev)) + '</small></td>' +
              '<td><strong>' + esc(formatVnd(row.settledComm)) + '</strong><br><small style="color:var(--muted);">' + row.settledOrders.length + ' đơn đã trả</small></td>' +
              '<td style="white-space:nowrap;">' +
                '<button type="button" class="btn xs" data-comm-detail="' + esc(row.email) + '">📋 Chi tiết (' + row.periodOrders.length + ')</button> ' +
                '<button type="button" class="btn xs amber" data-comm-settle="' + esc(row.email) + '"' + disableSettle + '>📱 QR &amp; Tất toán</button>' +
              '</td>' +
            '</tr>';

            if (state.expandedCommEmail === row.email) {
              var detailRows = row.periodOrders.length
                ? row.periodOrders.map(function (o) {
                  var pm = getProductMeta(o.product);
                  var st = o.commissionSettled
                    ? '<span class="badge approved">✓ Đã tất toán</span>'
                    : '<span class="badge pending">⏳ Chưa trả</span>';
                  return '<tr>' +
                    '<td>' + esc(formatDateTimeVi(o.reviewedMs || o.createdMs)) + '</td>' +
                    '<td>' + esc(o.displayName || o.email || "Học viên") + '</td>' +
                    '<td><span class="badge ' + pm.cls + '">' + esc(pm.short) + '</span></td>' +
                    '<td><code>' + esc(o.txCode || "—") + '</code></td>' +
                    '<td>' + esc(formatVnd(o.amount)) + '</td>' +
                    '<td><strong>' + esc(formatVnd(calcOrderCommission(o))) + '</strong></td>' +
                    '<td>' + st + '</td>' +
                  '</tr>';
                }).join("")
                : '<tr><td colspan="7" class="empty-row">Không có đơn nào trong kỳ lọc hiện tại.</td></tr>';
              html += '<tr class="detail-row"><td colspan="6"><div class="tbl-scroll"><table class="compact comm-detail-tbl">' +
                '<thead><tr><th>Thời gian duyệt</th><th>Học viên</th><th>Gói</th><th>Mã CK</th><th>Tiền đơn</th><th>Hoa hồng</th><th>Trạng thái</th></tr></thead>' +
                '<tbody>' + detailRows + '</tbody></table></div></td></tr>';
            }
          });
          tbody.innerHTML = html;

          tbody.querySelectorAll("[data-comm-detail]").forEach(function (b) {
            b.addEventListener("click", function () {
              var em = b.getAttribute("data-comm-detail");
              state.expandedCommEmail = state.expandedCommEmail === em ? null : em;
              renderCtvCommission();
            });
          });
          tbody.querySelectorAll("[data-comm-settle]").forEach(function (b) {
            b.addEventListener("click", function () {
              openSettleModal(b.getAttribute("data-comm-settle"));
            });
          });
        }

        var histBody = $("comm-history-tbody");
        if (histBody) {
          var hist = state.ctvSettlements || [];
          if (!hist.length) {
            histBody.innerHTML = '<tr><td colspan="7" class="empty-row">Chưa có đợt tất toán hoa hồng nào.</td></tr>';
          } else {
            histBody.innerHTML = hist.map(function (s) {
              var bankInfo = s.bankAccNo
                ? esc((s.bankName || s.bankId || "") + " · " + s.bankAccNo)
                : '<span style="color:var(--muted);">—</span>';
              return '<tr data-settlement-id="' + esc(s.id) + '">' +
                '<td><small>' + esc(formatDateTimeVi(s.settledMs)) + '</small></td>' +
                '<td><strong>' + esc(s.ctvName || s.ctvEmail) + '</strong><br><small style="color:var(--muted);">' + esc(s.ctvEmail) + '</small></td>' +
                '<td><strong>' + (Number(s.orderCount) || 0) + '</strong></td>' +
                '<td>' + esc(formatVnd(s.totalRevenue)) + '</td>' +
                '<td><strong>' + esc(formatVnd(s.commissionAmount)) + '</strong></td>' +
                '<td>' + bankInfo + '</td>' +
                '<td>' + esc(s.note || "—") + '</td>' +
              '</tr>';
            }).join("");
          }
        }
      }

      function openSettleModal(email) {
        var rows = buildCtvCommissionRows();
        var row = rows.find(function (x) { return x.email === String(email || "").toLowerCase(); });
        if (!row || !row.unpaidOrders.length) return;
        var c = row.staff;
        var vn = new Date(Date.now() + 7 * 3600000);
        var ddmm = String(vn.getUTCDate()).padStart(2, "0") + String(vn.getUTCMonth() + 1).padStart(2, "0");
        var totalRev = row.unpaidRev;
        var commAmt = row.unpaidComm;
        var txNote = ("TT HOA HONG CTV " + toAsciiUpper(c.name || row.email.split("@")[0]).slice(0, 18) + " " + ddmm).trim();
        var ctx = {
          email: row.email,
          name: c.name || row.email,
          orders: row.unpaidOrders.slice(),
          totalRevenue: totalRev,
          commissionPct: row.commissionPct,
          commissionAmount: commAmt,
          bankId: String(c.payoutBankId || "").trim().toUpperCase(),
          bankName: String(c.payoutBankName || BANK_NAMES[c.payoutBankId] || c.payoutBankId || "").trim(),
          accNo: String(c.payoutAccNo || "").trim().replace(/\s+/g, ""),
          accName: toAsciiUpper(c.payoutAccName || ""),
          txNote: txNote
        };
        state.activeSettleCtx = ctx;

        $("settle-modal-ctv").textContent = ctx.name + " · " + ctx.email;
        $("settle-modal-summary").innerHTML =
          '<div><div style="font-weight:700;">' + ctx.orders.length + ' đơn duyệt chưa tất toán</div>' +
          '<small>Tổng doanh thu đơn: <strong>' + esc(formatVnd(ctx.totalRevenue)) + '</strong> · Tỷ lệ: <strong>' + ctx.commissionPct + '%</strong></small></div>' +
          '<div style="text-align:right;"><div style="font-size:0.72rem;font-weight:700;opacity:0.8;">CẦN CHUYỂN KHOẢN</div>' +
          '<div class="settle-amount-val">' + esc(formatVnd(ctx.commissionAmount)) + '</div></div>';

        var qrUrl = buildVietQrUrl(ctx.bankId, ctx.accNo, ctx.accName, ctx.commissionAmount, ctx.txNote);
        var qrImg = $("settle-qr-img");
        var qrEmpty = $("settle-qr-empty");
        var qrLbl = $("settle-qr-lbl");
        if (qrUrl) {
          qrImg.src = qrUrl;
          qrImg.classList.remove("hidden");
          qrEmpty.classList.add("hidden");
          qrLbl.textContent = ctx.bankName + " · " + ctx.accNo + " · " + formatVnd(ctx.commissionAmount);
        } else {
          qrImg.removeAttribute("src");
          qrImg.classList.add("hidden");
          qrEmpty.classList.remove("hidden");
          qrLbl.textContent = "Chưa có tài khoản ngân hàng";
        }

        $("settle-bank-meta").innerHTML =
          '<div class="settle-meta-row"><span class="settle-meta-lbl">Ngân hàng</span><strong>' + esc(ctx.bankName || "Chưa thiết lập") + '</strong></div>' +
          '<div class="settle-meta-row"><span class="settle-meta-lbl">Số tài khoản</span><span><code>' + esc(ctx.accNo || "—") + '</code> ' + (ctx.accNo ? '<button type="button" class="btn xs" id="btn-copy-stl-acc">Copy</button>' : "") + '</span></div>' +
          '<div class="settle-meta-row"><span class="settle-meta-lbl">Chủ tài khoản</span><strong>' + esc(ctx.accName || "—") + '</strong></div>' +
          '<div class="settle-meta-row"><span class="settle-meta-lbl">Số tiền (' + ctx.commissionPct + '%)</span><strong>' + esc(formatVnd(ctx.commissionAmount)) + '</strong></div>' +
          '<div class="settle-meta-row"><span class="settle-meta-lbl">Nội dung CK</span><span><code style="font-size:0.72rem;">' + esc(ctx.txNote) + '</code> <button type="button" class="btn xs" id="btn-copy-stl-note">Copy</button></span></div>';

        if ($("btn-copy-stl-acc")) {
          $("btn-copy-stl-acc").addEventListener("click", function () { copyTextWithFeedback(this, ctx.accNo, "Copy"); });
        }
        if ($("btn-copy-stl-note")) {
          $("btn-copy-stl-note").addEventListener("click", function () { copyTextWithFeedback(this, ctx.txNote, "Copy"); });
        }

        $("settle-orders-preview").innerHTML = ctx.orders.map(function (o) {
          var pm = getProductMeta(o.product);
          return '<tr>' +
            '<td><small>' + esc(formatDateTimeVi(o.reviewedMs || o.createdMs)) + '</small></td>' +
            '<td>' + esc(o.displayName || o.email || "HV") + '<br><small style="color:var(--muted);">' + esc(pm.short) + '</small></td>' +
            '<td><code>' + esc(o.txCode || "—") + '</code></td>' +
            '<td>' + esc(formatVnd(o.amount)) + '</td>' +
            '<td><strong>' + esc(formatVnd(calcOrderCommission(o))) + '</strong></td>' +
          '</tr>';
        }).join("");

        $("settle-note-input").value = "";
        $("btn-confirm-settle").disabled = false;
        $("comm-settle-modal").classList.remove("hidden");
      }

      function closeSettleModal() {
        state.activeSettleCtx = null;
        if ($("comm-settle-modal")) $("comm-settle-modal").classList.add("hidden");
      }

      async function confirmSettleCommission() {
        var ctx = state.activeSettleCtx;
        if (!ctx || !ctx.orders.length) return;
        var btn = $("btn-confirm-settle");
        btn.disabled = true;
        var note = $("settle-note-input").value.trim().slice(0, 160);
        var now = Date.now();
        var settlementId = "stl_" + now + "_" + Math.random().toString(36).slice(2, 6);
        var orderIds = ctx.orders.map(function (o) { return o.id; });
        var adminEmail = getCurrentAdminEmail();
        var stlObj = {
          id: settlementId,
          ctvEmail: ctx.email,
          ctvName: ctx.name,
          orderIds: orderIds,
          orderCount: orderIds.length,
          totalRevenue: ctx.totalRevenue,
          commissionPct: ctx.commissionPct,
          commissionAmount: ctx.commissionAmount,
          bankId: ctx.bankId,
          bankName: ctx.bankName,
          bankAccNo: ctx.accNo,
          bankAccName: ctx.accName,
          note: note,
          settledBy: adminEmail,
          settledMs: now
        };
        try {
          if (state.demo) {
            state.paymentRequests = state.paymentRequests.map(function (r) {
              if (orderIds.indexOf(r.id) < 0) return r;
              return Object.assign({}, r, {
                commissionSettled: true,
                commissionSettlementId: settlementId,
                commissionSettledMs: now,
                commissionAmount: calcOrderCommission(r)
              });
            });
            state.ctvSettlements = [stlObj].concat(state.ctvSettlements || []);
            closeSettleModal();
            renderCtvCommission();
            showBoxMsg("comm-msg", "ok", "✓ (Demo) Đã tất toán " + formatVnd(ctx.commissionAmount) + " cho " + ctx.name + " (" + orderIds.length + " đơn).");
            return;
          }
          var api = window.KETAuth;
          var fs = api._fb.fsMod;
          var db = api._fb.db;
          var chunks = [];
          for (var i = 0; i < ctx.orders.length; i += 400) chunks.push(ctx.orders.slice(i, i + 400));
          for (var ci = 0; ci < chunks.length; ci++) {
            var chunk = chunks[ci];
            if (typeof fs.writeBatch === "function") {
              var batch = fs.writeBatch(db);
              if (ci === 0) {
                var docData = Object.assign({}, stlObj, { settledAt: fs.serverTimestamp() });
                delete docData.id;
                delete docData.settledMs;
                batch.set(fs.doc(db, "ctv_settlements", settlementId), docData);
              }
              chunk.forEach(function (ord) {
                batch.set(fs.doc(db, "payment_requests", ord.id), {
                  commissionSettled: true,
                  commissionSettlementId: settlementId,
                  commissionSettledAt: fs.serverTimestamp(),
                  commissionAmount: calcOrderCommission(ord)
                }, { merge: true });
              });
              await batch.commit();
            } else {
              if (ci === 0) {
                var d2 = Object.assign({}, stlObj, { settledAt: fs.serverTimestamp() });
                delete d2.id;
                delete d2.settledMs;
                await fs.setDoc(fs.doc(db, "ctv_settlements", settlementId), d2);
              }
              await Promise.all(chunk.map(function (ord) {
                return fs.setDoc(fs.doc(db, "payment_requests", ord.id), {
                  commissionSettled: true,
                  commissionSettlementId: settlementId,
                  commissionSettledAt: fs.serverTimestamp(),
                  commissionAmount: calcOrderCommission(ord)
                }, { merge: true });
              }));
            }
          }
          state.paymentRequests = state.paymentRequests.map(function (r) {
            if (orderIds.indexOf(r.id) < 0) return r;
            return Object.assign({}, r, {
              commissionSettled: true,
              commissionSettlementId: settlementId,
              commissionSettledMs: now,
              commissionAmount: calcOrderCommission(r)
            });
          });
          state.ctvSettlements = [stlObj].concat(state.ctvSettlements || []);
          closeSettleModal();
          renderCtvCommission();
          showBoxMsg("comm-msg", "ok", "✓ Đã tất toán " + formatVnd(ctx.commissionAmount) + " cho " + ctx.name + " (" + orderIds.length + " đơn) và lưu lịch sử!");
        } catch (err) {
          btn.disabled = false;
          handleFirestoreErr("comm-msg", "Lỗi tất toán hoa hồng", err);
        }
      }

      function exportCommissionCsv() {
        var header = ["CTV", "Email", "Ngan hang", "STK", "Chu TK", "Don chua tat toan", "Doanh thu chua tra", "Hoa hong 25% can tra", "Don da tat toan", "Da tat toan"];
        var lines = [header.join(",")];
        buildCtvCommissionRows().forEach(function (r) {
          lines.push([
            r.staff.name || "",
            r.email,
            r.staff.payoutBankName || r.staff.payoutBankId || "",
            r.staff.payoutAccNo || "",
            r.staff.payoutAccName || "",
            r.unpaidOrders.length,
            r.unpaidRev,
            r.unpaidComm,
            r.settledOrders.length,
            r.settledComm
          ].map(csvCell).join(","));
        });
        var blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "hoa-hong-ctv-" + dayKeyOffset(0) + ".csv";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      }

      function renderReferrals() {
        var adminRows = (state.referralCodes || []).map(function (c) { return Object.assign({}, c, { _src: "admin" }); });
        var ctvRows = (state.ctvPromoCodes || []).map(function (c) { return Object.assign({}, c, { _src: "ctv" }); });
        var rows = adminRows.concat(ctvRows);
        $("ref-count-lbl").textContent = rows.length + " mã (" + rows.filter(function (c) { return c.active !== false; }).length + " đang bật)";
        if (!rows.length) {
          $("ref-tbody").innerHTML = '<tr><td colspan="7" class="empty-row">Chưa có mã giới thiệu nào. Thêm mã mới ở khung phía trên.</td></tr>';
          return;
        }
        var refApi = window.KETReferral;
        $("ref-tbody").innerHTML = rows.map(function (c) {
          var active = c.active !== false;
          var usedLearners = state.learners.filter(function (u) {
            return String(u.referralCode || "").toUpperCase() === c.code;
          }).length;
          var usedOrders = c._src === "ctv" ? state.paymentRequests.filter(function (r) {
            return String(r.referralCode || "").toUpperCase() === c.code;
          }).length : 0;
          var used = Math.max(usedLearners, usedOrders);
          var ownerEm = String(c.ownerEmail || c.createdBy || "").trim().toLowerCase();
          var typeBadge = c._src === "ctv"
            ? (c.type === "track"
              ? '<span class="badge approved">🏷 Mã giới thiệu CTV</span>'
              : '<span class="badge rejected">⚠ Mã KM CTV cũ (vô hiệu)</span>')
            : (c.type === "free"
              ? '<span class="badge approved">🎁 FREE 100%</span>'
              : c.type === "discount"
                ? '<span class="badge vip">💸 Giảm ' + (Number(c.discountPct) || 50) + '%</span>'
                : '<span class="badge pending">📊 Thống kê CTV</span>');
          var scopeTxt = refApi ? refApi.describeScopes(c.scopes) : (Array.isArray(c.scopes) ? c.scopes.join(", ") : "Toàn bộ web");
          var srcTag = c._src === "ctv"
            ? ('<br><span class="badge ktdl" style="margin-top:2px;">🤝 ' + esc(ownerEm || "CTV") + '</span>')
            : '';
          return '<tr data-ref-code="' + esc(c.code) + '" data-ref-src="' + esc(c._src) + '">' +
            '<td><code style="color:#7DD3FC;font-weight:800;">' + esc(c.code) + '</code>' + srcTag + '</td>' +
            '<td>' + typeBadge + '</td>' +
            '<td>' + esc(scopeTxt) + '</td>' +
            '<td><strong class="ref-used-cnt">' + used + '</strong></td>' +
            '<td>' + esc(c.note || "—") + '</td>' +
            '<td>' + (active ? '<span class="badge approved">Đang bật</span>' : '<span class="badge rejected">Đã tắt</span>') + '</td>' +
            '<td style="white-space:nowrap;">' +
              '<button type="button" class="btn xs ' + (active ? "amber" : "green") + '" data-ref-toggle="' + esc(c.code) + '" data-ref-src="' + esc(c._src) + '">' + (active ? "Tắt" : "Bật") + '</button> ' +
              '<button type="button" class="btn xs" data-ref-copy="' + esc(c.code) + '">🔗 Copy link</button> ' +
              '<button type="button" class="btn xs red" data-ref-del="' + esc(c.code) + '" data-ref-src="' + esc(c._src) + '">🗑 Xóa</button>' +
            '</td>' +
          '</tr>';
        }).join("");

        $("ref-tbody").querySelectorAll("[data-ref-toggle]").forEach(function (b) {
          b.addEventListener("click", async function () {
            var code = b.getAttribute("data-ref-toggle");
            var src = b.getAttribute("data-ref-src");
            if (src === "ctv") {
              var row = state.ctvPromoCodes.find(function (c) { return c.code === code; });
              if (!row) return;
              var nextActive = row.active === false;
              if (!state.demo) {
                try {
                  var api = window.KETAuth;
                  await api._fb.fsMod.setDoc(api._fb.fsMod.doc(api._fb.db, "promo_codes", code), { active: nextActive }, { merge: true });
                } catch (err) { handleFirestoreErr("ref-msg", "Lỗi cập nhật mã CTV", err); return; }
              }
              state.ctvPromoCodes = state.ctvPromoCodes.map(function (c) { return c.code === code ? Object.assign({}, c, { active: nextActive }) : c; });
              if (window.KETReferral) window.KETReferral.setCtvCodesFromCloud(state.ctvPromoCodes);
              renderReferrals();
              showBoxMsg("ref-msg", "ok", "✓ Đã đổi trạng thái mã CTV " + code + ".");
              return;
            }
            var next = state.referralCodes.map(function (c) {
              return c.code === code ? Object.assign({}, c, { active: c.active === false }) : c;
            });
            saveReferralCodes(next, "Đã đổi trạng thái mã " + code + ".");
          });
        });
        $("ref-tbody").querySelectorAll("[data-ref-copy]").forEach(function (b) {
          b.addEventListener("click", function () {
            var code = b.getAttribute("data-ref-copy");
            var link = getSiteBaseUrl() + "?ref=" + encodeURIComponent(code);
            if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).catch(function () {});
            b.textContent = "✓ Đã copy";
            setTimeout(function () { b.textContent = "🔗 Copy link"; }, 1800);
          });
        });
        $("ref-tbody").querySelectorAll("[data-ref-del]").forEach(function (b) {
          b.addEventListener("click", async function () {
            var code = b.getAttribute("data-ref-del");
            var src = b.getAttribute("data-ref-src");
            if (src === "ctv") {
              var oldRow = state.ctvPromoCodes.find(function (c) { return c.code === code; });
              var ownEm = oldRow ? String(oldRow.ownerEmail || oldRow.createdBy || "").trim().toLowerCase() : "";
              if (!state.demo) {
                try {
                  var api = window.KETAuth;
                  await api._fb.fsMod.deleteDoc(api._fb.fsMod.doc(api._fb.db, "promo_codes", code));
                  if (ownEm) {
                    await api._fb.fsMod.setDoc(api._fb.fsMod.doc(api._fb.db, "ctv_staff", ownEm), { refCode: "" }, { merge: true }).catch(function () {});
                  }
                } catch (err) { handleFirestoreErr("ref-msg", "Lỗi xóa mã CTV", err); return; }
              }
              state.ctvPromoCodes = state.ctvPromoCodes.filter(function (c) { return c.code !== code; });
              if (ownEm) {
                state.ctvStaff = state.ctvStaff.map(function (x) {
                  return x.email === ownEm && String(x.refCode || "").toUpperCase() === code ? Object.assign({}, x, { refCode: "" }) : x;
                });
              }
              if (window.KETReferral) window.KETReferral.setCtvCodesFromCloud(state.ctvPromoCodes);
              renderReferrals();
              renderCtvStaff();
              showBoxMsg("ref-msg", "ok", "✓ Đã xóa mã CTV " + code + (ownEm ? (" và reset hạn mức cho " + ownEm) : "") + ".");
              return;
            }
            var next = state.referralCodes.filter(function (c) { return c.code !== code; });
            saveReferralCodes(next, "Đã xóa mã " + code + ".");
          });
        });
      }

      function revMonthKeyFromMs(ms) {
        var vn = new Date((Number(ms) || Date.now()) + 7 * 3600000);
        return vn.getUTCFullYear() + "-" + String(vn.getUTCMonth() + 1).padStart(2, "0");
      }

      function revShiftMonth(key, delta) {
        var p = String(key || "").split("-");
        var d = new Date(Date.UTC(Number(p[0]) || 2026, (Number(p[1]) || 1) - 1 + delta, 1));
        return d.getUTCFullYear() + "-" + String(d.getUTCMonth() + 1).padStart(2, "0");
      }

      function revLabelMonth(key) {
        if (key === "ALL") return "Tất cả tháng";
        var p = String(key || "").split("-");
        return p.length === 2 ? ("T" + p[1] + "/" + p[0]) : key;
      }

      function revOrderMonth(o) {
        return revMonthKeyFromMs(o.reviewedMs || o.createdMs || Date.now());
      }

      function formatShortVnd(n) {
        var v = Number(n) || 0;
        if (v >= 1000000) return (v / 1000000).toFixed(1).replace(/\.0$/, "") + "tr";
        if (v >= 1000) return Math.round(v / 1000) + "k";
        return v ? (v + "đ") : "";
      }

      function renderRevenue() {
        var now = Date.now();
        var cur = revMonthKeyFromMs(now);
        var set = Object.create(null);
        set[cur] = true;
        for (var i = 1; i < 6; i++) set[revShiftMonth(cur, -i)] = true;
        (state.paymentRequests || []).forEach(function (r) { set[revOrderMonth(r)] = true; });
        var keys = Object.keys(set).sort().reverse();
        if (!state.revMonth || (state.revMonth !== "ALL" && !set[state.revMonth])) state.revMonth = cur;

        var selEl = $("rev-month-select");
        selEl.innerHTML = keys.map(function (k) {
          return '<option value="' + esc(k) + '"' + (k === state.revMonth ? " selected" : "") + '>' + esc(revLabelMonth(k)) + (k === cur ? " (Tháng này)" : "") + '</option>';
        }).join("") + '<option value="ALL"' + (state.revMonth === "ALL" ? " selected" : "") + '>Tất cả các tháng</option>';

        var sel = state.revMonth;
        var allApproved = (state.paymentRequests || []).filter(function (r) { return r.status === "approved"; });
        var totalAll = allApproved.reduce(function (s, r) { return s + (Number(r.amount) || 0); }, 0);
        $("rev-total-all").textContent = formatVnd(totalAll);
        $("rev-total-sub").textContent = allApproved.length + " đơn đã duyệt (tất cả thời gian)";

        var inPeriod = allApproved.filter(function (r) { return sel === "ALL" || revOrderMonth(r) === sel; });
        var monthSum = inPeriod.reduce(function (s, r) { return s + (Number(r.amount) || 0); }, 0);
        var prevKey = sel === "ALL" ? revShiftMonth(cur, -1) : revShiftMonth(sel, -1);
        var prevSum = allApproved.filter(function (r) { return revOrderMonth(r) === prevKey; })
          .reduce(function (s, r) { return s + (Number(r.amount) || 0); }, 0);
        var diffPct = prevSum > 0 ? Math.round(((monthSum - prevSum) / prevSum) * 100) : (monthSum > 0 ? 100 : 0);
        $("rev-month-lbl").textContent = sel === "ALL" ? "Doanh thu (tất cả tháng)" : ("Doanh thu " + revLabelMonth(sel));
        $("rev-month-val").textContent = formatVnd(monthSum);
        $("rev-month-sub").textContent = inPeriod.length + " đơn · " + (sel === "ALL" ? ("Tháng trước: " + formatVnd(prevSum)) : ((diffPct >= 0 ? "+" : "") + diffPct + "% so với " + revLabelMonth(prevKey)));

        var todayKey = dayKeyOffset(0);
        var rev7d = allApproved.filter(function (r) {
          var t = Number(r.reviewedMs || r.createdMs) || 0;
          return t && (now - t) <= 7 * 86400000;
        }).reduce(function (s, r) { return s + (Number(r.amount) || 0); }, 0);
        var revToday = allApproved.filter(function (r) {
          var t = Number(r.reviewedMs || r.createdMs) || 0;
          if (!t) return false;
          try {
            return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(t)) === todayKey;
          } catch (_e) { return new Date(t).toISOString().slice(0, 10) === todayKey; }
        }).reduce(function (s, r) { return s + (Number(r.amount) || 0); }, 0);
        $("rev-7d-val").textContent = formatVnd(rev7d);
        $("rev-today-sub").textContent = "Hôm nay: " + formatVnd(revToday);

        var avgAll = allApproved.length ? Math.round(totalAll / allApproved.length) : 0;
        var pendingArr = (state.paymentRequests || []).filter(function (r) { return r.status === "pending"; });
        var pendingSum = pendingArr.reduce(function (s, r) { return s + (Number(r.amount) || 0); }, 0);
        $("rev-avg-val").textContent = formatVnd(avgAll);
        $("rev-pending-sub").textContent = "Chờ duyệt: " + pendingArr.length + " đơn (~" + formatVnd(pendingSum) + ")";

        // 6-month chart
        var bars = [];
        for (var j = 5; j >= 0; j--) {
          var mk = revShiftMonth(cur, -j);
          var sum = allApproved.filter(function (r) { return revOrderMonth(r) === mk; })
            .reduce(function (s, r) { return s + (Number(r.amount) || 0); }, 0);
          bars.push({ mk: mk, sum: sum });
        }
        var maxV = Math.max(1000, bars.reduce(function (m, b) { return Math.max(m, b.sum); }, 0));
        $("admin-rev-chart").innerHTML = bars.map(function (b) {
          var h = b.sum > 0 ? Math.max(8, Math.round((b.sum / maxV) * 100)) : 4;
          return '<div class="rev-bar-col" title="' + esc(revLabelMonth(b.mk) + ": " + formatVnd(b.sum)) + '">' +
            '<span class="rev-bar-val">' + esc(formatShortVnd(b.sum)) + '</span>' +
            '<div class="rev-bar-track"><div class="rev-bar-fill' + (b.mk === sel ? " selected" : "") + '" style="height:' + h + '%"></div></div>' +
            '<span class="rev-bar-lbl">' + esc(revLabelMonth(b.mk)) + '</span></div>';
        }).join("");

        // Breakdown by product
        var prodMap = Object.create(null);
        inPeriod.forEach(function (r) {
          var pk = r.product || "listening_vip";
          if (!prodMap[pk]) prodMap[pk] = { count: 0, sum: 0 };
          prodMap[pk].count += 1;
          prodMap[pk].sum += Number(r.amount) || 0;
        });
        var prodKeys = Object.keys(prodMap).sort(function (a, b) { return prodMap[b].sum - prodMap[a].sum; });
        $("admin-rev-by-prod").innerHTML = prodKeys.length
          ? prodKeys.map(function (pk) {
            var pm = getProductMeta(pk);
            return '<tr><td><span class="badge ' + pm.cls + '">' + esc(pm.label) + '</span></td><td>' + prodMap[pk].count + '</td><td><strong>' + esc(formatVnd(prodMap[pk].sum)) + '</strong></td></tr>';
          }).join("")
          : '<tr><td colspan="3" class="empty-row">Chưa có đơn duyệt trong kỳ này.</td></tr>';

        // Breakdown by code
        var codeMap = Object.create(null);
        inPeriod.forEach(function (r) {
          var ck = String(r.referralCode || "").trim().toUpperCase() || "__NONE__";
          if (!codeMap[ck]) codeMap[ck] = { count: 0, sum: 0 };
          codeMap[ck].count += 1;
          codeMap[ck].sum += Number(r.amount) || 0;
        });
        var codeKeys = Object.keys(codeMap).sort(function (a, b) { return codeMap[b].sum - codeMap[a].sum; });
        $("admin-rev-by-code").innerHTML = codeKeys.length
          ? codeKeys.map(function (ck) {
            var lbl = ck === "__NONE__" ? '<span style="color:#94A3B8;">Không dùng mã</span>' : '<span class="badge ref-tag">🎟 ' + esc(ck) + '</span>';
            return '<tr><td>' + lbl + '</td><td>' + codeMap[ck].count + '</td><td><strong>' + esc(formatVnd(codeMap[ck].sum)) + '</strong></td></tr>';
          }).join("")
          : '<tr><td colspan="3" class="empty-row">Chưa có dữ liệu theo mã.</td></tr>';
      }

      function getOrderRefOwner(order) {
        var code = String((order && order.referralCode) || "").trim().toUpperCase();
        if (!code) return null;
        var matched = (state.ctvPromoCodes || []).find(function (c) {
          return c && String(c.code || "").trim().toUpperCase() === code && c.type === "track" && c.active !== false && (c.ownerEmail || c.createdBy);
        });
        if (!matched) return null;
        return {
          code: code,
          email: String(matched.ownerEmail || matched.createdBy || "").trim().toLowerCase(),
          name: String(matched.ownerName || "").trim()
        };
      }

      function isLikelyTestOrder(r) {
        if (!r) return false;
        if (isAdminEmail(r.email)) return true;
        var hay = normalizeSearchText([r.email, r.displayName, r.txCode, r.note].join(" "));
        return /(?:^|[^a-z0-9])(test\d*|demo\d*)(?:$|[^a-z0-9])|thu\s*nghiem/i.test(hay);
      }

      function pruneSelectedPayIds() {
        var valid = Object.create(null);
        (state.paymentRequests || []).forEach(function (r) {
          if (r && r.id) valid[r.id] = true;
        });
        Object.keys(state.selectedPayIds || {}).forEach(function (id) {
          if (!valid[id] || !state.selectedPayIds[id]) delete state.selectedPayIds[id];
        });
      }

      function getSelectedPayIds() {
        pruneSelectedPayIds();
        return Object.keys(state.selectedPayIds || {}).filter(function (id) { return Boolean(state.selectedPayIds[id]); });
      }

      function getFilteredPaymentRows() {
        var rows = state.paymentRequests || [];
        var activeFilter = state.payFilter || "all";
        var q = normalizeSearchText(state.paySearch);
        var sorted = rows.slice().sort(function (a, b) {
          var pa = a.status === "pending" ? 0 : (a.status === "approved" ? 1 : 2);
          var pb = b.status === "pending" ? 0 : (b.status === "approved" ? 1 : 2);
          if (pa !== pb) return pa - pb;
          return (Number(b.createdMs) || 0) - (Number(a.createdMs) || 0);
        });
        return sorted.filter(function (r) {
          if (activeFilter !== "all" && r.status !== activeFilter) return false;
          if (!q) return true;
          var pm = getProductMeta(r.product);
          var hay = normalizeSearchText([
            r.displayName, r.email, r.uid, r.txCode, r.note, r.referralCode, pm.label, pm.short, r.reviewedBy
          ].join(" "));
          return hay.indexOf(q) >= 0;
        });
      }

      function syncPayBulkBar(visibleRows) {
        var selectedIds = getSelectedPayIds();
        var selSet = Object.create(null);
        selectedIds.forEach(function (id) { selSet[id] = true; });
        var selectedSum = (state.paymentRequests || []).reduce(function (s, r) {
          return selSet[r.id] ? s + (Number(r.amount) || 0) : s;
        }, 0);
        var vis = Array.isArray(visibleRows) ? visibleRows : [];
        var visChecked = vis.filter(function (r) { return Boolean(selSet[r.id]); }).length;

        var bulkBtn = $("btn-pay-bulk-del");
        var clearBtn = $("btn-pay-clear-sel");
        var infoEl = $("pay-sel-info");
        var allCb = $("pay-select-all");
        if (bulkBtn) {
          bulkBtn.textContent = "🗑 Xóa đã chọn (" + selectedIds.length + ")";
          bulkBtn.classList.toggle("hidden", selectedIds.length <= 0);
        }
        if (clearBtn) clearBtn.classList.toggle("hidden", selectedIds.length <= 0);
        if (infoEl) {
          infoEl.textContent = "Đã chọn " + selectedIds.length + " đơn · tổng " + formatVnd(selectedSum);
          infoEl.classList.toggle("hidden", selectedIds.length <= 0);
        }
        if (allCb) {
          allCb.disabled = vis.length === 0;
          allCb.checked = vis.length > 0 && visChecked === vis.length;
          allCb.indeterminate = visChecked > 0 && visChecked < vis.length;
        }
      }

      function renderPayments() {
        var rows = state.paymentRequests || [];
        pruneSelectedPayIds();
        var pendingCnt = rows.filter(function (r) { return r.status === "pending"; }).length;
        var approvedCnt = rows.filter(function (r) { return r.status === "approved"; }).length;
        var rejectedCnt = rows.filter(function (r) { return r.status === "rejected"; }).length;
        if ($("pf-cnt-all")) $("pf-cnt-all").textContent = String(rows.length);
        if ($("pf-cnt-pending")) $("pf-cnt-pending").textContent = String(pendingCnt);
        if ($("pf-cnt-approved")) $("pf-cnt-approved").textContent = String(approvedCnt);
        if ($("pf-cnt-rejected")) $("pf-cnt-rejected").textContent = String(rejectedCnt);
        setTabBadgeCount("ops", pendingCnt);

        var activeFilter = state.payFilter || "all";
        document.querySelectorAll("[data-pay-filter]").forEach(function (btn) {
          var isAct = btn.getAttribute("data-pay-filter") === activeFilter;
          btn.classList.toggle("active", isAct);
          btn.setAttribute("aria-pressed", isAct ? "true" : "false");
        });

        var filtered = getFilteredPaymentRows();

        $("pay-count-lbl").textContent = filtered.length === rows.length
          ? (rows.length + " yêu cầu (" + pendingCnt + " chờ duyệt)")
          : (filtered.length + " / " + rows.length + " yêu cầu (" + pendingCnt + " chờ duyệt)");
        if (!rows.length) {
          $("pay-tbody").innerHTML = '<tr><td colspan="9" class="empty-row">Chưa có học viên nào gửi yêu cầu chuyển khoản VietQR.</td></tr>';
          syncPayBulkBar([]);
          return;
        }
        if (!filtered.length) {
          $("pay-tbody").innerHTML = '<tr><td colspan="9" class="empty-row">Không có đơn phù hợp với bộ lọc / từ khóa hiện tại.</td></tr>';
          syncPayBulkBar([]);
          return;
        }
        $("pay-tbody").innerHTML = filtered.map(function (r) {
          var pm = getProductMeta(r.product);
          var refOwner = getOrderRefOwner(r);
          var isChecked = Boolean(state.selectedPayIds && state.selectedPayIds[r.id]);
          var stBadge = r.status === "approved"
            ? '<span class="badge approved">✓ Đã duyệt</span>'
            : r.status === "rejected"
              ? '<span class="badge rejected">✕ Từ chối</span>'
              : '<span class="badge pending">⏳ Chờ duyệt</span>';
          if (r.reviewedBy) {
            stBadge += '<br><small style="color:#94A3B8;">bởi ' + esc(r.reviewedBy) + '</small>';
          }
          var proofCell = window.KETProof ? window.KETProof.renderThumbButton(r.proofImage, r.id) : '<span style="color:#94A3B8;">—</span>';
          var delBtn = '<button type="button" class="btn xs red" data-pay-del="' + esc(r.id) + '" title="Xóa vĩnh viễn đơn này khỏi danh sách &amp; doanh thu">🗑 Xóa</button>';
          var acts = "";
          if (r.status === "pending") {
            if (refOwner) {
              acts = '<span class="badge ktdl" style="display:inline-block;margin-bottom:4px;">🔒 Chỉ CTV ' + esc(refOwner.name || refOwner.email) + ' duyệt</span>' +
                '<div class="pay-row-acts">' +
                '<button type="button" class="btn xs amber" data-pay-ok="' + esc(r.id) + '" data-pay-uid="' + esc(r.uid) + '" data-pay-prod="' + esc(r.product || "listening_vip") + '" data-pay-ctv-owner="' + esc(refOwner.email) + '">⚡ Duyệt thay (Admin)</button>' +
                '<button type="button" class="btn xs red" data-pay-no="' + esc(r.id) + '" data-pay-ctv-owner="' + esc(refOwner.email) + '">✕ Từ chối</button>' +
                delBtn + '</div>';
            } else {
              acts = '<div class="pay-row-acts">' +
                '<button type="button" class="btn xs green" data-pay-ok="' + esc(r.id) + '" data-pay-uid="' + esc(r.uid) + '" data-pay-prod="' + esc(r.product || "listening_vip") + '">✓ Duyệt &amp; Mở</button>' +
                '<button type="button" class="btn xs red" data-pay-no="' + esc(r.id) + '">✕ Từ chối</button>' +
                delBtn + '</div>';
            }
          } else {
            acts = '<div class="pay-row-acts"><small style="color:#94A3B8;">Đã xử lý</small>' + delBtn + '</div>';
          }
          var refBadgeHtml = "";
          if (refOwner) {
            refBadgeHtml = '<br><span class="badge approved" style="margin-top:3px;">🔒 Riêng CTV: ' + esc(refOwner.name || refOwner.email) + ' (' + esc(refOwner.code) + ')</span>';
          } else if (r.referralCode) {
            refBadgeHtml = '<br><span class="badge ref-tag" style="margin-top:3px;">🎟 ' + esc(r.referralCode) + '</span>';
          } else if (r.status === "pending") {
            refBadgeHtml = '<br><span class="badge pending" style="margin-top:3px;">🌐 Đơn chung</span>';
          }
          return '<tr data-pay-id="' + esc(r.id) + '">' +
            '<td class="pay-cb-col"><input type="checkbox" class="pay-row-cb" data-pay-check="' + esc(r.id) + '"' + (isChecked ? ' checked' : '') + ' aria-label="Chọn đơn ' + esc(r.txCode || r.id) + '" /></td>' +
            '<td><strong>' + esc(r.displayName || "Học viên") + '</strong><br><small style="color:#94A3B8;">' + esc(r.email || r.uid) + '</small></td>' +
            '<td><span class="badge ' + pm.cls + '">' + esc(pm.label) + '</span>' + refBadgeHtml + '</td>' +
            '<td><code>' + esc(r.txCode) + '</code></td>' +
            '<td><strong>' + esc(formatVnd(r.amount)) + '</strong></td>' +
            '<td>' + esc(r.note || "—") + '</td>' +
            '<td>' + proofCell + '</td>' +
            '<td>' + stBadge + '</td>' +
            '<td>' + acts + '</td>' +
          '</tr>';
        }).join("");

        if (window.KETProof) {
          window.KETProof.bindThumbButtons($("pay-tbody"), function (id) {
            var row = rows.find(function (x) { return x.id === id; });
            if (!row) return null;
            return {
              dataUrl: row.proofImage,
              title: "Minh chứng CK · " + (row.displayName || "Học viên"),
              txCode: row.txCode,
              amount: row.amount
            };
          });
        }

        $("pay-tbody").querySelectorAll("[data-pay-check]").forEach(function (cb) {
          cb.addEventListener("change", function () {
            var id = cb.getAttribute("data-pay-check");
            if (!id) return;
            if (cb.checked) state.selectedPayIds[id] = true;
            else delete state.selectedPayIds[id];
            syncPayBulkBar(filtered);
          });
        });
        $("pay-tbody").querySelectorAll("[data-pay-ok]").forEach(function (b) {
          b.addEventListener("click", function () {
            var ctvOwner = b.getAttribute("data-pay-ctv-owner");
            if (ctvOwner && !window.confirm("Đơn này dùng mã giới thiệu riêng của CTV (" + ctvOwner + "). Chỉ CTV đó nên duyệt đơn này. Bạn chắc chắn muốn Admin duyệt thay không?")) return;
            approvePayment(b.getAttribute("data-pay-ok"), b.getAttribute("data-pay-uid"), b.getAttribute("data-pay-prod"));
          });
        });
        $("pay-tbody").querySelectorAll("[data-pay-no]").forEach(function (b) {
          b.addEventListener("click", function () {
            var ctvOwner = b.getAttribute("data-pay-ctv-owner");
            if (ctvOwner && !window.confirm("Đơn này thuộc mã giới thiệu riêng của CTV (" + ctvOwner + "). Bạn chắc chắn muốn từ chối thay không?")) return;
            rejectPayment(b.getAttribute("data-pay-no"));
          });
        });
        $("pay-tbody").querySelectorAll("[data-pay-del]").forEach(function (b) {
          b.addEventListener("click", function () {
            var id = b.getAttribute("data-pay-del");
            var row = rows.find(function (x) { return x.id === id; });
            if (!row) return;
            var pm = getProductMeta(row.product);
            var stTxt = row.status === "approved" ? "Đã duyệt" : (row.status === "rejected" ? "Từ chối" : "Chờ duyệt");
            var warnSettled = row.commissionSettled ? "\n⚠ Đơn này đã đánh dấu tất toán hoa hồng CTV." : "";
            var ok = window.confirm(
              "Xóa vĩnh viễn đơn này?\n" +
              "• Học viên: " + (row.displayName || "Học viên") + " (" + (row.email || row.uid) + ")\n" +
              "• Gói: " + pm.short + " · " + formatVnd(row.amount) + "\n" +
              "• Trạng thái: " + stTxt + warnSettled + "\n\n" +
              "Thao tác này không thu hồi quyền VIP đã mở (nếu có) và không thể hoàn tác."
            );
            if (!ok) return;
            deletePayments([id]);
          });
        });
        syncPayBulkBar(filtered);
      }

      async function setEntitlement(uid, patchObj, note) {
        if (!uid) return;
        var patch = Object.assign({}, patchObj || {});
        if (state.demo) {
          state.entitlements[uid] = Object.assign({}, state.entitlements[uid] || {}, patch, { note: note || "" });
          renderDashboard();
          return;
        }
        var api = window.KETAuth;
        var fs = api._fb.fsMod;
        var payload = Object.assign({}, patch, { note: note || "", updatedAt: fs.serverTimestamp() });
        await fs.setDoc(fs.doc(api._fb.db, "entitlements", uid), payload, { merge: true });
        state.entitlements[uid] = Object.assign({}, state.entitlements[uid] || {}, patch);
        renderDashboard();
      }

      async function approvePayment(reqId, uid, product) {
        var pm = getProductMeta(product);
        var adminEmail = getCurrentAdminEmail();
        var targetOrder = (state.paymentRequests || []).find(function (r) { return r && r.id === reqId; }) || null;
        try {
          if (state.demo) {
            state.paymentRequests = state.paymentRequests.map(function (r) {
              return r.id === reqId ? Object.assign({}, r, { status: "approved", reviewedMs: Date.now(), reviewedBy: adminEmail, reviewedByRole: "admin" }) : r;
            });
            await setEntitlement(uid, pm.patch, "Duyệt demo: " + pm.short);
            var demoMailOn = state.notifyCfg && state.notifyCfg.notifyStudentOnApprove !== false;
            showBoxMsg("pay-msg", "ok", "✓ (Demo) Đã duyệt và mở khóa " + pm.short + " cho UID " + uid + (demoMailOn && targetOrder && targetOrder.email ? (" · 📧 (Demo) Sẽ gửi Gmail tới " + targetOrder.email) : ""));
            return;
          }
          var api = window.KETAuth;
          var fs = api._fb.fsMod;
          var entPayload = Object.assign({}, pm.patch, { requestId: reqId, grantedAt: fs.serverTimestamp(), updatedAt: fs.serverTimestamp() });
          var reqPayload = { status: "approved", reviewedAt: fs.serverTimestamp(), reviewedBy: adminEmail, reviewedByRole: "admin" };
          if (typeof fs.writeBatch === "function") {
            var batch = fs.writeBatch(api._fb.db);
            batch.set(fs.doc(api._fb.db, "entitlements", uid), entPayload, { merge: true });
            batch.set(fs.doc(api._fb.db, "payment_requests", reqId), reqPayload, { merge: true });
            await batch.commit();
          } else {
            await Promise.all([
              fs.setDoc(fs.doc(api._fb.db, "entitlements", uid), entPayload, { merge: true }),
              fs.setDoc(fs.doc(api._fb.db, "payment_requests", reqId), reqPayload, { merge: true })
            ]);
          }
          state.entitlements[uid] = Object.assign({}, state.entitlements[uid] || {}, pm.patch);
          state.paymentRequests = state.paymentRequests.map(function (r) {
            return r.id === reqId ? Object.assign({}, r, { status: "approved", reviewedMs: Date.now(), reviewedBy: adminEmail, reviewedByRole: "admin" }) : r;
          });
          var mailSuffix = "";
          var nfAp = state.notifyCfg || {};
          if (window.KETOrderNotify && nfAp.enabled && nfAp.notifyStudentOnApprove !== false && window.KETOrderNotify.isValidWebhookUrl(nfAp.webhookUrl)) {
            var idTok = (api && typeof api.getIdToken === "function")
              ? await api.getIdToken().catch(function () { return ""; })
              : "";
            var apMailRes = await window.KETOrderNotify.notifyOrderApproved(nfAp.webhookUrl, {
              reqId: reqId,
              idToken: idTok,
              adminKey: nfAp.adminKey,
              fallbackOrder: targetOrder ? {
                email: targetOrder.email || "",
                displayName: targetOrder.displayName || "",
                product: product,
                productLabel: pm.short,
                amount: Number(targetOrder.amount) || 0,
                txCode: targetOrder.txCode || ""
              } : null
            }).catch(function () { return { ok: false, error: "network" }; });
            if (apMailRes && apMailRes.ok) {
              mailSuffix = apMailRes.deduped
                ? (" · Mail đã gửi trước đó tới " + (apMailRes.to || ""))
                : (" · 📧 Đã gửi Gmail báo " + (apMailRes.to || "học viên"));
            } else {
              mailSuffix = " · ⚠ Mở khóa OK nhưng chưa gửi được Gmail: " + ((apMailRes && apMailRes.error) || "kiểm tra Apps Script v5.3");
            }
          }
          showBoxMsg("pay-msg", "ok", "✓ Đã duyệt và mở khóa " + pm.short + " vĩnh viễn!" + mailSuffix);
          renderDashboard();
        } catch (err) {
          handleFirestoreErr("pay-msg", "Lỗi duyệt", err);
        }
      }

      async function rejectPayment(reqId) {
        var adminEmail = getCurrentAdminEmail();
        try {
          if (state.demo) {
            state.paymentRequests = state.paymentRequests.map(function (r) {
              return r.id === reqId ? Object.assign({}, r, { status: "rejected", reviewedMs: Date.now(), reviewedBy: adminEmail, reviewedByRole: "admin" }) : r;
            });
            showBoxMsg("pay-msg", "warn", "(Demo) Đã đánh dấu từ chối yêu cầu " + reqId);
            renderDashboard();
            return;
          }
          var api = window.KETAuth;
          var fs = api._fb.fsMod;
          await fs.setDoc(fs.doc(api._fb.db, "payment_requests", reqId), {
            status: "rejected", reviewedAt: fs.serverTimestamp(), reviewedBy: adminEmail, reviewedByRole: "admin"
          }, { merge: true });
          state.paymentRequests = state.paymentRequests.map(function (r) {
            return r.id === reqId ? Object.assign({}, r, { status: "rejected", reviewedMs: Date.now(), reviewedBy: adminEmail, reviewedByRole: "admin" }) : r;
          });
          showBoxMsg("pay-msg", "warn", "Đã từ chối yêu cầu.");
          renderDashboard();
        } catch (err) {
          handleFirestoreErr("pay-msg", "Lỗi cập nhật", err);
        }
      }

      async function deletePayments(reqIds) {
        var existingSet = Object.create(null);
        (state.paymentRequests || []).forEach(function (r) {
          if (r && r.id) existingSet[r.id] = true;
        });
        var ids = [];
        var seen = Object.create(null);
        (Array.isArray(reqIds) ? reqIds : []).forEach(function (id) {
          if (id && existingSet[id] && !seen[id]) {
            seen[id] = true;
            ids.push(id);
          }
        });
        if (!ids.length) return;
        var idSet = Object.create(null);
        ids.forEach(function (id) { idSet[id] = true; });
        try {
          if (state.demo) {
            state.paymentRequests = (state.paymentRequests || []).filter(function (r) { return !idSet[r.id]; });
            ids.forEach(function (id) { delete state.selectedPayIds[id]; });
            renderDashboard();
            showBoxMsg("pay-msg", "ok", "✓ (Demo) Đã xóa " + ids.length + " đơn khỏi danh sách & thống kê doanh thu.");
            return;
          }
          var api = window.KETAuth;
          var fs = api._fb.fsMod;
          var db = api._fb.db;
          if (ids.length === 1) {
            await fs.deleteDoc(fs.doc(db, "payment_requests", ids[0]));
          } else if (typeof fs.writeBatch === "function") {
            for (var i = 0; i < ids.length; i += 400) {
              var batch = fs.writeBatch(db);
              ids.slice(i, i + 400).forEach(function (id) {
                batch.delete(fs.doc(db, "payment_requests", id));
              });
              await batch.commit();
            }
          } else {
            await Promise.all(ids.map(function (id) {
              return fs.deleteDoc(fs.doc(db, "payment_requests", id));
            }));
          }
          state.paymentRequests = (state.paymentRequests || []).filter(function (r) { return !idSet[r.id]; });
          ids.forEach(function (id) { delete state.selectedPayIds[id]; });
          renderDashboard();
          showBoxMsg("pay-msg", "ok", "✓ Đã xóa vĩnh viễn " + ids.length + " đơn khỏi Firestore và cập nhật lại doanh thu (không thu hồi quyền VIP đã cấp nếu có).");
        } catch (err) {
          handleFirestoreErr("pay-msg", "Lỗi xóa đơn", err);
        }
      }

      function getCleanMomoDigits(raw) {
        return window.KETProof && typeof window.KETProof.cleanMomoPhone === "function"
          ? window.KETProof.cleanMomoPhone(raw)
          : String(raw || "").replace(/\D+/g, "");
      }

      function updatePriceRowUi(key, rawVal) {
        var cp = window.LMSCoursePrices;
        if (!cp) return;
        var def = cp.getDefault(key);
        var val = cp.normalizePrice(rawVal);
        var shortEl = document.querySelector('[data-price-short="' + key + '"]');
        var diffEl = document.querySelector('[data-price-diff="' + key + '"]');
        if (shortEl) {
          shortEl.textContent = val !== null ? formatShortPrice(val) : "Sai";
        }
        if (diffEl) {
          if (val === null) {
            diffEl.className = "price-diff up";
            diffEl.textContent = "1k–500k";
          } else if (val === def) {
            diffEl.className = "price-diff same";
            diffEl.textContent = "Mặc định";
          } else {
            var pct = Math.round(((val - def) / def) * 100);
            diffEl.className = "price-diff " + (val > def ? "up" : "down");
            diffEl.textContent = (val > def ? "Tăng " : "Giảm ") + Math.abs(pct) + "%";
          }
        }
      }

      function refreshPricesSummary() {
        var cp = window.LMSCoursePrices;
        var lbl = $("prices-summary-lbl");
        if (!cp || !lbl) return;
        var cat = cp.getCatalog();
        var changed = 0;
        cat.forEach(function (it) {
          var inp = document.querySelector('[data-price-input="' + it.key + '"]');
          var v = inp ? cp.normalizePrice(inp.value) : getCoursePrice(it.key);
          if (v !== null && v !== it.defaultPrice) changed++;
        });
        lbl.textContent = cat.length + " gói · " + (changed ? (changed + " gói đang đổi giá") : "tất cả đang ở giá mặc định");
        setTabBadgeCount("pricing", changed);
      }

      function renderCoursePrices() {
        var tbody = $("course-prices-tbody");
        var cp = window.LMSCoursePrices;
        if (!tbody || !cp) return;
        var cat = cp.getCatalog();
        tbody.innerHTML = cat.map(function (it) {
          var cur = getCoursePrice(it.key);
          var diffPct = Math.round(((cur - it.defaultPrice) / it.defaultPrice) * 100);
          var diffCls = cur === it.defaultPrice ? "same" : (cur > it.defaultPrice ? "up" : "down");
          var diffTxt = cur === it.defaultPrice ? "Mặc định" : ((cur > it.defaultPrice ? "Tăng " : "Giảm ") + Math.abs(diffPct) + "%");
          var searchTxt = normalizeSearchText([it.key, it.short, it.name, it.category].join(" "));
          return '<tr data-price-search-text="' + esc(searchTxt) + '">' +
            '<td><span class="badge ' + esc(it.cls) + '">' + esc(it.icon) + ' ' + esc(it.short) + '</span><br><small style="color:var(--muted);">' + esc(it.name) + ' · ' + esc(it.category) + '</small></td>' +
            '<td><strong>' + esc(formatVnd(it.defaultPrice)) + '</strong></td>' +
            '<td><div class="price-edit-cell">' +
              '<input type="number" class="input price-inp" data-price-input="' + esc(it.key) + '" min="1000" max="500000" step="1000" value="' + esc(String(cur)) + '" aria-label="Giá tiền ' + esc(it.name) + '" />' +
              '<span class="price-short-lbl" data-price-short="' + esc(it.key) + '">' + esc(formatShortPrice(cur)) + '</span>' +
              '<span class="price-diff ' + diffCls + '" data-price-diff="' + esc(it.key) + '">' + esc(diffTxt) + '</span>' +
            '</div></td>' +
            '<td><div class="price-quick-row">' +
              '<button type="button" class="btn xs" data-price-step="-5000" data-price-key-btn="' + esc(it.key) + '" title="Giảm 5.000đ">-5k</button>' +
              '<button type="button" class="btn xs" data-price-step="5000" data-price-key-btn="' + esc(it.key) + '" title="Tăng 5.000đ">+5k</button>' +
              '<button type="button" class="btn xs" data-price-reset="' + esc(it.key) + '" title="Đặt về mặc định ' + esc(formatVnd(it.defaultPrice)) + '">↺</button>' +
            '</div></td>' +
          '</tr>';
        }).join("");

        tbody.querySelectorAll("[data-price-input]").forEach(function (inp) {
          inp.addEventListener("input", function () {
            var key = inp.getAttribute("data-price-input");
            updatePriceRowUi(key, inp.value);
            refreshPricesSummary();
            if (key === "listening_vip" && $("cfg-amount")) {
              var n = cp.normalizePrice(inp.value);
              if (n !== null) {
                $("cfg-amount").value = String(n);
                updateQrPreview();
              }
            }
          });
        });

        tbody.querySelectorAll("[data-price-step]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var key = btn.getAttribute("data-price-key-btn");
            var delta = Number(btn.getAttribute("data-price-step")) || 0;
            var inp = tbody.querySelector('[data-price-input="' + key + '"]');
            if (!inp) return;
            var base = Number(inp.value) || cp.getDefault(key);
            var next = Math.min(cp.MAX_PRICE, Math.max(cp.MIN_PRICE, Math.round(base + delta)));
            inp.value = String(next);
            inp.dispatchEvent(new Event("input", { bubbles: true }));
          });
        });

        tbody.querySelectorAll("[data-price-reset]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var key = btn.getAttribute("data-price-reset");
            var inp = tbody.querySelector('[data-price-input="' + key + '"]');
            if (!inp) return;
            inp.value = String(cp.getDefault(key));
            inp.dispatchEvent(new Event("input", { bubbles: true }));
          });
        });

        refreshPricesSummary();
        applyPricesSearchFilter();
      }

      var qrFormDraft = {
        lastMode: "momo",
        momoPhone: "0876526310",
        momoName: "NGUYEN DUC THINH",
        bankAccountNo: "",
        bankAccountName: "NGUYEN DUC THINH"
      };

      function getBankLabelById(bankId) {
        var id = String(bankId || "").trim().toUpperCase();
        if (!id || id === "MOMO") return "Ví điện tử MoMo";
        if (window.KETProof && typeof window.KETProof.getBankName === "function") {
          return window.KETProof.getBankName(id);
        }
        return id;
      }

      function syncQrModeLabels(bankId) {
        var id = String(bankId || "MOMO").trim().toUpperCase();
        var isBank = id !== "MOMO";
        var bankName = getBankLabelById(id);
        var accLbl = $("lbl-cfg-account");
        var holderLbl = $("lbl-cfg-holder");
        var accInp = $("cfg-momo-phone");
        var previewBox = $("momo-preview-box");
        var previewEmpty = $("momo-preview-empty");
        var previewLbl = $("momo-preview-lbl");
        if (isBank) {
          if (accLbl) accLbl.textContent = "Số tài khoản " + bankName + " (4–30 ký tự)";
          if (accInp) {
            accInp.placeholder = "VD: 0123456789 hoặc STK ngân hàng";
            accInp.setAttribute("inputmode", "text");
          }
          if (holderLbl) holderLbl.textContent = "Tên chủ tài khoản (không dấu)";
          if (previewBox) previewBox.style.borderColor = "rgba(37,99,235,0.55)";
          if (previewEmpty) previewEmpty.style.color = "#1E40AF";
          if (previewLbl) previewLbl.style.color = "#1D4ED8";
        } else {
          if (accLbl) accLbl.textContent = "SĐT Ví MoMo nhận tiền (9–12 chữ số)";
          if (accInp) {
            accInp.placeholder = "VD: 0876526310";
            accInp.setAttribute("inputmode", "numeric");
          }
          if (holderLbl) holderLbl.textContent = "Tên chủ Ví MoMo (không dấu)";
          if (previewBox) previewBox.style.borderColor = "rgba(216,45,139,0.55)";
          if (previewEmpty) previewEmpty.style.color = "#831843";
          if (previewLbl) previewLbl.style.color = "#9D174D";
        }
      }

      function fillQrForm() {
        var c = state.payCfg || {};
        var kp = window.KETProof;
        var momoPhone = getCleanMomoDigits(c.momoPhone || "");
        if (momoPhone.length < 9 || momoPhone.length > 12) momoPhone = "0876526310";
        var momoName = String(c.momoName || c.accountName || "NGUYEN DUC THINH").trim();
        var rc = (kp && typeof kp.normalizeReceiveConfig === "function")
          ? kp.normalizeReceiveConfig(c)
          : { isBank: false, bankId: "MOMO", accountNo: momoPhone, accountName: momoName };

        qrFormDraft.momoPhone = momoPhone;
        qrFormDraft.momoName = momoName;
        qrFormDraft.bankAccountNo = rc.isBank ? rc.accountNo : String(c.accountNo || "");
        qrFormDraft.bankAccountName = String(c.accountName || momoName || "NGUYEN DUC THINH").trim();
        qrFormDraft.lastMode = rc.isBank ? "bank" : "momo";

        var sel = $("cfg-bank-id");
        if (sel) {
          var targetVal = rc.isBank ? rc.bankId : "MOMO";
          if (rc.isBank && !Array.prototype.some.call(sel.options, function (o) { return o.value === targetVal; })) {
            var extraOpt = document.createElement("option");
            extraOpt.value = targetVal;
            extraOpt.textContent = getBankLabelById(targetVal) + " (" + targetVal + ")";
            sel.appendChild(extraOpt);
          }
          sel.value = targetVal;
        }
        $("cfg-momo-phone").value = rc.isBank ? rc.accountNo : momoPhone;
        $("cfg-momo-name").value = rc.isBank ? (rc.accountName || qrFormDraft.bankAccountName) : momoName;
        $("cfg-amount").value = getCoursePrice("listening_vip");
        $("cfg-prefix").value = c.notePrefix || "KETVIP";
        $("cfg-zalo").value = c.contactZalo || "";
        syncQrModeLabels(rc.isBank ? rc.bankId : "MOMO");
        updateQrPreview();
      }

      function updateQrPreview() {
        var momoImg = $("momo-preview-img");
        var momoEmpty = $("momo-preview-empty");
        var momoLbl = $("momo-preview-lbl");
        if (!momoImg || !momoEmpty || !momoLbl) return;
        var kp = window.KETProof;
        var bankId = ($("cfg-bank-id") && $("cfg-bank-id").value ? $("cfg-bank-id").value : "MOMO").trim().toUpperCase();
        var isBank = bankId !== "MOMO";
        var bankName = getBankLabelById(bankId);
        var rawAcc = $("cfg-momo-phone").value;
        var accClean = (kp && typeof kp.cleanAccountNo === "function")
          ? kp.cleanAccountNo(rawAcc, bankId)
          : (isBank ? String(rawAcc || "").replace(/[^0-9A-Za-z]/g, "").slice(0, 30) : getCleanMomoDigits(rawAcc));
        var holderUpper = (kp && typeof kp.toAsciiUpper === "function")
          ? kp.toAsciiUpper($("cfg-momo-name").value)
          : $("cfg-momo-name").value.trim().toUpperCase();
        var amt = Number($("cfg-amount").value) || 20000;
        var prefix = $("cfg-prefix").value.trim() || "KETVIP";
        var accValid = (kp && typeof kp.isValidAccountNo === "function")
          ? kp.isValidAccountNo(accClean, bankId)
          : (isBank ? /^[0-9A-Za-z]{4,30}$/.test(accClean) : (accClean.length >= 9 && accClean.length <= 12));

        if (!accValid) {
          momoImg.classList.add("hidden");
          momoImg.removeAttribute("src");
          momoEmpty.classList.remove("hidden");
          if (isBank) {
            momoEmpty.textContent = accClean
              ? "Số tài khoản " + bankName + " cần 4–30 ký tự chữ/số (hiện có " + accClean.length + ")"
              : "Nhập số tài khoản " + bankName + " để xem trước mã VietQR";
            momoLbl.textContent = accClean ? "STK chưa hợp lệ" : ("Chưa có STK " + bankId);
          } else {
            momoEmpty.textContent = accClean
              ? "SĐT Ví MoMo cần 9–12 chữ số (hiện có " + accClean.length + ")"
              : "Nhập SĐT Ví MoMo (9–12 chữ số) để xem trước mã QR";
            momoLbl.textContent = accClean ? "SĐT chưa hợp lệ" : "Chưa có SĐT MoMo";
          }
          return;
        }

        var previewCfg = {
          payMethod: isBank ? "bank" : "momo",
          bankId: bankId,
          bankName: bankName,
          accountNo: isBank ? accClean : "",
          accountName: holderUpper,
          momoPhone: isBank ? "" : accClean,
          momoName: isBank ? "" : holderUpper,
          momoEnabled: true
        };
        var qrUrl = (kp && typeof kp.buildReceiveQrUrl === "function")
          ? kp.buildReceiveQrUrl(previewCfg, amt, prefix + " DEMO")
          : ("https://img.vietqr.io/image/" + encodeURIComponent(bankId) + "-" + encodeURIComponent(accClean) + "-compact2.png?amount=" + encodeURIComponent(String(amt)) + "&addInfo=" + encodeURIComponent(prefix + " DEMO") + (holderUpper ? "&accountName=" + encodeURIComponent(holderUpper) : ""));
        momoImg.src = qrUrl;
        momoImg.alt = "Xem trước mã QR " + (isBank ? bankName : "Ví MoMo");
        momoImg.classList.remove("hidden");
        momoEmpty.classList.add("hidden");
        momoLbl.textContent = (isBank ? (bankName + " (" + bankId + ")") : "MoMo") + " · " + accClean + " · " + formatVnd(amt);
      }

      function renderChart(todayKey) {
        var maxVal = Math.max(1, state.daily.reduce(function (m, d) { return Math.max(m, Number(d.total) || 0); }, 0));
        var sum14 = state.daily.reduce(function (s, d) { return s + (Number(d.total) || 0); }, 0);
        $("chart-total-14").textContent = "Tổng 14 ngày: " + sum14.toLocaleString("vi-VN") + " lượt";
        $("chart-14").innerHTML = state.daily.map(function (d) {
          var v = Number(d.total) || 0;
          var h = Math.max(4, Math.round((v / maxVal) * 100));
          return '<div class="bar-col" title="' + esc(d.date) + ": " + v + ' lượt">' +
            '<span class="bar-val">' + (v > 0 ? v : "") + "</span>" +
            '<div class="bar-track"><div class="bar-fill' + (d.date === todayKey ? " today" : "") + '" style="height:' + h + '%"></div></div>' +
            '<span class="bar-lbl">' + esc(shortDay(d.date)) + "</span></div>";
        }).join("");
      }

      function sortValue(u, key) {
        if (key === "name") return String(u.displayName || u.email || "").toLowerCase();
        if (key === "lastSeen") return Number(u.lastSeenMs) || 0;
        if (key === "listening") return Number(u.ketListening && u.ketListening.testsCompleted) || 0;
        if (key === "kills") return (Number(u.ketFire && u.ketFire.kills) || 0) + (Number(u.ketKrunker && u.ketKrunker.totalKills) || 0);
        if (key === "ketPlay") return Number(u.ketPlay && u.ketPlay.mastered) || 0;
        if (key === "ketFire") return Number(u.ketFire && u.ketFire.mastered) || 0;
        if (key === "ketKrunker") return Number(u.ketKrunker && u.ketKrunker.mastered) || 0;
        return Number(u.uniqueMastered) || 0;
      }

      function isNickAccount(u) {
        if (!u) return false;
        if (u.authProvider === "nickname") return true;
        return /@nick\.lmsndt\.local$/i.test(String(u.email || ""));
      }

      function formatShortDate(ms) {
        var n = Number(ms) || 0;
        if (!n) return "—";
        try { return new Date(n).toLocaleDateString("vi-VN"); } catch (_e) { return "—"; }
      }

      function renderNickAccounts() {
        var tbody = $("nick-acc-tbody");
        if (!tbody) return;
        var countEl = $("nick-acc-count");
        var filter = state.nickFilter || "all";
        var q = String(state.nickSearch || "").trim().toLowerCase();
        var all = state.learners || [];
        var filtered = all.filter(function (u) {
          var isNick = isNickAccount(u);
          if (filter === "nick" && !isNick) return false;
          if (filter === "linked" && !(isNick && Boolean(u.linkedEmail))) return false;
          if (filter === "disabled" && !u.disabled) return false;
          if (!q) return true;
          var hay = [u.nickname, u.displayName, u.usernameSlug, u.uid, u.linkedEmail, u.email].join(" ").toLowerCase();
          return hay.indexOf(q) >= 0;
        });
        if (countEl) {
          var nickCnt = all.filter(isNickAccount).length;
          countEl.textContent = filtered.length + " hiển thị · " + nickCnt + " nickname";
        }
        if (!filtered.length) {
          tbody.innerHTML = '<tr><td colspan="6" class="empty-row">Chưa có tài khoản nào khớp bộ lọc.</td></tr>';
        } else {
          tbody.innerHTML = filtered.map(function (u) {
            var isNick = isNickAccount(u);
            var label = u.nickname || u.displayName || u.usernameSlug || "Học viên";
            var slug = u.usernameSlug ? ("@" + u.usernameSlug) : (isNick ? "@" + String(u.email || "").split("@")[0] : "—");
            var gmail = isNick ? (u.linkedEmail || "") : (u.email || "");
            var typeBadge = isNick
              ? ('<span class="badge ktdl">Nickname</span>' + (gmail ? ('<br><small style="color:#86EFAC;">✓ ' + esc(gmail) + "</small>") : '<br><small style="color:#94A3B8;">Chưa gắn Gmail</small>'))
              : ('<span class="badge approved">Google</span><br><small style="color:#94A3B8;">' + esc(gmail) + "</small>");
            var statusTag = u.disabled ? ' <span class="badge rejected">Đang khóa</span>' : "";
            var accent = u.themeAccent || "crimson";
            var hint = u.recoveryHint ? ("••••" + u.recoveryHint) : "—";
            return (
              '<tr data-nick-uid="' + esc(u.uid) + '">' +
                '<td><div class="user-cell">' + renderAdminAvatar(u.photoURL, label, "u-ava") + '<div><span class="u-name">' + esc(label) + statusTag + '</span><span class="u-mail">' + esc(u.uid) + "</span></div></div></td>" +
                '<td><code>' + esc(slug) + "</code></td>" +
                "<td>" + typeBadge + "</td>" +
                '<td><span class="badge">' + esc(accent) + '</span><br><small style="font-family:monospace;">' + esc(hint) + "</small></td>" +
                "<td>" + esc(formatShortDate(u.createdAtMs)) + "<br><small>" + esc(formatAgo(u.lastSeenMs)) + "</small></td>" +
                '<td><div style="display:flex;gap:4px;flex-wrap:wrap;">' +
                  '<button type="button" class="btn xs" data-nick-transfer="' + esc(u.uid) + '">🔁 Chuyển VIP</button>' +
                  '<button type="button" class="btn xs" data-nick-toggle-lock="' + esc(u.uid) + '" data-next-lock="' + (u.disabled ? "0" : "1") + '">' + (u.disabled ? "🔓 Mở" : "🔒 Khóa") + "</button>" +
                  '<button type="button" class="btn xs red" data-nick-del="' + esc(u.uid) + '">🗑 Xóa</button>' +
                "</div></td>" +
              "</tr>"
            );
          }).join("");
        }

        var tBox = $("nick-transfer-box");
        var tList = $("nick-transfer-list");
        if (tList) {
          tList.innerHTML = all.filter(function (x) { return x.uid !== state.transferFromUid; }).map(function (x) {
            var lbl = (x.nickname || x.displayName || x.uid) + (x.usernameSlug ? " (@" + x.usernameSlug + ")" : "");
            return '<option value="' + esc(x.uid) + '">' + esc(lbl) + "</option>";
          }).join("");
        }
        if (tBox) {
          var srcU = state.transferFromUid ? all.find(function (x) { return x.uid === state.transferFromUid; }) : null;
          if (srcU) {
            tBox.classList.remove("hidden");
            var srcEnt = state.entitlements[srcU.uid] || {};
            var entKeys = Object.keys(srcEnt).filter(function (k) { return srcEnt[k] === true; });
            $("nick-transfer-desc").textContent = "Từ: " + (srcU.nickname || srcU.displayName || srcU.uid) + " (" + srcU.uid + ") · Quyền VIP: " + (entKeys.length ? entKeys.join(", ") : "chưa có");
          } else {
            tBox.classList.add("hidden");
          }
        }

        tbody.querySelectorAll("[data-nick-transfer]").forEach(function (b) {
          b.addEventListener("click", function () {
            state.transferFromUid = b.getAttribute("data-nick-transfer");
            renderNickAccounts();
          });
        });
        tbody.querySelectorAll("[data-nick-toggle-lock]").forEach(function (b) {
          b.addEventListener("click", async function () {
            var uid = b.getAttribute("data-nick-toggle-lock");
            var nextLock = b.getAttribute("data-next-lock") === "1";
            var target = (state.learners || []).find(function (x) { return x.uid === uid; });
            if (!target) return;
            try {
              if (!state.demo) {
                var api = window.KETAuth;
                var fs = api._fb.fsMod;
                await fs.setDoc(fs.doc(api._fb.db, "users", uid), { disabled: nextLock, updatedAt: fs.serverTimestamp() }, { merge: true });
              }
              target.disabled = nextLock;
              showBoxMsg("nick-acc-msg", "ok", (nextLock ? "🔒 Đã khóa " : "🔓 Đã mở khóa ") + (target.nickname || target.displayName || uid) + ".");
              renderNickAccounts();
            } catch (err) {
              handleFirestoreErr("nick-acc-msg", "Lỗi cập nhật trạng thái khóa", err);
            }
          });
        });
        tbody.querySelectorAll("[data-nick-del]").forEach(function (b) {
          b.addEventListener("click", async function () {
            var uid = b.getAttribute("data-nick-del");
            var target = (state.learners || []).find(function (x) { return x.uid === uid; });
            if (!target) return;
            try {
              if (!state.demo) {
                var api = window.KETAuth;
                var fs = api._fb.fsMod;
                await fs.deleteDoc(fs.doc(api._fb.db, "users", uid));
              }
              state.learners = state.learners.filter(function (x) { return x.uid !== uid; });
              delete state.entitlements[uid];
              if (state.transferFromUid === uid) state.transferFromUid = null;
              showBoxMsg("nick-acc-msg", "ok", "🗑 Đã xóa hồ sơ " + (target.nickname || target.displayName || uid) + ".");
              renderNickAccounts();
              renderTable();
            } catch (err) {
              handleFirestoreErr("nick-acc-msg", "Lỗi xóa hồ sơ", err);
            }
          });
        });
      }

      async function confirmNickTransfer() {
        var fromUid = state.transferFromUid;
        var rawTarget = String(($("nick-transfer-target") && $("nick-transfer-target").value) || "").trim();
        if (!fromUid || !rawTarget) {
          showBoxMsg("nick-acc-msg", "err", "Hãy chọn nick nhận hợp lệ.");
          return;
        }
        var all = state.learners || [];
        var src = all.find(function (x) { return x.uid === fromUid; });
        var q = rawTarget.replace(/^@/, "").toLowerCase();
        var dst = all.find(function (x) {
          return x.uid !== fromUid && (x.uid === rawTarget || String(x.usernameSlug || "").toLowerCase() === q);
        });
        if (!src || !dst) {
          showBoxMsg("nick-acc-msg", "err", "Không tìm thấy tài khoản nhận khớp UID hoặc @slug.");
          return;
        }
        try {
          var srcEnt = Object.assign({}, state.entitlements[src.uid] || {});
          var dstEnt = Object.assign({}, state.entitlements[dst.uid] || {}, srcEnt);
          var progressPatch = {};
          if (src.rawJson) progressPatch.rawJson = src.rawJson;
          if (Number(src.uniqueMastered) > Number(dst.uniqueMastered || 0)) progressPatch.uniqueMastered = src.uniqueMastered;
          if (!state.demo) {
            var api = window.KETAuth;
            var fs = api._fb.fsMod;
            var db = api._fb.db;
            var ops = [
              fs.setDoc(fs.doc(db, "entitlements", dst.uid), Object.assign({}, dstEnt, { updatedAt: fs.serverTimestamp(), transferredFrom: src.uid }), { merge: true }),
              fs.setDoc(fs.doc(db, "users", src.uid), { disabled: true, updatedAt: fs.serverTimestamp() }, { merge: true })
            ];
            if (Object.keys(progressPatch).length) {
              ops.push(fs.setDoc(fs.doc(db, "users", dst.uid), Object.assign({}, progressPatch, { updatedAt: fs.serverTimestamp() }), { merge: true }));
            }
            await Promise.all(ops);
          }
          state.entitlements[dst.uid] = dstEnt;
          src.disabled = true;
          if (progressPatch.rawJson) dst.rawJson = progressPatch.rawJson;
          if (progressPatch.uniqueMastered) dst.uniqueMastered = progressPatch.uniqueMastered;
          state.transferFromUid = null;
          if ($("nick-transfer-target")) $("nick-transfer-target").value = "";
          showBoxMsg("nick-acc-msg", "ok", "✓ Đã chuyển VIP & tiến độ từ " + (src.nickname || src.uid) + " sang " + (dst.nickname || dst.uid) + " và khóa nick cũ.");
          renderNickAccounts();
          renderTable();
        } catch (err) {
          handleFirestoreErr("nick-acc-msg", "Lỗi chuyển VIP", err);
        }
      }

      function renderTable() {
        var q = String($("search-learner").value || "").trim().toLowerCase();
        var rows = state.learners.filter(function (u) {
          if (!q) return true;
          return String(u.displayName || "").toLowerCase().indexOf(q) >= 0 || String(u.email || "").toLowerCase().indexOf(q) >= 0;
        });
        rows.sort(function (a, b) {
          var va = sortValue(a, state.sortKey);
          var vb = sortValue(b, state.sortKey);
          var cmp = typeof va === "string" ? va.localeCompare(vb, "vi") : (va - vb);
          return state.sortDir === "asc" ? cmp : -cmp;
        });
        $("learner-count-lbl").textContent = rows.length + " học viên" + (q ? " (đang lọc)" : "");
        if (!rows.length) {
          $("learner-tbody").innerHTML = '<tr><td colspan="8" class="empty-row">Chưa có học viên nào khớp bộ lọc.</td></tr>';
          return;
        }

        var html = "";
        rows.forEach(function (u) {
          var name = u.displayName || (u.email ? u.email.split("@")[0] : "Học viên");
          var ava = renderAdminAvatar(u.photoURL, name, "u-ava");
          var um = Number(u.uniqueMastered) || 0;
          var pct = Math.min(100, Math.round((um / TOTAL_VOCAB) * 100));
          var p = u.ketPlay || {};
          var f = u.ketFire || {};
          var k = u.ketKrunker || {};
          var lt = u.ketListening || {};
          var qt = u.quizKtdl || {};
          var qd = u.quizDldl || {};
          var s12 = u.speakingTa12 || {};
          var s34 = u.speakingTa34 || {};
          var t3 = u.toeic300 || {};
          var qq = u.quizQth || {};
          var qkb = u.quizKtcb || {};
          var qct = u.quizCtdl || {};
          var qtr = u.quizTriet || {};
          var qtg = u.quizTlgt || {};
          var qthdc = u.quizTlhdc || {};
          var qpldc = u.quizPldc || {};
          var ent = state.entitlements[u.uid] || {};
          var isLt = Boolean(ent.active);
          var isKt = Boolean(ent.quizKtdl);
          var isDl = Boolean(ent.quizDldl);
          var isS12 = Boolean(ent.speakingTa12);
          var isS34 = Boolean(ent.speakingTa34);
          var isCsvh = Boolean(ent.quizCsvh);
          var isT3 = Boolean(ent.toeic300);
          var isIl = Boolean(ent.ieltsListening);
          var isQth = Boolean(ent.quizQth);
          var isKtcb = Boolean(ent.quizKtcb);
          var isCtdl = Boolean(ent.quizCtdl);
          var isTriet = Boolean(ent.quizTriet);
          var isTlgt = Boolean(ent.quizTlgt);
          var isTlhdc = Boolean(ent.quizTlhdc);
          var isPldc = Boolean(ent.quizPldc);
          var isPrivCtcn2 = Boolean(ent.privCtcn2P168);
          var isPrivCtcn2Owner = Boolean(window.LMSPrivateCourses && window.LMSPrivateCourses.matchesOwner("priv_ctcn2_p168", u.email));
          var isVipAll = Boolean(ent.vipAll);
          var mvHit = findActiveMonthlyVip(u.email);
          var mvPerm = mvHit ? isMonthlyEntryPermanent(mvHit) : false;
          var mvDays = (mvHit && !mvPerm && window.KETMonthlyVip) ? window.KETMonthlyVip.daysLeft(mvHit.expiresAt) : 0;
          var mvBadge = mvHit
            ? (mvPerm
              ? '<span class="badge vip" title="VIP Full vĩnh viễn theo danh sách Gmail — tự mở cả mọi môn mới">♾ VIP Gmail VV</span>'
              : '<span class="badge vip" title="VIP Full theo tháng đến ' + esc(window.KETMonthlyVip.formatDateVi(mvHit.expiresAt)) + ' — tự mở cả mọi môn mới">📅 VIP tháng (' + mvDays + 'n)</span>')
            : '';
          var ctvBadge = isActiveCtvEmail(u.email)
            ? '<span class="badge ktdl" title="Cộng tác viên đang hoạt động — tự động mở VIP Full tất cả môn hiện có &amp; mọi môn mới">🤝 CTV · VIP Full</span>'
            : '';

          html +=
            '<tr class="learner-row" data-uid="' + esc(u.uid) + '">' +
              '<td><div class="user-cell">' + ava + '<div><span class="u-name">' + esc(name) + '</span><span class="u-mail">' + esc(u.email) + '</span>' + (u.referralCode ? '<br><span class="badge ref-tag" style="margin-top:2px;">🎟 ' + esc(u.referralCode) + '</span>' : '') + '</div></div></td>' +
              '<td><strong>' + um + '</strong> (' + pct + '%)<div class="prog-bar"><div class="prog-fill" style="width:' + pct + '%"></div></div></td>' +
              '<td>' + (p.mastered || 0) + ' từ · ⭐ ' + (p.score || 0) + '</td>' +
              '<td>' + (f.mastered || 0) + ' từ · 🏆 ' + (f.booyahs || 0) + '</td>' +
              '<td>' + (k.mastered || 0) + ' từ · ' + (k.matches || 0) + ' trận</td>' +
              '<td>' + (lt.testsCompleted || 0) + ' đề · ' + (lt.avgAccuracy || 0) + '%</td>' +
              '<td><div class="vip-pills">' +
                '<button type="button" class="vp-btn ' + (isLt ? "on" : "") + '" data-toggle-flag="active" data-uid="' + esc(u.uid) + '" data-next="' + (isLt ? "0" : "1") + '" title="Bật/tắt Listening VIP 20k">LT ' + (isLt ? "✓" : "×") + '</button>' +
                '<button type="button" class="vp-btn kt ' + (isKt ? "on" : "") + '" data-toggle-flag="quizKtdl" data-uid="' + esc(u.uid) + '" data-next="' + (isKt ? "0" : "1") + '" title="Bật/tắt Kinh tế DL 10k">KT ' + (isKt ? "✓" : "×") + '</button>' +
                '<button type="button" class="vp-btn dl ' + (isDl ? "on" : "") + '" data-toggle-flag="quizDldl" data-uid="' + esc(u.uid) + '" data-next="' + (isDl ? "0" : "1") + '" title="Bật/tắt Địa lý DL 10k">ĐL ' + (isDl ? "✓" : "×") + '</button>' +
                '<button type="button" class="vp-btn s12 ' + (isS12 ? "on" : "") + '" data-toggle-flag="speakingTa12" data-uid="' + esc(u.uid) + '" data-next="' + (isS12 ? "0" : "1") + '" title="Bật/tắt Speaking TA 1–2 10k">S12 ' + (isS12 ? "✓" : "×") + '</button>' +
                '<button type="button" class="vp-btn s34 ' + (isS34 ? "on" : "") + '" data-toggle-flag="speakingTa34" data-uid="' + esc(u.uid) + '" data-next="' + (isS34 ? "0" : "1") + '" title="Bật/tắt Speaking TA 3–4 10k">S34 ' + (isS34 ? "✓" : "×") + '</button>' +
                '<button type="button" class="vp-btn csvh ' + (isCsvh ? "on" : "") + '" data-toggle-flag="quizCsvh" data-uid="' + esc(u.uid) + '" data-next="' + (isCsvh ? "0" : "1") + '" title="Bật/tắt Cơ sở VH VN 35k">VH ' + (isCsvh ? "✓" : "×") + '</button>' +
                '<button type="button" class="vp-btn toeic ' + (isT3 ? "on" : "") + '" data-toggle-flag="toeic300" data-uid="' + esc(u.uid) + '" data-next="' + (isT3 ? "0" : "1") + '" title="Bật/tắt TOEIC 0–300+ 60k">T3 ' + (isT3 ? "✓" : "×") + '</button>' +
                '<button type="button" class="vp-btn ielts ' + (isIl ? "on" : "") + '" data-toggle-flag="ieltsListening" data-uid="' + esc(u.uid) + '" data-next="' + (isIl ? "0" : "1") + '" title="Bật/tắt IELTS Listening 60k">IL ' + (isIl ? "✓" : "×") + '</button>' +
                '<button type="button" class="vp-btn qth ' + (isQth ? "on" : "") + '" data-toggle-flag="quizQth" data-uid="' + esc(u.uid) + '" data-next="' + (isQth ? "0" : "1") + '" title="Bật/tắt Quản trị học 25k">QTH ' + (isQth ? "✓" : "×") + '</button>' +
                '<button type="button" class="vp-btn ktcb ' + (isKtcb ? "on" : "") + '" data-toggle-flag="quizKtcb" data-uid="' + esc(u.uid) + '" data-next="' + (isKtcb ? "0" : "1") + '" title="Bật/tắt Kiểm toán CB 30k">KTCB ' + (isKtcb ? "✓" : "×") + '</button>' +
                '<button type="button" class="vp-btn ctdl ' + (isCtdl ? "on" : "") + '" data-toggle-flag="quizCtdl" data-uid="' + esc(u.uid) + '" data-next="' + (isCtdl ? "0" : "1") + '" title="Bật/tắt CTDL&amp;GT 20k">CTDL ' + (isCtdl ? "✓" : "×") + '</button>' +
                '<button type="button" class="vp-btn triet ' + (isTriet ? "on" : "") + '" data-toggle-flag="quizTriet" data-uid="' + esc(u.uid) + '" data-next="' + (isTriet ? "0" : "1") + '" title="Bật/tắt Triết học MLN 20k">TR ' + (isTriet ? "✓" : "×") + '</button>' +
                '<button type="button" class="vp-btn tlgt ' + (isTlgt ? "on" : "") + '" data-toggle-flag="quizTlgt" data-uid="' + esc(u.uid) + '" data-next="' + (isTlgt ? "0" : "1") + '" title="Bật/tắt Tâm lý &amp; GT DL 25k">TLGT ' + (isTlgt ? "✓" : "×") + '</button>' +
                '<button type="button" class="vp-btn tlhdc ' + (isTlhdc ? "on" : "") + '" data-toggle-flag="quizTlhdc" data-uid="' + esc(u.uid) + '" data-next="' + (isTlhdc ? "0" : "1") + '" title="Bật/tắt Tâm lý học ĐC 25k">TLĐC ' + (isTlhdc ? "✓" : "×") + '</button>' +
                '<button type="button" class="vp-btn pldc ' + (isPldc ? "on" : "") + '" data-toggle-flag="quizPldc" data-uid="' + esc(u.uid) + '" data-next="' + (isPldc ? "0" : "1") + '" title="Bật/tắt Pháp luật ĐC 25k">PLĐC ' + (isPldc ? "✓" : "×") + '</button>' +
                ((isPrivCtcn2Owner || isPrivCtcn2) ? ('<button type="button" class="vp-btn privctcn2 ' + (isPrivCtcn2 ? "on" : "") + '" data-toggle-flag="privCtcn2P168" data-uid="' + esc(u.uid) + '" data-next="' + (isPrivCtcn2 ? "0" : "1") + '" title="Bật/tắt CTCN Cơ thể 2 (Riêng tư · 20k)">CTCN2 ' + (isPrivCtcn2 ? "✓" : "×") + '</button>') : '') +
                '<button type="button" class="vp-btn ' + (isVipAll ? "on" : "") + '" data-toggle-flag="vipAll" data-uid="' + esc(u.uid) + '" data-next="' + (isVipAll ? "0" : "1") + '" title="Bật/tắt VIP Toàn Web Vĩnh Viễn (tự mở cả môn mới)">ALL ' + (isVipAll ? "✓" : "×") + '</button>' +
                mvBadge +
                ctvBadge +
              '</div></td>' +
              '<td>' + esc(formatAgo(u.lastSeenMs)) + '</td>' +
            '</tr>';

          if (state.expandedUid === u.uid) {
            html += '<tr class="detail-row"><td colspan="8"><div class="detail-grid">' +
              '<div class="detail-card"><strong>🎮 KET Play</strong>Từ: ' + (p.mastered || 0) + '<br>Điểm: ' + (p.score || 0) + '<br>Chuỗi: ' + (p.bestStreak || 0) + '</div>' +
              '<div class="detail-card"><strong>🪂 KET FIRE</strong>Từ: ' + (f.mastered || 0) + '<br>BOOYAH: ' + (f.booyahs || 0) + '<br>Kills/HS: ' + (f.kills || 0) + '/' + (f.headshots || 0) + '</div>' +
              '<div class="detail-card"><strong>🧱 KRUNKER.KET</strong>Từ: ' + (k.mastered || 0) + '<br>KR: ' + (k.kr || 0) + ' · Trận: ' + (k.matches || 0) + '</div>' +
              '<div class="detail-card"><strong>🎧 Listening A1–C2</strong>Đã làm: ' + (lt.testsCompleted || 0) + ' đề<br>Độ chính xác TB: ' + (lt.avgAccuracy || 0) + '%<br>Điểm yếu nhất: ' + esc(lt.weakestSkill || "—") + '</div>' +
              '<div class="detail-card"><strong>📘 Kinh tế Du lịch</strong>Thuộc: ' + (qt.mastered || 0) + '/150 câu<br>Sai tồn: ' + (qt.wrong || 0) + ' · TB cao nhất: ' + (qt.bestAvg || 0) + '%<br>Lượt làm: ' + (qt.attempts || 0) + '</div>' +
              '<div class="detail-card"><strong>🗺 Địa lý Du lịch VN</strong>Thuộc: ' + (qd.mastered || 0) + '/135 câu<br>Sai tồn: ' + (qd.wrong || 0) + ' · TB cao nhất: ' + (qd.bestAvg || 0) + '%<br>Lượt làm: ' + (qd.attempts || 0) + '</div>' +
              '<div class="detail-card"><strong>🗣 Speaking TA 1–2</strong>Thuộc: ' + (s12.learned || 0) + '/65 mục<br>Đã lưu: ' + (s12.bookmarked || 0) + '</div>' +
              '<div class="detail-card"><strong>🎙 Speaking TA 3–4</strong>Thuộc: ' + (s34.learned || 0) + '/50 đề<br>Đã lưu: ' + (s34.bookmarked || 0) + '</div>' +
              '<div class="detail-card"><strong>🎯 TOEIC 0–300+</strong>Thuộc: ' + (t3.mastered || 0) + '/1.034 từ · ' + (t3.completedTopics || 0) + '/40 chủ đề<br>Đề IIG: ' + (t3.examsDone || 0) + ' đề · Cao nhất: ' + (t3.bestExamScore ? (t3.bestExamScore + '/990') : '—') + '</div>' +
              '<div class="detail-card"><strong>📊 Quản trị học</strong>Thuộc: ' + (qq.mastered || 0) + '/1.050 câu · Sai tồn: ' + (qq.wrong || 0) + '<br>Thi thử: ' + (qq.exams || 0) + ' đề · Cao nhất: ' + (qq.bestPct ? (qq.bestPct + '%') : '—') + '</div>' +
              '<div class="detail-card"><strong>📑 Kiểm toán CB</strong>Thuộc: ' + (qkb.mastered || 0) + '/382 câu · Sai tồn: ' + (qkb.wrong || 0) + '<br>Thi thử: ' + (qkb.exams || 0) + ' đề · Cao nhất: ' + (qkb.bestPct ? (qkb.bestPct + '%') : '—') + '</div>' +
              '<div class="detail-card"><strong>💻 CTDL&amp;GT</strong>Thuộc: ' + (qct.mastered || 0) + '/225 câu · Sai tồn: ' + (qct.wrong || 0) + '<br>Thi thử: ' + (qct.exams || 0) + ' đề · Cao nhất: ' + (qct.bestPct ? (qct.bestPct + '%') : '—') + '</div>' +
              '<div class="detail-card"><strong>📕 Triết học MLN</strong>Thuộc: ' + (qtr.mastered || 0) + '/749 câu · Sai tồn: ' + (qtr.wrong || 0) + '<br>Thi thử: ' + (qtr.exams || 0) + ' đề · Cao nhất: ' + (qtr.bestPct ? (qtr.bestPct + '%') : '—') + '</div>' +
              '<div class="detail-card"><strong>🎭 Tâm lý &amp; GT DL</strong>Đã thuộc: ' + (qtg.mastered || 0) + '/24 mục (18 TL + 6 TH)<br>Ghi nhận ôn: ' + (qtg.attempts || 0) + ' lượt</div>' +
              '<div class="detail-card"><strong>🧠 Tâm lý học ĐC</strong>Thuộc: ' + (qthdc.mastered || 0) + '/274 câu · Sai tồn: ' + (qthdc.wrong || 0) + '<br>Thi thử: ' + (qthdc.exams || 0) + ' đề · Cao nhất: ' + (qthdc.bestPct ? (qthdc.bestPct + '%') : '—') + '</div>' +
              '<div class="detail-card"><strong>⚖️ Pháp luật ĐC</strong>Đã thuộc: ' + (qpldc.mastered || 0) + '/24 mục (14 TL + 10 BT thừa kế)<br>Ghi nhận ôn: ' + (qpldc.attempts || 0) + ' lượt</div>' +
            '</div></td></tr>';
          }
        });

        $("learner-tbody").innerHTML = html;
        $("learner-tbody").querySelectorAll("[data-toggle-flag]").forEach(function (b) {
          b.addEventListener("click", function (e) {
            e.stopPropagation();
            var uid = b.getAttribute("data-uid");
            var flag = b.getAttribute("data-toggle-flag");
            var next = b.getAttribute("data-next") === "1";
            var patch = {};
            patch[flag] = next;
            if (flag === "active") patch.plan = next ? "vip_20k" : "free";
            var names = { active: "Listening VIP", quizKtdl: "Kinh tế DL", quizDldl: "Địa lý DL", speakingTa12: "Speaking TA 1–2", speakingTa34: "Speaking TA 3–4", quizCsvh: "Cơ sở VH VN (35k)", toeic300: "TOEIC 0–300+ (60k)", ieltsListening: "IELTS Listening (60k)", quizQth: "Quản trị học (25k)", quizKtcb: "Kiểm toán CB (30k)", quizCtdl: "CTDL&GT (20k)", quizTriet: "Triết học MLN (20k)", quizTlgt: "Tâm lý & GT DL (25k)", quizTlhdc: "Tâm lý học ĐC (25k)", quizPldc: "Pháp luật ĐC (25k)", privCtcn2P168: "CTCN Cơ thể 2 (Riêng · 20k)", vipAll: "VIP Toàn Web Vĩnh Viễn (auto môn mới)" };
            setEntitlement(uid, patch, (next ? "Cấp " : "Thu hồi ") + names[flag]).then(function () {
              showBoxMsg("pay-msg", "ok", (next ? "✓ Đã mở " : "Đã tắt ") + names[flag] + " cho UID " + uid);
            }).catch(function (err) {
              handleFirestoreErr("pay-msg", "Lỗi cập nhật quyền", err);
            });
          });
        });
        $("learner-tbody").querySelectorAll(".learner-row").forEach(function (tr) {
          tr.addEventListener("click", function () {
            var uid = tr.getAttribute("data-uid");
            state.expandedUid = state.expandedUid === uid ? null : uid;
            renderTable();
          });
        });
      }

      function renderCustomTests() {
        var list = state.customTests || [];
        if (!list.length) {
          $("custom-tests-list").innerHTML = '<small style="color:#94A3B8;">Chưa có đề bổ sung nào ngoài 30 đề gốc.</small>';
          return;
        }
        $("custom-tests-list").innerHTML = list.map(function (t) {
          return '<div class="custom-item">' +
            '<div><strong>' + esc(t.level) + ' · ' + esc(t.title) + '</strong> <span class="badge ' + (t.free ? "approved" : "vip") + '">' + (t.free ? "Free" : "VIP") + '</span><br><small style="color:#94A3B8;">ID: <code>' + esc(t.id) + '</code> · ' + esc(t.topic || "") + '</small></div>' +
            '<button type="button" class="btn xs red" data-del-ct="' + esc(t.id) + '">🗑 Xóa</button>' +
          '</div>';
        }).join("");
        $("custom-tests-list").querySelectorAll("[data-del-ct]").forEach(function (b) {
          b.addEventListener("click", async function () {
            var id = b.getAttribute("data-del-ct");
            if (state.demo) {
              state.customTests = state.customTests.filter(function (x) { return x.id !== id; });
              renderCustomTests();
              return;
            }
            var api = window.KETAuth;
            await api._fb.fsMod.deleteDoc(api._fb.fsMod.doc(api._fb.db, "custom_tests", id));
            state.customTests = state.customTests.filter(function (x) { return x.id !== id; });
            renderCustomTests();
          });
        });
      }

      function exportCsv() {
        var header = ["Ten hoc vien", "Email", "Ma gioi thieu", "Listening VIP", "Kinh te DL", "Dia ly DL", "Speaking 1-2", "Speaking 3-4", "Co so VH VN", "TOEIC 0-300+", "IELTS Listening", "Quan tri hoc", "Kiem toan CB", "CTDL&GT", "Triet hoc MLN", "Tam ly GT DL", "Tam ly hoc DC", "Phap luat DC", "Tu da thuoc", "KET Play tu", "KET FIRE tu", "Krunker tu", "Listening de", "Listening TB%", "KTDL cau", "DLDL cau", "SP12 muc", "SP34 de", "TOEIC tu", "QTH cau", "KTCB cau", "CTDL cau", "Triet cau", "TLGT muc", "TLHDC cau", "PLDC muc", "Lan cuoi"];
        var lines = [header.join(",")];
        state.learners.forEach(function (u) {
          var ent = state.entitlements[u.uid] || {};
          var lt = u.ketListening || {};
          var qt = u.quizKtdl || {};
          var qd = u.quizDldl || {};
          var s12 = u.speakingTa12 || {};
          var s34 = u.speakingTa34 || {};
          var t3 = u.toeic300 || {};
          var qq = u.quizQth || {};
          var qkb = u.quizKtcb || {};
          var qct = u.quizCtdl || {};
          var qtr = u.quizTriet || {};
          var qtg = u.quizTlgt || {};
          var qthdc = u.quizTlhdc || {};
          var qpldc = u.quizPldc || {};
          var row = [
            u.displayName || "", u.email || "", u.referralCode || "",
            ent.active ? "VIP" : "FREE", ent.quizKtdl ? "FULL" : "FREE", ent.quizDldl ? "FULL" : "FREE",
            ent.speakingTa12 ? "FULL" : "FREE", ent.speakingTa34 ? "FULL" : "FREE", ent.quizCsvh ? "FULL" : "FREE",
            ent.toeic300 ? "FULL" : "FREE", ent.ieltsListening ? "FULL" : "FREE", ent.quizQth ? "FULL" : "FREE", ent.quizKtcb ? "FULL" : "FREE", ent.quizCtdl ? "FULL" : "FREE", ent.quizTriet ? "FULL" : "FREE", ent.quizTlgt ? "FULL" : "FREE", ent.quizTlhdc ? "FULL" : "FREE", ent.quizPldc ? "FULL" : "FREE",
            u.uniqueMastered || 0,
            (u.ketPlay && u.ketPlay.mastered) || 0, (u.ketFire && u.ketFire.mastered) || 0,
            (u.ketKrunker && u.ketKrunker.mastered) || 0, lt.testsCompleted || 0, lt.avgAccuracy || 0,
            qt.mastered || 0, qd.mastered || 0, s12.learned || 0, s34.learned || 0, t3.mastered || 0,
            qq.mastered || 0, qkb.mastered || 0, qct.mastered || 0, qtr.mastered || 0, qtg.mastered || 0, qthdc.mastered || 0, qpldc.mastered || 0,
            u.lastSeenMs ? new Date(u.lastSeenMs).toLocaleString("vi-VN") : ""
          ].map(function (c) {
            var s = String(c == null ? "" : c);
            if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
            return '"' + s.replace(/"/g, '""') + '"';
          });
          lines.push(row.join(","));
        });
        var blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url; a.download = "ket-vocab-hoc-vien-" + dayKeyOffset(0) + ".csv";
        document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
      }

      var AUTO_REFRESH_MS = 120000;
      var AUTO_REFRESH_KEY = "lms_admin_auto_refresh_2m";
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

      function isAdminBusyEditing() {
        var modal = $("comm-settle-modal");
        if (modal && !modal.classList.contains("hidden")) return true;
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
        var btn = $("btn-auto-refresh");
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
        if (rem <= 0 && isAdminBusyEditing()) {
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
        if (!forceNow && isAdminBusyEditing()) {
          updateAutoRefreshUi();
          return false;
        }
        if (state.demo) {
          autoRefresh.inFlight = true;
          updateAutoRefreshUi();
          try {
            autoRefresh.refreshCount += 1;
            var tDemo = new Date().toLocaleTimeString("vi-VN");
            $("hdr-sub").textContent = "Chế độ xem thử (Demo) · Tự làm mới lúc " + tDemo;
            renderDashboard({ silent: true });
          } finally {
            autoRefresh.inFlight = false;
            resetAutoRefreshCountdown();
          }
          return true;
        }
        await loadLiveFirestore({ silent: true });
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

      async function loadLiveFirestore(opts) {
        if (!state.demo && !state.deviceLockVerified) return;
        var isSilent = Boolean(opts && opts.silent);
        var api = window.KETAuth;
        if (!api || !api._fb) return;
        if (autoRefresh.inFlight) return;
        autoRefresh.inFlight = true;
        updateAutoRefreshUi();
        var prevPending = (state.paymentRequests || []).filter(function (r) { return r.status === "pending"; }).length;
        if (!isSilent) {
          $("hdr-sub").textContent = "Đang tải số liệu từ Cloud Firestore...";
        }
        var fs = api._fb.fsMod;
        var db = api._fb.db;
        try {
          if (isSilent && state._fullLoadedAt > 0 && (Date.now() - state._fullLoadedAt) < 1800000 && typeof fs.query === "function" && typeof fs.where === "function") {
            var deltaRes = await Promise.all([
              fs.getDocs(fs.query(fs.collection(db, "payment_requests"), fs.where("status", "==", "pending"))).catch(function () { return null; })
            ]);
            if (deltaRes[0] && Array.isArray(deltaRes[0].docs)) {
              var payMap = Object.create(null);
              var prevPayPendIds = [];
              state.paymentRequests.forEach(function (r) {
                if (r && r.id) {
                  payMap[r.id] = r;
                  if (r.status === "pending") prevPayPendIds.push(r.id);
                }
              });
              var seenPayPend = Object.create(null);
              deltaRes[0].docs.forEach(function (ds) {
                var d = ds.data() || {};
                d.id = ds.id;
                d.createdMs = tsToMs(d.createdAt);
                d.reviewedMs = tsToMs(d.reviewedAt);
                d.commissionSettledMs = tsToMs(d.commissionSettledAt);
                seenPayPend[ds.id] = true;
                payMap[ds.id] = d;
              });
              var missPayIds = prevPayPendIds.filter(function (id) { return !seenPayPend[id]; }).slice(0, 10);
              if (missPayIds.length) {
                var fetchedPay = await Promise.all(missPayIds.map(function (id) {
                  return fs.getDoc(fs.doc(db, "payment_requests", id)).catch(function () { return null; });
                }));
                fetchedPay.forEach(function (snap) {
                  if (snap && snap.exists && snap.exists()) {
                    var d = snap.data() || {};
                    d.id = snap.id;
                    d.createdMs = tsToMs(d.createdAt);
                    d.reviewedMs = tsToMs(d.reviewedAt);
                    d.commissionSettledMs = tsToMs(d.commissionSettledAt);
                    payMap[snap.id] = d;
                  } else if (snap && typeof snap.exists === "function" && !snap.exists() && snap.id) {
                    delete payMap[snap.id];
                  }
                });
              }
              state.paymentRequests = Object.keys(payMap).map(function (k) { return payMap[k]; }).sort(function (a, b) { return (Number(b.createdMs) || 0) - (Number(a.createdMs) || 0); });
            }
            autoRefresh.refreshCount += 1;
            var dTimeStr = new Date().toLocaleTimeString("vi-VN");
            var dNewPending = state.paymentRequests.filter(function (r) { return r.status === "pending"; }).length;
            $("hdr-sub").textContent = "Đã kết nối Firebase thật · Tự làm mới nhanh lúc " + dTimeStr;
            renderDashboard({ silent: true });
            if (dNewPending > prevPending) {
              showBoxMsg("pay-msg", "info", "🔔 Tự làm mới phát hiện +" + (dNewPending - prevPending) + " đơn chuyển khoản mới chờ duyệt lúc " + dTimeStr + "!");
            }
            return;
          }
          var dayKeys = [];
          for (var i = 13; i >= 0; i--) dayKeys.push(dayKeyOffset(i));

          var results = await Promise.all([
            fs.getDoc(fs.doc(db, "analytics", "summary")),
            fs.getDocs(fs.collection(db, "users")),
            Promise.all(dayKeys.map(function (k) {
              return fs.getDoc(fs.doc(db, "analytics_daily", k)).then(function (snap) {
                var d = snap.exists() ? snap.data() : {};
                return { date: k, total: Number(d.total) || 0, uniqueBrowsers: Number(d.uniqueBrowsers) || 0 };
              });
            })),
            fs.getDocs(fs.collection(db, "entitlements")).catch(function () { return { docs: [] }; }),
            fs.getDocs(fs.collection(db, "payment_requests")).catch(function () { return { docs: [] }; }),
            fs.getDoc(fs.doc(db, "config", "payment")).catch(function () { return { exists: function () { return false; } }; }),
            fs.getDocs(fs.collection(db, "custom_tests")).catch(function () { return { docs: [] }; }),
            fs.getDocs(fs.collection(db, "ctv_staff")).catch(function () { return { docs: [] }; }),
            fs.getDocs(fs.collection(db, "promo_codes")).catch(function () { return { docs: [] }; }),
            fs.getDocs(fs.collection(db, "ctv_settlements")).catch(function () { return { docs: [] }; }),
            fs.getDocs(fs.collection(db, "leaderboard_public")).catch(function () { return { docs: [] }; }),
            (window.LMSTenantCore && typeof window.LMSTenantCore.listAllTenants === "function")
              ? window.LMSTenantCore.listAllTenants().catch(function () { return []; })
              : Promise.resolve([])
          ]);

          state.b2bTenants = Array.isArray(results[11]) ? results[11] : [];

          state.summary = results[0].exists() ? results[0].data() : { totalVisits: 0, uniqueBrowsers: 0, pages: {} };
          state.learners = results[1].docs.map(function (ds) {
            var d = ds.data() || {};
            d.uid = d.uid || ds.id;
            d.lastSeenMs = tsToMs(d.lastSeenAt || d.updatedAt);
            return d;
          });
          state.daily = results[2];

          var entMap = {};
          var mvDoc = null;
          var notifyDoc = null;
          var refAdminDoc = null;
          var devLockDoc = null;
          results[3].docs.forEach(function (ds) {
            if (ds.id === "_monthly_vip_admin") {
              mvDoc = ds.data() || {};
              return;
            }
            if (ds.id === "_notify_admin") {
              notifyDoc = ds.data() || {};
              return;
            }
            if (ds.id === "_referral_admin") {
              refAdminDoc = ds.data() || {};
              return;
            }
            if (ds.id === "_admin_device_lock") {
              devLockDoc = ds.data() || null;
              return;
            }
            entMap[ds.id] = ds.data() || {};
          });
          if (devLockDoc) {
            state.deviceLock = window.LMSAdminDeviceLock ? window.LMSAdminDeviceLock.normalizeDoc(devLockDoc) : devLockDoc;
          }
          state.entitlements = entMap;

          state.notifyCfg = {
            enabled: false,
            webhookUrl: "",
            adminEmail: (notifyDoc && notifyDoc.adminEmail) || "nguyenducthinh1128@gmail.com",
            extraEmails: (notifyDoc && notifyDoc.extraEmails) || "",
            includeCtvs: notifyDoc ? notifyDoc.includeCtvs !== false : true,
            notifyStudentOnApprove: notifyDoc ? notifyDoc.notifyStudentOnApprove !== false : true,
            adminKey: saveDraftAdminKey((notifyDoc && notifyDoc.adminKey) || loadDraftAdminKey())
          };

          var loadedMvMode = mvDoc && (mvDoc.cycleMode === "calendar_month" || mvDoc.cycleMode === "lifetime") ? mvDoc.cycleMode : "30days";
          state.monthlyVip = {
            cycleMode: loadedMvMode,
            entries: sanitizeMonthlyEntries(mvDoc && mvDoc.entries)
          };

          state.paymentRequests = results[4].docs.map(function (ds) {
            var d = ds.data() || {};
            d.id = ds.id;
            d.createdMs = tsToMs(d.createdAt);
            d.reviewedMs = tsToMs(d.reviewedAt);
            d.commissionSettledMs = tsToMs(d.commissionSettledAt);
            return d;
          }).sort(function (a, b) { return b.createdMs - a.createdMs; });

          if (results[5].exists()) {
            var pCfg = results[5].data() || {};
            state.payCfg = Object.assign({}, state.payCfg, pCfg);
            if (window.KETProof && typeof window.KETProof.applyReceiveConfig === "function") {
              window.KETProof.applyReceiveConfig(state.payCfg, pCfg);
            }
            var loadedMomoDigits = getCleanMomoDigits(state.payCfg.momoPhone);
            state.payCfg.momoPhone = (loadedMomoDigits.length >= 9 && loadedMomoDigits.length <= 12) ? loadedMomoDigits : "0876526310";
            if (!String(state.payCfg.momoName || "").trim()) {
              state.payCfg.momoName = String(state.payCfg.accountName || "NGUYEN DUC THINH").trim();
            }
            state.payCfg.momoEnabled = true;
            state.notifyCfg.enabled = Boolean(pCfg.notifyEnabled);
            state.notifyCfg.webhookUrl = String(pCfg.notifyWebhookUrl || "").trim();
            if (window.LMSCoursePrices) {
              window.LMSCoursePrices.applyPaymentConfig(pCfg);
              state.coursePrices = window.LMSCoursePrices.getAll();
            }
            if (window.KETOrderNotify) window.KETOrderNotify.setConfigFromPayment(pCfg);
            if (refAdminDoc && Array.isArray(refAdminDoc.codes)) {
              state.referralCodes = refAdminDoc.codes;
              if (window.KETReferral) window.KETReferral.setCodesFromConfig(refAdminDoc.codes);
            } else if (Array.isArray(pCfg.referralCodes)) {
              state.referralCodes = pCfg.referralCodes;
              if (window.KETReferral) window.KETReferral.setCodesFromConfig(pCfg.referralCodes);
            } else {
              state.referralCodes = window.KETReferral ? window.KETReferral.getDefaultCodes() : [];
            }
            if (window.KETMonthlyVip) {
              if (Array.isArray(pCfg.monthlyVipHashes)) {
                window.KETMonthlyVip.setHashesFromConfig(pCfg.monthlyVipHashes);
              } else {
                window.KETMonthlyVip.setHashesFromConfig(window.KETMonthlyVip.buildPublicHashes(state.monthlyVip.entries));
              }
            }
          } else {
            state.referralCodes = window.KETReferral ? window.KETReferral.getDefaultCodes() : [];
            if (window.KETMonthlyVip) {
              window.KETMonthlyVip.setHashesFromConfig(window.KETMonthlyVip.buildPublicHashes(state.monthlyVip.entries));
            }
          }
          state.customTests = results[6].docs.map(function (ds) {
            var d = ds.data() || {}; d.id = d.id || ds.id; return d;
          });
          state.ctvStaff = results[7].docs.map(function (ds) {
            var d = ds.data() || {}; d.email = String(d.email || ds.id).toLowerCase(); return d;
          });
          state.ctvPromoCodes = results[8].docs.map(function (ds) {
            var d = ds.data() || {}; d.code = String(d.code || ds.id).toUpperCase(); return d;
          });
          state.ctvSettlements = (results[9] && Array.isArray(results[9].docs) ? results[9].docs : []).map(function (ds) {
            var d = ds.data() || {};
            d.id = ds.id;
            d.settledMs = tsToMs(d.settledAt);
            return d;
          }).sort(function (a, b) { return (Number(b.settledMs) || 0) - (Number(a.settledMs) || 0); });
          state.leaderboardPublic = (results[10] && Array.isArray(results[10].docs) ? results[10].docs : []).map(function (ds) {
            var d = ds.data() || {};
            d.uid = d.uid || ds.id;
            return d;
          });
          if (window.KETReferral) window.KETReferral.setCtvCodesFromCloud(state.ctvPromoCodes);

          state.demo = false;
          state._fullLoadedAt = Date.now();
          autoRefresh.refreshCount += 1;
          var timeStr = new Date().toLocaleTimeString("vi-VN");
          var newPending = state.paymentRequests.filter(function (r) { return r.status === "pending"; }).length;
          $("hdr-sub").textContent = "Đã kết nối Firebase thật · " + (isSilent ? "Tự làm mới lúc " : "Cập nhật lúc ") + timeStr;
          renderDashboard({ silent: isSilent });
          if (isSilent && newPending > prevPending) {
            showBoxMsg("pay-msg", "info", "🔔 Tự làm mới phát hiện +" + (newPending - prevPending) + " đơn chuyển khoản mới chờ duyệt lúc " + timeStr + "!");
          }
        } catch (err) {
          if (isSilent) {
            $("hdr-sub").textContent = "Tự làm mới lỗi mạng lúc " + new Date().toLocaleTimeString("vi-VN") + " · sẽ thử lại sau 2 phút";
          } else {
            $("hdr-sub").textContent = "Lỗi đọc Firestore";
            $("auth-gate-section").classList.remove("hidden");
            $("ag-title").textContent = "Không đọc được dữ liệu Firestore";
            $("ag-desc").textContent = "Kiểm tra Firestore Rules mới nhất đã publish trên Firebase Console chưa.";
            $("ag-err").textContent = err && err.message ? err.message : String(err);
            $("ag-err").classList.remove("hidden");
          }
        } finally {
          autoRefresh.inFlight = false;
          if (autoRefresh.active) resetAutoRefreshCountdown();
        }
      }

      // Wire events
      $("btn-show-rules").addEventListener("click", function () {
        if ($("setup-section").classList.contains("hidden")) openRulesPanel();
        else $("setup-section").classList.add("hidden");
      });
      $("btn-hide-rules").addEventListener("click", function () {
        $("setup-section").classList.add("hidden");
      });
      $("btn-copy-rules").addEventListener("click", function () {
        var text = $("rules-code").textContent;
        var done = function () { $("btn-copy-rules").textContent = "✓ Đã copy Rules!"; setTimeout(function () { $("btn-copy-rules").textContent = "📋 Copy Rules"; }, 2200); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done).catch(fb);
        else fb();
        function fb() { var ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); done(); }
      });

      $("btn-toggle-demo").addEventListener("click", function () {
        if (state.demo) { state.demo = false; state.activeTab = null; $("dashboard-section").classList.add("hidden"); stopAutoRefresh(); return; }
        var d = buildDemoData();
        Object.assign(state, d, { demo: true, activeTab: null });
        renderDashboard();
        startAutoRefresh();
      });
      $("btn-close-demo").addEventListener("click", function () { state.demo = false; state.activeTab = null; $("dashboard-section").classList.add("hidden"); stopAutoRefresh(); });
      document.querySelectorAll("[data-admin-nav-tab]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          applyAdminTab(btn.getAttribute("data-admin-nav-tab"), { save: !state.demo });
        });
      });
      document.querySelectorAll("[data-kpi-jump]").forEach(function (card) {
        function handleJump() {
          var target = card.getAttribute("data-kpi-jump");
          if (target === "ops-pending") {
            applyAdminTab("ops", { save: !state.demo });
            state.payFilter = "pending";
            renderPayments();
            var paySec = $("payments-section");
            if (paySec) paySec.scrollIntoView({ behavior: "smooth", block: "start" });
          } else if (target === "vip") {
            applyAdminTab("vip", { save: !state.demo });
            var nav = $("admin-nav-tabs");
            if (nav) nav.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
        card.addEventListener("click", handleJump);
        card.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleJump();
          }
        });
      });
      document.querySelectorAll("[data-pay-filter]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.payFilter = btn.getAttribute("data-pay-filter") || "all";
          renderPayments();
        });
      });
      if ($("pay-search")) {
        $("pay-search").addEventListener("input", function () {
          state.paySearch = this.value || "";
          renderPayments();
        });
      }
      if ($("pay-select-all")) {
        $("pay-select-all").addEventListener("change", function () {
          var vis = getFilteredPaymentRows();
          var checkAll = Boolean(this.checked);
          vis.forEach(function (r) {
            if (checkAll) state.selectedPayIds[r.id] = true;
            else delete state.selectedPayIds[r.id];
          });
          renderPayments();
        });
      }
      if ($("btn-pay-select-test")) {
        $("btn-pay-select-test").addEventListener("click", function () {
          var vis = getFilteredPaymentRows();
          var matched = vis.filter(isLikelyTestOrder);
          if (!matched.length && (state.payFilter !== "all" || state.paySearch)) {
            var allMatched = (state.paymentRequests || []).filter(isLikelyTestOrder);
            if (allMatched.length) {
              state.payFilter = "all";
              state.paySearch = "";
              if ($("pay-search")) $("pay-search").value = "";
              matched = allMatched;
            }
          }
          if (!matched.length) {
            showBoxMsg("pay-msg", "warn", "Không tìm thấy đơn nào giống đơn test (Gmail Admin hoặc có chữ test/demo/thử nghiệm). Bạn có thể tự tích chọn ô đầu dòng rồi xóa.");
            return;
          }
          matched.forEach(function (r) { state.selectedPayIds[r.id] = true; });
          renderPayments();
          showBoxMsg("pay-msg", "info", "🧪 Đã tích chọn " + matched.length + " đơn nghi là đơn test/demo. Hãy kiểm tra lại rồi bấm 🗑 Xóa đã chọn (" + getSelectedPayIds().length + ").");
        });
      }
      if ($("btn-pay-clear-sel")) {
        $("btn-pay-clear-sel").addEventListener("click", function () {
          state.selectedPayIds = Object.create(null);
          renderPayments();
        });
      }
      if ($("btn-pay-bulk-del")) {
        $("btn-pay-bulk-del").addEventListener("click", async function () {
          var ids = getSelectedPayIds();
          if (!ids.length) return;
          var idSet = Object.create(null);
          ids.forEach(function (id) { idSet[id] = true; });
          var rows = (state.paymentRequests || []).filter(function (r) { return Boolean(idSet[r.id]); });
          var approvedCnt = rows.filter(function (r) { return r.status === "approved"; }).length;
          var settledCnt = rows.filter(function (r) { return Boolean(r.commissionSettled); }).length;
          var totalAmt = rows.reduce(function (s, r) { return s + (Number(r.amount) || 0); }, 0);
          var details = [
            "Xóa vĩnh viễn " + rows.length + " đơn đã chọn (tổng " + formatVnd(totalAmt) + ")?"
          ];
          if (approvedCnt > 0) details.push("• Có " + approvedCnt + " đơn ĐÃ DUYỆT (sẽ trừ khỏi thống kê doanh thu).");
          if (settledCnt > 0) details.push("• Có " + settledCnt + " đơn đã tất toán hoa hồng CTV.");
          details.push("\nThao tác này không thu hồi quyền VIP đã mở (nếu có) và không thể hoàn tác.");
          if (!window.confirm(details.join("\n"))) return;
          var btn = this;
          btn.disabled = true;
          try {
            await deletePayments(ids);
          } finally {
            btn.disabled = false;
          }
        });
      }
      if ($("prices-search")) {
        $("prices-search").addEventListener("input", function () {
          state.pricesSearch = this.value || "";
          applyPricesSearchFilter();
        });
      }
      if ($("btn-sys-open-rules")) {
        $("btn-sys-open-rules").addEventListener("click", function () {
          openRulesPanel();
          var setupSec = $("setup-section");
          if (setupSec) setupSec.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
      if ($("btn-jump-device-lock")) {
        $("btn-jump-device-lock").addEventListener("click", function () {
          applyAdminTab("system", { save: !state.demo });
          var sec = $("device-lock-section");
          if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
      if ($("btn-dl-enroll-self")) {
        $("btn-dl-enroll-self").addEventListener("click", async function () {
          var dlApi = window.LMSAdminDeviceLock;
          var lbl = (($("dl-enroll-label") && $("dl-enroll-label").value) || "").trim() || "PC Windows (Máy chính)";
          var useBio = Boolean(_enrollBioSupported && $("dl-enroll-bio") && $("dl-enroll-bio").checked);
          var btn = this;
          btn.disabled = true;
          try {
            if (state.demo) {
              var cur = dlApi ? dlApi.normalizeDoc(state.deviceLock) : { locked: false, devices: [], blockedAttempts: [] };
              var slot = (dlApi && dlApi.findNextFreeSlot(cur)) || 1;
              cur.devices = cur.devices.filter(function (d) { return Number(d.slot) !== slot; });
              cur.devices.push({ slot: slot, deviceId: "demo_self", label: lbl, osFamily: "windows", uaSummary: "Windows PC · Chrome (Demo)", webauthnCredId: useBio ? "demo_bio" : "", lastSeenMs: Date.now() });
              cur.devices.sort(function (a, b) { return a.slot - b.slot; });
              state.deviceLock = cur;
              state.deviceLockVerifyRes = { matched: true, slot: cur.devices.find(function (d) { return Number(d.slot) === slot; }) };
              showBoxMsg("dl-msg", "ok", "✓ (Demo) Đã đăng ký \"" + lbl + "\" vào Slot " + slot + ".");
              renderDeviceLockSection();
              return;
            }
            if (!dlApi) throw new Error("Thiếu module admin-device-lock.js");
            var user = window.KETAuth && window.KETAuth.getUser ? window.KETAuth.getUser() : null;
            var res = await dlApi.enrollCurrentDevice({ doc: state.deviceLock, user: user, label: lbl, enableBiometric: useBio });
            state.deviceLock = res.doc;
            state.deviceLockVerifyRes = { matched: true, reason: "ok", slot: res.entry, deviceId: res.entry.deviceId, hasBiometric: res.biometricEnabled };
            showBoxMsg("dl-msg", "ok", "✓ Đã đăng ký thiết bị \"" + res.entry.label + "\" vào Slot " + res.entry.slot + (res.biometricEnabled ? " (kèm sinh trắc học)." : "."));
            renderDeviceLockSection();
          } catch (err) {
            showBoxMsg("dl-msg", "err", err && err.message ? err.message : "Không đăng ký được thiết bị này.");
          } finally {
            btn.disabled = false;
          }
        });
      }
      if ($("dl-slot-grid")) {
        $("dl-slot-grid").addEventListener("click", async function (e) {
          var rmBtn = e.target && e.target.closest ? e.target.closest("[data-dl-remove]") : null;
          if (!rmBtn) return;
          var slotNum = Number(rmBtn.getAttribute("data-dl-remove"));
          var dlApi = window.LMSAdminDeviceLock;
          if (!confirm("Gỡ thiết bị ở Slot " + slotNum + " khỏi danh sách Admin?")) return;
          rmBtn.disabled = true;
          try {
            if (state.demo) {
              var cur = dlApi ? dlApi.normalizeDoc(state.deviceLock) : state.deviceLock;
              var next = (cur.devices || []).filter(function (d) { return Number(d.slot) !== slotNum; });
              if (cur.locked && next.length === 0) throw new Error("Không thể gỡ thiết bị cuối cùng khi đang bật khóa cứng.");
              cur.devices = next;
              state.deviceLock = cur;
              showBoxMsg("dl-msg", "ok", "✓ (Demo) Đã gỡ thiết bị Slot " + slotNum + ".");
              renderDeviceLockSection();
              return;
            }
            var user = window.KETAuth && window.KETAuth.getUser ? window.KETAuth.getUser() : null;
            var saved = await dlApi.removeDeviceSlot(slotNum, { doc: state.deviceLock, user: user });
            state.deviceLock = saved;
            state.deviceLockVerifyRes = await dlApi.verifyCurrentDevice(saved);
            showBoxMsg("dl-msg", "ok", "✓ Đã gỡ thiết bị Slot " + slotNum + ".");
            renderDeviceLockSection();
          } catch (err) {
            rmBtn.disabled = false;
            showBoxMsg("dl-msg", "err", err && err.message ? err.message : "Không gỡ được thiết bị.");
          }
        });
      }
      if ($("btn-dl-create-pair")) {
        $("btn-dl-create-pair").addEventListener("click", async function () {
          var dlApi = window.LMSAdminDeviceLock;
          var btn = this;
          btn.disabled = true;
          try {
            if (!dlApi) throw new Error("Thiếu module admin-device-lock.js");
            var lbl = (($("dl-pair-label") && $("dl-pair-label").value) || "").trim() || "iPhone XS Max";
            var expOs = ($("dl-pair-os") && $("dl-pair-os").value) || "ios";
            var freeSlot = dlApi.findNextFreeSlot(state.deviceLock) || 2;
            var user = window.KETAuth && window.KETAuth.getUser ? window.KETAuth.getUser() : null;
            var baseUrl = (location.origin && location.origin.indexOf("http") === 0) ? (location.origin + location.pathname) : "https://lmsndt.ap.vn/admin.html";
            var res = await dlApi.createPairingSession({
              doc: state.deviceLock,
              user: user,
              slot: freeSlot,
              expectedOs: expOs,
              label: lbl,
              baseUrl: state.demo ? "https://lmsndt.ap.vn/admin.html" : baseUrl,
              skipSave: state.demo
            });
            state.deviceLock = res.doc;
            _activePairUi = res;
            renderActivePairBox();
            showBoxMsg("dl-msg", "info", (state.demo ? "(Demo) " : "") + "Đã tạo mã QR ghép nối 1 lần cho Slot " + res.slot + " (" + res.label + "). Quét bằng Camera iPhone trong 5 phút!");
          } catch (err) {
            showBoxMsg("dl-msg", "err", err && err.message ? err.message : "Không tạo được mã QR ghép nối.");
          } finally {
            btn.disabled = false;
          }
        });
      }
      if ($("btn-dl-copy-pair")) {
        $("btn-dl-copy-pair").addEventListener("click", function () {
          if (!_activePairUi || !_activePairUi.pairUrl) return;
          var btn = this;
          var done = function () { btn.textContent = "✓ Đã copy!"; setTimeout(function () { btn.textContent = "📋 Copy link"; }, 2000); };
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(_activePairUi.pairUrl).then(done).catch(fb);
          else fb();
          function fb() { var ta = document.createElement("textarea"); ta.value = _activePairUi.pairUrl; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); done(); }
        });
      }
      if ($("btn-dl-enable-lock")) {
        $("btn-dl-enable-lock").addEventListener("click", async function () {
          var dlApi = window.LMSAdminDeviceLock;
          var btn = this;
          btn.disabled = true;
          try {
            if (state.demo) {
              var code = dlApi.generateRecoveryCode();
              state.deviceLock = Object.assign({}, state.deviceLock, { locked: true, recoveryHash: "demo" });
              _lastRecCodePlain = code;
              showBoxMsg("dl-msg", "ok", "✓ (Demo) Đã bật khóa cứng 2 thiết bị. Hãy lưu Mã khôi phục bên dưới.");
              renderDeviceLockSection();
              return;
            }
            var user = window.KETAuth && window.KETAuth.getUser ? window.KETAuth.getUser() : null;
            var res = await dlApi.enableHardLock({ doc: state.deviceLock, user: user });
            state.deviceLock = res.doc;
            if (res.recoveryCode) _lastRecCodePlain = res.recoveryCode;
            showBoxMsg("dl-msg", "ok", "✓ Đã BẬT khóa cứng! Từ bây giờ mọi máy lạ đều bị chặn trước khi tải Firestore.");
            renderDeviceLockSection();
          } catch (err) {
            showBoxMsg("dl-msg", "err", err && err.message ? err.message : "Chưa bật được khóa cứng.");
          } finally {
            btn.disabled = false;
          }
        });
      }
      if ($("btn-dl-disable-lock")) {
        $("btn-dl-disable-lock").addEventListener("click", async function () {
          if (!confirm("Tạm tắt khóa cứng 2 thiết bị? Mọi máy đăng nhập Google Admin sẽ vào lại được.")) return;
          var dlApi = window.LMSAdminDeviceLock;
          var btn = this;
          btn.disabled = true;
          try {
            if (state.demo) {
              state.deviceLock = Object.assign({}, state.deviceLock, { locked: false });
              showBoxMsg("dl-msg", "warn", "Đã tạm tắt khóa cứng (Demo).");
              renderDeviceLockSection();
              return;
            }
            var user = window.KETAuth && window.KETAuth.getUser ? window.KETAuth.getUser() : null;
            state.deviceLock = await dlApi.disableHardLock({ doc: state.deviceLock, user: user });
            showBoxMsg("dl-msg", "warn", "Đã tạm tắt khóa cứng 2 thiết bị.");
            renderDeviceLockSection();
          } catch (err) {
            showBoxMsg("dl-msg", "err", err && err.message ? err.message : "Không tắt được khóa cứng.");
          } finally {
            btn.disabled = false;
          }
        });
      }
      if ($("btn-dl-regen-rec")) {
        $("btn-dl-regen-rec").addEventListener("click", async function () {
          if (!confirm("Tạo lại Mã khôi phục mới? Mã cũ sẽ mất hiệu lực ngay lập tức.")) return;
          var dlApi = window.LMSAdminDeviceLock;
          var btn = this;
          btn.disabled = true;
          try {
            if (state.demo) {
              _lastRecCodePlain = dlApi.generateRecoveryCode();
              showBoxMsg("dl-msg", "ok", "✓ (Demo) Đã tạo Mã khôi phục mới.");
              renderDeviceLockSection();
              return;
            }
            var user = window.KETAuth && window.KETAuth.getUser ? window.KETAuth.getUser() : null;
            var res = await dlApi.regenerateRecoveryCode({ doc: state.deviceLock, user: user });
            state.deviceLock = res.doc;
            _lastRecCodePlain = res.recoveryCode;
            showBoxMsg("dl-msg", "ok", "✓ Đã tạo Mã khôi phục mới. Hãy copy và cất giữ cẩn thận!");
            renderDeviceLockSection();
          } catch (err) {
            showBoxMsg("dl-msg", "err", err && err.message ? err.message : "Không tạo lại được mã.");
          } finally {
            btn.disabled = false;
          }
        });
      }
      if ($("btn-dl-copy-rec")) {
        $("btn-dl-copy-rec").addEventListener("click", function () {
          if (!_lastRecCodePlain) return;
          var btn = this;
          var done = function () { btn.textContent = "✓ Đã copy mã!"; setTimeout(function () { btn.textContent = "📋 Copy mã khôi phục"; }, 2000); };
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(_lastRecCodePlain).then(done).catch(fb);
          else fb();
          function fb() { var ta = document.createElement("textarea"); ta.value = _lastRecCodePlain; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); done(); }
        });
      }
      if ($("btn-dl-clear-logs")) {
        $("btn-dl-clear-logs").addEventListener("click", async function () {
          var dlApi = window.LMSAdminDeviceLock;
          try {
            if (state.demo) {
              state.deviceLock = Object.assign({}, state.deviceLock, { blockedAttempts: [] });
              renderDeviceLockSection();
              return;
            }
            var user = window.KETAuth && window.KETAuth.getUser ? window.KETAuth.getUser() : null;
            state.deviceLock = await dlApi.clearBlockedAttempts({ doc: state.deviceLock, user: user });
            renderDeviceLockSection();
          } catch (err) {
            showBoxMsg("dl-msg", "err", err && err.message ? err.message : "Không xóa được nhật ký.");
          }
        });
      }
      if ($("dashboard-section")) {
        $("dashboard-section").addEventListener("click", function (e) {
          var link = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
          if (!link) return;
          var href = link.getAttribute("href") || "";
          if (href.length <= 1) return;
          var secId = href.slice(1);
          var tab = resolveTabForSection(secId);
          var el = document.getElementById(secId);
          if (tab && el) {
            e.preventDefault();
            if (state.activeTab !== "all" && state.activeTab !== tab) applyAdminTab(tab, { save: !state.demo });
            if (history && history.replaceState) history.replaceState(null, "", "#" + secId);
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      }
      window.addEventListener("hashchange", function () {
        if (!window.location.hash || window.location.hash.length <= 1) return;
        var secId = window.location.hash.slice(1);
        var tab = resolveTabForSection(secId);
        var el = document.getElementById(secId);
        if (tab && el) {
          if (state.activeTab !== "all" && state.activeTab !== tab) applyAdminTab(tab, { skipSave: true });
          setTimeout(function () { el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 40);
        }
      });
      $("btn-export-csv").addEventListener("click", exportCsv);
      $("btn-refresh").addEventListener("click", function () { loadLiveFirestore({ silent: false }); });
      if ($("btn-auto-refresh")) {
        $("btn-auto-refresh").addEventListener("click", function () {
          autoRefresh.enabled = !autoRefresh.enabled;
          try { localStorage.setItem(AUTO_REFRESH_KEY, autoRefresh.enabled ? "1" : "0"); } catch (_e) {}
          if (autoRefresh.enabled) resetAutoRefreshCountdown();
          else updateAutoRefreshUi();
        });
      }
      $("rev-month-select").addEventListener("change", function () {
        state.revMonth = this.value;
        renderRevenue();
      });
      $("btn-signout").addEventListener("click", function () {
        if (window.LMSAdminDeviceLock) window.LMSAdminDeviceLock.clearSessionUnlock();
        if (window.KETAuth) window.KETAuth.signOut();
      });
      var nickSearchEl = $("nick-acc-search");
      if (nickSearchEl) {
        nickSearchEl.addEventListener("input", function () {
          state.nickSearch = this.value || "";
          renderNickAccounts();
        });
      }
      document.querySelectorAll("[data-nick-filter]").forEach(function (b) {
        b.addEventListener("click", function () {
          state.nickFilter = b.getAttribute("data-nick-filter") || "all";
          document.querySelectorAll("[data-nick-filter]").forEach(function (x) { x.classList.toggle("active", x === b); });
          renderNickAccounts();
        });
      });
      var cancelTr = $("btn-nick-transfer-cancel");
      if (cancelTr) cancelTr.addEventListener("click", function () { state.transferFromUid = null; renderNickAccounts(); });
      var confirmTr = $("btn-nick-transfer-confirm");
      if (confirmTr) confirmTr.addEventListener("click", confirmNickTransfer);
      var dosOpenRules = $("btn-dos-open-rules");
      if (dosOpenRules) dosOpenRules.addEventListener("click", function () {
        var sysBtn = $("btn-sys-open-rules");
        if (sysBtn) sysBtn.click();
      });
      $("search-learner").addEventListener("input", renderTable);
      $("sort-learner").addEventListener("change", function () {
        var p = this.value.split(":"); state.sortKey = p[0]; state.sortDir = p[1] || "desc"; renderTable();
      });
      document.querySelectorAll("th[data-sort]").forEach(function (th) {
        th.addEventListener("click", function () {
          var key = th.getAttribute("data-sort");
          if (state.sortKey === key) state.sortDir = state.sortDir === "desc" ? "asc" : "desc";
          else { state.sortKey = key; state.sortDir = key === "name" ? "asc" : "desc"; }
          renderTable();
        });
      });

      if ($("lb-admin-month")) {
        $("lb-admin-month").addEventListener("change", function () {
          state.lbMonth = this.value || "";
          renderLeaderboardAdmin();
        });
      }

      if ($("btn-sync-leaderboard")) {
        $("btn-sync-leaderboard").addEventListener("click", async function () {
          var rows = computeAdminLeaderboardRows();
          if (state.demo) {
            state.leaderboardPublic = rows.map(function (r) {
              var copy = Object.assign({}, r);
              delete copy._email;
              delete copy.email;
              delete copy.emailMask;
              return copy;
            });
            renderLeaderboardAdmin();
            showBoxMsg("lb-admin-msg", "ok", "✓ (Demo) Đã đồng bộ toàn bộ lịch sử truy cập (" + rows.length + " học viên) theo tháng lên 3 Bảng công khai (0% Gmail).");
            return;
          }
          try {
            var api = window.KETAuth;
            var fs = api._fb.fsMod;
            showBoxMsg("lb-admin-msg", "info", "⏳ Đang quét toàn bộ lịch sử truy cập & học tập từ trước tới nay (" + rows.length + " học viên)...");
            // Aggregate ALL historical analytics_daily docs by month into leaderboard_public/_site_stats
            var monthlyVisits = {};
            try {
              var allDailySnap = await fs.getDocs(fs.collection(api._fb.db, "analytics_daily"));
              allDailySnap.forEach(function (ds) {
                var d = ds.data() || {};
                var dayStr = String(d.date || ds.id || "");
                var ym = dayStr.slice(0, 7);
                if (!/^\d{4}-\d{2}$/.test(ym)) return;
                if (!monthlyVisits[ym]) monthlyVisits[ym] = { total: 0, uniqueBrowsers: 0 };
                monthlyVisits[ym].total += Number(d.total) || 0;
                monthlyVisits[ym].uniqueBrowsers += Number(d.uniqueBrowsers) || 0;
              });
            } catch (_anErr) {}
            await fs.setDoc(fs.doc(api._fb.db, "leaderboard_public", "_site_stats"), {
              allTimeVisits: Number(state.summary && state.summary.totalVisits) || 0,
              allTimeUniqueBrowsers: Number(state.summary && state.summary.uniqueBrowsers) || 0,
              totalRegistered: rows.length,
              monthlyVisits: monthlyVisits,
              updatedAt: fs.serverTimestamp()
            });

            var written = 0;
            for (var i = 0; i < rows.length; i++) {
              var r = rows[i];
              if (!r.uid || r.uid === "_site_stats") continue;
              var pubDoc = Object.assign({}, r, { updatedAt: fs.serverTimestamp() });
              delete pubDoc._email;
              delete pubDoc.email;
              delete pubDoc.emailMask;
              await fs.setDoc(fs.doc(api._fb.db, "leaderboard_public", r.uid), pubDoc);
              written += 1;
            }
            state.leaderboardPublic = rows.map(function (r) { var c = Object.assign({}, r); delete c._email; delete c.email; delete c.emailMask; return c; });
            renderLeaderboardAdmin();
            showBoxMsg("lb-admin-msg", "ok", "✓ Đã đồng bộ toàn bộ lịch sử từ trước tới nay (" + written + " học viên + thống kê truy cập theo tháng) lên 3 Bảng công khai (ẩn 100% Gmail)!");
          } catch (err) {
            handleFirestoreErr("lb-admin-msg", "Lỗi đồng bộ 3 Bảng công khai (kiểm tra đã Publish Firestore Rules mới chưa)", err);
          }
        });
      }

      if ($("btn-grant-top1-prize")) {
        $("btn-grant-top1-prize").addEventListener("click", async function () {
          var uid = this.getAttribute("data-top1-uid");
          var prod = $("lb-top1-plan") ? $("lb-top1-plan").value : "quiz_csvh";
          var pm = getProductMeta(prod);
          var prizeMonth = state.lbMonth || ((window.KETAuth && window.KETAuth.getCurrentMonthKey) ? window.KETAuth.getCurrentMonthKey() : revMonthKeyFromMs(Date.now()));
          if (!uid) {
            showBoxMsg("lb-admin-msg", "warn", "Chưa có học viên Top 1 để trao gói tài liệu Free vĩnh viễn.");
            return;
          }
          try {
            await setEntitlement(uid, pm.patch, "Quà Top 1 Chăm Học (" + prizeMonth + ") Free VV: " + pm.short);
            if (state.demo) {
              state.leaderboardPublic = (state.leaderboardPublic || []).map(function (x) {
                return x.uid === uid ? Object.assign({}, x, { top1PrizeGranted: true, top1PrizeMonth: prizeMonth, top1PrizeLabel: pm.short }) : x;
              });
            } else {
              var api = window.KETAuth;
              var fs = api._fb.fsMod;
              await fs.setDoc(fs.doc(api._fb.db, "leaderboard_public", uid), {
                top1PrizeGranted: true,
                top1PrizeMonth: prizeMonth,
                top1PrizeLabel: pm.short,
                updatedAt: fs.serverTimestamp()
              }, { merge: true });
              state.leaderboardPublic = (state.leaderboardPublic || []).map(function (x) {
                return x.uid === uid ? Object.assign({}, x, { top1PrizeGranted: true, top1PrizeMonth: prizeMonth, top1PrizeLabel: pm.short }) : x;
              });
            }
            renderLeaderboardAdmin();
            var prizeNote = "";
            var nfPrize = state.notifyCfg || {};
            var top1Learner = (state.learners || []).find(function (u) { return u && u.uid === uid; });
            var top1Mail = resolveLearnerRealEmail(top1Learner);
            if (!state.demo && top1Mail && window.KETOrderNotify && nfPrize.enabled && nfPrize.notifyStudentOnApprove !== false && window.KETOrderNotify.isValidWebhookUrl(nfPrize.webhookUrl)) {
              var prRes = await window.KETOrderNotify.notifyCourseUnlocked(nfPrize.webhookUrl, nfPrize.adminKey, {
                studentEmail: top1Mail,
                displayName: (top1Learner && (top1Learner.displayName || top1Learner.nickname)) || "Top 1 BXH",
                product: prod,
                productLabel: pm.short,
                reason: "Quà tặng Top 1 Chăm Học tháng " + prizeMonth + " (Free vĩnh viễn)"
              }).catch(function () { return { ok: false }; });
              if (prRes && prRes.ok) prizeNote = " · 📧 Đã gửi Gmail báo " + top1Mail;
            }
            showBoxMsg("lb-admin-msg", "ok", "🎁 Đã tặng gói " + pm.short + " FREE vĩnh viễn cho Top 1 (" + prizeMonth + ", UID " + uid + ")!" + prizeNote);
          } catch (err) {
            handleFirestoreErr("lb-admin-msg", "Lỗi tặng gói Free cho Top 1", err);
          }
        });
      }

      $("btn-manual-vip").addEventListener("click", function () {
        var raw = $("manual-vip-input").value.trim();
        var prod = $("manual-vip-plan").value;
        var pm = getProductMeta(prod);
        if (!raw) return;
        if (raw.charAt(0) === "_") {
          showBoxMsg("pay-msg", "err", "Không được ghi đè tài liệu nội bộ hệ thống (_*).");
          return;
        }
        var rawLow = raw.toLowerCase();
        var found = state.learners.find(function (u) {
          return u.uid === raw ||
            String(u.email || "").toLowerCase() === rawLow ||
            String(u.linkedEmail || "").toLowerCase() === rawLow ||
            (u.usernameSlug && String(u.usernameSlug).toLowerCase() === rawLow);
        });
        if (!found && raw.indexOf("@") >= 0) {
          showBoxMsg("pay-msg", "warn", "Chưa tìm thấy học viên với Gmail này — hãy dùng mục Duyệt VIP Gmail hàng loạt bên dưới.");
          return;
        }
        var targetUid = found ? found.uid : raw;
        setEntitlement(targetUid, pm.patch, "Cấp thủ công " + pm.short + ": " + raw).then(async function () {
          $("manual-vip-input").value = "";
          var mNote = "";
          var nfMan = state.notifyCfg || {};
          var manMail = resolveLearnerRealEmail(found);
          if (!state.demo && manMail && window.KETOrderNotify && nfMan.enabled && nfMan.notifyStudentOnApprove !== false && window.KETOrderNotify.isValidWebhookUrl(nfMan.webhookUrl)) {
            var mr = await window.KETOrderNotify.notifyCourseUnlocked(nfMan.webhookUrl, nfMan.adminKey, {
              studentEmail: manMail,
              displayName: (found && (found.displayName || found.nickname)) || "Học viên",
              product: prod,
              productLabel: pm.short,
              reason: "Được Admin cấp quyền trực tiếp"
            }).catch(function () { return { ok: false }; });
            if (mr && mr.ok) mNote = " · 📧 Đã gửi Gmail báo " + manMail;
          }
          showBoxMsg("pay-msg", "ok", "✓ Đã cấp " + pm.short + " cho " + (manMail || (found && (found.displayName || found.email)) || targetUid) + mNote);
        }).catch(function (err) {
          handleFirestoreErr("pay-msg", "Lỗi cấp quyền", err);
        });
      });

      $("mv-cycle-mode").addEventListener("change", function () {
        state.monthlyVip.cycleMode = (this.value === "calendar_month" || this.value === "lifetime") ? this.value : "30days";
      });
      $("mv-search").addEventListener("input", renderMonthlyVip);

      $("btn-mv-grant").addEventListener("click", function () {
        var mv = window.KETMonthlyVip;
        if (!mv) return;
        var raw = $("mv-emails-input").value;
        var parsed = mv.parseEmails(raw);
        if (!parsed.valid.length) {
          var invTxt = parsed.invalid.length ? (" Không hợp lệ: " + parsed.invalid.slice(0, 5).join(", ")) : "";
          showBoxMsg("mv-msg", "warn", "Chưa tìm thấy Gmail hợp lệ nào để duyệt." + invTxt);
          return;
        }
        var rawM = $("mv-cycle-mode").value;
        var mode = (rawM === "calendar_month" || rawM === "lifetime") ? rawM : "30days";
        var isPermMode = mode === "lifetime";
        var noteInput = $("mv-note-input").value.trim().slice(0, 100);
        var now = Date.now();
        var exp = mv.computeExpiresAt(mode, now);

        var existing = (state.monthlyVip && Array.isArray(state.monthlyVip.entries)) ? state.monthlyVip.entries.slice() : [];
        var byEmail = Object.create(null);
        existing.forEach(function (e, idx) { byEmail[String(e.email || "").toLowerCase()] = idx; });

        var added = 0;
        var renewed = 0;
        parsed.valid.forEach(function (em) {
          if (byEmail[em] !== undefined) {
            var old = existing[byEmail[em]];
            existing[byEmail[em]] = {
              email: em,
              hash: mv.hashEmail(em),
              salt: old.salt || undefined,
              grantedAt: now,
              expiresAt: exp,
              permanent: isPermMode,
              note: noteInput || old.note || ""
            };
            renewed += 1;
          } else {
            existing.unshift({
              email: em,
              hash: mv.hashEmail(em),
              grantedAt: now,
              expiresAt: exp,
              permanent: isPermMode,
              note: noteInput
            });
            added += 1;
          }
        });

        $("mv-emails-input").value = "";
        var expSummary = isPermMode
          ? " — ♾ Vĩnh viễn (auto mở tất cả môn hiện có & môn mới)."
          : (" — hết hạn " + mv.formatDateVi(exp) + " (auto mở cả môn mới).");
        var summary = "Đã duyệt mới " + added + " Gmail" +
          (renewed ? (", gia hạn " + renewed + " Gmail") : "") +
          (parsed.duplicates ? (" (gộp " + parsed.duplicates + " trùng)") : "") +
          (parsed.invalid.length ? (" (bỏ qua " + parsed.invalid.length + " dòng sai định dạng: " + parsed.invalid.slice(0, 4).join(", ") + ")") : "") +
          expSummary;
        saveMonthlyVip(existing, mode, summary);
      });

      $("btn-mv-extend-all").addEventListener("click", function () {
        var mv = window.KETMonthlyVip;
        var all = (state.monthlyVip && Array.isArray(state.monthlyVip.entries)) ? state.monthlyVip.entries : [];
        if (!all.length) {
          showBoxMsg("mv-msg", "info", "Danh sách VIP đang trống.");
          return;
        }
        var rawM = $("mv-cycle-mode").value;
        var extMode = rawM === "calendar_month" ? "calendar_month" : "30days";
        var now = Date.now();
        var extendedCnt = 0;
        var next = all.map(function (e) {
          if (isMonthlyEntryPermanent(e)) return e;
          extendedCnt += 1;
          return Object.assign({}, e, {
            permanent: false,
            expiresAt: mv ? mv.extendExpiresAt(e.expiresAt, extMode, now) : (Math.max(now, e.expiresAt) + 30 * 86400000)
          });
        });
        saveMonthlyVip(next, rawM, "Đã gia hạn +1 tháng cho " + extendedCnt + " Gmail VIP tháng" + (all.length - extendedCnt ? (" (giữ nguyên " + (all.length - extendedCnt) + " Gmail vĩnh viễn)") : "") + ".");
      });

      $("btn-mv-clean-expired").addEventListener("click", function () {
        var all = (state.monthlyVip && Array.isArray(state.monthlyVip.entries)) ? state.monthlyVip.entries : [];
        var now = Date.now();
        var kept = all.filter(function (e) { return isMonthlyEntryPermanent(e) || Number(e.expiresAt) > now; });
        var removed = all.length - kept.length;
        if (!removed) {
          showBoxMsg("mv-msg", "info", "Không có Gmail nào hết hạn cần xóa.");
          return;
        }
        saveMonthlyVip(kept, $("mv-cycle-mode").value, "Đã xóa " + removed + " Gmail đã hết hạn.");
      });

      var mvResetTimer = null;
      $("btn-mv-reset-all").addEventListener("click", function () {
        var btn = this;
        var all = (state.monthlyVip && Array.isArray(state.monthlyVip.entries)) ? state.monthlyVip.entries : [];
        var monthlyOnly = all.filter(function (e) { return !isMonthlyEntryPermanent(e); });
        if (!monthlyOnly.length) {
          showBoxMsg("mv-msg", "info", all.length ? "Chỉ còn Gmail Vĩnh viễn (không bị reset theo đợt tháng — bấm Xóa riêng từng dòng nếu muốn gỡ)." : "Danh sách VIP tháng đang trống.");
          return;
        }
        if (btn.getAttribute("data-confirm") !== "1") {
          btn.setAttribute("data-confirm", "1");
          btn.textContent = "⚠ Bấm lại để xác nhận Reset";
          if (mvResetTimer) window.clearTimeout(mvResetTimer);
          mvResetTimer = window.setTimeout(function () {
            btn.removeAttribute("data-confirm");
            btn.textContent = "🔥 Reset toàn bộ đợt tháng";
            mvResetTimer = null;
          }, 5000);
          return;
        }
        if (mvResetTimer) { window.clearTimeout(mvResetTimer); mvResetTimer = null; }
        btn.removeAttribute("data-confirm");
        btn.textContent = "🔥 Reset toàn bộ đợt tháng";
        var keptPerm = all.filter(function (e) { return isMonthlyEntryPermanent(e); });
        saveMonthlyVip(keptPerm, $("mv-cycle-mode").value, "Đã reset " + monthlyOnly.length + " Gmail đợt tháng!" + (keptPerm.length ? (" Giữ nguyên " + keptPerm.length + " Gmail Vĩnh viễn.") : " Người mua vĩnh viễn không bị ảnh hưởng."));
      });

      if ($("cfg-bank-id")) {
        $("cfg-bank-id").addEventListener("change", function () {
          var nextBankId = ($("cfg-bank-id").value || "MOMO").trim().toUpperCase();
          var nextMode = nextBankId === "MOMO" ? "momo" : "bank";
          var prevMode = qrFormDraft.lastMode || "momo";
          if (prevMode === "bank") {
            qrFormDraft.bankAccountNo = $("cfg-momo-phone").value.trim();
            qrFormDraft.bankAccountName = $("cfg-momo-name").value.trim();
          } else {
            qrFormDraft.momoPhone = $("cfg-momo-phone").value.trim();
            qrFormDraft.momoName = $("cfg-momo-name").value.trim();
          }
          if (nextMode !== prevMode) {
            if (nextMode === "bank") {
              $("cfg-momo-phone").value = qrFormDraft.bankAccountNo || "";
              $("cfg-momo-name").value = qrFormDraft.bankAccountName || qrFormDraft.momoName || "";
            } else {
              $("cfg-momo-phone").value = qrFormDraft.momoPhone || "0876526310";
              $("cfg-momo-name").value = qrFormDraft.momoName || "NGUYEN DUC THINH";
            }
          }
          qrFormDraft.lastMode = nextMode;
          syncQrModeLabels(nextBankId);
          updateQrPreview();
        });
      }

      ["cfg-momo-phone", "cfg-momo-name", "cfg-amount", "cfg-prefix"].forEach(function (id) {
        $(id).addEventListener("input", function () {
          var curBankId = ($("cfg-bank-id") && $("cfg-bank-id").value ? $("cfg-bank-id").value : "MOMO").trim().toUpperCase();
          if (id === "cfg-momo-phone") {
            if (curBankId === "MOMO") qrFormDraft.momoPhone = $(id).value.trim();
            else qrFormDraft.bankAccountNo = $(id).value.trim();
          } else if (id === "cfg-momo-name") {
            if (curBankId === "MOMO") qrFormDraft.momoName = $(id).value.trim();
            else qrFormDraft.bankAccountName = $(id).value.trim();
          }
          if (id === "cfg-amount" && window.LMSCoursePrices) {
            var ltInp = document.querySelector('[data-price-input="listening_vip"]');
            var n = window.LMSCoursePrices.normalizePrice($(id).value);
            if (ltInp && ltInp.value !== $(id).value) {
              ltInp.value = $(id).value;
              updatePriceRowUi("listening_vip", $(id).value);
              refreshPricesSummary();
            } else if (n !== null && ltInp) {
              updatePriceRowUi("listening_vip", n);
              refreshPricesSummary();
            }
          }
          updateQrPreview();
        });
        $(id).addEventListener("change", updateQrPreview);
      });
      $("btn-preview-qr").addEventListener("click", updateQrPreview);

      if ($("btn-reset-prices")) {
        $("btn-reset-prices").addEventListener("click", function () {
          var cp = window.LMSCoursePrices;
          if (!cp) return;
          cp.getCatalog().forEach(function (it) {
            var inp = document.querySelector('[data-price-input="' + it.key + '"]');
            if (inp) {
              inp.value = String(it.defaultPrice);
              updatePriceRowUi(it.key, it.defaultPrice);
            }
          });
          if ($("cfg-amount")) {
            $("cfg-amount").value = String(cp.getDefault("listening_vip"));
            updateQrPreview();
          }
          refreshPricesSummary();
          showBoxMsg("prices-msg", "info", "Đã điền lại giá mặc định cho cả " + cp.getCatalog().length + " gói — bấm '💾 Lưu tất cả giá mới' để áp dụng lên web.");
        });
      }

      if ($("btn-save-prices")) {
        $("btn-save-prices").addEventListener("click", async function () {
          var cp = window.LMSCoursePrices;
          if (!cp) return;
          var nextPrices = {};
          var cat = cp.getCatalog();
          for (var i = 0; i < cat.length; i++) {
            var it = cat[i];
            var inp = document.querySelector('[data-price-input="' + it.key + '"]');
            var v = cp.normalizePrice(inp ? inp.value : getCoursePrice(it.key));
            if (v === null) {
              showBoxMsg("prices-msg", "err", "Giá của \"" + it.name + "\" phải là số từ 1.000đ đến 500.000đ (khớp Firestore Rules).");
              if (inp) inp.focus();
              return;
            }
            nextPrices[it.key] = v;
          }
          state.coursePrices = Object.assign({}, nextPrices);
          state.payCfg = Object.assign({}, state.payCfg, { amount: nextPrices.listening_vip, coursePrices: Object.assign({}, nextPrices) });
          if ($("cfg-amount")) $("cfg-amount").value = String(nextPrices.listening_vip);

          if (state.demo) {
            cp.applyPaymentConfig({ coursePrices: nextPrices, amount: nextPrices.listening_vip }, { persist: false });
            syncDynamicPriceLabels();
            renderRevenue();
            renderPayments();
            updateQrPreview();
            refreshPricesSummary();
            showBoxMsg("prices-msg", "ok", "✓ (Demo) Đã lưu bảng giá " + cat.length + " gói! Toàn bộ nhãn Admin, dropdown & QR MoMo đã cập nhật.");
            return;
          }
          try {
            var api = window.KETAuth;
            var fs = api._fb.fsMod;
            await fs.setDoc(fs.doc(api._fb.db, "config", "payment"), {
              coursePrices: nextPrices,
              amount: nextPrices.listening_vip,
              pricesUpdatedAt: fs.serverTimestamp()
            }, { merge: true });
            if (api.invalidateCache) api.invalidateCache("payment");
            cp.applyPaymentConfig({ coursePrices: nextPrices, amount: nextPrices.listening_vip });
            syncDynamicPriceLabels();
            renderRevenue();
            renderPayments();
            updateQrPreview();
            refreshPricesSummary();
            showBoxMsg("prices-msg", "ok", "✓ Đã lưu bảng giá mới lên Firestore! Toàn bộ Hub, 12 trang học phần & mã QR MoMo đã tự đồng bộ.");
          } catch (err) {
            handleFirestoreErr("prices-msg", "Lỗi lưu bảng giá", err);
          }
        });
      }

      $("ref-type-select").addEventListener("change", function () {
        $("ref-pct-input").disabled = this.value !== "discount";
      });
      $("ref-sc-all").addEventListener("change", function () {
        if (this.checked) {
          document.querySelectorAll("[data-ref-scope]").forEach(function (cb) { cb.checked = false; });
        }
      });
      document.querySelectorAll("[data-ref-scope]").forEach(function (cb) {
        cb.addEventListener("change", function () {
          if (this.checked) $("ref-sc-all").checked = false;
          var anyChecked = Array.from(document.querySelectorAll("[data-ref-scope]")).some(function (x) { return x.checked; });
          if (!anyChecked) $("ref-sc-all").checked = true;
        });
      });
      $("btn-copy-ctv-link").addEventListener("click", function () {
        var link = getSiteBaseUrl() + "ctv.html";
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).catch(function () {});
        var b = this;
        b.textContent = "✓ Đã copy link";
        setTimeout(function () { b.textContent = "🔗 Copy link ctv.html"; }, 1800);
      });

      $("btn-add-ctv").addEventListener("click", async function () {
        var email = $("ctv-email-input").value.trim().toLowerCase();
        if (!email || email.indexOf("@") < 1 || email.indexOf(".") < 0) {
          showBoxMsg("ctv-staff-msg", "warn", "Vui lòng nhập Gmail cộng tác viên hợp lệ.");
          return;
        }
        var name = $("ctv-name-input").value.trim().slice(0, 80) || email.split("@")[0];
        var promoCode = window.KETReferral ? window.KETReferral.normalizeCode($("ctv-code-input").value) : $("ctv-code-input").value.trim().toUpperCase();
        var comm = normalizeCommPct($("ctv-comm-input").value);
        var existing = state.ctvStaff.find(function (x) { return x.email === email; }) || {};
        var entry = Object.assign({}, existing, { email: email, name: name, promoCode: promoCode, commissionPct: comm, active: true });
        if (state.demo) {
          state.ctvStaff = state.ctvStaff.filter(function (x) { return x.email !== email; }).concat([entry]);
          $("ctv-email-input").value = ""; $("ctv-name-input").value = ""; $("ctv-code-input").value = "";
          renderCtvStaff();
          renderCtvCommission();
          renderNotifyPanel();
          renderTable();
          showBoxMsg("ctv-staff-msg", "ok", "✓ (Demo) Đã cấp quyền CTV cho " + email + " & tự động mở VIP Full toàn bộ môn (kể cả môn mới)!");
          return;
        }
        try {
          var api = window.KETAuth;
          var fs = api._fb.fsMod;
          await fs.setDoc(fs.doc(api._fb.db, "ctv_staff", email), Object.assign({}, entry, { createdAt: fs.serverTimestamp() }), { merge: true });
          state.ctvStaff = state.ctvStaff.filter(function (x) { return x.email !== email; }).concat([entry]);
          $("ctv-email-input").value = ""; $("ctv-name-input").value = ""; $("ctv-code-input").value = "";
          renderCtvStaff();
          renderCtvCommission();
          renderNotifyPanel();
          syncNotifyIfLive();
          renderTable();
          showBoxMsg("ctv-staff-msg", "ok", "✓ Đã cấp quyền CTV cho " + email + " & tự động mở VIP Full toàn bộ môn (kể cả môn mới)! Gửi link ctv.html cho họ đăng nhập.");
        } catch (err) {
          handleFirestoreErr("ctv-staff-msg", "Lỗi thêm CTV", err);
        }
      });

      if ($("comm-period-select")) {
        $("comm-period-select").addEventListener("change", function () {
          state.commPeriod = this.value || "unpaid";
          renderCtvCommission();
        });
      }
      if ($("btn-export-comm-csv")) {
        $("btn-export-comm-csv").addEventListener("click", exportCommissionCsv);
      }
      if ($("btn-close-settle")) $("btn-close-settle").addEventListener("click", closeSettleModal);
      if ($("btn-close-settle-x")) $("btn-close-settle-x").addEventListener("click", closeSettleModal);
      if ($("btn-confirm-settle")) $("btn-confirm-settle").addEventListener("click", confirmSettleCommission);
      if ($("comm-settle-modal")) {
        $("comm-settle-modal").addEventListener("click", function (e) {
          if (e.target === this) closeSettleModal();
        });
      }
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && $("comm-settle-modal") && !$("comm-settle-modal").classList.contains("hidden")) {
          closeSettleModal();
        }
      });

      function syncNotifyDraftFromInputs() {
        state.notifyCfg = Object.assign({}, state.notifyCfg, {
          adminEmail: $("nf-admin-email").value.trim().toLowerCase() || "nguyenducthinh1128@gmail.com",
          extraEmails: $("nf-extra-emails").value.trim(),
          includeCtvs: Boolean($("nf-include-ctv").checked),
          adminKey: $("nf-admin-key").value.trim() || state.notifyCfg.adminKey || loadDraftAdminKey()
        });
        if ($("nf-admin-key").value.trim().length >= 8) saveDraftAdminKey($("nf-admin-key").value.trim());
        renderNotifyPanel();
      }
      ["nf-admin-email", "nf-extra-emails", "nf-admin-key"].forEach(function (id) {
        if ($(id)) $(id).addEventListener("input", syncNotifyDraftFromInputs);
      });
      if ($("nf-include-ctv")) $("nf-include-ctv").addEventListener("change", syncNotifyDraftFromInputs);

      if ($("btn-nf-toggle-key")) {
        $("btn-nf-toggle-key").addEventListener("click", function () {
          var inp = $("nf-admin-key");
          if (!inp) return;
          var show = inp.type === "password";
          inp.type = show ? "text" : "password";
          this.textContent = show ? "🙈 Ẩn" : "👁 Hiện";
        });
      }

      $("btn-nf-check").addEventListener("click", async function () {
        var api = window.KETOrderNotify;
        var webhookUrl = $("nf-webhook-url").value.trim();
        var adminKey = saveDraftAdminKey($("nf-admin-key").value.trim() || state.notifyCfg.adminKey || loadDraftAdminKey());
        if (state.demo) {
          showBoxMsg("nf-msg", "ok", "✓ (Demo) Kết nối Apps Script OK (v5.3-student-mailer · còn 100 email/ngày).");
          return;
        }
        if (!api || !api.isValidWebhookUrl(webhookUrl)) {
          showBoxMsg("nf-msg", "warn", "URL Apps Script không hợp lệ. Phải có dạng https://script.google.com/macros/s/.../exec");
          return;
        }
        showBoxMsg("nf-msg", "info", "⏳ Đang kiểm tra kết nối /exec...");
        var res = await api.checkWebhookHealth(webhookUrl, adminKey);
        if (res.ok) {
          var quotaTxt = (typeof res.quotaLeft === "number" && res.quotaLeft >= 0) ? " · còn " + res.quotaLeft + " email/ngày" : "";
          var verTxt = res.version ? (" · " + res.version) : "";
          showBoxMsg("nf-msg", "ok", "✓ Kết nối Apps Script OK (" + (res.service || "Mailer OK") + quotaTxt + verTxt + ").");
        } else {
          showBoxMsg("nf-msg", "err", "✕ " + (res.error || res.message || "Không kết nối được /exec."));
        }
      });

      $("btn-nf-save").addEventListener("click", async function () {
        var api = window.KETOrderNotify;
        var adminEmail = $("nf-admin-email").value.trim().toLowerCase() || "nguyenducthinh1128@gmail.com";
        var extraEmails = $("nf-extra-emails").value.trim();
        var webhookUrl = $("nf-webhook-url").value.trim();
        var adminKey = saveDraftAdminKey($("nf-admin-key").value.trim() || state.notifyCfg.adminKey || loadDraftAdminKey());
        var enabled = Boolean($("nf-enabled").checked);
        var includeCtvs = Boolean($("nf-include-ctv").checked);
        var notifyStudentOnApprove = $("nf-notify-student-approve") ? Boolean($("nf-notify-student-approve").checked) : true;

        if ((enabled || webhookUrl) && (!api || !api.isValidWebhookUrl(webhookUrl))) {
          showBoxMsg("nf-msg", "warn", "URL Apps Script không hợp lệ. Phải có dạng https://script.google.com/macros/s/.../exec");
          return;
        }

        state.notifyCfg = Object.assign({}, state.notifyCfg, {
          enabled: enabled,
          webhookUrl: webhookUrl,
          adminEmail: adminEmail,
          extraEmails: extraEmails,
          includeCtvs: includeCtvs,
          notifyStudentOnApprove: notifyStudentOnApprove,
          adminKey: adminKey
        });
        if ($("nf-admin-key")) $("nf-admin-key").value = adminKey;
        if (api) api.setConfigFromPayment({ notifyEnabled: enabled, notifyWebhookUrl: webhookUrl });
        renderNotifyPanel();

        if (state.demo) {
          showBoxMsg("nf-msg", "ok", "✓ (Demo) Đã lưu cấu hình thông báo Gmail" + (enabled ? " (Đang bật)." : " (Đang tắt)."));
          return;
        }
        try {
          var authApi = window.KETAuth;
          var fs = authApi._fb.fsMod;
          var db = authApi._fb.db;
          await Promise.all([
            fs.setDoc(fs.doc(db, "config", "payment"), {
              notifyEnabled: enabled,
              notifyWebhookUrl: webhookUrl
            }, { merge: true }),
            fs.setDoc(fs.doc(db, "entitlements", "_notify_admin"), {
              adminKey: adminKey,
              adminEmail: adminEmail,
              extraEmails: extraEmails,
              includeCtvs: includeCtvs,
              notifyStudentOnApprove: notifyStudentOnApprove,
              lastSyncAt: fs.serverTimestamp()
            }, { merge: true })
          ]);
          if (authApi.invalidateCache) authApi.invalidateCache("payment");
          var syncRes = { ok: true, skipped: true };
          if (enabled && api && api.isValidWebhookUrl(webhookUrl)) {
            syncRes = await api.syncRecipients(webhookUrl, adminKey, getNotifyRecipients());
          }
          if (syncRes.ok) {
            showBoxMsg("nf-msg", "ok", "✓ Đã lưu cấu hình Gmail và đồng bộ " + getNotifyRecipients().ctvEmails.length + " CTV!");
          } else {
            var syncErr = String(syncRes.error || syncRes.message || "");
            if (syncErr.indexOf("ADMIN_KEY") >= 0) {
              showBoxMsg("nf-msg", "warn", "Đã lưu Firestore nhưng Sai ADMIN_KEY khi đồng bộ Apps Script. Hãy mở Code.gs copy chuỗi var ADMIN_KEY = '...' dán vào ô Mã khóa bí mật ở trên rồi bấm Lưu lại (hoặc copy Code.gs mới & triển khai Phiên bản mới).");
            } else {
              showBoxMsg("nf-msg", "warn", "Đã lưu Firestore nhưng đồng bộ sang Apps Script chưa thành công: " + (syncErr || "kiểm tra quyền Web App."));
            }
          }
        } catch (err) {
          handleFirestoreErr("nf-msg", "Lỗi lưu cấu hình Gmail", err);
        }
      });

      $("btn-nf-test").addEventListener("click", async function () {
        var api = window.KETOrderNotify;
        var webhookUrl = $("nf-webhook-url").value.trim();
        var adminKey = saveDraftAdminKey($("nf-admin-key").value.trim() || state.notifyCfg.adminKey || loadDraftAdminKey());
        state.notifyCfg.adminKey = adminKey;
        if ($("nf-admin-key")) $("nf-admin-key").value = adminKey;
        var includeCtvsInTest = Boolean($("nf-test-ctv").checked);
        var rec = {
          adminEmail: $("nf-admin-email").value.trim().toLowerCase() || "nguyenducthinh1128@gmail.com",
          ctvEmails: Boolean($("nf-include-ctv").checked) ? getNotifyRecipients().ctvEmails : [],
          extraEmails: api ? api.parseEmailList($("nf-extra-emails").value) : []
        };
        if (state.demo) {
          showBoxMsg("nf-msg", "ok", "✓ (Demo) Đã mô phỏng gửi email Test tới " + rec.adminEmail + (includeCtvsInTest && rec.ctvEmails.length ? " + " + rec.ctvEmails.length + " CTV" : "") + ".");
          return;
        }
        if (!api || !api.isValidWebhookUrl(webhookUrl)) {
          showBoxMsg("nf-msg", "warn", "Vui lòng nhập URL Apps Script hợp lệ trước khi gửi Test.");
          return;
        }
        showBoxMsg("nf-msg", "info", "⏳ Đang gửi email Test qua Apps Script...");
        var res = await api.sendTestEmail(webhookUrl, adminKey, {
          adminEmail: rec.adminEmail,
          ctvEmails: rec.ctvEmails,
          extraEmails: rec.extraEmails,
          includeCtvsInTest: includeCtvsInTest
        });
        if (res.ok) {
          showBoxMsg("nf-msg", "ok", "✓ Đã gửi email Test thành công tới " + ((res.sentTo || [rec.adminEmail]).join(", ")) + "! (Lưu ý: nếu Admin tự gửi cho chính Gmail của mình, kiểm tra cả mục Tất cả thư / Đã gửi / Thư rác).");
        } else {
          var errText = String(res.error || res.message || "");
          if (errText.indexOf("ADMIN_KEY") >= 0) {
            showBoxMsg("nf-msg", "err", "✕ Sai ADMIN_KEY: mở Code.gs trên Apps Script, copy chuỗi trong var ADMIN_KEY = '...' dán vào ô Mã khóa bí mật ở trên rồi bấm Lưu & Test lại (không cần triển khai lại).");
          } else {
            showBoxMsg("nf-msg", "err", "✕ Gửi email Test thất bại: " + (errText || "kiểm tra quyền Web App."));
          }
        }
      });

      $("btn-nf-copy-code").addEventListener("click", function () {
        var b = this;
        var code = $("nf-script-code") ? $("nf-script-code").textContent : "";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).catch(function () {});
        }
        b.textContent = "✓ Đã copy Code.gs";
        setTimeout(function () { b.textContent = "📋 Copy mã Apps Script (Code.gs)"; }, 2000);
      });

      $("btn-add-ref-code").addEventListener("click", function () {
        var raw = $("ref-code-input").value;
        var code = window.KETReferral ? window.KETReferral.normalizeCode(raw) : String(raw || "").trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "");
        if (!code || code.length < 3) {
          showBoxMsg("ref-msg", "warn", "Mã giới thiệu phải dài tối thiểu 3 ký tự (chữ in hoa, số, - hoặc _).");
          return;
        }
        var type = $("ref-type-select").value;
        var pct = type === "free" ? 100 : (type === "discount" ? Math.min(95, Math.max(5, Math.round(Number($("ref-pct-input").value) || 50))) : 0);
        var scopes = $("ref-sc-all").checked
          ? ["all"]
          : Array.from(document.querySelectorAll("[data-ref-scope]:checked")).map(function (cb) { return cb.getAttribute("data-ref-scope"); });
        if (!scopes.length) scopes = ["all"];
        var entry = {
          code: code,
          type: type,
          discountPct: pct,
          scopes: scopes,
          active: true,
          note: $("ref-note-input").value.trim().slice(0, 120)
        };
        var next = state.referralCodes.filter(function (c) { return c.code !== code; }).concat([entry]);
        $("ref-code-input").value = "";
        $("ref-note-input").value = "";
        saveReferralCodes(next, "Đã lưu mã giới thiệu " + code + "!");
      });

      $("btn-save-qr").addEventListener("click", async function () {
        var kp = window.KETProof;
        var bankId = ($("cfg-bank-id") && $("cfg-bank-id").value ? $("cfg-bank-id").value : "MOMO").trim().toUpperCase();
        var isBank = bankId !== "MOMO";
        var bankName = getBankLabelById(bankId);
        var rawAcc = $("cfg-momo-phone").value.trim();
        var accClean = (kp && typeof kp.cleanAccountNo === "function")
          ? kp.cleanAccountNo(rawAcc, bankId)
          : (isBank ? rawAcc.replace(/[^0-9A-Za-z]/g, "").slice(0, 30) : getCleanMomoDigits(rawAcc));
        var holderUpper = (kp && typeof kp.toAsciiUpper === "function")
          ? kp.toAsciiUpper($("cfg-momo-name").value)
          : $("cfg-momo-name").value.trim().toUpperCase();
        var accValid = (kp && typeof kp.isValidAccountNo === "function")
          ? kp.isValidAccountNo(accClean, bankId)
          : (isBank ? /^[0-9A-Za-z]{4,30}$/.test(accClean) : (accClean.length >= 9 && accClean.length <= 12));

        if (isBank && !accValid) {
          showBoxMsg("qr-msg", "warn", "Vui lòng nhập số tài khoản ngân hàng hợp lệ (4–30 ký tự chữ/số, không dấu cách).");
          return;
        }
        if (!isBank && !accValid) {
          showBoxMsg("qr-msg", "warn", "Vui lòng nhập SĐT Ví MoMo hợp lệ (9–12 chữ số).");
          return;
        }
        if (isBank && !holderUpper) {
          showBoxMsg("qr-msg", "warn", "Vui lòng nhập Tên chủ tài khoản (không dấu).");
          return;
        }

        var prevMomoPhone = getCleanMomoDigits((state.payCfg && state.payCfg.momoPhone) || qrFormDraft.momoPhone || "");
        if (prevMomoPhone.length < 9 || prevMomoPhone.length > 12) prevMomoPhone = "0876526310";
        var prevMomoName = String((state.payCfg && state.payCfg.momoName) || qrFormDraft.momoName || "NGUYEN DUC THINH").trim().toUpperCase();

        var listeningAmt = Math.max(1000, Math.min(500000, Math.round(Number($("cfg-amount").value) || 20000)));
        var mergedPrices = Object.assign({}, state.coursePrices, { listening_vip: listeningAmt });
        var cfgObj = {
          payMethod: isBank ? "bank" : "momo",
          bankId: isBank ? bankId : "MOMO",
          bankName: isBank ? bankName : "Ví điện tử MoMo",
          accountNo: isBank ? accClean : String((state.payCfg && state.payCfg.accountNo) || ""),
          accountName: isBank ? holderUpper : String((state.payCfg && state.payCfg.accountName) || holderUpper),
          momoPhone: isBank ? prevMomoPhone : accClean,
          momoName: isBank ? prevMomoName : holderUpper,
          momoEnabled: true,
          amount: listeningAmt,
          coursePrices: mergedPrices,
          notePrefix: ($("cfg-prefix").value.trim() || "KETVIP").toUpperCase(),
          contactZalo: $("cfg-zalo").value.trim()
        };
        state.coursePrices = mergedPrices;
        state.payCfg = Object.assign({}, state.payCfg, cfgObj);
        qrFormDraft.lastMode = isBank ? "bank" : "momo";
        qrFormDraft.momoPhone = cfgObj.momoPhone;
        qrFormDraft.momoName = cfgObj.momoName;
        qrFormDraft.bankAccountNo = cfgObj.accountNo;
        qrFormDraft.bankAccountName = cfgObj.accountName;
        $("cfg-momo-phone").value = accClean;
        $("cfg-momo-name").value = holderUpper;
        if (window.LMSCoursePrices) {
          window.LMSCoursePrices.applyPaymentConfig(cfgObj, { persist: !state.demo });
        }
        syncDynamicPriceLabels();
        updatePriceRowUi("listening_vip", listeningAmt);
        refreshPricesSummary();
        updateQrPreview();
        var labelDesc = isBank ? (bankName + " (" + bankId + ")") : "Ví MoMo";
        if (state.demo) {
          showBoxMsg("qr-msg", "ok", "✓ (Demo) Đã lưu tài khoản nhận tiền · " + labelDesc + " · " + accClean + " · " + formatVnd(cfgObj.amount));
          return;
        }
        try {
          var api = window.KETAuth;
          await api._fb.fsMod.setDoc(api._fb.fsMod.doc(api._fb.db, "config", "payment"), cfgObj, { merge: true });
          if (api.invalidateCache) api.invalidateCache("payment");
          showBoxMsg("qr-msg", "ok", "✓ Đã lưu tài khoản nhận tiền " + labelDesc + " (" + accClean + ") lên Firestore! Học viên trên toàn bộ web sẽ thấy mã QR mới ngay.");
        } catch (err) {
          handleFirestoreErr("qr-msg", "Lỗi lưu tài khoản nhận tiền", err);
        }
      });

      $("btn-fill-sample-json").addEventListener("click", function () {
        $("ct-json").value = JSON.stringify({
          id: "a2-custom-1",
          level: "A2",
          index: 6,
          free: false,
          title: "Weekend Museum Tour",
          topic: "Culture & Travel",
          durationMin: 8,
          parts: [
            {
              num: 1,
              type: "mcq",
              title: "Short Conversation",
              instructions: "Choose the correct answer.",
              audioUrl: "",
              script: [
                { qId: "a2-custom-1-q1", speaker: "Ben", voice: "male_uk", text: "Shall we meet at the museum at nine? Actually, it opens at ten on Sundays." }
              ],
              questions: [
                {
                  id: "a2-custom-1-q1",
                  num: 1,
                  type: "mcq",
                  skill: "distractor",
                  prompt: "What time does the museum open on Sunday?",
                  options: ["9:00", "10:00", "11:00"],
                  answer: 1,
                  evidence: "opens at ten on Sundays",
                  whyWrong: { "0": "9 giờ là giờ Ben đề xuất ban đầu trước khi sửa lại.", "2": "Không có thông tin 11 giờ trong đoạn thoại." },
                  fixTip: "Nghe tiếp sau từ 'Actually' để bắt thông tin đúng cuối cùng.",
                  vocabTags: ["open", "Sunday", "actually"]
                }
              ]
            }
          ]
        }, null, 2);
      });

      $("btn-save-custom-test").addEventListener("click", async function () {
        var raw = $("ct-json").value.trim();
        if (!raw) { showBoxMsg("ct-msg", "warn", "Chưa có dữ liệu JSON."); return; }
        var obj;
        try { obj = JSON.parse(raw); } catch (e) { showBoxMsg("ct-msg", "err", "JSON không hợp lệ: " + e.message); return; }
        if (!obj.id || !/^[a-zA-Z0-9_-]{3,64}$/.test(String(obj.id)) || !/^(A1|A2|B1|B2|C1|C2)$/.test(String(obj.level || "")) || !obj.title || !Array.isArray(obj.parts) || !obj.parts.length) {
          showBoxMsg("ct-msg", "err", "Thiếu trường bắt buộc hoặc id không hợp lệ (chỉ chữ, số, -, _; 3–64 ký tự).");
          return;
        }
        var badAudio = obj.audioUrl && !/^(https:\/\/|\.\/audio\/|audio\/)/i.test(String(obj.audioUrl).trim());
        if (!badAudio) {
          badAudio = obj.parts.some(function (p) {
            return p && p.audioUrl && !/^(https:\/\/|\.\/audio\/|audio\/)/i.test(String(p.audioUrl).trim());
          });
        }
        if (badAudio) {
          showBoxMsg("ct-msg", "err", "audioUrl không hợp lệ (phải bắt đầu bằng https:// hoặc ./audio/).");
          return;
        }
        if (state.demo) {
          state.customTests = state.customTests.filter(function (x) { return x.id !== obj.id; }).concat([obj]);
          renderCustomTests();
          showBoxMsg("ct-msg", "ok", "✓ (Demo) Đã thêm đề " + obj.id + " vào cấp " + obj.level);
          return;
        }
        try {
          var api = window.KETAuth;
          await api._fb.fsMod.setDoc(api._fb.fsMod.doc(api._fb.db, "custom_tests", obj.id), obj);
          state.customTests = state.customTests.filter(function (x) { return x.id !== obj.id; }).concat([obj]);
          renderCustomTests();
          showBoxMsg("ct-msg", "ok", "✓ Đã lưu đề riêng " + obj.id + " lên Firestore! Trang listening-tests/ sẽ hiện ngay.");
        } catch (err) {
          handleFirestoreErr("ct-msg", "Lỗi lưu đề", err);
        }
      });

      var BC_HIST_KEY = "lmsndt_bc_history_v1";
      var VIP_ENT_KEYS = ["vipAll", "active", "quizKtdl", "quizDldl", "speakingTa12", "speakingTa34", "quizCsvh", "toeic300", "ieltsListening", "quizQth", "quizKtcb", "quizCtdl", "quizTriet", "quizTlgt", "quizTlhdc", "quizPldc", "privCtcn2P168"];

      function loadBcHistory() {
        try {
          var raw = JSON.parse(localStorage.getItem(BC_HIST_KEY) || "[]");
          return Array.isArray(raw) ? raw.slice(0, 6) : [];
        } catch (_e) { return []; }
      }

      function saveBcHistory(entry) {
        try {
          var arr = [entry].concat(loadBcHistory()).slice(0, 6);
          localStorage.setItem(BC_HIST_KEY, JSON.stringify(arr));
        } catch (_e) {}
      }

      function isLearnerVip(u) {
        var ent = (u && state.entitlements && state.entitlements[u.uid]) || {};
        return VIP_ENT_KEYS.some(function (k) { return ent[k] === true; });
      }

      function resolveLearnerRealEmail(u) {
        if (!u) return "";
        var re = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
        var linked = String(u.linkedEmail || "").trim().toLowerCase();
        if (linked && re.test(linked) && !/@nick\.lmsndt\.local$/i.test(linked)) return linked;
        var em = String(u.email || "").trim().toLowerCase();
        if (em && re.test(em) && !/@nick\.lmsndt\.local$/i.test(em)) return em;
        return "";
      }

      function getBroadcastRecipients() {
        var aud = $("bc-audience") ? $("bc-audience").value : "all";
        var api = window.KETOrderNotify;
        var seen = Object.create(null);
        var out = [];
        function addEmail(raw) {
          var s = String(raw || "").trim().toLowerCase();
          if (/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(s) && !/@nick\.lmsndt\.local$/i.test(s) && !seen[s]) {
            seen[s] = true;
            out.push(s);
          }
        }
        if (aud === "custom") {
          var customRaw = $("bc-custom-emails") ? $("bc-custom-emails").value : "";
          var parsed = api ? api.parseEmailList(customRaw) : [];
          parsed.forEach(addEmail);
          return out;
        }
        var adminEm = String((state.notifyCfg && state.notifyCfg.adminEmail) || "nguyenducthinh1128@gmail.com").toLowerCase();
        (state.learners || []).forEach(function (u) {
          var em = resolveLearnerRealEmail(u);
          if (!em || em === adminEm) return;
          var vip = isLearnerVip(u);
          if (aud === "vip" && !vip) return;
          if (aud === "free" && vip) return;
          addEmail(em);
        });
        return out;
      }

      function renderBroadcastPanel() {
        var sec = $("student-broadcast-section");
        if (!sec) return;
        var aud = $("bc-audience") ? $("bc-audience").value : "all";
        if ($("bc-custom-wrap")) $("bc-custom-wrap").classList.toggle("hidden", aud !== "custom");
        var rec = getBroadcastRecipients();
        if ($("bc-audience-badge")) {
          $("bc-audience-badge").textContent = rec.length + " học viên";
        }
        var histEl = $("bc-history");
        if (histEl) {
          var hist = loadBcHistory();
          histEl.innerHTML = hist.length
            ? ('<small style="color:#94A3B8;font-weight:700;display:block;margin-bottom:4px;">Gần đây:</small>' +
              hist.map(function (h) {
                return '<div style="font-size:0.74rem;color:#CBD5E1;padding:3px 0;border-bottom:1px dashed rgba(148,163,184,0.2);">' +
                  '<strong>' + esc(h.at) + '</strong> · ' + esc(h.title) + ' (' + (Number(h.sentCount) || 0) + ' HV' + (h.remainingCount > 0 ? (', còn ' + h.remainingCount) : '') + ')' +
                '</div>';
              }).join(""))
            : "";
        }
      }

      var BC_PRESETS = {
        new_course: {
          subject: "🆕 Môn mới trên LMS CỦA NDT: [Tên môn học] (đủ trắc nghiệm & tự luận)",
          body: "Chào bạn,\n\nLMS CỦA NDT vừa cập nhật môn mới [Tên môn học] bám sát đề cương thi:\n- Bộ câu hỏi trắc nghiệm có giải thích chi tiết\n- Câu hỏi tự luận kèm mẹo nhớ nhanh\n- Đồng bộ tiến độ tự động bằng Google\n\nBấm nút bên dưới để vào học ngay nhé!",
          ctaLabel: "🚀 Vào học môn mới ngay",
          badge: "MÔN MỚI"
        },
        update_docs: {
          subject: "📚 Đã cập nhật đề cương & bộ đề ôn mới trên LMS CỦA NDT",
          body: "Chào bạn,\n\nLMS CỦA NDT vừa bổ sung thêm tài liệu, câu hỏi luyện tập và audio mới giúp bạn ôn thi chắc tay hơn.\nBạn đăng nhập đúng Gmail đã đăng ký để xem nội dung mới nhất nhé!",
          ctaLabel: "📖 Xem tài liệu mới ngay",
          badge: "CẬP NHẬT TÀI LIỆU"
        },
        event_bxh: {
          subject: "🏆 Đua Top BXH tháng trên LMS CỦA NDT — Tặng khóa Free vĩnh viễn!",
          body: "Chào bạn,\n\nTop 1 học viên chăm học nhất tháng trên BXH sẽ được Admin tặng miễn phí 1 gói tài liệu tự chọn (vĩnh viễn)!\nVào học đều mỗi ngày để giữ chuỗi streak và leo Top nhé.",
          ctaLabel: "🏆 Xem BXH & Vào học",
          badge: "SỰ KIỆN BXH"
        }
      };

      if ($("bc-audience")) $("bc-audience").addEventListener("change", renderBroadcastPanel);
      if ($("bc-custom-emails")) $("bc-custom-emails").addEventListener("input", renderBroadcastPanel);
      document.querySelectorAll("[data-bc-preset]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var p = BC_PRESETS[btn.getAttribute("data-bc-preset")];
          if (!p) return;
          if ($("bc-subject")) $("bc-subject").value = p.subject;
          if ($("bc-body")) $("bc-body").value = p.body;
          if ($("bc-cta-label")) $("bc-cta-label").value = p.ctaLabel;
          showBoxMsg("bc-msg", "info", "Đã điền mẫu '" + btn.textContent.trim() + "'. Sửa tên môn và chọn link đích rồi gửi thử về Gmail Admin trước.");
        });
      });

      if ($("btn-bc-quota")) {
        $("btn-bc-quota").addEventListener("click", async function () {
          if (state.demo) {
            if ($("bc-quota-badge")) $("bc-quota-badge").textContent = "Quota: 95/ngày (Demo)";
            showBoxMsg("bc-msg", "ok", "✓ (Demo) Hôm nay còn 95 lượt Gmail (chừa 10 lượt cho đơn hàng).");
            return;
          }
          var api = window.KETOrderNotify;
          var nfQ = state.notifyCfg || {};
          if (!api || !api.isValidWebhookUrl(nfQ.webhookUrl)) {
            showBoxMsg("bc-msg", "warn", "Chưa cấu hình URL Apps Script trong tab Hệ thống.");
            return;
          }
          var qRes = await api.checkWebhookHealth(nfQ.webhookUrl, nfQ.adminKey);
          if (qRes && qRes.ok && typeof qRes.quotaLeft === "number") {
            if ($("bc-quota-badge")) $("bc-quota-badge").textContent = "Còn " + qRes.quotaLeft + " lượt/ngày";
            showBoxMsg("bc-msg", "ok", "✓ Hôm nay còn " + qRes.quotaLeft + " lượt Gmail (gửi tối đa " + Math.max(0, Math.min(80, qRes.quotaLeft - 10)) + " HV/đợt, chừa 10 lượt cho duyệt đơn).");
          } else {
            showBoxMsg("bc-msg", "err", "✕ " + ((qRes && qRes.error) || "Không kiểm tra được quota."));
          }
        });
      }

      async function sendBroadcastAction(testOnly) {
        var title = $("bc-subject") ? $("bc-subject").value.trim() : "";
        var body = $("bc-body") ? $("bc-body").value.trim() : "";
        var ctaUrl = $("bc-course-link") ? $("bc-course-link").value : "https://lmsndt.ap.vn/";
        var ctaLabel = $("bc-cta-label") ? $("bc-cta-label").value.trim() : "🚀 Vào học ngay";
        var offset = Math.max(0, parseInt(($("bc-offset") && $("bc-offset").value) || "0", 10) || 0);
        if (title.length < 3 || body.length < 6) {
          showBoxMsg("bc-msg", "warn", "Vui lòng nhập đầy đủ tiêu đề (≥ 3 ký tự) và nội dung thông báo.");
          return;
        }
        var fullList = getBroadcastRecipients();
        var sliced = fullList.slice(offset);
        if (!testOnly && !sliced.length) {
          showBoxMsg("bc-msg", "warn", "Không có học viên nào trong danh sách (hoặc offset vượt tổng số " + fullList.length + " HV).");
          return;
        }
        if (state.demo) {
          if (testOnly) {
            showBoxMsg("bc-msg", "ok", "✓ (Demo) Đã gửi thử email '" + title + "' về Gmail Admin.");
          } else {
            saveBcHistory({ at: new Date().toLocaleString("vi-VN"), title: title, sentCount: sliced.length, remainingCount: 0 });
            renderBroadcastPanel();
            showBoxMsg("bc-msg", "ok", "✓ (Demo) Đã gửi thử thông báo tới " + sliced.length + " học viên (dạng BCC ẩn danh).");
          }
          return;
        }
        var api = window.KETOrderNotify;
        var nfB = state.notifyCfg || {};
        if (!api || !nfB.enabled || !api.isValidWebhookUrl(nfB.webhookUrl)) {
          showBoxMsg("bc-msg", "warn", "Chưa bật thông báo Gmail hoặc thiếu URL Apps Script trong tab Hệ thống.");
          return;
        }
        if (!testOnly) {
          if (!confirm("Xác nhận gửi Gmail '" + title + "' tới nhóm tối đa " + sliced.length + " học viên (từ vị trí " + offset + ", gửi ẩn danh BCC 35 người/lô)?")) return;
        }
        var btnEl = $(testOnly ? "btn-bc-test" : "btn-bc-send");
        if (btnEl) btnEl.disabled = true;
        showBoxMsg("bc-msg", "info", testOnly ? "⏳ Đang gửi bản xem thử về Gmail Admin..." : "⏳ Đang gửi thông báo BCC tới học viên...");
        try {
          var res = await api.broadcastStudents(nfB.webhookUrl, nfB.adminKey, {
            title: title,
            body: body,
            badgeLabel: "MÔN MỚI & CẬP NHẬT",
            ctaUrl: ctaUrl,
            ctaLabel: ctaLabel,
            recipients: testOnly ? [] : sliced,
            testOnly: testOnly
          });
          if (!res || !res.ok) {
            showBoxMsg("bc-msg", "err", "✕ " + ((res && res.error) || "Gửi thông báo thất bại (kiểm tra Apps Script v5.3)."));
            return;
          }
          if (typeof res.quotaLeft === "number" && $("bc-quota-badge")) {
            $("bc-quota-badge").textContent = "Còn " + res.quotaLeft + " lượt/ngày";
          }
          if (testOnly) {
            showBoxMsg("bc-msg", "ok", "✓ Đã gửi bản xem thử về " + (res.to || "Gmail Admin") + "! Kiểm tra hộp thư rồi bấm gửi thật.");
          } else {
            var nextOff = offset + (Number(res.sentCount) || 0);
            saveBcHistory({ at: new Date().toLocaleString("vi-VN"), title: title, sentCount: res.sentCount || 0, remainingCount: res.remainingCount || 0 });
            if (res.remainingCount > 0 && $("bc-offset")) $("bc-offset").value = String(nextOff);
            renderBroadcastPanel();
            showBoxMsg("bc-msg", "ok", "✓ Đã gửi thành công tới " + res.sentCount + " học viên (" + (res.batches || 1) + " lô BCC)." + (res.remainingCount > 0 ? (" Còn " + res.remainingCount + " HV chưa gửi do chạm giới hạn ngày — đã tự đặt vị trí gửi tiếp = " + nextOff + ".") : ""));
          }
        } finally {
          if (btnEl) btnEl.disabled = false;
        }
      }

      if ($("btn-bc-test")) $("btn-bc-test").addEventListener("click", function () { sendBroadcastAction(true); });
      if ($("btn-bc-send")) $("btn-bc-send").addEventListener("click", function () { sendBroadcastAction(false); });

      $("btn-admin-google").addEventListener("click", function () {
        $("ag-err").classList.add("hidden");
        window.KETAuth.signIn().catch(function (err) {
          var fmt = window.KETAuth && typeof window.KETAuth.formatAuthError === "function"
            ? window.KETAuth.formatAuthError(err)
            : ("Không đăng nhập được: " + (err && err.message ? err.message : "lỗi kết nối"));
          $("ag-err").textContent = fmt;
          $("ag-err").classList.remove("hidden");
        });
      });

      function handleAdminAuth(detail) {
        var api = window.KETAuth;
        if (!api || !api.configured) return;
        $("setup-section").classList.add("hidden");
        if ($("ag-ctv-jump")) $("ag-ctv-jump").classList.add("hidden");
        var user = detail && detail.user;
        var dlApi = window.LMSAdminDeviceLock;
        state.deviceLockVerified = false;
        if ($("device-lock-gate")) $("device-lock-gate").classList.add("hidden");
        if (!user) {
          $("hdr-sub").textContent = "Chưa đăng nhập Google quản trị";
          $("dashboard-section").classList.add("hidden");
          $("btn-show-rules").classList.add("hidden");
          $("btn-refresh").classList.add("hidden");
          stopAutoRefresh();
          $("btn-export-csv").classList.add("hidden");
          $("btn-signout").classList.add("hidden");
          $("auth-gate-section").classList.remove("hidden");
          if (dlApi && dlApi.hasPendingPairToken()) {
            $("ag-title").textContent = "📲 Đăng nhập để ghép nối iPhone / Thiết bị";
            $("ag-desc").textContent = "Bạn vừa mở mã QR ghép nối 1 lần. Hãy đăng nhập Google Admin để hoàn tất cấp quyền cho thiết bị này.";
          } else {
            $("ag-title").textContent = "Đăng nhập Google Quản trị";
            $("ag-desc").textContent = "Vui lòng đăng nhập bằng Gmail quản trị đã khai báo trong shared/firebase-config.js.";
          }
          $("btn-admin-google").classList.remove("hidden");
          return;
        }
        $("btn-signout").classList.remove("hidden");
        if (!detail.isAdmin) {
          if (detail.isCtv) {
            $("hdr-sub").textContent = "Tài khoản CTV: " + (user.email || "") + " — đang chuyển sang Cổng CTV";
            $("dashboard-section").classList.add("hidden");
            $("btn-show-rules").classList.add("hidden");
            $("btn-refresh").classList.add("hidden");
            stopAutoRefresh();
            $("auth-gate-section").classList.remove("hidden");
            $("ag-title").textContent = "🤝 Bạn là Cộng tác viên (CTV)";
            $("ag-desc").textContent = "Tài khoản " + (user.email || "") + " dùng Cổng Cộng tác viên (ctv.html) để duyệt đơn & quản lý mã.";
            $("btn-admin-google").classList.add("hidden");
            if ($("ag-ctv-jump")) $("ag-ctv-jump").classList.remove("hidden");
            return;
          }
          $("hdr-sub").textContent = "Không có quyền quản trị: " + (user.email || "");
          $("dashboard-section").classList.add("hidden");
          $("btn-show-rules").classList.add("hidden");
          $("btn-refresh").classList.add("hidden");
          stopAutoRefresh();
          $("auth-gate-section").classList.remove("hidden");
          $("ag-title").textContent = "⛔ Chỉ dành cho Admin";
          $("ag-desc").textContent = "Tài khoản " + (user.email || "") + " không nằm trong adminEmails.";
          $("btn-admin-google").classList.add("hidden");
          return;
        }
        $("auth-gate-section").classList.add("hidden");
        $("dashboard-section").classList.add("hidden");
        $("btn-show-rules").classList.add("hidden");
        $("btn-refresh").classList.add("hidden");
        stopAutoRefresh();
        if (!dlApi || typeof dlApi.guardPage !== "function") {
          $("hdr-sub").textContent = "Lỗi tải lá chắn khóa thiết bị";
          $("auth-gate-section").classList.remove("hidden");
          $("ag-err").textContent = "Thiếu file shared/admin-device-lock.js. Vui lòng tải lại trang.";
          $("ag-err").classList.remove("hidden");
          return;
        }
        $("hdr-sub").textContent = "Đang xác minh thiết bị Admin...";
        dlApi.guardPage({
          pageKey: "admin",
          user: user,
          gateEl: $("device-lock-gate"),
          onStatus: function (st) {
            if (st === "pairing") $("hdr-sub").textContent = "Chờ xác nhận ghép nối thiết bị";
            else if (st === "biometric") $("hdr-sub").textContent = "Chờ xác thực sinh trắc học";
          },
          onBlocked: function (doc) {
            state.deviceLockVerified = false;
            state.deviceLock = doc || state.deviceLock;
            $("dashboard-section").classList.add("hidden");
            $("btn-show-rules").classList.add("hidden");
            $("btn-refresh").classList.add("hidden");
            $("btn-export-csv").classList.add("hidden");
            stopAutoRefresh();
            $("hdr-sub").textContent = "⛔ Thiết bị không được phép vào Admin";
          },
          onAllowed: function (doc, ver) {
            state.deviceLockVerified = true;
            state.deviceLock = doc;
            state.deviceLockVerifyRes = ver;
            if ($("device-lock-gate")) $("device-lock-gate").classList.add("hidden");
            $("btn-show-rules").classList.remove("hidden");
            $("btn-refresh").classList.remove("hidden");
            startAutoRefresh();
            loadLiveFirestore({ silent: false });
          }
        });
      }

      document.addEventListener("ket-auth-user", function (e) {
        handleAdminAuth(e.detail);
      });

      document.addEventListener("ket-auth-error", function (e) {
        var err = e.detail;
        $("hdr-sub").textContent = "Lỗi kết nối máy chủ đăng nhập";
        $("auth-gate-section").classList.remove("hidden");
        $("ag-err").textContent = "Không tải được Firebase SDK: " + (err && err.message ? err.message : "offline") + ". Hãy tải lại trang bằng Chrome/Safari.";
        $("ag-err").classList.remove("hidden");
      });

      function bootAdminAuth() {
        var api = window.KETAuth;
        if (!api || !api.configured) {
          $("hdr-sub").textContent = "Chế độ cài đặt — Chưa dán cấu hình Firebase";
          $("setup-section").classList.remove("hidden");
          var params = new URLSearchParams(location.search || "");
          if (params.get("demo") === "1") {
            Object.assign(state, buildDemoData(), { demo: true, b2bTenants: getDemoB2bTenants() });
            renderDashboard();
            startAutoRefresh();
          }
          return;
        }
        $("hdr-sub").textContent = "Đang xác thực tài khoản Google...";
        if (typeof api.getAuthState === "function") {
          var st = api.getAuthState();
          if (st && st.settled && st.detail) {
            handleAdminAuth(st.detail);
          }
        }
      }

      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bootAdminAuth);
      } else {
        bootAdminAuth();
      }
    })();
  