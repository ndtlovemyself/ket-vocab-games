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
  var LETTERS = ["A", "B", "C", "D"];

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
          body: "Ngày 1: Vật chất – Ý thức & 2 nguyên lý.\nNgày 2: 3 quy luật cơ bản (Lượng–Chất, Mâu thuẫn, Phủ định của phủ định).\nNgày 3: Luyện 4 dạng bài bổ trợ tự luận + thi thử 1 đề bấm giờ."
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
    reqMsg: null
  };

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
      } else {
        state.user = { uid: "demo-uid-owner", email: "minhanh@gmail.com", displayName: "Minh Anh (Demo)" };
        state.isAdmin = false;
      }
      return;
    }
    state.user = null;
    state.isAdmin = false;
  }

  function syncNotifyConfig(db, fs) {
    if (!window.KETOrderNotify || typeof window.KETOrderNotify.setConfigFromPayment !== "function") {
      return Promise.resolve();
    }
    return fs.getDoc(fs.doc(db, "config", "payment")).then(function (snap) {
      if (snap && snap.exists()) {
        window.KETOrderNotify.setConfigFromPayment(snap.data() || {});
      }
    }).catch(function () {});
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
      await syncNotifyConfig(db, fs);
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
        syncNotifyConfig(db, fs)
      ]);
      state.packs = res[0].docs.map(function (d) { return Object.assign({ id: d.id }, d.data() || {}); });
      state.requests = res[1].docs.map(function (d) { return Object.assign({ id: d.id }, d.data() || {}); });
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
        '<div style="font-size:.82rem;color:var(--ph-muted);">' + nNotes + ' tài liệu · ' + nMcq + ' trắc nghiệm · ' + nEssay + ' tự luận + 4 dạng bài bổ trợ</div>' +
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

  function renderRequestTab() {
    var draft = getDraft() || {};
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
          '<div style="font-size:.78rem;color:var(--ph-muted);">Mục tiêu: ' + esc(r.targetScore || "7-8") + 'đ · Hình thức: ' + esc(r.format || "Hỗn hợp") + (r.examDate ? (" · Ngày thi: " + esc(r.examDate)) : "") + '</div></div>' +
        (openHref ? '<a class="ph-btn sm primary" href="' + openHref + '">▶ Mở bài ôn</a>' : '') +
      '</div>';
    }).join("");

    return '<section class="ph-card">' +
      '<h2 style="margin:0 0 6px;font-size:1.15rem;">📩 Gửi yêu cầu làm Bài Ôn Cá Nhân Hóa</h2>' +
      '<p style="margin:0 0 14px;font-size:.86rem;color:var(--ph-muted);">Sau khi Admin hoàn tất biên soạn, bài sẽ được khóa độc quyền cho Gmail <strong>' + esc(state.user.email) + '</strong>.</p>' +
      (draft.subject ? '<div class="ph-msg info" style="margin:0 0 12px;">✨ Đã tự động điền đề cương từ công cụ Tạo Lộ Trình! Bạn kiểm tra lại rồi bấm Gửi.</div>' : '') +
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
            '<option value="Hỗn hợp (TN + Tự luận)">Hỗn hợp (TN + Tự luận)</option>' +
            '<option value="Trắc nghiệm">Chuyên Trắc nghiệm</option>' +
            '<option value="Tự luận">Chuyên Tự luận + Bổ trợ</option>' +
          '</select></div>' +
          '<div class="ph-field full"><label for="ph-req-syllabus">Nội dung đề cương / danh sách chương cần ôn</label><textarea id="ph-req-syllabus" class="ph-textarea" data-allow-select="1" maxlength="25000" placeholder="Dán đề cương, câu hỏi trọng tâm hoặc nội dung bài giảng...">' + esc(draft.syllabusText || "") + '</textarea></div>' +
          '<div class="ph-field full"><label for="ph-req-note">Ghi chú thêm (tùy chọn)</label><input id="ph-req-note" class="ph-input" maxlength="500" placeholder="VD: Cần nhiều mẹo nhớ ngắn, ưu tiên phần tự luận Chương 2–3" /></div>' +
        '</div>' +
        '<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="submit" class="ph-btn primary">📤 Gửi yêu cầu cho Admin</button>' +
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
            match: essays.length,
            write: essays.length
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
          '<p>Mỗi bài ôn được biên soạn theo đúng đề cương của bạn và khóa cứng cho duy nhất Gmail được cấp phép. Gồm tài liệu tóm tắt, trắc nghiệm, tự luận kèm <strong>4 dạng bài bổ trợ &amp; mẹo nhớ nhanh</strong>.</p>' +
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

    var form = document.getElementById("ph-req-form");
    if (form) form.addEventListener("submit", async function (ev) {
      ev.preventDefault();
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
        status: "pending",
        createdAt: Date.now()
      };
      if (state.isDemo) {
        payload.id = "req-demo-" + Date.now();
        DEMO_REQS.unshift(payload);
        state.requests.unshift(payload);
        clearDraft();
        state.reqMsg = { type: "ok", text: "✓ (Demo) Đã gửi yêu cầu làm bài ôn cá nhân hóa (kèm thông báo Gmail tới Admin khi chạy bản thật)!" };
        render();
        return;
      }
      if (submitBtn) submitBtn.disabled = true;
      try {
        var api = window.KETAuth;
        var docRef = api._fb.fsMod.doc(api._fb.fsMod.collection(api._fb.db, "personal_requests"));
        await api._fb.fsMod.setDoc(docRef, payload);
        var notifyOn = Boolean(window.KETOrderNotify && typeof window.KETOrderNotify.getConfig === "function" && window.KETOrderNotify.getConfig().enabled);
        if (window.KETOrderNotify && typeof window.KETOrderNotify.notifyPersonalRequest === "function") {
          window.KETOrderNotify.notifyPersonalRequest({
            reqId: docRef.id,
            displayName: payload.displayName,
            email: payload.email,
            subject: payload.subject,
            targetScore: payload.targetScore,
            examDate: payload.examDate,
            format: payload.format,
            syllabusText: payload.syllabusText,
            note: payload.note
          }).catch(function () {});
        }
        payload.id = docRef.id;
        state.requests.unshift(payload);
        clearDraft();
        state.reqMsg = {
          type: "ok",
          text: notifyOn
            ? "✓ Đã gửi yêu cầu và báo về Gmail Admin thành công! Admin sẽ xem đề cương và tạo bài ôn riêng cho bạn."
            : "✓ Đã gửi yêu cầu thành công! Admin sẽ xem đề cương và cấp quyền bài ôn riêng cho bạn."
        };
      } catch (err) {
        state.reqMsg = { type: "err", text: "Chưa gửi được yêu cầu: " + (err && err.message ? err.message : "kiểm tra Publish Firestore Rules.") };
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
      render();
    });
  }

  document.addEventListener("ket-auth-user", function () {
    loadData();
  });

  loadData();
})();
