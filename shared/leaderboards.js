/*
 * LMS Của NDT — 3 Live Public Boards Controller (strict CSP compliant)
 * Reads privacy-safe public docs from Firestore `leaderboard_public` (with Demo fallback when Firebase is unconfigured).
 * 1. Top Chăm Học Nhất (Top 1 được tặng 1 gói tài liệu FREE vĩnh viễn)
 * 2. Hội Ngủ Đông — Chẳng Bao Giờ Vào Học (bảng vui)
 * 3. Camera Theo Dõi Chụp / Quay Màn Hình
 */
(function () {
  "use strict";

  var MAX_ROWS = 8;
  var PAGE_NAMES = {
    hub: "Trang chủ",
    "quiz-csvh": "Cơ sở VH VN",
    "listening-tests": "Listening A1–C2",
    "quiz-ktdl": "Kinh tế Du lịch",
    "quiz-dldl": "Địa lý Du lịch",
    "speaking-ta12": "Speaking TA 1–2",
    "speaking-ta34": "Speaking TA 3–4",
    "ket-play": "KET Play",
    "ket-fire": "KET FIRE",
    "ket-krunker": "KRUNKER.KET"
  };

  var state = {
    rows: [],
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
    return typeof url === "string" && /^https:\/\/(lh\d+\.googleusercontent\.com|[\w.-]+\.gstatic\.com)\//i.test(url);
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

  function daysSince(ms) {
    var n = Number(ms) || 0;
    if (!n) return 0;
    return Math.max(0, Math.floor((Date.now() - n) / 86400000));
  }

  function pageLabel(p) {
    return PAGE_NAMES[String(p || "")] || String(p || "Học thuật");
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

  function buildDemoRows() {
    var now = Date.now();
    var DAY = 86400000;
    return [
      {
        uid: "demo-top-1", displayName: "Nguyễn Minh Anh", visitCount: 34,
        studyPoints: 1480, streakDays: 18, longestStreak: 18, activeDays: 22,
        totalMastered: 385, uniqueMastered: 240, quizTotal: 110, listeningTests: 7, speakingTotal: 28, csvhMastered: 65,
        lastPage: "quiz-csvh", lastSeenMs: now - 12 * 60000, lastStudyMs: now - 12 * 60000, firstSeenMs: now - 30 * DAY,
        captureCount: 0, captureRecordCount: 0, captureShotCount: 0, capturePrintCount: 0, lastCaptureMs: 0, top1PrizeGranted: false
      },
      {
        uid: "demo-top-2", displayName: "Lê Thu Hà", visitCount: 25,
        studyPoints: 1120, streakDays: 12, longestStreak: 14, activeDays: 16,
        totalMastered: 290, uniqueMastered: 195, quizTotal: 75, listeningTests: 5, speakingTotal: 15, csvhMastered: 40,
        lastPage: "listening-tests", lastSeenMs: now - 55 * 60000, lastStudyMs: now - 55 * 60000, firstSeenMs: now - 25 * DAY,
        captureCount: 0, captureRecordCount: 0, captureShotCount: 0, capturePrintCount: 0, lastCaptureMs: 0, top1PrizeGranted: false
      },
      {
        uid: "demo-top-3", displayName: "Trần Quốc Bảo", visitCount: 16,
        studyPoints: 760, streakDays: 7, longestStreak: 9, activeDays: 11,
        totalMastered: 184, uniqueMastered: 120, quizTotal: 52, listeningTests: 3, speakingTotal: 9, csvhMastered: 22,
        lastPage: "quiz-ktdl", lastSeenMs: now - 3 * 3600000, lastStudyMs: now - 3 * 3600000, firstSeenMs: now - 19 * DAY,
        captureCount: 1, captureRecordCount: 0, captureShotCount: 1, capturePrintCount: 0,
        lastCaptureMs: now - 6 * 3600000, lastCaptureType: "printscreen", lastCapturePage: "quiz-ktdl"
      },
      {
        uid: "demo-top-4", displayName: "Phạm Hải Yến", visitCount: 11,
        studyPoints: 495, streakDays: 5, longestStreak: 5, activeDays: 7,
        totalMastered: 118, uniqueMastered: 88, quizTotal: 20, listeningTests: 2, speakingTotal: 8, csvhMastered: 10,
        lastPage: "speaking-ta12", lastSeenMs: now - 7 * 3600000, lastStudyMs: now - 7 * 3600000, firstSeenMs: now - 12 * DAY,
        captureCount: 0, captureRecordCount: 0, captureShotCount: 0, capturePrintCount: 0, lastCaptureMs: 0
      },
      {
        uid: "demo-sleep-1", displayName: "Vũ Hoàng Nam", visitCount: 4,
        studyPoints: 0, streakDays: 0, longestStreak: 0, activeDays: 0,
        totalMastered: 0, uniqueMastered: 0, quizTotal: 0, listeningTests: 0, speakingTotal: 0, csvhMastered: 0,
        lastPage: "hub", lastSeenMs: now - 19 * DAY, lastStudyMs: 0, firstSeenMs: now - 19 * DAY,
        captureCount: 0, captureRecordCount: 0, captureShotCount: 0, capturePrintCount: 0, lastCaptureMs: 0
      },
      {
        uid: "demo-sleep-2", displayName: "Đặng Khánh Linh", visitCount: 3,
        studyPoints: 0, streakDays: 0, longestStreak: 0, activeDays: 0,
        totalMastered: 0, uniqueMastered: 0, quizTotal: 0, listeningTests: 0, speakingTotal: 0, csvhMastered: 0,
        lastPage: "hub", lastSeenMs: now - 11 * DAY, lastStudyMs: 0, firstSeenMs: now - 11 * DAY,
        captureCount: 4, captureRecordCount: 1, captureShotCount: 2, capturePrintCount: 1,
        lastCaptureMs: now - 25 * 60000, lastCaptureType: "screen_record", lastCapturePage: "quiz-csvh"
      },
      {
        uid: "demo-sleep-3", displayName: "Bùi Gia Huy", visitCount: 2,
        studyPoints: 0, streakDays: 0, longestStreak: 0, activeDays: 0,
        totalMastered: 0, uniqueMastered: 0, quizTotal: 0, listeningTests: 0, speakingTotal: 0, csvhMastered: 0,
        lastPage: "hub", lastSeenMs: now - 5 * DAY, lastStudyMs: 0, firstSeenMs: now - 5 * DAY,
        captureCount: 2, captureRecordCount: 0, captureShotCount: 2, capturePrintCount: 0,
        lastCaptureMs: now - 2 * 3600000, lastCaptureType: "printscreen", lastCapturePage: "listening-tests"
      },
      {
        uid: "demo-sleep-4", displayName: "Ngô Thảo Vy", visitCount: 1,
        studyPoints: 0, streakDays: 0, longestStreak: 0, activeDays: 0,
        totalMastered: 0, uniqueMastered: 0, quizTotal: 0, listeningTests: 0, speakingTotal: 0, csvhMastered: 0,
        lastPage: "hub", lastSeenMs: now - 2 * DAY, lastStudyMs: 0, firstSeenMs: now - 2 * DAY,
        captureCount: 0, captureRecordCount: 0, captureShotCount: 0, capturePrintCount: 0, lastCaptureMs: 0
      }
    ];
  }

  function renderAvatar(r) {
    if (isSafeAvatar(r.photoURL)) {
      return '<img class="lms-b-ava" src="' + esc(r.photoURL) + '" alt="" referrerpolicy="no-referrer" loading="lazy" />';
    }
    return '<span class="lms-b-ava" aria-hidden="true">' + esc(initialLetter(safeName(r))) + "</span>";
  }

  function computeRankings(rows) {
    var list = Array.isArray(rows) ? rows.slice() : [];

    // Board 1: Most diligent learners (streak consistency + studyPoints + activeDays)
    var topStudy = list
      .filter(function (r) { return (Number(r.studyPoints) || 0) > 0 || (Number(r.totalMastered) || 0) > 0; })
      .sort(function (a, b) {
        var scoreA = (Number(a.streakDays) || 0) * 60 + (Number(a.activeDays) || 0) * 20 + (Number(a.studyPoints) || 0);
        var scoreB = (Number(b.streakDays) || 0) * 60 + (Number(b.activeDays) || 0) * 20 + (Number(b.studyPoints) || 0);
        if (scoreB !== scoreA) return scoreB - scoreA;
        if ((Number(b.streakDays) || 0) !== (Number(a.streakDays) || 0)) return (Number(b.streakDays) || 0) - (Number(a.streakDays) || 0);
        return (Number(b.totalMastered) || 0) - (Number(a.totalMastered) || 0);
      });

    // Board 2: Fun "Never Studies / Hibernation Club"
    var sleepers = list
      .filter(function (r) {
        var pts = Number(r.studyPoints) || 0;
        var mastered = Number(r.totalMastered) || 0;
        if (pts === 0 && mastered === 0) return true;
        var idle = daysSince(r.lastStudyMs || r.lastSeenMs);
        return pts < 15 && idle >= 7;
      })
      .sort(function (a, b) {
        var zeroA = ((Number(a.studyPoints) || 0) === 0 && (Number(a.totalMastered) || 0) === 0) ? 1 : 0;
        var zeroB = ((Number(b.studyPoints) || 0) === 0 && (Number(b.totalMastered) || 0) === 0) ? 1 : 0;
        if (zeroB !== zeroA) return zeroB - zeroA;
        var refA = Number(a.lastStudyMs || a.lastSeenMs || a.firstSeenMs) || Date.now();
        var refB = Number(b.lastStudyMs || b.lastSeenMs || b.firstSeenMs) || Date.now();
        return refA - refB; // oldest inactive first
      });

    // Board 3: Screenshot / Screen-Recording Watchlist
    var captures = list
      .filter(function (r) { return (Number(r.captureCount) || 0) > 0; })
      .sort(function (a, b) {
        var ca = Number(a.captureCount) || 0;
        var cb = Number(b.captureCount) || 0;
        if (cb !== ca) return cb - ca;
        return (Number(b.lastCaptureMs) || 0) - (Number(a.lastCaptureMs) || 0);
      });

    return { topStudy: topStudy, sleepers: sleepers, captures: captures };
  }

  function sleepTagFor(r) {
    var idleDays = daysSince(r.lastStudyMs || r.lastSeenMs || r.firstSeenMs);
    var zero = (Number(r.studyPoints) || 0) === 0 && (Number(r.totalMastered) || 0) === 0;
    if (zero && idleDays >= 14) return "🧊 Đóng băng " + idleDays + " ngày · 0%";
    if (zero && idleDays >= 3) return "🛌 Ngủ quên " + idleDays + " ngày · 0 bài";
    if (zero) return "👻 Ghé chào rồi lặn · 0 bài";
    return "🦥 Bỏ bê " + idleDays + " ngày";
  }

  function renderBoards() {
    var root = document.getElementById("lms-boards-section");
    if (!root) return;

    var curUser = window.KETAuth && typeof window.KETAuth.getUser === "function" ? window.KETAuth.getUser() : null;
    var myUid = curUser && curUser.uid ? curUser.uid : "";

    var livePill = document.getElementById("lms-boards-status");
    if (livePill) {
      livePill.classList.toggle("demo", state.demo);
      var lbl = state.loading
        ? "Đang tải bảng xếp hạng..."
        : state.demo
          ? "Chế độ xem thử (Dữ liệu mẫu)"
          : state.error
            ? state.error
            : ("Trực tiếp · " + state.rows.length + " học viên" + (state.lastUpdatedMs ? " · " + new Date(state.lastUpdatedMs).toLocaleTimeString("vi-VN") : ""));
      livePill.innerHTML = '<span class="lms-live-dot" aria-hidden="true"></span><span>' + esc(lbl) + "</span>";
    }

    var ranked = computeRankings(state.rows);

    // 1. Top Study Board
    var studyListEl = document.getElementById("board-top-study-list");
    var studyCntEl = document.getElementById("board-top-study-count");
    var studyFootEl = document.getElementById("board-top-study-foot");
    if (studyCntEl) studyCntEl.textContent = ranked.topStudy.length + " người";
    if (studyListEl) {
      if (!ranked.topStudy.length) {
        studyListEl.innerHTML = '<li class="lms-board-empty">🌱 Chưa có dữ liệu học tập công khai. Hãy đăng nhập và làm bài đầu tiên để chiếm ngay vị trí <strong>Top 1 nhận gói Free vĩnh viễn</strong>!</li>';
      } else {
        studyListEl.innerHTML = ranked.topStudy.slice(0, MAX_ROWS).map(function (r, idx) {
          var isTop1 = idx === 0;
          var isMe = Boolean(myUid && r.uid === myUid);
          var rankLabel = idx === 0 ? "👑" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : "#" + (idx + 1);
          var prizeChip = isTop1
            ? (r.top1PrizeGranted
                ? '<span class="lms-b-chip gold">✓ Đã nhận quà Free VV</span>'
                : '<span class="lms-b-chip gold">🎁 Đang giữ Top 1 · Free VV</span>')
            : "";
          var streakTxt = (Number(r.streakDays) || 0) > 0
            ? '<span class="lms-b-chip fire">🔥 Chuỗi ' + (Number(r.streakDays) || 0) + " ngày</span>"
            : '<span class="lms-b-chip">📅 ' + (Number(r.activeDays) || 1) + " ngày học</span>";
          var visits = Math.max(1, Number(r.visitCount) || Number(r.activeDays) || 1);
          return (
            '<li class="lms-board-row' + (isTop1 ? " top1" : "") + (isMe ? " is-me" : "") + '">' +
              '<span class="lms-b-rank" aria-label="Hạng ' + (idx + 1) + '">' + rankLabel + "</span>" +
              renderAvatar(r) +
              '<div class="lms-b-main">' +
                '<div class="lms-b-name-line">' +
                  '<span class="lms-b-name">' + esc(safeName(r)) + "</span>" +
                  (isMe ? '<span class="lms-b-me-tag">Bạn</span>' : "") +
                "</div>" +
                '<div class="lms-b-sub">' + (Number(r.totalMastered) || 0) + " mục đã học · " + visits + " lượt vào web</div>" +
                '<div class="lms-b-chips">' + streakTxt + prizeChip + "</div>" +
              "</div>" +
              '<div class="lms-b-metric">' +
                '<span class="lms-b-score">' + (Number(r.studyPoints) || 0).toLocaleString("vi-VN") + "</span>" +
                '<span class="lms-b-unit">điểm chăm</span>' +
              "</div>" +
            "</li>"
          );
        }).join("");
      }
    }
    if (studyFootEl) {
      var myRankIdx = myUid ? ranked.topStudy.findIndex(function (r) { return r.uid === myUid; }) : -1;
      if (myRankIdx === 0) {
        studyFootEl.innerHTML = "👑 <strong>Chúc mừng bạn đang giữ TOP 1!</strong> Duy trì chuỗi học đều mỗi ngày để nhận <strong>1 gói tài liệu FREE vĩnh viễn</strong>.";
      } else if (myRankIdx > 0) {
        var top1 = ranked.topStudy[0];
        var me = ranked.topStudy[myRankIdx];
        var gap = Math.max(1, ((Number(top1.streakDays) || 0) * 60 + (Number(top1.activeDays) || 0) * 20 + (Number(top1.studyPoints) || 0)) -
          ((Number(me.streakDays) || 0) * 60 + (Number(me.activeDays) || 0) * 20 + (Number(me.studyPoints) || 0)));
        studyFootEl.innerHTML = "🎯 Bạn đang hạng <strong>#" + (myRankIdx + 1) + "</strong> · Học thêm mỗi ngày để vượt Top 1 (cách " + gap.toLocaleString("vi-VN") + " điểm đua).";
      } else {
        studyFootEl.innerHTML = "🔥 Duy trì chuỗi ngày học + làm Quiz/Listening/Từ vựng để giữ <strong>TOP 1 nhận gói tài liệu FREE vĩnh viễn</strong>.";
      }
    }

    // 2. Fun Sleepers Board ("Chẳng bao giờ vào học")
    var sleepListEl = document.getElementById("board-sleepers-list");
    var sleepCntEl = document.getElementById("board-sleepers-count");
    var sleepFootEl = document.getElementById("board-sleepers-foot");
    if (sleepCntEl) sleepCntEl.textContent = ranked.sleepers.length + " người";
    if (sleepListEl) {
      if (!ranked.sleepers.length) {
        sleepListEl.innerHTML = '<li class="lms-board-empty">🎉 Quá đỉnh! Hiện không có ai nằm trong Hội Ngủ Đông — tất cả đều đã bắt đầu học!</li>';
      } else {
        var sleepIcons = ["🛌", "🦥", "🧊", "💤"];
        sleepListEl.innerHTML = ranked.sleepers.slice(0, MAX_ROWS).map(function (r, idx) {
          var isMe = Boolean(myUid && r.uid === myUid);
          var ico = sleepIcons[Math.min(idx, sleepIcons.length - 1)];
          var idleD = daysSince(r.lastStudyMs || r.lastSeenMs || r.firstSeenMs);
          var visits = Math.max(1, Number(r.visitCount) || 1);
          return (
            '<li class="lms-board-row' + (isMe ? " is-me" : "") + '">' +
              '<span class="lms-b-rank" aria-hidden="true">' + ico + "</span>" +
              renderAvatar(r) +
              '<div class="lms-b-main">' +
                '<div class="lms-b-name-line">' +
                  '<span class="lms-b-name">' + esc(safeName(r)) + "</span>" +
                  (isMe ? '<span class="lms-b-me-tag">Bạn</span>' : "") +
                "</div>" +
                '<div class="lms-b-sub">Vào web ' + visits + " lần · Ghé cuối: " + esc(formatAgo(r.lastSeenMs || r.firstSeenMs)) + "</div>" +
                '<div class="lms-b-chips"><span class="lms-b-chip sleep">' + esc(sleepTagFor(r)) + "</span></div>" +
              "</div>" +
              '<div class="lms-b-metric">' +
                '<span class="lms-b-score">' + (idleD > 0 ? idleD + "n" : "0%") + "</span>" +
                '<span class="lms-b-unit">chưa học</span>' +
              "</div>" +
            "</li>"
          );
        }).join("");
      }
    }
    if (sleepFootEl) {
      sleepFootEl.innerHTML = "😄 Bảng vui nhắc nhẹ: Chỉ cần làm vài câu trắc nghiệm hoặc thuộc 1 từ mới là tên bạn <strong>tự thoát khỏi Hội Ngủ Đông</strong> ngay!";
    }

    // 3. Screenshot & Screen-Recording Watchlist Board
    var capListEl = document.getElementById("board-captures-list");
    var capCntEl = document.getElementById("board-captures-count");
    var capFootEl = document.getElementById("board-captures-foot");
    if (capCntEl) capCntEl.textContent = ranked.captures.length + " người";
    if (capListEl) {
      if (!ranked.captures.length) {
        capListEl.innerHTML = '<li class="lms-board-empty">✨ Rất văn minh! Chưa ghi nhận tài khoản nào chụp ảnh hay quay màn hình tài liệu học thuật.</li>';
      } else {
        capListEl.innerHTML = ranked.captures.slice(0, MAX_ROWS).map(function (r, idx) {
          var isMe = Boolean(myUid && r.uid === myUid);
          var rec = Number(r.captureRecordCount) || 0;
          var shot = Number(r.captureShotCount) || 0;
          var prt = Number(r.capturePrintCount) || 0;
          var chips = [];
          if (rec > 0) chips.push('<span class="lms-b-chip danger">🎥 Quay: ' + rec + "</span>");
          if (shot > 0) chips.push('<span class="lms-b-chip danger">📸 Chụp: ' + shot + "</span>");
          if (prt > 0) chips.push('<span class="lms-b-chip">🖨 In/Lưu: ' + prt + "</span>");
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
                '<span class="lms-b-score">' + (Number(r.captureCount) || 0) + "</span>" +
                '<span class="lms-b-unit">lần chụp/quay</span>' +
              "</div>" +
            "</li>"
          );
        }).join("");
      }
    }
    if (capFootEl) {
      capFootEl.innerHTML = "🔒 Chỉ hiển thị tên tài khoản (ẩn hoàn toàn Gmail). Số lần chụp/quay được lưu đồng bộ và chỉ Admin mới có quyền xóa.";
    }
  }

  async function loadLiveBoards() {
    var api = window.KETAuth;
    var params = new URLSearchParams(location.search || "");
    if (!api || !api.configured || params.get("demo_boards") === "1") {
      state.demo = true;
      state.loading = false;
      state.error = "";
      state.rows = buildDemoRows();
      state.lastUpdatedMs = Date.now();
      renderBoards();
      return;
    }
    if (!api._fb) {
      state.loading = true;
      renderBoards();
      return;
    }
    state.loading = true;
    state.demo = false;
    state.error = "";
    renderBoards();
    try {
      var fs = api._fb.fsMod;
      var db = api._fb.db;
      var snap = await fs.getDocs(fs.collection(db, "leaderboard_public"));
      var list = [];
      snap.forEach(function (ds) {
        var d = ds.data() || {};
        d.uid = d.uid || ds.id;
        list.push(d);
      });
      state.rows = list;
      state.lastUpdatedMs = Date.now();
      state.loading = false;
      renderBoards();
    } catch (_err) {
      state.loading = false;
      state.error = "Chờ Admin cập nhật Firestore Rules cho bảng xếp hạng";
      renderBoards();
    }
  }

  function init() {
    var btn = document.getElementById("btn-boards-refresh");
    if (btn) {
      btn.addEventListener("click", function () {
        loadLiveBoards();
      });
    }
    document.addEventListener("ket-auth-ready", loadLiveBoards);
    document.addEventListener("ket-auth-user", function () {
      if (state.rows.length) renderBoards();
      else loadLiveBoards();
    });
    document.addEventListener("ket-auth-synced", function () {
      if (!state.demo) loadLiveBoards();
    });
    loadLiveBoards();

    // Auto-refresh public boards every 2 minutes while tab is visible
    setInterval(function () {
      if (!document.hidden && !state.demo && window.KETAuth && window.KETAuth._fb) {
        loadLiveBoards();
      }
    }, 120000);
  }

  window.LMSLeaderboards = {
    refresh: loadLiveBoards,
    getState: function () {
      return {
        demo: state.demo,
        count: state.rows.length,
        ranked: computeRankings(state.rows),
        lastUpdatedMs: state.lastUpdatedMs
      };
    },
    setDemoRows: function (rows) {
      state.demo = true;
      state.rows = Array.isArray(rows) ? rows : [];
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
