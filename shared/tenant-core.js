/*
 * LMS Của NDT — B2B Multi-Tenant Core
 * Pure client-side tenant config, 2 isolated built-in demo tenants,
 * RFC-4180 CSV/Excel-TSV parsers, logo compressor, VietQR builder,
 * 30-min localStorage read cache (Spark 0đ quota saver) & Firestore CRUD.
 * Strict-CSP safe classic script (no eval, no inline handlers).
 */
(function () {
  "use strict";

  var DEMO_TTL = 30 * 60 * 1000; // 30 minutes
  var MAX_DECK_BYTES = 750000;   // 750 KB safe ceiling below Firestore 1 MB limit
  var MAX_LOGO_LEN = 48000;      // 48 KB data URL ceiling
  var MAX_DECK_ITEMS = 600;
  var MAX_LOGO_FILE_BYTES = 10 * 1024 * 1024; // 10 MB input cap
  var TENANT_CACHE_PREFIX = "lms_tenant_v1_";
  var DECKS_CACHE_PREFIX = "lms_tenant_decks_v1_";
  var DEMO_OVERRIDE_PREFIX = "lms_demo_override_v1_";
  var DEMO_UNLOCK_PREFIX = "lms_demo_unlock_v1_";

  var ACCENTS = [
    { id: "crimson", label: "Đỏ Sơn Mài", lightHex: "#9B1C2C", darkHex: "#F26678", hex: "#9B1C2C" },
    { id: "emerald", label: "Ngọc Lục Bảo", lightHex: "#047857", darkHex: "#34D399", hex: "#047857" },
    { id: "cobalt", label: "Xanh Đại Học", lightHex: "#1D4ED8", darkHex: "#60A5FA", hex: "#1D4ED8" },
    { id: "violet", label: "Tím Thạch Anh", lightHex: "#6D28D9", darkHex: "#C4B5FD", hex: "#6D28D9" },
    { id: "amber", label: "Hổ Phách", lightHex: "#B45309", darkHex: "#FBBF24", hex: "#B45309" },
    { id: "plum", label: "Hồng Mận", lightHex: "#9D174D", darkHex: "#F472B6", hex: "#9D174D" }
  ];

  var BANKS = [
    { id: "MB", name: "MBBank (Quân Đội)" },
    { id: "VCB", name: "Vietcombank" },
    { id: "TCB", name: "Techcombank" },
    { id: "ACB", name: "ACB" },
    { id: "BIDV", name: "BIDV" },
    { id: "ICB", name: "VietinBank" },
    { id: "VPB", name: "VPBank" },
    { id: "TPB", name: "TPBank" },
    { id: "STB", name: "Sacombank" },
    { id: "VBA", name: "Agribank" },
    { id: "MSB", name: "MSB" },
    { id: "OCB", name: "OCB" },
    { id: "SHB", name: "SHB" },
    { id: "VIB", name: "VIB" },
    { id: "HDB", name: "HDBank" },
    { id: "LPB", name: "LPBank" },
    { id: "CAKE", name: "CAKE by VPBank" },
    { id: "TIMO", name: "Timo by BVBank" },
    { id: "SCB", name: "SCB" }
  ];

  var PLANS = {
    starter_199k: {
      id: "starter_199k",
      name: "Khởi Đầu",
      label: "199.000đ/tháng · 30 HV",
      shortLabel: "199k/tháng · 30 HV",
      priceVnd: 199000,
      billing: "monthly",
      maxStudents: 30
    },
    pro_299k: {
      id: "pro_299k",
      name: "Chuyên Nghiệp",
      label: "299.000đ/tháng · 80 HV",
      shortLabel: "299k/tháng · 80 HV",
      priceVnd: 299000,
      billing: "monthly",
      maxStudents: 80
    },
    setup_2500k: {
      id: "setup_2500k",
      name: "Trọn Gói Setup",
      label: "2.500.000đ trọn gói · 100 HV",
      shortLabel: "2.500k trọn gói · 100 HV",
      priceVnd: 2500000,
      billing: "onetime",
      maxStudents: 100
    }
  };

  var TEACHER_ALLOWED_FIELDS = [
    "name",
    "tagline",
    "logoUrl",
    "accent",
    "notice",
    "freePreviewCount",
    "bankId",
    "bankAccNo",
    "bankAccName",
    "tuitionVnd",
    "updatedAt"
  ];

  /* ===== Core Security & Formatting Helpers ===== */

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function deepClone(obj) {
    try {
      return JSON.parse(JSON.stringify(obj));
    } catch (_e) {
      return obj;
    }
  }

  function stripDiacritics(s) {
    return String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D");
  }

  function normalizeSlug(raw) {
    var clean = stripDiacritics(String(raw || "").trim().toLowerCase())
      .replace(/[_\s]+/g, "-")
      .replace(/[^a-z0-9-]/g, "")
      .replace(/-+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40)
      .replace(/-+$/g, "");
    return /^[a-z0-9-]{3,40}$/.test(clean) ? clean : "";
  }

  function getSlugFromUrl() {
    try {
      var sp = new URLSearchParams(window.location.search || "");
      var raw = sp.get("t") || sp.get("tenant") || sp.get("slug") || "";
      if (!raw) return "demo-class";
      return normalizeSlug(raw) || "demo-class";
    } catch (_e) {
      return "demo-class";
    }
  }

  function isDemoSlug(slug) {
    var s = String(slug || "").trim().toLowerCase();
    return s === "demo-class" || s === "demo-other";
  }

  function isSafeLogoUrl(url) {
    var s = String(url || "").trim();
    if (!s) return false;
    if (s.length > MAX_LOGO_LEN) return false;
    if (/^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(s)) return true;
    if (s.length <= 2048 && /^https:\/\/[^\s"'<>\\`]+$/i.test(s)) return true;
    return false;
  }

  function normalizeAccent(raw) {
    var clean = String(raw || "").trim().toLowerCase();
    for (var i = 0; i < ACCENTS.length; i++) {
      if (ACCENTS[i].id === clean) return clean;
    }
    return "crimson";
  }

  function getAccentMeta(id) {
    var clean = normalizeAccent(id);
    for (var i = 0; i < ACCENTS.length; i++) {
      if (ACCENTS[i].id === clean) return ACCENTS[i];
    }
    return ACCENTS[0];
  }

  function normalizeBankId(raw) {
    var clean = String(raw || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
    for (var i = 0; i < BANKS.length; i++) {
      if (BANKS[i].id === clean) return clean;
    }
    return "MB";
  }

  function getBankName(id) {
    var clean = normalizeBankId(id);
    for (var i = 0; i < BANKS.length; i++) {
      if (BANKS[i].id === clean) return BANKS[i].name;
    }
    return clean;
  }

  function getPlanMeta(planId) {
    var k = String(planId || "").trim();
    return PLANS[k] || PLANS.starter_199k;
  }

  function maskEmail(email) {
    var s = String(email || "").trim().toLowerCase();
    var at = s.indexOf("@");
    if (at <= 0) return s ? "***" : "";
    var local = s.slice(0, at);
    var domain = s.slice(at + 1);
    var keep = local.length <= 2 ? 1 : 2;
    return local.slice(0, keep) + "***@" + domain;
  }

  function safeEmailLower(email) {
    var s = String(email || "").trim().toLowerCase();
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s) ? s : "";
  }

  function formatVnd(n) {
    var num = Math.max(0, Math.round(Number(n) || 0));
    return String(num).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ";
  }

  function buildVietQrUrl(bankId, accNo, accName, amount, addInfo) {
    var bank = String(bankId || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
    var acc = String(accNo || "").trim().replace(/[^A-Za-z0-9]/g, "");
    if (!bank || !acc) return "";
    var amt = Math.max(0, Math.round(Number(amount) || 0));
    var name = stripDiacritics(String(accName || "").trim()).toUpperCase().replace(/\s+/g, " ");
    var info = stripDiacritics(String(addInfo || "").trim()).replace(/[^A-Za-z0-9 _.-]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
    var qs = [];
    if (amt > 0) qs.push("amount=" + encodeURIComponent(String(amt)));
    if (info) qs.push("addInfo=" + encodeURIComponent(info));
    if (name) qs.push("accountName=" + encodeURIComponent(name));
    return "https://img.vietqr.io/image/" + encodeURIComponent(bank) + "-" + encodeURIComponent(acc) + "-compact2.png" + (qs.length ? "?" + qs.join("&") : "");
  }

  function csvCell(v) {
    var s = String(v == null ? "" : v);
    if (/^[=+\-@\t\r]/.test(s) || /^\s+[=+\-@]/.test(s)) {
      s = "'" + s;
    }
    if (/[",\r\n]/.test(s)) {
      return '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  }

  function utf8ByteLength(str) {
    try {
      if (typeof TextEncoder !== "undefined") {
        return new TextEncoder().encode(String(str || "")).length;
      }
      return new Blob([String(str || "")]).size;
    } catch (_e) {
      return String(str || "").length * 2;
    }
  }

  function safeDeckId(raw) {
    var clean = normalizeSlug(raw || "");
    if (clean) return clean;
    return "deck-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6);
  }

  function safeDisplayNameFromUser(user) {
    if (!user) return "Học viên";
    if (window.KETAuth && typeof window.KETAuth.safePublicDisplayName === "function") {
      try {
        var pub = window.KETAuth.safePublicDisplayName(user);
        if (pub) return String(pub).slice(0, 48);
      } catch (_e) {}
    }
    var raw = String(user.displayName || "").trim();
    if (raw && raw.indexOf("@") < 0) return raw.slice(0, 48);
    if (user.email) {
      var local = String(user.email).split("@")[0].replace(/[._-]+/g, " ").trim();
      return (local.slice(0, 2) + "***").slice(0, 24);
    }
    return "Học viên";
  }

  function getUserEmailLower(user) {
    var u = user || (window.KETAuth && window.KETAuth.getUser ? window.KETAuth.getUser() : null);
    if (!u || !u.email) return "";
    return safeEmailLower(u.email);
  }

  function isPlatformAdmin(user) {
    var u = user || (window.KETAuth && window.KETAuth.getUser ? window.KETAuth.getUser() : null);
    if (!u || !window.KETAuth || typeof window.KETAuth.isAdmin !== "function") return false;
    try { return Boolean(window.KETAuth.isAdmin(u)); } catch (_e) { return false; }
  }

  function isTenantOwner(tenant, user) {
    if (!tenant || !tenant.ownerEmail) return false;
    var email = getUserEmailLower(user);
    if (!email) return false;
    return email === safeEmailLower(tenant.ownerEmail);
  }

  /* ===== Isolated Built-in Demo Stores (NO cross-tenant leakage) ===== */

  function createSeedDemoStores() {
    var now = Date.now();
    return {
      "demo-class": {
        tenant: {
          id: "demo-class",
          slug: "demo-class",
          name: "Lớp IELTS & Tiếng Anh Cô Minh Anh",
          tagline: "Luyện thi 6.5+ cấp tốc · Mẹo nhớ thực chiến",
          logoUrl: "",
          accent: "crimson",
          bankId: "MB",
          bankAccNo: "0987654321",
          bankAccName: "NGUYEN MINH ANH",
          tuitionVnd: 199000,
          maxStudents: 30,
          freePreviewCount: 5,
          planId: "starter_199k",
          active: true,
          ownerEmail: "minhanh.demo@example.com",
          notice: "Tuần này hoàn thành Bộ đề 1 trước Chủ Nhật 21h để nhận chữa bài!",
          updatedAt: now - 3600 * 1000
        },
        decks: {
          "ielts-grammar-1": {
            id: "ielts-grammar-1",
            title: "IELTS Grammar & Writing · Bộ đề 1",
            kind: "mcq",
            freePreviewCount: 5,
            updatedAt: now - 7200 * 1000,
            items: [
              {
                q: "Not only _____ the deadline, but the team also exceeded the quality benchmark.",
                opts: ["did they meet", "they met", "they did meet", "met they"],
                ans: 0,
                explain: "Khi \"Not only\" đứng đầu câu, mệnh đề đầu phải đảo ngữ (trợ động từ + S + V nguyên mẫu).",
                tip: "Nhớ cụm thần chú: Phủ định đầu câu → Đảo ngữ như câu hỏi!"
              },
              {
                q: "By the time the conference begins next Monday, we _____ the final survey report.",
                opts: ["will finish", "will have finished", "have finished", "finished"],
                ans: 1,
                explain: "\"By the time + hiện tại đơn\" chỉ một mốc tương lai, nên hành động hoàn tất trước mốc đó dùng tương lai hoàn thành (will have + V3).",
                tip: "Thấy \"By the time\" + tương lai → ưu tiên \"will have V3\"."
              },
              {
                q: "The number of remote workers _____ steadily over the past five years.",
                opts: ["have risen", "are rising", "has risen", "were rising"],
                ans: 2,
                explain: "Chủ ngữ chính là \"The number of + N số nhiều\" luôn chia động từ số ít (has risen).",
                tip: "\"The number of\" = con số (số ít) · \"A number of\" = nhiều (số nhiều)."
              },
              {
                q: "Hardly _____ the station when the last express train pulled out.",
                opts: ["I reached", "had I reached", "did I reached", "I had reached"],
                ans: 1,
                explain: "Cấu trúc chuẩn: Hardly + had + S + V3 + when + S + V2 (vừa mới... thì...).",
                tip: "Cặp bài trùng: Hardly/Scarcely... when · No sooner... than."
              },
              {
                q: "Higher urban density can reduce commuting distances; _____, it may worsen air pollution if poorly planned.",
                opts: ["consequently", "moreover", "however", "similarly"],
                ans: 2,
                explain: "Hai vế mang nghĩa tương phản (giảm quãng đường đi lại vs ô nhiễm không khí) nên cần liên từ đối lập \"however\".",
                tip: "Trong Writing Task 2: luôn check (+)/(−) hai vế trước khi chọn liên từ."
              },
              {
                q: "It is essential that every candidate _____ the identification document before entering the hall.",
                opts: ["brings", "brought", "bring", "bringing"],
                ans: 2,
                explain: "Thể giả định (subjunctive) sau \"It is essential that\" luôn dùng động từ nguyên mẫu không \"to\".",
                tip: "Sau essential/vital/crucial/recommend that + S + V-bare!"
              },
              {
                q: "The research paper _____ by Dr. Nguyen has been cited in over 40 international journals.",
                opts: ["publishing", "published", "was published", "has published"],
                ans: 1,
                explain: "Rút gọn mệnh đề quan hệ bị động \"which was published\" → phân từ quá khứ \"published\".",
                tip: "Rút gọn bị động = V3/ed · Rút gọn chủ động = V-ing."
              },
              {
                q: "Had the city invested earlier in public transit, traffic congestion _____ so severe today.",
                opts: ["would not be", "will not be", "had not been", "is not"],
                ans: 0,
                explain: "Câu điều kiện hỗn hợp loại 3–2: điều kiện trái quá khứ (Had + S + V3), kết quả trái hiện tại (would + V).",
                tip: "Đuôi có \"today/now\" → vế kết quả lùi về loại 2 (would + V)."
              },
              {
                q: "Consumers are becoming increasingly _____ of single-use plastic packaging.",
                opts: ["aware", "awareness", "awaring", "awaren"],
                ans: 0,
                explain: "Sau động từ liên kết \"become\" cần tính từ \"aware\" đi với giới từ \"of\".",
                tip: "Cụm collocation đắt giá Task 2: become increasingly aware of + N."
              },
              {
                q: "Despite _____ limited funding, the start-up launched a reliable mobile app.",
                opts: ["it had", "of having", "having", "to have"],
                ans: 2,
                explain: "Sau \"Despite / In spite of\" chỉ dùng danh từ hoặc V-ing, tuyệt đối không có \"Despite of\".",
                tip: "Mẹo 1 giây: Despite + V-ing/N · Although + mệnh đề (S+V)."
              },
              {
                q: "The graph illustrates a sharp _____ in renewable energy consumption between 2018 and 2024.",
                opts: ["increase", "increasingly", "increased", "increases"],
                ans: 0,
                explain: "Sau mạo từ \"a\" và tính từ \"sharp\" cần một danh từ số ít \"increase\".",
                tip: "Writing Task 1: a + adj (sharp/steady/slight) + noun (rise/fall/increase)."
              },
              {
                q: "Scarcely anyone in the focus group objected to the proposed fee, _____?",
                opts: ["didn't they", "did they", "weren't they", "wasn't he"],
                ans: 1,
                explain: "\"Scarcely\" mang nghĩa phủ định nên câu hỏi đuôi ở dạng khẳng định; \"anyone\" ứng với đại từ \"they\".",
                tip: "Hardly / scarcely / seldom / rarely = câu gốc âm → đuôi dương!"
              },
              {
                q: "The committee suggested _____ the pilot programme to rural schools first.",
                opts: ["to expand", "expanding", "expand", "expanded"],
                ans: 1,
                explain: "Cấu trúc \"suggest + V-ing\" dùng khi không có mệnh đề \"that\".",
                tip: "Suggest + V-ing · Suggest that + S + V-bare."
              },
              {
                q: "Only after reading the methodology section _____ how the bias occurred.",
                opts: ["we realized", "did we realize", "we did realize", "realized we"],
                ans: 1,
                explain: "\"Only after + V-ing/clause\" đứng đầu câu yêu cầu đảo ngữ ở mệnh đề chính.",
                tip: "Nhóm \"Only after / Only when / Only by\" → đảo ngữ mệnh đề sau."
              },
              {
                q: "Neither the slides nor the handout _____ updated with the latest statistics yet.",
                opts: ["have been", "has been", "were", "are"],
                ans: 1,
                explain: "Với \"Neither A nor B\", động từ chia theo chủ ngữ gần nhất là \"the handout\" (số ít).",
                tip: "Neither... nor / Either... or → nhìn danh từ ngay sát động từ."
              }
            ]
          },
          "ielts-vocab-1": {
            id: "ielts-vocab-1",
            title: "Từ vựng IELTS Band 6.5–7.5 · Học thuật",
            kind: "flashcard",
            freePreviewCount: 5,
            updatedAt: now - 5400 * 1000,
            items: [
              { front: "mitigate", back: "giảm thiểu, làm dịu bớt (tác hại/rủi ro)", example: "Green belts help mitigate urban heat islands.", tip: "Thường đi với: risk, impact, effect, damage." },
              { front: "ubiquitous", back: "phổ biến khắp mọi nơi, có mặt ở mọi nơi", example: "Smartphones have become ubiquitous in daily classrooms.", tip: "Nghe như \"you-big-with-us\" → cái gì cũng đi cùng ta mọi nơi." },
              { front: "alleviate", back: "xoa dịu, làm giảm nhẹ (gánh nặng/đau khổ/nghèo đói)", example: "Subsidized transit can alleviate financial pressure on students.", tip: "Đi với: poverty, congestion, pressure, suffering." },
              { front: "substantial", back: "đáng kể, lớn (về số lượng hoặc mức độ)", example: "The city made a substantial investment in cycling lanes.", tip: "Paraphrase xịn thay cho \"big / huge\" trong Writing Task 1 & 2." },
              { front: "deteriorate", back: "trở nên tồi tệ hơn, xuống cấp", example: "Air quality tends to deteriorate during dry winter months.", tip: "Trái nghĩa nhanh: improve / ameliorate." },
              { front: "proliferate", back: "sinh sôi, phát triển bùng nổ nhanh chóng", example: "Short-form video platforms have proliferated since 2020.", tip: "Dùng cho công nghệ, cửa hàng, thông tin giả lan nhanh." },
              { front: "indispensable", back: "không thể thiếu, thiết yếu", example: "Digital literacy is indispensable for modern graduates.", tip: "In (không) + dispense (bỏ đi) + able → không thể bỏ đi." },
              { front: "pragmatic", back: "thực tế, thực dụng (ưu tiên giải pháp hiệu quả)", example: "Schools need a pragmatic policy for AI homework tools.", tip: "Ngược với idealistic (lý tưởng hóa)." },
              { front: "repercussion", back: "hệ lụy, hậu quả gián tiếp (thường tiêu cực)", example: "Deforestation carries severe ecological repercussions.", tip: "Gần nghĩa consequence nhưng sắc thái học thuật Band 7.5+." },
              { front: "incentivize", back: "tạo động lực, khuyến khích (bằng lợi ích)", example: "Tax breaks incentivize firms to adopt solar panels.", tip: "Danh từ quen thuộc: incentive (chính sách khuyến khích)." },
              { front: "feasible", back: "khả thi, có thể thực hiện được", example: "Is a four-day school week feasible in large cities?", tip: "Từ khóa cực mạnh khi đề bài yêu cầu giải pháp thực tế." },
              { front: "scrutinize", back: "soi xét kỹ lưỡng, kiểm tra chi tiết", example: "Auditors carefully scrutinize every financial disclosure.", tip: "Thường thay cho \"check carefully / examine closely\"." }
            ]
          }
        },
        members: [
          { uid: "demo-m1", displayName: "Minh Khoa", bestScore: 93, attempts: 5, totalCorrect: 68, totalAnswered: 75, lastSeenMs: now - 15 * 60 * 1000 },
          { uid: "demo-m2", displayName: "Thảo Vy", bestScore: 87, attempts: 4, totalCorrect: 52, totalAnswered: 60, lastSeenMs: now - 48 * 60 * 1000 },
          { uid: "demo-m3", displayName: "Quốc Bảo", bestScore: 80, attempts: 3, totalCorrect: 36, totalAnswered: 45, lastSeenMs: now - 3 * 3600 * 1000 },
          { uid: "demo-m4", displayName: "Lan Anh", bestScore: 73, attempts: 2, totalCorrect: 22, totalAnswered: 30, lastSeenMs: now - 6 * 3600 * 1000 },
          { uid: "demo-m5", displayName: "Hữu Phước", bestScore: 67, attempts: 2, totalCorrect: 20, totalAnswered: 30, lastSeenMs: now - 14 * 3600 * 1000 },
          { uid: "demo-m6", displayName: "Ngọc Trâm", bestScore: 60, attempts: 1, totalCorrect: 9, totalAnswered: 15, lastSeenMs: now - 26 * 3600 * 1000 }
        ],
        invites: [
          { email: "minhkhoa.demo@gmail.com", active: true, addedBy: "minhanh.demo@example.com", addedAt: now - 5 * 86400 * 1000 },
          { email: "thaovy.demo@gmail.com", active: true, addedBy: "minhanh.demo@example.com", addedAt: now - 4 * 86400 * 1000 },
          { email: "quocbao.demo@gmail.com", active: true, addedBy: "minhanh.demo@example.com", addedAt: now - 3 * 86400 * 1000 },
          { email: "lananh.demo@gmail.com", active: false, addedBy: "minhanh.demo@example.com", addedAt: now - 2 * 86400 * 1000 }
        ]
      },
      "demo-other": {
        tenant: {
          id: "demo-other",
          slug: "demo-other",
          name: "Lớp Toán & Tư Duy Thầy Hải",
          tagline: "Ôn thi Đại học 9+ · Lời giải ngắn gọn",
          logoUrl: "",
          accent: "cobalt",
          bankId: "VCB",
          bankAccNo: "0123456789",
          bankAccName: "TRAN QUOC HAI",
          tuitionVnd: 250000,
          maxStudents: 40,
          freePreviewCount: 5,
          planId: "pro_299k",
          active: true,
          ownerEmail: "quochai.demo@example.com",
          notice: "Làm nhanh 8 câu Tư duy Toán & kiểm tra công thức đạo hàm trước buổi live tối thứ 5.",
          updatedAt: now - 5000 * 1000
        },
        decks: {
          "math-logic-1": {
            id: "math-logic-1",
            title: "Toán & Tư duy Logic · Đề khởi động",
            kind: "mcq",
            freePreviewCount: 5,
            updatedAt: now - 9000 * 1000,
            items: [
              {
                q: "Đạo hàm của hàm số y = e^(2x + 1) là:",
                opts: ["e^(2x + 1)", "2e^(2x + 1)", "(2x+1)e^(2x)", "2xe^(2x + 1)"],
                ans: 1,
                explain: "Áp dụng công thức (e^u)' = u' · e^u với u = 2x + 1 ⇒ u' = 2.",
                tip: "Hàm mũ e^u giữ nguyên phần đuôi, chỉ nhân thêm u' phía trước."
              },
              {
                q: "Cho cấp số cộng (uₙ) có u₁ = 3 và công sai d = 4. Giá trị của u₆ bằng:",
                opts: ["19", "23", "27", "24"],
                ans: 1,
                explain: "u₆ = u₁ + 5d = 3 + 5·4 = 23.",
                tip: "Bậc chỉ số trừ 1: uₙ = u₁ + (n−1)d."
              },
              {
                q: "Nghiệm của phương trình log₂(x − 1) = 3 là:",
                opts: ["x = 7", "x = 8", "x = 9", "x = 10"],
                ans: 2,
                explain: "Điều kiện x > 1. Đổi sang mũ: x − 1 = 2³ = 8 ⇒ x = 9 (thỏa mãn).",
                tip: "Luôn kiểm tra điều kiện biểu thức trong log > 0 trước khi khoanh!"
              },
              {
                q: "Số cách xếp 5 học sinh khác nhau thành một hàng ngang là:",
                opts: ["25", "60", "120", "720"],
                ans: 2,
                explain: "Hoán vị của 5 phần tử phân biệt là 5! = 5·4·3·2·1 = 120.",
                tip: "Xếp hết n người vào n chỗ → n! ngay lập tức."
              },
              {
                q: "Tích phân ∫₀¹ (3x² + 2x) dx có giá trị bằng:",
                opts: ["1", "2", "3", "5"],
                ans: 1,
                explain: "Nguyên hàm là x³ + x². Thay cận từ 0 đến 1 được (1 + 1) − 0 = 2.",
                tip: "Cận từ 0 đến 1 với đa thức: chỉ cần cộng hệ số của nguyên hàm."
              },
              {
                q: "Trong không gian Oxyz, vectơ pháp tuyến của mặt phẳng 2x − 3y + z − 5 = 0 là:",
                opts: ["(2; 3; 1)", "(2; −3; 1)", "(2; −3; −5)", "(−2; 3; 5)"],
                ans: 1,
                explain: "Hệ số của (x, y, z) chính là tọa độ vectơ pháp tuyến n = (2; −3; 1).",
                tip: "Nhìn thẳng hệ số x, y, z — bỏ qua hằng số tự do D."
              },
              {
                q: "Gieo một con xúc xắc cân đối 2 lần. Xác suất để tổng số chấm bằng 7 là:",
                opts: ["1/6", "1/12", "5/36", "7/36"],
                ans: 0,
                explain: "Có 6 cặp cho tổng 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) trên tổng 36 kết quả → 6/36 = 1/6.",
                tip: "Tổng 7 là tổng phổ biến nhất của 2 xúc xắc, xác suất luôn là 1/6."
              },
              {
                q: "Một hình nón có bán kính đáy r = 3 và đường cao h = 4. Diện tích xung quanh bằng:",
                opts: ["12π", "15π", "20π", "24π"],
                ans: 1,
                explain: "Đường sinh l = √(r² + h²) = 5. Do đó Sxq = πrl = π·3·5 = 15π.",
                tip: "Bộ ba Pythagoras 3–4–5 giúp tính ngay l = 5 không cần bấm máy."
              }
            ]
          },
          "math-formula-1": {
            id: "math-formula-1",
            title: "Công thức Toán 12 trọng tâm",
            kind: "flashcard",
            freePreviewCount: 5,
            updatedAt: now - 4000 * 1000,
            items: [
              { front: "Đạo hàm (ln u)'", back: "u' / u  (điều kiện u > 0)", example: "(ln(x² + 1))' = 2x / (x² + 1)", tip: "Cứ gặp ln là cho ruột xuống mẫu, đạo hàm lên tử." },
              { front: "Thể tích khối chóp", back: "V = (1/3) · B · h", example: "Đáy vuông cạnh a, h = 3a ⇒ V = a³.", tip: "Có đỉnh nhọn (chóp, nón) → luôn có hệ số 1/3!" },
              { front: "Thể tích khối cầu", back: "V = (4/3) · π · R³", example: "R = 3 ⇒ V = 36π.", tip: "Thể tích bậc 3 nên đi với R³ và hệ số 4/3." },
              { front: "Phương trình mặt cầu", back: "(x−a)² + (y−b)² + (z−c)² = R²", example: "Tâm I(1; −2; 3), R = 4 ⇒ (x−1)²+(y+2)²+(z−3)² = 16.", tip: "Đổi dấu khi đọc tọa độ tâm I từ phương trình." },
              { front: "Công thức tổ hợp Cₙᵏ", back: "n! / [k! · (n − k)!]", example: "C₅² = 10.", tip: "Không quan tâm thứ tự (chọn nhóm) → dùng C; có thứ tự → dùng A." },
              { front: "Khoảng cách từ điểm M đến (P)", back: "|Ax₀ + By₀ + Cz₀ + D| / √(A² + B² + C²)", example: "Thay tọa độ M vào vế trái (P), lấy trị tuyệt đối rồi chia |n|.", tip: "Tử thay số + trị tuyệt đối · Mẫu độ dài vectơ pháp tuyến." }
            ]
          }
        },
        members: [
          { uid: "other-m1", displayName: "Gia Huy", bestScore: 100, attempts: 4, totalCorrect: 31, totalAnswered: 32, lastSeenMs: now - 25 * 60 * 1000 },
          { uid: "other-m2", displayName: "Đức Anh", bestScore: 88, attempts: 3, totalCorrect: 21, totalAnswered: 24, lastSeenMs: now - 2 * 3600 * 1000 },
          { uid: "other-m3", displayName: "Phương Nhi", bestScore: 75, attempts: 2, totalCorrect: 12, totalAnswered: 16, lastSeenMs: now - 9 * 3600 * 1000 },
          { uid: "other-m4", displayName: "Tuấn Kiệt", bestScore: 63, attempts: 1, totalCorrect: 5, totalAnswered: 8, lastSeenMs: now - 20 * 3600 * 1000 }
        ],
        invites: [
          { email: "giahuy.math@gmail.com", active: true, addedBy: "quochai.demo@example.com", addedAt: now - 4 * 86400 * 1000 },
          { email: "ducanh.math@gmail.com", active: true, addedBy: "quochai.demo@example.com", addedAt: now - 3 * 86400 * 1000 },
          { email: "phuongnhi.math@gmail.com", active: true, addedBy: "quochai.demo@example.com", addedAt: now - 1 * 86400 * 1000 }
        ]
      }
    };
  }

  var _demoMemory = createSeedDemoStores();

  function getDemoStore(slug) {
    var s = isDemoSlug(slug) ? slug : "demo-class";
    var base = deepClone(_demoMemory[s]);
    try {
      var raw = sessionStorage.getItem(DEMO_OVERRIDE_PREFIX + s);
      if (raw) {
        var ov = JSON.parse(raw);
        if (ov && typeof ov === "object") {
          if (ov.tenant && typeof ov.tenant === "object") {
            base.tenant = Object.assign({}, base.tenant, ov.tenant, { id: s, slug: s });
          }
          if (ov.decks && typeof ov.decks === "object") {
            base.decks = ov.decks;
          }
          if (Array.isArray(ov.members)) {
            base.members = ov.members;
          }
          if (Array.isArray(ov.invites)) {
            base.invites = ov.invites;
          }
        }
      }
    } catch (_e) {}
    return base;
  }

  function setDemoOverride(slug, partial) {
    var s = isDemoSlug(slug) ? slug : "demo-class";
    var cur = getDemoStore(s);
    if (partial && typeof partial === "object") {
      if (partial.tenant) cur.tenant = Object.assign({}, cur.tenant, partial.tenant, { id: s, slug: s });
      if (partial.decks) cur.decks = partial.decks;
      if (Array.isArray(partial.members)) cur.members = partial.members;
      if (Array.isArray(partial.invites)) cur.invites = partial.invites;
    }
    _demoMemory[s] = deepClone(cur);
    try {
      sessionStorage.setItem(DEMO_OVERRIDE_PREFIX + s, JSON.stringify({
        tenant: cur.tenant,
        decks: cur.decks,
        members: cur.members,
        invites: cur.invites
      }));
    } catch (_e) {}
    return deepClone(cur);
  }

  function getDemoUnlocked(slug) {
    var s = isDemoSlug(slug) ? slug : "demo-class";
    try {
      return sessionStorage.getItem(DEMO_UNLOCK_PREFIX + s) === "1";
    } catch (_e) {
      return false;
    }
  }

  function setDemoUnlocked(slug, val) {
    var s = isDemoSlug(slug) ? slug : "demo-class";
    try {
      sessionStorage.setItem(DEMO_UNLOCK_PREFIX + s, val ? "1" : "0");
    } catch (_e) {}
    return Boolean(val);
  }

  /* ===== 30-Min localStorage Read Cache (Spark 0đ Protection) ===== */

  function readCache(key, ttl) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return null;
      var env = JSON.parse(raw);
      if (!env || typeof env !== "object" || !env.ts) return null;
      if (Date.now() - Number(env.ts) > (ttl || DEMO_TTL)) return null;
      return env.data;
    } catch (_e) {
      return null;
    }
  }

  function writeCache(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify({ ts: Date.now(), data: data }));
    } catch (_e) {}
  }

  function removeCache(key) {
    try { localStorage.removeItem(key); } catch (_e) {}
  }

  /* ===== Firebase Handle Helper (graceful offline fallback) ===== */

  function getFbNow() {
    if (window.KETAuth && window.KETAuth._fb && window.KETAuth._fb.db && window.KETAuth._fb.fsMod) {
      return window.KETAuth._fb;
    }
    return null;
  }

  function waitForFb(timeoutMs) {
    var cur = getFbNow();
    if (cur) return Promise.resolve(cur);
    if (!window.KETAuth || !window.KETAuth.configured) return Promise.resolve(null);
    return new Promise(function (resolve) {
      var done = false;
      var timer = setTimeout(function () {
        if (done) return;
        done = true;
        document.removeEventListener("ket-auth-ready", onReady);
        resolve(getFbNow());
      }, timeoutMs || 3500);
      function onReady() {
        if (done) return;
        done = true;
        clearTimeout(timer);
        document.removeEventListener("ket-auth-ready", onReady);
        resolve(getFbNow());
      }
      document.addEventListener("ket-auth-ready", onReady);
    });
  }

  /* ===== RFC-4180 CSV / Excel-Paste (TSV) Parsers ===== */

  function detectDelimiter(rawText) {
    var lines = String(rawText || "").replace(/^\uFEFF/, "").split(/\r\n|\n|\r/);
    var sample = "";
    for (var i = 0; i < lines.length; i++) {
      if (lines[i].trim()) { sample = lines[i]; break; }
    }
    if (!sample) return ",";
    var tabs = 0, commas = 0, semis = 0, inQ = false;
    for (var j = 0; j < sample.length; j++) {
      var ch = sample[j];
      if (ch === '"') {
        if (inQ && sample[j + 1] === '"') j++;
        else inQ = !inQ;
      } else if (!inQ) {
        if (ch === "\t") tabs++;
        else if (ch === ",") commas++;
        else if (ch === ";") semis++;
      }
    }
    if (tabs >= 1 && tabs >= commas && tabs >= semis) return "\t";
    if (semis > commas) return ";";
    return ",";
  }

  function parseDelimited(rawText, delimiter) {
    var text = String(rawText || "").replace(/^\uFEFF/, "");
    var rows = [];
    var row = [];
    var field = "";
    var inQuotes = false;
    var i = 0;
    var len = text.length;

    while (i < len) {
      var ch = text[i];
      if (inQuotes) {
        if (ch === '"') {
          if (i + 1 < len && text[i + 1] === '"') {
            field += '"';
            i += 2;
          } else {
            inQuotes = false;
            i++;
          }
        } else {
          field += ch;
          i++;
        }
      } else {
        if (ch === '"' && field.length === 0) {
          inQuotes = true;
          i++;
        } else if (ch === delimiter) {
          row.push(field.trim());
          field = "";
          i++;
        } else if (ch === "\r" || ch === "\n") {
          row.push(field.trim());
          field = "";
          if (row.some(function (c) { return c.length > 0; })) {
            rows.push(row);
          }
          row = [];
          if (ch === "\r" && text[i + 1] === "\n") i += 2;
          else i++;
        } else {
          field += ch;
          i++;
        }
      }
    }
    if (field.length > 0 || row.length > 0) {
      row.push(field.trim());
      if (row.some(function (c) { return c.length > 0; })) {
        rows.push(row);
      }
    }
    return rows;
  }

  function normHeader(s) {
    return stripDiacritics(String(s || "").trim().toLowerCase()).replace(/[^a-z0-9]/g, "");
  }

  function isMcqHeaderRow(row) {
    if (!row || row.length < 3) return false;
    var c0 = normHeader(row[0]);
    var c1 = normHeader(row[1]);
    var c5 = normHeader(row[5] || "");
    var qMatch = (c0 === "question" || c0 === "cauhoi" || c0 === "debai" || c0 === "q" || c0 === "noidung");
    var optMatch = (c1 === "opta" || c1 === "optiona" || c1 === "a" || c1 === "dapan1" || c1 === "dapana" || c1 === "luachona");
    var ansMatch = (c5 === "answer" || c5 === "ans" || c5 === "dapan" || c5 === "dapandung" || c5 === "ketqua");
    return (qMatch && optMatch) || (qMatch && ansMatch);
  }

  function isFlashcardHeaderRow(row) {
    if (!row || row.length < 2) return false;
    var c0 = normHeader(row[0]);
    var c1 = normHeader(row[1]);
    var fMatch = (c0 === "front" || c0 === "mattruoc" || c0 === "tuvung" || c0 === "word" || c0 === "term" || c0 === "khainiem");
    var bMatch = (c1 === "back" || c1 === "matsau" || c1 === "nghia" || c1 === "meaning" || c1 === "definition" || c1 === "dinhnghia");
    return fMatch && bMatch;
  }

  function parseAnswerIndex(raw) {
    var s = String(raw || "").trim().toUpperCase();
    if (s === "A" || s === "1") return 0;
    if (s === "B" || s === "2") return 1;
    if (s === "C" || s === "3") return 2;
    if (s === "D" || s === "4") return 3;
    return -1;
  }

  function parseMcqTable(rawText) {
    var delimiter = detectDelimiter(rawText);
    var rows = parseDelimited(rawText, delimiter);
    var items = [];
    var errors = [];
    if (!rows.length) {
      return { items: items, errors: ["Chưa có dữ liệu. Hãy dán từ Excel/Sheets hoặc tải file CSV."], delimiter: delimiter };
    }
    var start = isMcqHeaderRow(rows[0]) ? 1 : 0;
    for (var i = start; i < rows.length; i++) {
      var r = rows[i];
      var lineNo = i + 1;
      var q = String(r[0] || "").trim();
      var optA = String(r[1] || "").trim();
      var optB = String(r[2] || "").trim();
      var optC = String(r[3] || "").trim();
      var optD = String(r[4] || "").trim();
      var ansIdx = parseAnswerIndex(r[5]);
      var explain = String(r[6] || "").trim();
      var tip = String(r[7] || "").trim();

      if (!q) {
        errors.push("Dòng " + lineNo + ": thiếu câu hỏi.");
        continue;
      }
      if (!optA || !optB || !optC || !optD) {
        errors.push("Dòng " + lineNo + ": cần đủ 4 đáp án A, B, C, D.");
        continue;
      }
      if (ansIdx < 0) {
        errors.push("Dòng " + lineNo + ": đáp án phải là A/B/C/D hoặc 1/2/3/4 (nhận: \"" + String(r[5] || "") + "\").");
        continue;
      }
      if (items.length >= MAX_DECK_ITEMS) {
        errors.push("Đã đạt trần tối đa " + MAX_DECK_ITEMS + " câu mỗi bộ đề (bỏ qua từ dòng " + lineNo + ").");
        break;
      }
      items.push({
        q: q.slice(0, 1200),
        opts: [optA.slice(0, 400), optB.slice(0, 400), optC.slice(0, 400), optD.slice(0, 400)],
        ans: ansIdx,
        explain: explain.slice(0, 1200),
        tip: tip.slice(0, 500)
      });
    }
    return { items: items, errors: errors, delimiter: delimiter };
  }

  function parseFlashcardTable(rawText) {
    var delimiter = detectDelimiter(rawText);
    var rows = parseDelimited(rawText, delimiter);
    var items = [];
    var errors = [];
    if (!rows.length) {
      return { items: items, errors: ["Chưa có dữ liệu. Hãy dán từ Excel/Sheets hoặc tải file CSV."], delimiter: delimiter };
    }
    var start = isFlashcardHeaderRow(rows[0]) ? 1 : 0;
    for (var i = start; i < rows.length; i++) {
      var r = rows[i];
      var lineNo = i + 1;
      var front = String(r[0] || "").trim();
      var back = String(r[1] || "").trim();
      var example = String(r[2] || "").trim();
      var tip = String(r[3] || "").trim();

      if (!front || !back) {
        errors.push("Dòng " + lineNo + ": cần đủ mặt trước (từ vựng/câu hỏi) và mặt sau (nghĩa/đáp án).");
        continue;
      }
      if (items.length >= MAX_DECK_ITEMS) {
        errors.push("Đã đạt trần tối đa " + MAX_DECK_ITEMS + " thẻ mỗi bộ đề (bỏ qua từ dòng " + lineNo + ").");
        break;
      }
      items.push({
        front: front.slice(0, 400),
        back: back.slice(0, 600),
        example: example.slice(0, 500),
        tip: tip.slice(0, 400)
      });
    }
    return { items: items, errors: errors, delimiter: delimiter };
  }

  function buildSampleCsv(kind) {
    var rows;
    if (kind === "flashcard") {
      rows = [
        ["front", "back", "example", "tip"],
        ["resilient", "kiên cường, hồi phục nhanh", "Resilient learners turn mistakes into practice.", "Gốc Latin 're-salire' = bật ngược trở lại."],
        ["concise", "ngắn gọn, súc tích", "Keep your topic sentence clear and concise.", "Dùng khen bài viết tránh lan man."],
        ["pragmatic", "thực tế, chú trọng hiệu quả", "We need a pragmatic study schedule before exams.", "Trái nghĩa với idealistic (lý tưởng hóa)."]
      ];
    } else {
      rows = [
        ["question", "optA", "optB", "optC", "optD", "answer", "explain", "tip"],
        ["Not only _____ early, but she also brought detailed notes.", "did she arrive", "she arrived", "she did arrive", "arrived she", "A", "Not only đầu câu yêu cầu đảo ngữ ở mệnh đề đầu.", "Phủ định đầu câu → đảo ngữ như câu hỏi."],
        ["Despite _____ heavy rain, the match continued on schedule.", "of", "the", "it was", "although", "B", "Despite đi trực tiếp với cụm danh từ hoặc V-ing.", "Tuyệt đối không viết 'Despite of'."],
        ["The number of applicants _____ doubled since last year.", "have", "are", "has", "were", "3", "'The number of + N số nhiều' luôn chia động từ số ít.", "The number = số ít · A number = số nhiều."]
      ];
    }
    return "\uFEFF" + rows.map(function (r) { return r.map(csvCell).join(","); }).join("\r\n");
  }

  /* ===== Client-Side Logo Compressor (<= 192px, <= 48KB) ===== */

  function compressLogoFile(file) {
    return new Promise(function (resolve, reject) {
      if (!file) return reject(new Error("Chưa chọn file ảnh."));
      var type = String(file.type || "").toLowerCase();
      if (!/^image\/(png|jpeg|jpg|webp|gif)$/.test(type)) {
        return reject(new Error("Chỉ hỗ trợ ảnh PNG, JPG, WEBP hoặc GIF."));
      }
      if (file.size > MAX_LOGO_FILE_BYTES) {
        return reject(new Error("Ảnh gốc vượt quá 10MB. Vui lòng chọn ảnh nhỏ hơn."));
      }
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error("Không đọc được file ảnh.")); };
      reader.onload = function () {
        var img = new Image();
        img.onerror = function () { reject(new Error("File ảnh bị lỗi hoặc không hợp lệ.")); };
        img.onload = function () {
          try {
            var sizes = [192, 160, 128, 96];
            var mimes = ["image/webp", "image/jpeg"];
            var quals = [0.86, 0.72, 0.56, 0.42];
            var canvas = document.createElement("canvas");
            var ctx = canvas.getContext("2d");
            if (!ctx) return reject(new Error("Trình duyệt không hỗ trợ Canvas."));
            var best = "";
            for (var sIdx = 0; sIdx < sizes.length; sIdx++) {
              var maxSide = sizes[sIdx];
              var ratio = Math.min(1, maxSide / Math.max(img.width || 1, img.height || 1));
              var w = Math.max(1, Math.round((img.width || 1) * ratio));
              var h = Math.max(1, Math.round((img.height || 1) * ratio));
              canvas.width = w;
              canvas.height = h;
              ctx.clearRect(0, 0, w, h);
              ctx.fillStyle = "#FFFFFF";
              if (mimes[0] === "image/jpeg") ctx.fillRect(0, 0, w, h);
              ctx.drawImage(img, 0, 0, w, h);
              for (var mIdx = 0; mIdx < mimes.length; mIdx++) {
                var mime = mimes[mIdx];
                if (mime === "image/jpeg") {
                  ctx.clearRect(0, 0, w, h);
                  ctx.fillStyle = "#FFFFFF";
                  ctx.fillRect(0, 0, w, h);
                  ctx.drawImage(img, 0, 0, w, h);
                }
                for (var qIdx = 0; qIdx < quals.length; qIdx++) {
                  var dataUrl = canvas.toDataURL(mime, quals[qIdx]);
                  if (dataUrl.indexOf("data:image/webp") === 0 || dataUrl.indexOf("data:image/jpeg") === 0) {
                    best = dataUrl;
                    if (dataUrl.length <= MAX_LOGO_LEN && isSafeLogoUrl(dataUrl)) {
                      return resolve({ dataUrl: dataUrl, width: w, height: h, bytes: dataUrl.length });
                    }
                  }
                }
              }
            }
            if (best && best.length <= MAX_LOGO_LEN && isSafeLogoUrl(best)) {
              return resolve({ dataUrl: best, bytes: best.length });
            }
            reject(new Error("Ảnh sau khi nén vẫn vượt 48KB. Hãy chọn logo đơn giản hơn."));
          } catch (err) {
            reject(err);
          }
        };
        img.src = String(reader.result || "");
      };
      reader.readAsDataURL(file);
    });
  }

  /* ===== Deck Preview Builder ===== */

  function buildDeckPreview(deck, fallbackFreeCount) {
    var items = Array.isArray(deck.items) ? deck.items : (Array.isArray(deck.freeItems) ? deck.freeItems : []);
    var freeCount = Math.max(1, Math.min(15, Number(deck.freePreviewCount) || Number(fallbackFreeCount) || 5));
    var totalItems = Number(deck.totalItems) || items.length;
    var freeItems = Array.isArray(deck.freeItems) && !Array.isArray(deck.items)
      ? deck.freeItems.slice(0, freeCount)
      : items.slice(0, freeCount);
    return {
      id: deck.id,
      title: String(deck.title || "Bộ đề chưa đặt tên"),
      kind: deck.kind === "flashcard" ? "flashcard" : "mcq",
      totalItems: totalItems,
      freePreviewCount: freeCount,
      freeItems: freeItems,
      updatedAt: Number(deck.updatedAt) || Date.now()
    };
  }

  /* ===== Firestore + Demo Store Operations ===== */

  async function loadTenant(slug, opts) {
    var clean = normalizeSlug(slug) || "demo-class";
    var force = Boolean(opts && opts.force);
    if (isDemoSlug(clean)) {
      return getDemoStore(clean).tenant;
    }
    var cacheKey = TENANT_CACHE_PREFIX + clean;
    if (!force) {
      var cached = readCache(cacheKey, DEMO_TTL);
      if (cached && cached.slug) return cached;
    }
    var fb = await waitForFb();
    if (!fb) {
      var stale = readCache(cacheKey, 7 * 86400 * 1000);
      if (stale) return stale;
      throw new Error("Không kết nối được Firebase để tải thông tin lớp học.");
    }
    var fs = fb.fsMod;
    var snap = await fs.getDoc(fs.doc(fb.db, "tenants", clean));
    if (!snap.exists()) return null;
    var data = Object.assign({ id: snap.id, slug: snap.id }, snap.data() || {});
    writeCache(cacheKey, data);
    return data;
  }

  async function listDeckPreviews(tid, opts) {
    var clean = normalizeSlug(tid) || "demo-class";
    var force = Boolean(opts && opts.force);
    if (isDemoSlug(clean)) {
      var store = getDemoStore(clean);
      var out = [];
      Object.keys(store.decks).forEach(function (dk) {
        out.push(buildDeckPreview(store.decks[dk], store.tenant.freePreviewCount));
      });
      out.sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });
      return out;
    }
    var cacheKey = DECKS_CACHE_PREFIX + clean;
    if (!force) {
      var cached = readCache(cacheKey, DEMO_TTL);
      if (Array.isArray(cached)) return cached;
    }
    var fb = await waitForFb();
    if (!fb) {
      var stale = readCache(cacheKey, 7 * 86400 * 1000);
      return Array.isArray(stale) ? stale : [];
    }
    var fs = fb.fsMod;
    var qs = await fs.getDocs(fs.collection(fb.db, "tenants", clean, "decks"));
    var list = [];
    qs.forEach(function (d) {
      var val = Object.assign({ id: d.id }, d.data() || {});
      list.push(buildDeckPreview(val, val.freePreviewCount || 5));
    });
    list.sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });
    writeCache(cacheKey, list);
    return list;
  }

  async function loadFullDeck(tid, deckId) {
    var clean = normalizeSlug(tid) || "demo-class";
    var did = String(deckId || "").trim();
    if (!did) return null;
    if (isDemoSlug(clean)) {
      var store = getDemoStore(clean);
      return store.decks[did] ? deepClone(store.decks[did]) : null;
    }
    var fb = await waitForFb();
    if (!fb) return null;
    var fs = fb.fsMod;
    try {
      var snap = await fs.getDoc(fs.doc(fb.db, "tenants", clean, "full_decks", did));
      if (!snap.exists()) return null;
      return Object.assign({ id: snap.id }, snap.data() || {});
    } catch (_err) {
      return null;
    }
  }

  async function checkStudentAccess(tid, user) {
    var clean = normalizeSlug(tid) || "demo-class";
    if (isDemoSlug(clean)) {
      var demoUnlocked = getDemoUnlocked(clean);
      return { unlocked: demoUnlocked, reason: demoUnlocked ? "demo_unlocked" : "demo_locked" };
    }
    var u = user || (window.KETAuth && window.KETAuth.getUser ? window.KETAuth.getUser() : null);
    if (!u) return { unlocked: false, reason: "guest" };
    if (isPlatformAdmin(u)) return { unlocked: true, reason: "admin" };
    var tenant = await loadTenant(clean).catch(function () { return null; });
    if (tenant && isTenantOwner(tenant, u)) return { unlocked: true, reason: "owner" };
    var email = getUserEmailLower(u);
    if (!email) return { unlocked: false, reason: "no_email" };
    var fb = await waitForFb();
    if (!fb) return { unlocked: false, reason: "offline" };
    var fs = fb.fsMod;
    try {
      var snap = await fs.getDoc(fs.doc(fb.db, "tenants", clean, "invites", email));
      if (snap.exists() && snap.data() && snap.data().active === true) {
        return { unlocked: true, reason: "invited" };
      }
      return { unlocked: false, reason: "not_invited" };
    } catch (_err) {
      return { unlocked: false, reason: "check_failed" };
    }
  }

  async function listMembers(tid) {
    var clean = normalizeSlug(tid) || "demo-class";
    if (isDemoSlug(clean)) {
      var list = getDemoStore(clean).members.slice();
      list.sort(function (a, b) { return (b.bestScore || 0) - (a.bestScore || 0) || (b.totalCorrect || 0) - (a.totalCorrect || 0); });
      return list;
    }
    var fb = await waitForFb();
    if (!fb) return [];
    var fs = fb.fsMod;
    try {
      var qs = await fs.getDocs(fs.collection(fb.db, "tenants", clean, "members"));
      var out = [];
      qs.forEach(function (d) {
        out.push(Object.assign({ uid: d.id }, d.data() || {}));
      });
      out.sort(function (a, b) { return (b.bestScore || 0) - (a.bestScore || 0) || (b.totalCorrect || 0) - (a.totalCorrect || 0); });
      return out;
    } catch (_err) {
      return [];
    }
  }

  async function saveMemberScore(tid, user, statsPatch) {
    var clean = normalizeSlug(tid) || "demo-class";
    var patch = statsPatch || {};
    var score = Math.max(0, Math.min(100, Math.round(Number(patch.score) || 0)));
    var deltaCorrect = Math.max(0, Math.round(Number(patch.correct) || 0));
    var deltaAnswered = Math.max(0, Math.round(Number(patch.total) || 0));
    var incAttempt = patch.incAttempt !== false;
    var displayName = safeDisplayNameFromUser(user) || (isDemoSlug(clean) ? "Bạn (Khách Demo)" : "Học viên");
    var uid = (user && user.uid) ? String(user.uid) : ("guest-" + clean);
    var now = Date.now();

    if (isDemoSlug(clean)) {
      var store = getDemoStore(clean);
      var members = store.members.slice();
      var idx = -1;
      for (var i = 0; i < members.length; i++) {
        if (members[i].uid === uid) { idx = i; break; }
      }
      if (idx >= 0) {
        var m = members[idx];
        members[idx] = {
          uid: uid,
          displayName: user ? displayName : "Bạn (Khách Demo)",
          bestScore: Math.max(Number(m.bestScore) || 0, score),
          attempts: (Number(m.attempts) || 0) + (incAttempt ? 1 : 0),
          totalCorrect: (Number(m.totalCorrect) || 0) + deltaCorrect,
          totalAnswered: (Number(m.totalAnswered) || 0) + deltaAnswered,
          lastSeenMs: now
        };
      } else {
        members.push({
          uid: uid,
          displayName: user ? displayName : "Bạn (Khách Demo)",
          bestScore: score,
          attempts: incAttempt ? 1 : 0,
          totalCorrect: deltaCorrect,
          totalAnswered: deltaAnswered,
          lastSeenMs: now
        });
      }
      setDemoOverride(clean, { members: members });
      return members;
    }

    if (!user || !user.uid) return null;
    var fb = await waitForFb();
    if (!fb) return null;
    var fs = fb.fsMod;
    var ref = fs.doc(fb.db, "tenants", clean, "members", uid);
    var prev = {};
    try {
      var snap = await fs.getDoc(ref);
      if (snap.exists()) prev = snap.data() || {};
    } catch (_e) {}
    var payload = {
      uid: uid,
      displayName: displayName,
      bestScore: Math.max(Number(prev.bestScore) || 0, score),
      attempts: (Number(prev.attempts) || 0) + (incAttempt ? 1 : 0),
      totalCorrect: (Number(prev.totalCorrect) || 0) + deltaCorrect,
      totalAnswered: (Number(prev.totalAnswered) || 0) + deltaAnswered,
      lastSeenMs: now
    };
    await fs.setDoc(ref, payload, { merge: true });
    return payload;
  }

  async function saveTenantSettings(tid, patch) {
    var clean = normalizeSlug(tid) || "demo-class";
    var src = patch || {};
    var filtered = { updatedAt: Date.now() };
    for (var i = 0; i < TEACHER_ALLOWED_FIELDS.length; i++) {
      var f = TEACHER_ALLOWED_FIELDS[i];
      if (Object.prototype.hasOwnProperty.call(src, f) && f !== "updatedAt") {
        filtered[f] = src[f];
      }
    }
    if (filtered.name !== undefined) filtered.name = String(filtered.name || "").trim().slice(0, 90);
    if (filtered.tagline !== undefined) filtered.tagline = String(filtered.tagline || "").trim().slice(0, 140);
    if (filtered.notice !== undefined) filtered.notice = String(filtered.notice || "").trim().slice(0, 320);
    if (filtered.accent !== undefined) filtered.accent = normalizeAccent(filtered.accent);
    if (filtered.freePreviewCount !== undefined) {
      filtered.freePreviewCount = Math.max(1, Math.min(15, Math.round(Number(filtered.freePreviewCount) || 5)));
    }
    if (filtered.bankId !== undefined) filtered.bankId = normalizeBankId(filtered.bankId);
    if (filtered.bankAccNo !== undefined) filtered.bankAccNo = String(filtered.bankAccNo || "").trim().replace(/[^A-Za-z0-9]/g, "").slice(0, 32);
    if (filtered.bankAccName !== undefined) filtered.bankAccName = stripDiacritics(String(filtered.bankAccName || "").trim()).toUpperCase().slice(0, 64);
    if (filtered.tuitionVnd !== undefined) filtered.tuitionVnd = Math.max(0, Math.round(Number(filtered.tuitionVnd) || 0));
    if (filtered.logoUrl !== undefined) {
      var lu = String(filtered.logoUrl || "").trim();
      if (lu && !isSafeLogoUrl(lu)) {
        throw new Error("Logo URL không hợp lệ (chỉ nhận https:// hoặc ảnh nén <= 48KB).");
      }
      filtered.logoUrl = lu;
    }

    if (isDemoSlug(clean)) {
      var updated = setDemoOverride(clean, { tenant: filtered });
      return updated.tenant;
    }
    var fb = await waitForFb();
    if (!fb) throw new Error("Firebase chưa sẵn sàng.");
    var fs = fb.fsMod;
    await fs.setDoc(fs.doc(fb.db, "tenants", clean), filtered, { merge: true });
    removeCache(TENANT_CACHE_PREFIX + clean);
    return loadTenant(clean, { force: true });
  }

  async function saveDeck(tid, deck) {
    var clean = normalizeSlug(tid) || "demo-class";
    var d = deck || {};
    var title = String(d.title || "").trim().slice(0, 120);
    if (!title) throw new Error("Vui lòng nhập tên bộ đề.");
    var kind = d.kind === "flashcard" ? "flashcard" : "mcq";
    var items = Array.isArray(d.items) ? d.items : [];
    if (!items.length) throw new Error("Bộ đề phải có ít nhất 1 mục hợp lệ.");
    if (items.length > MAX_DECK_ITEMS) {
      throw new Error("Bộ đề vượt giới hạn " + MAX_DECK_ITEMS + " câu/thẻ.");
    }
    var tenant = await loadTenant(clean).catch(function () { return null; });
    var freeCount = Math.max(1, Math.min(15, Number(d.freePreviewCount) || (tenant && Number(tenant.freePreviewCount)) || 5));
    var deckId = safeDeckId(d.id || title);
    var now = Date.now();
    var fullDoc = {
      id: deckId,
      title: title,
      kind: kind,
      totalItems: items.length,
      freePreviewCount: freeCount,
      items: items,
      updatedAt: now
    };
    var bytes = utf8ByteLength(JSON.stringify(fullDoc));
    if (bytes > MAX_DECK_BYTES) {
      throw new Error("Dung lượng bộ đề (" + Math.round(bytes / 1024) + "KB) vượt trần 750KB của Firestore. Hãy tách thành 2 bộ đề nhỏ hơn.");
    }
    var previewDoc = {
      id: deckId,
      title: title,
      kind: kind,
      totalItems: items.length,
      freePreviewCount: freeCount,
      freeItems: items.slice(0, freeCount),
      updatedAt: now
    };

    if (isDemoSlug(clean)) {
      var store = getDemoStore(clean);
      var decks = deepClone(store.decks);
      decks[deckId] = fullDoc;
      setDemoOverride(clean, { decks: decks });
      return previewDoc;
    }

    var fb = await waitForFb();
    if (!fb) throw new Error("Firebase chưa sẵn sàng.");
    var fs = fb.fsMod;
    await fs.setDoc(fs.doc(fb.db, "tenants", clean, "full_decks", deckId), fullDoc);
    await fs.setDoc(fs.doc(fb.db, "tenants", clean, "decks", deckId), previewDoc);
    removeCache(DECKS_CACHE_PREFIX + clean);
    return previewDoc;
  }

  async function deleteDeck(tid, deckId) {
    var clean = normalizeSlug(tid) || "demo-class";
    var did = String(deckId || "").trim();
    if (!did) return;
    if (isDemoSlug(clean)) {
      var store = getDemoStore(clean);
      var decks = deepClone(store.decks);
      delete decks[did];
      setDemoOverride(clean, { decks: decks });
      return;
    }
    var fb = await waitForFb();
    if (!fb) throw new Error("Firebase chưa sẵn sàng.");
    var fs = fb.fsMod;
    await fs.deleteDoc(fs.doc(fb.db, "tenants", clean, "decks", did));
    await fs.deleteDoc(fs.doc(fb.db, "tenants", clean, "full_decks", did)).catch(function () {});
    removeCache(DECKS_CACHE_PREFIX + clean);
  }

  async function listInvites(tid) {
    var clean = normalizeSlug(tid) || "demo-class";
    if (isDemoSlug(clean)) {
      var list = getDemoStore(clean).invites.slice();
      list.sort(function (a, b) { return (b.addedAt || 0) - (a.addedAt || 0); });
      return list;
    }
    var fb = await waitForFb();
    if (!fb) throw new Error("Firebase chưa sẵn sàng.");
    var fs = fb.fsMod;
    var qs = await fs.getDocs(fs.collection(fb.db, "tenants", clean, "invites"));
    var out = [];
    qs.forEach(function (d) {
      var data = d.data() || {};
      out.push(Object.assign({ email: d.id }, data));
    });
    out.sort(function (a, b) { return (b.addedAt || 0) - (a.addedAt || 0); });
    return out;
  }

  async function bulkAddInvites(tid, emails, maxStudents, addedBy) {
    var clean = normalizeSlug(tid) || "demo-class";
    var limit = Math.max(1, Math.round(Number(maxStudents) || 30));
    var rawList = Array.isArray(emails) ? emails : String(emails || "").split(/[\n,;]+/);
    var valid = [];
    var invalid = [];
    var seen = {};
    for (var i = 0; i < rawList.length; i++) {
      var raw = String(rawList[i] || "").trim();
      if (!raw) continue;
      var em = safeEmailLower(raw);
      if (!em) {
        invalid.push(raw);
        continue;
      }
      if (!seen[em]) {
        seen[em] = true;
        valid.push(em);
      }
    }
    if (!valid.length) {
      throw new Error(invalid.length ? "Không tìm thấy Gmail hợp lệ nào." : "Vui lòng nhập ít nhất 1 Gmail học viên.");
    }

    var existing = await listInvites(clean);
    var map = {};
    var currentActive = 0;
    for (var j = 0; j < existing.length; j++) {
      var ex = existing[j];
      var key = safeEmailLower(ex.email);
      if (!key) continue;
      map[key] = ex;
      if (ex.active === true) currentActive++;
    }

    var toActivate = valid.filter(function (em) {
      return !(map[em] && map[em].active === true);
    });
    if (currentActive + toActivate.length > limit) {
      var remain = Math.max(0, limit - currentActive);
      throw new Error(
        "Vượt hạn mức gói (" + limit + " HV). Hiện đang mở " + currentActive +
        " HV, bạn chỉ còn " + remain + " chỗ trống (đang muốn thêm " + toActivate.length + " HV)."
      );
    }

    var now = Date.now();
    var by = String(addedBy || "teacher").slice(0, 100);
    if (isDemoSlug(clean)) {
      var store = getDemoStore(clean);
      var invites = store.invites.slice();
      var idxByEmail = {};
      for (var k = 0; k < invites.length; k++) idxByEmail[safeEmailLower(invites[k].email)] = k;
      toActivate.forEach(function (em) {
        var row = { email: em, active: true, addedBy: by, addedAt: now, updatedAt: now };
        if (idxByEmail[em] !== undefined) invites[idxByEmail[em]] = row;
        else invites.push(row);
      });
      setDemoOverride(clean, { invites: invites });
      return { added: toActivate.length, skipped: valid.length - toActivate.length, invalid: invalid, activeCount: currentActive + toActivate.length };
    }

    var fb = await waitForFb();
    if (!fb) throw new Error("Firebase chưa sẵn sàng.");
    var fs = fb.fsMod;
    for (var m = 0; m < toActivate.length; m++) {
      var target = toActivate[m];
      await fs.setDoc(fs.doc(fb.db, "tenants", clean, "invites", target), {
        email: target,
        active: true,
        addedBy: by,
        addedAt: now,
        updatedAt: now
      }, { merge: true });
    }
    return { added: toActivate.length, skipped: valid.length - toActivate.length, invalid: invalid, activeCount: currentActive + toActivate.length };
  }

  async function toggleInvite(tid, emailLower, active) {
    var clean = normalizeSlug(tid) || "demo-class";
    var em = safeEmailLower(emailLower);
    if (!em) throw new Error("Gmail không hợp lệ.");
    if (active) {
      var tenant = await loadTenant(clean).catch(function () { return null; });
      var limit = (tenant && Number(tenant.maxStudents)) || 30;
      var existing = await listInvites(clean);
      var activeCount = existing.filter(function (x) { return x.active === true && safeEmailLower(x.email) !== em; }).length;
      if (activeCount + 1 > limit) {
        throw new Error("Đã đạt trần gói (" + limit + " HV). Tắt 1 học viên cũ trước khi bật lại.");
      }
    }
    var now = Date.now();
    if (isDemoSlug(clean)) {
      var store = getDemoStore(clean);
      var invites = store.invites.map(function (x) {
        if (safeEmailLower(x.email) === em) return Object.assign({}, x, { active: Boolean(active), updatedAt: now });
        return x;
      });
      setDemoOverride(clean, { invites: invites });
      return;
    }
    var fb = await waitForFb();
    if (!fb) throw new Error("Firebase chưa sẵn sàng.");
    var fs = fb.fsMod;
    await fs.setDoc(fs.doc(fb.db, "tenants", clean, "invites", em), {
      active: Boolean(active),
      updatedAt: now
    }, { merge: true });
  }

  async function deleteInvite(tid, emailLower) {
    var clean = normalizeSlug(tid) || "demo-class";
    var em = safeEmailLower(emailLower);
    if (!em) return;
    if (isDemoSlug(clean)) {
      var store = getDemoStore(clean);
      var invites = store.invites.filter(function (x) { return safeEmailLower(x.email) !== em; });
      setDemoOverride(clean, { invites: invites });
      return;
    }
    var fb = await waitForFb();
    if (!fb) throw new Error("Firebase chưa sẵn sàng.");
    var fs = fb.fsMod;
    await fs.deleteDoc(fs.doc(fb.db, "tenants", clean, "invites", em));
  }

  /* ===== Platform Admin Helpers ===== */

  async function listAllTenants() {
    var fb = await waitForFb();
    if (!fb) return [];
    var fs = fb.fsMod;
    var qs = await fs.getDocs(fs.collection(fb.db, "tenants"));
    var out = [];
    qs.forEach(function (d) {
      out.push(Object.assign({ id: d.id, slug: d.id }, d.data() || {}));
    });
    out.sort(function (a, b) { return (b.updatedAt || b.createdAt || 0) - (a.updatedAt || a.createdAt || 0); });
    return out;
  }

  async function createTenant(doc) {
    var d = doc || {};
    var slug = normalizeSlug(d.slug || d.id || d.name);
    if (!slug || isDemoSlug(slug)) {
      throw new Error("Slug không hợp lệ (3–40 ký tự a-z, 0-9, dấu gạch ngang, không trùng demo-class/demo-other).");
    }
    var plan = getPlanMeta(d.planId);
    var now = Date.now();
    var payload = {
      id: slug,
      slug: slug,
      name: String(d.name || "Lớp học mới").trim().slice(0, 90),
      tagline: String(d.tagline || "").trim().slice(0, 140),
      logoUrl: d.logoUrl && isSafeLogoUrl(d.logoUrl) ? String(d.logoUrl).trim() : "",
      accent: normalizeAccent(d.accent || "crimson"),
      ownerEmail: safeEmailLower(d.ownerEmail) || "",
      bankId: normalizeBankId(d.bankId || "MB"),
      bankAccNo: String(d.bankAccNo || "").trim().replace(/[^A-Za-z0-9]/g, "").slice(0, 32),
      bankAccName: stripDiacritics(String(d.bankAccName || "").trim()).toUpperCase().slice(0, 64),
      tuitionVnd: Math.max(0, Math.round(Number(d.tuitionVnd) || plan.priceVnd)),
      planId: plan.id,
      maxStudents: Math.max(1, Math.round(Number(d.maxStudents) || plan.maxStudents)),
      freePreviewCount: Math.max(1, Math.min(15, Math.round(Number(d.freePreviewCount) || 5))),
      notice: String(d.notice || "").trim().slice(0, 320),
      active: d.active !== false,
      createdAt: now,
      updatedAt: now
    };
    var fb = await waitForFb();
    if (!fb) throw new Error("Firebase chưa sẵn sàng.");
    var fs = fb.fsMod;
    await fs.setDoc(fs.doc(fb.db, "tenants", slug), payload);
    removeCache(TENANT_CACHE_PREFIX + slug);
    return payload;
  }

  async function adminToggleTenant(tid, active) {
    var clean = normalizeSlug(tid);
    if (!clean || isDemoSlug(clean)) throw new Error("Không thể tắt/mở lớp Demo.");
    var fb = await waitForFb();
    if (!fb) throw new Error("Firebase chưa sẵn sàng.");
    var fs = fb.fsMod;
    await fs.setDoc(fs.doc(fb.db, "tenants", clean), { active: Boolean(active), updatedAt: Date.now() }, { merge: true });
    removeCache(TENANT_CACHE_PREFIX + clean);
  }

  async function adminDeleteTenant(tid) {
    var clean = normalizeSlug(tid);
    if (!clean || isDemoSlug(clean)) throw new Error("Không thể xóa lớp Demo.");
    var fb = await waitForFb();
    if (!fb) throw new Error("Firebase chưa sẵn sàng.");
    var fs = fb.fsMod;
    await fs.deleteDoc(fs.doc(fb.db, "tenants", clean));
    removeCache(TENANT_CACHE_PREFIX + clean);
    removeCache(DECKS_CACHE_PREFIX + clean);
  }

  window.LMSTenantCore = {
    ACCENTS: ACCENTS,
    BANKS: BANKS,
    PLANS: PLANS,
    DEMO_TTL: DEMO_TTL,
    MAX_DECK_BYTES: MAX_DECK_BYTES,
    MAX_LOGO_LEN: MAX_LOGO_LEN,
    MAX_DECK_ITEMS: MAX_DECK_ITEMS,

    esc: esc,
    normalizeSlug: normalizeSlug,
    getSlugFromUrl: getSlugFromUrl,
    isDemoSlug: isDemoSlug,
    isSafeLogoUrl: isSafeLogoUrl,
    normalizeAccent: normalizeAccent,
    getAccentMeta: getAccentMeta,
    normalizeBankId: normalizeBankId,
    getBankName: getBankName,
    getPlanMeta: getPlanMeta,
    maskEmail: maskEmail,
    safeEmailLower: safeEmailLower,
    formatVnd: formatVnd,
    buildVietQrUrl: buildVietQrUrl,
    csvCell: csvCell,
    getUserEmailLower: getUserEmailLower,
    isPlatformAdmin: isPlatformAdmin,
    isTenantOwner: isTenantOwner,

    parseMcqTable: parseMcqTable,
    parseFlashcardTable: parseFlashcardTable,
    buildSampleCsv: buildSampleCsv,
    compressLogoFile: compressLogoFile,

    loadTenant: loadTenant,
    listDeckPreviews: listDeckPreviews,
    loadFullDeck: loadFullDeck,
    checkStudentAccess: checkStudentAccess,
    listMembers: listMembers,
    saveMemberScore: saveMemberScore,
    saveTenantSettings: saveTenantSettings,
    saveDeck: saveDeck,
    deleteDeck: deleteDeck,
    listInvites: listInvites,
    bulkAddInvites: bulkAddInvites,
    toggleInvite: toggleInvite,
    deleteInvite: deleteInvite,
    listAllTenants: listAllTenants,
    createTenant: createTenant,
    adminToggleTenant: adminToggleTenant,
    adminDeleteTenant: adminDeleteTenant,

    getDemoStore: getDemoStore,
    setDemoOverride: setDemoOverride,
    getDemoUnlocked: getDemoUnlocked,
    setDemoUnlocked: setDemoUnlocked,
    waitForFb: waitForFb
  };
})();
