/*
 * LMS Của NDT — Standalone CTV Payroll & Settlement Page (Super Admin only)
 * Reuses exact Firestore collections & 25% commission logic from shared/admin-page.js:
 *   - ctv_staff
 *   - payment_requests
 *   - ctv_settlements
 *   - promo_codes (personal CTV referral codes)
 * Zero extra Firestore Rules changes required.
 */
(function () {
  "use strict";

  var CTV_COMMISSION_PCT = 25;
  var AUTO_REFRESH_MS = 10 * 60 * 1000;
  var AUTO_REFRESH_KEY = "lms_ndt_payroll_auto_rf_v1";

  var BANK_NAMES = {
    MB: "MBBank", VCB: "Vietcombank", TCB: "Techcombank", ACB: "ACB",
    BIDV: "BIDV", ICB: "VietinBank", VPB: "VPBank", TPB: "TPBank",
    STB: "Sacombank", VBA: "Agribank", MSB: "MSB", OCB: "OCB", SHB: "SHB",
    VIB: "VIB", HDB: "HDBank", LPB: "LPBank", CAKE: "CAKE by VPBank",
    TIMO: "Timo by BVBank", SCB: "SCB"
  };

  var PRODUCT_META = {
    listening_vip: { short: "Listening VIP", cls: "vip" },
    quiz_ktdl: { short: "Kinh tế DL", cls: "ktdl" },
    quiz_dldl: { short: "Địa lý DL", cls: "dldl" },
    quiz_tourism_combo: { short: "Combo 2 môn DL", cls: "combo" },
    speaking_ta12: { short: "Speaking TA 1–2", cls: "sp12" },
    speaking_ta34: { short: "Speaking TA 3–4", cls: "sp34" },
    speaking_ta_combo: { short: "Combo Speaking 1–4", cls: "combo" },
    quiz_csvh: { short: "Cơ sở VH VN", cls: "csvh" },
    toeic_300: { short: "TOEIC 0–300+", cls: "toeic" },
    ielts_listening: { short: "IELTS Listening", cls: "ielts" },
    quiz_qth: { short: "Quản trị học", cls: "qth" },
    quiz_ktcb: { short: "Kiểm toán CB", cls: "ktcb" },
    quiz_ctdl: { short: "CTDL&GT", cls: "ctdl" },
    quiz_triet: { short: "Triết học MLN", cls: "triet" },
    quiz_tlgt: { short: "Tâm lý & GT DL", cls: "tlgt" },
    quiz_tlhdc: { short: "Tâm lý học ĐC", cls: "tlhdc" },
    quiz_pldc: { short: "Pháp luật ĐC", cls: "pldc" },
    vip_all_lifetime: { short: "VIP Toàn Web VV", cls: "vip" },
    combo_all_vip: { short: "Combo VIP Full", cls: "combo" },
    group_class_pack: { short: "Gói Nhóm 3–5 bạn", cls: "combo" }
  };

  var $ = function (id) { return document.getElementById(id); };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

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

  function formatVnd(n) {
    return Math.round(Number(n) || 0).toLocaleString("vi-VN") + "đ";
  }

  function formatShortVnd(n) {
    var v = Number(n) || 0;
    if (v >= 1000000) return (v / 1000000).toFixed(1).replace(/\.0$/, "") + "tr";
    if (v >= 1000) return Math.round(v / 1000) + "k";
    return v + "đ";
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

  function dayKeyToday() {
    try {
      return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    } catch (_e) { return new Date().toISOString().slice(0, 10); }
  }

  function tsToMs(v) {
    if (!v) return 0;
    if (typeof v === "number") return v;
    if (typeof v.toMillis === "function") return v.toMillis();
    if (v.seconds) return v.seconds * 1000;
    var parsed = Date.parse(String(v));
    return isNaN(parsed) ? 0 : parsed;
  }

  function monthKeyFromMs(ms) {
    var d = new Date((ms || Date.now()) + 7 * 3600000);
    return d.getUTCFullYear() + "-" + String(d.getUTCMonth() + 1).padStart(2, "0");
  }

  function shiftMonth(ym, delta) {
    var p = String(ym || monthKeyFromMs(Date.now())).split("-");
    var y = parseInt(p[0], 10);
    var m = parseInt(p[1], 10) - 1 + delta;
    var dt = new Date(Date.UTC(y, m, 1));
    return dt.getUTCFullYear() + "-" + String(dt.getUTCMonth() + 1).padStart(2, "0");
  }

  function formatMonthLabel(ym) {
    var p = String(ym || "").split("-");
    if (p.length !== 2) return ym;
    return "T" + parseInt(p[1], 10) + "/" + p[0];
  }

  function orderMonth(order) {
    return monthKeyFromMs(Number(order.reviewedMs || order.createdMs) || Date.now());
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

  function isCtvApprovedOrder(order) {
    if (!order || order.status !== "approved") return false;
    if (String(order.reviewedByRole || "").toLowerCase() === "admin") return false;
    var by = String(order.reviewedBy || "").trim().toLowerCase();
    return by.indexOf("@") > 0 && !isAdminEmail(by);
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

  function getProductMeta(product) {
    return PRODUCT_META[product] || PRODUCT_META.listening_vip;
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

  function csvCell(v) {
    var s = String(v == null ? "" : v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function downloadCsv(filename, lines) {
    var blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function copyText(btn, text, origLabel) {
    var done = function () {
      btn.textContent = "✓ Đã copy";
      setTimeout(function () { btn.textContent = origLabel; }, 1500);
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

  function showMsg(kind, text) {
    var el = $("pay-msg");
    if (!el) return;
    el.className = "banner " + kind;
    el.textContent = text;
    el.classList.remove("hidden");
  }

  function handleErr(label, err) {
    var msg = err && err.message ? err.message : String(err);
    if (/permission|insufficient/i.test(msg)) {
      showMsg("err", "Thiếu quyền truy cập Firestore. Hãy đăng nhập đúng tài khoản Super Admin hoặc kiểm tra Rules trong admin.html.");
      return;
    }
    showMsg("err", label + ": " + msg);
  }

  var state = {
    demo: false,
    deviceLockVerified: false,
    ctvStaff: [],
    ctvPromoCodes: [],
    paymentRequests: [],
    ctvSettlements: [],
    period: "unpaid",
    quickFilter: "all",
    search: "",
    histSearch: "",
    expandedEmail: null,
    activeSettleCtx: null
  };

  function buildDemoPayrollData() {
    var now = Date.now();
    var vn = new Date(now + 7 * 3600000);
    var prevMonthMs = Date.UTC(vn.getUTCFullYear(), vn.getUTCMonth() - 1, 14, 7, 30, 0);
    var mkProof = function (tx, amt, name, bank, t) {
      return window.KETProof && typeof window.KETProof.makeDemoReceiptDataUrl === "function"
        ? window.KETProof.makeDemoReceiptDataUrl({ txCode: tx, amount: amt, displayName: name, bank: bank, time: t })
        : "";
    };
    return {
      ctvStaff: [
        {
          email: "lananh.ctv@gmail.com",
          name: "Trần Lan Anh",
          active: true,
          refCode: "LANANH",
          payoutBankId: "MB",
          payoutBankName: "MBBank",
          payoutAccNo: "0912345678",
          payoutAccName: "TRAN LAN ANH"
        },
        {
          email: "minhduc.ctv@gmail.com",
          name: "Nguyễn Minh Đức",
          active: true,
          refCode: "MINHDUC",
          payoutBankId: "VCB",
          payoutBankName: "Vietcombank",
          payoutAccNo: "1029384756",
          payoutAccName: "NGUYEN MINH DUC"
        },
        {
          email: "thuha.ctv@gmail.com",
          name: "Phạm Thu Hà",
          active: true,
          refCode: "THUHA",
          payoutBankId: "",
          payoutBankName: "",
          payoutAccNo: "",
          payoutAccName: ""
        }
      ],
      ctvPromoCodes: [
        { code: "LANANH", ownerEmail: "lananh.ctv@gmail.com", type: "track", active: true },
        { code: "MINHDUC", ownerEmail: "minhduc.ctv@gmail.com", type: "track", active: true },
        { code: "THUHA", ownerEmail: "thuha.ctv@gmail.com", type: "track", active: true }
      ],
      paymentRequests: [
        {
          id: "ord-1", uid: "u1", displayName: "Lê Hoàng Nam", email: "nam.hv@gmail.com",
          product: "toeic_300", txCode: "TOEIC NAM01 LANANH", referralCode: "LANANH",
          amount: 60000, status: "approved", reviewedBy: "lananh.ctv@gmail.com", reviewedByRole: "ctv",
          commissionSettled: false, createdMs: now - 3 * 3600000, reviewedMs: now - 2 * 3600000,
          proofImage: mkProof("TOEIC NAM01 LANANH", 60000, "Lê Hoàng Nam", "MBBank", "Hôm nay · 10:15")
        },
        {
          id: "ord-2", uid: "u2", displayName: "Vũ Mai Chi", email: "chi.hv@gmail.com",
          product: "quiz_csvh", txCode: "CSVH CHI02 LANANH", referralCode: "LANANH",
          amount: 35000, status: "approved", reviewedBy: "lananh.ctv@gmail.com", reviewedByRole: "ctv",
          commissionSettled: false, createdMs: now - 26 * 3600000, reviewedMs: now - 25 * 3600000,
          proofImage: mkProof("CSVH CHI02 LANANH", 35000, "Vũ Mai Chi", "Techcombank", "Hôm qua · 14:20")
        },
        {
          id: "ord-3", uid: "u3", displayName: "Đỗ Quốc Huy", email: "huy.hv@gmail.com",
          product: "listening_vip", txCode: "KETVIP HUY03 LANANH", referralCode: "LANANH",
          amount: 20000, status: "approved", reviewedBy: "lananh.ctv@gmail.com", reviewedByRole: "ctv",
          commissionSettled: false, createdMs: prevMonthMs, reviewedMs: prevMonthMs + 600000,
          proofImage: ""
        },
        {
          id: "ord-4", uid: "u4", displayName: "Ngô Bảo Trâm", email: "tram.hv@gmail.com",
          product: "toeic_300", txCode: "TOEIC TRAM04 MINHDUC", referralCode: "MINHDUC",
          amount: 60000, status: "approved", reviewedBy: "minhduc.ctv@gmail.com", reviewedByRole: "ctv",
          commissionSettled: false, createdMs: now - 10 * 3600000, reviewedMs: now - 9 * 3600000,
          proofImage: mkProof("TOEIC TRAM04 MINHDUC", 60000, "Ngô Bảo Trâm", "VCB", "Hôm nay · 08:30")
        },
        {
          id: "ord-5", uid: "u5", displayName: "Bùi Anh Tuấn", email: "tuan.hv@gmail.com",
          product: "quiz_tourism_combo", txCode: "COMBODL TUAN05 THUHA", referralCode: "THUHA",
          amount: 15000, status: "approved", reviewedBy: "thuha.ctv@gmail.com", reviewedByRole: "ctv",
          commissionSettled: false, createdMs: now - 5 * 3600000, reviewedMs: now - 4 * 3600000,
          proofImage: ""
        },
        {
          id: "ord-6", uid: "u6", displayName: "Hoàng Thảo Vy", email: "vy.hv@gmail.com",
          product: "listening_vip", txCode: "KETVIP VY06 MINHDUC", referralCode: "MINHDUC",
          amount: 20000, status: "approved", reviewedBy: "minhduc.ctv@gmail.com", reviewedByRole: "ctv",
          commissionSettled: true, commissionSettlementId: "stl-demo-1", commissionSettledMs: prevMonthMs + 86400000,
          commissionAmount: 5000, createdMs: prevMonthMs, reviewedMs: prevMonthMs + 120000,
          proofImage: ""
        },
        {
          id: "ord-admin-ignore", uid: "u7", displayName: "Đơn Admin Tự Duyệt", email: "adminorder@gmail.com",
          product: "toeic_300", txCode: "TOEIC ADMIN07", referralCode: "",
          amount: 60000, status: "approved", reviewedBy: "nguyenducthinh1128@gmail.com", reviewedByRole: "admin",
          commissionSettled: false, createdMs: now - 3600000, reviewedMs: now - 3500000
        }
      ],
      ctvSettlements: [
        {
          id: "stl-demo-1",
          ctvEmail: "minhduc.ctv@gmail.com",
          ctvName: "Nguyễn Minh Đức",
          orderIds: ["ord-6"],
          orderCount: 1,
          totalRevenue: 20000,
          commissionPct: 25,
          commissionAmount: 5000,
          bankId: "VCB",
          bankName: "Vietcombank",
          bankAccNo: "1029384756",
          bankAccName: "NGUYEN MINH DUC",
          note: "Đã CK đợt tháng trước",
          settledBy: "nguyenducthinh1128@gmail.com",
          settledMs: prevMonthMs + 86400000
        }
      ]
    };
  }

  function populatePeriodOptions() {
    var sel = $("pr-period-select");
    if (!sel) return;
    var currentVal = state.period || "unpaid";
    var curM = monthKeyFromMs(Date.now());
    var prevM = shiftMonth(curM, -1);
    var extraSet = Object.create(null);
    (state.paymentRequests || []).forEach(function (r) {
      if (!isCtvApprovedOrder(r)) return;
      var mk = orderMonth(r);
      if (mk !== curM && mk !== prevM) extraSet[mk] = true;
    });
    var extras = Object.keys(extraSet).sort().reverse();
    var opts = [
      { value: "unpaid", label: "Đơn chưa tất toán (Mặc định)" },
      { value: "cur_month", label: "Tháng này (" + formatMonthLabel(curM) + ")" },
      { value: "prev_month", label: "Tháng trước (" + formatMonthLabel(prevM) + ")" }
    ];
    extras.forEach(function (mk) {
      opts.push({ value: mk, label: "Tháng " + formatMonthLabel(mk) });
    });
    opts.push({ value: "all", label: "Tất cả thời gian" });
    sel.innerHTML = opts.map(function (o) {
      return '<option value="' + esc(o.value) + '">' + esc(o.label) + '</option>';
    }).join("");
    if (opts.some(function (o) { return o.value === currentVal; })) {
      sel.value = currentVal;
    } else {
      state.period = "unpaid";
      sel.value = "unpaid";
    }
  }

  function matchesPeriod(order) {
    var p = state.period || "unpaid";
    if (p === "unpaid") return !order.commissionSettled;
    if (p === "all") return true;
    var curM = monthKeyFromMs(Date.now());
    var target = p === "cur_month" ? curM : (p === "prev_month" ? shiftMonth(curM, -1) : p);
    return orderMonth(order) === target;
  }

  function getRefCodeForEmail(em) {
    var hit = (state.ctvPromoCodes || []).find(function (c) {
      return String(c.ownerEmail || "").trim().toLowerCase() === em && c.active !== false;
    });
    return hit ? String(hit.code || "").toUpperCase() : "";
  }

  function buildRows() {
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
      var refCode = String(staff.refCode || getRefCodeForEmail(em) || "").toUpperCase();
      var allApproved = (orderMap[em] || []).slice().sort(function (a, b) {
        return (Number(b.reviewedMs || b.createdMs) || 0) - (Number(a.reviewedMs || a.createdMs) || 0);
      });
      var unpaidOrders = allApproved.filter(function (o) { return !o.commissionSettled; });
      var settledOrders = allApproved.filter(function (o) { return Boolean(o.commissionSettled); });
      var periodOrders = allApproved.filter(matchesPeriod);
      var commissionPct = normalizeCommPct(staff.commissionPct);
      var unpaidRev = unpaidOrders.reduce(function (s, o) { return s + (Number(o.amount) || 0); }, 0);
      var unpaidComm = unpaidOrders.reduce(function (s, o) { return s + calcOrderCommission(o, commissionPct); }, 0);
      var settledComm = settledOrders.reduce(function (s, o) { return s + calcOrderCommission(o, commissionPct); }, 0);
      var periodRev = periodOrders.reduce(function (s, o) { return s + (Number(o.amount) || 0); }, 0);
      var periodComm = periodOrders.reduce(function (s, o) { return s + calcOrderCommission(o, commissionPct); }, 0);
      var hasBank = Boolean(staff.payoutBankId && staff.payoutAccNo);
      return {
        email: em,
        staff: staff,
        commissionPct: commissionPct,
        refCode: refCode,
        hasBank: hasBank,
        allApproved: allApproved,
        unpaidOrders: unpaidOrders,
        settledOrders: settledOrders,
        periodOrders: periodOrders,
        unpaidRev: unpaidRev,
        unpaidComm: unpaidComm,
        settledComm: settledComm,
        periodRev: periodRev,
        periodComm: periodComm
      };
    }).sort(function (a, b) {
      if (b.unpaidComm !== a.unpaidComm) return b.unpaidComm - a.unpaidComm;
      if (b.periodComm !== a.periodComm) return b.periodComm - a.periodComm;
      return a.email.localeCompare(b.email);
    });
  }

  function renderChart6m() {
    var wrap = $("pr-chart-6m");
    if (!wrap) return;
    var curM = monthKeyFromMs(Date.now());
    var months = [];
    for (var i = 5; i >= 0; i--) months.push(shiftMonth(curM, -i));
    var sums = Object.create(null);
    months.forEach(function (m) { sums[m] = 0; });
    (state.paymentRequests || []).forEach(function (r) {
      if (!isCtvApprovedOrder(r)) return;
      var mk = orderMonth(r);
      if (sums[mk] != null) sums[mk] += calcOrderCommission(r);
    });
    var maxVal = Math.max(1000, Math.max.apply(null, months.map(function (m) { return sums[m]; })));
    var selectedM = state.period === "cur_month" ? curM : (state.period === "prev_month" ? shiftMonth(curM, -1) : state.period);
    wrap.innerHTML = months.map(function (m) {
      var val = sums[m];
      var pct = Math.max(val > 0 ? 8 : 3, Math.round((val / maxVal) * 100));
      var cls = (m === selectedM || (state.period === "unpaid" && m === curM)) ? "rev-bar-fill selected" : "rev-bar-fill";
      return '<div class="rev-bar-col">' +
        '<div class="rev-bar-val">' + esc(val > 0 ? formatShortVnd(val) : "0") + '</div>' +
        '<div class="rev-bar-track"><div class="' + cls + '" style="height:' + pct + '%" title="' + esc(formatMonthLabel(m) + ": " + formatVnd(val)) + '"></div></div>' +
        '<div class="rev-bar-lbl">' + esc(formatMonthLabel(m)) + '</div>' +
      '</div>';
    }).join("");
  }

  function findOrderById(id) {
    return (state.paymentRequests || []).find(function (r) { return r.id === id; }) || null;
  }

  function renderDashboard() {
    $("payroll-dashboard").classList.remove("hidden");
    $("demo-banner").classList.toggle("hidden", !state.demo);
    $("btn-export-summary-csv").classList.remove("hidden");
    $("btn-export-orders-csv").classList.remove("hidden");
    populatePeriodOptions();

    var allRows = buildRows();
    var allCtvOrders = (state.paymentRequests || []).filter(isCtvApprovedOrder);
    var unpaidOrders = allCtvOrders.filter(function (o) { return !o.commissionSettled; });
    var totalUnpaid = unpaidOrders.reduce(function (s, o) { return s + calcOrderCommission(o); }, 0);
    var ctvsWithUnpaid = allRows.filter(function (r) { return r.unpaidComm > 0; }).length;
    var totalPaid = (state.ctvSettlements || []).reduce(function (s, x) { return s + (Number(x.commissionAmount) || 0); }, 0);
    if (!totalPaid) {
      totalPaid = allCtvOrders.filter(function (o) { return o.commissionSettled; })
        .reduce(function (s, o) { return s + calcOrderCommission(o); }, 0);
    }
    var periodOrders = allCtvOrders.filter(matchesPeriod);
    var periodRev = periodOrders.reduce(function (s, o) { return s + (Number(o.amount) || 0); }, 0);
    var periodComm = periodOrders.reduce(function (s, o) { return s + calcOrderCommission(o); }, 0);
    var qrReadyCount = allRows.filter(function (r) { return r.hasBank; }).length;
    var missingQrWithUnpaid = allRows.filter(function (r) { return !r.hasBank && r.unpaidComm > 0; }).length;

    $("pr-kpi-unpaid").textContent = formatVnd(totalUnpaid);
    $("pr-kpi-unpaid-sub").textContent = unpaidOrders.length + " đơn · " + ctvsWithUnpaid + " CTV chờ trả · theo % từng CTV";
    $("pr-kpi-paid").textContent = formatVnd(totalPaid);
    $("pr-kpi-paid-sub").textContent = (state.ctvSettlements || []).length + " đợt đã chuyển khoản";
    $("pr-kpi-period").textContent = formatVnd(periodComm);
    $("pr-kpi-period-sub").textContent = periodOrders.length + " đơn CTV duyệt · doanh thu " + formatVnd(periodRev);
    $("pr-kpi-qr-ready").textContent = qrReadyCount + "/" + allRows.length;
    $("pr-kpi-qr-sub").textContent = missingQrWithUnpaid > 0
      ? ("⚠ " + missingQrWithUnpaid + " CTV có lương chưa cài VietQR")
      : "Tất cả CTV có lương đều đã có VietQR";

    renderChart6m();

    // Filter rows
    var q = String(state.search || "").trim().toLowerCase();
    var filtered = allRows.filter(function (row) {
      if (state.quickFilter === "unpaid_only" && row.unpaidComm <= 0) return false;
      if (state.quickFilter === "missing_qr" && row.hasBank) return false;
      if (q) {
        var hay = [
          row.staff.name, row.email, row.refCode,
          row.staff.payoutBankName, row.staff.payoutAccNo, row.staff.payoutAccName
        ].join(" ").toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });

    $("pr-ledger-count").textContent = filtered.length + "/" + allRows.length + " CTV";
    var tbody = $("pr-ctv-tbody");
    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="6" class="empty-row">Không có CTV nào khớp bộ lọc hiện tại.</td></tr>';
    } else {
      var html = "";
      filtered.forEach(function (row) {
        var c = row.staff;
        var statusTag = c._unlisted
          ? ' <span class="badge admin-ro">Ngoài DS CTV</span>'
          : (c.active === false ? ' <span class="badge rejected">Đã khóa</span>' : "");
        var refTag = row.refCode ? ' <span class="badge ref-tag">' + esc(row.refCode) + '</span>' : "";
        var bankHtml = row.hasBank
          ? '<span class="badge approved">📱 Có VietQR</span><br><small style="color:var(--muted);">' +
            esc(c.payoutBankName || BANK_NAMES[c.payoutBankId] || c.payoutBankId) + " · " + esc(c.payoutAccNo) +
            (c.payoutAccName ? "<br>" + esc(c.payoutAccName) : "") + "</small>"
          : '<span class="badge rejected">Chưa có QR</span><br><small style="color:var(--muted);">Nhắc CTV cập nhật tại ctv.html</small>';

        html += '<tr data-pr-email="' + esc(row.email) + '">' +
          '<td><strong>' + esc(c.name || row.email) + '</strong>' + statusTag + refTag +
            ' <span class="badge vip">' + row.commissionPct + '%</span>' +
            '<br><small style="color:var(--muted);">' + esc(row.email) + '</small></td>' +
          '<td>' + bankHtml + '</td>' +
          '<td><strong>' + row.periodOrders.length + ' đơn</strong><br><small style="color:var(--muted);">Doanh thu: ' + esc(formatVnd(row.periodRev)) + ' · HH: ' + esc(formatVnd(row.periodComm)) + '</small></td>' +
          '<td><strong style="font-size:0.96rem;">' + esc(formatVnd(row.unpaidComm)) + '</strong><br><small style="color:var(--muted);">' + row.commissionPct + '% · ' + row.unpaidOrders.length + ' đơn · DT ' + esc(formatVnd(row.unpaidRev)) + '</small></td>' +
          '<td><strong>' + esc(formatVnd(row.settledComm)) + '</strong><br><small style="color:var(--muted);">' + row.settledOrders.length + ' đơn đã trả</small></td>' +
          '<td style="white-space:nowrap;">' +
            '<button type="button" class="btn xs" data-pr-detail="' + esc(row.email) + '">📋 Chi tiết (' + row.periodOrders.length + ')</button> ' +
            '<button type="button" class="btn xs amber" data-pr-settle="' + esc(row.email) + '"' + (row.unpaidOrders.length ? "" : " disabled") + '>📱 QR &amp; Tất toán</button>' +
          '</td>' +
        '</tr>';

        if (state.expandedEmail === row.email) {
          var dRows = row.periodOrders.length
            ? row.periodOrders.map(function (o) {
              var pm = getProductMeta(o.product);
              var st = o.commissionSettled
                ? '<span class="badge approved">✓ Đã tất toán</span>'
                : '<span class="badge pending">⏳ Chưa trả</span>';
              var proofHtml = (window.KETProof && typeof window.KETProof.renderThumbButton === "function")
                ? window.KETProof.renderThumbButton(o.proofImage, o.id)
                : '<span class="badge admin-ro">—</span>';
              return '<tr>' +
                '<td><small>' + esc(formatDateTimeVi(o.reviewedMs || o.createdMs)) + '</small></td>' +
                '<td>' + esc(o.displayName || o.email || "Học viên") + '</td>' +
                '<td><span class="badge ' + pm.cls + '">' + esc(pm.short) + '</span></td>' +
                '<td><code>' + esc(o.txCode || "—") + '</code></td>' +
                '<td>' + proofHtml + '</td>' +
                '<td>' + esc(formatVnd(o.amount)) + '</td>' +
                '<td><strong>' + esc(formatVnd(calcOrderCommission(o))) + '</strong></td>' +
                '<td>' + st + '</td>' +
              '</tr>';
            }).join("")
            : '<tr><td colspan="8" class="empty-row">Không có đơn nào trong kỳ đang chọn.</td></tr>';
          html += '<tr class="detail-row"><td colspan="6"><div class="tbl-scroll"><table class="compact comm-detail-tbl">' +
            '<thead><tr><th>Thời gian duyệt</th><th>Học viên</th><th>Gói</th><th>Mã CK</th><th>Bill CK</th><th>Tiền đơn</th><th>Hoa hồng</th><th>Trạng thái</th></tr></thead>' +
            '<tbody>' + dRows + '</tbody></table></div></td></tr>';
        }
      });
      tbody.innerHTML = html;

      tbody.querySelectorAll("[data-pr-detail]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var em = btn.getAttribute("data-pr-detail");
          state.expandedEmail = state.expandedEmail === em ? null : em;
          renderDashboard();
        });
      });
      tbody.querySelectorAll("[data-pr-settle]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          openSettleModal(btn.getAttribute("data-pr-settle"));
        });
      });
      if (window.KETProof && typeof window.KETProof.bindThumbButtons === "function") {
        window.KETProof.bindThumbButtons(tbody, function (id) {
          var ord = findOrderById(id);
          if (!ord || !ord.proofImage) return null;
          return {
            dataUrl: ord.proofImage,
            title: "Minh chứng CK học viên",
            txCode: ord.txCode,
            amount: ord.amount,
            displayName: ord.displayName || ord.email
          };
        });
      }
    }

    renderHistory();
  }

  function renderHistory() {
    var histBody = $("pr-history-tbody");
    if (!histBody) return;
    var q = String(state.histSearch || "").trim().toLowerCase();
    var hist = (state.ctvSettlements || []).filter(function (s) {
      if (!q) return true;
      var hay = [s.ctvName, s.ctvEmail, s.bankName, s.bankAccNo, s.note].join(" ").toLowerCase();
      return hay.indexOf(q) >= 0;
    });
    if (!hist.length) {
      histBody.innerHTML = '<tr><td colspan="8" class="empty-row">Chưa có đợt tất toán nào khớp bộ lọc.</td></tr>';
      return;
    }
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
        '<td><button type="button" class="btn xs" data-pr-print-stl="' + esc(s.id) + '">🖨 In phiếu</button></td>' +
      '</tr>';
    }).join("");
    histBody.querySelectorAll("[data-pr-print-stl]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-pr-print-stl");
        var stl = (state.ctvSettlements || []).find(function (x) { return x.id === id; });
        if (!stl) return;
        var ords = (stl.orderIds || []).map(findOrderById).filter(Boolean);
        printSlip({
          title: "BIÊN BẢN TẤT TOÁN HOA HỒNG CTV (ĐÃ CHUYỂN KHOẢN)",
          settlementId: stl.id,
          ctvName: stl.ctvName || stl.ctvEmail,
          ctvEmail: stl.ctvEmail,
          bankName: stl.bankName || stl.bankId || "—",
          accNo: stl.bankAccNo || "—",
          accName: stl.bankAccName || "—",
          settledMs: stl.settledMs || Date.now(),
          note: stl.note || "—",
          orders: ords,
          orderCount: stl.orderCount || ords.length,
          totalRevenue: stl.totalRevenue || 0,
          commissionPct: normalizeCommPct(stl.commissionPct),
          commissionAmount: stl.commissionAmount || 0
        });
      });
    });
  }

  function makeTxNote(ctx) {
    var vn = new Date(Date.now() + 7 * 3600000);
    var mmyy = String(vn.getUTCMonth() + 1).padStart(2, "0") + String(vn.getUTCFullYear()).slice(-2);
    var tag = toAsciiUpper(ctx.refCode || ctx.name || ctx.email.split("@")[0]).replace(/\s+/g, "").slice(0, 14) || "CTV";
    return "TT LUONG CTV " + tag + " " + mmyy;
  }

  function refreshSettleModalSummary() {
    var ctx = state.activeSettleCtx;
    if (!ctx) return;
    var selected = ctx.orders.filter(function (o) { return ctx.selectedIds[o.id]; });
    var totalRev = selected.reduce(function (s, o) { return s + (Number(o.amount) || 0); }, 0);
    var commAmt = selected.reduce(function (s, o) { return s + calcOrderCommission(o); }, 0);
    ctx.selectedOrders = selected;
    ctx.totalRevenue = totalRev;
    ctx.commissionAmount = commAmt;
    ctx.txNote = makeTxNote(ctx);

    $("pr-settle-summary").innerHTML =
      '<div><div style="font-weight:700;">Đã chọn <strong>' + selected.length + '/' + ctx.orders.length + '</strong> đơn chưa tất toán</div>' +
      '<small>Tổng doanh thu: <strong>' + esc(formatVnd(totalRev)) + '</strong> · Tỷ lệ hoa hồng: <strong>' + ctx.commissionPct + '%</strong></small></div>' +
      '<div style="text-align:right;"><div style="font-size:0.72rem;font-weight:700;opacity:0.8;">CẦN CHUYỂN KHOẢN</div>' +
      '<div class="settle-amount-val" id="pr-settle-amount-val">' + esc(formatVnd(commAmt)) + '</div></div>';

    var qrUrl = selected.length > 0 ? buildVietQrUrl(ctx.bankId, ctx.accNo, ctx.accName, commAmt, ctx.txNote) : "";
    var qrImg = $("pr-settle-qr-img");
    var qrEmpty = $("pr-settle-qr-empty");
    var qrLbl = $("pr-settle-qr-lbl");
    if (qrUrl) {
      qrImg.src = qrUrl;
      qrImg.classList.remove("hidden");
      qrEmpty.classList.add("hidden");
      qrLbl.textContent = ctx.bankName + " · " + ctx.accNo + " · " + formatVnd(commAmt);
    } else {
      qrImg.removeAttribute("src");
      qrImg.classList.add("hidden");
      qrEmpty.classList.remove("hidden");
      qrEmpty.textContent = selected.length === 0
        ? "Hãy chọn ít nhất 1 đơn để tạo mã VietQR."
        : "CTV chưa thiết lập tài khoản ngân hàng / VietQR trên trang ctv.html.";
      qrLbl.textContent = selected.length === 0 ? "Chưa chọn đơn" : "Chưa có VietQR";
    }

    $("pr-settle-bank-meta").innerHTML =
      '<div class="settle-meta-row"><span class="settle-meta-lbl">Ngân hàng</span><strong>' + esc(ctx.bankName || "Chưa thiết lập") + '</strong></div>' +
      '<div class="settle-meta-row"><span class="settle-meta-lbl">Số tài khoản</span><span><code>' + esc(ctx.accNo || "—") + '</code> ' + (ctx.accNo ? '<button type="button" class="btn xs" id="btn-copy-pr-acc">Copy</button>' : "") + '</span></div>' +
      '<div class="settle-meta-row"><span class="settle-meta-lbl">Chủ tài khoản</span><strong>' + esc(ctx.accName || "—") + '</strong></div>' +
      '<div class="settle-meta-row"><span class="settle-meta-lbl">Số tiền (' + ctx.commissionPct + '%)</span><span><strong>' + esc(formatVnd(commAmt)) + '</strong> ' + (commAmt > 0 ? '<button type="button" class="btn xs" id="btn-copy-pr-amt">Copy</button>' : "") + '</span></div>' +
      '<div class="settle-meta-row"><span class="settle-meta-lbl">Nội dung CK</span><span><code style="font-size:0.72rem;">' + esc(ctx.txNote) + '</code> <button type="button" class="btn xs" id="btn-copy-pr-note">Copy</button></span></div>';

    if ($("btn-copy-pr-acc")) $("btn-copy-pr-acc").addEventListener("click", function () { copyText(this, ctx.accNo, "Copy"); });
    if ($("btn-copy-pr-amt")) $("btn-copy-pr-amt").addEventListener("click", function () { copyText(this, String(commAmt), "Copy"); });
    if ($("btn-copy-pr-note")) $("btn-copy-pr-note").addEventListener("click", function () { copyText(this, ctx.txNote, "Copy"); });

    $("btn-confirm-settle").disabled = selected.length === 0;
    $("btn-print-slip").disabled = selected.length === 0;
  }

  function renderSettleOrdersCheckboxes() {
    var ctx = state.activeSettleCtx;
    if (!ctx) return;
    $("pr-settle-orders-body").innerHTML = ctx.orders.map(function (o) {
      var pm = getProductMeta(o.product);
      var checked = ctx.selectedIds[o.id] ? " checked" : "";
      return '<tr>' +
        '<td><input type="checkbox" class="stl-chk" data-stl-order-chk="' + esc(o.id) + '"' + checked + ' /></td>' +
        '<td><small>' + esc(formatDateTimeVi(o.reviewedMs || o.createdMs)) + '</small></td>' +
        '<td>' + esc(o.displayName || o.email || "HV") + '<br><small style="color:var(--muted);">' + esc(pm.short) + '</small></td>' +
        '<td><code>' + esc(o.txCode || "—") + '</code></td>' +
        '<td>' + esc(formatVnd(o.amount)) + '</td>' +
        '<td><strong>' + esc(formatVnd(calcOrderCommission(o))) + '</strong></td>' +
      '</tr>';
    }).join("");
    $("pr-settle-orders-body").querySelectorAll("[data-stl-order-chk]").forEach(function (chk) {
      chk.addEventListener("change", function () {
        var id = chk.getAttribute("data-stl-order-chk");
        ctx.selectedIds[id] = chk.checked;
        refreshSettleModalSummary();
      });
    });
  }

  function openSettleModal(email) {
    var row = buildRows().find(function (x) { return x.email === String(email || "").toLowerCase(); });
    if (!row || !row.unpaidOrders.length) return;
    var c = row.staff;
    var selectedIds = Object.create(null);
    row.unpaidOrders.forEach(function (o) { selectedIds[o.id] = true; });
    state.activeSettleCtx = {
      email: row.email,
      name: c.name || row.email,
      refCode: row.refCode,
      commissionPct: row.commissionPct,
      orders: row.unpaidOrders.slice(),
      selectedIds: selectedIds,
      selectedOrders: row.unpaidOrders.slice(),
      totalRevenue: row.unpaidRev,
      commissionAmount: row.unpaidComm,
      bankId: String(c.payoutBankId || "").trim().toUpperCase(),
      bankName: String(c.payoutBankName || BANK_NAMES[c.payoutBankId] || c.payoutBankId || "").trim(),
      accNo: String(c.payoutAccNo || "").trim().replace(/\s+/g, ""),
      accName: toAsciiUpper(c.payoutAccName || ""),
      txNote: ""
    };
    $("pr-settle-ctv").textContent = state.activeSettleCtx.name + " · " + state.activeSettleCtx.email + (row.refCode ? (" · Mã: " + row.refCode) : "");
    $("pr-settle-note").value = "";
    renderSettleOrdersCheckboxes();
    refreshSettleModalSummary();
    $("pr-settle-modal").classList.remove("hidden");
  }

  function closeSettleModal() {
    state.activeSettleCtx = null;
    $("pr-settle-modal").classList.add("hidden");
  }

  function printSlip(info) {
    var slip = $("payroll-print-slip");
    if (!slip) return;
    var rowsHtml = (info.orders || []).length
      ? info.orders.map(function (o, idx) {
        var pm = getProductMeta(o.product);
        return '<tr><td>' + (idx + 1) + '</td><td>' + esc(formatDateTimeVi(o.reviewedMs || o.createdMs)) + '</td>' +
          '<td>' + esc(o.displayName || o.email || "HV") + '</td><td>' + esc(pm.short) + '</td>' +
          '<td>' + esc(o.txCode || "—") + '</td><td>' + esc(formatVnd(o.amount)) + '</td>' +
          '<td><strong>' + esc(formatVnd(calcOrderCommission(o))) + '</strong></td></tr>';
      }).join("")
      : '<tr><td colspan="7" style="text-align:center;">(Tất toán ' + (Number(info.orderCount) || 0) + ' đơn — chi tiết lưu trên hệ thống)</td></tr>';

    var pct = info.commissionPct != null ? normalizeCommPct(info.commissionPct) : CTV_COMMISSION_PCT;
    slip.innerHTML =
      '<h1>' + esc(info.title || "PHIẾU TẤT TOÁN LƯƠNG CTV — LMS CỦA NDT") + '</h1>' +
      '<div class="ps-meta">Mã phiếu: <strong>' + esc(info.settlementId || "BAN-NHAP") + '</strong> · Ngày lập: <strong>' + esc(formatDateTimeVi(info.settledMs || Date.now())) + '</strong></div>' +
      '<div class="ps-box">' +
        '<div>Cộng tác viên: <strong>' + esc(info.ctvName) + '</strong> (' + esc(info.ctvEmail) + ')</div>' +
        '<div>Ngân hàng nhận: <strong>' + esc(info.bankName || "—") + '</strong> · STK: <strong>' + esc(info.accNo || "—") + '</strong> · Chủ TK: <strong>' + esc(info.accName || "—") + '</strong></div>' +
        '<div>Tổng doanh thu duyệt: <strong>' + esc(formatVnd(info.totalRevenue)) + '</strong> · Số đơn: <strong>' + esc(info.orderCount) + '</strong> · <strong>Thực lãnh (' + pct + '%): ' + esc(formatVnd(info.commissionAmount)) + '</strong></div>' +
        '<div>Ghi chú: ' + esc(info.note || "—") + '</div>' +
      '</div>' +
      '<table><thead><tr><th>#</th><th>Thời gian</th><th>Học viên</th><th>Gói</th><th>Mã CK</th><th>Tiền đơn</th><th>' + pct + '%</th></tr></thead>' +
      '<tbody>' + rowsHtml + '</tbody></table>' +
      '<div class="ps-sign"><div><strong>Người lập / Super Admin</strong><br><br><br>(Ký, ghi rõ họ tên)</div><div><strong>Cộng tác viên nhận lương</strong><br><br><br>(Xác nhận đã nhận đủ)</div></div>';
    if (typeof window.print === "function") window.print();
  }

  async function confirmSettlement() {
    var ctx = state.activeSettleCtx;
    if (!ctx || !ctx.selectedOrders || !ctx.selectedOrders.length) return;
    var btn = $("btn-confirm-settle");
    btn.disabled = true;
    var orders = ctx.selectedOrders.slice();
    var orderIds = orders.map(function (o) { return o.id; });
    var note = $("pr-settle-note").value.trim().slice(0, 160);
    var now = Date.now();
    var settlementId = "stl_" + now + "_" + Math.random().toString(36).slice(2, 6);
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
      settledBy: getCurrentAdminEmail(),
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
        renderDashboard();
        showMsg("ok", "✓ (Demo) Đã tất toán " + formatVnd(ctx.commissionAmount) + " cho " + ctx.name + " (" + orderIds.length + " đơn).");
        return;
      }

      var api = window.KETAuth;
      var fs = api._fb.fsMod;
      var db = api._fb.db;
      var chunks = [];
      for (var i = 0; i < orders.length; i += 400) chunks.push(orders.slice(i, i + 400));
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
      renderDashboard();
      showMsg("ok", "✓ Đã tất toán " + formatVnd(ctx.commissionAmount) + " cho " + ctx.name + " (" + orderIds.length + " đơn) và lưu lịch sử!");
    } catch (err) {
      btn.disabled = false;
      handleErr("Lỗi tất toán lương", err);
    }
  }

  function exportSummaryCsv() {
    var lines = [["CTV", "Email", "Ma gioi thieu", "Ngan hang", "STK", "Chu TK", "Don ky chon", "Doanh thu ky chon", "Don chua tat toan", "Doanh thu chua tra", "Luong 25% can tra", "Don da tat toan", "Da tat toan"].map(csvCell).join(",")];
    buildRows().forEach(function (r) {
      lines.push([
        r.staff.name || "", r.email, r.refCode || "",
        r.staff.payoutBankName || r.staff.payoutBankId || "",
        r.staff.payoutAccNo || "", r.staff.payoutAccName || "",
        r.periodOrders.length, r.periodRev,
        r.unpaidOrders.length, r.unpaidRev, r.unpaidComm,
        r.settledOrders.length, r.settledComm
      ].map(csvCell).join(","));
    });
    downloadCsv("tong-luong-ctv-" + dayKeyToday() + ".csv", lines);
  }

  function exportOrdersCsv() {
    var lines = [["CTV Email", "Thoi gian duyet", "Hoc vien", "Goi", "Ma CK", "Ma gioi thieu", "Tien don", "Hoa hong 25%", "Trang thai", "Ma dot tat toan"].map(csvCell).join(",")];
    (state.paymentRequests || []).filter(isCtvApprovedOrder).filter(matchesPeriod).forEach(function (o) {
      lines.push([
        o.reviewedBy || "", formatDateTimeVi(o.reviewedMs || o.createdMs),
        o.displayName || o.email || "", getProductMeta(o.product).short,
        o.txCode || "", o.referralCode || "",
        Number(o.amount) || 0, calcOrderCommission(o),
        o.commissionSettled ? "Da tat toan" : "Chua tra",
        o.commissionSettlementId || ""
      ].map(csvCell).join(","));
    });
    downloadCsv("chi-tiet-don-hoa-hong-" + dayKeyToday() + ".csv", lines);
  }

  // 2-minute auto-refresh
  var autoRefresh = {
    active: false,
    enabled: (function () { try { return localStorage.getItem(AUTO_REFRESH_KEY) === "1"; } catch (_e) { return false; } })(),
    nextAt: Date.now() + AUTO_REFRESH_MS,
    timerId: null,
    inFlight: false,
    refreshCount: 0
  };

  function isModalOpen() {
    var m = $("pr-settle-modal");
    return Boolean(m && !m.classList.contains("hidden"));
  }

  function updateAutoRefreshUi() {
    var btn = $("btn-auto-refresh");
    if (!btn) return;
    btn.classList.toggle("hidden", !autoRefresh.active);
    btn.setAttribute("aria-pressed", autoRefresh.enabled ? "true" : "false");
    btn.classList.toggle("green", autoRefresh.enabled);
    if (!autoRefresh.enabled) { btn.textContent = "⏸ Tự làm mới: Tắt"; return; }
    if (autoRefresh.inFlight) { btn.textContent = "↻ Đang làm mới..."; return; }
    var rem = Math.max(0, autoRefresh.nextAt - Date.now());
    var sec = Math.ceil(rem / 1000);
    btn.textContent = "⏱ Tự làm mới: " + String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0");
  }

  function resetAutoRefreshCountdown() {
    autoRefresh.nextAt = Date.now() + AUTO_REFRESH_MS;
    updateAutoRefreshUi();
  }

  async function runAutoRefresh(forceNow) {
    if (!autoRefresh.active || !autoRefresh.enabled || autoRefresh.inFlight) return false;
    if (!forceNow && document.hidden) return false;
    if (!forceNow && isModalOpen()) { updateAutoRefreshUi(); return false; }
    autoRefresh.inFlight = true;
    updateAutoRefreshUi();
    try {
      if (state.demo) {
        autoRefresh.refreshCount += 1;
        renderDashboard();
      } else {
        await loadLiveData({ silent: true });
      }
      return true;
    } finally {
      autoRefresh.inFlight = false;
      resetAutoRefreshCountdown();
    }
  }

  function startAutoRefresh() {
    autoRefresh.active = true;
    resetAutoRefreshCountdown();
    if (!autoRefresh.timerId) {
      autoRefresh.timerId = setInterval(function () {
        if (!autoRefresh.active || !autoRefresh.enabled || autoRefresh.inFlight) { updateAutoRefreshUi(); return; }
        if (Date.now() >= autoRefresh.nextAt) runAutoRefresh(false);
        else updateAutoRefreshUi();
      }, 1000);
    }
  }

  function stopAutoRefresh() {
    autoRefresh.active = false;
    if (autoRefresh.timerId) { clearInterval(autoRefresh.timerId); autoRefresh.timerId = null; }
    updateAutoRefreshUi();
  }

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && autoRefresh.active && autoRefresh.enabled && !autoRefresh.inFlight && Date.now() >= autoRefresh.nextAt) {
      runAutoRefresh(false);
    }
  });

  window.KETPayrollAutoRefresh = {
    intervalMs: AUTO_REFRESH_MS,
    isEnabled: function () { return autoRefresh.enabled; },
    isActive: function () { return autoRefresh.active; },
    getRemainingMs: function () { return Math.max(0, autoRefresh.nextAt - Date.now()); },
    getRefreshCount: function () { return autoRefresh.refreshCount; },
    triggerNow: function () { return runAutoRefresh(true); }
  };

  async function loadLiveData(opts) {
    if (!state.demo && !state.deviceLockVerified) return;
    var silent = Boolean(opts && opts.silent);
    var api = window.KETAuth;
    if (!api || !api._fb) return;
    var fs = api._fb.fsMod;
    var db = api._fb.db;
    if (!silent) $("hdr-sub").textContent = "Đang tải dữ liệu lương từ Cloud Firestore...";
    try {
      var promoP = (silent && typeof api.getPromoCodes === "function")
        ? api.getPromoCodes({ force: false }).then(function (rows) {
            return { docs: (rows || []).map(function (r) { return { id: r.id || r.code, data: function () { return r; } }; }) };
          }).catch(function () { return { docs: [] }; })
        : fs.getDocs(fs.collection(db, "promo_codes")).catch(function () { return { docs: [] }; });
      var res = await Promise.all([
        fs.getDocs(fs.collection(db, "ctv_staff")),
        fs.getDocs(fs.collection(db, "payment_requests")),
        fs.getDocs(fs.collection(db, "ctv_settlements")).catch(function () { return { docs: [] }; }),
        promoP
      ]);
      state.ctvStaff = res[0].docs.map(function (ds) {
        var d = ds.data() || {};
        d.email = String(d.email || ds.id).trim().toLowerCase();
        return d;
      });
      state.paymentRequests = res[1].docs.map(function (ds) {
        var d = ds.data() || {};
        d.id = ds.id;
        d.createdMs = tsToMs(d.createdAt);
        d.reviewedMs = tsToMs(d.reviewedAt);
        d.commissionSettledMs = tsToMs(d.commissionSettledAt);
        return d;
      }).sort(function (a, b) { return b.createdMs - a.createdMs; });
      state.ctvSettlements = res[2].docs.map(function (ds) {
        var d = ds.data() || {};
        d.id = ds.id;
        d.settledMs = tsToMs(d.settledAt);
        return d;
      }).sort(function (a, b) { return b.settledMs - a.settledMs; });
      state.ctvPromoCodes = res[3].docs.map(function (ds) {
        var d = ds.data() || {};
        d.code = String(d.code || ds.id).toUpperCase();
        return d;
      });
      autoRefresh.refreshCount += 1;
      $("hdr-sub").textContent = "Đã đồng bộ Firestore · Cập nhật " + formatDateTimeVi(Date.now());
      $("btn-refresh").classList.remove("hidden");
      $("btn-signout").classList.remove("hidden");
      renderDashboard();
    } catch (err) {
      $("hdr-sub").textContent = "Lỗi tải dữ liệu lương";
      handleErr("Không tải được dữ liệu bảng lương", err);
    }
  }

  function handleAuth(detail) {
    var api = window.KETAuth;
    if (!api || !api.configured) return;
    $("setup-section").classList.add("hidden");
    if ($("ag-ctv-jump")) $("ag-ctv-jump").classList.add("hidden");
    var user = detail && detail.user;
    var dlApi = window.LMSAdminDeviceLock;
    state.deviceLockVerified = false;
    if ($("device-lock-gate")) $("device-lock-gate").classList.add("hidden");
    if (!user) {
      $("hdr-sub").textContent = "Chưa đăng nhập Super Admin";
      $("payroll-dashboard").classList.add("hidden");
      $("btn-refresh").classList.add("hidden");
      $("btn-export-summary-csv").classList.add("hidden");
      $("btn-export-orders-csv").classList.add("hidden");
      $("btn-signout").classList.add("hidden");
      stopAutoRefresh();
      $("auth-gate-section").classList.remove("hidden");
      $("ag-title").textContent = "Đăng nhập Google Super Admin";
      $("ag-desc").textContent = "Trang Tổng lương & Tất toán CTV chỉ dành cho tài khoản quản trị chính.";
      $("btn-admin-google").classList.remove("hidden");
      return;
    }
    $("btn-signout").classList.remove("hidden");
    if (!detail.isAdmin) {
      $("payroll-dashboard").classList.add("hidden");
      $("btn-refresh").classList.add("hidden");
      $("btn-export-summary-csv").classList.add("hidden");
      $("btn-export-orders-csv").classList.add("hidden");
      stopAutoRefresh();
      $("auth-gate-section").classList.remove("hidden");
      $("btn-admin-google").classList.add("hidden");
      if (detail.isCtv) {
        $("hdr-sub").textContent = "Tài khoản CTV: " + (user.email || "");
        $("ag-title").textContent = "🤝 Bạn là Cộng tác viên (CTV)";
        $("ag-desc").textContent = "Trang Tổng lương chỉ dành cho Super Admin. Vui lòng dùng Cổng CTV (ctv.html).";
        if ($("ag-ctv-jump")) $("ag-ctv-jump").classList.remove("hidden");
      } else {
        $("hdr-sub").textContent = "Không có quyền truy cập: " + (user.email || "");
        $("ag-title").textContent = "⛔ Chỉ dành cho Super Admin";
        $("ag-desc").textContent = "Tài khoản " + (user.email || "") + " không nằm trong danh sách quản trị.";
      }
      return;
    }
    $("auth-gate-section").classList.add("hidden");
    $("payroll-dashboard").classList.add("hidden");
    $("btn-refresh").classList.add("hidden");
    $("btn-export-summary-csv").classList.add("hidden");
    $("btn-export-orders-csv").classList.add("hidden");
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
      pageKey: "payroll",
      user: user,
      gateEl: $("device-lock-gate"),
      onStatus: function (st) {
        if (st === "biometric") $("hdr-sub").textContent = "Chờ xác thực sinh trắc học";
      },
      onBlocked: function () {
        state.deviceLockVerified = false;
        $("payroll-dashboard").classList.add("hidden");
        $("btn-refresh").classList.add("hidden");
        $("btn-export-summary-csv").classList.add("hidden");
        $("btn-export-orders-csv").classList.add("hidden");
        stopAutoRefresh();
        $("hdr-sub").textContent = "⛔ Thiết bị không được phép vào Bảng lương";
      },
      onAllowed: function () {
        state.deviceLockVerified = true;
        if ($("device-lock-gate")) $("device-lock-gate").classList.add("hidden");
        startAutoRefresh();
        loadLiveData({ silent: false });
      }
    });
  }

  function bindEvents() {
    $("pr-period-select").addEventListener("change", function () {
      state.period = this.value;
      renderDashboard();
    });
    document.querySelectorAll("[data-pr-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.quickFilter = btn.getAttribute("data-pr-filter");
        document.querySelectorAll("[data-pr-filter]").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        renderDashboard();
      });
    });
    $("pr-search").addEventListener("input", function () {
      state.search = this.value;
      renderDashboard();
    });
    $("pr-hist-search").addEventListener("input", function () {
      state.histSearch = this.value;
      renderHistory();
    });
    $("btn-refresh").addEventListener("click", function () {
      if (state.demo) renderDashboard();
      else loadLiveData({ silent: false });
    });
    $("btn-auto-refresh").addEventListener("click", function () {
      autoRefresh.enabled = !autoRefresh.enabled;
      try { localStorage.setItem(AUTO_REFRESH_KEY, autoRefresh.enabled ? "1" : "0"); } catch (_e) {}
      if (autoRefresh.enabled) resetAutoRefreshCountdown();
      else updateAutoRefreshUi();
    });
    $("btn-export-summary-csv").addEventListener("click", exportSummaryCsv);
    $("btn-export-orders-csv").addEventListener("click", exportOrdersCsv);
    $("btn-signout").addEventListener("click", function () {
      if (window.LMSAdminDeviceLock) window.LMSAdminDeviceLock.clearSessionUnlock();
      if (window.KETAuth && window.KETAuth.signOut) window.KETAuth.signOut();
    });
    $("btn-admin-google").addEventListener("click", function () {
      $("ag-err").classList.add("hidden");
      window.KETAuth.signIn().catch(function (err) {
        var msg = window.KETAuth.formatAuthError ? window.KETAuth.formatAuthError(err) : (err && err.message ? err.message : String(err));
        $("ag-err").textContent = msg;
        $("ag-err").classList.remove("hidden");
      });
    });
    $("btn-toggle-demo").addEventListener("click", function () {
      Object.assign(state, buildDemoPayrollData(), { demo: true });
      $("setup-section").classList.add("hidden");
      $("hdr-sub").textContent = "Chế độ dữ liệu mẫu (không chạm Firestore thật)";
      renderDashboard();
      startAutoRefresh();
    });
    $("btn-close-demo").addEventListener("click", function () {
      state.demo = false;
      $("payroll-dashboard").classList.add("hidden");
      if (!window.KETAuth || !window.KETAuth.configured) $("setup-section").classList.remove("hidden");
      stopAutoRefresh();
    });

    // Modal controls
    $("btn-close-settle").addEventListener("click", closeSettleModal);
    $("btn-close-settle-x").addEventListener("click", closeSettleModal);
    $("pr-settle-modal").addEventListener("click", function (e) {
      if (e.target === $("pr-settle-modal")) closeSettleModal();
    });
    $("btn-stl-select-all").addEventListener("click", function () {
      var ctx = state.activeSettleCtx;
      if (!ctx) return;
      ctx.orders.forEach(function (o) { ctx.selectedIds[o.id] = true; });
      renderSettleOrdersCheckboxes();
      refreshSettleModalSummary();
    });
    $("btn-stl-select-cur-month").addEventListener("click", function () {
      var ctx = state.activeSettleCtx;
      if (!ctx) return;
      var curM = monthKeyFromMs(Date.now());
      ctx.orders.forEach(function (o) { ctx.selectedIds[o.id] = orderMonth(o) === curM; });
      renderSettleOrdersCheckboxes();
      refreshSettleModalSummary();
    });
    $("btn-stl-clear-all").addEventListener("click", function () {
      var ctx = state.activeSettleCtx;
      if (!ctx) return;
      ctx.orders.forEach(function (o) { ctx.selectedIds[o.id] = false; });
      renderSettleOrdersCheckboxes();
      refreshSettleModalSummary();
    });
    $("btn-print-slip").addEventListener("click", function () {
      var ctx = state.activeSettleCtx;
      if (!ctx || !ctx.selectedOrders.length) return;
      printSlip({
        title: "PHIẾU TÍNH LƯƠNG & TẤT TOÁN CTV — LMS CỦA NDT",
        settlementId: "CHUA-CHOT",
        ctvName: ctx.name,
        ctvEmail: ctx.email,
        bankName: ctx.bankName || "—",
        accNo: ctx.accNo || "—",
        accName: ctx.accName || "—",
        settledMs: Date.now(),
        note: $("pr-settle-note").value.trim() || ctx.txNote,
        orders: ctx.selectedOrders,
        orderCount: ctx.selectedOrders.length,
        totalRevenue: ctx.totalRevenue,
        commissionAmount: ctx.commissionAmount
      });
    });
    $("btn-confirm-settle").addEventListener("click", confirmSettlement);
    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isModalOpen()) closeSettleModal();
    });
  }

  function boot() {
    bindEvents();
    var api = window.KETAuth;
    if (!api || !api.configured) {
      $("hdr-sub").textContent = "Chế độ cài đặt — Chưa kết nối Firebase";
      $("setup-section").classList.remove("hidden");
      var params = new URLSearchParams(location.search || "");
      if (params.get("demo") === "1") {
        Object.assign(state, buildDemoPayrollData(), { demo: true });
        $("setup-section").classList.add("hidden");
        $("hdr-sub").textContent = "Chế độ dữ liệu mẫu (không chạm Firestore thật)";
        renderDashboard();
        startAutoRefresh();
      }
      return;
    }
    $("hdr-sub").textContent = "Đang xác thực tài khoản Super Admin...";
    if (typeof api.getAuthState === "function") {
      var st = api.getAuthState();
      if (st && st.settled && st.detail) handleAuth(st.detail);
    }
  }

  document.addEventListener("ket-auth-user", function (e) { handleAuth(e.detail); });
  document.addEventListener("ket-auth-error", function (e) {
    var err = e.detail;
    $("hdr-sub").textContent = "Lỗi tải SDK đăng nhập";
    $("auth-gate-section").classList.remove("hidden");
    $("ag-err").textContent = "Không tải được Firebase SDK: " + (err && err.message ? err.message : "offline");
    $("ag-err").classList.remove("hidden");
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
