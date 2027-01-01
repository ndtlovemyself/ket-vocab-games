/*
 * LMS Của NDT — Private Personal Study Packs Hub (personal-hub/app.js)
 * Security model:
 *   - Enforced server-side by Firestore Rules on `personal_packs/{packId}` and `personal_requests/{reqId}`
 *   - Enforced client-side: strict ownerEmail/ownerUid check before rendering ANY pack content
 *   - Demo mode (?demo=1&as=owner|other) ONLY active when !KETAuth.configured
 */
(function () {
  "use strict";

  var root = document.getElementById("ph-root");
  if (!root) return;

  var ZALO_GROUP = "https://zalo.me/g/nk7upmyfxtf8oxzushj1";
  var DRAFT_KEY = "lms_personal_req_draft_v1";
  var FREE_USED_KEY = "lms_ph_req_free_used_v1";
  var IDB_NAME = "lms_personal_draft_files_v1";
  var IDB_STORE = "files";
  var MAX_FILES_FREE = 2;
  var MAX_FILES_VIP = 8;
  var MAX_FILE_BYTES = 8 * 1024 * 1024;
  var MAX_TOTAL_BYTES = 12 * 1024 * 1024;
  var ALLOWED_EXT_RE = /\.(pdf|doc|docx|ppt|pptx|xls|xlsx|txt|md|csv|png|jpg|jpeg|webp)$/i;
  var LETTERS = ["A", "B", "C", "D"];

  var pw = (window.LMSCoursePaywall && typeof window.LMSCoursePaywall.create === "function")
    ? window.LMSCoursePaywall.create({
        productKey: "personal_hub",
        entitlementFlag: "personalHub",
        refScope: "personal_hub",
        txPrefix: "BAICANHAN",
        priceVnd: 50000,
        title: "Đặt Làm Tài Liệu & Bài Cá Nhân Hóa",
        productLabel: "Đặt Làm Bài Cá Nhân Hóa (50k)",
        priceReasonHtml: "Mở khóa <strong>Đặt Làm Tài Liệu &amp; Bài Cá Nhân Hóa</strong> trọn đời: đính kèm <strong>nhiều tệp gửi thẳng về Gmail Admin</strong> (tối đa 8 tệp/lần) và gửi yêu cầu không giới hạn."
      })
    : {
        getPrice: function () { return 50000; },
        formatVnd: function (n) { return Math.round(Number(n) || 50000).toLocaleString("vi-VN") + "đ"; },
        isUnlocked: function () { return false; },
        onChange: function () {},
        openUpgradeModal: function () {},
        refresh: function () { return Promise.resolve(); }
      };

  function getPriceStr() { return pw.formatVnd(pw.getPrice ? pw.getPrice() : 50000); }
  function formatFileSize(bytes) {
    var b = Number(bytes) || 0;
    if (b >= 1024 * 1024) return (b / (1024 * 1024)).toFixed(1) + " MB";
    return Math.max(1, Math.round(b / 1024)) + " KB";
  }
  function readLocalFreeUsed() {
    try { return Math.max(0, parseInt(localStorage.getItem(FREE_USED_KEY) || "0", 10) || 0); } catch (_e) { return 0; }
  }
  function fileToBase64(file) {
    return new Promise(function (resolve, reject) {
      var fr = new FileReader();
      fr.onload = function () {
        var res = String(fr.result || "");
        var comma = res.indexOf(",");
        resolve(comma >= 0 ? res.slice(comma + 1) : res);
      };
      fr.onerror = function () { reject(new Error("Không đọc được tệp " + file.name)); };
      fr.readAsDataURL(file);
    });
  }
  function popDraftFilesFromIdb() {
    return new Promise(function (resolve) {
      if (typeof indexedDB === "undefined") { resolve([]); return; }
      try {
        var req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = function () {
          var db = req.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
        };
        req.onsuccess = function () {
          try {
            var db = req.result;
            var tx = db.transaction(IDB_STORE, "readwrite");
            var st = tx.objectStore(IDB_STORE);
            var getReq = st.get("handoff");
            getReq.onsuccess = function () {
              var out = Array.isArray(getReq.result) ? getReq.result : [];
              try { st.delete("handoff"); } catch (_e) {}
              try { db.close(); } catch (_e) {}
              resolve(out);
            };
            getReq.onerror = function () { try { db.close(); } catch (_e) {} resolve([]); };
          } catch (_e) { resolve([]); }
        };
        req.onerror = function () { resolve([]); };
      } catch (_e) { resolve([]); }
    });
  }

  var params = new URLSearchParams(window.location.search || "");
  var targetPackId = (params.get("id") || "").trim();
  var demoFlag = params.get("demo") === "1";
  var demoRole = (params.get("as") || "owner").toLowerCase();
  var initTab = params.get("tab") || "packs";

  var DEMO_PACKS = [
    {
      id: "pack-demo-triet",
      title: "Bộ ôn cấp tốc Triết học Mác – Lênin (Cá nhân hóa)",
      subject: "Triết học Mác – Lênin",
      ownerEmail: "minhanh@gmail.com",
      ownerUid: "demo-uid-owner",
      active: true,
      note: "Dành riêng cho Minh Anh ôn thi giữa kỳ mục tiêu 9,0đ.",
      studyNotes: [
        {
          title: "Trục ôn tập ưu tiên trong 3 ngày cuối",
          body: "Ngày 1: Vật chất – Ý thức & 2 nguyên lý.\nNgày 2: 3 quy luật cơ bản (Lượng–Chất, Mâu thuẫn, Phủ định của phủ định).\nNgày 3: Luyện 3 dạng bài bổ trợ tự luận + thi thử 1 đề bấm giờ."
        }
      ],
      mcqs: [
        {
          id: "dm-q1",
          q: "Theo V.I.Lênin, thuộc tính chung nhất của vật chất là gì?",
          options: ["Tồn tại khách quan (thực tại khách quan)", "Có khối lượng", "Nhìn thấy được", "Có thể cân đo"],
          answer: 0,
          explain: "Thuộc tính cơ bản nhất phân biệt vật chất với ý thức là thực tại khách quan, tồn tại độc lập với ý thức con người."
        },
        {
          id: "dm-q2",
          q: "Quy luật nào vạch ra nguồn gốc và động lực của mọi sự vận động, phát triển?",
          options: ["Quy luật Lượng – Chất", "Quy luật Mâu thuẫn", "Quy luật Phủ định của phủ định", "Quy luật giá trị"],
          answer: 1,
          explain: "Quy luật thống nhất và đấu tranh của các mặt đối lập (Mâu thuẫn) là hạt nhân của phép biện chứng, chỉ ra nguồn gốc và động lực phát triển."
        }
      ],
      essays: [
        {
          id: "dm-e1",
          ch: 2,
          tag: "Ưu tiên số 1",
          title: "Phân tích mối quan hệ biện chứng giữa vật chất và ý thức",
          content: "I. Khái niệm / Mở bài\n- Vật chất là thực tại khách quan được đem lại cho con người trong cảm giác.\n- Ý thức là hình ảnh chủ quan của thế giới khách quan, mang tính năng động sáng tạo.\nII. Vai trò quyết định của vật chất đối với ý thức\n- Nguồn gốc: Vật chất sinh ra ý thức.\n- Nội dung: Ý thức phản ánh thế giới vật chất.\n- Bản chất và sự biến đổi: Điều kiện vật chất đổi thì ý thức đổi theo.\nIII. Tính độc lập tương đối và tác động trở lại của ý thức\n- Ý thức có thể thúc đẩy hoặc kìm hãm hiện thực.\n- Tác động lại luôn phải thông qua hoạt động thực tiễn của con người.\nIV. Ý nghĩa phương pháp luận\n- Tôn trọng quy luật khách quan, xuất phát từ thực tế.\n- Phát huy tính năng động chủ quan, chống thụ động và duy ý chí.",
          memoryTip: {
            formula: "VC quyết định 4 mặt ↔ Ý thức tác động qua Thực tiễn",
            hook: "Bám 4 phần Mở – VC quyết định – YT tác động lại – Ý nghĩa kép (Tôn trọng khách quan + Năng động chủ quan).",
            trap: "Đừng viết ý thức tự thay đổi vật chất trực tiếp — phải có cầu nối thực tiễn."
          }
        }
      ]
    }
  ];

  var DEMO_REQS = [
    {
      id: "req-demo-1",
      uid: "demo-uid-owner",
      email: "minhanh@gmail.com",
      subject: "Triết học Mác – Lênin",
      targetScore: "9-10",
      examDate: "2027-01-12",
      format: "Hỗn hợp (TN + Tự luận)",
      syllabusText: "Chương 2: Vật chất và ý thức, 3 quy luật phép biện chứng.",
      status: "done",
      packId: "pack-demo-triet"
    }
  ];

  var state = {
    loading: true,
    isDemo: false,
    user: null,
    isAdmin: false,
    tab: initTab === "request" ? "request" : "packs", // packs | request | play
    packs: [],
    requests: [],
    activePack: null,
    accessDenied: false,
    deniedReason: "",
    playTab: "notes", // notes | mcqs | essays
    essayDrillMode: "outline",
    essayDrillFocusId: null,
    mcqIdx: 0,
    mcqAnswers: {},
    mcqRevealed: {},
    reqMsg: null,
    attachedFiles: [], // raw File objects
    reqDraft: null,    // { subject, targetScore, examDate, format, syllabusText, note }
    cloudFreeUsed: 0
  };

  function isRequestUnlocked() {
    return Boolean((pw.isUnlocked && pw.isUnlocked()) || (state.isDemo && state.isAdmin));
  }
  function getMaxFiles() {
    return isRequestUnlocked() ? MAX_FILES_VIP : MAX_FILES_FREE;
  }
  function getRequestFreeUsed() {
    if (state.isDemo && demoRole === "fresh") return state.requests.length;
    return Math.max(state.requests.length, state.cloudFreeUsed, readLocalFreeUsed());
  }
  function totalAttachedBytes() {
    return state.attachedFiles.reduce(function (s, f) { return s + (Number(f && f.size) || 0); }, 0);
  }
  function markReqFreeUsed() {
    if (state.isDemo) return;
    try { localStorage.setItem(FREE_USED_KEY, "1"); } catch (_e) {}
    state.cloudFreeUsed = Math.max(state.cloudFreeUsed, 1);
    var api = window.KETAuth;
    if (api && api.configured && api.getUser && api.getUser() && api._fb && api._fb.db) {
      var u = api.getUser();
      api._fb.fsMod.setDoc(api._fb.fsMod.doc(api._fb.db, "users", u.uid), { personalReqFreeUsed: 1 }, { merge: true }).catch(function () {});
    }
  }
  function captureReqDraftFromDom() {
    var s = document.getElementById("ph-req-subject");
    if (!s) return;
    state.reqDraft = {
      subject: s.value,
      targetScore: (document.getElementById("ph-req-target") || {}).value || "7-8",
      examDate: (document.getElementById("ph-req-date") || {}).value || "",
      format: (document.getElementById("ph-req-format") || {}).value || "Hỗn hợp (TN + Tự luận)",
      syllabusText: (document.getElementById("ph-req-syllabus") || {}).value || "",
      note: (document.getElementById("ph-req-note") || {}).value || ""
    };
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isRealFirebase() {
    return Boolean(window.KETAuth && window.KETAuth.configured);
  }

  function getDraft() {
    try {
      var raw = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || "null");
      if (raw && typeof raw === "object") return raw;
    } catch (_e) {}
    return null;
  }

  function clearDraft() {
    try { sessionStorage.removeItem(DRAFT_KEY); } catch (_e) {}
  }

  function canAccessPack(pack, user, isAdmin) {
    if (!pack || !user) return false;
    if (isAdmin) return true;
    if (pack.active === false) return false;
    var emailLower = String(user.email || "").trim().toLowerCase();
    var ownerEmail = String(pack.ownerEmail || "").trim().toLowerCase();
    var ownerUid = String(pack.ownerUid || "").trim();
    return Boolean((ownerEmail && emailLower && ownerEmail === emailLower) || (ownerUid && user.uid && ownerUid === user.uid));
  }

  async function waitForAuthReady() {
    if (isRealFirebase()) {
      for (var i = 0; i < 40; i++) {
        var st = window.KETAuth.getAuthState ? window.KETAuth.getAuthState() : { settled: true };
        if (st && st.settled) break;
        await new Promise(function (r) { setTimeout(r, 120); });
      }
      var u = window.KETAuth.getUser();
      state.user = u || null;
      state.isAdmin = Boolean(u && window.KETAuth.isAdmin(u));
      state.isDemo = false;
      return;
    }
    if (demoFlag) {
      state.isDemo = true;
      if (demoRole === "other") {
        state.user = { uid: "demo-uid-other", email: "nguoila@gmail.com", displayName: "Người dùng khác (Demo)" };
        state.isAdmin = false;
      } else if (demoRole === "admin") {
        state.user = { uid: "demo-uid-admin", email: "nguyenducthinh1128@gmail.com", displayName: "Admin (Demo)" };
        state.isAdmin = true;
      } else if (demoRole === "fresh") {
        state.user = { uid: "demo-uid-fresh", email: "tanbinh@gmail.com", displayName: "Tân binh (Demo)" };
        state.isAdmin = false;
      } else {
        state.user = { uid: "demo-uid-owner", email: "minhanh@gmail.com", displayName: "Minh Anh (Demo)" };
        state.isAdmin = false;
      }
      return;
    }
    state.user = null;
    state.isAdmin = false;
  }

  var NOTIFY_CFG_CACHE_KEY = "lms_notify_pub_cfg_v1";
  var FALLBACK_NOTIFY_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbybtOQ2N6U6XVZo0kjj-EV-wRxXVITgEp3AIrmOii_IYzjus97r9tUH4MQXsars6dIYVw/exec";

  function applyFallbackNotifyConfig() {
    var applied = false;
    try {
      var raw = localStorage.getItem(NOTIFY_CFG_CACHE_KEY);
      if (raw) {
        window.KETOrderNotify.setConfigFromPayment(JSON.parse(raw));
        applied = true;
      }
    } catch (_e) {}
    if (!applied && isRealFirebase()) {
      window.KETOrderNotify.setConfigFromPayment({
        notifyEnabled: true,
        notifyWebhookUrl: FALLBACK_NOTIFY_WEBHOOK_URL
      });
    }
  }

  function syncNotifyConfig(db, fs) {
    if (!window.KETOrderNotify || typeof window.KETOrderNotify.setConfigFromPayment !== "function") {
      return Promise.resolve();
    }
    var timer = null;
    var timeoutP = new Promise(function (_resolve, reject) {
      timer = setTimeout(function () { reject(new Error("notify_cfg_timeout")); }, 4000);
    });
    var readP = (window.KETAuth && typeof window.KETAuth.getPaymentConfig === "function")
      ? window.KETAuth.getPaymentConfig().then(function (res) {
          return res && res.exists ? { exists: function () { return true; }, data: function () { return res.data || {}; } } : { exists: function () { return false; }, data: function () { return {}; } };
        })
      : fs.getDoc(fs.doc(db, "config", "payment"));
    return Promise.race([readP, timeoutP]).then(function (snap) {
      if (timer) { clearTimeout(timer); timer = null; }
      if (snap && snap.exists()) {
        var d = snap.data() || {};
        window.KETOrderNotify.setConfigFromPayment(d);
        try {
          localStorage.setItem(NOTIFY_CFG_CACHE_KEY, JSON.stringify({
            notifyEnabled: Boolean(d.notifyEnabled),
            notifyWebhookUrl: String(d.notifyWebhookUrl || "")
          }));
        } catch (_e) {}
      } else {
        applyFallbackNotifyConfig();
      }
    }).catch(function () {
      if (timer) { clearTimeout(timer); timer = null; }
      applyFallbackNotifyConfig();
    });
  }

  async function loadData() {
    state.loading = true;
    state.accessDenied = false;
    state.deniedReason = "";
    state.activePack = null;
    render();

    await waitForAuthReady();

    if (!state.user) {
      state.loading = false;
      render();
      return;
    }

    if (state.isDemo) {
      state.packs = DEMO_PACKS.filter(function (p) { return canAccessPack(p, state.user, state.isAdmin); });
      state.requests = DEMO_REQS.filter(function (r) { return state.isAdmin || r.uid === state.user.uid; });
      if (targetPackId) {
        var found = DEMO_PACKS.find(function (p) { return p.id === targetPackId; });
        if (found && canAccessPack(found, state.user, state.isAdmin)) {
          state.activePack = found;
          state.tab = "play";
          pickDefaultPlayTab(found);
        } else {
          state.accessDenied = true;
          state.deniedReason = found
            ? "Bài ôn cá nhân hóa này được khóa độc quyền cho một tài khoản khác."
            : "Không tìm thấy bài ôn này hoặc tài khoản của bạn không có quyền mở.";
        }
      }
      if (params.get("fromPlanner") === "1") await restoreHandoffFiles();
      state.loading = false;
      render();
      return;
    }

    // Live Firestore
    var api = window.KETAuth;
    if (!api || !api._fb || !api._fb.db) {
      state.loading = false;
      render();
      return;
    }
    var db = api._fb.db;
    var fs = api._fb.fsMod;
    var emailLower = String(state.user.email || "").trim().toLowerCase();

    if (targetPackId) {
      await Promise.all([
        syncNotifyConfig(db, fs),
        pw.refresh ? pw.refresh().catch(function () {}) : Promise.resolve()
      ]);
      try {
        var ds = await fs.getDoc(fs.doc(db, "personal_packs", targetPackId));
        if (!ds.exists()) {
          state.accessDenied = true;
          state.deniedReason = "Bài ôn không tồn tại hoặc tài khoản của bạn không có quyền truy cập.";
        } else {
          var p = Object.assign({ id: ds.id }, ds.data() || {});
          if (canAccessPack(p, state.user, state.isAdmin)) {
            state.activePack = p;
            state.tab = "play";
            pickDefaultPlayTab(p);
          } else {
            state.accessDenied = true;
            state.deniedReason = "Bài ôn này được khóa độc quyền cho một học viên khác.";
          }
        }
      } catch (_err) {
        state.accessDenied = true;
        state.deniedReason = "Tài khoản " + state.user.email + " không được cấp quyền truy cập bài ôn cá nhân này (Firestore Rules chặn cứng).";
      }
      state.loading = false;
      render();
      return;
    }

    try {
      var pQuery = state.isAdmin
        ? fs.collection(db, "personal_packs")
        : fs.query(
            fs.collection(db, "personal_packs"),
            fs.where("ownerEmail", "==", emailLower),
            fs.where("active", "==", true)
          );
      var rQuery = state.isAdmin
        ? fs.collection(db, "personal_requests")
        : fs.query(fs.collection(db, "personal_requests"), fs.where("uid", "==", state.user.uid));

      var res = await Promise.all([
        fs.getDocs(pQuery).catch(function () { return { docs: [] }; }),
        fs.getDocs(rQuery).catch(function () { return { docs: [] }; }),
        syncNotifyConfig(db, fs),
        pw.refresh ? pw.refresh().catch(function () {}) : Promise.resolve(),
        fs.getDoc(fs.doc(db, "users", state.user.uid)).catch(function () { return null; })
      ]);
      state.packs = res[0].docs.map(function (d) { return Object.assign({ id: d.id }, d.data() || {}); });
      state.requests = res[1].docs.map(function (d) { return Object.assign({ id: d.id }, d.data() || {}); });
      var uSnap = res[4];
      if (uSnap && uSnap.exists && uSnap.exists()) {
        var ud = uSnap.data() || {};
        if (Number(ud.personalReqFreeUsed) > 0) state.cloudFreeUsed = Number(ud.personalReqFreeUsed);
      }
      if (params.get("fromPlanner") === "1") await restoreHandoffFiles();
    } catch (_e) {
      state.packs = [];
      state.requests = [];
    }
    state.loading = false;
    render();
  }

  function pickDefaultPlayTab(pack) {
    if (Array.isArray(pack.studyNotes) && pack.studyNotes.length) state.playTab = "notes";
    else if (Array.isArray(pack.mcqs) && pack.mcqs.length) state.playTab = "mcqs";
    else state.playTab = "essays";
    state.essayDrillMode = "outline";
    state.essayDrillFocusId = null;
    state.mcqIdx = 0;
    state.mcqAnswers = {};
    state.mcqRevealed = {};
  }

  function renderTopbar() {
    var userBadge = state.user
      ? '<span class="ph-pill ok">👤 ' + esc(state.user.email) + (state.isAdmin ? " · Admin" : "") + '</span>'
      : '';
    return '<header class="ph-topbar">' +
      '<div class="ph-brand">' +
        '<a class="ph-btn sm" href="../index.html">← Trang chủ LMS</a>' +
        '<strong>🔒 Bài Ôn Cá Nhân Hóa</strong>' +
      '</div>' +
      '<div class="ph-actions">' +
        userBadge +
        '<button type="button" class="lms-theme-btn" data-lms-theme-toggle data-compact>🌙 Tối</button>' +
        '<a class="ph-btn sm" href="../study-planner/">🗓 Lộ trình đề cương</a>' +
        '<a class="ph-btn sm zalo" href="' + esc(ZALO_GROUP) + '" target="_blank" rel="noopener noreferrer">Nhóm Zalo</a>' +
      '</div>' +
    '</header>';
  }

  function renderSignInWall() {
    var demoLinkHtml = !isRealFirebase()
      ? '<div style="margin-top:14px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">' +
          '<a class="ph-btn primary" href="./?demo=1&amp;as=owner&amp;id=pack-demo-triet">👁 Xem thử Chủ sở hữu</a>' +
          '<a class="ph-btn" href="./?demo=1&amp;as=other&amp;id=pack-demo-triet">🚫 Xem thử Người lạ bị chặn</a>' +
        '</div>'
      : '';
    return '<section class="ph-hero" style="text-align:center;max-width:600px;margin:28px auto;">' +
      '<span class="ph-kicker">Khóa độc quyền theo tài khoản</span>' +
      '<h1>Đăng nhập để mở Bài Ôn Cá Nhân Hóa</h1>' +
      '<p>Mỗi bộ bài cá nhân hóa được khóa cứng theo <strong>đúng Gmail học viên</strong> bằng Firestore Security Rules. Người khác không thể xem hay vào ôn được.</p>' +
      '<div style="margin-top:18px;display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">' +
        (isRealFirebase()
          ? '<button type="button" class="ph-btn primary" id="ph-btn-signin">🔐 Đăng nhập bằng Google</button>'
          : '') +
        '<a class="ph-btn" href="../index.html">← Về LMS Của NDT</a>' +
      '</div>' +
      demoLinkHtml +
    '</section>';
  }

  function renderDenied() {
    return '<section class="ph-denied" id="ph-access-denied">' +
      '<div class="ph-denied-ico" aria-hidden="true">🚫</div>' +
      '<h2>Truy cập bị từ chối</h2>' +
      '<p>' + esc(state.deniedReason || "Bài ôn cá nhân hóa này được khóa độc quyền cho chủ sở hữu.") + '</p>' +
      '<p style="font-size:.86rem;color:var(--ph-muted);">Tài khoản hiện tại: <strong>' + esc(state.user ? state.user.email : "Chưa đăng nhập") + '</strong> không có quyền xem tên bài hay nội dung bên trong.</p>' +
      '<div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:16px;">' +
        '<a class="ph-btn primary" href="./">← Xem bài cá nhân của tôi</a>' +
        '<a class="ph-btn" href="./?tab=request">📩 Đặt làm bài cá nhân</a>' +
      '</div>' +
    '</section>';
  }

  function renderPacksList() {
    var cards = state.packs.map(function (p) {
      var nNotes = Array.isArray(p.studyNotes) ? p.studyNotes.length : 0;
      var nMcq = Array.isArray(p.mcqs) ? p.mcqs.length : 0;
      var nEssay = Array.isArray(p.essays) ? p.essays.length : 0;
      var href = "./?id=" + encodeURIComponent(p.id) + (state.isDemo ? ("&demo=1&as=" + encodeURIComponent(demoRole)) : "");
      return '<article class="ph-pack-card">' +
        '<div class="ph-pack-meta">' +
          '<span class="ph-pill ok">🔒 Độc quyền</span>' +
          '<span class="ph-pill">' + esc(p.subject || "Tổng hợp") + '</span>' +
          (p.active === false ? '<span class="ph-pill err">Đã khóa</span>' : '') +
        '</div>' +
        '<h3>' + esc(p.title || p.id) + '</h3>' +
        '<div style="font-size:.82rem;color:var(--ph-muted);">Chủ sở hữu: <strong>' + esc(p.ownerEmail || "—") + '</strong></div>' +
        '<div style="font-size:.82rem;color:var(--ph-muted);">' + nNotes + ' tài liệu · ' + nMcq + ' trắc nghiệm · ' + nEssay + ' tự luận + 3 dạng bài bổ trợ</div>' +
        (p.note ? '<div style="font-size:.82rem;">' + esc(p.note) + '</div>' : '') +
        '<div style="margin-top:auto;"><a class="ph-btn primary" href="' + href + '">▶ Vào ôn bài riêng</a></div>' +
      '</article>';
    }).join("");

    return '<section class="ph-card">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">' +
        '<div><h2 style="margin:0;font-size:1.15rem;">' + (state.isAdmin ? "👑 Tất cả Bài ôn cá nhân (Chế độ Admin)" : "📚 Bài ôn cá nhân của bạn") + '</h2>' +
        '<div style="font-size:.83rem;color:var(--ph-muted);">Chỉ tài khoản được gán quyền mới có thể mở từng bài.</div></div>' +
        '<button type="button" class="ph-btn amber" data-ph-tab="request">📩 Đặt làm bài mới</button>' +
      '</div>' +
      (cards
        ? '<div class="ph-grid">' + cards + '</div>'
        : '<div style="padding:18px;border-radius:12px;background:var(--ph-soft);color:var(--ph-muted);font-size:.9rem;">Chưa có bài ôn cá nhân nào được cấp cho <strong>' + esc(state.user.email) + '</strong>. Bấm <strong>📩 Đặt làm bài mới</strong> để gửi đề cương cho Admin biên soạn riêng cho bạn!</div>') +
    '</section>';
  }

  async function restoreHandoffFiles() {
    var carried = await popDraftFilesFromIdb();
    if (!carried.length) return;
    var maxF = getMaxFiles();
    var added = 0;
    for (var i = 0; i < carried.length && state.attachedFiles.length < maxF; i++) {
      var f = carried[i];
      if (!f || !ALLOWED_EXT_RE.test(f.name || "")) continue;
      if (f.size > MAX_FILE_BYTES || totalAttachedBytes() + (f.size || 0) > MAX_TOTAL_BYTES) continue;
      state.attachedFiles.push(f);
      added++;
    }
    if (added > 0) {
      state.reqMsg = { type: "info", text: "📎 Đã chuyển sẵn " + added + " tệp từ công cụ Tạo Lộ Trình. Kiểm tra rồi bấm Gửi!" };
    }
  }

  function renderRequestPlanBanner() {
    var priceTxt = getPriceStr();
    if (isRequestUnlocked()) {
      return '<div class="ph-plan-banner vip"><span>✅ <strong>Đã mở khóa VIP Đặt Bài Cá Nhân:</strong> đính kèm tối đa ' + MAX_FILES_VIP + ' tệp (tổng ≤ 12 MB) gửi thẳng về Gmail Admin và không giới hạn số lần đặt.</span></div>';
    }
    if (getRequestFreeUsed() >= 1) {
      return '<div class="ph-plan-banner locked"><span>🔒 <strong>Đã hết 1 lượt đặt miễn phí.</strong> Mở khóa trọn đời <strong>' + esc(priceTxt) + '</strong> (Ví MoMo) để đặt không giới hạn &amp; đính kèm tới ' + MAX_FILES_VIP + ' tệp gửi thẳng Gmail Admin.</span><button type="button" class="ph-btn sm amber" data-ph-open-pw="1">🔓 Mở khóa ' + esc(priceTxt) + '</button></div>';
    }
    return '<div class="ph-plan-banner free"><span>🎁 <strong>Dùng thử miễn phí lần đầu (1 lượt · tối đa ' + MAX_FILES_FREE + ' tệp).</strong> Từ lần đặt thứ 2 hoặc gửi trên ' + MAX_FILES_FREE + ' tệp cần mở khóa <strong>' + esc(priceTxt) + '</strong>.</span><button type="button" class="ph-btn sm amber" data-ph-open-pw="1">🔓 Mở khóa ' + esc(priceTxt) + '</button></div>';
  }

  function renderRequestTab() {
    var draft = state.reqDraft || getDraft() || {};
    var maxFiles = getMaxFiles();
    var totalMb = (totalAttachedBytes() / (1024 * 1024)).toFixed(2);
    var statusMap = {
      pending: { lbl: "⏳ Chờ duyệt", cls: "amber" },
      doing: { lbl: "✍️ Đang soạn", cls: "" },
      done: { lbl: "✓ Đã hoàn thành", cls: "ok" }
    };
    var reqRows = state.requests.map(function (r) {
      var stMeta = statusMap[r.status] || statusMap.pending;
      var openHref = r.packId
        ? ("./?id=" + encodeURIComponent(r.packId) + (state.isDemo ? ("&demo=1&as=" + encodeURIComponent(demoRole)) : ""))
        : "";
      return '<div class="ph-req-row">' +
        '<div><strong>' + esc(r.subject || "Học phần") + '</strong> <span class="ph-pill ' + stMeta.cls + '">' + stMeta.lbl + '</span>' +
          '<div style="font-size:.78rem;color:var(--ph-muted);">Mục tiêu: ' + esc(r.targetScore || "7-8") + 'đ · Hình thức: ' + esc(r.format || "Hỗn hợp") + (r.examDate ? (" · Ngày thi: " + esc(r.examDate)) : "") + (r.attachedFileNames ? (" · 📎 " + esc(r.attachedFileNames)) : "") + '</div></div>' +
        (openHref ? '<a class="ph-btn sm primary" href="' + openHref + '">▶ Mở bài ôn</a>' : '') +
      '</div>';
    }).join("");

    return '<section class="ph-card">' +
      '<h2 style="margin:0 0 6px;font-size:1.15rem;">📩 Gửi yêu cầu làm Bài Ôn Cá Nhân Hóa</h2>' +
      '<p style="margin:0 0 12px;font-size:.86rem;color:var(--ph-muted);">Tệp gốc và đề cương được gửi <strong>trực tiếp về Gmail Admin</strong> (không gửi CTV). Sau khi soạn xong, bài sẽ khóa độc quyền cho Gmail <strong>' + esc(state.user.email) + '</strong>.</p>' +
      renderRequestPlanBanner() +
      (draft.subject && !state.reqDraft ? '<div class="ph-msg info" style="margin:0 0 12px;">✨ Đã tự động điền đề cương từ công cụ Tạo Lộ Trình! Bạn kiểm tra lại rồi bấm Gửi.</div>' : '') +
      '<form id="ph-req-form">' +
        '<div class="ph-form-grid">' +
          '<div class="ph-field"><label for="ph-req-subject">Tên môn học *</label><input id="ph-req-subject" class="ph-input" required maxlength="160" value="' + esc(draft.subject || "") + '" placeholder="VD: Kinh tế vi mô / Pháp luật đại cương" /></div>' +
          '<div class="ph-field"><label for="ph-req-target">Mục tiêu điểm</label><select id="ph-req-target" class="ph-select">' +
            '<option value="5-6"' + (draft.targetScore === "5-6" ? " selected" : "") + '>5–6đ (Qua môn an toàn)</option>' +
            '<option value="7-8"' + (!draft.targetScore || draft.targetScore === "7-8" ? " selected" : "") + '>7–8đ (Khá chắc tay)</option>' +
            '<option value="9-10"' + (draft.targetScore === "9-10" ? " selected" : "") + '>9–10đ (Giỏi / Xuất sắc)</option>' +
          '</select></div>' +
          '<div class="ph-field"><label for="ph-req-date">Ngày thi dự kiến</label><input id="ph-req-date" type="date" class="ph-input" value="' + esc(draft.examDate || "") + '" /></div>' +
          '<div class="ph-field"><label for="ph-req-format">Định dạng bài muốn làm</label><select id="ph-req-format" class="ph-select">' +
            '<option value="Hỗn hợp (TN + Tự luận)"' + (!draft.format || draft.format === "Hỗn hợp (TN + Tự luận)" ? " selected" : "") + '>Hỗn hợp (TN + Tự luận)</option>' +
            '<option value="Trắc nghiệm"' + (draft.format === "Trắc nghiệm" ? " selected" : "") + '>Chuyên Trắc nghiệm</option>' +
            '<option value="Tự luận"' + (draft.format === "Tự luận" ? " selected" : "") + '>Chuyên Tự luận + Bổ trợ</option>' +
          '</select></div>' +
          '<div class="ph-field full">' +
            '<label for="ph-req-files">Đính kèm nhiều tệp đề cương / giáo trình gửi thẳng về Gmail Admin (' + state.attachedFiles.length + '/' + maxFiles + ' tệp · ' + totalMb + ' MB / 12 MB)</label>' +
            '<div class="ph-file-drop">' +
              '<input id="ph-req-files" type="file" multiple accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.md,.csv,.png,.jpg,.jpeg,.webp" />' +
              '<span style="font-size:.76rem;color:var(--ph-muted);">Hỗ trợ PDF, Word, PPTX, Excel, ảnh, TXT (tối đa 8 MB/tệp). Các tệp đính kèm sẽ được gửi trực tiếp về Gmail Admin để soạn bài riêng cho bạn.</span>' +
            '</div>' +
            (state.attachedFiles.length
              ? '<div class="ph-file-list">' + state.attachedFiles.map(function (f, idx) {
                  return '<span class="ph-file-chip"><span class="ph-file-chip-name" title="' + esc(f.name) + '">📎 ' + esc(f.name) + '</span><span>(' + esc(formatFileSize(f.size)) + ')</span><button type="button" class="ph-file-rm" data-ph-rm-file="' + idx + '" aria-label="Gỡ tệp ' + esc(f.name) + '">✕</button></span>';
                }).join("") + '</div>'
              : '') +
          '</div>' +
          '<div class="ph-field full"><label for="ph-req-syllabus">Nội dung đề cương / danh sách chương cần ôn</label><textarea id="ph-req-syllabus" class="ph-textarea" data-allow-select="1" maxlength="25000" placeholder="Dán đề cương, câu hỏi trọng tâm hoặc ghi tóm tắt nếu đã đính kèm tệp phía trên...">' + esc(draft.syllabusText || "") + '</textarea></div>' +
          '<div class="ph-field full"><label for="ph-req-note">Ghi chú thêm (tùy chọn)</label><input id="ph-req-note" class="ph-input" maxlength="500" value="' + esc(draft.note || "") + '" placeholder="VD: Cần nhiều mẹo nhớ ngắn, ưu tiên phần tự luận Chương 2–3" /></div>' +
        '</div>' +
        '<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="submit" class="ph-btn primary">📤 Gửi yêu cầu &amp; tệp cho Admin</button>' +
          '<a class="ph-btn" href="../study-planner/">🗓 Tự tạo lộ trình trước</a>' +
        '</div>' +
      '</form>' +
      (state.reqMsg ? '<div class="ph-msg ' + esc(state.reqMsg.type) + '">' + esc(state.reqMsg.text) + '</div>' : '') +
    '</section>' +
    '<section class="ph-card">' +
      '<h3 style="margin:0 0 10px;">📋 Yêu cầu đã gửi (' + state.requests.length + ')</h3>' +
      (reqRows || '<div style="font-size:.86rem;color:var(--ph-muted);">Bạn chưa gửi yêu cầu nào.</div>') +
    '</section>';
  }

  function renderPackPlayer() {
    var p = state.activePack;
    var notes = Array.isArray(p.studyNotes) ? p.studyNotes : [];
    var mcqs = Array.isArray(p.mcqs) ? p.mcqs : [];
    var essays = Array.isArray(p.essays) ? p.essays : [];

    var body = "";
    if (state.playTab === "notes") {
      body = notes.length
        ? notes.map(function (n) {
            return '<div class="ph-note-item"><h4>' + esc(n.title || "Ghi chú trọng tâm") + '</h4><div>' + esc(n.body || "") + '</div></div>';
          }).join("")
        : '<div style="color:var(--ph-muted);">Bài ôn này chưa có mục tài liệu tóm tắt.</div>';
    } else if (state.playTab === "mcqs") {
      if (!mcqs.length) {
        body = '<div style="color:var(--ph-muted);">Bài ôn này chưa có câu trắc nghiệm.</div>';
      } else {
        var q = mcqs[state.mcqIdx] || mcqs[0];
        var chosen = state.mcqAnswers[state.mcqIdx];
        var rev = Boolean(state.mcqRevealed[state.mcqIdx]);
        var optsHtml = (q.options || []).map(function (o, oi) {
          var cls = "ph-opt";
          if (rev) {
            if (oi === Number(q.answer)) cls += " correct";
            else if (oi === chosen) cls += " wrong";
          } else if (oi === chosen) cls += " selected";
          return '<button type="button" class="' + cls + '" data-ph-opt="' + oi + '"' + (rev ? " disabled" : "") + '><strong>' + LETTERS[oi] + '.</strong><span>' + esc(o) + '</span></button>';
        }).join("");
        body = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:.84rem;font-weight:700;">' +
            '<span>Câu ' + (state.mcqIdx + 1) + ' / ' + mcqs.length + '</span>' +
            '<span class="ph-pill">Tự chấm ngay</span>' +
          '</div>' +
          '<div style="font-size:1rem;font-weight:700;margin-bottom:12px;">' + esc(q.q) + '</div>' +
          optsHtml +
          (rev && q.explain ? '<div class="ph-msg info"><strong>Giải thích:</strong> ' + esc(q.explain) + '</div>' : '') +
          '<div style="display:flex;justify-content:space-between;margin-top:12px;">' +
            '<button type="button" class="ph-btn sm" id="ph-q-prev"' + (state.mcqIdx === 0 ? " disabled" : "") + '>← Câu trước</button>' +
            '<button type="button" class="ph-btn sm primary" id="ph-q-next"' + (state.mcqIdx >= mcqs.length - 1 ? " disabled" : "") + '>Câu tiếp →</button>' +
          '</div>';
      }
    } else {
      var ED = window.LMSEssayDrills || null;
      var toolbar = ED && essays.length
        ? ED.renderToolbarHtml(state.essayDrillMode, {
            outline: essays.length,
            mnemonics: essays.length,
            cloze: essays.length,
            order: essays.length,
            match: essays.length
          })
        : "";
      if (!essays.length) {
        body = '<div style="color:var(--ph-muted);">Bài ôn này chưa có câu tự luận.</div>';
      } else if (ED && state.essayDrillMode !== "outline") {
        body = toolbar + '<div id="ph-essay-drill-mount"></div>';
      } else {
        body = toolbar + essays.map(function (it) {
          var mem = ED ? ED.renderMemoryCardHtml(it) : "";
          return '<details class="ph-acc" open><summary><span>' + (it.tag ? '<span class="ph-pill amber">' + esc(it.tag) + '</span> ' : '') + esc(it.title) + '</span><span class="ph-pill">Xem đáp án</span></summary><div class="ph-acc-body">' + esc(it.content) + mem + '</div></details>';
        }).join("");
      }
    }

    return '<div class="ph-lock-banner">' +
        '<span>🔒 Bài ôn cá nhân hóa độc quyền cho <strong>' + esc(p.ownerEmail) + '</strong> · Bảo vệ chống chụp/quay màn hình</span>' +
        '<a class="ph-btn sm" href="./' + (state.isDemo ? ("?demo=1&as=" + encodeURIComponent(demoRole)) : "") + '">← Danh sách bài</a>' +
      '</div>' +
      '<section class="ph-hero">' +
        '<span class="ph-kicker">' + esc(p.subject || "Bài ôn riêng") + '</span>' +
        '<h1>' + esc(p.title) + '</h1>' +
        (p.note ? '<p>' + esc(p.note) + '</p>' : '') +
      '</section>' +
      '<div class="ph-tabs" role="tablist">' +
        '<button type="button" class="ph-tab' + (state.playTab === "notes" ? " active" : "") + '" data-ph-playtab="notes">📚 Tài liệu riêng (' + notes.length + ')</button>' +
        '<button type="button" class="ph-tab' + (state.playTab === "mcqs" ? " active" : "") + '" data-ph-playtab="mcqs">📝 Trắc nghiệm (' + mcqs.length + ')</button>' +
        '<button type="button" class="ph-tab' + (state.playTab === "essays" ? " active" : "") + '" data-ph-playtab="essays">✍️ Tự luận &amp; Bổ trợ (' + essays.length + ')</button>' +
      '</div>' +
      '<div class="ph-card">' + body + '</div>';
  }

  function render() {
    if (state.loading) {
      root.innerHTML = renderTopbar() + '<div class="ph-loading">⏳ Đang kiểm tra quyền truy cập...</div>';
      bindTheme();
      return;
    }
    if (!state.user) {
      root.innerHTML = renderTopbar() + renderSignInWall();
      bindEvents();
      return;
    }
    if (state.accessDenied) {
      root.innerHTML = renderTopbar() + renderDenied();
      bindEvents();
      return;
    }

    var content = "";
    if (state.tab === "play" && state.activePack) {
      content = renderPackPlayer();
    } else {
      content = '<section class="ph-hero">' +
          '<span class="ph-kicker">Khóa riêng 1-1 · Firestore Rules bảo vệ</span>' +
          '<h1>Bài Ôn Cá Nhân Hóa</h1>' +
          '<p>Mỗi bài ôn được biên soạn theo đúng đề cương của bạn và khóa cứng cho duy nhất Gmail được cấp phép. Gồm tài liệu tóm tắt, trắc nghiệm, tự luận kèm <strong>3 dạng bài bổ trợ &amp; mẹo nhớ nhanh</strong>.</p>' +
        '</section>' +
        '<div class="ph-tabs" role="tablist">' +
          '<button type="button" class="ph-tab' + (state.tab === "packs" ? " active" : "") + '" data-ph-tab="packs">🔒 Bài của tôi (' + state.packs.length + ')</button>' +
          '<button type="button" class="ph-tab' + (state.tab === "request" ? " active" : "") + '" data-ph-tab="request">📩 Đặt làm bài mới (' + state.requests.length + ')</button>' +
        '</div>' +
        (state.tab === "request" ? renderRequestTab() : renderPacksList());
    }

    root.innerHTML = renderTopbar() + content;
    bindEvents();
  }

  function bindTheme() {
    if (window.LMSTheme && typeof window.LMSTheme.sync === "function") window.LMSTheme.sync();
    root.querySelectorAll("[data-lms-theme-toggle]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (window.LMSTheme && typeof window.LMSTheme.toggle === "function") window.LMSTheme.toggle();
      });
    });
  }

  function bindEvents() {
    bindTheme();
    var si = document.getElementById("ph-btn-signin");
    if (si) si.addEventListener("click", function () {
      window.KETAuth.signIn().then(loadData).catch(function () {});
    });

    root.querySelectorAll("[data-ph-tab]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.tab = b.getAttribute("data-ph-tab");
        render();
      });
    });
    root.querySelectorAll("[data-ph-playtab]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.playTab = b.getAttribute("data-ph-playtab");
        render();
      });
    });
    root.querySelectorAll("[data-ph-opt]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.mcqAnswers[state.mcqIdx] = Number(b.getAttribute("data-ph-opt"));
        state.mcqRevealed[state.mcqIdx] = true;
        render();
      });
    });
    var qPrev = document.getElementById("ph-q-prev");
    if (qPrev) qPrev.addEventListener("click", function () { if (state.mcqIdx > 0) { state.mcqIdx--; render(); } });
    var qNext = document.getElementById("ph-q-next");
    if (qNext) qNext.addEventListener("click", function () { if (state.mcqIdx < (state.activePack.mcqs || []).length - 1) { state.mcqIdx++; render(); } });

    root.querySelectorAll("[data-ed-mode]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.essayDrillMode = b.getAttribute("data-ed-mode") || "outline";
        state.essayDrillFocusId = null;
        render();
      });
    });
    root.querySelectorAll("[data-ed-jump]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.essayDrillMode = b.getAttribute("data-ed-jump") || "cloze";
        state.essayDrillFocusId = b.getAttribute("data-ed-essay") || null;
        render();
      });
    });
    var dm = document.getElementById("ph-essay-drill-mount");
    if (dm && state.activePack && window.LMSEssayDrills && state.essayDrillMode !== "outline") {
      window.LMSEssayDrills.mountPanel(dm, {
        mode: state.essayDrillMode,
        essays: state.activePack.essays || [],
        focusId: state.essayDrillFocusId,
        storageKey: "lms_pp_drills_" + state.activePack.id,
        onModeChange: function (m, fid) {
          state.essayDrillMode = m;
          state.essayDrillFocusId = fid || null;
          render();
        }
      });
    }

    root.querySelectorAll("[data-ph-open-pw]").forEach(function (b) {
      b.addEventListener("click", function () {
        captureReqDraftFromDom();
        if (pw.openUpgradeModal) pw.openUpgradeModal();
      });
    });

    ["ph-req-subject", "ph-req-target", "ph-req-date", "ph-req-format", "ph-req-syllabus", "ph-req-note"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("input", captureReqDraftFromDom);
      if (el) el.addEventListener("change", captureReqDraftFromDom);
    });

    var filesInp = document.getElementById("ph-req-files");
    if (filesInp) filesInp.addEventListener("change", function () {
      captureReqDraftFromDom();
      var picked = Array.from(filesInp.files || []);
      if (!picked.length) return;
      if (!isRequestUnlocked() && getRequestFreeUsed() >= 1) {
        state.reqMsg = { type: "warn", text: "🔒 Bạn đã dùng hết 1 lượt đặt miễn phí. Mở khóa " + getPriceStr() + " để tiếp tục đính kèm tệp và đặt bài." };
        render();
        if (pw.openUpgradeModal) pw.openUpgradeModal();
        return;
      }
      var maxFiles = getMaxFiles();
      var added = 0;
      var skippedCap = false;
      var skippedReason = "";
      for (var i = 0; i < picked.length; i++) {
        var f = picked[i];
        if (!ALLOWED_EXT_RE.test(f.name || "")) {
          skippedReason = "Chỉ hỗ trợ tệp PDF, Word, PPTX, Excel, ảnh hoặc TXT/MD/CSV.";
          continue;
        }
        if (f.size > MAX_FILE_BYTES) {
          skippedReason = "Tệp " + f.name + " vượt quá 8 MB.";
          continue;
        }
        if (state.attachedFiles.some(function (ex) { return ex.name === f.name && ex.size === f.size; })) continue;
        if (state.attachedFiles.length >= maxFiles) {
          skippedCap = true;
          break;
        }
        if (totalAttachedBytes() + (f.size || 0) > MAX_TOTAL_BYTES) {
          skippedReason = "Tổng dung lượng đính kèm vượt quá 12 MB.";
          continue;
        }
        state.attachedFiles.push(f);
        added++;
      }
      if (skippedCap && !isRequestUnlocked()) {
        state.reqMsg = { type: "warn", text: "🎁 Bản dùng thử miễn phí lần đầu chỉ hỗ trợ tối đa " + MAX_FILES_FREE + " tệp. Đã giữ " + state.attachedFiles.length + " tệp đầu — mở khóa " + getPriceStr() + " để gửi tối đa " + MAX_FILES_VIP + " tệp/lần!" };
      } else if (skippedCap) {
        state.reqMsg = { type: "info", text: "Đã đạt giới hạn tối đa " + maxFiles + " tệp/lần (tổng ≤ 12 MB)." };
      } else if (skippedReason) {
        state.reqMsg = { type: "warn", text: skippedReason };
      } else if (added > 0) {
        state.reqMsg = { type: "ok", text: "✓ Đã đính kèm " + added + " tệp (" + state.attachedFiles.length + "/" + maxFiles + " tệp · " + (totalAttachedBytes() / (1024 * 1024)).toFixed(2) + " MB)." };
      }
      render();
    });

    root.querySelectorAll("[data-ph-rm-file]").forEach(function (b) {
      b.addEventListener("click", function () {
        captureReqDraftFromDom();
        var idx = Number(b.getAttribute("data-ph-rm-file"));
        if (!isNaN(idx) && idx >= 0 && idx < state.attachedFiles.length) {
          state.attachedFiles.splice(idx, 1);
          state.reqMsg = { type: "info", text: "Đã gỡ tệp. Còn " + state.attachedFiles.length + "/" + getMaxFiles() + " tệp." };
          render();
        }
      });
    });

    var form = document.getElementById("ph-req-form");
    if (form) form.addEventListener("submit", async function (ev) {
      ev.preventDefault();
      captureReqDraftFromDom();
      if (!isRequestUnlocked() && getRequestFreeUsed() >= 1) {
        state.reqMsg = { type: "warn", text: "🔒 Bạn đã dùng hết 1 lượt đặt bài miễn phí. Mở khóa " + getPriceStr() + " để gửi yêu cầu không giới hạn." };
        render();
        if (pw.openUpgradeModal) pw.openUpgradeModal();
        return;
      }
      if (!isRequestUnlocked() && state.attachedFiles.length > MAX_FILES_FREE) {
        state.reqMsg = { type: "warn", text: "🎁 Bản miễn phí lần đầu chỉ hỗ trợ tối đa " + MAX_FILES_FREE + " tệp. Mở khóa " + getPriceStr() + " để gửi tối đa " + MAX_FILES_VIP + " tệp!" };
        render();
        if (pw.openUpgradeModal) pw.openUpgradeModal();
        return;
      }
      var submitBtn = form.querySelector('button[type="submit"]');
      var subject = document.getElementById("ph-req-subject").value.trim();
      var targetScore = document.getElementById("ph-req-target").value;
      var examDate = document.getElementById("ph-req-date").value;
      var format = document.getElementById("ph-req-format").value;
      var syllabusText = document.getElementById("ph-req-syllabus").value.trim();
      var note = document.getElementById("ph-req-note").value.trim();
      if (subject.length < 2) {
        state.reqMsg = { type: "err", text: "Vui lòng nhập tên môn học (ít nhất 2 ký tự)." };
        render();
        return;
      }
      var fileNamesStr = state.attachedFiles.map(function (f) { return f.name; }).join(", ").slice(0, 990);
      var payload = {
        uid: state.user.uid,
        email: state.user.email,
        displayName: String(state.user.displayName || "").slice(0, 80),
        subject: subject.slice(0, 160),
        examDate: examDate || "",
        targetScore: targetScore,
        format: format,
        syllabusText: syllabusText.slice(0, 25000),
        note: note.slice(0, 500),
        attachedFileCount: state.attachedFiles.length,
        attachedFileNames: fileNamesStr,
        status: "pending",
        createdAt: Date.now()
      };
      if (state.isDemo) {
        var demoFileCount = state.attachedFiles.length;
        payload.id = "req-demo-" + Date.now();
        DEMO_REQS.unshift(payload);
        state.requests.unshift(payload);
        state.attachedFiles = [];
        state.reqDraft = null;
        clearDraft();
        state.reqMsg = {
          type: "ok",
          text: "✓ (Demo) Đã gửi yêu cầu" + (demoFileCount ? (" kèm " + demoFileCount + " tệp (" + fileNamesStr + ")") : "") + " tới Gmail Admin!"
        };
        render();
        return;
      }
      var origBtnTxt = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = state.attachedFiles.length > 0
          ? ("⏳ Đang gửi yêu cầu & đính kèm " + state.attachedFiles.length + " tệp về Gmail Admin...")
          : "⏳ Đang gửi yêu cầu về Gmail Admin...";
      }
      try {
        var encodedFiles = [];
        for (var i = 0; i < state.attachedFiles.length; i++) {
          var rawF = state.attachedFiles[i];
          var b64 = await fileToBase64(rawF);
          encodedFiles.push({
            name: rawF.name,
            mimeType: rawF.type || "application/octet-stream",
            size: rawF.size || 0,
            base64: b64
          });
        }
        var api = window.KETAuth;
        var docRef = api._fb.fsMod.doc(api._fb.fsMod.collection(api._fb.db, "personal_requests"));
        var savedToFirestore = true;
        var fsTimer = null;
        try {
          await Promise.race([
            api._fb.fsMod.setDoc(docRef, payload),
            new Promise(function (_resolve, reject) {
              fsTimer = setTimeout(function () { reject(new Error("firestore_timeout")); }, 7000);
            })
          ]);
          if (fsTimer) { clearTimeout(fsTimer); fsTimer = null; }
        } catch (firstErr) {
          if (fsTimer) { clearTimeout(fsTimer); fsTimer = null; }
          var em = String((firstErr && firstErr.code) || (firstErr && firstErr.message) || "");
          if (/resource-exhausted|quota|firestore_timeout/i.test(em)) {
            savedToFirestore = false;
          } else if (/permission/i.test(em) && (payload.attachedFileCount > 0 || payload.attachedFileNames)) {
            var fallbackPayload = Object.assign({}, payload);
            delete fallbackPayload.attachedFileCount;
            delete fallbackPayload.attachedFileNames;
            if (fileNamesStr) {
              fallbackPayload.note = (String(fallbackPayload.note || "") + (fallbackPayload.note ? " | " : "") + "[Đính kèm: " + fileNamesStr + "]").slice(0, 500);
            }
            await api._fb.fsMod.setDoc(docRef, fallbackPayload);
          } else {
            throw firstErr;
          }
        }
        if (window.KETOrderNotify && typeof window.KETOrderNotify.getConfig === "function" && !window.KETOrderNotify.getConfig().enabled) {
          await syncNotifyConfig(api._fb.db, api._fb.fsMod);
        }
        var notifyOn = Boolean(window.KETOrderNotify && typeof window.KETOrderNotify.getConfig === "function" && window.KETOrderNotify.getConfig().enabled);
        var notifyRes = null;
        if (notifyOn && window.KETOrderNotify && typeof window.KETOrderNotify.notifyPersonalRequest === "function") {
          notifyRes = await window.KETOrderNotify.notifyPersonalRequest({
            reqId: docRef.id,
            uid: payload.uid,
            isPaidTier: isRequestUnlocked(),
            displayName: payload.displayName,
            email: payload.email,
            subject: payload.subject,
            targetScore: payload.targetScore,
            examDate: payload.examDate,
            format: payload.format,
            syllabusText: payload.syllabusText,
            note: payload.note,
            files: encodedFiles
          });
        }
        payload.id = docRef.id;
        state.requests.unshift(payload);
        if (!isRequestUnlocked()) markReqFreeUsed();
        var sentFilesCnt = encodedFiles.length;
        state.attachedFiles = [];
        state.reqDraft = null;
        clearDraft();
        if (notifyOn && notifyRes && notifyRes.sent) {
          var emailedFiles = notifyRes.fileCount != null ? notifyRes.fileCount : sentFilesCnt;
          if (notifyRes.draftReady) {
            state.reqMsg = {
              type: "ok",
              text: "✓ Đã gửi yêu cầu" + (emailedFiles ? (" kèm " + emailedFiles + " tệp") : "") + " — hệ thống AI đã tạo sẵn bản nháp chờ Admin duyệt mở khóa!"
            };
          } else {
            state.reqMsg = {
              type: "ok",
              text: "✓ Đã gửi yêu cầu" + (emailedFiles ? (" kèm trực tiếp " + emailedFiles + " tệp") : "") + " và báo về Gmail Admin thành công!"
            };
          }
        } else if (!savedToFirestore) {
          state.reqMsg = {
            type: "err",
            text: "Firestore tạm hết hạn mức ngày và báo Gmail tự động chưa thành công (" + (notifyRes && notifyRes.reason ? notifyRes.reason : "chưa bật") + "). Vui lòng gửi qua Zalo 0876526310."
          };
        } else if (notifyOn) {
          state.reqMsg = {
            type: "warn",
            text: "✓ Đã lưu yêu cầu vào hệ thống Admin, nhưng báo Gmail tự động tạm lỗi (" + (notifyRes && notifyRes.reason ? notifyRes.reason : "lỗi kết nối") + "). Admin vẫn thấy yêu cầu trong mục Bài & Đề."
          };
        } else {
          state.reqMsg = {
            type: "ok",
            text: "✓ Đã gửi yêu cầu thành công" + (sentFilesCnt ? (" (" + sentFilesCnt + " tệp)") : "") + "! Admin sẽ xem đề cương và cấp quyền bài ôn riêng cho bạn."
          };
        }
      } catch (err) {
        state.reqMsg = { type: "err", text: "Chưa gửi được yêu cầu: " + (err && err.message ? err.message : "kiểm tra Publish Firestore Rules.") };
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = origBtnTxt;
        }
      }
      render();
    });
  }

  pw.onChange(render);
  document.addEventListener("ket-auth-user", function () {
    loadData();
  });

  window.LMSPersonalHub = {
    paywall: pw,
    getMaxFiles: getMaxFiles,
    getRequestFreeUsed: getRequestFreeUsed
  };

  loadData();
})();
