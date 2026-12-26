/*
 * CEFR Listening A1–C2 — Persistent Local Store (synced to Firestore by shared/auth-sync.js)
 * Key: localStorage['ket_listening_v1']
 */
(function () {
  "use strict";

  var KEY = "ket_listening_v1";
  var MAX_HISTORY = 120;

  function defaultState() {
    return {
      attempts: {},      // { [testId]: { bestPct, bestScore, total, lastAt, lastAnswers, lastWrongIds, count, level } }
      history: [],       // [{ testId, level, score, total, pct, bySkill, ts, examMode }]
      wrongBank: {},     // { [qId]: { testId, level, skill, count, mastered, lastAt } }
      roadmapChecks: {}, // { [taskKey]: true }
      examMode: "practice", // "practice" | "exam"
      rate: 1.0,
      activeLevel: "A2"
    };
  }

  function sanitize(raw) {
    var base = defaultState();
    if (!raw || typeof raw !== "object") return base;
    if (raw.attempts && typeof raw.attempts === "object") base.attempts = raw.attempts;
    if (Array.isArray(raw.history)) base.history = raw.history.slice(-MAX_HISTORY);
    if (raw.wrongBank && typeof raw.wrongBank === "object") base.wrongBank = raw.wrongBank;
    if (raw.roadmapChecks && typeof raw.roadmapChecks === "object") base.roadmapChecks = raw.roadmapChecks;
    if (raw.examMode === "exam" || raw.examMode === "practice") base.examMode = raw.examMode;
    var r = Number(raw.rate);
    if (isFinite(r) && r >= 0.7 && r <= 1.3) base.rate = r;
    if (typeof raw.activeLevel === "string" && /^(A1|A2|B1|B2|C1|C2)$/.test(raw.activeLevel)) {
      base.activeLevel = raw.activeLevel;
    }
    return base;
  }

  function load() {
    try {
      var str = localStorage.getItem(KEY);
      return sanitize(str ? JSON.parse(str) : null);
    } catch (_e) {
      return defaultState();
    }
  }

  var state = load();

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (_e) {}
  }

  function reloadFromDisk() {
    state = load();
    return state;
  }

  function saveAttempt(test, result, userAnswers) {
    if (!test || !result) return;
    var now = Date.now();
    var wrongIds = [];
    var items = Array.isArray(result.items) ? result.items : [];

    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var q = it.q;
      if (!q || !q.id) continue;
      if (!it.correct) {
        wrongIds.push(q.id);
        var prevW = state.wrongBank[q.id] || { testId: test.id, level: test.level, skill: q.skill, count: 0, mastered: false };
        prevW.count = (Number(prevW.count) || 0) + 1;
        prevW.mastered = false;
        prevW.lastAt = now;
        prevW.testId = test.id;
        prevW.level = test.level;
        prevW.skill = q.skill;
        state.wrongBank[q.id] = prevW;
      } else if (state.wrongBank[q.id]) {
        state.wrongBank[q.id].mastered = true;
        state.wrongBank[q.id].lastAt = now;
      }
    }

    var prev = state.attempts[test.id] || { bestPct: -1, bestScore: -1, total: result.total, count: 0 };
    var isBetter = result.pct > prev.bestPct || (result.pct === prev.bestPct && result.score > prev.bestScore);
    state.attempts[test.id] = {
      level: test.level,
      bestPct: isBetter ? result.pct : prev.bestPct,
      bestScore: isBetter ? result.score : prev.bestScore,
      total: result.total,
      lastPct: result.pct,
      lastScore: result.score,
      lastAt: now,
      lastAnswers: userAnswers || {},
      lastWrongIds: wrongIds,
      count: (Number(prev.count) || 0) + 1
    };

    state.history.push({
      testId: test.id,
      level: test.level,
      score: result.score,
      total: result.total,
      pct: result.pct,
      bySkill: result.bySkill || {},
      ts: now,
      examMode: state.examMode
    });
    if (state.history.length > MAX_HISTORY) {
      state.history = state.history.slice(-MAX_HISTORY);
    }

    save();
  }

  function markMistakeMastered(qId) {
    if (!qId || !state.wrongBank[qId]) return;
    state.wrongBank[qId].mastered = true;
    state.wrongBank[qId].lastAt = Date.now();
    save();
  }

  function toggleRoadmapCheck(taskKey) {
    if (!taskKey) return false;
    if (state.roadmapChecks[taskKey]) delete state.roadmapChecks[taskKey];
    else state.roadmapChecks[taskKey] = true;
    save();
    return Boolean(state.roadmapChecks[taskKey]);
  }

  function setExamMode(mode) {
    state.examMode = mode === "exam" ? "exam" : "practice";
    save();
  }

  function setRate(rate) {
    var r = Number(rate);
    if (isFinite(r) && r >= 0.7 && r <= 1.3) {
      state.rate = r;
      save();
    }
  }

  function setActiveLevel(level) {
    if (/^(A1|A2|B1|B2|C1|C2)$/.test(String(level || ""))) {
      state.activeLevel = String(level);
      save();
    }
  }

  function getLevelProgress(level, catalog) {
    var list = (catalog || []).filter(function (c) { return c.level === level; });
    var done = 0;
    var freeDone = 0;
    var freeTotal = 0;
    var pctSum = 0;
    for (var i = 0; i < list.length; i++) {
      var t = list[i];
      if (t.free || Number(t.index) <= 2) freeTotal += 1;
      var a = state.attempts[t.id];
      if (a && a.count > 0) {
        done += 1;
        pctSum += Number(a.bestPct) || 0;
        if (t.free || Number(t.index) <= 2) freeDone += 1;
      }
    }
    return {
      total: list.length,
      done: done,
      freeDone: freeDone,
      freeTotal: freeTotal,
      avgPct: done ? Math.round(pctSum / done) : 0
    };
  }

  function getStats(catalog) {
    var ids = Object.keys(state.attempts);
    var completed = 0;
    var totalAttempts = 0;
    var pctSum = 0;
    var freeDone = 0;
    var catMap = {};
    if (Array.isArray(catalog)) {
      catalog.forEach(function (c) { catMap[c.id] = c; });
    }
    ids.forEach(function (tid) {
      var a = state.attempts[tid];
      if (!a || !a.count) return;
      completed += 1;
      totalAttempts += Number(a.count) || 0;
      pctSum += Number(a.bestPct) || 0;
      if (catMap[tid] && (catMap[tid].free || Number(catMap[tid].index) <= 2)) {
        freeDone += 1;
      }
    });
    var activeWrong = Object.keys(state.wrongBank).filter(function (qid) {
      return !state.wrongBank[qid].mastered;
    }).length;
    return {
      completed: completed,
      totalAttempts: totalAttempts,
      avgPct: completed ? Math.round(pctSum / completed) : 0,
      freeDone: freeDone,
      activeWrong: activeWrong
    };
  }

  window.LTStore = {
    KEY: KEY,
    get state() { return state; },
    reload: reloadFromDisk,
    save: save,
    saveAttempt: saveAttempt,
    markMistakeMastered: markMistakeMastered,
    toggleRoadmapCheck: toggleRoadmapCheck,
    setExamMode: setExamMode,
    setRate: setRate,
    setActiveLevel: setActiveLevel,
    getLevelProgress: getLevelProgress,
    getStats: getStats
  };
})();
