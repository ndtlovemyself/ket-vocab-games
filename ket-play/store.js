(function () {
  const STORAGE_KEY = 'ket_play_v1_state';
  const DATA = window.KET_VOCAB_DATA || { topics: [], words: [] };
  const LEVELS = Array.isArray(DATA.levels) && DATA.levels.length ? DATA.levels : ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  const defaultState = {
    mastered: [],      // array of word IDs
    mistakes: {},      // { wordId: count }
    score: 0,
    streak: 0,
    bestStreak: 0,
    level: 'all',      // 'all' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
    tier: 'h',         // 'h' | 'l' | 'all' | 'unmastered' | 'mistakes'
    topicId: 0,        // 0 = all 18 topics
    speed: 1.0,        // 0.85 | 1.0 | 1.15
    sfx: true,
    listenOnly: false, // hide English text in Fast English
    sprintSec: 14400   // 4 hours in seconds
  };

  function normLevel(lv) {
    return LEVELS.includes(lv) ? lv : 'all';
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        ...parsed,
        level: normLevel(parsed.level),
        mastered: Array.isArray(parsed.mastered) ? parsed.mastered : [],
        mistakes: parsed.mistakes && typeof parsed.mistakes === 'object' ? parsed.mistakes : {}
      };
    } catch (_) {
      return { ...defaultState };
    }
  }

  const state = load();
  const masteredSet = new Set(state.mastered);
  const wordsById = new Map();
  const topicsById = new Map();
  DATA.topics.forEach((t) => topicsById.set(t.id, t));
  DATA.words.forEach((w) => wordsById.set(w.id, w));

  function save() {
    state.mastered = Array.from(masteredSet);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getFilteredPool(opts = {}) {
    const level = opts.level !== undefined ? normLevel(opts.level) : normLevel(state.level);
    const tier = opts.tier !== undefined ? opts.tier : state.tier;
    const topicId = opts.topicId !== undefined ? opts.topicId : state.topicId;
    return DATA.words.filter((w) => {
      if (level !== 'all' && (w.lv || 'A2') !== level) return false;
      if (topicId && w.t !== topicId) return false;
      if (tier === 'h') return w.tier === 'h';
      if (tier === 'l') return w.tier === 'l';
      if (tier === 'unmastered') return !masteredSet.has(w.id);
      if (tier === 'mistakes') return (state.mistakes[w.id] || 0) > 0;
      return true;
    });
  }

  function getLevelCounts(topicId = 0) {
    const counts = { all: 0 };
    LEVELS.forEach((lv) => { counts[lv] = 0; });
    for (const w of DATA.words) {
      if (topicId && w.t !== topicId) continue;
      const lv = w.lv || 'A2';
      counts.all += 1;
      if (counts[lv] !== undefined) counts[lv] += 1;
    }
    return counts;
  }

  function pickRoundWords(count, opts = {}) {
    let pool = getFilteredPool(opts);
    const lv = normLevel(opts.level !== undefined ? opts.level : state.level);
    if (pool.length === 0) {
      // Friendly fallback: stay inside selected CEFR level + topic first
      pool = DATA.words.filter((w) => (lv === 'all' || (w.lv || 'A2') === lv) && (!state.topicId || w.t === state.topicId));
    }
    if (pool.length === 0) {
      pool = DATA.words.filter((w) => lv === 'all' || (w.lv || 'A2') === lv);
    }
    if (pool.length === 0) {
      pool = DATA.words.slice();
    }
    if (opts.groupFriendly) {
      // Favor unmastered & mistake words, keeping contiguous synonym clusters together!
      const mistakesFirst = pool.filter((w) => (state.mistakes[w.id] || 0) > 0);
      const unmastered = pool.filter((w) => !masteredSet.has(w.id) && !(state.mistakes[w.id] || 0));
      const rest = pool.filter((w) => masteredSet.has(w.id) && !(state.mistakes[w.id] || 0));
      const ordered = [...mistakesFirst, ...unmastered, ...shuffle(rest)];
      return ordered.slice(0, Math.min(count, ordered.length));
    }
    // Smart priority: 30% mistakes, 50% unmastered, rest random from pool
    const errs = shuffle(pool.filter((w) => (state.mistakes[w.id] || 0) > 0));
    const fresh = shuffle(pool.filter((w) => !masteredSet.has(w.id) && !(state.mistakes[w.id] || 0)));
    const known = shuffle(pool.filter((w) => masteredSet.has(w.id) && !(state.mistakes[w.id] || 0)));
    const picked = [];
    const seen = new Set();
    const pushFrom = (src, limit) => {
      for (const w of src) {
        if (picked.length >= count || picked.length >= limit) break;
        if (!seen.has(w.id)) {
          seen.add(w.id);
          picked.push(w);
        }
      }
    };
    pushFrom(errs, Math.ceil(count * 0.35));
    pushFrom(fresh, count);
    pushFrom(known, count);
    return shuffle(picked);
  }

  // Strictly avoid same Vietnamese meaning or same synonym group as wrong distractors!
  function pickDistractors(target, count) {
    const isConflict = (cand) => {
      if (cand.id === target.id) return true;
      if (cand.w.toLowerCase() === target.w.toLowerCase()) return true;
      if (cand.m.trim().toLowerCase() === target.m.trim().toLowerCase()) return true;
      if (target.g && cand.g && target.g === cand.g) return true;
      return false;
    };
    const targetLv = target.lv || 'A2';
    const sameLevelTopic = shuffle(DATA.words.filter((w) => (w.lv || 'A2') === targetLv && w.t === target.t && !isConflict(w)));
    const sameLevel = shuffle(DATA.words.filter((w) => (w.lv || 'A2') === targetLv && w.t !== target.t && !isConflict(w)));
    const sameTopic = shuffle(DATA.words.filter((w) => (w.lv || 'A2') !== targetLv && w.t === target.t && !isConflict(w)));
    const out = [];
    const usedMeanings = new Set([target.m.trim().toLowerCase()]);
    const usedWords = new Set([target.w.toLowerCase()]);

    const tryAdd = (list) => {
      for (const cand of list) {
        if (out.length >= count) break;
        const ml = cand.m.trim().toLowerCase();
        const wl = cand.w.toLowerCase();
        if (usedMeanings.has(ml) || usedWords.has(wl)) continue;
        usedMeanings.add(ml);
        usedWords.add(wl);
        out.push(cand);
      }
    };
    tryAdd(sameLevelTopic);
    if (out.length < count) tryAdd(sameLevel);
    if (out.length < count) tryAdd(sameTopic);
    if (out.length < count) {
      const others = shuffle(DATA.words.filter((w) => w.t !== target.t && (w.lv || 'A2') !== targetLv && !isConflict(w)));
      tryAdd(others);
    }
    return out;
  }

  function pickSynonymPairs(pairCount) {
    const lv = normLevel(state.level);
    let pool = getFilteredPool();
    if (pool.length < 12) {
      pool = DATA.words.filter((w) => lv === 'all' || (w.lv || 'A2') === lv);
    }
    const buildMulti = (src) => {
      const buckets = new Map();
      for (const w of src) {
        if (!w.g) continue;
        const key = `${w.t}::${w.g}`;
        if (!buckets.has(key)) buckets.set(key, []);
        buckets.get(key).push(w);
      }
      return shuffle(Array.from(buckets.values()).filter((g) => g.length >= 2));
    };
    let multiGroups = buildMulti(pool);
    if (multiGroups.length < pairCount && lv !== 'all') {
      multiGroups = buildMulti(DATA.words.filter((w) => (w.lv || 'A2') === lv));
    }
    if (multiGroups.length < pairCount) {
      multiGroups = buildMulti(DATA.words);
    }
    const pairs = [];
    const usedLabels = new Set();
    for (const grp of multiGroups) {
      if (pairs.length >= pairCount) break;
      const gLabel = grp[0].g;
      if (usedLabels.has(gLabel)) continue;
      usedLabels.add(gLabel);
      const shuffled = shuffle(grp);
      pairs.push({
        group: gLabel,
        a: shuffled[0],
        b: shuffled[1]
      });
    }
    return pairs;
  }

  function recordCorrect(wordId, markMastered = true, bonusPts = 10) {
    state.streak += 1;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;
    const mult = state.streak >= 10 ? 3 : state.streak >= 5 ? 2 : 1;
    const pts = bonusPts * mult;
    state.score += pts;
    if (markMastered) masteredSet.add(wordId);
    if (state.mistakes[wordId] && state.mistakes[wordId] > 0) {
      state.mistakes[wordId] -= 1;
      if (state.mistakes[wordId] <= 0) delete state.mistakes[wordId];
    }
    save();
    return { pts, mult };
  }

  function recordWrong(wordId) {
    state.streak = 0;
    state.mistakes[wordId] = (state.mistakes[wordId] || 0) + 1;
    masteredSet.delete(wordId);
    save();
  }

  function toggleMastered(wordId) {
    if (masteredSet.has(wordId)) masteredSet.delete(wordId);
    else masteredSet.add(wordId);
    save();
    return masteredSet.has(wordId);
  }

  function getTopicProgress(topicId, level) {
    const lv = normLevel(level !== undefined ? level : state.level);
    const words = DATA.words.filter((w) => w.t === topicId && (lv === 'all' || (w.lv || 'A2') === lv));
    const done = words.filter((w) => masteredSet.has(w.id)).length;
    return { done, total: words.length, pct: words.length ? Math.round((done * 100) / words.length) : 0 };
  }

  window.KETStore = {
    DATA,
    LEVELS,
    state,
    masteredSet,
    wordsById,
    topicsById,
    save,
    shuffle,
    getFilteredPool,
    getLevelCounts,
    pickRoundWords,
    pickDistractors,
    pickSynonymPairs,
    recordCorrect,
    recordWrong,
    toggleMastered,
    getTopicProgress,
    getMistakeCount(level) {
      const lv = level !== undefined ? normLevel(level) : 'all';
      if (lv === 'all') return Object.keys(state.mistakes).length;
      let c = 0;
      for (const idStr of Object.keys(state.mistakes)) {
        const w = wordsById.get(Number(idStr));
        if (w && (w.lv || 'A2') === lv) c += 1;
      }
      return c;
    }
  };
})();
