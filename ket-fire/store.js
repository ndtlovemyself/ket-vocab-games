(function () {
  const KEY = 'ket_fire_br_v1';
  const DATA = window.KET_VOCAB_DATA || { topics: [], words: [] };

  const defaults = {
    mastered: [],
    mistakes: {},
    kills: 0,
    headshots: 0,
    booyahs: 0,
    tier: 'h',
    topicId: 0,
    mode: 'pvp', // 'pvp' | 'br' | 'cs' | 'awm'
    speed: 1.0,
    sfx: true,
    nickname: 'FirePro_' + Math.floor(100 + Math.random() * 899)
  };

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return { ...defaults };
      const p = JSON.parse(raw);
      return {
        ...defaults,
        ...p,
        mastered: Array.isArray(p.mastered) ? p.mastered : [],
        mistakes: p.mistakes && typeof p.mistakes === 'object' ? p.mistakes : {}
      };
    } catch (_) {
      return { ...defaults };
    }
  }

  const state = load();
  const masteredSet = new Set(state.mastered);

  function save() {
    state.mastered = Array.from(masteredSet);
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) {}
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getPool() {
    return DATA.words.filter((w) => {
      if (state.topicId && w.t !== state.topicId) return false;
      if (state.tier === 'h') return w.tier === 'h';
      if (state.tier === 'l') return w.tier === 'l';
      if (state.tier === 'mistakes') return (state.mistakes[w.id] || 0) > 0;
      return true;
    });
  }

  function pickWord(excludeIds) {
    let pool = getPool();
    if (!pool.length) pool = DATA.words.filter((w) => !state.topicId || w.t === state.topicId);
    const avail = pool.filter((w) => !excludeIds || !excludeIds.has(w.id));
    const src = avail.length ? avail : pool;
    // Prioritize mistakes -> unmastered -> random
    const errs = src.filter((w) => (state.mistakes[w.id] || 0) > 0);
    if (errs.length && Math.random() < 0.4) return errs[Math.floor(Math.random() * errs.length)];
    const fresh = src.filter((w) => !masteredSet.has(w.id));
    if (fresh.length) return fresh[Math.floor(Math.random() * fresh.length)];
    return src[Math.floor(Math.random() * src.length)];
  }

  function pickSynonymQuestion(excludeIds) {
    let pool = getPool();
    if (pool.length < 10) pool = DATA.words;
    const groups = new Map();
    for (const w of pool) {
      if (!w.g) continue;
      const k = `${w.t}::${w.g}`;
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(w);
    }
    let pairs = shuffle(Array.from(groups.values()).filter((g) => g.length >= 2));
    if (!pairs.length) {
      const allG = new Map();
      for (const w of DATA.words) {
        if (!w.g) continue;
        const k = `${w.t}::${w.g}`;
        if (!allG.has(k)) allG.set(k, []);
        allG.get(k).push(w);
      }
      pairs = shuffle(Array.from(allG.values()).filter((g) => g.length >= 2));
    }
    const chosen = pairs[0];
    const [a, b] = shuffle(chosen);
    const distractors = pickDistractors(b, 3, [a.w.toLowerCase()]);
    return { target: a, match: b, distractors };
  }

  function pickDistractors(target, count, extraForbiddenWords = []) {
    const forb = new Set([target.w.toLowerCase(), ...extraForbiddenWords]);
    const usedM = new Set([target.m.trim().toLowerCase()]);
    const ok = (c) => {
      if (c.id === target.id) return false;
      if (forb.has(c.w.toLowerCase())) return false;
      if (usedM.has(c.m.trim().toLowerCase())) return false;
      if (target.g && c.g && target.g === c.g) return false;
      return true;
    };
    const out = [];
    const sameT = shuffle(DATA.words.filter((w) => w.t === target.t && ok(w)));
    for (const c of sameT) {
      if (out.length >= count) break;
      if (ok(c)) {
        forb.add(c.w.toLowerCase());
        usedM.add(c.m.trim().toLowerCase());
        out.push(c);
      }
    }
    if (out.length < count) {
      const rest = shuffle(DATA.words.filter((w) => w.t !== target.t && ok(w)));
      for (const c of rest) {
        if (out.length >= count) break;
        if (ok(c)) {
          forb.add(c.w.toLowerCase());
          usedM.add(c.m.trim().toLowerCase());
          out.push(c);
        }
      }
    }
    return out;
  }

  function getRank() {
    const n = masteredSet.size + state.booyahs * 12;
    if (n >= 1500) return '🔥 THÁCH ĐẤU';
    if (n >= 1000) return '👑 HUYỀN THOẠI';
    if (n >= 550) return '💎 KIM CƯƠNG';
    if (n >= 260) return '💠 BẠCH KIM';
    if (n >= 100) return '🥇 VÀNG';
    if (n >= 30) return '🥈 BẠC';
    return '🥉 ĐỒNG I';
  }

  window.FFStore = {
    DATA,
    state,
    masteredSet,
    save,
    shuffle,
    getPool,
    pickWord,
    pickSynonymQuestion,
    pickDistractors,
    getRank,
    recordHit(wordId, isHs) {
      masteredSet.add(wordId);
      state.kills += 1;
      if (isHs) state.headshots += 1;
      if (state.mistakes[wordId]) {
        state.mistakes[wordId] -= 1;
        if (state.mistakes[wordId] <= 0) delete state.mistakes[wordId];
      }
      save();
    },
    recordUtility(wordId) {
      masteredSet.add(wordId);
      if (state.mistakes[wordId]) {
        state.mistakes[wordId] -= 1;
        if (state.mistakes[wordId] <= 0) delete state.mistakes[wordId];
      }
      save();
    },
    recordMiss(wordId) {
      state.mistakes[wordId] = (state.mistakes[wordId] || 0) + 1;
      masteredSet.delete(wordId);
      save();
    },
    recordBooyah() {
      state.booyahs += 1;
      save();
    },
    toggleMastered(wordId) {
      if (masteredSet.has(wordId)) masteredSet.delete(wordId);
      else masteredSet.add(wordId);
      save();
      return masteredSet.has(wordId);
    }
  };
})();
