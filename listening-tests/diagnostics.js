/*
 * CEFR Listening A1–C2 — Smart Grading, Gap-Fill Normalizer,
 * Error Diagnosis & Personalized 7-Day Study Roadmap Generator.
 */
(function () {
  "use strict";

  var WORD_NUMS = {
    zero: "0", oh: "0", one: "1", two: "2", three: "3", four: "4", five: "5",
    six: "6", seven: "7", eight: "8", nine: "9", ten: "10", eleven: "11",
    twelve: "12", thirteen: "13", fourteen: "14", fifteen: "15", sixteen: "16",
    seventeen: "17", eighteen: "18", nineteen: "19", twenty: "20",
    thirty: "30", forty: "40", fifty: "50", sixty: "60", seventy: "70",
    eighty: "80", ninety: "90"
  };

  var UK_US_SPELLING = {
    colour: "color", colours: "colors", favour: "favor", favourite: "favorite",
    centre: "center", centres: "centers", theatre: "theater", metre: "meter",
    metres: "meters", kilometre: "kilometer", kilometres: "kilometers",
    programme: "program", travelling: "traveling", travelled: "traveled",
    cancelled: "canceled", cancelling: "canceling", organise: "organize",
    organised: "organized", organisation: "organization", realise: "realize",
    recognise: "recognize", analyse: "analyze", behaviour: "behavior",
    neighbour: "neighbor", neighbourhood: "neighborhood", defence: "defense",
    licence: "license", catalogue: "catalog", dialogue: "dialog", cheque: "check",
    grey: "gray", jewellery: "jewelry", maths: "math", autumn: "fall"
  };

  function normalizeGap(raw) {
    var s = String(raw || "")
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/[£$€₫]/g, "")
      .replace(/[.,!?;:"()[\]{}]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (!s) return "";

    // Time phrases: "half past seven" -> "7:30", "quarter past eight" -> "8:15", "quarter to nine" -> "8:45"
    var hp = s.match(/^half past (\w+)$/);
    if (hp) {
      var h1 = Number(WORD_NUMS[hp[1]] || hp[1]);
      if (isFinite(h1) && h1 >= 1 && h1 <= 24) return h1 + ":30";
    }
    var qp = s.match(/^quarter past (\w+)$/);
    if (qp) {
      var h2 = Number(WORD_NUMS[qp[1]] || qp[1]);
      if (isFinite(h2) && h2 >= 1 && h2 <= 24) return h2 + ":15";
    }
    var qt = s.match(/^quarter to (\w+)$/);
    if (qt) {
      var h3 = Number(WORD_NUMS[qt[1]] || qt[1]);
      if (isFinite(h3) && h3 >= 1 && h3 <= 24) return (h3 === 1 ? 12 : h3 - 1) + ":45";
    }

    // Remove hyphen between compound numbers like "twenty-five"
    s = s.replace(/([a-z])-([a-z])/g, "$1 $2");

    // Token-level conversion (numbers & UK/US spelling)
    var tokens = s.split(" ").filter(Boolean).map(function (tok) {
      if (UK_US_SPELLING[tok]) return UK_US_SPELLING[tok];
      if (WORD_NUMS[tok] !== undefined) return WORD_NUMS[tok];
      return tok;
    });

    // Combine tens + ones: ["20", "5"] -> ["25"]
    var out = [];
    for (var i = 0; i < tokens.length; i++) {
      var cur = tokens[i];
      var nxt = tokens[i + 1];
      if (/^(20|30|40|50|60|70|80|90)$/.test(cur) && nxt && /^[1-9]$/.test(nxt)) {
        out.push(String(Number(cur) + Number(nxt)));
        i += 1;
      } else {
        out.push(cur);
      }
    }

    // Normalize "7.30" / "07:30" -> "7:30"
    var joined = out.join(" ").trim();
    var timeMatch = joined.match(/^0?(\d{1,2})\s*:\s*(\d{2})(?:\s*(am|pm))?$/);
    if (timeMatch) {
      return timeMatch[1] + ":" + timeMatch[2] + (timeMatch[3] ? " " + timeMatch[3] : "");
    }
    return joined;
  }

  function isGapCorrect(q, userVal) {
    var nu = normalizeGap(userVal);
    if (!nu) return false;
    var candidates = [q.answer].concat(Array.isArray(q.accept) ? q.accept : []);
    for (var i = 0; i < candidates.length; i++) {
      var nc = normalizeGap(candidates[i]);
      if (nc && nu === nc) return true;
      // Also allow exact alphanumeric comparison without spaces for spelling codes (e.g. "B 12" vs "B12")
      if (nc && nu.replace(/\s+/g, "") === nc.replace(/\s+/g, "")) return true;
    }
    return false;
  }

  function getMatchingBank(part, q) {
    if (!part) return [];
    if (part.type === "matching_dual") {
      if (q && Number(q.task) === 1) return Array.isArray(part.taskOneOptions) ? part.taskOneOptions : [];
      if (q && Number(q.task) === 2) return Array.isArray(part.taskTwoOptions) ? part.taskTwoOptions : [];
      return [];
    }
    return Array.isArray(part.options) ? part.options : [];
  }

  function findBankText(bank, key) {
    var k = String(key || "").trim().toUpperCase();
    for (var i = 0; i < (bank || []).length; i++) {
      if (bank[i] && String(bank[i].key || "").toUpperCase() === k) return String(bank[i].text || "");
    }
    return "";
  }

  function getBandLabel(level, pct) {
    var meta = window.LTMeta ? window.LTMeta.getLevelMeta(level) : { targetScore: 70 };
    if (pct >= 90) return { label: "Xuất sắc (Distinction)", cls: "ok", advice: "Bạn làm chủ tốt cấp " + level + "! Có thể thử nâng lên cấp tiếp theo." };
    if (pct >= meta.targetScore) return { label: "Đạt chuẩn (Pass)", cls: "good", advice: "Đã vượt ngưỡng đạt chuẩn " + level + ". Ôn kỹ các câu sai để đạt 85%+." };
    if (pct >= 50) return { label: "Sắp đạt (Borderline)", cls: "warn", advice: "Cần sửa nhanh 2 nhóm kỹ năng yếu nhất và làm lại ở chế độ Thi thử." };
    return { label: "Cần củng cố nền tảng", cls: "bad", advice: "Bật tốc độ 0.85x, đọc Audioscript tô sáng và luyện từ vựng trên game trước khi thi lại." };
  }

  function gradeTest(test, userAnswers) {
    userAnswers = userAnswers || {};
    var items = [];
    var byPart = {};
    var bySkill = {};
    var score = 0;
    var total = 0;

    var parts = Array.isArray(test.parts) ? test.parts : [];
    for (var pi = 0; pi < parts.length; pi++) {
      var part = parts[pi];
      var pKey = "P" + part.num;
      byPart[pKey] = { partNum: part.num, type: part.type, ok: 0, total: 0 };

      var qs = Array.isArray(part.questions) ? part.questions : [];
      for (var qi = 0; qi < qs.length; qi++) {
        var q = qs[qi];
        total += 1;
        byPart[pKey].total += 1;
        if (!bySkill[q.skill]) bySkill[q.skill] = { ok: 0, total: 0 };
        bySkill[q.skill].total += 1;

        var rawAns = userAnswers[q.id];
        var correct = false;
        var userDisplay = "(Chưa trả lời)";
        var correctDisplay = "";
        var whyWrongText = "";
        var qType = q.type || (part.type === "matching_dual" ? "matching" : part.type);

        if (qType === "gap") {
          correct = isGapCorrect(q, rawAns);
          userDisplay = rawAns && String(rawAns).trim() ? String(rawAns).trim() : "(Chưa điền)";
          correctDisplay = String(q.answer || "");
          whyWrongText = typeof q.whyWrong === "string" ? q.whyWrong : "Kiểm tra lại dạng số, chính tả hoặc từ khóa liền kề trong câu nói.";
        } else if (qType === "matching") {
          var userKey = String(rawAns || "").trim().toUpperCase();
          var ansKey = String(q.answer || "").trim().toUpperCase();
          var bank = getMatchingBank(part, q);
          correct = Boolean(userKey && userKey === ansKey);
          if (userKey) {
            var uTxt = findBankText(bank, userKey);
            userDisplay = uTxt ? (userKey + ". " + uTxt) : userKey;
          }
          var aTxt = findBankText(bank, ansKey);
          correctDisplay = aTxt ? (ansKey + ". " + aTxt) : ansKey;
          if (!correct) {
            if (!userKey) {
              whyWrongText = "Bạn bỏ trống câu nối này. Hãy nghe lại đoạn thoại của người nói và loại trừ các phương án đã dùng.";
            } else if (q.whyWrongMap && q.whyWrongMap[userKey]) {
              whyWrongText = q.whyWrongMap[userKey];
            } else if (typeof q.whyWrong === "string" && q.whyWrong.trim()) {
              whyWrongText = q.whyWrong;
            } else {
              var msMatch = window.LTMeta && window.LTMeta.SKILLS[q.skill];
              whyWrongText = msMatch ? msMatch.whyCommon : "Phương án chữ cái bạn chọn không khớp ý chính của người nói.";
            }
          }
        } else if (qType === "tf") {
          var tfIdx = rawAns === undefined || rawAns === null || rawAns === "" ? -1 : Number(rawAns);
          var tfOpts = Array.isArray(q.options) && q.options.length === 2 ? q.options : ["True (Đúng)", "False (Sai)"];
          correct = tfIdx === Number(q.answer);
          if (tfIdx >= 0 && tfOpts[tfIdx] !== undefined) userDisplay = tfOpts[tfIdx];
          if (tfOpts[q.answer] !== undefined) correctDisplay = tfOpts[q.answer];
          if (tfIdx >= 0 && q.whyWrong && typeof q.whyWrong === "object") {
            whyWrongText = q.whyWrong[tfIdx] || q.whyWrong[String(tfIdx)] || "";
          }
          if (!whyWrongText && !correct) {
            var msTf = window.LTMeta && window.LTMeta.SKILLS[q.skill];
            whyWrongText = tfIdx < 0
              ? "Bạn bỏ trống câu Đúng/Sai này. Hãy nghe kỹ phủ định hoặc chi tiết trái ngược trong băng."
              : (msTf ? msTf.whyCommon : "Phát biểu này trái với thông tin trong bài nghe.");
          }
        } else {
          var idx = rawAns === undefined || rawAns === null || rawAns === "" ? -1 : Number(rawAns);
          var letters = ["A", "B", "C", "D"];
          correct = idx === Number(q.answer);
          if (idx >= 0 && Array.isArray(q.options) && q.options[idx] !== undefined) {
            userDisplay = letters[idx] + ". " + q.options[idx];
          }
          if (Array.isArray(q.options) && q.options[q.answer] !== undefined) {
            correctDisplay = letters[q.answer] + ". " + q.options[q.answer];
          }
          if (idx >= 0 && q.whyWrong && typeof q.whyWrong === "object") {
            whyWrongText = q.whyWrong[idx] || q.whyWrong[String(idx)] || "";
          }
          if (!whyWrongText && !correct) {
            var metaSkill = window.LTMeta && window.LTMeta.SKILLS[q.skill];
            whyWrongText = idx < 0
              ? "Bạn bỏ trống câu này. Hãy nghe lại đoạn chứa dẫn chứng và loại trừ từng phương án."
              : (metaSkill ? metaSkill.whyCommon : "Phương án này chứa thông tin gây nhiễu.");
          }
        }

        if (correct) {
          score += 1;
          byPart[pKey].ok += 1;
          bySkill[q.skill].ok += 1;
        }

        items.push({
          q: q,
          partNum: part.num,
          part: part,
          correct: correct,
          userRaw: rawAns,
          userDisplay: userDisplay,
          correctDisplay: correctDisplay,
          whyWrongText: whyWrongText,
          fixTip: q.fixTip || "",
          evidence: q.evidence || "",
          vocabTags: Array.isArray(q.vocabTags) ? q.vocabTags : []
        });
      }
    }

    var pct = total ? Math.round((score / total) * 100) : 0;
    return {
      score: score,
      total: total,
      pct: pct,
      band: getBandLabel(test.level, pct),
      byPart: byPart,
      bySkill: bySkill,
      items: items
    };
  }

  function buildStudyRoadmap(storeState, catalog) {
    var M = window.LTMeta;
    var skillsMeta = (M && M.SKILLS) || {};
    var levelsMeta = (M && M.LEVELS) || [];
    var history = (storeState && Array.isArray(storeState.history)) ? storeState.history : [];
    var attempts = (storeState && storeState.attempts) || {};
    var wrongBank = (storeState && storeState.wrongBank) || {};
    var checks = (storeState && storeState.roadmapChecks) || {};

    var skillStats = {};
    Object.keys(skillsMeta).forEach(function (k) {
      skillStats[k] = { id: k, ok: 0, total: 0, pct: null, meta: skillsMeta[k] };
    });

    history.forEach(function (h) {
      var bs = h && h.bySkill;
      if (!bs || typeof bs !== "object") return;
      Object.keys(bs).forEach(function (k) {
        if (!skillStats[k]) return;
        skillStats[k].ok += Number(bs[k].ok) || 0;
        skillStats[k].total += Number(bs[k].total) || 0;
      });
    });

    var rankedSkills = Object.keys(skillStats).map(function (k) {
      var st = skillStats[k];
      st.pct = st.total > 0 ? Math.round((st.ok / st.total) * 100) : null;
      return st;
    });

    var attemptedSkills = rankedSkills.filter(function (s) { return s.total > 0; });
    attemptedSkills.sort(function (a, b) {
      if (a.pct !== b.pct) return a.pct - b.pct;
      return b.total - a.total;
    });

    var weakest = attemptedSkills.slice(0, 3);
    var focusSkill1 = weakest[0] ? weakest[0].meta : (skillsMeta.distractor || {});
    var focusSkill2 = weakest[1] ? weakest[1].meta : (skillsMeta.paraphrase || {});
    var focusSkill3 = weakest[2] ? weakest[2].meta : (skillsMeta.detail_num || {});

    // Determine current level & next recommended test
    var activeLevel = (storeState && storeState.activeLevel) || "A2";
    var levelIdx = Math.max(0, levelsMeta.findIndex(function (l) { return l.id === activeLevel; }));
    var currentMeta = levelsMeta[levelIdx] || { id: activeLevel, targetScore: 70 };
    var nextMeta = levelsMeta[Math.min(levelsMeta.length - 1, levelIdx + 1)] || currentMeta;

    var lvTests = (catalog || []).filter(function (c) { return c.level === activeLevel; });
    var nextFree = lvTests.find(function (t) { return (t.free || t.index <= 2) && !(attempts[t.id] && attempts[t.id].count > 0); });
    var nextAny = lvTests.find(function (t) { return !(attempts[t.id] && attempts[t.id].count > 0); });
    var recTest = nextFree || nextAny || lvTests[0] || { id: "a2-t1", title: "A2 Test 1", level: "A2", free: true };

    var activeWrongIds = Object.keys(wrongBank).filter(function (qid) {
      return !wrongBank[qid].mastered;
    });

    var days = [
      {
        day: 1,
        key: "d1_" + (focusSkill1.id || "distractor"),
        title: "Sửa dứt điểm kỹ năng yếu nhất: " + (focusSkill1.shortLabel || "Bẫy đổi ý"),
        detail: activeWrongIds.length > 0
          ? "Làm lại ngay " + Math.min(8, activeWrongIds.length) + " câu đã sai trong Ngân hàng lỗi (nghe lại đoạn chứa dẫn chứng)."
          : "Làm đề miễn phí đầu tiên của cấp " + activeLevel + " để hệ thống chẩn đoán điểm yếu thật.",
        timeMin: 12,
        ctaType: activeWrongIds.length > 0 ? "redo" : "test",
        ctaLabel: activeWrongIds.length > 0 ? "⚡ Luyện sửa lỗi sai ngay" : "▶ Làm " + recTest.id.toUpperCase(),
        targetTestId: recTest.id,
        skillId: focusSkill1.id
      },
      {
        day: 2,
        key: "d2_" + (focusSkill1.id || "distractor"),
        title: "Tăng phản xạ nghe & từ vựng theo nhóm lỗi #1",
        detail: (focusSkill1.drills && focusSkill1.drills[0]) || "Áp dụng kỹ thuật nghe hết câu sau từ nối chuyển ý.",
        timeMin: 15,
        ctaType: "link",
        ctaLabel: "🎮 " + (focusSkill1.gameLabel || "Luyện trên KET Play"),
        href: focusSkill1.gameUrl || "../ket-play/",
        skillId: focusSkill1.id
      },
      {
        day: 3,
        key: "d3_" + (focusSkill2.id || "paraphrase"),
        title: "Khắc phục kỹ năng yếu #2: " + (focusSkill2.shortLabel || "Đồng nghĩa"),
        detail: (focusSkill2.drills && focusSkill2.drills[0]) || "Gạch từ khóa trước khi nghe và tự đoán cách diễn đạt đồng nghĩa.",
        timeMin: 15,
        ctaType: "link",
        ctaLabel: "🎮 " + (focusSkill2.gameLabel || "Luyện ở KET Play"),
        href: focusSkill2.gameUrl || "../ket-play/",
        skillId: focusSkill2.id
      },
      {
        day: 4,
        key: "d4_" + recTest.id,
        title: "Nghe tốc độ chậm 0.85x & Shadowing theo Audioscript",
        detail: "Mở lại bài " + recTest.title + ", bấm từng dòng thoại chứa dẫn chứng và nhại theo nhịp nói Anh–Anh.",
        timeMin: 15,
        ctaType: "test",
        ctaLabel: "▶ Mở đề " + recTest.id.toUpperCase(),
        targetTestId: recTest.id,
        skillId: focusSkill2.id
      },
      {
        day: 5,
        key: "d5_" + (focusSkill3.id || "detail_num"),
        title: "Rèn độ chính xác: " + (focusSkill3.shortLabel || "Số & Chính tả"),
        detail: (focusSkill3.drills && focusSkill3.drills[0]) || "Kiểm tra số ít/nhiều, giờ, ngày và đơn vị trước khi nộp.",
        timeMin: 15,
        ctaType: "link",
        ctaLabel: "🎮 " + (focusSkill3.gameLabel || "Luyện đánh vần ở KET Play"),
        href: focusSkill3.gameUrl || "../ket-play/",
        skillId: focusSkill3.id
      },
      {
        day: 6,
        key: "d6_exam_" + recTest.id,
        title: "Thi thử 2 lượt nghe chuẩn Cambridge (Chế độ Thi thử)",
        detail: "Bật chế độ Thi thử (ẩn Audioscript, tối đa 2 lượt phát/Part) ở cấp " + activeLevel + ", mục tiêu đạt " + currentMeta.targetScore + "%+.",
        timeMin: 18,
        ctaType: "exam",
        ctaLabel: "🎯 Thi thử " + recTest.id.toUpperCase(),
        targetTestId: recTest.id,
        skillId: focusSkill1.id
      },
      {
        day: 7,
        key: "d7_level_" + nextMeta.id,
        title: "Tổng kết tuần & thử sức cấp " + nextMeta.id,
        detail: "Làm sạch Ngân hàng lỗi sai (< 3 câu tồn), sau đó thử 1 đề miễn phí cấp " + nextMeta.id + " để đo mức tiến bộ.",
        timeMin: 20,
        ctaType: "level",
        ctaLabel: "🚀 Khám phá cấp " + nextMeta.id,
        targetLevel: nextMeta.id,
        skillId: "main_idea"
      }
    ];

    var doneCount = days.filter(function (d) { return Boolean(checks[d.key]); }).length;
    var completionPct = Math.round((doneCount / days.length) * 100);

    return {
      hasData: history.length > 0,
      activeLevel: activeLevel,
      targetLevel: nextMeta.id,
      targetScore: currentMeta.targetScore,
      rankedSkills: rankedSkills,
      weakest: weakest,
      activeWrongCount: activeWrongIds.length,
      days: days,
      doneCount: doneCount,
      completionPct: completionPct
    };
  }

  window.LTDiag = {
    normalizeGap: normalizeGap,
    isGapCorrect: isGapCorrect,
    getMatchingBank: getMatchingBank,
    gradeTest: gradeTest,
    buildStudyRoadmap: buildStudyRoadmap
  };
})();
