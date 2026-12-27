(function () {
  const Store = window.FFStore;
  const Audio = window.FFAudio;

  const WORLD_SIZE = 1800;
  const WEAPONS = [
    { lv: 1, name: 'MP40', tier: 'LV.1 · SMG', dmg: 100, hs: 198, color: '#94A3B8' },
    { lv: 2, name: 'SCAR', tier: 'LV.2 · AR', dmg: 125, hs: 240, color: '#38BDF8' },
    { lv: 3, name: 'AK47 Rồng', tier: 'LV.3 · AR VIP', dmg: 155, hs: 295, color: '#F97316' },
    { lv: 4, name: 'AWM Vàng', tier: 'LV.4 · SNIPER', dmg: 200, hs: 398, color: '#FACC15' }
  ];

  const BOT_NAMES = [
    'Pro_Kiet', 'Sniper_Vy', 'Booyah_An', 'Peak_Minh', 'Keo_Tuan', 'Clock_Nam',
    'AWM_Huy', 'MP40_Linh', 'Scar_Dat', 'Headshot_My', 'Thinh_Khoa', 'Factory_Duc',
    'BoCuoi_Nhi', 'Top1_Long', 'Rush_Trang', 'Clutch_Bao'
  ];

  const LANDMARKS = [
    { name: 'CLOCK TOWER', x: 900, y: 460, w: 170, h: 110, roof: '#7C2D12' },
    { name: 'PEAK', x: 900, y: 920, w: 200, h: 120, roof: '#92400E' },
    { name: 'POCHINOK', x: 510, y: 1280, w: 175, h: 105, roof: '#78350F' },
    { name: 'FACTORY', x: 1320, y: 840, w: 190, h: 130, roof: '#334155' }
  ];

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtEx(ex) {
    return esc(ex).replace(/\*\*(.+?)\*\*/g, '<strong class="kw">$1</strong>');
  }

  function blankEx(ex) {
    return esc(ex).replace(/\*\*(.+?)\*\*/g, '<strong class="kw">________</strong>');
  }

  function dist(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  function createMatch(mode, hooks) {
    const canvas = document.getElementById('game-canvas');
    const ctx = canvas.getContext('2d');
    const mini = document.getElementById('minimap-canvas');
    const mctx = mini.getContext('2d');

    const combatOverlay = document.getElementById('combat-overlay');
    const resultOverlay = document.getElementById('result-overlay');
    const centerBanner = document.getElementById('center-banner');
    const killFeedEl = document.getElementById('kill-feed');

    let running = true;
    let rafId = null;
    let lastTs = performance.now();
    let paused = false; // true while combat overlay is open
    let shakeMag = 0;
    let redFlash = 0;

    const keys = {};
    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const isPvp = mode === 'pvp';
    const isArena = mode === 'cs' || mode === 'awm';
    const totalEnemies = isPvp ? 0 : isArena ? 12 : 15;
    const net = isPvp ? hooks.net : null;
    const roomInfo = isPvp ? hooks.roomInfo : null;
    const myNick = (hooks && hooks.nickname) || Store.state.nickname || 'Bạn';
    const remotePlayers = new Map(); // peerId -> { id, name, color, x, y, tx, ty, angle, tangle, hp, maxHp, armor, weaponLv, alive, kills, deaths, hs, isRemote: true }
    let pvpPlayersList = net ? net.getState().players : [];
    let pvpTimeLeft = isPvp && roomInfo && roomInfo.worldState ? (roomInfo.worldState.timeLeft || 180) : 180;
    let pvpRespawnAt = 0;
    let pvpLastSendTs = 0;

    const elInviteBtn = document.getElementById('btn-ff-invite');
    if (elInviteBtn) {
      elInviteBtn.classList.toggle('hidden', !isPvp);
      elInviteBtn.onclick = () => {
        blurFocus();
        if (!roomInfo) return;
        if (ffShootMode) setFFShootMode(false);
        const res = window.FFNet.copyInvite(roomInfo.roomCode);
        showBanner(`📋 ĐÃ COPY LINK PHÒNG [${res.code}]!`, 2000);
        pushKillFeed(`🔗 Link mời: ${res.url}`, false);
        if (hooks && hooks.openInviteModal) hooks.openInviteModal(roomInfo.roomCode, true);
      };
    }

    function clearKeys() {
      for (const k in keys) keys[k] = false;
    }

    function blurFocus() {
      if (document.activeElement && typeof document.activeElement.blur === 'function') {
        document.activeElement.blur();
      }
    }

    function isInsideLandmark(x, y, pad = 22) {
      if (isArena) return false;
      for (const lm of LANDMARKS) {
        if (
          x > lm.x - lm.w / 2 - pad &&
          x < lm.x + lm.w / 2 + pad &&
          y > lm.y - lm.h / 2 - pad &&
          y < lm.y + lm.h / 2 + pad
        ) {
          return true;
        }
      }
      return false;
    }

    function resolveLandmarkSlide(obj, r) {
      if (isArena) return;
      for (const lm of LANDMARKS) {
        const hw = lm.w / 2 + r;
        const hh = lm.h / 2 + r;
        const dx = obj.x - lm.x;
        const dy = obj.y - lm.y;
        if (Math.abs(dx) < hw && Math.abs(dy) < hh) {
          const ox = hw - Math.abs(dx);
          const oy = hh - Math.abs(dy);
          if (ox < oy) obj.x += dx >= 0 ? ox : -ox;
          else obj.y += dy >= 0 ? oy : -oy;
        }
      }
    }

    // Smooth camera & Shooting Mode (Cursor Lock / Emulator Aim) state
    let ffShootMode = false;
    let aimReticle = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const cam = { x: 900, y: 1080 };
    const elShootBtn = document.getElementById('btn-ff-shootmode');

    function syncShootBtnUI() {
      canvas.style.cursor = ffShootMode ? 'none' : 'crosshair';
      if (elShootBtn) {
        elShootBtn.textContent = ffShootMode ? '🔒 F1: BẬT' : '🎯 F1';
        elShootBtn.style.borderColor = ffShootMode ? '#FACC15' : '';
        elShootBtn.style.color = ffShootMode ? '#FEF08A' : '';
      }
    }

    function setFFShootMode(on) {
      ffShootMode = Boolean(on);
      if (ffShootMode && ffTouchMode) {
        ffTouchMode = false;
        syncTouchUI();
      }
      syncShootBtnUI();
      if (ffShootMode && !paused && canvas.requestPointerLock) {
        try {
          const p = canvas.requestPointerLock({ unadjustedMovement: true });
          if (p && p.catch) p.catch(() => {});
        } catch (_) {
          try { canvas.requestPointerLock(); } catch (__) {}
        }
      } else if (!ffShootMode && document.pointerLockElement === canvas && document.exitPointerLock) {
        try { document.exitPointerLock(); } catch (_) {}
      }
    }
    if (elShootBtn) {
      elShootBtn.onclick = () => {
        blurFocus();
        setFFShootMode(!ffShootMode);
        showBanner(ffShootMode ? '🔒 SHOOTING MODE: BẬT (F1 / ESC ĐỂ TẮT)' : '🔓 SHOOTING MODE: TẮT', 1200);
      };
    }

    // Mobile touch joystick state — ONLY auto-enable on true coarse-pointer mobile devices, NOT narrow PC windows!
    const isCoarseMobile =
      window.matchMedia
        ? (window.matchMedia('(pointer: coarse)').matches && !window.matchMedia('(pointer: fine)').matches)
        : (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent));
    let ffTouchMode = isCoarseMobile;
    let ffJoy = { x: 0, y: 0 };
    let ffJoyId = null;

    const elGameScreen = document.getElementById('game-screen');
    const elMobCtrl = document.getElementById('ff-mobile-controls');
    const elTouchBtn = document.getElementById('btn-ff-touch');
    const elJoyZone = document.getElementById('ff-joy-zone');
    const elJoyBase = document.getElementById('ff-joy-base');
    const elJoyKnob = document.getElementById('ff-joy-knob');

    function syncTouchUI() {
      elMobCtrl.classList.toggle('hidden', !ffTouchMode);
      elGameScreen.classList.toggle('ff-touch-on', ffTouchMode);
      if (elJoyZone) elJoyZone.classList.toggle('hidden', isArena);
      if (elTouchBtn) elTouchBtn.style.borderColor = ffTouchMode ? '#FACC15' : '';
    }
    syncTouchUI();
    if (elTouchBtn) {
      elTouchBtn.onclick = () => {
        blurFocus();
        ffTouchMode = !ffTouchMode;
        if (ffTouchMode && ffShootMode) setFFShootMode(false);
        syncTouchUI();
      };
    }

    function updateFFJoy(cxIn, cyIn) {
      const r = elJoyBase.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const maxR = r.width * 0.42;
      let dx = cxIn - cx;
      let dy = cyIn - cy;
      const d = Math.hypot(dx, dy);
      if (d > maxR) { dx = (dx / d) * maxR; dy = (dy / d) * maxR; }
      ffJoy.x = dx / maxR;
      ffJoy.y = dy / maxR;
      elJoyKnob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    }
    function resetFFJoy() {
      ffJoyId = null;
      ffJoy = { x: 0, y: 0 };
      elJoyKnob.style.transform = 'translate(0px, 0px)';
    }
    const onJoyDown = (e) => {
      if (paused || !running) return;
      e.preventDefault();
      ffJoyId = e.pointerId;
      elJoyZone.setPointerCapture(e.pointerId);
      updateFFJoy(e.clientX, e.clientY);
    };
    const onJoyMove = (e) => {
      if (e.pointerId !== ffJoyId) return;
      e.preventDefault();
      updateFFJoy(e.clientX, e.clientY);
    };
    const onJoyUp = (e) => { if (e.pointerId === ffJoyId) resetFFJoy(); };
    elJoyZone.addEventListener('pointerdown', onJoyDown);
    elJoyZone.addEventListener('pointermove', onJoyMove);
    elJoyZone.addEventListener('pointerup', onJoyUp);
    elJoyZone.addEventListener('pointercancel', onJoyUp);

    function tryUseMedkit() {
      blurFocus();
      if (paused || !running) return;
      if (player.medkits <= 0) {
        showBanner('Hết Medkit! Nhặt thêm trên bản đồ hoặc hạ địch!', 1200);
        return;
      }
      if (player.hp >= player.maxHp) {
        showBanner('Máu đang đầy 200/200!', 1100);
        return;
      }
      openCombat('medkit', null);
    }

    function tryUseGloo() {
      blurFocus();
      if (paused || !running) return;
      if (player.gloos <= 0) {
        showBanner('Hết Bom Keo! Mở Hòm Thính để nhận thêm!', 1200);
        return;
      }
      openCombat('gloo', null);
    }

    document.getElementById('ff-m-fire').onclick = () => { blurFocus(); triggerEngage(); };
    document.getElementById('ff-m-med').onclick = tryUseMedkit;
    document.getElementById('ff-m-gloo').onclick = tryUseGloo;

    // Player state (smooth velocity physics! Always spawn cleanly outside buildings)
    let spawnX = isArena ? 520 : 900;
    let spawnY = isArena ? 760 : 1070;
    if (!isArena) {
      for (let tries = 0; tries < 20; tries++) {
        const tx = 900 + (Math.random() - 0.5) * 320;
        const ty = 1070 + (Math.random() - 0.5) * 220;
        if (!isInsideLandmark(tx, ty, 36)) { spawnX = tx; spawnY = ty; break; }
      }
    }
    const player = {
      x: spawnX,
      y: spawnY,
      vx: 0,
      vy: 0,
      stepPhase: 0,
      r: 17,
      angle: -Math.PI / 2,
      hp: 200,
      maxHp: 200,
      armor: 60,
      maxArmor: 100,
      medkits: 2,
      gloos: 3,
      weaponLv: mode === 'awm' ? 4 : 1,
      kills: 0,
      headshots: 0,
      combo: 0
    };
    cam.x = player.x;
    cam.y = player.y;

    // Match tracking
    const usedWordIds = new Set();
    const matchLog = []; // { word, ok, hs }
    let bannerTo = null;
    let combatTimerInt = null;
    let combatNextTo = null;
    let activeCombat = null;
    let autoEngageCooldown = 0;

    // Safe Zone (Vòng Bo)
    const bo = {
      x: 900,
      y: 900,
      r: 860,
      targetR: 170,
      shrinkSpeed: isArena ? 0 : 4.2,
      tickAcc: 0
    };

    // Map decorations (trees, rocks)
    const trees = [];
    for (let i = 0; i < 65; i++) {
      const tx = 210 + Math.random() * (WORLD_SIZE - 420);
      const ty = 210 + Math.random() * (WORLD_SIZE - 420);
      if (LANDMARKS.some((l) => Math.abs(tx - l.x) < l.w * 0.7 && Math.abs(ty - l.y) < l.h * 0.7)) continue;
      trees.push({ x: tx, y: ty, r: 18 + Math.random() * 14, kind: Math.random() < 0.78 ? 'tree' : 'rock' });
    }

    // Loot: Airdrops & Medkits (always spawned clear of building roofs)
    const airdrops = [];
    const medPickups = [];
    if (isPvp && roomInfo && roomInfo.worldState && roomInfo.worldState.airdrops && roomInfo.worldState.airdrops.length) {
      roomInfo.worldState.airdrops.forEach((a, idx) => airdrops.push({ x: a.x, y: a.y, opened: Boolean(a.opened), idx }));
    } else if (!isArena) {
      for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + 0.55;
        let ax = 900 + Math.cos(ang) * (290 + Math.random() * 230);
        let ay = 900 + Math.sin(ang) * (290 + Math.random() * 230);
        if (isInsideLandmark(ax, ay, 38)) { ax += 120; ay += 90; }
        airdrops.push({ x: ax, y: ay, opened: false, idx: i });
      }
    }
    if (!isArena) {
      for (let i = 0; i < 8; i++) {
        let mx = 340 + Math.random() * 1120;
        let my = 340 + Math.random() * 1120;
        for (let t = 0; t < 10 && isInsideLandmark(mx, my, 32); t++) {
          mx = 340 + Math.random() * 1120;
          my = 340 + Math.random() * 1120;
        }
        medPickups.push({ x: mx, y: my, taken: false });
      }
    }

    const glooWalls = isArena
      ? [
          { x: 470, y: 690, angle: 0, hp: 100 },
          { x: 575, y: 690, angle: 0, hp: 100 }
        ]
      : [];

    // Enemies (spawned cleanly in open ground / arena sightline)
    const names = Store.shuffle(BOT_NAMES);
    const enemies = [];
    for (let i = 0; i < totalEnemies; i++) {
      const ang = (i / totalEnemies) * Math.PI * 2 + Math.random() * 0.3;
      const rad = 280 + Math.random() * 480;
      let ex = isArena ? 520 + (Math.random() - 0.5) * 200 : 900 + Math.cos(ang) * rad;
      let ey = isArena ? 520 + (Math.random() - 0.5) * 60 : 900 + Math.sin(ang) * rad;
      if (!isArena && isInsideLandmark(ex, ey, 34)) { ex += 130; ey += 95; }
      enemies.push({
        id: i + 1,
        name: names[i % names.length],
        x: ex,
        y: ey,
        vx: (Math.random() - 0.5) * 55,
        vy: (Math.random() - 0.5) * 55,
        r: 16,
        hp: 100,
        alive: !isArena || i === 0, // In arena modes, enemies spawn 1-by-1 cleanly!
        spawned: !isArena || i === 0,
        fireCd: 1.5 + Math.random() * 2.5
      });
    }
    let nextArenaIdx = 1;

    // Visual FX pools
    const tracers = [];
    const particles = [];
    const floatTexts = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function showBanner(text, ms = 1600) {
      centerBanner.textContent = text;
      centerBanner.classList.remove('hidden');
      if (bannerTo) clearTimeout(bannerTo);
      bannerTo = setTimeout(() => centerBanner.classList.add('hidden'), ms);
    }

    function pushKillFeed(msg, isHs = false) {
      const div = document.createElement('div');
      div.className = 'kf-row' + (isHs ? ' hs' : '');
      div.textContent = msg;
      killFeedEl.prepend(div);
      while (killFeedEl.children.length > 4) killFeedEl.lastChild.remove();
      setTimeout(() => div.remove(), 5500);
    }

    function addFloatText(x, y, text, color, big = false) {
      floatTexts.push({ x, y, text, color, big, life: 1.15, maxLife: 1.15 });
    }

    function spawnBurst(x, y, color, count = 14) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 50 + Math.random() * 170;
        particles.push({
          x, y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          r: 2.5 + Math.random() * 3.5,
          color,
          life: 0.45 + Math.random() * 0.25
        });
      }
    }

    function addTracer(x1, y1, x2, y2, color) {
      tracers.push({ x1, y1, x2, y2, color, life: 0.18 });
    }

    function getWeapon() {
      return WEAPONS[Math.min(WEAPONS.length - 1, player.weaponLv - 1)];
    }

    function syncHud() {
      if (isPvp) {
        document.getElementById('hud-alive').textContent = String(Math.max(1, pvpPlayersList.length));
      } else {
        const aliveEnemies = enemies.filter((e) => e.alive || (isArena && !e.spawned)).length;
        document.getElementById('hud-alive').textContent = String(aliveEnemies + (player.hp > 0 ? 1 : 0));
      }
      document.getElementById('hud-kills').textContent = String(player.kills);
      document.getElementById('hud-hs').textContent = String(player.headshots);
      document.getElementById('hud-combo').textContent = `x${Math.max(1, player.combo)}`;
      document.getElementById('hud-medkits').textContent = String(player.medkits);
      document.getElementById('hud-gloos').textContent = String(player.gloos);
      const mm = document.getElementById('ff-m-med-cnt');
      const mg = document.getElementById('ff-m-gloo-cnt');
      if (mm) mm.textContent = String(player.medkits);
      if (mg) mg.textContent = String(player.gloos);

      const hpPct = Math.max(0, Math.round((player.hp * 100) / player.maxHp));
      const hpFill = document.getElementById('hud-hp-fill');
      hpFill.style.width = hpPct + '%';
      hpFill.classList.toggle('low', hpPct < 35);
      document.getElementById('hud-hp-num').textContent = `${Math.max(0, Math.round(player.hp))}/${player.maxHp}`;

      const arPct = Math.max(0, Math.round((player.armor * 100) / player.maxArmor));
      document.getElementById('hud-armor-fill').style.width = arPct + '%';
      document.getElementById('hud-armor-num').textContent = String(Math.round(player.armor));

      const wp = getWeapon();
      document.getElementById('hud-gun-tier').textContent = wp.tier;
      document.getElementById('hud-gun-name').textContent = wp.name;
      document.getElementById('hud-gun-dmg').textContent = `Sát thương: ${wp.dmg} · HS: ${wp.hs}`;

      const boEl = document.getElementById('hud-bo-timer');
      if (isPvp) {
        const m = Math.floor(Math.max(0, pvpTimeLeft) / 60);
        const s = Math.floor(Math.max(0, pvpTimeLeft) % 60);
        const outside = dist(player, bo) > bo.r;
        boEl.textContent = outside
          ? '⚠ NGOÀI BO!'
          : `${roomInfo ? roomInfo.roomCode : 'PVP'} · ${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        boEl.classList.toggle('danger', outside);
      } else if (isArena) {
        boEl.textContent = mode === 'awm' ? 'CHẾ ĐỘ AWM NGHE' : 'TỬ CHIẾN 4v4';
        boEl.classList.remove('danger');
      } else {
        const outside = dist(player, bo) > bo.r;
        boEl.textContent = outside ? '⚠ NGOÀI VÒNG BO!' : `BO: ${Math.round(bo.r)}m`;
        boEl.classList.toggle('danger', outside);
      }
      document.getElementById('move-hint').classList.toggle('hidden', isArena);
      document.getElementById('minimap-frame').classList.toggle('hidden', isArena);
    }

    function damagePlayer(rawDmg, sourceLabel) {
      let dmg = rawDmg;
      if (player.armor > 0) {
        const absorbed = Math.min(player.armor, Math.round(dmg * 0.45));
        player.armor -= absorbed;
        dmg -= absorbed;
      }
      player.hp = Math.max(0, player.hp - dmg);
      redFlash = 0.45;
      shakeMag = 9;
      addFloatText(player.x, player.y - 24, `-${Math.round(dmg)}`, '#EF4444', true);
      syncHud();
      if (player.hp <= 0) {
        if (isPvp) {
          pvpRespawnAt = performance.now() + 3000;
          closeCombat();
          showBanner(`💀 BỊ HẠ BỞI ${sourceLabel || 'VÒNG BO'} — HỒI SINH SAU 3s!`, 2900);
        } else {
          finishMatch(false, sourceLabel);
        }
      }
    }

    function checkVictory() {
      if (isPvp) return;
      const remaining = enemies.filter((e) => e.alive || (isArena && !e.spawned)).length;
      if (remaining === 0 && player.hp > 0) {
        finishMatch(true);
      }
    }

    function endPvpNow(remoteBoard = null) {
      if (!running || !isPvp) return;
      const myId = roomInfo ? roomInfo.myId : '';
      const board = (remoteBoard || pvpPlayersList || [])
        .slice()
        .sort((a, b) => (b.kills || 0) - (a.kills || 0) || (b.hs || 0) - (a.hs || 0));
      if (net && roomInfo && roomInfo.isHost && !remoteBoard) {
        net.broadcastMatchEnd(board);
      }
      const myRank = Math.max(1, board.findIndex((p) => p.id === myId) + 1);
      finishMatch(myRank === 1, '', board);
    }

    function finishMatch(won, killer = '', pvpBoard = null) {
      if (!running) return;
      running = false;
      closeCombat();
      Audio.stopSpeak();
      if (won) {
        Store.recordBooyah();
        Audio.booyah();
      } else {
        Audio.eliminated();
      }
      hooks.onMatchStatsChanged();

      const totalQ = matchLog.length;
      const rightQ = matchLog.filter((x) => x.ok).length;
      const acc = totalQ ? Math.round((rightQ * 100) / totalQ) : 0;
      const myId = roomInfo ? roomInfo.myId : '';
      const pvpTableHtml =
        pvpBoard && pvpBoard.length
          ? `<div class="res-words" style="margin-bottom:0.8rem;">
              ${pvpBoard
                .map(
                  (p, i) => `<div class="rw-row ${p.id === myId ? 'ok' : ''}">
                    <div><strong>#${i + 1} ${esc(p.name)}${p.id === myId ? ' (BẠN)' : ''}</strong></div>
                    <div style="color:#FACC15;font-weight:800;">💀 ${p.kills || 0} · 🎯 ${p.hs || 0} HS</div>
                  </div>`
                )
                .join('')}
            </div>`
          : '';
      const rows = matchLog
        .slice(-20)
        .reverse()
        .map(
          (r) => `<div class="rw-row ${r.ok ? 'ok' : 'bad'}">
            <div><span class="ff-cefr-badge lv-${esc(r.word.lv || 'A2')}">${esc(r.word.lv || 'A2')}</span> <strong>${esc(r.word.w)}</strong> <span style="color:#94A3B8;">— ${esc(r.word.m)}</span> ${r.hs ? '🔥HS' : ''}</div>
            <button type="button" class="ff-mini-btn" data-say="${esc(r.word.w)}" style="padding:2px 7px;">🔊</button>
          </div>`
        )
        .join('');

      const card = document.getElementById('result-card');
      card.innerHTML = `
        <div class="booyah-title ${won ? '' : 'lose'}">${won ? 'BOOYAH!' : isPvp ? 'HẾT TRẬN PVP' : 'BỊ HẠ GỤC'}</div>
        <p style="color:#CBD5E1;font-size:0.88rem;margin-top:4px;">
          ${won ? `Chúc mừng TOP 1! Bạn đã làm chủ chiến trường với ${acc}% độ chính xác từ vựng!` : isPvp ? `Hoàn thành trận PvP Online (${acc}% độ chính xác từ vựng)!` : `Bị hạ bởi ${esc(killer || 'đối thủ')} · Đừng lo, các từ sai đã được lưu vào Kho Trả Thù!`}
        </p>
        <div class="res-grid">
          <div class="res-stat"><strong>${player.kills}</strong><span>HẠ GỤC</span></div>
          <div class="res-stat"><strong style="color:#EF4444;">${player.headshots}</strong><span>HEADSHOT</span></div>
          <div class="res-stat"><strong style="color:#22C55E;">${rightQ}/${totalQ}</strong><span>TỪ ĐÚNG (${acc}%)</span></div>
        </div>
        ${pvpTableHtml}
        ${rows ? `<div class="res-words">${rows}</div>` : ''}
        <div style="display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap;">
          <button type="button" class="ff-start-btn" id="res-again" style="width:auto;min-width:210px;padding:0.65rem 1.4rem;">
            <span class="start-main" style="font-size:1.45rem;">▶ CHƠI TRẬN MỚI</span>
          </button>
          <button type="button" class="hud-icon-btn" id="res-lobby" style="padding:0.7rem 1.2rem;">🏠 VỀ SẢNH CHỜ</button>
        </div>
      `;
      resultOverlay.classList.remove('hidden');
      card.querySelectorAll('[data-say]').forEach((b) => b.addEventListener('click', () => Audio.speak(b.dataset.say)));
      card.querySelector('#res-again').addEventListener('click', () => {
        cleanup();
        hooks.restart();
      });
      card.querySelector('#res-lobby').addEventListener('click', () => {
        cleanup();
        hooks.goLobby();
      });
    }

    /* ==================== TACTICAL VOCAB COMBAT OVERLAY ==================== */
    function closeCombat() {
      if (combatTimerInt) { clearInterval(combatTimerInt); combatTimerInt = null; }
      if (combatNextTo) { clearTimeout(combatNextTo); combatNextTo = null; }
      activeCombat = null;
      paused = false;
      combatOverlay.classList.add('hidden');
      if (ffShootMode && running && canvas.requestPointerLock) {
        try {
          const p = canvas.requestPointerLock({ unadjustedMovement: true });
          if (p && p.catch) p.catch(() => {});
        } catch (_) {}
      }
    }

    function openCombat(kind, targetRef) {
      if (paused || !running) return;
      paused = true;
      clearKeys();
      if (document.pointerLockElement === canvas && document.exitPointerLock) {
        try { document.exitPointerLock(); } catch (_) {}
      }
      if (combatTimerInt) clearInterval(combatTimerInt);
      if (combatNextTo) clearTimeout(combatNextTo);

      const isAirdrop = kind === 'airdrop';
      const isMedkit = kind === 'medkit';
      const isGloo = kind === 'gloo';
      const isSniper = mode === 'awm' && kind === 'enemy';

      let word, options, correctId, badgeText, enemyLabel, clueHtml = '';
      if (isAirdrop) {
        const sq = Store.pickSynonymQuestion(usedWordIds);
        word = sq.target;
        usedWordIds.add(word.id);
        correctId = sq.match.id;
        options = Store.shuffle([
          { id: sq.match.id, label: `${sq.match.w} (${sq.match.m})` },
          ...sq.distractors.map((d) => ({ id: d.id, label: `${d.w} (${d.m})` }))
        ]);
        badgeText = '🪂 MỞ HÒM THÍNH · CHỌN TỪ CÙNG NGHĨA!';
        enemyLabel = `Cụm ≈ ${word.g}`;
        clueHtml = `Tìm từ cùng nghĩa / cùng nhóm với <strong>${esc(word.w)}</strong> (${esc(word.m)}) để nhận <strong>AWM Vàng + Full Giáp!</strong>`;
      } else {
        word = Store.pickWord(usedWordIds);
        usedWordIds.add(word.id);
        correctId = word.id;
        const dists = Store.pickDistractors(word, 3);
        options = Store.shuffle([
          { id: word.id, label: word.m },
          ...dists.map((d) => ({ id: d.id, label: d.m }))
        ]);
        if (isMedkit) {
          badgeText = '✚ KÍCH HOẠT MEDKIT (+45 HP)';
          enemyLabel = 'Trả lời đúng để hồi máu';
        } else if (isGloo) {
          badgeText = '🧊 DỰNG BOM KEO CHẮN ĐẠN';
          enemyLabel = 'Trả lời đúng để đặt keo';
        } else if (isSniper) {
          badgeText = '🔭 ỐNG NGẮM AWM · NGHE THUẦN 100%';
          enemyLabel = `Mục tiêu: ${targetRef.name}`;
          clueHtml = `Nghe câu &amp; chọn nghĩa từ còn thiếu: ${blankEx(word.e)}`;
        } else {
          badgeText = '🎯 KHÓA TÂM BẮN ĐỊCH';
          enemyLabel = `Mục tiêu: ${targetRef.name}`;
        }
      }

      const tStart = performance.now();
      const limitMs = isAirdrop ? 12000 : isSniper ? 11000 : 9500;
      let resolved = false;

      document.getElementById('cb-badge').textContent = badgeText;
      document.getElementById('cb-enemy').textContent = enemyLabel;
      document.getElementById('cb-hs-tag').textContent = kind === 'enemy' ? '⚡ <2.8s = HEADSHOT ĐỎ MÁU!' : '🎁 TRẢ LỜI ĐÚNG ĐỂ NHẬN';

      const wordEl = document.getElementById('cb-word');
      wordEl.textContent = isSniper ? '🎧 NGHE PHÁT ÂM...' : word.w;

      const metaEl = document.getElementById('cb-meta');
      const lvCode = esc(word.lv || 'A2');
      metaEl.innerHTML =
        `<span class="cb-pill ff-cefr-badge lv-${lvCode}">${lvCode}</span>` +
        (!isSniper && word.v ? `<span class="cb-pill">Biến thể: ${esc(word.v)}</span>` : '') +
        `<span class="cb-pill hi">${word.f >= 30 ? '★ Siêu cốt lõi' : word.f >= 10 ? '● Trọng tâm' : '○ Lặp ít'} · ${word.f} lần</span>` +
        (word.g ? `<span class="cb-pill syn">≈ ${esc(word.g)}</span>` : '');

      const clueEl = document.getElementById('cb-clue');
      if (clueHtml) {
        clueEl.innerHTML = clueHtml;
        clueEl.classList.remove('hidden');
      } else {
        clueEl.classList.add('hidden');
      }

      const resEl = document.getElementById('cb-result');
      resEl.classList.add('hidden');
      resEl.innerHTML = '';

      const optsEl = document.getElementById('cb-options');
      optsEl.innerHTML = options
        .map(
          (o, i) => `<button type="button" class="cb-opt" data-idx="${i}" data-oid="${o.id}">
            <span class="cb-opt-key">${i + 1}</span>${esc(o.label)}
          </button>`
        )
        .join('');

      combatOverlay.classList.remove('hidden');

      const speakNow = (rate) => Audio.speak(isSniper ? `${word.w}. ${word.e}` : word.w, rate);
      document.getElementById('cb-speak').onclick = () => speakNow();
      document.getElementById('cb-slow').onclick = () => speakNow(0.75);
      speakNow();

      function resolve(chosenId, btnEl) {
        if (resolved) return;
        resolved = true;
        if (combatTimerInt) { clearInterval(combatTimerInt); combatTimerInt = null; }
        const elapsed = performance.now() - tStart;
        const ok = chosenId === correctId;
        const isHs = ok && kind === 'enemy' && elapsed <= 2800;

        optsEl.querySelectorAll('.cb-opt').forEach((b) => {
          b.disabled = true;
          if (Number(b.dataset.oid) === correctId) b.classList.add('correct');
        });
        if (!ok && btnEl) btnEl.classList.add('wrong');
        if (isSniper) wordEl.textContent = word.w;

        matchLog.push({ word, ok, hs: isHs });

        if (ok) {
          if (kind === 'enemy') {
            Store.recordHit(word.id, isHs);
            player.combo += 1;
            if (mode !== 'awm') {
              player.weaponLv = Math.max(player.weaponLv, player.combo >= 9 ? 4 : player.combo >= 6 ? 3 : player.combo >= 3 ? 2 : 1);
            }
            Audio.gunShot(player.weaponLv);
            if (isHs) Audio.headshot();
          } else {
            Store.recordUtility(word.id);
            if (isMedkit) Audio.heal();
            else if (isGloo) Audio.gloo();
            else Audio.headshot();
          }
        } else {
          Store.recordMiss(word.id);
          player.combo = 0;
          Audio.hitEnemy();
        }
        hooks.onMatchStatsChanged();

        resEl.className = 'cb-result ' + (isHs ? 'hs' : ok ? 'ok' : 'bad');
        resEl.innerHTML = `
          <div>
            <strong>${isHs ? `💥 HEADSHOT ĐỎ MÁU! (${(elapsed / 1000).toFixed(1)}s)` : ok ? '✓ TRÚNG ĐÍCH!' : `✕ HỤT ĐẠN! Đáp án: ${esc(word.w)} = ${esc(word.m)}`}</strong>
            <div style="margin-top:2px;font-size:0.82rem;">${fmtEx(word.e)}</div>
          </div>
          <button type="button" class="ff-mini-btn accent" id="cb-cont">TIẾP →</button>
        `;
        resEl.classList.remove('hidden');

        const finishStep = () => {
          closeCombat();
          applyCombatOutcome(kind, targetRef, ok, isHs);
        };
        document.getElementById('cb-cont').onclick = finishStep;
        if (ok) {
          combatNextTo = setTimeout(finishStep, 1050);
        }
      }

      optsEl.querySelectorAll('.cb-opt').forEach((b) => {
        b.addEventListener('click', () => resolve(Number(b.dataset.oid), b));
      });

      activeCombat = { resolve, speakNow, isResolved: () => resolved };

      const fill = document.getElementById('cb-timer-fill');
      combatTimerInt = setInterval(() => {
        const pct = Math.max(0, 100 - ((performance.now() - tStart) * 100) / limitMs);
        fill.style.width = pct + '%';
        if (pct <= 0) resolve(-1, null);
      }, 60);
    }

    function applyCombatOutcome(kind, targetRef, ok, isHs) {
      const wp = getWeapon();
      if (kind === 'enemy' && targetRef && targetRef.alive) {
        player.angle = Math.atan2(targetRef.y - player.y, targetRef.x - player.x);
        if (isPvp && targetRef.isRemote) {
          if (ok) {
            const pvpDmg = isHs ? wp.hs : wp.dmg;
            shakeMag = isHs ? 10 : 5;
            if (net) net.sendHit(targetRef.id, pvpDmg, isHs, wp.name);
            if (isHs) showBanner('💥 HEADSHOT ĐỎ MÁU!');
          } else {
            addTracer(player.x, player.y, targetRef.x + 28, targetRef.y - 24, '#94A3B8');
            addFloatText(player.x, player.y - 24, 'BẮN HỤT!', '#EF4444', false);
          }
          syncHud();
          return;
        }
        if (ok) {
          addTracer(player.x, player.y, targetRef.x, targetRef.y, isHs ? '#FACC15' : '#38BDF8');
          spawnBurst(targetRef.x, targetRef.y, isHs ? '#EF4444' : '#F59E0B', isHs ? 24 : 14);
          shakeMag = isHs ? 11 : 6;
          targetRef.alive = false;
          player.kills += 1;
          if (isHs) player.headshots += 1;

          addFloatText(targetRef.x, targetRef.y - 22, isHs ? `HEADSHOT! -${wp.hs}` : `-${wp.dmg}`, isHs ? '#EF4444' : '#FACC15', isHs);
          pushKillFeed(`[Bạn] 🔫 ${wp.name} ${isHs ? '💀 HS' : '▸'} ${targetRef.name}`, isHs);

          const multiNames = { 2: 'DOUBLE KILL!', 3: 'TRIPLE KILL!', 4: 'QUADRA KILL!', 5: 'UNSTOPPABLE!' };
          if (multiNames[player.combo]) showBanner(`🔥 ${multiNames[player.combo]}`);
          else if (isHs) showBanner('💥 HEADSHOT ĐỎ MÁU!');

          // Drop bonus medkit occasionally
          if (Math.random() < 0.35 && player.medkits < 5) player.medkits += 1;

          // Spawn next enemy in Arena modes
          if (isArena && nextArenaIdx < enemies.length) {
            const nxt = enemies[nextArenaIdx++];
            nxt.alive = true;
            nxt.spawned = true;
            nxt.x = 520 + (Math.random() - 0.5) * 200;
            nxt.y = 520 + (Math.random() - 0.5) * 60;
            autoEngageCooldown = 0.55;
          }
        } else {
          // Enemy shoots back!
          addTracer(targetRef.x, targetRef.y, player.x, player.y, '#EF4444');
          spawnBurst(player.x, player.y, '#EF4444', 12);
          damagePlayer(32, targetRef.name);
          autoEngageCooldown = 0.9;
        }
      } else if (kind === 'airdrop' && targetRef) {
        if (ok) {
          targetRef.opened = true;
          if (isPvp && net && targetRef.idx !== undefined) net.sendAirdropOpen(targetRef.idx);
          player.weaponLv = 4;
          player.armor = player.maxArmor;
          player.hp = Math.min(player.maxHp, player.hp + 40);
          player.medkits += 1;
          player.gloos += 2;
          spawnBurst(targetRef.x, targetRef.y, '#FACC15', 26);
          addFloatText(player.x, player.y - 26, 'AWM VÀNG + FULL GIÁP!', '#FACC15', true);
          showBanner('🪂 ĐÃ MỞ THÍNH! NHẬN AWM VÀNG + FULL GIÁP!', 2000);
        } else {
          addFloatText(player.x, player.y - 24, 'MỞ THÍNH HỤT!', '#EF4444', false);
        }
      } else if (kind === 'medkit') {
        if (ok) {
          player.medkits = Math.max(0, player.medkits - 1);
          player.hp = Math.min(player.maxHp, player.hp + 55);
          spawnBurst(player.x, player.y, '#22C55E', 18);
          addFloatText(player.x, player.y - 26, '+55 HP ✚', '#4ADE80', true);
        }
      } else if (kind === 'gloo') {
        if (ok) {
          player.gloos = Math.max(0, player.gloos - 1);
          player.armor = Math.min(player.maxArmor, player.armor + 35);
          const gx = player.x + Math.cos(player.angle) * 52;
          const gy = player.y + Math.sin(player.angle) * 52;
          const ga = player.angle + Math.PI / 2;
          glooWalls.push({ x: gx, y: gy, angle: ga, hp: 100 });
          if (isPvp && net) net.sendGloo(gx, gy, ga);
          spawnBurst(gx, gy, '#38BDF8', 18);
          addFloatText(gx, gy - 20, '🧊 BOM KEO +35 GIÁP', '#38BDF8', true);
        }
      }
      syncHud();
      checkVictory();
    }

    function findNearestEnemy(maxRange = 9999) {
      let best = null;
      let bestD = maxRange;
      if (isPvp) {
        for (const rp of remotePlayers.values()) {
          if (!rp.alive) continue;
          const d = dist(player, rp);
          if (d < bestD) { bestD = d; best = rp; }
        }
        return best;
      }
      for (const e of enemies) {
        if (!e.alive) continue;
        const d = dist(player, e);
        if (d < bestD) { bestD = d; best = e; }
      }
      return best;
    }

    function triggerEngage() {
      if (paused || !running || (isPvp && performance.now() < pvpRespawnAt)) return;
      // Check nearby unopened airdrop first
      const drop = airdrops.find((a) => !a.opened && dist(player, a) < 72);
      if (drop) {
        openCombat('airdrop', drop);
        return;
      }
      const target = findNearestEnemy(isArena ? 9999 : isPvp ? 560 : 460);
      if (target) {
        openCombat('enemy', target);
      } else {
        const far = findNearestEnemy(9999);
        if (far) showBanner('📡 CHẠY LẠI GẦN CHẤM ĐỎ TRÊN RADAR ĐỂ KHÓA TÂM!', 1500);
        else if (isPvp) showBanner(`🌐 PHÒNG ${roomInfo ? roomInfo.roomCode : ''} — BẤM 📋 MỜI BẠN GỬI LINK VÀO BẮN!`, 1800);
      }
    }

    /* ==================== INPUT HANDLERS ==================== */
    function onKeyDown(e) {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.key === 'F1') {
        e.preventDefault();
        blurFocus();
        setFFShootMode(!ffShootMode);
        showBanner(ffShootMode ? '🔒 SHOOTING MODE: BẬT (F1 / ESC ĐỂ TẮT)' : '🔓 SHOOTING MODE: TẮT', 1200);
        return;
      }
      if (e.key === 'Escape' && ffShootMode && !paused) {
        setFFShootMode(false);
        showBanner('🔓 SHOOTING MODE: TẮT', 1000);
        return;
      }
      const k = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) e.preventDefault();
      keys[k] = true;

      if (activeCombat) {
        if (e.code === 'Space') {
          e.preventDefault();
          activeCombat.speakNow();
        } else if (!activeCombat.isResolved() && /^[1-4]$/.test(e.key)) {
          const btn = document.querySelector(`.cb-opt[data-idx="${Number(e.key) - 1}"]`);
          if (btn) btn.click();
        } else if (activeCombat.isResolved() && e.key === 'Enter') {
          const cb = document.getElementById('cb-cont');
          if (cb) cb.click();
        }
        return;
      }

      if (k === 'f' || e.code === 'Space') {
        e.preventDefault();
        triggerEngage();
      } else if (k === 'h') {
        tryUseMedkit();
      } else if (k === 'g') {
        tryUseGloo();
      }
    }
    function onKeyUp(e) {
      keys[e.key.toLowerCase()] = false;
    }
    function onBlur() {
      clearKeys();
    }
    function onPointerLockChange() {
      if (!running || paused) return;
      if (ffShootMode && document.pointerLockElement !== canvas) {
        // User pressed Esc to release native pointer lock -> exit shooting mode cleanly
        ffShootMode = false;
        syncShootBtnUI();
      }
    }
    function onMouseMove(e) {
      if (document.pointerLockElement === canvas) {
        if (Math.abs(e.movementX) < 160 && Math.abs(e.movementY) < 160) {
          aimReticle.x = Math.max(24, Math.min(canvas.width - 24, aimReticle.x + e.movementX));
          aimReticle.y = Math.max(24, Math.min(canvas.height - 24, aimReticle.y + e.movementY));
        }
        mouse.x = aimReticle.x;
        mouse.y = aimReticle.y;
      } else {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        aimReticle.x = e.clientX;
        aimReticle.y = e.clientY;
      }
    }
    function onCanvasClick(e) {
      if (paused || !running) return;
      const camX = cam.x - canvas.width / 2;
      const camY = cam.y - canvas.height / 2;
      const clickX = ffShootMode ? aimReticle.x : e.clientX;
      const clickY = ffShootMode ? aimReticle.y : e.clientY;
      const wx = clickX + camX;
      const wy = clickY + camY;
      // Check if clicked near a real player (PvP) or bot
      let hitEnemy = null;
      if (isPvp) {
        for (const rp of remotePlayers.values()) {
          if (rp.alive && Math.hypot(rp.x - wx, rp.y - wy) < 48 && dist(player, rp) < 620) {
            hitEnemy = rp;
            break;
          }
        }
      } else {
        for (const en of enemies) {
          if (en.alive && Math.hypot(en.x - wx, en.y - wy) < 42) {
            hitEnemy = en;
            break;
          }
        }
      }
      if (hitEnemy) {
        openCombat('enemy', hitEnemy);
        return;
      }
      // Check clicked near an airdrop
      const drop = airdrops.find((a) => !a.opened && Math.hypot(a.x - wx, a.y - wy) < 45 && dist(player, a) < 160);
      if (drop) {
        openCombat('airdrop', drop);
        return;
      }
      // Otherwise engage nearest enemy in sight
      triggerEngage();
    }

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    document.addEventListener('pointerlockchange', onPointerLockChange);
    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('click', onCanvasClick);

    document.getElementById('btn-engage').onclick = () => { blurFocus(); triggerEngage(); };
    document.getElementById('btn-medkit').onclick = tryUseMedkit;
    document.getElementById('btn-gloo').onclick = tryUseGloo;
    document.getElementById('btn-hud-exit').onclick = () => {
      cleanup();
      hooks.goLobby();
    };

    /* ==================== PVP NETWORK CALLBACKS ==================== */
    function onNetPlayers(list) {
      pvpPlayersList = list || [];
      const myId = roomInfo ? roomInfo.myId : '';
      const activeIds = new Set();
      for (const st of pvpPlayersList) {
        if (st.id === myId) {
          player.kills = st.kills || 0;
          player.headshots = st.hs || 0;
          if (pvpRespawnAt === 0 && typeof st.hp === 'number') player.hp = st.hp;
          if (pvpRespawnAt === 0 && typeof st.armor === 'number') player.armor = st.armor;
          continue;
        }
        activeIds.add(st.id);
        let rp = remotePlayers.get(st.id);
        if (!rp) {
          rp = {
            id: st.id,
            name: st.name || 'Player',
            color: st.color || '#38BDF8',
            x: st.x || 900,
            y: st.y || 1070,
            tx: st.x || 900,
            ty: st.y || 1070,
            angle: st.angle || 0,
            tangle: st.angle || 0,
            hp: st.hp || 200,
            maxHp: st.maxHp || 200,
            armor: st.armor || 0,
            weaponLv: st.weaponLv || 1,
            alive: st.alive !== false,
            kills: st.kills || 0,
            hs: st.hs || 0,
            isRemote: true
          };
          remotePlayers.set(st.id, rp);
        }
        rp.tx = st.x;
        rp.ty = st.y;
        rp.tangle = st.angle || 0;
        rp.hp = st.hp;
        rp.maxHp = st.maxHp || 200;
        rp.armor = st.armor || 0;
        rp.weaponLv = st.weaponLv || 1;
        rp.alive = st.alive !== false;
        rp.kills = st.kills || 0;
        rp.hs = st.hs || 0;
      }
      for (const id of remotePlayers.keys()) {
        if (!activeIds.has(id)) remotePlayers.delete(id);
      }
      syncHud();
    }

    function onNetWorld(ws) {
      if (!ws) return;
      if (!roomInfo || !roomInfo.isHost) {
        if (typeof ws.boR === 'number') bo.r = ws.boR;
        if (typeof ws.timeLeft === 'number') pvpTimeLeft = ws.timeLeft;
      }
      if (Array.isArray(ws.airdrops)) {
        ws.airdrops.forEach((a, i) => {
          if (airdrops[i]) airdrops[i].opened = Boolean(a.opened);
        });
      }
    }

    function onNetHitFx(evt) {
      if (!evt) return;
      addTracer(evt.ax, evt.ay, evt.vx, evt.vy, evt.isHs ? '#FACC15' : '#38BDF8');
      spawnBurst(evt.vx, evt.vy, evt.isHs ? '#EF4444' : '#F59E0B', evt.isHs ? 20 : 12);
      addFloatText(evt.vx, evt.vy - 24, evt.isHs ? `HS! -${evt.dmg}` : `-${evt.dmg}`, evt.isHs ? '#EF4444' : '#FACC15', evt.isHs);
      const myId = roomInfo ? roomInfo.myId : '';
      if (evt.victimId === myId) {
        player.hp = evt.hp;
        player.armor = evt.armor;
        redFlash = 0.5;
        shakeMag = 10;
        Audio.hitEnemy();
      } else {
        const rp = remotePlayers.get(evt.victimId);
        if (rp) { rp.hp = evt.hp; rp.armor = evt.armor; }
      }
      syncHud();
    }

    function onNetKill(evt) {
      if (!evt) return;
      pushKillFeed(`[${evt.killerName}] 🔫 ${evt.weaponName} ${evt.isHs ? '💀 HS' : '▸'} [${evt.victimName}]`, evt.isHs);
      const myId = roomInfo ? roomInfo.myId : '';
      if (evt.victimId === myId) {
        player.hp = 0;
        pvpRespawnAt = performance.now() + 3000;
        closeCombat();
        showBanner(`💀 BỊ HẠ BỞI ${evt.killerName} — HỒI SINH SAU 3s!`, 2900);
      } else {
        const rp = remotePlayers.get(evt.victimId);
        if (rp) rp.alive = false;
        if (evt.killerId === myId) {
          showBanner(evt.isHs ? `💥 HEADSHOT ${evt.victimName}!` : `🔥 HẠ GỤC ${evt.victimName}!`, 1700);
          if (player.medkits < 5) player.medkits += 1;
        }
      }
      syncHud();
    }

    function onNetGloo(g) {
      glooWalls.push({ x: g.x, y: g.y, angle: g.angle, hp: 100 });
      if (glooWalls.length > 24) glooWalls.shift();
      spawnBurst(g.x, g.y, '#38BDF8', 12);
    }

    function onNetAirdropOpened(ev) {
      if (airdrops[ev.idx]) airdrops[ev.idx].opened = true;
      pushKillFeed(`🪂 ${ev.byName} đã mở Hòm Thính nhận AWM Vàng!`, true);
    }

    function onNetSystem(txt) {
      pushKillFeed(txt, false);
    }

    /* ==================== GAME LOOP (60FPS) ==================== */
    function update(dt) {
      const now = performance.now();

      // Always interpolate remote PvP players & sync PvP timer even if combat modal is open
      if (isPvp) {
        if (roomInfo && roomInfo.isHost) {
          pvpTimeLeft -= dt;
          if (net) net.setHostWorld(bo.r, pvpTimeLeft);
          if (pvpTimeLeft <= 0) {
            endPvpNow();
            return;
          }
        }
        if (pvpRespawnAt > 0 && now >= pvpRespawnAt) {
          pvpRespawnAt = 0;
          player.hp = player.maxHp;
          player.armor = 60;
          for (let tries = 0; tries < 20; tries++) {
            const rx = 380 + Math.random() * 1040;
            const ry = 380 + Math.random() * 1040;
            if (!isInsideLandmark(rx, ry, 36) && Math.hypot(rx - bo.x, ry - bo.y) < bo.r - 80) {
              player.x = rx; player.y = ry; break;
            }
          }
          if (net) net.sendLocalState({ x: player.x, y: player.y, angle: player.angle, weaponLv: player.weaponLv, hp: player.hp, armor: player.armor, respawn: true });
          showBanner('🪂 ĐÃ HỒI SINH! QUAY LẠI CHIẾN ĐẤU!', 1400);
        }
        const rpBlend = 1 - Math.exp(-16 * dt);
        for (const rp of remotePlayers.values()) {
          rp.x += (rp.tx - rp.x) * rpBlend;
          rp.y += (rp.ty - rp.y) * rpBlend;
          let da = rp.tangle - rp.angle;
          while (da > Math.PI) da -= Math.PI * 2;
          while (da < -Math.PI) da += Math.PI * 2;
          rp.angle += da * rpBlend;
        }
        if (net && now - pvpLastSendTs >= 40) {
          pvpLastSendTs = now;
          net.sendLocalState({
            x: player.x,
            y: player.y,
            angle: player.angle,
            weaponLv: player.weaponLv,
            hp: player.hp,
            armor: player.armor
          });
        }
      }

      if (paused || (isPvp && now < pvpRespawnAt)) return;

      // Smooth velocity-damped movement in BR mode (Keyboard + Mobile Analog Joystick)
      if (!isArena) {
        let mx = 0, my = 0;
        if (keys['w'] || keys['arrowup']) my -= 1;
        if (keys['s'] || keys['arrowdown']) my += 1;
        if (keys['a'] || keys['arrowleft']) mx -= 1;
        if (keys['d'] || keys['arrowright']) mx += 1;
        if (Math.hypot(ffJoy.x, ffJoy.y) > 0.1) {
          mx += ffJoy.x;
          my += ffJoy.y;
        }
        const inLen = Math.hypot(mx, my);
        const maxSp = 245;
        let tvx = 0, tvy = 0;
        if (inLen > 0.01) {
          const scl = Math.min(1, inLen);
          tvx = (mx / inLen) * maxSp * scl;
          tvy = (my / inLen) * maxSp * scl;
        }
        const blend = 1 - Math.exp(-13 * dt);
        player.vx += (tvx - player.vx) * blend;
        player.vy += (tvy - player.vy) * blend;
        player.x = Math.max(150, Math.min(WORLD_SIZE - 150, player.x + player.vx * dt));
        player.y = Math.max(150, Math.min(WORLD_SIZE - 150, player.y + player.vy * dt));
        resolveLandmarkSlide(player, player.r);

        const curSp = Math.hypot(player.vx, player.vy);
        if (curSp > 25) {
          player.stepPhase += dt * (curSp * 0.055);
          if (Math.random() < 0.22) {
            particles.push({
              x: player.x + (Math.random() - 0.5) * 10,
              y: player.y + (Math.random() - 0.5) * 10,
              vx: -player.vx * 0.15, vy: -player.vy * 0.15,
              r: 2.6, color: 'rgba(226,200,150,0.65)', life: 0.28
            });
          }
        }
        let targetAng = player.angle;
        if (!ffTouchMode) {
          targetAng = Math.atan2(mouse.y - (player.y - cam.y + canvas.height / 2), mouse.x - (player.x - cam.x + canvas.width / 2));
        } else {
          const near = findNearestEnemy(420);
          if (near) targetAng = Math.atan2(near.y - player.y, near.x - player.x);
          else if (curSp > 25) targetAng = Math.atan2(player.vy, player.vx);
        }
        let diff = targetAng - player.angle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        player.angle += diff * Math.min(1, dt * 18);

        // Smooth camera follow lerp
        cam.x += (player.x - cam.x) * Math.min(1, dt * 9.5);
        cam.y += (player.y - cam.y) * Math.min(1, dt * 9.5);

        // Auto pickup medkits
        for (const m of medPickups) {
          if (!m.taken && dist(player, m) < 34) {
            m.taken = true;
            player.medkits += 1;
            Audio.heal();
            addFloatText(m.x, m.y - 16, '+1 MEDKIT ✚', '#4ADE80');
            syncHud();
          }
        }

        // Auto-open airdrop when walking right onto it
        for (const a of airdrops) {
          if (!a.opened && dist(player, a) < 36) {
            openCombat('airdrop', a);
            return;
          }
        }

        // Safe zone shrinking
        if (bo.r > bo.targetR) bo.r = Math.max(bo.targetR, bo.r - bo.shrinkSpeed * dt);
        if (dist(player, bo) > bo.r) {
          bo.tickAcc += dt;
          if (bo.tickAcc >= 1.2) {
            bo.tickAcc = 0;
            damagePlayer(6, 'Vòng Bo');
          }
        } else {
          bo.tickAcc = 0;
        }
      } else {
        // Arena modes (Clash Squad / AWM): auto-aim at current live enemy & trigger combat smoothly!
        const live = findNearestEnemy(9999);
        if (live) {
          player.angle = Math.atan2(live.y - player.y, live.x - player.x);
          live.x += Math.sin(performance.now() * 0.0022) * 38 * dt;
          if (autoEngageCooldown > 0) {
            autoEngageCooldown -= dt;
          } else {
            openCombat('enemy', live);
            return;
          }
        }
      }

      // Update enemies in BR
      if (!isArena) {
        for (const e of enemies) {
          if (!e.alive) continue;
          // Gently steer inside safe zone
          const dBo = dist(e, bo);
          if (dBo > bo.r - 55) {
            const ang = Math.atan2(bo.y - e.y, bo.x - e.x);
            e.vx = Math.cos(ang) * 75;
            e.vy = Math.sin(ang) * 75;
          } else if (Math.random() < 0.015) {
            const ang = Math.random() * Math.PI * 2;
            e.vx = Math.cos(ang) * 58;
            e.vy = Math.sin(ang) * 58;
          }
          e.x = Math.max(170, Math.min(WORLD_SIZE - 170, e.x + e.vx * dt));
          e.y = Math.max(170, Math.min(WORLD_SIZE - 170, e.y + e.vy * dt));
          resolveLandmarkSlide(e, e.r);

          // Auto engage if enemy gets very close
          if (dist(player, e) < 110 && autoEngageCooldown <= 0) {
            autoEngageCooldown = 1.6;
            openCombat('enemy', e);
            return;
          }
        }
        if (autoEngageCooldown > 0) autoEngageCooldown -= dt;
      }

      // Update FX
      shakeMag = Math.max(0, shakeMag - 28 * dt);
      redFlash = Math.max(0, redFlash - 1.3 * dt);
      for (let i = tracers.length - 1; i >= 0; i--) {
        tracers[i].life -= dt;
        if (tracers[i].life <= 0) tracers.splice(i, 1);
      }
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        if (p.life <= 0) particles.splice(i, 1);
      }
      for (let i = floatTexts.length - 1; i >= 0; i--) {
        const f = floatTexts[i];
        f.y -= 36 * dt;
        f.life -= dt;
        if (f.life <= 0) floatTexts.splice(i, 1);
      }
      syncHud();
    }

    function drawWorld() {
      const W = canvas.width;
      const H = canvas.height;
      const sx = shakeMag ? (Math.random() - 0.5) * shakeMag : 0;
      const sy = shakeMag ? (Math.random() - 0.5) * shakeMag : 0;
      const camX = cam.x - W / 2 + sx;
      const camY = cam.y - H / 2 + sy;
      const nowSec = performance.now() * 0.001;

      // Tropical Ocean + Animated Surf Shimmer
      ctx.fillStyle = '#075985';
      ctx.fillRect(0, 0, W, H);

      ctx.save();
      ctx.translate(-camX, -camY);

      const wave = Math.sin(nowSec * 2.2) * 5;
      ctx.fillStyle = '#0284C7';
      ctx.beginPath();
      ctx.roundRect(72 - wave, 72 - wave, WORLD_SIZE - 144 + wave * 2, WORLD_SIZE - 144 + wave * 2, 118);
      ctx.fill();
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.55)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(102 - wave * 0.6, 102 - wave * 0.6, WORLD_SIZE - 204 + wave * 1.2, WORLD_SIZE - 204 + wave * 1.2, 98);
      ctx.stroke();

      ctx.fillStyle = '#DFC184';
      ctx.beginPath();
      ctx.roundRect(112, 112, WORLD_SIZE - 224, WORLD_SIZE - 224, 88);
      ctx.fill();

      const gGrad = ctx.createRadialGradient(900, 900, 120, 900, 900, 820);
      gGrad.addColorStop(0, '#4C7E46');
      gGrad.addColorStop(0.6, '#3D693A');
      gGrad.addColorStop(1, '#315730');
      ctx.fillStyle = gGrad;
      ctx.beginPath();
      ctx.roundRect(150, 150, WORLD_SIZE - 300, WORLD_SIZE - 300, 70);
      ctx.fill();

      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 2;
      [220, 420, 620].forEach((rr) => {
        ctx.beginPath(); ctx.arc(900, 920, rr, 0, Math.PI * 2); ctx.stroke();
      });

      // Tactical grass patches & roads
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      for (let gx = 200; gx <= WORLD_SIZE - 200; gx += 200) {
        ctx.beginPath(); ctx.moveTo(gx, 150); ctx.lineTo(gx, WORLD_SIZE - 150); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(150, gx); ctx.lineTo(WORLD_SIZE - 150, gx); ctx.stroke();
      }
      // Asphalt cross-roads
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 34;
      ctx.beginPath();
      ctx.moveTo(220, 920); ctx.lineTo(1580, 920);
      ctx.moveTo(900, 220); ctx.lineTo(900, 1580);
      ctx.stroke();
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 2;
      ctx.setLineDash([14, 14]);
      ctx.beginPath();
      ctx.moveTo(220, 920); ctx.lineTo(1580, 920);
      ctx.moveTo(900, 220); ctx.lineTo(900, 1580);
      ctx.stroke();
      ctx.setLineDash([]);

      // Detailed Architectural Landmarks (Clock Tower, Peak, Pochinok, Factory)
      for (const lm of LANDMARKS) {
        ctx.fillStyle = 'rgba(0,0,0,0.34)';
        ctx.beginPath(); ctx.roundRect(lm.x - lm.w / 2 + 10, lm.y - lm.h / 2 + 10, lm.w, lm.h, 8); ctx.fill();
        ctx.fillStyle = lm.roof;
        ctx.beginPath(); ctx.roundRect(lm.x - lm.w / 2, lm.y - lm.h / 2, lm.w, lm.h, 6); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.fillRect(lm.x - lm.w / 2 + 10, lm.y - lm.h / 2 + 8, lm.w - 20, lm.h * 0.42);
        if (lm.name === 'FACTORY') {
          ctx.strokeStyle = '#FACC15';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(lm.x + 48, lm.y, 24, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = '#FACC15';
          ctx.font = '900 18px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('H', lm.x + 48, lm.y + 6);
        } else if (lm.name === 'CLOCK TOWER') {
          ctx.fillStyle = '#FEF3C7';
          ctx.beginPath(); ctx.arc(lm.x, lm.y - 26, 13, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(lm.x, lm.y - 26); ctx.lineTo(lm.x, lm.y - 34); ctx.moveTo(lm.x, lm.y - 26); ctx.lineTo(lm.x + 7, lm.y - 26); ctx.stroke();
        }
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 3;
        ctx.strokeRect(lm.x - lm.w / 2, lm.y - lm.h / 2, lm.w, lm.h);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '800 12px "Be Vietnam Pro", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(lm.name, lm.x, lm.y + lm.h / 2 - 12);
      }

      // Trees & Rocks
      for (const t of trees) {
        if (t.kind === 'tree') {
          ctx.fillStyle = 'rgba(0,0,0,0.22)';
          ctx.beginPath(); ctx.arc(t.x + 4, t.y + 5, t.r, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#244A26';
          ctx.beginPath(); ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#336935';
          ctx.beginPath(); ctx.arc(t.x - 4, t.y - 4, t.r * 0.65, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.fillStyle = '#64748B';
          ctx.beginPath(); ctx.arc(t.x, t.y, t.r * 0.72, 0, Math.PI * 2); ctx.fill();
        }
      }

      // Gloo Walls (Bom Keo)
      for (const g of glooWalls) {
        ctx.save();
        ctx.translate(g.x, g.y);
        ctx.rotate(g.angle);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.85)';
        ctx.strokeStyle = '#E0F2FE';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(-34, -9, 68, 18, 6);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Medkits
      for (const m of medPickups) {
        if (m.taken) continue;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#16A34A';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(m.x - 12, m.y - 12, 24, 24, 5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#16A34A';
        ctx.fillRect(m.x - 7, m.y - 2.5, 14, 5);
        ctx.fillRect(m.x - 2.5, m.y - 7, 5, 14);
      }

      // Gold Airdrops (Thính) with Rising Red Smoke Flare
      const pulse = Math.sin(performance.now() * 0.006) * 5;
      for (const a of airdrops) {
        if (a.opened) continue;
        for (let s = 0; s < 3; s++) {
          const ph = ((nowSec * 0.7 + s * 0.33) % 1);
          ctx.fillStyle = `rgba(239, 68, 68, ${(1 - ph) * 0.42})`;
          ctx.beginPath();
          ctx.arc(a.x + Math.sin(nowSec * 2 + s) * 8, a.y - 12 - ph * 46, 8 + ph * 14, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.8)';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(a.x, a.y, 26 + pulse, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#F59E0B';
        ctx.strokeStyle = '#FEF08A';
        ctx.lineWidth = 2.5;
        ctx.fillRect(a.x - 16, a.y - 16, 32, 32);
        ctx.strokeRect(a.x - 16, a.y - 16, 32, 32);
        ctx.fillStyle = '#0F172A';
        ctx.font = '800 10px "Be Vietnam Pro", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('THÍNH', a.x, a.y + 4);
      }

      // Enemies (Remote PvP Real Players + Solo Bots)
      const nearest = findNearestEnemy(isArena ? 9999 : isPvp ? 560 : 460);
      const drawList = isPvp ? Array.from(remotePlayers.values()) : enemies;
      for (const e of drawList) {
        if (!e.alive) continue;
        // Highlight lock-on ring on nearest target!
        if (nearest && nearest.id === e.id) {
          ctx.strokeStyle = '#EF4444';
          ctx.lineWidth = 2.5;
          ctx.setLineDash([6, 4]);
          ctx.beginPath(); ctx.arc(e.x, e.y, 26 + Math.sin(performance.now() * 0.01) * 3, 0, Math.PI * 2); ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.fillStyle = 'rgba(0,0,0,0.32)';
        ctx.beginPath(); ctx.arc(e.x + 3, e.y + 4, 17, 0, Math.PI * 2); ctx.fill();
        if (e.isRemote) {
          ctx.save();
          ctx.translate(e.x, e.y);
          ctx.rotate(e.angle || 0);
          ctx.fillStyle = '#E2E8F0';
          ctx.fillRect(6, -3.5, 22, 7);
          ctx.fillStyle = e.color || '#38BDF8';
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(0, 0, 17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#0F172A';
          ctx.fillRect(5, -7, 7, 14);
          ctx.restore();
          // HP bar above real PvP opponent
          const pct = Math.max(0, Math.min(1, (e.hp || 0) / (e.maxHp || 200)));
          ctx.fillStyle = 'rgba(15,23,42,0.9)';
          ctx.fillRect(e.x - 28, e.y - 28, 56, 6);
          ctx.fillStyle = pct > 0.5 ? '#22C55E' : pct > 0.25 ? '#F59E0B' : '#EF4444';
          ctx.fillRect(e.x - 27, e.y - 27, Math.round(54 * pct), 4);
        } else {
          ctx.fillStyle = '#DC2626';
          ctx.strokeStyle = '#FEF2F2';
          ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
        // Nameplate
        ctx.fillStyle = 'rgba(15,23,42,0.85)';
        ctx.fillRect(e.x - 42, e.y - 45, 84, 15);
        ctx.fillStyle = e.isRemote ? '#7DD3FC' : '#FCA5A5';
        ctx.font = '800 10px "Be Vietnam Pro", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(e.isRemote ? `👤 ${e.name}` : e.name, e.x, e.y - 34);
      }

      // Player Character
      ctx.save();
      ctx.translate(player.x, player.y);
      ctx.rotate(player.angle);
      // Gun barrel
      ctx.fillStyle = getWeapon().color;
      ctx.fillRect(6, -3.5, 24, 7);
      // Body
      ctx.fillStyle = '#F59E0B';
      ctx.strokeStyle = '#FEF08A';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, player.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Visor
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(5, -7, 7, 14);
      ctx.restore();

      // Safe Zone Electric Blue Circle (Vòng Bo)
      if (!isArena) {
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(bo.x, bo.y, bo.r, 0, Math.PI * 2); ctx.stroke();
        // Outer storm tint ring
        ctx.strokeStyle = 'rgba(14, 165, 233, 0.22)';
        ctx.lineWidth = 600;
        ctx.beginPath(); ctx.arc(bo.x, bo.y, bo.r + 300, 0, Math.PI * 2); ctx.stroke();
      }

      // Bullet Tracers
      for (const tr of tracers) {
        ctx.strokeStyle = tr.color;
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(tr.x1, tr.y1); ctx.lineTo(tr.x2, tr.y2); ctx.stroke();
      }

      // Particles
      for (const p of particles) {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.life * 2);
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Floating damage / headshot numbers
      for (const f of floatTexts) {
        ctx.globalAlpha = Math.min(1, f.life * 1.4);
        ctx.font = f.big ? '800 22px "Barlow Condensed", "Be Vietnam Pro", sans-serif' : '800 14px "Be Vietnam Pro", sans-serif';
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 4;
        ctx.strokeText(f.text, f.x, f.y);
        ctx.fillStyle = f.color;
        ctx.fillText(f.text, f.x, f.y);
      }
      ctx.globalAlpha = 1;

      ctx.restore();

      // AWM Scope Overlay in Sniper Mode
      if (mode === 'awm') {
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.35)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(W / 2, H / 2, Math.min(W, H) * 0.34, 0, Math.PI * 2);
        ctx.moveTo(W / 2 - 260, H / 2); ctx.lineTo(W / 2 + 260, H / 2);
        ctx.moveTo(W / 2, H / 2 - 260); ctx.lineTo(W / 2, H / 2 + 260);
        ctx.stroke();
      }

      // Custom Neon Free Fire Crosshair when Shooting Mode (F1) is ON
      if (ffShootMode && !paused) {
        const rx = aimReticle.x;
        const ry = aimReticle.y;
        ctx.strokeStyle = '#FACC15';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(rx, ry, 14, 0, Math.PI * 2);
        ctx.moveTo(rx - 22, ry); ctx.lineTo(rx - 8, ry);
        ctx.moveTo(rx + 8, ry); ctx.lineTo(rx + 22, ry);
        ctx.moveTo(rx, ry - 22); ctx.lineTo(rx, ry - 8);
        ctx.moveTo(rx, ry + 8); ctx.lineTo(rx, ry + 22);
        ctx.stroke();
        ctx.fillStyle = '#EF4444';
        ctx.beginPath(); ctx.arc(rx, ry, 2.8, 0, Math.PI * 2); ctx.fill();
      }

      // Red damage vignette
      if (redFlash > 0) {
        ctx.fillStyle = `rgba(220, 38, 38, ${redFlash * 0.45})`;
        ctx.fillRect(0, 0, W, H);
      }

      // Minimap
      if (!isArena) drawMinimap();
    }

    function drawMinimap() {
      const S = 144;
      const scale = S / WORLD_SIZE;
      mctx.fillStyle = '#0C4A6E';
      mctx.fillRect(0, 0, S, S);
      mctx.fillStyle = '#365E34';
      mctx.fillRect(150 * scale, 150 * scale, (WORLD_SIZE - 300) * scale, (WORLD_SIZE - 300) * scale);

      // Safe zone ring
      mctx.strokeStyle = '#38BDF8';
      mctx.lineWidth = 1.8;
      mctx.beginPath(); mctx.arc(bo.x * scale, bo.y * scale, bo.r * scale, 0, Math.PI * 2); mctx.stroke();

      // Airdrops
      mctx.fillStyle = '#FACC15';
      for (const a of airdrops) {
        if (!a.opened) mctx.fillRect(a.x * scale - 2.5, a.y * scale - 2.5, 5, 5);
      }
      // Enemies / Real PvP Players on Minimap
      mctx.fillStyle = '#EF4444';
      const miniList = isPvp ? Array.from(remotePlayers.values()) : enemies;
      for (const e of miniList) {
        if (e.alive) {
          mctx.beginPath(); mctx.arc(e.x * scale, e.y * scale, 2.8, 0, Math.PI * 2); mctx.fill();
        }
      }
      // Player dot
      mctx.fillStyle = '#FFFFFF';
      mctx.beginPath(); mctx.arc(player.x * scale, player.y * scale, 3.6, 0, Math.PI * 2); mctx.fill();
    }

    function loop(ts) {
      if (!running) return;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      update(dt);
      drawWorld();
      rafId = requestAnimationFrame(loop);
    }

    function cleanup() {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      closeCombat();
      resultOverlay.classList.add('hidden');
      centerBanner.classList.add('hidden');
      killFeedEl.innerHTML = '';
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('click', onCanvasClick);
      elJoyZone.removeEventListener('pointerdown', onJoyDown);
      elJoyZone.removeEventListener('pointermove', onJoyMove);
      elJoyZone.removeEventListener('pointerup', onJoyUp);
      elJoyZone.removeEventListener('pointercancel', onJoyUp);
      setFFShootMode(false);
      resetFFJoy();
      Audio.stopSpeak();
    }

    syncHud();
    showBanner(
      isPvp
        ? `🌐 ĐẤU TRƯỜNG PVP PHÒNG ${roomInfo ? roomInfo.roomCode : ''}! BẤM 📋 MỜI BẠN VÀO BẮN!`
        : mode === 'br'
          ? '🪂 ĐÃ NHẢY DÙ XUỐNG BERMUDA! CHẠY BO & KHÓA TÂM BẮN TỪ VỰNG!'
          : mode === 'cs'
            ? '⚔️ TỬ CHIẾN 4v4 BẮT ĐẦU! BẮN LIÊN THANH!'
            : '🔭 BẮN TỈA AWM — NGHE THUẦN 100%!',
      2400
    );
    if (isArena) autoEngageCooldown = 0.45;
    if (isPvp && pvpPlayersList.length) onNetPlayers(pvpPlayersList);
    rafId = requestAnimationFrame(loop);

    return {
      cleanup,
      onNetPlayers,
      onNetWorld,
      onNetHitFx,
      onNetKill,
      onNetGloo,
      onNetAirdropOpened,
      onNetSystem,
      endPvpNow
    };
  }

  window.FFEngine = { createMatch };
})();
