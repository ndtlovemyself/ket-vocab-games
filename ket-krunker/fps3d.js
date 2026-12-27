(function () {
  const Store = window.KStore;
  const Audio = window.KAudio;

  const BOT_TAGS = ['Guest_42', 'Guest_89', 'KrukPro', 'SniperVN', 'SlideHop', 'BurgKing'];

  function makeWordSprite(wordText, hpPct = 1, playerName = '') {
    const c = document.createElement('canvas');
    c.width = 300;
    c.height = playerName ? 116 : 92;
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sp = new THREE.Sprite(mat);
    sp.scale.set(playerName ? 3.05 : 2.85, playerName ? 1.16 : 0.92, 1);
    sp.userData.canvas = c;
    sp.userData.tex = tex;
    sp.userData.playerName = playerName;
    updateWordSprite(sp, wordText, hpPct, playerName);
    return sp;
  }

  function updateWordSprite(sp, wordText, hpPct, playerName) {
    const c = sp.userData.canvas;
    const g = c.getContext('2d');
    const pName = playerName !== undefined ? playerName : (sp.userData.playerName || '');
    g.clearRect(0, 0, c.width, c.height);
    const hasName = Boolean(pName);
    // Crisp dark glass tag
    g.fillStyle = 'rgba(11, 17, 30, 0.92)';
    g.beginPath();
    if (typeof g.roundRect === 'function') g.roundRect(10, 6, 280, hasName ? 74 : 50, 10);
    else g.rect(10, 6, 280, hasName ? 74 : 50);
    g.fill();
    g.strokeStyle = hasName ? '#38BDF8' : '#FACC15';
    g.lineWidth = 3;
    g.stroke();

    g.textAlign = 'center';
    g.textBaseline = 'middle';
    if (hasName) {
      g.fillStyle = '#38BDF8';
      g.font = '800 22px "Be Vietnam Pro", Arial, sans-serif';
      g.fillText(`👤 ${pName.slice(0, 15)}`, 150, 26);
      g.fillStyle = '#FEF08A';
      g.font = '800 27px "Be Vietnam Pro", Arial, sans-serif';
      g.fillText(String(wordText || 'KET').slice(0, 16), 150, 58);
    } else {
      g.fillStyle = '#FEF08A';
      g.font = '800 30px "Be Vietnam Pro", Arial, sans-serif';
      g.fillText(String(wordText || 'KET').slice(0, 16), 150, 32);
    }
    // Crisp segmented HP bar
    const barY = hasName ? 88 : 64;
    g.fillStyle = 'rgba(15, 23, 42, 0.95)';
    g.fillRect(38, barY, 224, 15);
    g.fillStyle = hpPct > 0.5 ? '#22C55E' : hpPct > 0.25 ? '#F59E0B' : '#EF4444';
    g.fillRect(40, barY + 2, Math.max(0, Math.round(220 * hpPct)), 11);
    sp.userData.tex.needsUpdate = true;
  }

  function initEngine(engineHooks = {}) {
    const HD = window.KGfxHD;
    const canvas = document.getElementById('fps-canvas');
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.86;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    let gfxQuality = 'high'; // 'high' | 'med' | 'low'

    function applyGraphics(q) {
      gfxQuality = q;
      const dpr = window.devicePixelRatio || 1;
      if (q === 'high') {
        renderer.setPixelRatio(Math.min(dpr, 2));
        renderer.shadowMap.enabled = true;
        sun.castShadow = true;
      } else if (q === 'med') {
        renderer.setPixelRatio(Math.min(dpr, 1.35));
        renderer.shadowMap.enabled = true;
        sun.castShadow = true;
      } else {
        renderer.setPixelRatio(1);
        renderer.shadowMap.enabled = false;
        sun.castShadow = false;
      }
      renderer.setSize(window.innerWidth, window.innerHeight);
      document.querySelectorAll('#gfx-pills [data-gfx]').forEach((b) => {
        b.classList.toggle('yellow', b.dataset.gfx === q);
      });
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xD4BF9E, 0.0085);
    HD.createEnvironment(renderer, scene);
    scene.add(HD.createSkyDome());

    const camera = new THREE.PerspectiveCamera(76, window.innerWidth / window.innerHeight, 0.1, 200);
    scene.add(camera);

    // Mediterranean Sun + Deep Cool Sky Shadows + Subtle Rim
    const hemi = new THREE.HemisphereLight(0x9DC2F0, 0x6E5132, 0.48);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xFFE2B0, 1.45);
    sun.position.set(36, 48, 22);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.near = 10;
    sun.shadow.camera.far = 135;
    const sh = 44;
    sun.shadow.camera.left = -sh;
    sun.shadow.camera.right = sh;
    sun.shadow.camera.top = sh;
    sun.shadow.camera.bottom = -sh;
    sun.shadow.normalBias = 0.035;
    sun.shadow.bias = -0.0003;
    scene.add(sun);

    const rimLight = new THREE.DirectionalLight(0x7BAEEB, 0.18);
    rimLight.position.set(-28, 22, -24);
    scene.add(rimLight);

    const colliders = [];
    const worldMeshes = [];
    const { clouds, dustPts } = HD.buildSandstoneMap(scene, colliders, worldMeshes);

    /* ==================== UPGRADED GLOVED 4-CLASS FPS WEAPON VIEWMODEL ==================== */
    const gunGroup = new THREE.Group();
    camera.add(gunGroup);
    let muzzleFlash = null;
    let rotaryGroup = null;
    let muzzleTipLocal = new THREE.Vector3(0, 0.04, -0.95);
    const gunSmokes = [];
    const muzzleLight = new THREE.PointLight(0xFFA030, 0, 10);
    muzzleLight.position.set(0.28, -0.08, -1.25);
    camera.add(muzzleLight);

    function buildGunModel(weaponSpec) {
      const built = HD.buildWeaponViewmodel(gunGroup, weaponSpec);
      muzzleFlash = built.muzzleFlash;
      rotaryGroup = built.rotaryGroup || null;
      muzzleTipLocal = built.muzzleTipLocal;
      const svgEl = document.getElementById('k-gun-svg');
      if (svgEl) svgEl.innerHTML = HD.getWeaponSvg(weaponSpec);
    }

    function spawnGunSmoke() {
      if (gfxQuality === 'low') return;
      const origin = muzzleTipLocal.clone().applyMatrix4(gunGroup.matrixWorld);
      const sp = new THREE.Sprite(HD.makeMuzzleSmokeMat());
      sp.position.copy(origin);
      const sc = 0.24 + Math.random() * 0.14;
      sp.scale.set(sc, sc, 1);
      scene.add(sp);
      gunSmokes.push({
        sprite: sp,
        vel: new THREE.Vector3((Math.random() - 0.5) * 0.35, 0.65 + Math.random() * 0.45, (Math.random() - 0.5) * 0.35),
        life: 0.48,
        maxLife: 0.48
      });
    }

    const SPAWNS = [
      [-24, 0, -24], [24, 0, -24], [-24, 0, 24], [24, 0, 24],
      [-24, 0, 0], [24, 0, 0], [0, 0, -14], [0, 0, 14],
      [-14, 0, -22], [14, 0, 22], [-16, 0, 4], [16, 0, -4]
    ];

    function collidesXZ(x, z, r = 0.62) {
      if (Math.abs(x) > 30.2 || Math.abs(z) > 30.2) return true;
      for (const c of colliders) {
        if (c.minY > 1.85) continue;
        if (x + r > c.minX && x - r < c.maxX && z + r > c.minZ && z - r < c.maxZ) return true;
      }
      return false;
    }

    /* ==================== STATE: PHYSICS, SHOOTING MODE & COMBAT ==================== */
    let inMatch = false;
    let matchWords = [];
    let wordCursor = 0;
    let loadout = Store.getLoadoutWeapons ? Store.getLoadoutWeapons() : [Store.getClass()];
    let activeSlot = 0;
    let slotAmmo = loadout.map((w) => w.ammo);
    let curWeapon = loadout[0];
    let matchCls = curWeapon;
    let gateMode = '30';
    let lastWheelSwap = 0;
    let matchCallbacks = null;
    let matchTimeLeft = 120;
    let hp = 100;
    let maxHp = 100;
    let ammo = 30;
    let reloading = false;
    let reloadEnd = 0;
    let lastShot = 0;
    let kills = 0;
    let headshots = 0;
    let score = 0;
    let streak = 0;
    let lastHurtTs = 0;
    let recoilKick = 0;
    let flashAlpha = 0;
    let adsZoom = false;

    // Smooth Quake/Krunker Physics State
    const pos = new THREE.Vector3(0, 1.75, 16);
    const vel = new THREE.Vector3(0, 0, 0);
    let yaw = 0;
    let pitch = 0;
    let targetRoll = 0;
    let curRoll = 0;
    let curEyeH = 1.75;
    let landDip = 0;
    let grounded = true;
    let slideBoost = 0;
    let swayX = 0;
    let swayY = 0;

    // Shooting Mode / Cursor Lock / Emulator Mode
    let mouseSens = Number(localStorage.getItem('ket_krunker_sens') || '1.0') || 1.0;
    let shootingMode = false;       // true when active (either Pointer Lock OR Emulator Free-Look)
    let emuFreeLook = false;        // fallback Shooting Mode when Pointer Lock is blocked by emulator/iframe
    let forceEmuMode = false;       // user-selectable toggle in settings
    let lastClientMouse = null;

    const keys = {};
    let mouseDown = false;

    function clearKeys() {
      for (const k in keys) keys[k] = false;
      mouseDown = false;
    }

    function blurFocus() {
      if (document.activeElement && typeof document.activeElement.blur === 'function') {
        document.activeElement.blur();
      }
    }

    // Mobile multi-touch state — ONLY auto-enable on real coarse-pointer mobile devices, NOT narrow PC windows!
    const isCoarseMobile =
      window.matchMedia
        ? (window.matchMedia('(pointer: coarse)').matches && !window.matchMedia('(pointer: fine)').matches)
        : (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent));
    let touchMode = isCoarseMobile;
    let joyVec = { x: 0, y: 0 };
    let joyTouchId = null;
    let lookTouchId = null;
    let lookPrev = { x: 0, y: 0 };
    let fireTouchId = null;
    let firePrev = { x: 0, y: 0 };
    let touchFiring = false;

    // PvP Multiplayer State
    let mpMode = false;
    let mpNet = null;
    let mpRoomInfo = null;
    let mpNickname = 'Player';
    let mpFillBots = false;
    let mpMyWord = null;
    let mpDeadUntil = 0;
    let mpLastSendTs = 0;
    let mpPlayersList = [];
    let chatOpen = false;
    const remotePlayers = new Map(); // peerId -> { group, hitMeshes, torsoMat, legL, legR, sprite, curPos, targetPos, curYaw, targetYaw, moving, crouch, hp, maxHp, alive, name, word, hitFlash }

    // 3D Enemies & FX Pools (reused geometries/materials prevent GPU memory leaks!)
    const bots = [];
    const tracers = [];
    const sparks = [];
    const shells = [];
    const raycaster = new THREE.Raycaster();
    const sparkGeo = new THREE.BoxGeometry(0.13, 0.13, 0.13);
    const sparkMatCache = new Map();
    const shellGeo = new THREE.BoxGeometry(0.035, 0.035, 0.09);
    const shellMat = new THREE.MeshStandardMaterial({ color: 0xFACC15, metalness: 0.9, roughness: 0.2 });

    // HUD refs
    const elTimer = document.getElementById('k-timer');
    const elMapTag = document.getElementById('k-map-tag');
    const elKills = document.getElementById('k-kills');
    const elHs = document.getElementById('k-hs');
    const elScore = document.getElementById('k-score');
    const elPlayersPill = document.getElementById('k-players-pill');
    const elPlayersCnt = document.getElementById('k-players-cnt');
    const elInviteBtn = document.getElementById('btn-copy-invite');
    const elSbBtn = document.getElementById('btn-scoreboard');
    const elSbOverlay = document.getElementById('pvp-scoreboard');
    const elSbTitle = document.getElementById('sb-room-title');
    const elSbCount = document.getElementById('sb-player-count');
    const elSbTbody = document.getElementById('sb-tbody');
    const elRespawnBanner = document.getElementById('respawn-banner');
    const elWaitPill = document.getElementById('k-wait-pill');
    const elChatLog = document.getElementById('k-chat-log');
    const elChatWrap = document.getElementById('k-chat-input-wrap');
    const elChatInput = document.getElementById('k-chat-input');
    const elHpNum = document.getElementById('k-hp-num');
    const elHpFill = document.getElementById('k-hp-fill');
    const elAmmo = document.getElementById('k-ammo');
    const elAmmoMax = document.getElementById('k-ammo-max');
    const elGunLbl = document.getElementById('k-gun-lbl');
    const elClass = document.getElementById('k-hud-class');
    const elSpeedPill = document.getElementById('k-speed-pill');
    const elFpsPill = document.getElementById('k-fps-pill');
    const elModePill = document.getElementById('k-mode-pill');
    const elCrosshair = document.getElementById('crosshair');
    const elScope = document.getElementById('sniper-scope');
    const elHit = document.getElementById('hitmarker');
    const elDmgArc = document.getElementById('dmg-arc');
    const elRadar = document.getElementById('k-radar');
    const rctx = elRadar ? elRadar.getContext('2d') : null;
    const elKillPop = document.getElementById('kill-popup');
    const elKf = document.getElementById('k-killfeed');
    const elWordFlash = document.getElementById('k-word-flash');
    const elDmgFlash = document.getElementById('dmg-flash');
    const elLockPrompt = document.getElementById('lock-prompt');
    const elFpsHud = document.getElementById('fps-hud');
    const elMobCtrl = document.getElementById('mobile-controls');
    const elTouchToggle = document.getElementById('btn-touch-toggle');
    const elShootModeBtn = document.getElementById('btn-shoot-mode');
    const elSensSlider = document.getElementById('sens-slider');
    const elSensVal = document.getElementById('sens-val');
    const elEmuBtn = document.getElementById('btn-emu-mode');
    const elJoyZone = document.getElementById('joy-zone');
    const elJoyBase = document.getElementById('joy-base');
    const elJoyKnob = document.getElementById('joy-knob');
    const elLookZone = document.getElementById('touch-look-zone');
    const elMobFire = document.getElementById('m-fire');
    const elMobScope = document.getElementById('m-scope');
    const elMobJump = document.getElementById('m-jump');
    const elMobSlide = document.getElementById('m-slide');
    const elMobReload = document.getElementById('m-reload');
    const elMobSwap = document.getElementById('m-swap');
    const elWeaponSlots = document.getElementById('k-weapon-slots');

    if (elSensSlider) {
      elSensSlider.value = String(mouseSens);
      elSensVal.textContent = `${mouseSens.toFixed(1)}x`;
      elSensSlider.addEventListener('input', () => {
        mouseSens = Number(elSensSlider.value);
        elSensVal.textContent = `${mouseSens.toFixed(1)}x`;
        try { localStorage.setItem('ket_krunker_sens', String(mouseSens)); } catch (_) {}
      });
    }
    document.querySelectorAll('#gfx-pills [data-gfx]').forEach((b) => {
      b.addEventListener('click', () => applyGraphics(b.dataset.gfx));
    });
    if (elEmuBtn) {
      elEmuBtn.addEventListener('click', () => {
        forceEmuMode = !forceEmuMode;
        elEmuBtn.textContent = forceEmuMode ? '📱 Ép chế độ Giả lập (Free-Look)' : '🖥 Tự động (Raw Lock + Giả lập)';
      });
    }

    function syncShootingModeUI() {
      const nativeLocked = document.pointerLockElement === canvas;
      shootingMode = nativeLocked || emuFreeLook;
      elFpsHud.classList.toggle('shooting-cursor', shootingMode);
      canvas.classList.toggle('shooting-cursor', shootingMode);
      if (elModePill) {
        elModePill.classList.toggle('locked', shootingMode);
        elModePill.textContent = nativeLocked
          ? '🔒 RAW MOUSE LOCK'
          : emuFreeLook
            ? '🎯 SHOOTING MODE (GIẢ LẬP)'
            : touchMode
              ? '📱 TOUCH MODE'
              : '🔓 CURSOR (F1)';
      }
      if (elShootModeBtn) {
        elShootModeBtn.classList.toggle('yellow', shootingMode);
        elShootModeBtn.classList.toggle('cyan', !shootingMode);
        elShootModeBtn.textContent = shootingMode ? '🔒 F1: BẬT' : '🎯 F1';
      }
    }

    function enterShootingMode() {
      blurFocus();
      if (touchMode) {
        touchMode = false;
        applyTouchModeUI();
      }
      elLockPrompt.classList.add('hidden');
      lastClientMouse = null;

      if (forceEmuMode || !canvas.requestPointerLock) {
        emuFreeLook = true;
        syncShootingModeUI();
        return;
      }

      // Try Raw Unaccelerated Pointer Lock first (Chrome 88+, eliminates OS mouse accel!)
      try {
        const res = canvas.requestPointerLock({ unadjustedMovement: true });
        if (res && typeof res.catch === 'function') {
          res.catch(() => {
            try {
              const r2 = canvas.requestPointerLock();
              if (r2 && typeof r2.catch === 'function') {
                r2.catch(() => { emuFreeLook = true; syncShootingModeUI(); });
              }
            } catch (_) {
              emuFreeLook = true;
              syncShootingModeUI();
            }
          });
        }
      } catch (_) {
        try {
          canvas.requestPointerLock();
        } catch (__) {
          emuFreeLook = true;
        }
      }
      // Fallback check: if Pointer Lock didn't engage within 180ms (e.g., emulator/iframe policy), engage Emulator Free-Look seamlessly!
      setTimeout(() => {
        if (inMatch && !touchMode && document.pointerLockElement !== canvas && elLockPrompt.classList.contains('hidden')) {
          emuFreeLook = true;
          syncShootingModeUI();
        }
      }, 180);
      syncShootingModeUI();
    }

    function exitShootingMode(showModal = true) {
      emuFreeLook = false;
      clearKeys();
      adsZoom = false;
      lastClientMouse = null;
      if (document.pointerLockElement === canvas && document.exitPointerLock) {
        try { document.exitPointerLock(); } catch (_) {}
      }
      if (showModal && inMatch && !touchMode) {
        elLockPrompt.classList.remove('hidden');
      }
      syncShootingModeUI();
    }

    function toggleShootingMode() {
      if (!inMatch) return;
      blurFocus();
      if (shootingMode) {
        exitShootingMode(false);
        showKillPopup('🔓 SHOOTING MODE: TẮT', false);
      } else {
        enterShootingMode();
        showKillPopup('🔒 SHOOTING MODE: BẬT (F1)', false);
      }
    }

    if (elShootModeBtn) {
      elShootModeBtn.addEventListener('click', toggleShootingMode);
    }

    function applyTouchModeUI() {
      elMobCtrl.classList.toggle('hidden', !touchMode);
      elFpsHud.classList.toggle('touch-on', touchMode);
      if (elTouchToggle) {
        elTouchToggle.classList.toggle('yellow', touchMode);
        elTouchToggle.textContent = touchMode ? '📱 Tay cầm: BẬT' : '📱 Tay cầm';
      }
      if (touchMode && inMatch) {
        emuFreeLook = false;
        if (document.pointerLockElement === canvas && document.exitPointerLock) {
          try { document.exitPointerLock(); } catch (_) {}
        }
        elLockPrompt.classList.add('hidden');
      }
      syncShootingModeUI();
    }
    applyTouchModeUI();
    applyGraphics('high');

    if (elTouchToggle) {
      elTouchToggle.addEventListener('click', () => {
        blurFocus();
        touchMode = !touchMode;
        applyTouchModeUI();
      });
    }

    /* ==================== 3D VOXEL BOTS ==================== */
    function nextBatchWord() {
      if (!matchWords.length) return Store.DATA.words[0];
      const w = matchWords[wordCursor % matchWords.length];
      wordCursor += 1;
      return w;
    }

    function createBot(idx) {
      const wObj = nextBatchWord();
      const sprite = makeWordSprite(wObj.w, 1);
      const model = HD.createSoldierModel({
        idKey: 'botIdx',
        idVal: idx,
        accentColor: 0xEF4444,
        isRemote: false,
        facingNegZ: false,
        sprite
      });
      scene.add(model.group);
      const sp = SPAWNS[(idx * 2) % SPAWNS.length];
      model.group.position.set(sp[0], 0, sp[2]);

      return {
        idx,
        name: BOT_TAGS[idx % BOT_TAGS.length],
        group: model.group,
        torsoMat: model.torsoMat,
        legL: model.legL,
        legR: model.legR,
        hitMeshes: model.hitMeshes,
        sprite,
        word: wObj,
        hp: 100,
        alive: true,
        respawnAt: 0,
        hitFlash: 0,
        kills: 0,
        dir: Math.random() * Math.PI * 2,
        changeDirAt: 0,
        fireAt: performance.now() + 2400 + idx * 550
      };
    }

    function clearBots() {
      for (const b of bots) scene.remove(b.group);
      bots.length = 0;
    }

    function clearRemotePlayers() {
      for (const rp of remotePlayers.values()) {
        scene.remove(rp.group);
      }
      remotePlayers.clear();
    }

    function createRemotePlayerMesh(st) {
      const wLabel = st.word && st.word.w ? st.word.w : 'KET';
      const sprite = makeWordSprite(wLabel, Math.max(0, (st.hp || 100) / (st.maxHp || 100)), st.name || 'Player');
      const model = HD.createSoldierModel({
        idKey: 'remoteId',
        idVal: st.id,
        accentColor: st.color || 0x38BDF8,
        isRemote: true,
        facingNegZ: true,
        sprite
      });
      const startPos = new THREE.Vector3(st.x || 0, Math.max(0, (st.y || 1.75) - 1.75), st.z || 0);
      model.group.position.copy(startPos);
      scene.add(model.group);

      return {
        id: st.id,
        name: st.name || 'Player',
        group: model.group,
        hitMeshes: model.hitMeshes,
        torsoMat: model.torsoMat,
        legL: model.legL,
        legR: model.legR,
        sprite,
        curPos: startPos.clone(),
        targetPos: startPos.clone(),
        curYaw: st.yaw || 0,
        targetYaw: st.yaw || 0,
        moving: false,
        crouch: false,
        hp: st.hp || 100,
        maxHp: st.maxHp || 100,
        alive: st.alive !== false,
        word: st.word || null,
        lastWordText: wLabel,
        lastHpPct: 1,
        hitFlash: 0
      };
    }

    function pickSafestSpawn() {
      const shuffled = Store.shuffle(SPAWNS);
      if (remotePlayers.size === 0) return shuffled[0];
      let best = shuffled[0];
      let bestMinD = -1;
      for (const sp of shuffled) {
        let minD = 999;
        for (const rp of remotePlayers.values()) {
          if (!rp.alive) continue;
          const d = Math.hypot(sp[0] - rp.curPos.x, sp[2] - rp.curPos.z);
          if (d < minD) minD = d;
        }
        if (minD > bestMinD) { bestMinD = minD; best = sp; }
      }
      return best;
    }

    function renderScoreboard() {
      if (!mpMode || !elSbTbody) return;
      const myId = mpRoomInfo ? mpRoomInfo.myId : '';
      const sorted = mpPlayersList.slice().sort((a, b) => (b.score || 0) - (a.score || 0));
      elSbTitle.textContent = `🌐 PHÒNG ${mpRoomInfo ? mpRoomInfo.roomCode : ''} · SANDSTORM PVP`;
      elSbCount.textContent = `${sorted.length} / 8 NGƯỜI CHƠI`;
      elSbTbody.innerHTML = sorted
        .map((p, i) => {
          const isMe = p.id === myId;
          const safeN = String(p.name || 'Player').replace(/[<>&"]/g, '');
          return `<tr class="${isMe ? 'me' : ''}">
            <td>#${i + 1}</td>
            <td>${safeN}${isMe ? ' (BẠN)' : ''}</td>
            <td>${p.kills || 0}</td>
            <td>${p.deaths || 0}</td>
            <td>${p.hs || 0}</td>
            <td>${p.score || 0}</td>
          </tr>`;
        })
        .join('');
    }

    function pushSystemNotice(txt) {
      const d = document.createElement('div');
      d.className = 'k-kf-item';
      d.style.borderLeftColor = '#38BDF8';
      d.textContent = txt;
      elKf.prepend(d);
      while (elKf.children.length > 5) elKf.lastChild.remove();
      setTimeout(() => d.remove(), 5200);
    }

    function pushChat(name, text) {
      if (!elChatLog) return;
      const d = document.createElement('div');
      d.className = 'k-chat-msg';
      const strong = document.createElement('strong');
      strong.textContent = `${name}: `;
      d.appendChild(strong);
      d.appendChild(document.createTextNode(text));
      elChatLog.appendChild(d);
      while (elChatLog.children.length > 4) elChatLog.firstChild.remove();
      setTimeout(() => d.remove(), 9000);
    }

    function onNetPlayers(list) {
      if (!inMatch || !mpMode) return;
      mpPlayersList = list || [];
      const myId = mpRoomInfo ? mpRoomInfo.myId : '';
      const activeIds = new Set();

      for (const st of mpPlayersList) {
        if (st.id === myId) {
          kills = st.kills || 0;
          headshots = st.hs || 0;
          score = st.score || 0;
          if (mpDeadUntil === 0 && typeof st.hp === 'number') hp = st.hp;
          continue;
        }
        activeIds.add(st.id);
        let rp = remotePlayers.get(st.id);
        if (!rp) {
          rp = createRemotePlayerMesh(st);
          remotePlayers.set(st.id, rp);
          if (matchTimeLeft > 170 && Math.hypot(pos.x - rp.curPos.x, pos.z - rp.curPos.z) < 3.0 && myId > st.id) {
            const safeSp = pickSafestSpawn();
            pos.set(safeSp[0], 1.75, safeSp[2]);
            vel.set(0, 0, 0);
            yaw = Math.atan2(safeSp[0], safeSp[2]);
            if (mpNet) {
              mpNet.sendLocalState({
                x: pos.x, y: pos.y, z: pos.z, yaw, pitch,
                crouch: false, moving: false, alive: mpDeadUntil === 0,
                word: mpMyWord, clsId: matchCls.id
              });
            }
          }
        }
        rp.targetPos.set(st.x || 0, Math.max(0, (st.y || 1.75) - 1.75), st.z || 0);
        rp.targetYaw = st.yaw || 0;
        rp.moving = Boolean(st.moving);
        rp.crouch = Boolean(st.crouch);
        rp.hp = st.hp !== undefined ? st.hp : rp.hp;
        rp.maxHp = st.maxHp || 100;
        rp.alive = st.alive !== false;
        rp.word = st.word || rp.word;
        rp.group.visible = rp.alive;

        const wText = rp.word && rp.word.w ? rp.word.w : 'KET';
        const hpPct = Math.max(0, Math.min(1, rp.hp / rp.maxHp));
        if (wText !== rp.lastWordText || Math.abs(hpPct - rp.lastHpPct) > 0.01) {
          rp.lastWordText = wText;
          rp.lastHpPct = hpPct;
          updateWordSprite(rp.sprite, wText, hpPct, rp.name);
        }
      }

      for (const [id, rp] of remotePlayers.entries()) {
        if (!activeIds.has(id)) {
          scene.remove(rp.group);
          remotePlayers.delete(id);
        }
      }

      if (elPlayersCnt) elPlayersCnt.textContent = String(mpPlayersList.length);
      if (elWaitPill) {
        if (mpPlayersList.length <= 1) {
          elWaitPill.innerHTML = `🌐 Phòng <strong>${mpRoomInfo.roomCode}</strong> (1/8 người) — Bấm <strong>📋 Mời bạn</strong> gửi link để bắn PvP!`;
          elWaitPill.classList.remove('hidden');
        } else {
          elWaitPill.classList.add('hidden');
        }
      }

      // Hide optional warmup bots immediately as soon as another real player joins!
      if (mpFillBots && bots.length) {
        const showWarmup = remotePlayers.size === 0;
        for (const b of bots) {
          b.group.visible = showWarmup && b.alive;
        }
      }
      renderScoreboard();
    }

    function onNetShot(pkt) {
      if (!inMatch || !pkt || !pkt.p1 || !pkt.p2) return;
      spawnTracer(
        new THREE.Vector3(pkt.p1[0], pkt.p1[1], pkt.p1[2]),
        new THREE.Vector3(pkt.p2[0], pkt.p2[1], pkt.p2[2]),
        pkt.col || 0xFEF08A
      );
    }

    let dmgArcTo = null;
    function triggerDamageArc(srcX, srcZ) {
      if (!elDmgArc) return;
      let deg = 0;
      if (typeof srcX === 'number' && typeof srcZ === 'number') {
        const dx = srcX - pos.x;
        const dz = srcZ - pos.z;
        const fwdX = -Math.sin(yaw);
        const fwdZ = -Math.cos(yaw);
        const rightX = Math.cos(yaw);
        const rightZ = -Math.sin(yaw);
        const f = dx * fwdX + dz * fwdZ;
        const r = dx * rightX + dz * rightZ;
        deg = Math.atan2(r, f) * (180 / Math.PI);
      }
      elDmgArc.style.transform = `translate(-50%, -50%) rotate(${deg.toFixed(1)}deg)`;
      elDmgArc.classList.remove('hidden');
      elDmgArc.style.opacity = '0.96';
      if (dmgArcTo) clearTimeout(dmgArcTo);
      dmgArcTo = setTimeout(() => {
        elDmgArc.style.opacity = '0';
        setTimeout(() => { if (elDmgArc.style.opacity === '0') elDmgArc.classList.add('hidden'); }, 260);
      }, 650);
    }

    function drawRadar() {
      if (!rctx || !elRadar || !inMatch) return;
      const S = elRadar.width;
      const cx = S / 2;
      const cy = S / 2;
      const rad = cx - 3;
      const scale = 2.05; // px per meter

      rctx.clearRect(0, 0, S, S);
      rctx.save();
      rctx.beginPath();
      rctx.arc(cx, cy, rad, 0, Math.PI * 2);
      rctx.clip();

      rctx.fillStyle = 'rgba(14, 19, 28, 0.84)';
      rctx.fillRect(0, 0, S, S);

      // Subtle range rings
      rctx.strokeStyle = 'rgba(255,255,255,0.1)';
      rctx.lineWidth = 1;
      [rad * 0.35, rad * 0.68].forEach((rr) => {
        rctx.beginPath(); rctx.arc(cx, cy, rr, 0, Math.PI * 2); rctx.stroke();
      });

      // Player-facing-up rotated map space
      rctx.save();
      rctx.translate(cx, cy);
      rctx.rotate(yaw);
      rctx.translate(-pos.x * scale, -pos.z * scale);

      // Courtyard cover blocks from colliders
      rctx.fillStyle = 'rgba(182, 158, 120, 0.42)';
      rctx.strokeStyle = 'rgba(235, 212, 170, 0.45)';
      rctx.lineWidth = 0.8;
      for (const c of colliders) {
        if (c.minY > 2.2) continue;
        const rw = (c.maxX - c.minX) * scale;
        const rd = (c.maxZ - c.minZ) * scale;
        rctx.fillRect(c.minX * scale, c.minZ * scale, rw, rd);
      }

      // Remote players / active bots
      const enemyDraw = mpMode ? Array.from(remotePlayers.values()) : bots;
      for (const en of enemyDraw) {
        if (!en.alive) continue;
        if (mpMode && en.curPos) {
          rctx.fillStyle = '#EF4444';
          rctx.beginPath(); rctx.arc(en.curPos.x * scale, en.curPos.z * scale, 3.6, 0, Math.PI * 2); rctx.fill();
          rctx.strokeStyle = '#FFFFFF'; rctx.lineWidth = 1; rctx.stroke();
        } else if (en.group && en.group.visible) {
          rctx.fillStyle = '#F97316';
          rctx.beginPath(); rctx.arc(en.group.position.x * scale, en.group.position.z * scale, 3.2, 0, Math.PI * 2); rctx.fill();
        }
      }
      rctx.restore();

      // Player FOV cone (facing up)
      rctx.fillStyle = 'rgba(255,255,255,0.12)';
      rctx.beginPath();
      rctx.moveTo(cx, cy);
      rctx.arc(cx, cy, rad * 0.65, -Math.PI / 2 - 0.52, -Math.PI / 2 + 0.52);
      rctx.closePath();
      rctx.fill();

      // Center player directional arrow
      rctx.fillStyle = '#FACC15';
      rctx.beginPath();
      rctx.moveTo(cx, cy - 6);
      rctx.lineTo(cx + 4.5, cy + 5);
      rctx.lineTo(cx, cy + 2.5);
      rctx.lineTo(cx - 4.5, cy + 5);
      rctx.closePath();
      rctx.fill();
      rctx.restore();

      // Crisp metallic rim ring
      rctx.strokeStyle = 'rgba(255,255,255,0.38)';
      rctx.lineWidth = 2;
      rctx.beginPath(); rctx.arc(cx, cy, rad, 0, Math.PI * 2); rctx.stroke();
    }

    function onNetDamaged(evt) {
      if (!inMatch || !mpMode || !evt) return;
      const myId = mpRoomInfo ? mpRoomInfo.myId : '';
      if (evt.victimId === myId) {
        hp = evt.hp;
        lastHurtTs = performance.now();
        Audio.hurt();
        const atk = remotePlayers.get(evt.attackerId);
        triggerDamageArc(atk ? atk.curPos.x : undefined, atk ? atk.curPos.z : undefined);
        elDmgFlash.style.opacity = '0.92';
        setTimeout(() => { elDmgFlash.style.opacity = '0'; }, 180);
      } else {
        const rp = remotePlayers.get(evt.victimId);
        if (rp) {
          rp.hp = evt.hp;
          rp.hitFlash = 0.14;
          updateWordSprite(rp.sprite, rp.lastWordText, Math.max(0, rp.hp / rp.maxHp), rp.name);
        }
      }
    }

    function escHtmlGame(s) {
      return String(s || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function sanitizeWordObj(w) {
      if (!w || typeof w !== 'object') return null;
      const word = String(w.w || '').replace(/[\x00-\x1F\x7F]/g, '').trim().slice(0, 64);
      if (!word) return null;
      return {
        w: word,
        m: String(w.m || '').replace(/[\x00-\x1F\x7F]/g, '').trim().slice(0, 120),
        e: String(w.e || '').replace(/[\x00-\x1F\x7F]/g, '').trim().slice(0, 240)
      };
    }

    function onNetKill(evt) {
      if (!inMatch || !mpMode || !evt) return;
      const myId = mpRoomInfo ? mpRoomInfo.myId : '';
      const isMeKiller = evt.killerId === myId;
      const isMeVictim = evt.victimId === myId;
      const safeWord = sanitizeWordObj(evt.word);
      const wordTag = safeWord ? ` (${safeWord.w})` : '';
      pushKill(
        `[${evt.killerName}] ${evt.gun} ${evt.isHs ? '🎯HS' : '▸'} [${evt.victimName}]${wordTag}`,
        evt.isHs,
        isMeKiller ? safeWord : null
      );
      if (isMeKiller) {
        showKillPopup(evt.isHs ? `💥 HEADSHOT! +${evt.pts}` : `+${evt.pts} PVP KILL`, evt.isHs);
        if (evt.isHs) Audio.headshot(); else Audio.hitmarker();
      }
      if (isMeVictim) {
        hp = 0;
        streak = 0;
        mpDeadUntil = performance.now() + 2200;
        elRespawnBanner.textContent = `💀 BỊ HẠ BỞI ${evt.killerName.toUpperCase()} — HỒI SINH SAU 2s...`;
        elRespawnBanner.classList.remove('hidden');
      } else {
        const rp = remotePlayers.get(evt.victimId);
        if (rp) {
          rp.alive = false;
          rp.group.visible = false;
          spawnSparks(rp.curPos.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xEF4444, 22);
        }
      }
    }

    function onNetTimer(t) {
      if (mpMode && mpRoomInfo && !mpRoomInfo.isHost) {
        matchTimeLeft = t;
      }
    }

    function spawnTracer(p1, p2, col) {
      const geo = new THREE.BufferGeometry().setFromPoints([p1, p2]);
      const mat = new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.92 });
      const line = new THREE.Line(geo, mat);
      scene.add(line);
      tracers.push({ line, life: 0.085 });
    }

    function getSparkMat(col) {
      if (!sparkMatCache.has(col)) {
        sparkMatCache.set(col, new THREE.MeshBasicMaterial({ color: col }));
      }
      return sparkMatCache.get(col);
    }

    function spawnSparks(pt, col, count = 12) {
      const mat = getSparkMat(col);
      for (let i = 0; i < count; i++) {
        const m = new THREE.Mesh(sparkGeo, mat);
        m.position.copy(pt);
        scene.add(m);
        sparks.push({
          mesh: m,
          vel: new THREE.Vector3((Math.random() - 0.5) * 9, 2.2 + Math.random() * 5.5, (Math.random() - 0.5) * 9),
          life: 0.36 + Math.random() * 0.24
        });
      }
    }

    function ejectShell() {
      if (gfxQuality === 'low') return;
      const m = new THREE.Mesh(shellGeo, shellMat);
      const origin = new THREE.Vector3(0.36, -0.22, -0.55).applyMatrix4(camera.matrixWorld);
      m.position.copy(origin);
      const rightDir = new THREE.Vector3(1, 0.45, -0.1).applyQuaternion(camera.quaternion);
      scene.add(m);
      shells.push({ mesh: m, vel: rightDir.multiplyScalar(3.2 + Math.random() * 1.4), life: 0.45 });
    }

    let hitTo = null, popTo = null, wfTo = null;

    function renderWeaponSlots() {
      if (!elWeaponSlots) return;
      elWeaponSlots.innerHTML = loadout
        .map((w, idx) => {
          const shortN = String(w.name || '').split(' ').slice(0, 2).join(' ');
          const am = slotAmmo[idx] !== undefined ? slotAmmo[idx] : w.ammo;
          return `<button type="button" class="kw-slot ${idx === activeSlot ? 'active' : ''}" data-slot="${idx}" title="Phím ${idx + 1}: ${String(w.name || '').replace(/"/g, '')}">
            <span class="kw-key">${idx + 1}</span>
            <span class="kw-name">${shortN}</span>
            <span class="kw-am">${am}</span>
          </button>`;
        })
        .join('');
      elWeaponSlots.querySelectorAll('[data-slot]').forEach((b) => {
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          blurFocus();
          switchSlot(Number(b.dataset.slot));
        });
      });
    }

    function switchSlot(idx) {
      if (!inMatch || !loadout.length) return;
      const target = Math.max(0, Math.min(loadout.length - 1, idx));
      if (target === activeSlot) return;
      slotAmmo[activeSlot] = ammo;
      activeSlot = target;
      curWeapon = loadout[activeSlot];
      matchCls = curWeapon;
      ammo = slotAmmo[activeSlot] !== undefined ? slotAmmo[activeSlot] : curWeapon.ammo;
      reloading = false;
      adsZoom = false;
      recoilKick = 0.14;
      if (elMobScope) elMobScope.classList.remove('active');
      buildGunModel(curWeapon);
      Audio.weaponSwap();
      showKillPopup(`[${activeSlot + 1}] ${curWeapon.name.toUpperCase()}`, false);
      syncHud();
    }

    function cycleSlot(dir = 1) {
      if (!inMatch || loadout.length <= 1) return;
      switchSlot((activeSlot + dir + loadout.length) % loadout.length);
    }

    function syncHud() {
      const m = Math.floor(Math.max(0, matchTimeLeft) / 60);
      const s = Math.floor(Math.max(0, matchTimeLeft) % 60);
      elTimer.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      elKills.textContent = String(kills);
      elHs.textContent = String(headshots);
      elScore.textContent = String(score);
      elHpNum.textContent = String(Math.max(0, Math.round(hp)));
      const hpPct = Math.max(0, Math.round((hp * 100) / maxHp));
      elHpFill.style.width = hpPct + '%';
      elHpFill.classList.toggle('low', hpPct < 35);
      elAmmo.textContent = reloading ? '...' : String(ammo);
      elAmmoMax.textContent = String(curWeapon.ammo);
      elGunLbl.textContent = reloading ? 'ĐANG NẠP ĐẠN...' : `${curWeapon.name} · Nạp [R]`;
      elClass.textContent = gateMode === '100'
        ? `👑 100 TỪ · ${String(curWeapon.cat || 'AR').toUpperCase()}`
        : `${String(curWeapon.cat || 'AR').toUpperCase()} · ${activeSlot + 1}/${loadout.length}`;
      if (elSpeedPill) {
        const horizSpeed = Math.hypot(vel.x, vel.z);
        elSpeedPill.textContent = `⚡ ${horizSpeed.toFixed(1)} m/s`;
      }
      renderWeaponSlots();
    }

    function flashHit(isHs) {
      elHit.classList.remove('hidden', 'hs');
      if (isHs) elHit.classList.add('hs');
      if (hitTo) clearTimeout(hitTo);
      hitTo = setTimeout(() => elHit.classList.add('hidden'), 130);
    }

    function showKillPopup(txt, isHs) {
      elKillPop.textContent = txt;
      elKillPop.classList.remove('hidden', 'hs');
      if (isHs) elKillPop.classList.add('hs');
      if (popTo) clearTimeout(popTo);
      popTo = setTimeout(() => elKillPop.classList.add('hidden'), 1100);
    }

    function pushKill(text, isHs, wordObj) {
      const d = document.createElement('div');
      d.className = 'k-kf-item' + (isHs ? ' hs' : '');
      d.textContent = text;
      elKf.prepend(d);
      while (elKf.children.length > 4) elKf.lastChild.remove();
      setTimeout(() => d.remove(), 4800);
      if (wordObj) {
        const safeW = escHtmlGame(String(wordObj.w || '').slice(0, 64));
        const safeM = escHtmlGame(String(wordObj.m || '').slice(0, 120));
        const safeE = escHtmlGame(String(wordObj.e || '').slice(0, 240))
          .replace(/\*\*(.+?)\*\*/g, '<strong class="kw">$1</strong>');
        elWordFlash.innerHTML = `🎯 <strong>${safeW}</strong> = ${safeM}<div style="font-size:0.72rem;color:#CBD5E1;margin-top:2px;">${safeE}</div>`;
        elWordFlash.classList.remove('hidden');
        if (wfTo) clearTimeout(wfTo);
        wfTo = setTimeout(() => elWordFlash.classList.add('hidden'), 3600);
        Audio.speak(String(wordObj.w || '').slice(0, 64));
      }
    }

    function triggerReload() {
      if (reloading || ammo >= curWeapon.ammo) return;
      reloading = true;
      reloadEnd = performance.now() + (curWeapon.reloadMs || 1050);
      Audio.reload();
      syncHud();
    }

    function fireWeapon() {
      if (!inMatch || reloading || (mpMode && performance.now() < mpDeadUntil)) return;
      const now = performance.now();
      if (now - lastShot < curWeapon.fireMs) return;
      if (ammo <= 0) { triggerReload(); return; }

      lastShot = now;
      ammo -= 1;
      slotAmmo[activeSlot] = ammo;
      recoilKick = curWeapon.cat === 'sniper' ? 0.25 : curWeapon.cat === 'shotgun' ? 0.23 : curWeapon.cat === 'pistol' ? 0.12 : 0.082;
      flashAlpha = curWeapon.silenced ? 0.55 : 1.0;
      muzzleLight.color.setHex(curWeapon.glowCol || 0xFFA030);
      muzzleLight.intensity = curWeapon.silenced ? 2.4 : 7.0;
      if (muzzleFlash) {
        muzzleFlash.rotation.z = Math.random() * Math.PI * 2;
        const sc = 0.92 + Math.random() * 0.42;
        muzzleFlash.scale.set(sc, sc, sc);
      }
      if (rotaryGroup) rotaryGroup.rotation.z += 0.95;
      spawnGunSmoke();
      Audio.shoot(curWeapon);
      ejectShell();

      elCrosshair.classList.add('recoil');
      setTimeout(() => elCrosshair.classList.remove('recoil'), 65);

      const targetMeshes = [];
      for (const rp of remotePlayers.values()) {
        if (!rp.alive) continue;
        targetMeshes.push(...rp.hitMeshes);
      }
      const allowBots = !mpMode || (mpFillBots && remotePlayers.size === 0);
      if (allowBots) {
        for (const b of bots) {
          if (!b.alive) continue;
          targetMeshes.push(...b.hitMeshes);
        }
      }
      const muzzleWorld = new THREE.Vector3(0.24, -0.18, -0.95).applyMatrix4(camera.matrixWorld);
      const pellets = curWeapon.pellets || 1;
      const baseSpread = curWeapon.spread || 0;
      const gunLabel = curWeapon.name || 'AK-47';
      const defaultTracer = curWeapon.tracerCol || 0xFEF08A;
      let anyHit = false;
      let anyHs = false;

      for (let p = 0; p < pellets; p++) {
        const spread = baseSpread > 0 ? (adsZoom ? baseSpread * 0.58 : baseSpread) : 0;
        const ox = p === 0 && pellets > 1 ? 0 : (Math.random() - 0.5) * spread * 2;
        const oy = p === 0 && pellets > 1 ? 0 : (Math.random() - 0.5) * spread * 2;
        raycaster.setFromCamera(new THREE.Vector2(ox, oy), camera);
        const wallHits = raycaster.intersectObjects(worldMeshes, false);
        const wallDist = wallHits.length ? wallHits[0].distance : 999;
        const enemyHits = raycaster.intersectObjects(targetMeshes, false);

        if (enemyHits.length && enemyHits[0].distance < wallDist) {
          const hit = enemyHits[0];
          const isHs = Boolean(hit.object.userData.isHead);
          const dmg = pellets > 1
            ? Math.round((isHs ? curWeapon.hsDmg : curWeapon.dmg) / (pellets * 0.68))
            : (isHs ? curWeapon.hsDmg : curWeapon.dmg);
          const col = isHs ? 0xFACC15 : (curWeapon.glowCol || 0xFFFFFF);
          spawnTracer(muzzleWorld, hit.point, col);
          spawnSparks(hit.point, isHs ? 0xEF4444 : (curWeapon.glowCol || 0xFACC15), pellets > 1 ? 5 : (isHs ? 18 : 9));
          if (mpMode && mpNet && p === 0) {
            mpNet.sendShot([muzzleWorld.x, muzzleWorld.y, muzzleWorld.z], [hit.point.x, hit.point.y, hit.point.z], col);
          }
          anyHit = true;
          if (isHs) anyHs = true;

          if (hit.object.userData.remoteId) {
            const rid = hit.object.userData.remoteId;
            const rp = remotePlayers.get(rid);
            if (rp && rp.alive) {
              rp.hitFlash = 0.14;
              if (mpNet) mpNet.sendHit(rid, dmg, isHs, gunLabel);
            }
          } else {
            const b = bots[hit.object.userData.botIdx];
            if (!b || !b.alive) continue;
            b.hp -= dmg;
            b.hitFlash = 0.14;
            updateWordSprite(b.sprite, b.word.w, Math.max(0, b.hp / 100));
            if (b.hp <= 0) {
              b.alive = false;
              b.group.visible = false;
              b.respawnAt = now + 2100;
              spawnSparks(b.group.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xEF4444, 22);
              kills += 1;
              streak += 1;
              if (isHs) headshots += 1;
              const pts = (isHs ? 150 : 100) * (gateMode === '100' ? 2 : 1);
              score += pts;
              showKillPopup(isHs ? `💥 HEADSHOT! +${pts}` : `+${pts} KILL`, isHs);
              pushKill(`[${mpNickname}] ${gunLabel} ${isHs ? '🎯HS' : '▸'} ${b.name} (${b.word.w})`, isHs, b.word);
            }
          }
        } else {
          const endPt = wallHits.length
            ? wallHits[0].point
            : raycaster.ray.origin.clone().add(raycaster.ray.direction.clone().multiplyScalar(58));
          spawnTracer(muzzleWorld, endPt, defaultTracer);
          if (mpMode && mpNet && p === 0) {
            mpNet.sendShot([muzzleWorld.x, muzzleWorld.y, muzzleWorld.z], [endPt.x, endPt.y, endPt.z], defaultTracer);
          }
          if (wallHits.length) spawnSparks(wallHits[0].point, 0xE2E8F0, pellets > 1 ? 3 : 6);
        }
      }
      if (anyHit) {
        flashHit(anyHs);
        if (anyHs) Audio.headshot(); else Audio.hitmarker();
      }

      if (ammo === 0) triggerReload();
      syncHud();
    }

    function startMatch(wordsBatch, callbacks) {
      matchWords = Store.shuffle(wordsBatch);
      wordCursor = 0;
      matchCallbacks = callbacks || {};
      gateMode = matchCallbacks.gateMode === '100' ? '100' : '30';
      loadout = Array.isArray(matchCallbacks.loadout) && matchCallbacks.loadout.length
        ? matchCallbacks.loadout.slice(0, 3)
        : (Store.getLoadoutWeapons ? Store.getLoadoutWeapons(gateMode) : [Store.getClass()]);
      activeSlot = 0;
      slotAmmo = loadout.map((w) => w.ammo);
      curWeapon = loadout[0];
      matchCls = curWeapon;
      maxHp = Math.max.apply(null, loadout.map((w) => w.hp || 100));

      mpMode = matchCallbacks.mode === 'pvp';
      mpNet = mpMode ? matchCallbacks.net : null;
      mpRoomInfo = mpMode ? matchCallbacks.roomInfo : null;
      mpNickname = matchCallbacks.nickname || Store.state.nickname || 'YOU';
      mpFillBots = Boolean(matchCallbacks.fillBots);
      mpMyWord = nextBatchWord();
      mpDeadUntil = 0;
      mpPlayersList = mpNet ? mpNet.getState().players : [];
      chatOpen = false;

      matchTimeLeft = mpMode && mpRoomInfo
        ? (mpRoomInfo.timeLeft || (gateMode === '100' ? 300 : 180))
        : (gateMode === '100' ? 240 : 120);
      hp = maxHp;
      ammo = curWeapon.ammo;
      reloading = false;
      kills = 0;
      headshots = 0;
      score = 0;
      streak = 0;
      adsZoom = false;
      emuFreeLook = false;
      clearKeys();
      blurFocus();

      const sp = mpMode ? pickSafestSpawn() : [0, 0, 16];
      pos.set(sp[0], 1.75, sp[2]);
      vel.set(0, 0, 0);
      yaw = Math.atan2(sp[0], sp[2]);
      pitch = 0;
      curRoll = 0;
      curEyeH = 1.75;
      joyVec = { x: 0, y: 0 };
      touchFiring = false;

      buildGunModel(curWeapon);
      clearBots();
      clearRemotePlayers();

      if (!mpMode) {
        for (let i = 0; i < 6; i++) bots.push(createBot(i));
      } else if (mpFillBots) {
        for (let i = 0; i < 2; i++) bots.push(createBot(i));
      }

      elKf.innerHTML = '';
      if (elChatLog) elChatLog.innerHTML = '';
      if (elChatWrap) elChatWrap.classList.add('hidden');
      if (elRespawnBanner) elRespawnBanner.classList.add('hidden');
      if (elSbOverlay) elSbOverlay.classList.add('hidden');
      if (elWaitPill) elWaitPill.classList.add('hidden');
      elWordFlash.classList.add('hidden');
      elScope.classList.add('hidden');
      elMobScope.classList.remove('active');

      if (elInviteBtn) elInviteBtn.classList.toggle('hidden', !mpMode);
      if (elSbBtn) elSbBtn.classList.toggle('hidden', !mpMode);
      if (elPlayersPill) elPlayersPill.classList.toggle('hidden', !mpMode);
      if (elMapTag) {
        const modeTag = gateMode === '100' ? '👑 100 TỪ · x2 KR' : '30 TỪ';
        elMapTag.textContent = mpMode && mpRoomInfo
          ? `🌐 PHÒNG ${mpRoomInfo.roomCode} · ${modeTag}`
          : `SANDSTORM · ${modeTag}`;
      }

      inMatch = true;
      applyTouchModeUI();
      if (mpMode && mpPlayersList.length) onNetPlayers(mpPlayersList);
      syncHud();
      if (!touchMode) enterShootingMode();
    }

    function endMatch(remoteBoard = null) {
      if (!inMatch) return;
      inMatch = false;
      exitShootingMode(false);
      touchFiring = false;
      chatOpen = false;
      joyVec = { x: 0, y: 0 };
      elMobScope.classList.remove('active');
      elScope.classList.add('hidden');
      elLockPrompt.classList.add('hidden');
      if (elRespawnBanner) elRespawnBanner.classList.add('hidden');
      if (elSbOverlay) elSbOverlay.classList.add('hidden');
      if (elWaitPill) elWaitPill.classList.add('hidden');
      if (elChatWrap) elChatWrap.classList.add('hidden');

      let board;
      if (remoteBoard && Array.isArray(remoteBoard) && remoteBoard.length) {
        const myId = mpRoomInfo ? mpRoomInfo.myId : '';
        board = remoteBoard.map((p) => ({
          name: p.id === myId ? `${p.name} (BẠN)` : p.name,
          kills: p.kills || 0,
          hs: p.hs || 0,
          score: p.score || 0,
          me: p.id === myId
        }));
      } else if (mpMode && mpPlayersList.length) {
        const myId = mpRoomInfo ? mpRoomInfo.myId : '';
        board = mpPlayersList
          .map((p) => ({
            id: p.id,
            name: p.id === myId ? `${p.name} (BẠN)` : p.name,
            kills: p.kills || 0,
            hs: p.hs || 0,
            score: p.score || 0,
            me: p.id === myId
          }))
          .sort((a, b) => b.score - a.score);
        if (mpNet && mpRoomInfo && mpRoomInfo.isHost) {
          mpNet.broadcastMatchEnd(mpPlayersList.slice().sort((a, b) => (b.score || 0) - (a.score || 0)));
        }
      } else {
        board = [
          { name: `${mpNickname} (BẠN)`, kills, hs: headshots, score, me: true },
          ...bots.map((b) => ({ name: b.name, kills: b.kills, hs: Math.floor(b.kills * 0.4), score: b.kills * 100, me: false }))
        ].sort((a, b) => b.score - a.score);
      }

      const wordsCopy = matchWords.slice();
      const finishedMode = gateMode;
      clearBots();
      clearRemotePlayers();
      mpMode = false;
      mpNet = null;
      if (matchCallbacks && matchCallbacks.onEnd) {
        matchCallbacks.onEnd({ kills, headshots, score, board, words: wordsCopy, gateMode: finishedMode });
      }
    }

    /* ==================== POINTER LOCK + EMULATOR SHOOTING MODE INPUTS ==================== */
    function applyLookDelta(dx, dy, scale) {
      // Reject Chromium/emulator pointer-lock initial spike glitches (>180px jump in 1 frame)
      if (Math.abs(dx) > 180 || Math.abs(dy) > 180) return;
      const sens = scale * mouseSens * (adsZoom ? 0.48 : 1.0);
      yaw -= dx * sens;
      pitch = Math.max(-1.38, Math.min(1.38, pitch - dy * sens));
      // Smooth gun inertia sway
      swayX = Math.max(-0.045, Math.min(0.045, swayX - dx * 0.00025));
      swayY = Math.max(-0.035, Math.min(0.035, swayY + dy * 0.00022));
    }

    document.addEventListener('pointerlockchange', () => {
      if (!inMatch || touchMode) return;
      const locked = document.pointerLockElement === canvas;
      if (locked) {
        emuFreeLook = false;
        elLockPrompt.classList.add('hidden');
      } else if (!emuFreeLook) {
        mouseDown = false;
        adsZoom = false;
        elLockPrompt.classList.remove('hidden');
      }
      syncShootingModeUI();
    });

    window.addEventListener('mousemove', (e) => {
      if (!inMatch || touchMode) return;
      if (document.pointerLockElement === canvas) {
        applyLookDelta(e.movementX, e.movementY, 0.0021);
      } else if (emuFreeLook) {
        // Emulator Free-Look Shooting Mode (works even when Pointer Lock is unavailable!)
        if (lastClientMouse) {
          const dx = e.clientX - lastClientMouse.x;
          const dy = e.clientY - lastClientMouse.y;
          applyLookDelta(dx, dy, 0.0044);
        }
        lastClientMouse = { x: e.clientX, y: e.clientY };
      }
    });

    canvas.addEventListener('mousedown', (e) => {
      if (!inMatch || touchMode) return;
      if (e.button === 2) {
        adsZoom = true;
        return;
      }
      if (!shootingMode) {
        enterShootingMode();
      }
      mouseDown = true;
      fireWeapon();
    });
    window.addEventListener('mouseup', (e) => {
      if (e.button === 2) adsZoom = false;
      else mouseDown = false;
    });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    canvas.addEventListener('mouseleave', () => { lastClientMouse = null; });
    window.addEventListener('blur', () => {
      clearKeys();
      adsZoom = false;
      lastClientMouse = null;
    });

    window.addEventListener('keydown', (e) => {
      if (!inMatch) return;
      if (chatOpen) {
        if (e.key === 'Escape') {
          chatOpen = false;
          if (elChatWrap) elChatWrap.classList.add('hidden');
          blurFocus();
        } else if (e.key === 'Enter') {
          const msg = elChatInput ? elChatInput.value.trim() : '';
          if (msg && mpNet) mpNet.sendChat(msg);
          if (elChatInput) elChatInput.value = '';
          chatOpen = false;
          if (elChatWrap) elChatWrap.classList.add('hidden');
          blurFocus();
        }
        return;
      }
      if (e.key === 'Tab' && mpMode) {
        e.preventDefault();
        renderScoreboard();
        if (elSbOverlay) elSbOverlay.classList.remove('hidden');
        return;
      }
      if (e.key.toLowerCase() === 't' && mpMode) {
        e.preventDefault();
        chatOpen = true;
        clearKeys();
        if (elChatWrap) elChatWrap.classList.remove('hidden');
        if (elChatInput) { elChatInput.value = ''; elChatInput.focus(); }
        return;
      }
      if (e.key === 'F1') {
        e.preventDefault();
        toggleShootingMode();
        return;
      }
      if (e.key === 'Escape' && emuFreeLook) {
        exitShootingMode(true);
        return;
      }
      if (e.key === '[') {
        mouseSens = Math.max(0.3, Math.round((mouseSens - 0.1) * 10) / 10);
        if (elSensSlider) { elSensSlider.value = String(mouseSens); elSensVal.textContent = `${mouseSens.toFixed(1)}x`; }
        try { localStorage.setItem('ket_krunker_sens', String(mouseSens)); } catch (_) {}
        showKillPopup(`ĐỘ NHẠY: ${mouseSens.toFixed(1)}x`, false);
        return;
      }
      if (e.key === ']') {
        mouseSens = Math.min(3.0, Math.round((mouseSens + 0.1) * 10) / 10);
        if (elSensSlider) { elSensSlider.value = String(mouseSens); elSensVal.textContent = `${mouseSens.toFixed(1)}x`; }
        try { localStorage.setItem('ket_krunker_sens', String(mouseSens)); } catch (_) {}
        showKillPopup(`ĐỘ NHẠY: ${mouseSens.toFixed(1)}x`, false);
        return;
      }

      const k = e.key.toLowerCase();
      if (/^[1-3]$/.test(k)) {
        const sIdx = Number(k) - 1;
        if (sIdx < loadout.length) switchSlot(sIdx);
        return;
      }
      if (k === 'x') {
        cycleSlot(1);
        return;
      }
      if (e.code === 'Space' || ['arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        e.preventDefault();
      }
      keys[k] = true;
      if (k === 'r') triggerReload();
      if (e.code === 'Space' && grounded) {
        vel.y = 8.6;
        grounded = false;
        // Krunker bunny-hop momentum bonus!
        if (slideBoost > 0) {
          vel.x *= 1.12;
          vel.z *= 1.12;
        }
        Audio.jump();
      }
      if (k === 'shift' && grounded && slideBoost <= 0.05) {
        slideBoost = 0.52;
        const fwd = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
        vel.x += fwd.x * 5.2;
        vel.z += fwd.z * 5.2;
      }
    });
    window.addEventListener('keyup', (e) => {
      if (e.key === 'Tab' && mpMode && elSbOverlay) {
        elSbOverlay.classList.add('hidden');
      }
      keys[e.key.toLowerCase()] = false;
    });

    if (elInviteBtn) {
      elInviteBtn.addEventListener('click', () => {
        blurFocus();
        if (!mpRoomInfo) return;
        exitShootingMode(false);
        const res = window.KNet.copyInvite(mpRoomInfo.roomCode);
        showKillPopup(`📋 ĐÃ COPY LINK PHÒNG ${res.code}!`, false);
        pushSystemNotice(`🔗 Đã copy link mời: ${res.url}`);
        if (engineHooks && engineHooks.openInviteModal) {
          engineHooks.openInviteModal(mpRoomInfo.roomCode, true);
        }
      });
    }
    if (elSbBtn) {
      elSbBtn.addEventListener('click', () => {
        blurFocus();
        if (!elSbOverlay) return;
        renderScoreboard();
        elSbOverlay.classList.toggle('hidden');
      });
    }

    // ===== MOBILE MULTI-TOUCH JOYSTICK & AIM/ACTION HANDLERS =====
    function updateJoyFromPoint(clientX, clientY) {
      const rect = elJoyBase.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const maxR = rect.width * 0.42;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const d = Math.hypot(dx, dy);
      if (d > maxR) { dx = (dx / d) * maxR; dy = (dy / d) * maxR; }
      joyVec.x = dx / maxR;
      joyVec.y = dy / maxR;
      elJoyKnob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    }
    function resetJoy() {
      joyTouchId = null;
      joyVec = { x: 0, y: 0 };
      elJoyKnob.style.transform = 'translate(0px, 0px)';
    }
    elJoyZone.addEventListener('pointerdown', (e) => {
      if (!inMatch) return;
      e.preventDefault();
      joyTouchId = e.pointerId;
      elJoyZone.setPointerCapture(e.pointerId);
      updateJoyFromPoint(e.clientX, e.clientY);
    });
    elJoyZone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== joyTouchId) return;
      e.preventDefault();
      updateJoyFromPoint(e.clientX, e.clientY);
    });
    elJoyZone.addEventListener('pointerup', (e) => { if (e.pointerId === joyTouchId) resetJoy(); });
    elJoyZone.addEventListener('pointercancel', (e) => { if (e.pointerId === joyTouchId) resetJoy(); });

    elLookZone.addEventListener('pointerdown', (e) => {
      if (!inMatch) return;
      e.preventDefault();
      lookTouchId = e.pointerId;
      lookPrev = { x: e.clientX, y: e.clientY };
      elLookZone.setPointerCapture(e.pointerId);
    });
    elLookZone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== lookTouchId || !inMatch) return;
      e.preventDefault();
      applyLookDelta(e.clientX - lookPrev.x, e.clientY - lookPrev.y, 0.0052);
      lookPrev = { x: e.clientX, y: e.clientY };
    });
    elLookZone.addEventListener('pointerup', (e) => { if (e.pointerId === lookTouchId) lookTouchId = null; });
    elLookZone.addEventListener('pointercancel', (e) => { if (e.pointerId === lookTouchId) lookTouchId = null; });

    elMobFire.addEventListener('pointerdown', (e) => {
      if (!inMatch) return;
      e.preventDefault();
      fireTouchId = e.pointerId;
      firePrev = { x: e.clientX, y: e.clientY };
      elMobFire.setPointerCapture(e.pointerId);
      elMobFire.classList.add('active');
      touchFiring = true;
      fireWeapon();
    });
    elMobFire.addEventListener('pointermove', (e) => {
      if (e.pointerId !== fireTouchId || !inMatch) return;
      e.preventDefault();
      applyLookDelta(e.clientX - firePrev.x, e.clientY - firePrev.y, 0.0044);
      firePrev = { x: e.clientX, y: e.clientY };
    });
    const endFire = (e) => {
      if (e.pointerId !== fireTouchId) return;
      fireTouchId = null;
      touchFiring = false;
      elMobFire.classList.remove('active');
    };
    elMobFire.addEventListener('pointerup', endFire);
    elMobFire.addEventListener('pointercancel', endFire);

    elMobJump.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (inMatch && grounded) { vel.y = 8.6; grounded = false; Audio.jump(); }
    });
    elMobSlide.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (inMatch && grounded) {
        slideBoost = 0.52;
        const fwd = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
        vel.x += fwd.x * 5.2;
        vel.z += fwd.z * 5.2;
      }
    });
    elMobScope.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (!inMatch) return;
      adsZoom = !adsZoom;
      elMobScope.classList.toggle('active', adsZoom);
    });
    elMobReload.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (inMatch) triggerReload();
    });
    if (elMobSwap) {
      elMobSwap.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (inMatch) cycleSlot(1);
      });
    }
    window.addEventListener('wheel', (e) => {
      if (!inMatch || touchMode || loadout.length <= 1) return;
      const now = performance.now();
      if (now - lastWheelSwap < 120) return;
      lastWheelSwap = now;
      cycleSlot(e.deltaY > 0 ? 1 : -1);
    }, { passive: true });

    document.getElementById('btn-resume-lock').addEventListener('click', enterShootingMode);
    document.getElementById('btn-pause').addEventListener('click', () => exitShootingMode(true));
    document.getElementById('btn-quit-match').addEventListener('click', endMatch);

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    /* ==================== SILKY 60-120FPS PHYSICS & RENDER LOOP ==================== */
    let lastTs = performance.now();
    let bobPhase = 0;
    let fpsFrames = 0;
    let fpsLast = performance.now();

    function tick(ts) {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      // Live FPS meter
      fpsFrames += 1;
      if (ts - fpsLast >= 500) {
        const fps = Math.round((fpsFrames * 1000) / (ts - fpsLast));
        if (elFpsPill) elFpsPill.textContent = `${fps} FPS`;
        fpsFrames = 0;
        fpsLast = ts;
      }

      // Gently drift voxel clouds & dust
      for (const cl of clouds) {
        cl.position.x += 0.65 * dt;
        if (cl.position.x > 65) cl.position.x = -65;
      }
      dustPts.rotation.y += 0.012 * dt;

      if (!inMatch) {
        const t = ts * 0.00018;
        camera.fov = 70;
        camera.updateProjectionMatrix();
        camera.position.set(Math.cos(t) * 25, 11.8, Math.sin(t) * 25);
        camera.lookAt(0, 2.2, 0);
        gunGroup.visible = false;
        renderer.render(scene, camera);
        requestAnimationFrame(tick);
        return;
      }

      gunGroup.visible = !(adsZoom && curWeapon.scope);
      elScope.classList.toggle('hidden', !(adsZoom && curWeapon.scope));
      elCrosshair.classList.toggle('hidden', adsZoom && curWeapon.scope);

      // Match timer (Host is authoritative in PvP!)
      if (!mpMode || (mpRoomInfo && mpRoomInfo.isHost)) {
        matchTimeLeft -= dt;
        if (mpMode && mpNet) mpNet.setHostTimer(matchTimeLeft);
        if (matchTimeLeft <= 0) {
          endMatch();
          requestAnimationFrame(tick);
          return;
        }
      }

      // PvP Respawn Countdown
      const isDead = mpMode && ts < mpDeadUntil;
      if (mpMode && mpDeadUntil > 0 && ts >= mpDeadUntil) {
        mpDeadUntil = 0;
        hp = maxHp;
        slotAmmo = loadout.map((w) => w.ammo);
        ammo = curWeapon.ammo;
        reloading = false;
        mpMyWord = nextBatchWord();
        const sp = pickSafestSpawn();
        pos.set(sp[0], 1.75, sp[2]);
        vel.set(0, 0, 0);
        yaw = Math.atan2(sp[0], sp[2]);
        if (elRespawnBanner) elRespawnBanner.classList.add('hidden');
        if (mpNet) {
          mpNet.sendLocalState({
            x: pos.x, y: pos.y, z: pos.z, yaw, pitch,
            crouch: false, moving: false, alive: true,
            word: mpMyWord, clsId: curWeapon.id
          });
        }
      }

      if (reloading && ts >= reloadEnd) {
        reloading = false;
        ammo = curWeapon.ammo;
        slotAmmo[activeSlot] = ammo;
      }

      if (!isDead && (mouseDown || touchFiring) && curWeapon.auto) {
        fireWeapon();
      }

      // Edge auto-turn in Emulator Free-Look Mode when cursor reaches left/right edge of screen
      if (emuFreeLook && lastClientMouse) {
        const edge = 48;
        if (lastClientMouse.x < edge) yaw += 2.6 * dt;
        else if (lastClientMouse.x > window.innerWidth - edge) yaw -= 2.6 * dt;
      }
      if (keys['arrowleft'] || keys['q']) yaw += 2.3 * dt;
      if (keys['arrowright'] || keys['e']) yaw -= 2.3 * dt;

      // ===== SMOOTH QUAKELIKE ACCELERATION + FRICTION + WALL SLIDING =====
      const fwd = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
      const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
      const wish = new THREE.Vector3();
      let strafeInput = 0;
      if (keys['w'] || keys['arrowup']) wish.add(fwd);
      if (keys['s'] || keys['arrowdown']) wish.sub(fwd);
      if (keys['d']) { wish.add(right); strafeInput += 1; }
      if (keys['a']) { wish.sub(right); strafeInput -= 1; }
      if (Math.hypot(joyVec.x, joyVec.y) > 0.1) {
        wish.addScaledVector(fwd, -joyVec.y);
        wish.addScaledVector(right, joyVec.x);
        strafeInput += joyVec.x;
      }
      const wishMag = Math.min(1, wish.length());
      if (wishMag > 0.001) wish.normalize();

      const maxSpeed = matchCls.speed * (slideBoost > 0 ? 1.42 : 1.0) * (adsZoom ? 0.62 : 1.0);
      if (grounded) {
        // Smooth exponential ground friction (lower during slide for silky Slide-Hop!)
        const friction = slideBoost > 0 ? 3.2 : 10.2;
        const drop = Math.exp(-friction * dt);
        vel.x *= drop;
        vel.z *= drop;
        const accel = (slideBoost > 0 ? 38 : 72) * wishMag;
        vel.x += wish.x * accel * dt;
        vel.z += wish.z * accel * dt;
        const curSp = Math.hypot(vel.x, vel.z);
        if (curSp > maxSpeed) {
          const clamp = (maxSpeed + (curSp - maxSpeed) * Math.exp(-6 * dt)) / curSp;
          vel.x *= clamp;
          vel.z *= clamp;
        }
      } else {
        // Smooth air-strafe control
        const airAccel = 24 * wishMag;
        vel.x += wish.x * airAccel * dt;
        vel.z += wish.z * airAccel * dt;
        const curSp = Math.hypot(vel.x, vel.z);
        if (curSp > maxSpeed * 1.18) {
          vel.x = (vel.x / curSp) * maxSpeed * 1.18;
          vel.z = (vel.z / curSp) * maxSpeed * 1.18;
        }
      }

      if (slideBoost > 0) slideBoost = Math.max(0, slideBoost - dt);

      // Smooth axis-separated wall-sliding collision (never snags!)
      const nx = pos.x + vel.x * dt;
      if (!collidesXZ(nx, pos.z)) pos.x = nx;
      else vel.x = 0;
      const nz = pos.z + vel.z * dt;
      if (!collidesXZ(pos.x, nz)) pos.z = nz;
      else vel.z = 0;

      // Gravity, smooth landing dip & crouch slide eye height
      const wasGrounded = grounded;
      vel.y -= 23.5 * dt;
      pos.y += vel.y * dt;
      const targetEye = slideBoost > 0 ? 1.2 : 1.75;
      curEyeH += (targetEye - curEyeH) * Math.min(1, dt * 15);
      if (pos.y <= curEyeH) {
        if (!wasGrounded && vel.y < -4) landDip = -0.14;
        pos.y = curEyeH;
        vel.y = 0;
        grounded = true;
      }
      landDip += (0 - landDip) * Math.min(1, dt * 14);

      const hSpeed = Math.hypot(vel.x, vel.z);
      if (grounded && hSpeed > 0.6) bobPhase += dt * (slideBoost > 0 ? 5 : 4.5 + hSpeed * 0.65);

      // Smooth Strafe Bank Tilt & Dynamic Speed FOV
      targetRoll = -strafeInput * (adsZoom ? 0.008 : 0.024);
      curRoll += (targetRoll - curRoll) * Math.min(1, dt * 11);

      if (!mpMode && hp < maxHp && ts - lastHurtTs > 4000) {
        hp = Math.min(maxHp, hp + 14 * dt);
      }

      const speedFovBoost = Math.min(6, Math.max(0, (hSpeed - 10) * 0.7));
      const targetFov = adsZoom ? matchCls.fovZoom : 78 + speedFovBoost;
      camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 14);
      camera.updateProjectionMatrix();
      camera.position.set(pos.x, pos.y + landDip + Math.sin(bobPhase * 2) * (grounded ? 0.022 * Math.min(1, hSpeed / 10) : 0), pos.z);
      camera.rotation.order = 'YXZ';
      camera.rotation.y = yaw;
      camera.rotation.x = pitch + recoilKick * 0.16;
      camera.rotation.z = curRoll;

      // Silky Spring Gun Sway & Recoil
      recoilKick = Math.max(0, recoilKick - dt * 1.55);
      swayX *= Math.exp(-12 * dt);
      swayY *= Math.exp(-12 * dt);
      const bobX = grounded ? Math.cos(bobPhase) * 0.012 * Math.min(1, hSpeed / 10) : 0;
      const bobY = grounded ? Math.abs(Math.sin(bobPhase)) * 0.015 * Math.min(1, hSpeed / 10) : 0;
      const targetX = (adsZoom ? 0.0 : 0.32) + swayX + bobX;
      const targetY = (reloading ? -0.54 : adsZoom ? -0.17 : -0.27) + swayY - bobY + landDip * 0.35;
      gunGroup.position.x += (targetX - gunGroup.position.x) * Math.min(1, dt * 18);
      gunGroup.position.y += (targetY - gunGroup.position.y) * Math.min(1, dt * 18);
      gunGroup.position.z = -0.44 + recoilKick * 0.52;
      gunGroup.rotation.x = recoilKick * 0.45 + (reloading ? -0.45 : 0);

      if (muzzleFlash) {
        flashAlpha = Math.max(0, flashAlpha - dt * 15);
        muzzleFlash.userData.mat.opacity = flashAlpha;
        muzzleFlash.rotation.z += 0.5;
        const s = 0.72 + flashAlpha * 0.55;
        muzzleFlash.scale.set(s, s, s);
      }
      muzzleLight.intensity = Math.max(0, muzzleLight.intensity - dt * 44);

      // Broadcast local state at ~28Hz in PvP mode
      if (mpMode && mpNet && ts - mpLastSendTs >= 35) {
        mpLastSendTs = ts;
        mpNet.sendLocalState({
          x: pos.x,
          y: pos.y,
          z: pos.z,
          yaw,
          pitch,
          crouch: slideBoost > 0,
          moving: hSpeed > 0.7,
          alive: !isDead,
          word: mpMyWord,
          clsId: matchCls.id
        });
      }

      // Interpolate Remote PvP Players smoothly at 60fps!
      const interp = 1 - Math.exp(-18 * dt);
      for (const rp of remotePlayers.values()) {
        if (!rp.alive) continue;
        rp.curPos.lerp(rp.targetPos, interp);
        rp.group.position.copy(rp.curPos);
        let dyaw = rp.targetYaw - rp.curYaw;
        while (dyaw > Math.PI) dyaw -= Math.PI * 2;
        while (dyaw < -Math.PI) dyaw += Math.PI * 2;
        rp.curYaw += dyaw * interp;
        rp.group.rotation.y = rp.curYaw;
        rp.group.scale.y = rp.crouch ? 0.74 : 1.0;

        if (rp.moving) {
          const sw = Math.sin(ts * 0.011) * 0.52;
          rp.legL.rotation.x = sw;
          rp.legR.rotation.x = -sw;
        } else {
          rp.legL.rotation.x *= 0.85;
          rp.legR.rotation.x *= 0.85;
        }
        if (rp.hitFlash > 0) {
          rp.hitFlash -= dt;
          rp.torsoMat.emissive.setHex(rp.hitFlash > 0 ? 0xFFFFFF : 0x000000);
          rp.torsoMat.emissiveIntensity = rp.hitFlash > 0 ? 0.8 : 0;
        }
      }

      // Update Bots (only in Solo or optional warmup when 1 player in PvP room)
      const botsActive = !mpMode || (mpFillBots && remotePlayers.size === 0);
      for (const b of bots) {
        if (!botsActive) continue;
        if (!b.alive) {
          if (ts >= b.respawnAt) {
            const sp = SPAWNS[Math.floor(Math.random() * SPAWNS.length)];
            b.group.position.set(sp[0], 0, sp[2]);
            b.hp = 100;
            b.hitFlash = 0;
            b.torsoMat.emissive.setHex(0x000000);
            b.torsoMat.emissiveIntensity = 0;
            b.word = nextBatchWord();
            updateWordSprite(b.sprite, b.word.w, 1);
            b.alive = true;
            b.group.visible = true;
            b.fireAt = ts + 2200;
          }
          continue;
        }
        if (b.hitFlash > 0) {
          b.hitFlash -= dt;
          b.torsoMat.emissive.setHex(b.hitFlash > 0 ? 0xFFFFFF : 0x000000);
          b.torsoMat.emissiveIntensity = b.hitFlash > 0 ? 0.75 : 0;
        }
        if (ts >= b.changeDirAt) {
          b.dir = Math.random() * Math.PI * 2;
          b.changeDirAt = ts + 1400 + Math.random() * 1800;
        }
        const bsp = 4.6;
        const bx = b.group.position.x + Math.sin(b.dir) * bsp * dt;
        const bz = b.group.position.z + Math.cos(b.dir) * bsp * dt;
        if (!collidesXZ(bx, bz, 0.7)) {
          b.group.position.x = bx;
          b.group.position.z = bz;
        } else {
          b.dir += Math.PI * 0.65;
        }
        const dx = pos.x - b.group.position.x;
        const dz = pos.z - b.group.position.z;
        const dPlayer = Math.hypot(dx, dz);
        b.group.rotation.y = Math.atan2(dx, dz);
        const swing = Math.sin(ts * 0.009 + b.idx) * 0.45;
        b.legL.rotation.x = swing;
        b.legR.rotation.x = -swing;

        if (dPlayer < 24 && ts >= b.fireAt) {
          b.fireAt = ts + 2100 + Math.random() * 1400;
          const bOrigin = new THREE.Vector3(b.group.position.x, 1.35, b.group.position.z);
          const toP = pos.clone().sub(bOrigin).normalize();
          raycaster.set(bOrigin, toP);
          const wh = raycaster.intersectObjects(worldMeshes, false);
          if (!wh.length || wh[0].distance > dPlayer) {
            spawnTracer(bOrigin, pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.8, -0.3, (Math.random() - 0.5) * 0.8)), 0xEF4444);
            if (Math.random() < 0.34) {
              hp -= 14;
              lastHurtTs = ts;
              Audio.hurt();
              triggerDamageArc(b.group.position.x, b.group.position.z);
              elDmgFlash.style.opacity = '0.9';
              setTimeout(() => { elDmgFlash.style.opacity = '0'; }, 160);
              if (hp <= 0) {
                b.kills += 1;
                streak = 0;
                hp = maxHp;
                slotAmmo = loadout.map((w) => w.ammo);
                ammo = curWeapon.ammo;
                const sp = SPAWNS[Math.floor(Math.random() * SPAWNS.length)];
                pos.set(sp[0], 1.75, sp[2]);
                vel.set(0, 0, 0);
                pushKill(`${b.name} ▸ [YOU] (Hồi sinh!)`, false, null);
              }
            }
          }
        }
      }

      // FX updates (properly dispose tracer geometries/materials to avoid GPU memory leak!)
      for (let i = tracers.length - 1; i >= 0; i--) {
        tracers[i].life -= dt;
        if (tracers[i].life <= 0) {
          const ln = tracers[i].line;
          scene.remove(ln);
          ln.geometry.dispose();
          ln.material.dispose();
          tracers.splice(i, 1);
        }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.mesh.position.addScaledVector(s.vel, dt);
        s.vel.y -= 17 * dt;
        s.life -= dt;
        if (s.life <= 0) { scene.remove(s.mesh); sparks.splice(i, 1); }
      }
      for (let i = shells.length - 1; i >= 0; i--) {
        const shl = shells[i];
        shl.mesh.position.addScaledVector(shl.vel, dt);
        shl.mesh.rotation.x += 12 * dt;
        shl.mesh.rotation.z += 9 * dt;
        shl.vel.y -= 14 * dt;
        shl.life -= dt;
        if (shl.life <= 0) { scene.remove(shl.mesh); shells.splice(i, 1); }
      }
      for (let i = gunSmokes.length - 1; i >= 0; i--) {
        const sm = gunSmokes[i];
        sm.sprite.position.addScaledVector(sm.vel, dt);
        sm.life -= dt;
        const p = Math.max(0, sm.life / sm.maxLife);
        sm.sprite.material.opacity = p * 0.42;
        const sc = 0.28 + (1 - p) * 0.55;
        sm.sprite.scale.set(sc, sc, 1);
        if (sm.life <= 0) {
          scene.remove(sm.sprite);
          sm.sprite.material.dispose();
          gunSmokes.splice(i, 1);
        }
      }

      syncHud();
      drawRadar();
      renderer.render(scene, camera);
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
    return {
      startMatch,
      endMatch,
      onNetPlayers,
      onNetShot,
      onNetDamaged,
      onNetKill,
      onNetTimer,
      // Expose safe read-only state hook for verification
      getMatchDebug: () => ({
        inMatch,
        gateMode,
        activeSlot,
        weaponId: curWeapon.id,
        weaponName: curWeapon.name,
        ammo,
        slotAmmo: slotAmmo.slice(),
        loadoutIds: loadout.map((w) => w.id)
      }),
      pushSystemNotice,
      pushChat
    };
  }

  window.KFps3D = { initEngine };
})();
