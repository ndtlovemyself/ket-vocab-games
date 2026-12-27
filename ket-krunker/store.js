(function () {
  const KEY = 'ket_krunker_v1';
  const DATA = window.KET_VOCAB_DATA || { topics: [], words: [] };
  const LEVELS = Array.isArray(DATA.levels) && DATA.levels.length ? DATA.levels : ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const W = window.KWeapons;
  const BATCH_SIZE = 30;
  const BATCH_100_SIZE = 100;
  const MAX_LOADOUT = W ? W.MAX_LOADOUT : 3;
  const UNLOCK_WORDS = W ? W.UNLOCK_WORDS : 20;
  const STARTER_IDS = W ? W.STARTER_IDS.slice() : ['ak47', 'p90', 'awm'];

  // Legacy class list kept for backward compatibility (mapped to starter weapons)
  const CLASSES = [
    { id: 'triggerman', name: 'TRIGGERMAN', gun: 'AK-47', hp: 100, ammo: 30, fireMs: 115, dmg: 38, hsDmg: 75, speed: 12.5, fovZoom: 52, desc: 'Súng trường cân bằng · 30 viên · Bắn tự động mượt' },
    { id: 'hunter', name: 'HUNTER', gun: 'SNIPER AWM', hp: 85, ammo: 5, fireMs: 680, dmg: 100, hsDmg: 165, speed: 13.0, fovZoom: 22, desc: '1-Shot-1-Kill · Zoom ống ngắm Sniper chuột phải!' },
    { id: 'smg', name: 'RUN N GUN', gun: 'P90 PDW', hp: 100, ammo: 40, fireMs: 74, dmg: 23, hsDmg: 48, speed: 14.8, fovZoom: 56, desc: 'Chạy & Slide-Hop siêu nhanh · Xả đạn cực gắt' },
    { id: 'vince', name: 'VINCE', gun: 'M870 COMBAT', hp: 105, ammo: 6, fireMs: 560, dmg: 96, hsDmg: 150, speed: 12.9, fovZoom: 58, desc: 'Bắn chùm cự ly gần cực mạnh · Dứt điểm 1 phát' }
  ];

  const defaults = {
    mastered: [],          // permanently mastered word IDs
    gateMode: '30',        // '30' | '100'
    // Mode 30 (Standard)
    batchIds: [],
    passedInBatch: [],
    matchUnlocked: false,
    // Mode 100 (Marathon x2 KR)
    batch100Ids: [],
    passed100: [],
    unlocked100: false,
    // 100-Gun Arsenal & 3-Slot Per-Mode Loadout
    unlockedGunIds: STARTER_IDS.slice(),
    loadout30: STARTER_IDS.slice(),
    loadout100: STARTER_IDS.slice(),
    // In-progress 20-word unlock challenge for an extra gun
    gunUnlockTargetId: '',
    gunUnlockBatchIds: [],
    gunUnlockPassed: [],
    // Profile & settings
    classId: 'triggerman',
    level: 'all',          // 'all' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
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

  function arrOf(v, fallback = []) {
    return Array.isArray(v) ? v : fallback.slice();
  }

  function sanitizeUnlocked(list) {
    const set = new Set(STARTER_IDS);
    arrOf(list).forEach((id) => {
      if (W && W.LIST.some((g) => g.id === id)) set.add(id);
    });
    return Array.from(set);
  }

  function sanitizeLoadout(list, unlockedSet) {
    const out = [];
    arrOf(list).forEach((id) => {
      if (out.length >= MAX_LOADOUT) return;
      if (unlockedSet.has(id) && !out.includes(id)) out.push(id);
    });
    if (!out.length) {
      for (const s of STARTER_IDS) {
        if (out.length >= MAX_LOADOUT) break;
        if (unlockedSet.has(s) && !out.includes(s)) out.push(s);
      }
    }
    return out;
  }

  function normLevel(lv) {
    return LEVELS.includes(lv) ? lv : 'all';
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return { ...defaults };
      const p = JSON.parse(raw);
      const unlocked = sanitizeUnlocked(p.unlockedGunIds);
      const unlockedSet = new Set(unlocked);
      return {
        ...defaults,
        ...p,
        level: normLevel(p.level),
        gateMode: p.gateMode === '100' ? '100' : '30',
        mastered: arrOf(p.mastered),
        batchIds: arrOf(p.batchIds),
        passedInBatch: arrOf(p.passedInBatch),
        batch100Ids: arrOf(p.batch100Ids),
        passed100: arrOf(p.passed100),
        unlocked100: Boolean(p.unlocked100),
        unlockedGunIds: unlocked,
        loadout30: sanitizeLoadout(p.loadout30 || STARTER_IDS, unlockedSet),
        loadout100: sanitizeLoadout(p.loadout100 || STARTER_IDS, unlockedSet),
        gunUnlockTargetId: typeof p.gunUnlockTargetId === 'string' ? p.gunUnlockTargetId : '',
        gunUnlockBatchIds: arrOf(p.gunUnlockBatchIds),
        gunUnlockPassed: arrOf(p.gunUnlockPassed)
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
    state.unlockedGunIds = sanitizeUnlocked(state.unlockedGunIds);
    const uSet = new Set(state.unlockedGunIds);
    state.loadout30 = sanitizeLoadout(state.loadout30, uSet);
    state.loadout100 = sanitizeLoadout(state.loadout100, uSet);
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

  function getFilteredWords(opts = {}) {
    const lv = normLevel(opts.level !== undefined ? opts.level : state.level);
    const tier = opts.tier !== undefined ? opts.tier : state.tier;
    const topicId = opts.topicId !== undefined ? opts.topicId : state.topicId;
    return DATA.words.filter((w) => {
      if (lv !== 'all' && (w.lv || 'A2') !== lv) return false;
      if (topicId && w.t !== topicId) return false;
      if (tier === 'h') return w.tier === 'h';
      if (tier === 'l') return w.tier === 'l';
      return true;
    });
  }

  function getLevelCounts() {
    const c = { all: DATA.words.length };
    LEVELS.forEach((lv) => { c[lv] = 0; });
    for (const w of DATA.words) {
      const lv = w.lv || 'A2';
      if (c[lv] !== undefined) c[lv] += 1;
    }
    return c;
  }

  function drawWords(count, skipIds = [], skipCurrent = false) {
    const lv = normLevel(state.level);
    let pool = getFilteredWords();
    const curSet = new Set(skipIds || []);
    // Prefer brand-new UNMASTERED words first (keeping synonym clusters adjacent!)
    let unm = pool.filter((w) => !masteredSet.has(w.id));
    if (skipCurrent && unm.length > count) {
      const lastCurIdx = unm.reduce((acc, w, idx) => (curSet.has(w.id) ? idx : acc), -1);
      if (lastCurIdx >= 0 && lastCurIdx + 1 < unm.length) {
        unm = unm.slice(lastCurIdx + 1).concat(unm.slice(0, lastCurIdx + 1));
      } else {
        unm = unm.filter((w) => !curSet.has(w.id)).concat(unm.filter((w) => curSet.has(w.id)));
      }
    } else if (curSet.size && unm.length > count) {
      unm = unm.filter((w) => !curSet.has(w.id)).concat(unm.filter((w) => curSet.has(w.id)));
    }
    let picked = unm.slice(0, count);
    // Keep drawn words inside selected CEFR level first before broadening!
    if (picked.length < count && lv !== 'all') {
      const used = new Set(picked.map((w) => w.id));
      const sameLvUnm = DATA.words.filter((w) => (w.lv || 'A2') === lv && !masteredSet.has(w.id) && !used.has(w.id) && !curSet.has(w.id));
      picked = picked.concat(sameLvUnm.slice(0, count - picked.length));
    }
    if (picked.length < count && lv !== 'all') {
      const used = new Set(picked.map((w) => w.id));
      const sameLvAny = shuffle(DATA.words.filter((w) => (w.lv || 'A2') === lv && !used.has(w.id) && !curSet.has(w.id)));
      picked = picked.concat(sameLvAny.slice(0, count - picked.length));
    }
    if (picked.length < count && lv !== 'all') {
      const used = new Set(picked.map((w) => w.id));
      const sameLvRest = shuffle(DATA.words.filter((w) => (w.lv || 'A2') === lv && !used.has(w.id)));
      picked = picked.concat(sameLvRest.slice(0, count - picked.length));
    }
    if (picked.length < count) {
      const used = new Set(picked.map((w) => w.id));
      const moreUnm = DATA.words.filter((w) => !masteredSet.has(w.id) && !used.has(w.id) && !curSet.has(w.id));
      picked = picked.concat(moreUnm.slice(0, count - picked.length));
    }
    if (picked.length < count) {
      const used = new Set(picked.map((w) => w.id));
      const moreUnmAny = DATA.words.filter((w) => !masteredSet.has(w.id) && !used.has(w.id));
      picked = picked.concat(moreUnmAny.slice(0, count - picked.length));
    }
    if (picked.length < count) {
      const used = new Set(picked.map((w) => w.id));
      const rest = shuffle(DATA.words.filter((w) => !used.has(w.id)));
      picked = picked.concat(rest.slice(0, count - picked.length));
    }
    return picked.map((w) => w.id);
  }

  function normMode(mode) {
    return (mode || state.gateMode) === '100' ? '100' : '30';
  }

  function getGateSize(mode) {
    return normMode(mode) === '100' ? BATCH_100_SIZE : BATCH_SIZE;
  }

  function setGateMode(mode) {
    state.gateMode = normMode(mode);
    ensureBatch(state.gateMode);
    save();
  }

  function drawNewBatch(mode, skipCurrent = false) {
    const m = normMode(mode);
    const size = getGateSize(m);
    if (m === '100') {
      state.batch100Ids = drawWords(size, skipCurrent ? state.batch100Ids : [], skipCurrent);
      state.passed100 = [];
      state.unlocked100 = false;
    } else {
      state.batchIds = drawWords(size, skipCurrent ? state.batchIds : [], skipCurrent);
      state.passedInBatch = [];
      state.matchUnlocked = false;
    }
    save();
  }

  function drawNewBatch30(skipCurrent = false) {
    drawNewBatch('30', skipCurrent);
  }

  function ensureBatch(mode) {
    const m = normMode(mode);
    const size = getGateSize(m);
    const list = m === '100' ? state.batch100Ids : state.batchIds;
    const valid = list.filter((id) => byId.has(id));
    if (valid.length !== size) {
      drawNewBatch(m, false);
    }
  }

  function getBatchWords(mode) {
    const m = normMode(mode);
    ensureBatch(m);
    const list = m === '100' ? state.batch100Ids : state.batchIds;
    return list.map((id) => byId.get(id)).filter(Boolean);
  }

  function getPassedArray(mode) {
    return normMode(mode) === '100' ? state.passed100 : state.passedInBatch;
  }

  function isModeUnlocked(mode) {
    const m = normMode(mode);
    const size = getGateSize(m);
    if (m === '100') return Boolean(state.unlocked100 && state.passed100.length >= size);
    return Boolean(state.matchUnlocked && state.passedInBatch.length >= size);
  }

  function markPassedInBatch(wordId, mode) {
    const m = normMode(mode);
    const size = getGateSize(m);
    if (m === '100') {
      if (!state.passed100.includes(wordId)) state.passed100.push(wordId);
      masteredSet.add(wordId);
      state.kr += 10; // x2 KR per word in 100-Word Marathon!
      if (state.passed100.length >= size) state.unlocked100 = true;
    } else {
      if (!state.passedInBatch.includes(wordId)) state.passedInBatch.push(wordId);
      masteredSet.add(wordId);
      state.kr += 5;
      if (state.passedInBatch.length >= size) state.matchUnlocked = true;
    }
    save();
  }

  function consumeMatchUnlock(matchStats, mode) {
    const m = normMode(mode);
    const mult = m === '100' ? 2 : 1;
    state.matches += 1;
    state.totalKills += matchStats.kills || 0;
    state.totalHs += matchStats.headshots || 0;
    state.kr += (matchStats.score || 0) * mult;
    drawNewBatch(m, false);
  }

  /* ==================== 100-GUN ARSENAL & 3-SLOT LOADOUT ==================== */
  function isGunUnlocked(gunId) {
    return STARTER_IDS.includes(gunId) || state.unlockedGunIds.includes(gunId);
  }

  function getLoadoutIds(mode) {
    const m = normMode(mode);
    const uSet = new Set(sanitizeUnlocked(state.unlockedGunIds));
    const arr = m === '100' ? state.loadout100 : state.loadout30;
    const clean = sanitizeLoadout(arr, uSet);
    if (m === '100') state.loadout100 = clean;
    else state.loadout30 = clean;
    return clean.slice();
  }

  function getLoadoutWeapons(mode) {
    if (!W) return [];
    return getLoadoutIds(mode).map((id) => W.byId(id));
  }

  function toggleEquipGun(gunId, mode, replaceSlotIdx) {
    if (!isGunUnlocked(gunId)) return { ok: false, reason: 'locked' };
    const m = normMode(mode);
    const cur = getLoadoutIds(m);
    const existingIdx = cur.indexOf(gunId);
    if (existingIdx >= 0) {
      if (typeof replaceSlotIdx === 'number' && replaceSlotIdx !== existingIdx) {
        return { ok: false, reason: 'already_equipped' };
      }
      if (cur.length <= 1) return { ok: false, reason: 'min_one' };
      cur.splice(existingIdx, 1);
    } else if (cur.length < MAX_LOADOUT) {
      cur.push(gunId);
    } else if (typeof replaceSlotIdx === 'number' && replaceSlotIdx >= 0 && replaceSlotIdx < MAX_LOADOUT) {
      cur[replaceSlotIdx] = gunId;
    } else {
      return { ok: false, reason: 'full' };
    }
    if (m === '100') state.loadout100 = cur;
    else state.loadout30 = cur;
    save();
    return { ok: true, loadout: cur.slice() };
  }

  function startGunUnlock(gunId, forceNew = false) {
    if (!W || isGunUnlocked(gunId)) return false;
    const hasSame =
      !forceNew &&
      state.gunUnlockTargetId === gunId &&
      state.gunUnlockBatchIds.filter((id) => byId.has(id)).length === UNLOCK_WORDS;
    if (!hasSame) {
      const skip = []
        .concat(state.batchIds || [])
        .concat(state.batch100Ids || []);
      state.gunUnlockTargetId = gunId;
      state.gunUnlockBatchIds = drawWords(UNLOCK_WORDS, skip, false);
      state.gunUnlockPassed = [];
      save();
    }
    return true;
  }

  function getGunUnlockWords() {
    if (!state.gunUnlockTargetId) return [];
    const valid = state.gunUnlockBatchIds.filter((id) => byId.has(id));
    if (valid.length !== UNLOCK_WORDS) {
      startGunUnlock(state.gunUnlockTargetId, true);
    }
    return state.gunUnlockBatchIds.map((id) => byId.get(id)).filter(Boolean);
  }

  function markGunUnlockWord(wordId) {
    if (!state.gunUnlockTargetId) return { completed: false, gunId: '' };
    if (!state.gunUnlockPassed.includes(wordId)) {
      state.gunUnlockPassed.push(wordId);
    }
    masteredSet.add(wordId);
    state.kr += 5;
    let completed = false;
    const targetId = state.gunUnlockTargetId;
    if (state.gunUnlockPassed.length >= UNLOCK_WORDS) {
      if (!state.unlockedGunIds.includes(targetId)) {
        state.unlockedGunIds.push(targetId);
      }
      state.kr += 100; // Bonus +100 KR when unlocking a gun!
      state.gunUnlockTargetId = '';
      state.gunUnlockBatchIds = [];
      state.gunUnlockPassed = [];
      completed = true;
    }
    save();
    return { completed, gunId: targetId };
  }

  function cancelGunUnlock() {
    // Preserves progress unless explicitly cleared
    state.gunUnlockTargetId = '';
    state.gunUnlockBatchIds = [];
    state.gunUnlockPassed = [];
    save();
  }

  function getActiveWeapon(mode) {
    const lw = getLoadoutWeapons(mode);
    return lw[0] || (W ? W.byId('ak47') : null);
  }

  function getClass() {
    const w = getActiveWeapon();
    if (w) {
      return {
        id: w.id,
        name: w.name.toUpperCase(),
        gun: w.name,
        hp: w.hp,
        ammo: w.ammo,
        fireMs: w.fireMs,
        dmg: w.dmg,
        hsDmg: w.hsDmg,
        speed: w.speed,
        fovZoom: w.fovZoom,
        desc: w.desc
      };
    }
    return CLASSES.find((c) => c.id === state.classId) || CLASSES[0];
  }

  function pickDistractors(target, count) {
    const forbW = new Set([target.w.toLowerCase()]);
    const forbM = new Set([target.m.trim().toLowerCase()]);
    const targetLv = target.lv || 'A2';
    const ok = (c) => {
      if (c.id === target.id) return false;
      if (forbW.has(c.w.toLowerCase())) return false;
      if (forbM.has(c.m.trim().toLowerCase())) return false;
      if (target.g && c.g && target.g === c.g) return false;
      return true;
    };
    const out = [];
    const pushList = (list) => {
      for (const c of list) {
        if (out.length >= count) break;
        if (ok(c)) { forbW.add(c.w.toLowerCase()); forbM.add(c.m.trim().toLowerCase()); out.push(c); }
      }
    };
    pushList(shuffle(DATA.words.filter((w) => (w.lv || 'A2') === targetLv && w.t === target.t && ok(w))));
    if (out.length < count) pushList(shuffle(DATA.words.filter((w) => (w.lv || 'A2') === targetLv && w.t !== target.t && ok(w))));
    if (out.length < count) pushList(shuffle(DATA.words.filter((w) => (w.lv || 'A2') !== targetLv && w.t === target.t && ok(w))));
    if (out.length < count) pushList(shuffle(DATA.words.filter((w) => (w.lv || 'A2') !== targetLv && w.t !== target.t && ok(w))));
    return out;
  }

  ensureBatch('30');
  ensureBatch('100');

  window.KStore = {
    DATA,
    LEVELS,
    CLASSES,
    BATCH_SIZE,
    BATCH_100_SIZE,
    MAX_LOADOUT,
    UNLOCK_WORDS,
    state,
    masteredSet,
    byId,
    save,
    shuffle,
    getFilteredWords,
    getLevelCounts,
    getGateSize,
    setGateMode,
    getBatchWords,
    getPassedArray,
    isModeUnlocked,
    drawNewBatch,
    drawNewBatch30,
    markPassedInBatch,
    consumeMatchUnlock,
    isGunUnlocked,
    getLoadoutIds,
    getLoadoutWeapons,
    toggleEquipGun,
    startGunUnlock,
    getGunUnlockWords,
    markGunUnlockWord,
    cancelGunUnlock,
    getActiveWeapon,
    pickDistractors,
    getClass
  };
})();
