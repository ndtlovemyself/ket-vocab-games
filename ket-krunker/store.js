(function () {
  const KEY = 'ket_krunker_v1';
  const DATA = window.KET_VOCAB_DATA || { topics: [], words: [] };
  const BATCH_SIZE = 30;

  const CLASSES = [
    { id: 'triggerman', name: 'TRIGGERMAN', gun: 'AK-47', hp: 100, ammo: 30, fireMs: 115, dmg: 38, hsDmg: 75, speed: 12.5, fovZoom: 52, desc: 'Súng trường cân bằng · 30 viên · Bắn tự động mượt' },
    { id: 'hunter', name: 'HUNTER', gun: 'SNIPER AWM', hp: 80, ammo: 5, fireMs: 680, dmg: 100, hsDmg: 160, speed: 13.0, fovZoom: 22, desc: '1-Shot-1-Kill · Zoom ống ngắm Sniper chuột phải!' },
    { id: 'smg', name: 'RUN N GUN', gun: 'SMG MP7', hp: 100, ammo: 32, fireMs: 78, dmg: 26, hsDmg: 52, speed: 15.0, fovZoom: 56, desc: 'Chạy & Slide-Hop siêu nhanh · Xả đạn cực gắt' },
    { id: 'vince', name: 'VINCE', gun: 'SHOTGUN', hp: 100, ammo: 4, fireMs: 560, dmg: 95, hsDmg: 150, speed: 12.8, fovZoom: 58, desc: 'Bắn chùm cự ly gần cực mạnh · Dứt điểm 1 phát' }
  ];

  const defaults = {
    mastered: [],          // permanently mastered word IDs
    batchIds: [],          // exact 30 word IDs for the upcoming match
    passedInBatch: [],     // word IDs already passed inside current 30-word gate
    matchUnlocked: false,  // ONLY true when passedInBatch.length === 30!
    classId: 'triggerman',
    tier: 'h',             // 'h' | 'l' | 'all'
    topicId: 0,
    kr: 0,
    totalKills: 0,
    totalHs: 0,
    matches: 0,
    speed: 1.0,
    sfx: true,
    listenOnly: false,
    nickname: 'KetPro_' + Math.floor(100 + Math.random() * 899),
    pvpFillBots: false,
    pendingRoom: ''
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
        batchIds: Array.isArray(p.batchIds) ? p.batchIds : [],
        passedInBatch: Array.isArray(p.passedInBatch) ? p.passedInBatch : []
      };
    } catch (_) {
      return { ...defaults };
    }
  }

  const state = load();
  const masteredSet = new Set(state.mastered);
  const byId = new Map();
  DATA.words.forEach((w) => byId.set(w.id, w));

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

  function getFilteredWords() {
    return DATA.words.filter((w) => {
      if (state.topicId && w.t !== state.topicId) return false;
      if (state.tier === 'h') return w.tier === 'h';
      if (state.tier === 'l') return w.tier === 'l';
      return true;
    });
  }

  function drawNewBatch30(skipCurrent = false) {
    let pool = getFilteredWords();
    const curSet = new Set(skipCurrent ? state.batchIds : []);
    // Strictly prefer brand-new UNMASTERED words first (keeping synonym clusters adjacent!)
    let unm = pool.filter((w) => !masteredSet.has(w.id));
    if (skipCurrent && unm.length > BATCH_SIZE) {
      // Advance past the current batch cleanly so "Đổi 30 từ" ALWAYS returns 30 DIFFERENT words!
      const lastCurIdx = unm.reduce((acc, w, idx) => (curSet.has(w.id) ? idx : acc), -1);
      if (lastCurIdx >= 0 && lastCurIdx + 1 < unm.length) {
        unm = unm.slice(lastCurIdx + 1).concat(unm.slice(0, lastCurIdx + 1));
      } else {
        unm = unm.filter((w) => !curSet.has(w.id)).concat(unm.filter((w) => curSet.has(w.id)));
      }
    }
    let picked = unm.slice(0, BATCH_SIZE);
    // If current filter has < 30 unmastered words left, top up from other unmastered words, then full pool
    if (picked.length < BATCH_SIZE) {
      const used = new Set(picked.map((w) => w.id));
      const moreUnm = DATA.words.filter((w) => !masteredSet.has(w.id) && !used.has(w.id) && !curSet.has(w.id));
      picked = picked.concat(moreUnm.slice(0, BATCH_SIZE - picked.length));
    }
    if (picked.length < BATCH_SIZE) {
      const used = new Set(picked.map((w) => w.id));
      const rest = shuffle(DATA.words.filter((w) => !used.has(w.id)));
      picked = picked.concat(rest.slice(0, BATCH_SIZE - picked.length));
    }
    state.batchIds = picked.map((w) => w.id);
    state.passedInBatch = [];
    state.matchUnlocked = false;
    save();
  }

  function ensureBatch() {
    const valid = state.batchIds.filter((id) => byId.has(id));
    if (valid.length !== BATCH_SIZE) {
      drawNewBatch30();
    }
  }

  function getBatchWords() {
    ensureBatch();
    return state.batchIds.map((id) => byId.get(id)).filter(Boolean);
  }

  function markPassedInBatch(wordId) {
    if (!state.passedInBatch.includes(wordId)) {
      state.passedInBatch.push(wordId);
    }
    masteredSet.add(wordId);
    state.kr += 5;
    if (state.passedInBatch.length >= BATCH_SIZE) {
      state.matchUnlocked = true;
    }
    save();
  }

  // Strictly require 30 NEW words for the NEXT match once a match completes!
  function consumeMatchUnlock(matchStats) {
    state.matches += 1;
    state.totalKills += matchStats.kills || 0;
    state.totalHs += matchStats.headshots || 0;
    state.kr += (matchStats.score || 0);
    // Immediately prepare 30 BRAND-NEW words for the next match!
    drawNewBatch30();
  }

  function pickDistractors(target, count) {
    const forbW = new Set([target.w.toLowerCase()]);
    const forbM = new Set([target.m.trim().toLowerCase()]);
    const ok = (c) => {
      if (c.id === target.id) return false;
      if (forbW.has(c.w.toLowerCase())) return false;
      if (forbM.has(c.m.trim().toLowerCase())) return false;
      if (target.g && c.g && target.g === c.g) return false;
      return true;
    };
    const out = [];
    for (const c of shuffle(DATA.words.filter((w) => w.t === target.t && ok(w)))) {
      if (out.length >= count) break;
      if (ok(c)) { forbW.add(c.w.toLowerCase()); forbM.add(c.m.trim().toLowerCase()); out.push(c); }
    }
    if (out.length < count) {
      for (const c of shuffle(DATA.words.filter((w) => w.t !== target.t && ok(w)))) {
        if (out.length >= count) break;
        if (ok(c)) { forbW.add(c.w.toLowerCase()); forbM.add(c.m.trim().toLowerCase()); out.push(c); }
      }
    }
    return out;
  }

  function getClass() {
    return CLASSES.find((c) => c.id === state.classId) || CLASSES[0];
  }

  ensureBatch();

  window.KStore = {
    DATA,
    CLASSES,
    BATCH_SIZE,
    state,
    masteredSet,
    byId,
    save,
    shuffle,
    getBatchWords,
    drawNewBatch30,
    markPassedInBatch,
    consumeMatchUnlock,
    pickDistractors,
    getClass
  };
})();
