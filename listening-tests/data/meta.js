/*
 * CEFR Listening A1–C2 — Metadata, Diagnostic Skills, Catalog & Dynamic Level Loader
 * Authentic Cambridge / CEFR real-exam format (30 core tests, 800 questions + weekly batches).
 */
(function () {
  "use strict";

  window.LTData = window.LTData || {};
  window.LTDailyTests = window.LTDailyTests || {};

  var ASSET_VER = "202606lt4";

  var LEVELS = [
    {
      id: "A1",
      name: "A1 Beginner",
      cambridge: "CEFR A1 / Starters–Movers",
      badge: "Cơ bản",
      color: "#22C55E",
      desc: "4 Part · 20 câu — Hội thoại ngắn, điền biểu mẫu, nối cặp A–G & Đúng/Sai.",
      targetScore: 70
    },
    {
      id: "A2",
      name: "A2 Elementary",
      cambridge: "A2 Key (KET 2020)",
      badge: "Nền tảng KET",
      color: "#0EA5E9",
      desc: "5 Part · 25 câu chuẩn KET 2020 — Trắc nghiệm, điền ghi chú, hội thoại dài & nối A–H.",
      targetScore: 70
    },
    {
      id: "B1",
      name: "B1 Intermediate",
      cambridge: "B1 Preliminary (PET)",
      badge: "Trung cấp PET",
      color: "#F59E0B",
      desc: "4 Part · 25 câu chuẩn PET — Hội thoại ngắn, thái độ, điền ghi chú & phỏng vấn.",
      targetScore: 68
    },
    {
      id: "B2",
      name: "B2 Upper-Int",
      cambridge: "B2 First (FCE)",
      badge: "Khá giỏi FCE",
      color: "#F97316",
      desc: "4 Part · 30 câu chuẩn FCE — 8 trích đoạn, điền câu, nối 5 người nói A–H & phỏng vấn.",
      targetScore: 65
    },
    {
      id: "C1",
      name: "C1 Advanced",
      cambridge: "C1 Advanced (CAE)",
      badge: "Nâng cao CAE",
      color: "#A855F7",
      desc: "4 Part · 30 câu chuẩn CAE — 3 trích đoạn kép, điền câu, MCQ 4 lựa chọn A–D & nối 2 nhiệm vụ A–H.",
      targetScore: 65
    },
    {
      id: "C2",
      name: "C2 Proficiency",
      cambridge: "C2 Proficiency (CPE)",
      badge: "Thành thạo CPE",
      color: "#EF4444",
      desc: "4 Part · 30 câu chuẩn CPE — Trích đoạn sắc thái, điền câu chuyên sâu, MCQ A–D & nối 2 nhiệm vụ A–H.",
      targetScore: 62
    }
  ];

  var SKILLS = {
    distractor: {
      id: "distractor",
      label: "Bẫy đổi ý / Thông tin nhiễu",
      shortLabel: "Bẫy đổi ý",
      color: "#F97316",
      whyCommon: "Người nói thường nhắc tới lựa chọn sai trước rồi mới chốt lại bằng 'actually', 'instead', 'I changed my mind' hoặc 'but now'.",
      drills: [
        "Nghe hết cả câu sau từ nối chuyển ý (but, actually, however, instead) rồi mới chọn đáp án.",
        "Gạch nháp nhanh cả 2 phương án được nhắc tới, đánh dấu X vào cái bị hủy/từ chối.",
        "Đừng bấm chọn ngay khi nghe thấy từ khóa giống hệt phương án A/B/C."
      ],
      gameUrl: "../ket-fire/",
      gameLabel: "Luyện phản xạ nhanh trên KET FIRE"
    },
    paraphrase: {
      id: "paraphrase",
      label: "Diễn đạt đồng nghĩa (Paraphrase)",
      shortLabel: "Đồng nghĩa",
      color: "#0EA5E9",
      whyCommon: "Đề thi hiếm khi lặp nguyên văn từ trong câu hỏi mà đổi sang từ đồng nghĩa hoặc cách diễn đạt khác nghĩa tương đương.",
      drills: [
        "Trước khi bấm Play, gạch từ khóa câu hỏi và tự nhẩm 2 cách nói khác bằng tiếng Anh.",
        "So sánh nghĩa cả cụm thay vì dò từng từ giống hệt.",
        "Ghi lại cặp paraphrase sau mỗi câu sai vào sổ từ cá nhân."
      ],
      gameUrl: "../ket-play/",
      gameLabel: "Ghép cụm đồng nghĩa ở KET Play (Synonym Link)"
    },
    detail_num: {
      id: "detail_num",
      label: "Số, Ngày, Giờ & Đánh vần",
      shortLabel: "Số & Chính tả",
      color: "#FACC15",
      whyCommon: "Dễ nhầm cặp số -teen/-ty (15 vs 50), âm chữ cái tương tự (B/P, E/I, G/J), ngày/tháng và đơn vị tiền tệ.",
      drills: [
        "Phân biệt trọng âm: thir-TEEN (nhấn cuối) vs THIR-ty (nhấn đầu).",
        "Luyện viết chính tả tên riêng, địa chỉ và giờ dạng số ngay khi nghe lần 1.",
        "Luôn kiểm tra đơn vị (£, km, mins, am/pm) và dạng số ít/nhiều sau khi điền."
      ],
      gameUrl: "../ket-play/",
      gameLabel: "Luyện đánh vần ở KET Play (Spelling Bee)"
    },
    negation: {
      id: "negation",
      label: "Phủ định & Tương phản",
      shortLabel: "Phủ định",
      color: "#EF4444",
      whyCommon: "Các dạng phủ định nuốt âm (can't, won't, didn't, hardly, rarely, neither) và câu 'not as ... as' rất dễ bị nghe thành khẳng định.",
      drills: [
        "Chú ý trọng âm và đuôi /t/ mờ ở can't, wasn't, wouldn't, isn't.",
        "Học nhóm từ 'phủ định ẩn': hardly, barely, seldom, refuse, avoid, too late to.",
        "Bật chế độ Nghe thuần để tai quen với nhịp nuốt âm tự nhiên."
      ],
      gameUrl: "../ket-krunker/",
      gameLabel: "Luyện Nghe thuần trong KRUNKER.KET"
    },
    main_idea: {
      id: "main_idea",
      label: "Ý chính & Mục đích bài nói",
      shortLabel: "Ý chính",
      color: "#22C55E",
      whyCommon: "Thí sinh hay sa vào một chi tiết nhỏ ở giữa bài mà bỏ qua câu mở đầu/kết luận nêu mục đích thật của người nói.",
      drills: [
        "Tập trung mạnh vào 2 câu đầu (đặt vấn đề) và 2 câu cuối (chốt thông điệp).",
        "Tự hỏi: 'Người nói muốn thuyết phục, phàn nàn, thông báo hay khuyên điều gì?'",
        "Loại ngay phương án chỉ đúng cho một ví dụ phụ chứ không bao quát cả đoạn."
      ],
      gameUrl: "../ket-play/",
      gameLabel: "Luyện hiểu ngữ cảnh ở KET Play (Context Listen)"
    },
    inference: {
      id: "inference",
      label: "Thái độ, Ngụ ý & Suy luận",
      shortLabel: "Suy luận",
      color: "#A855F7",
      whyCommon: "Đáp án không được nói thẳng mà phải suy từ giọng điệu, tính từ đánh giá (mildly skeptical, relieved, reluctant) và ngữ cảnh.",
      drills: [
        "Để ý các từ chỉ thái độ (unfortunately, surprisingly, frankly, I'd rather, even so).",
        "Loại bỏ phương án quá cực đoan (always, completely useless, furious) nếu giọng nói trung tính.",
        "Đọc kỹ tính từ trong phương án A/B/C/D trước khi nghe lần 2."
      ],
      gameUrl: "../ket-krunker/",
      gameLabel: "Tăng vốn từ nâng cao ở KRUNKER.KET (100 từ)"
    }
  };

  var SKILL_LIST = Object.keys(SKILLS).map(function (k) { return SKILLS[k]; });

  var CATALOG = [
    // A1 (4 Parts, 20q, 20 min)
    { id: "a1-t1", level: "A1", index: 1, free: true,  title: "Daily Greetings & Family Plans", topic: "Family & Daily Life", durationMin: 20, parts: 4, questions: 20 },
    { id: "a1-t2", level: "A1", index: 2, free: true,  title: "Shopping at the Corner Market", topic: "Food & Shopping", durationMin: 20, parts: 4, questions: 20 },
    { id: "a1-t3", level: "A1", index: 3, free: false, title: "My Classroom & School Timetable", topic: "School & Study", durationMin: 20, parts: 4, questions: 20 },
    { id: "a1-t4", level: "A1", index: 4, free: false, title: "Weekend Weather & Park Activities", topic: "Weather & Free Time", durationMin: 20, parts: 4, questions: 20 },
    { id: "a1-t5", level: "A1", index: 5, free: false, title: "Bus Stop Directions & Town Places", topic: "Transport & Town", durationMin: 20, parts: 4, questions: 20 },
    // A2 (5 Parts, 25q, 30 min — A2 Key 2020)
    { id: "a2-t1", level: "A2", index: 1, free: true,  title: "City Library Membership & Study Rooms", topic: "Education & Services", durationMin: 30, parts: 5, questions: 25 },
    { id: "a2-t2", level: "A2", index: 2, free: true,  title: "Booking a Coastal Train Weekend", topic: "Travel & Transport", durationMin: 30, parts: 5, questions: 25 },
    { id: "a2-t3", level: "A2", index: 3, free: false, title: "New Sports Centre & Fitness Classes", topic: "Sport & Health", durationMin: 30, parts: 5, questions: 25 },
    { id: "a2-t4", level: "A2", index: 4, free: false, title: "Cooking Club & Farmers Market Day", topic: "Food & Hobbies", durationMin: 30, parts: 5, questions: 25 },
    { id: "a2-t5", level: "A2", index: 5, free: false, title: "Part-Time Cafe Job & Cinema Visit", topic: "Work & Entertainment", durationMin: 30, parts: 5, questions: 25 },
    // B1 (4 Parts, 25q, 30 min — B1 Preliminary)
    { id: "b1-t1", level: "B1", index: 1, free: true,  title: "Campus Volunteering & Green Projects", topic: "Environment & Community", durationMin: 30, parts: 4, questions: 25 },
    { id: "b1-t2", level: "B1", index: 2, free: true,  title: "Smart Travel Apps & Hostel Reviews", topic: "Technology & Travel", durationMin: 30, parts: 4, questions: 25 },
    { id: "b1-t3", level: "B1", index: 3, free: false, title: "School Radio Show & Local Music Fest", topic: "Media & Culture", durationMin: 30, parts: 4, questions: 25 },
    { id: "b1-t4", level: "B1", index: 4, free: false, title: "Healthy Sleep Habits & Exam Stress", topic: "Health & Wellbeing", durationMin: 30, parts: 4, questions: 25 },
    { id: "b1-t5", level: "B1", index: 5, free: false, title: "Internship Experience & Career Fairs", topic: "Work & Future Plans", durationMin: 30, parts: 4, questions: 25 },
    // B2 (4 Parts, 30q, 40 min — B2 First)
    { id: "b2-t1", level: "B2", index: 1, free: true,  title: "Remote Work Culture & Team Burnout", topic: "Business & Lifestyle", durationMin: 40, parts: 4, questions: 30 },
    { id: "b2-t2", level: "B2", index: 2, free: true,  title: "Urban Cycling Lanes & Smart Cities", topic: "Urban Planning", durationMin: 40, parts: 4, questions: 30 },
    { id: "b2-t3", level: "B2", index: 3, free: false, title: "Streaming Media & Independent Cinema", topic: "Arts & Entertainment", durationMin: 40, parts: 4, questions: 30 },
    { id: "b2-t4", level: "B2", index: 4, free: false, title: "Sustainable Tourism & Island Conservation", topic: "Environment & Travel", durationMin: 40, parts: 4, questions: 30 },
    { id: "b2-t5", level: "B2", index: 5, free: false, title: "Consumer Psychology & Digital Ads", topic: "Society & Media", durationMin: 40, parts: 4, questions: 30 },
    // C1 (4 Parts, 30q, 40 min — C1 Advanced)
    { id: "c1-t1", level: "C1", index: 1, free: true,  title: "Algorithmic Journalism & Newsroom Ethics", topic: "Media & Technology", durationMin: 40, parts: 4, questions: 30 },
    { id: "c1-t2", level: "C1", index: 2, free: true,  title: "Behavioral Economics & Public Nudges", topic: "Economics & Policy", durationMin: 40, parts: 4, questions: 30 },
    { id: "c1-t3", level: "C1", index: 3, free: false, title: "Rewilding Ecosystems & Biodiversity", topic: "Science & Ecology", durationMin: 40, parts: 4, questions: 30 },
    { id: "c1-t4", level: "C1", index: 4, free: false, title: "Cognitive Bias in Eyewitness Memory", topic: "Psychology & Law", durationMin: 40, parts: 4, questions: 30 },
    { id: "c1-t5", level: "C1", index: 5, free: false, title: "Architectural Heritage vs High-Density Growth", topic: "Architecture & Society", durationMin: 40, parts: 4, questions: 30 },
    // C2 (4 Parts, 30q, 40 min — C2 Proficiency)
    { id: "c2-t1", level: "C2", index: 1, free: true,  title: "Epistemic Humility in Scientific Consensus", topic: "Philosophy of Science", durationMin: 40, parts: 4, questions: 30 },
    { id: "c2-t2", level: "C2", index: 2, free: true,  title: "Linguistic Relativity & Endangered Dialects", topic: "Linguistics & Culture", durationMin: 40, parts: 4, questions: 30 },
    { id: "c2-t3", level: "C2", index: 3, free: false, title: "Fiscal Sovereignty & Algorithmic Finance", topic: "Global Economics", durationMin: 40, parts: 4, questions: 30 },
    { id: "c2-t4", level: "C2", index: 4, free: false, title: "Aesthetic Ambiguity in Contemporary Theatre", topic: "Literature & Performing Arts", durationMin: 40, parts: 4, questions: 30 },
    { id: "c2-t5", level: "C2", index: 5, free: false, title: "Bioethics of Cognitive Enhancement", topic: "Ethics & Biotechnology", durationMin: 40, parts: 4, questions: 30 }
  ];

  var _loadingPromises = {};
  var _dailyManifest = { updatedAt: "", totalDailyTests: 0, batches: [] };
  var _dailyCatalog = [];
  var _dailyBatchPromises = {};

  function loadDailyManifest() {
    var url = "./data/daily-manifest.json?ts=" + Math.floor(Date.now() / 60000);
    if (typeof fetch !== "function") return Promise.resolve([]);
    return fetch(url)
      .then(function (r) {
        if (!r.ok) return null;
        return r.json();
      })
      .then(function (data) {
        if (!data || !Array.isArray(data.batches)) return [];
        var sorted = data.batches.slice().sort(function (a, b) {
          return String(b.date || "").localeCompare(String(a.date || ""));
        });
        _dailyManifest = {
          updatedAt: data.updatedAt || "",
          totalDailyTests: Number(data.totalDailyTests) || 0,
          batches: sorted
        };
        var flat = [];
        sorted.forEach(function (batch) {
          var bDate = String(batch.date || "");
          (Array.isArray(batch.tests) ? batch.tests : []).forEach(function (t) {
            if (!t || !t.id) return;
            flat.push(Object.assign({}, t, {
              free: false,
              isDaily: true,
              dailyDate: t.dailyDate || bDate
            }));
          });
        });
        _dailyCatalog = flat;
        if (!_dailyManifest.totalDailyTests) _dailyManifest.totalDailyTests = flat.length;
        return _dailyCatalog;
      })
      .catch(function () {
        return [];
      });
  }

  function loadDailyBatch(dateStr) {
    var d = String(dateStr || "").trim();
    if (!d) return Promise.reject(new Error("Thiếu ngày đợt đề hằng ngày."));
    if (Array.isArray(window.LTDailyTests[d])) {
      return Promise.resolve(window.LTDailyTests[d]);
    }
    if (_dailyBatchPromises[d]) return _dailyBatchPromises[d];

    _dailyBatchPromises[d] = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "./data/daily/" + encodeURIComponent(d) + ".js?v=" + encodeURIComponent(d);
      s.async = true;
      s.onload = function () {
        if (Array.isArray(window.LTDailyTests[d])) {
          resolve(window.LTDailyTests[d]);
        } else {
          delete _dailyBatchPromises[d];
          reject(new Error("Dữ liệu đợt đề ngày " + d + " không hợp lệ."));
        }
      };
      s.onerror = function () {
        delete _dailyBatchPromises[d];
        reject(new Error("Không tải được đợt đề ngày " + d + "."));
      };
      document.head.appendChild(s);
    });
    return _dailyBatchPromises[d];
  }

  function getDailyCatalog() {
    return _dailyCatalog;
  }

  function getDailyManifest() {
    return _dailyManifest;
  }

  function getLatestDailyDate() {
    return _dailyManifest.batches && _dailyManifest.batches.length
      ? String(_dailyManifest.batches[0].date || "")
      : "";
  }

  function getLevelMeta(level) {
    var id = String(level || "").toUpperCase();
    for (var i = 0; i < LEVELS.length; i++) {
      if (LEVELS[i].id === id) return LEVELS[i];
    }
    return LEVELS[1];
  }

  function loadLevel(level) {
    var id = String(level || "A2").toUpperCase();
    if (Array.isArray(window.LTData[id])) {
      return Promise.resolve(window.LTData[id]);
    }
    if (_loadingPromises[id]) return _loadingPromises[id];

    _loadingPromises[id] = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "./data/" + id.toLowerCase() + ".js?v=" + ASSET_VER;
      s.async = true;
      s.onload = function () {
        if (Array.isArray(window.LTData[id])) {
          resolve(window.LTData[id]);
        } else {
          delete _loadingPromises[id];
          reject(new Error("Dữ liệu cấp " + id + " không hợp lệ."));
        }
      };
      s.onerror = function () {
        delete _loadingPromises[id];
        reject(new Error("Không tải được bộ đề cấp " + id + "."));
      };
      document.head.appendChild(s);
    });
    return _loadingPromises[id];
  }

  function loadAllLevels() {
    return Promise.all(LEVELS.map(function (lv) {
      return loadLevel(lv.id).catch(function () { return []; });
    })).then(function () {
      return window.LTData;
    });
  }

  function findTestMeta(testId) {
    for (var i = 0; i < CATALOG.length; i++) {
      if (CATALOG[i].id === testId) return CATALOG[i];
    }
    return null;
  }

  window.LTMeta = {
    ASSET_VER: ASSET_VER,
    FREE_PER_LEVEL: 2,
    DEFAULT_PRICE: 20000,
    LEVELS: LEVELS,
    SKILLS: SKILLS,
    SKILL_LIST: SKILL_LIST,
    CATALOG: CATALOG,
    getLevelMeta: getLevelMeta,
    findTestMeta: findTestMeta,
    loadLevel: loadLevel,
    loadAllLevels: loadAllLevels,
    loadDailyManifest: loadDailyManifest,
    loadDailyBatch: loadDailyBatch,
    getDailyCatalog: getDailyCatalog,
    getDailyManifest: getDailyManifest,
    getLatestDailyDate: getLatestDailyDate
  };
})();
