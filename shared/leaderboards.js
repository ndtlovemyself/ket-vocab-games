/*
 * LMS Của NDT — 3 Live Monthly Public Boards Controller (strict CSP compliant, ZERO Gmail)
 * Reads privacy-safe public docs from Firestore `leaderboard_public` (with Demo fallback when Firebase is unconfigured).
 * Ranks BY MONTH (default current month + all historical months + All-Time since launch):
 * 1. Top Chăm Học Nhất Tháng (Top 1 được tặng 1 gói tài liệu FREE vĩnh viễn)
 * 2. Hội Ngủ Đông — Chẳng Bao Giờ Vào Học Trong Tháng (bảng vui)
 * 3. Camera Theo Dõi Chụp / Quay Màn Hình Theo Tháng
 */
(function () {
  "use strict";

  var MAX_ROWS = 10;
  var LB_CACHE_KEY = "lms_lb_public_cache_v1";
  var LB_CACHE_TTL_MS = 10 * 60 * 1000;
  var LB_MIN_COOLDOWN_MS = 60 * 1000;
  var _lbInFlight = null;
  var _lbLastFetchMs = 0;

  function readLbCache() {
    try {
      var raw = JSON.parse(localStorage.getItem(LB_CACHE_KEY) || "null");
      if (raw && typeof raw === "object" && Array.isArray(raw.rows) && Number(raw.ts) > 0) {
        return raw;
      }
    } catch (_e) {}
    return null;
  }

  function writeLbCache(rows, siteStats) {
    var entry = {
      ts: Date.now(),
      rows: Array.isArray(rows) ? rows : [],
      siteStats: siteStats || null
    };
    try {
      localStorage.setItem(LB_CACHE_KEY, JSON.stringify(entry));
    } catch (_e) {}
    try {
      if (_lbBc) _lbBc.postMessage({ type: "lb_cache", entry: entry });
    } catch (_e) {}
  }
  var _lbBc = null;
  try {
    if (typeof BroadcastChannel === "function") {
      _lbBc = new BroadcastChannel("lms_ndt_sync_v1");
      _lbBc.onmessage = function (ev) {
        var msg = ev && ev.data;
        if (msg && msg.type === "lb_cache" && msg.entry && Array.isArray(msg.entry.rows)) {
          state.rows = msg.entry.rows;
          state.siteStats = msg.entry.siteStats || null;
          state.lastUpdatedMs = Number(msg.entry.ts) || Date.now();
          state.loading = false;
          state.demo = false;
          state.error = "";
          if (document.getElementById("lms-boards-section")) renderBoards();
        }
      };
    }
  } catch (_e) {}
  var PAGE_NAMES = {
    hub: "Trang chủ",
    "quiz-csvh": "Cơ sở VH VN",
    "quiz-qth": "Quản trị học",
    "quiz-ktcb": "Kiểm toán CB",
    "quiz-ctdl": "CTDL&GT",
    "quiz-triet": "Triết học MLN",
    "quiz-tlgt": "Tâm lý & GT DL",
    "quiz-tlhdc": "Tâm lý học ĐC",
    "quiz-pldc": "Pháp luật ĐC",
    "toeic-300": "TOEIC 0–300+",
    "listening-tests": "Listening A1–C2",
    "quiz-ktdl": "Kinh tế Du lịch",
    "quiz-dldl": "Địa lý Du lịch",
    "speaking-ta12": "Speaking TA 1–2",
    "speaking-ta34": "Speaking TA 3–4",
    "ket-play": "KET Play",
    "ket-fire": "KET FIRE",
    "ket-krunker": "KRUNKER.KET"
  };

  function getCurrentMonthKey() {
    if (window.KETAuth && typeof window.KETAuth.getCurrentMonthKey === "function") {
      return window.KETAuth.getCurrentMonthKey();
    }
    try {
      return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Ho_Chi_Minh",
        year: "numeric",
        month: "2-digit"
      }).format(new Date());
    } catch (_e) {
      var d = new Date(Date.now() + 7 * 3600000);
      return d.getUTCFullYear() + "-" + String(d.getUTCMonth() + 1).padStart(2, "0");
    }
  }

  function shiftMonth(ym, delta) {
    var m = /^(\d{4})-(\d{2})$/.exec(String(ym || ""));
    if (!m) return getCurrentMonthKey();
    var d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1 + delta, 1));
    return d.getUTCFullYear() + "-" + String(d.getUTCMonth() + 1).padStart(2, "0");
  }

  function formatMonthLabel(ym) {
    if (ym === "all") return "Từ trước tới nay";
    var m = /^(\d{4})-(\d{2})$/.exec(String(ym || ""));
    if (!m) return String(ym || "");
    return "Tháng " + Number(m[2]) + "/" + m[1];
  }

  var state = {
    rows: [],
    siteStats: null,
    selectedMonth: getCurrentMonthKey(),
    loading: false,
    demo: false,
    error: "",
    lastUpdatedMs: 0
  };

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isSafeAvatar(url) {
    if (window.KETAuth && typeof window.KETAuth.isSafePhotoUrl === "function") {
      return window.KETAuth.isSafePhotoUrl(url);
    }
    if (typeof url !== "string" || !url) return false;
    if (/^https:\/\/(lh\d+\.googleusercontent\.com|[\w.-]+\.gstatic\.com)\//i.test(url)) return true;
    if (/^preset:[a-z0-9_-]{2,24}$/i.test(url)) return true;
    if (url.length <= 48000 && /^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(url)) return true;
    return false;
  }

  function safeName(r) {
    if (window.KETAuth && typeof window.KETAuth.safePublicDisplayName === "function") {
      return window.KETAuth.safePublicDisplayName(r && r.displayName, r && r.uid);
    }
    var raw = String((r && r.displayName) || "").replace(/\s+/g, " ").trim();
    var suffix = String((r && r.uid) || "LMS").replace(/[^a-zA-Z0-9]/g, "").slice(-4).toUpperCase() || "0001";
    if (!raw || raw.indexOf("@") >= 0 || /(gmail|googlemail|yahoo|outlook|hotmail|icloud)\./i.test(raw)) {
      return "Học viên #" + suffix;
    }
    return raw.slice(0, 60);
  }

  function initialLetter(name) {
    var clean = String(name || "H").trim();
    return clean ? clean.charAt(0).toUpperCase() : "H";
  }

  function formatAgo(ms) {
    var n = Number(ms) || 0;
    if (!n) return "chưa rõ";
    var diff = Math.max(0, Date.now() - n);
    var min = Math.floor(diff / 60000);
    if (min < 1) return "vừa xong";
    if (min < 60) return min + " phút trước";
    var hrs = Math.floor(min / 60);
    if (hrs < 24) return hrs + " giờ trước";
    var days = Math.floor(hrs / 24);
    return days + " ngày trước";
  }

  function pageLabel(p) {
    return PAGE_NAMES[String(p || "")] || String(p || "Học thuật");
  }

  function monthKeyOfMs(ms) {
    if (window.KETAuth && typeof window.KETAuth.monthKeyFromMs === "function") {
      return window.KETAuth.monthKeyFromMs(ms);
    }
    var n = Number(ms) || 0;
    if (!n) return getCurrentMonthKey();
    var d = new Date(n + 7 * 3600000);
    return d.getUTCFullYear() + "-" + String(d.getUTCMonth() + 1).padStart(2, "0");
  }

  function buildDemoData() {
    var cur = getCurrentMonthKey();
    var prev = shiftMonth(cur, -1);
    var now = Date.now();
    var DAY = 86400000;

    var mObj = function (curVal, prevVal) {
      var o = {};
      if (prevVal) o[prev] = prevVal;
      if (curVal) o[cur] = curVal;
      return o;
    };

    var rows = [
      {
        uid: "demo-top-1", displayName: "Nguyễn Minh Anh", visitCount: 42,
        studyPoints: 1840, activeDays: 24, activeMonths: 2, lastMonth: cur,
        totalMastered: 465, lastPage: "quiz-csvh", lastSeenMs: now - 12 * 60000, lastStudyMs: now - 12 * 60000, firstSeenMs: now - 45 * DAY,
        captureCount: 0, captureRecordCount: 0, captureShotCount: 0, capturePrintCount: 0, lastCaptureMs: 0, top1PrizeGranted: false,
        monthlyStats: mObj(
          { points: 1180, mastered: 295, visits: 26, activeDays: 16, captures: 0, rec: 0, shot: 0, prt: 0 },
          { points: 660, mastered: 170, visits: 16, activeDays: 8, captures: 0, rec: 0, shot: 0, prt: 0 }
        )
      },
      {
        uid: "demo-top-2", displayName: "Lê Thu Hà", visitCount: 31,
        studyPoints: 1490, activeDays: 19, activeMonths: 2, lastMonth: cur,
        totalMastered: 380, lastPage: "listening-tests", lastSeenMs: now - 55 * 60000, lastStudyMs: now - 55 * 60000, firstSeenMs: now - 42 * DAY,
        captureCount: 0, captureRecordCount: 0, captureShotCount: 0, capturePrintCount: 0, lastCaptureMs: 0, top1PrizeGranted: false,
        monthlyStats: mObj(
          { points: 860, mastered: 210, visits: 18, activeDays: 11, captures: 0, rec: 0, shot: 0, prt: 0 },
          { points: 630, mastered: 170, visits: 13, activeDays: 8, captures: 0, rec: 0, shot: 0, prt: 0 }
        )
      },
      {
        uid: "demo-top-3", displayName: "Trần Quốc Bảo", visitCount: 19,
        studyPoints: 890, activeDays: 12, activeMonths: 2, lastMonth: cur,
        totalMastered: 214, lastPage: "quiz-ktdl", lastSeenMs: now - 3 * 3600000, lastStudyMs: now - 3 * 3600000, firstSeenMs: now - 38 * DAY,
        captureCount: 1, captureRecordCount: 0, captureShotCount: 1, capturePrintCount: 0,
        lastCaptureMs: now - 6 * 3600000, lastCaptureType: "printscreen", lastCapturePage: "quiz-ktdl",
        monthlyStats: mObj(
          { points: 540, mastered: 134, visits: 12, activeDays: 7, captures: 1, rec: 0, shot: 1, prt: 0 },
          { points: 350, mastered: 80, visits: 7, activeDays: 5, captures: 0, rec: 0, shot: 0, prt: 0 }
        )
      },
      {
        uid: "demo-top-4", displayName: "Phạm Hải Yến", visitCount: 12,
        studyPoints: 520, activeDays: 7, activeMonths: 1, lastMonth: cur,
        totalMastered: 128, lastPage: "speaking-ta12", lastSeenMs: now - 7 * 3600000, lastStudyMs: now - 7 * 3600000, firstSeenMs: now - 16 * DAY,
        captureCount: 0, captureRecordCount: 0, captureShotCount: 0, capturePrintCount: 0, lastCaptureMs: 0,
        monthlyStats: mObj(
          { points: 520, mastered: 128, visits: 12, activeDays: 7, captures: 0, rec: 0, shot: 0, prt: 0 },
          null
        )
      },
      {
        uid: "demo-sleep-1", displayName: "Vũ Hoàng Nam", visitCount: 5,
        studyPoints: 0, activeDays: 0, activeMonths: 0, lastMonth: prev,
        totalMastered: 0, lastPage: "hub", lastSeenMs: now - 34 * DAY, lastStudyMs: 0, firstSeenMs: now - 40 * DAY,
        captureCount: 0, captureRecordCount: 0, captureShotCount: 0, capturePrintCount: 0, lastCaptureMs: 0,
        monthlyStats: mObj(
          null,
          { points: 0, mastered: 0, visits: 5, activeDays: 0, captures: 0, rec: 0, shot: 0, prt: 0 }
        )
      },
      {
        uid: "demo-sleep-2", displayName: "Đặng Khánh Linh", visitCount: 4,
        studyPoints: 0, activeDays: 0, activeMonths: 0, lastMonth: cur,
        totalMastered: 0, lastPage: "hub", lastSeenMs: now - 9 * DAY, lastStudyMs: 0, firstSeenMs: now - 28 * DAY,
        captureCount: 4, captureRecordCount: 1, captureShotCount: 2, capturePrintCount: 1,
        lastCaptureMs: now - 25 * 60000, lastCaptureType: "screen_record", lastCapturePage: "quiz-csvh",
        monthlyStats: mObj(
          { points: 0, mastered: 0, visits: 3, activeDays: 0, captures: 3, rec: 1, shot: 1, prt: 1 },
          { points: 0, mastered: 0, visits: 1, activeDays: 0, captures: 1, rec: 0, shot: 1, prt: 0 }
        )
      },
      {
        uid: "demo-sleep-3", displayName: "Bùi Gia Huy", visitCount: 3,
        studyPoints: 0, activeDays: 0, activeMonths: 0, lastMonth: cur,
        totalMastered: 0, lastPage: "hub", lastSeenMs: now - 5 * DAY, lastStudyMs: 0, firstSeenMs: now - 20 * DAY,
        captureCount: 2, captureRecordCount: 0, captureShotCount: 2, capturePrintCount: 0,
        lastCaptureMs: now - 2 * 3600000, lastCaptureType: "printscreen", lastCapturePage: "listening-tests",
        monthlyStats: mObj(
          { points: 0, mastered: 0, visits: 3, activeDays: 0, captures: 2, rec: 0, shot: 2, prt: 0 },
          null
        )
      },
      {
        uid: "demo-sleep-4", displayName: "Ngô Thảo Vy", visitCount: 1,
        studyPoints: 0, activeDays: 0, activeMonths: 0, lastMonth: cur,
        totalMastered: 0, lastPage: "hub", lastSeenMs: now - 2 * DAY, lastStudyMs: 0, firstSeenMs: now - 2 * DAY,
        captureCount: 0, captureRecordCount: 0, captureShotCount: 0, capturePrintCount: 0, lastCaptureMs: 0,
        monthlyStats: mObj(
          { points: 0, mastered: 0, visits: 1, activeDays: 0, captures: 0, rec: 0, shot: 0, prt: 0 },
          null
        )
      }
    ];

    var mVisits = {};
    mVisits[prev] = { total: 420, uniqueBrowsers: 118 };
    mVisits[cur] = { total: 685, uniqueBrowsers: 164 };
    var siteStats = {
      allTimeVisits: 1105,
      allTimeUniqueBrowsers: 242,
      monthlyVisits: mVisits
    };
    return { rows: rows, siteStats: siteStats };
  }

  function collectMonths(rows, siteStats) {
    var set = Object.create(null);
    var cur = getCurrentMonthKey();
    set[cur] = true;
    (rows || []).forEach(function (r) {
      if (r && r.monthlyStats && typeof r.monthlyStats === "object") {
        Object.keys(r.monthlyStats).forEach(function (k) {
          if (/^\d{4}-\d{2}$/.test(k)) set[k] = true;
        });
      }
      if (r && /^\d{4}-\d{2}$/.test(String(r.lastMonth || ""))) set[r.lastMonth] = true;
    });
    if (siteStats && siteStats.monthlyVisits && typeof siteStats.monthlyVisits === "object") {
      Object.keys(siteStats.monthlyVisits).forEach(function (k) {
        if (/^\d{4}-\d{2}$/.test(k)) set[k] = true;
      });
    }
    return Object.keys(set).sort().reverse();
  }

  function metricsForMonth(r, ym) {
    if (ym === "all") {
      return {
        points: Number(r.studyPoints) || 0,
        mastered: Number(r.totalMastered) || 0,
        visits: Math.max(1, Number(r.visitCount) || 1),
        activeDays: Number(r.activeDays) || 0,
        activeMonths: Number(r.activeMonths) || ((Number(r.studyPoints) || 0) > 0 ? 1 : 0),
        captures: Number(r.captureCount) || 0,
        rec: Number(r.captureRecordCount) || 0,
        shot: Number(r.captureShotCount) || 0,
        prt: Number(r.capturePrintCount) || 0,
        existedByMonth: true
      };
    }

    var mStats = r && r.monthlyStats && typeof r.monthlyStats === "object" ? r.monthlyStats : null;
    var bucket = mStats && mStats[ym] ? mStats[ym] : null;
    if (!bucket && !mStats) {
      // Legacy doc without monthlyStats yet: attribute to its lastMonth
      var fallbackYm = /^\d{4}-\d{2}$/.test(String(r.lastMonth || ""))
        ? r.lastMonth
        : monthKeyOfMs(r.lastStudyMs || r.lastSeenMs || r.firstSeenMs);
      if (fallbackYm === ym) {
        bucket = {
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
    }

    var firstYm = monthKeyOfMs(r.firstSeenMs || r.lastSeenMs || Date.now());
    var existedByMonth = Boolean(bucket) || firstYm <= ym;

    return {
      points: bucket ? (Number(bucket.points) || 0) : 0,
      mastered: bucket ? (Number(bucket.mastered) || 0) : 0,
      visits: bucket ? (Number(bucket.visits) || 0) : 0,
      activeDays: bucket ? (Number(bucket.activeDays) || 0) : 0,
      activeMonths: bucket && ((Number(bucket.points) || 0) > 0 || (Number(bucket.mastered) || 0) > 0) ? 1 : 0,
      captures: bucket ? (Number(bucket.captures) || 0) : 0,
      rec: bucket ? (Number(bucket.rec) || 0) : 0,
      shot: bucket ? (Number(bucket.shot) || 0) : 0,
      prt: bucket ? (Number(bucket.prt) || 0) : 0,
      existedByMonth: existedByMonth
    };
  }

  function renderAvatar(r) {
    var name = safeName(r);
    if (window.KETAuth && typeof window.KETAuth.renderAvatarMarkup === "function") {
      return window.KETAuth.renderAvatarMarkup(r && r.photoURL, name, "lms-b-ava");
    }
    var pUrl = r && r.photoURL;
    if (isSafeAvatar(pUrl) && !/^preset:/i.test(String(pUrl || ""))) {
      return '<img class="lms-b-ava" src="' + esc(pUrl) + '" alt="" referrerpolicy="no-referrer" loading="lazy" />';
    }
    return '<span class="lms-b-ava" aria-hidden="true">' + esc(initialLetter(name)) + "</span>";
  }

  function computeRankings(rows, ym) {
    var period = ym || state.selectedMonth || getCurrentMonthKey();
    var enriched = (Array.isArray(rows) ? rows : []).map(function (r) {
      return { raw: r, m: metricsForMonth(r, period) };
    });

    // Board 1: Top diligent learners of the month (or all-time)
    var topStudy = enriched
      .filter(function (x) { return x.m.points > 0 || x.m.mastered > 0; })
      .sort(function (a, b) {
        var scoreA = a.m.points + a.m.activeDays * 25 + a.m.visits * 5 + (period === "all" ? a.m.activeMonths * 80 : 0);
        var scoreB = b.m.points + b.m.activeDays * 25 + b.m.visits * 5 + (period === "all" ? b.m.activeMonths * 80 : 0);
        if (scoreB !== scoreA) return scoreB - scoreA;
        if (b.m.mastered !== a.m.mastered) return b.m.mastered - a.m.mastered;
        return b.m.visits - a.m.visits;
      });

    // Board 2: Fun Hibernation Club — accessed the web before/during this month, yet 0 study in this period
    var sleepers = enriched
      .filter(function (x) {
        return x.m.existedByMonth && x.m.points === 0 && x.m.mastered === 0;
      })
      .sort(function (a, b) {
        var allZeroA = ((Number(a.raw.studyPoints) || 0) === 0 && (Number(a.raw.totalMastered) || 0) === 0) ? 1 : 0;
        var allZeroB = ((Number(b.raw.studyPoints) || 0) === 0 && (Number(b.raw.totalMastered) || 0) === 0) ? 1 : 0;
        if (allZeroB !== allZeroA) return allZeroB - allZeroA;
        var visA = Number(a.raw.visitCount) || 0;
        var visB = Number(b.raw.visitCount) || 0;
        if (visB !== visA) return visB - visA; // visited more times while still 0% = funnier!
        return (Number(a.raw.firstSeenMs || a.raw.lastSeenMs) || 0) - (Number(b.raw.firstSeenMs || b.raw.lastSeenMs) || 0);
      });

    // Board 3: Screenshot / Screen-Recording Watchlist for selected month (or all-time)
    var captures = enriched
      .filter(function (x) { return x.m.captures > 0; })
      .sort(function (a, b) {
        if (b.m.captures !== a.m.captures) return b.m.captures - a.m.captures;
        return (Number(b.raw.lastCaptureMs) || 0) - (Number(a.raw.lastCaptureMs) || 0);
      });

    return { period: period, topStudy: topStudy, sleepers: sleepers, captures: captures };
  }

  function sleepTagFor(item, period) {
    var r = item.raw;
    var allZero = (Number(r.studyPoints) || 0) === 0 && (Number(r.totalMastered) || 0) === 0;
    var totalVis = Math.max(1, Number(r.visitCount) || 1);
    if (period === "all") {
      if (totalVis >= 3) return "🛌 Vào web " + totalVis + " lần · vẫn 0 bài";
      return "🧊 Đóng băng từ lúc vào web · 0%";
    }
    if (allZero && item.m.visits === 0) return "🧊 Ngủ đông trọn " + formatMonthLabel(period).toLowerCase() + " · 0%";
    if (allZero) return "🛌 Vào web " + Math.max(1, item.m.visits) + " lần · vẫn 0 bài";
    return "💤 Vắng học cả " + formatMonthLabel(period).toLowerCase();
  }

  function syncMonthSelect() {
    var sel = document.getElementById("lms-boards-month");
    if (!sel) return;
    var months = collectMonths(state.rows, state.siteStats);
    var cur = getCurrentMonthKey();
    var opts = months.map(function (ym) {
      var lbl = formatMonthLabel(ym) + (ym === cur ? " (Tháng này)" : "");
      return '<option value="' + esc(ym) + '">' + esc(lbl) + "</option>";
    });
    opts.push('<option value="all">📊 Từ trước tới nay (Tất cả)</option>');
    var html = opts.join("");
    if (sel.innerHTML !== html) sel.innerHTML = html;
    if (state.selectedMonth !== "all" && months.indexOf(state.selectedMonth) < 0) {
      state.selectedMonth = cur;
    }
    sel.value = state.selectedMonth;
  }

  function renderBoards() {
    var root = document.getElementById("lms-boards-section");
    if (!root) return;

    syncMonthSelect();
    var period = state.selectedMonth || getCurrentMonthKey();
    var periodLbl = formatMonthLabel(period);
    var curUser = window.KETAuth && typeof window.KETAuth.getUser === "function" ? window.KETAuth.getUser() : null;
    var myUid = curUser && curUser.uid ? curUser.uid : "";

    var livePill = document.getElementById("lms-boards-status");
    if (livePill) {
      livePill.classList.toggle("demo", state.demo);
      var siteVisitsTxt = "";
      if (state.siteStats) {
        if (period === "all" && Number(state.siteStats.allTimeVisits) > 0) {
          siteVisitsTxt = " · " + Number(state.siteStats.allTimeVisits).toLocaleString("vi-VN") + " lượt truy cập";
        } else if (state.siteStats.monthlyVisits && state.siteStats.monthlyVisits[period]) {
          var mv = Number(state.siteStats.monthlyVisits[period].total) || 0;
          if (mv > 0) siteVisitsTxt = " · " + mv.toLocaleString("vi-VN") + " lượt truy cập tháng";
        }
      }
      var lbl = state.loading
        ? "Đang tải bảng xếp hạng tháng..."
        : state.demo
          ? ("Xem thử · " + periodLbl + siteVisitsTxt)
          : state.error
            ? state.error
            : (periodLbl + " · " + state.rows.length + " thành viên" + siteVisitsTxt);
      livePill.innerHTML = '<span class="lms-live-dot" aria-hidden="true"></span><span>' + esc(lbl) + "</span>";
    }

    var h1 = document.getElementById("board-top-study-title");
    var h2 = document.getElementById("board-sleepers-title");
    var h3 = document.getElementById("board-captures-title");
    if (h1) h1.textContent = "🏆 Top Chăm Học · " + periodLbl;
    if (h2) h2.textContent = "😴 Hội Ngủ Đông · " + periodLbl;
    if (h3) h3.textContent = "🚨 Chụp / Quay · " + periodLbl;

    var ranked = computeRankings(state.rows, period);

    // 1. Top Study Board (Monthly)
    var studyListEl = document.getElementById("board-top-study-list");
    var studyCntEl = document.getElementById("board-top-study-count");
    var studyFootEl = document.getElementById("board-top-study-foot");
    if (studyCntEl) studyCntEl.textContent = ranked.topStudy.length + " người";
    if (studyListEl) {
      if (!ranked.topStudy.length) {
        studyListEl.innerHTML = '<li class="lms-board-empty">🌱 Chưa có dữ liệu học tập trong <strong>' + esc(periodLbl) + "</strong>. Học ngay bài đầu tiên để chiếm <strong>Top 1 nhận gói Free vĩnh viễn</strong>!</li>";
      } else {
        studyListEl.innerHTML = ranked.topStudy.slice(0, MAX_ROWS).map(function (item, idx) {
          var r = item.raw;
          var m = item.m;
          var isTop1 = idx === 0;
          var isMe = Boolean(myUid && r.uid === myUid);
          var rankLabel = idx === 0 ? "👑" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : "#" + (idx + 1);
          var prizeGrantedForPeriod = Boolean(r.top1PrizeGranted && (!r.top1PrizeMonth || r.top1PrizeMonth === period || period === "all"));
          var prizeChip = isTop1
            ? (prizeGrantedForPeriod
                ? '<span class="lms-b-chip gold">✓ Đã nhận quà Free VV</span>'
                : '<span class="lms-b-chip gold">🎁 Đang giữ Top 1 · Free VV</span>')
            : "";
          var periodChip = period === "all"
            ? '<span class="lms-b-chip fire">🗓 ' + Math.max(1, m.activeMonths) + " tháng chăm học</span>"
            : '<span class="lms-b-chip fire">📅 ' + Math.max(1, m.activeDays) + " ngày học trong tháng</span>";
          var visits = Math.max(1, m.visits || Number(r.visitCount) || 1);
          return (
            '<li class="lms-board-row' + (isTop1 ? " top1" : "") + (isMe ? " is-me" : "") + '">' +
              '<span class="lms-b-rank" aria-label="Hạng ' + (idx + 1) + '">' + rankLabel + "</span>" +
              renderAvatar(r) +
              '<div class="lms-b-main">' +
                '<div class="lms-b-name-line">' +
                  '<span class="lms-b-name">' + esc(safeName(r)) + "</span>" +
                  (isMe ? '<span class="lms-b-me-tag">Bạn</span>' : "") +
                "</div>" +
                '<div class="lms-b-sub">' + m.mastered + " mục đã học · " + visits + " lượt vào web</div>" +
                '<div class="lms-b-chips">' + periodChip + prizeChip + "</div>" +
              "</div>" +
              '<div class="lms-b-metric">' +
                '<span class="lms-b-score">' + m.points.toLocaleString("vi-VN") + "</span>" +
                '<span class="lms-b-unit">' + (period === "all" ? "tổng điểm" : "điểm tháng") + "</span>" +
              "</div>" +
            "</li>"
          );
        }).join("");
      }
    }
    if (studyFootEl) {
      var myRankIdx = myUid ? ranked.topStudy.findIndex(function (x) { return x.raw.uid === myUid; }) : -1;
      if (myRankIdx === 0) {
        studyFootEl.innerHTML = "👑 <strong>Chúc mừng bạn đang giữ TOP 1 " + esc(periodLbl) + "!</strong> Duy trì vị trí hết tháng để nhận <strong>1 gói tài liệu FREE vĩnh viễn</strong>.";
      } else if (myRankIdx > 0) {
        var top1 = ranked.topStudy[0];
        var me = ranked.topStudy[myRankIdx];
        var gap = Math.max(1, (top1.m.points + top1.m.activeDays * 25 + top1.m.visits * 5) - (me.m.points + me.m.activeDays * 25 + me.m.visits * 5));
        studyFootEl.innerHTML = "🎯 Bạn đang hạng <strong>#" + (myRankIdx + 1) + "</strong> trong " + esc(periodLbl) + " · Cần thêm " + gap.toLocaleString("vi-VN") + " điểm để lên Top 1.";
      } else {
        studyFootEl.innerHTML = "🗓 Xếp hạng tính theo từng tháng (không reset theo ngày). Giữ <strong>TOP 1 tháng</strong> nhận <strong>1 gói tài liệu FREE vĩnh viễn</strong>.";
      }
    }

    // 2. Fun Sleepers Board (Monthly)
    var sleepListEl = document.getElementById("board-sleepers-list");
    var sleepCntEl = document.getElementById("board-sleepers-count");
    var sleepFootEl = document.getElementById("board-sleepers-foot");
    if (sleepCntEl) sleepCntEl.textContent = ranked.sleepers.length + " người";
    if (sleepListEl) {
      if (!ranked.sleepers.length) {
        sleepListEl.innerHTML = '<li class="lms-board-empty">🎉 Quá đỉnh! Trong <strong>' + esc(periodLbl) + "</strong> không có ai ngủ đông — tất cả đều đã học!</li>";
      } else {
        var sleepIcons = ["🛌", "🦥", "🧊", "💤"];
        sleepListEl.innerHTML = ranked.sleepers.slice(0, MAX_ROWS).map(function (item, idx) {
          var r = item.raw;
          var isMe = Boolean(myUid && r.uid === myUid);
          var ico = sleepIcons[Math.min(idx, sleepIcons.length - 1)];
          var totalVis = Math.max(1, Number(r.visitCount) || 1);
          return (
            '<li class="lms-board-row' + (isMe ? " is-me" : "") + '">' +
              '<span class="lms-b-rank" aria-hidden="true">' + ico + "</span>" +
              renderAvatar(r) +
              '<div class="lms-b-main">' +
                '<div class="lms-b-name-line">' +
                  '<span class="lms-b-name">' + esc(safeName(r)) + "</span>" +
                  (isMe ? '<span class="lms-b-me-tag">Bạn</span>' : "") +
                "</div>" +
                '<div class="lms-b-sub">Tổng ' + totalVis + " lượt vào web · Ghé cuối: " + esc(formatAgo(r.lastSeenMs || r.firstSeenMs)) + "</div>" +
                '<div class="lms-b-chips"><span class="lms-b-chip sleep">' + esc(sleepTagFor(item, period)) + "</span></div>" +
              "</div>" +
              '<div class="lms-b-metric">' +
                '<span class="lms-b-score">0%</span>' +
                '<span class="lms-b-unit">bài tháng</span>' +
              "</div>" +
            "</li>"
          );
        }).join("");
      }
    }
    if (sleepFootEl) {
      sleepFootEl.innerHTML = "😄 Bảng vui điểm danh theo tháng (ẩn hoàn toàn Gmail): chỉ cần làm 1 bài bất kỳ là bạn <strong>tự thoát khỏi Hội Ngủ Đông</strong> ngay!";
    }

    // 3. Screenshot & Screen-Recording Watchlist Board (Monthly)
    var capListEl = document.getElementById("board-captures-list");
    var capCntEl = document.getElementById("board-captures-count");
    var capFootEl = document.getElementById("board-captures-foot");
    if (capCntEl) capCntEl.textContent = ranked.captures.length + " người";
    if (capListEl) {
      if (!ranked.captures.length) {
        capListEl.innerHTML = '<li class="lms-board-empty">✨ Rất văn minh! Trong <strong>' + esc(periodLbl) + "</strong> chưa ghi nhận lượt chụp hay quay màn hình nào.</li>";
      } else {
        capListEl.innerHTML = ranked.captures.slice(0, MAX_ROWS).map(function (item, idx) {
          var r = item.raw;
          var m = item.m;
          var isMe = Boolean(myUid && r.uid === myUid);
          var chips = [];
          if (m.rec > 0) chips.push('<span class="lms-b-chip danger">🎥 Quay: ' + m.rec + "</span>");
          if (m.shot > 0) chips.push('<span class="lms-b-chip danger">📸 Chụp: ' + m.shot + "</span>");
          if (m.prt > 0) chips.push('<span class="lms-b-chip">🖨 In/Lưu: ' + m.prt + "</span>");
          if (!chips.length) chips.push('<span class="lms-b-chip danger">📸 Ghi nhận vi phạm</span>');
          return (
            '<li class="lms-board-row' + (isMe ? " is-me" : "") + '">' +
              '<span class="lms-b-rank" aria-label="Cảnh báo ' + (idx + 1) + '">' + (idx === 0 ? "🚨" : "⚠") + "</span>" +
              renderAvatar(r) +
              '<div class="lms-b-main">' +
                '<div class="lms-b-name-line">' +
                  '<span class="lms-b-name">' + esc(safeName(r)) + "</span>" +
                  (isMe ? '<span class="lms-b-me-tag">Bạn</span>' : "") +
                "</div>" +
                '<div class="lms-b-sub">' + esc(pageLabel(r.lastCapturePage)) + " · " + esc(formatAgo(r.lastCaptureMs)) + "</div>" +
                '<div class="lms-b-chips">' + chips.join("") + "</div>" +
              "</div>" +
              '<div class="lms-b-metric">' +
                '<span class="lms-b-score">' + m.captures + "</span>" +
                '<span class="lms-b-unit">lần chụp/quay</span>' +
              "</div>" +
            "</li>"
          );
        }).join("");
      }
    }
    if (capFootEl) {
      capFootEl.innerHTML = "🔒 Chỉ hiện tên tài khoản (ẩn tuyệt đối Gmail). Thống kê theo từng tháng và tổng toàn thời gian; chỉ Admin có quyền xóa.";
    }
  }

  async function loadLiveBoards() {
    var api = window.KETAuth;
    var params = new URLSearchParams(location.search || "");
    if (!api || !api.configured || params.get("demo_boards") === "1") {
      var demo = buildDemoData();
      state.demo = true;
      state.loading = false;
      state.error = "";
      state.rows = demo.rows;
      state.siteStats = demo.siteStats;
      state.lastUpdatedMs = Date.now();
      renderBoards();
      return;
    }
    if (!api._fb) {
      var preCached = readLbCache();
      if (preCached && preCached.rows.length) {
        state.rows = preCached.rows;
        state.siteStats = preCached.siteStats || null;
        state.lastUpdatedMs = preCached.ts;
        state.loading = false;
        state.demo = false;
        state.error = "";
        renderBoards();
        return;
      }
      state.loading = true;
      renderBoards();
      return;
    }
    var opts = (arguments[0] && typeof arguments[0] === "object") ? arguments[0] : {};
    var force = Boolean(opts.force);
    var fromButton = Boolean(opts.fromButton);
    var cached = readLbCache();
    if (window.LMSDosGuard && typeof window.LMSDosGuard.isCircuitOpen === "function" && window.LMSDosGuard.isCircuitOpen()) {
      state.loading = false;
      state.demo = false;
      if (cached && cached.rows.length) {
        state.rows = cached.rows;
        state.siteStats = cached.siteStats || null;
        state.lastUpdatedMs = cached.ts;
        state.error = "";
      } else if (!state.rows.length) {
        state.error = "Hệ thống đang tạm nghỉ bảo vệ quota, thử lại sau ít phút";
      }
      renderBoards();
      return;
    }
    if (fromButton && _lbLastFetchMs > 0 && (Date.now() - _lbLastFetchMs) < LB_MIN_COOLDOWN_MS && state.rows.length) {
      return;
    }
    if (!force && cached && (Date.now() - cached.ts) < LB_CACHE_TTL_MS) {
      state.demo = false;
      state.error = "";
      state.rows = cached.rows;
      state.siteStats = cached.siteStats || null;
      state.lastUpdatedMs = cached.ts;
      state.loading = false;
      renderBoards();
      return;
    }
    if (!force && _lbLastFetchMs > 0 && (Date.now() - _lbLastFetchMs) < LB_MIN_COOLDOWN_MS && state.rows.length) {
      return;
    }
    if (_lbInFlight) return _lbInFlight;

    if (!state.rows.length && cached && cached.rows.length) {
      state.rows = cached.rows;
      state.siteStats = cached.siteStats || null;
      state.lastUpdatedMs = cached.ts;
      state.loading = false;
      renderBoards();
    } else if (!state.rows.length) {
      state.loading = true;
      renderBoards();
    }
    state.demo = false;
    state.error = "";
    _lbInFlight = (async function () {
      try {
        var fs = api._fb.fsMod;
        var db = api._fb.db;
        var list = [];
        var siteStats = null;
        if (typeof fs.query === "function" && typeof fs.orderBy === "function" && typeof fs.limit === "function" && typeof fs.getDoc === "function" && typeof fs.doc === "function") {
          var qTop = fs.query(fs.collection(db, "leaderboard_public"), fs.orderBy("studyPoints", "desc"), fs.limit(35));
          var resPair = await Promise.all([
            fs.getDocs(qTop),
            fs.getDoc(fs.doc(db, "leaderboard_public", "_site_stats")).catch(function () { return null; })
          ]);
          resPair[0].forEach(function (ds) {
            if (ds.id === "_site_stats") return;
            var d = ds.data() || {};
            d.uid = d.uid || ds.id;
            list.push(d);
          });
          if (resPair[1] && typeof resPair[1].exists === "function" && resPair[1].exists()) {
            siteStats = resPair[1].data() || null;
          }
        } else {
          var snap = await fs.getDocs(fs.collection(db, "leaderboard_public"));
          snap.forEach(function (ds) {
            var d = ds.data() || {};
            if (ds.id === "_site_stats") {
              siteStats = d;
              return;
            }
            d.uid = d.uid || ds.id;
            list.push(d);
          });
        }
        _lbLastFetchMs = Date.now();
        state.rows = list;
        state.siteStats = siteStats;
        state.lastUpdatedMs = _lbLastFetchMs;
        state.loading = false;
        writeLbCache(list, siteStats);
        renderBoards();
      } catch (_err) {
        if (window.LMSDosGuard && typeof window.LMSDosGuard.tripCircuitBreaker === "function") {
          window.LMSDosGuard.tripCircuitBreaker(_err);
        }
        state.loading = false;
        if (cached && cached.rows.length) {
          state.rows = cached.rows;
          state.siteStats = cached.siteStats || null;
          state.lastUpdatedMs = cached.ts;
          state.error = "";
        } else if (!state.rows.length) {
          state.error = "Chờ Admin Publish Firestore Rules mới để tải bảng xếp hạng";
        }
        renderBoards();
      } finally {
        _lbInFlight = null;
      }
    })();
    return _lbInFlight;
  }

  function init() {
    var btn = document.getElementById("btn-boards-refresh");
    if (btn) {
      btn.addEventListener("click", function () {
        loadLiveBoards({ force: true, fromButton: true });
      });
    }
    var sel = document.getElementById("lms-boards-month");
    if (sel) {
      sel.addEventListener("change", function () {
        state.selectedMonth = this.value || getCurrentMonthKey();
        renderBoards();
      });
    }
    document.addEventListener("ket-auth-ready", function () { loadLiveBoards({ force: false }); });
    document.addEventListener("ket-auth-user", function () {
      if (state.rows.length) renderBoards();
      else loadLiveBoards({ force: false });
    });
    document.addEventListener("ket-auth-synced", function () {
      if (!state.demo && state.rows.length) renderBoards();
    });
    loadLiveBoards({ force: false });

    // Auto-refresh public boards every 15 minutes while tab is visible (respects 10m cache)
    setInterval(function () {
      if (!document.hidden && !state.demo && window.KETAuth && window.KETAuth._fb) {
        loadLiveBoards({ force: false });
      }
    }, 900000);
  }

  window.LMSLeaderboards = {
    refresh: function (opts) { return loadLiveBoards(opts && typeof opts === "object" ? opts : { force: true }); },
    setMonth: function (ym) {
      state.selectedMonth = ym || getCurrentMonthKey();
      renderBoards();
    },
    getState: function () {
      return {
        demo: state.demo,
        selectedMonth: state.selectedMonth,
        months: collectMonths(state.rows, state.siteStats),
        count: state.rows.length,
        siteStats: state.siteStats,
        ranked: computeRankings(state.rows, state.selectedMonth),
        lastUpdatedMs: state.lastUpdatedMs
      };
    },
    setDemoRows: function (rows, siteStats) {
      state.demo = true;
      state.rows = Array.isArray(rows) ? rows : [];
      state.siteStats = siteStats || null;
      state.lastUpdatedMs = Date.now();
      renderBoards();
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
