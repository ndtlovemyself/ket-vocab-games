(function () {
  const Store = window.KStore;
  const Audio = window.KAudio;

  const BOT_TAGS = ['Guest_42', 'Guest_89', 'KrukPro', 'SniperVN', 'SlideHop', 'BurgKing'];

  function makeVoxelTex(kind) {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const g = c.getContext('2d');
    if (kind === 'sand') {
      g.fillStyle = '#DFC38D';
      g.fillRect(0, 0, 64, 64);
      g.fillStyle = '#D2B277';
      for (let i = 0; i < 40; i++) g.fillRect((i * 19) % 60, (i * 29) % 60, 4, 4);
      g.strokeStyle = 'rgba(130, 98, 52, 0.25)';
      g.lineWidth = 2;
      g.strokeRect(1, 1, 62, 62);
    } else if (kind === 'wall') {
      g.fillStyle = '#C9A46C';
      g.fillRect(0, 0, 64, 64);
      g.strokeStyle = '#9D7B47';
      g.lineWidth = 2;
      g.strokeRect(1, 1, 62, 30);
      g.strokeRect(1, 33, 30, 30);
      g.strokeRect(33, 33, 30, 30);
      g.fillStyle = 'rgba(255,255,255,0.08)';
      g.fillRect(2, 2, 60, 8);
    } else if (kind === 'crate') {
      g.fillStyle = '#A46A39';
      g.fillRect(0, 0, 64, 64);
      g.strokeStyle = '#5F3818';
      g.lineWidth = 6;
      g.strokeRect(3, 3, 58, 58);
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(6, 6); g.lineTo(58, 58);
      g.moveTo(58, 6); g.lineTo(6, 58);
      g.stroke();
      g.strokeStyle = '#7A4A21';
      g.lineWidth = 2;
      g.strokeRect(10, 10, 44, 44);
    } else {
      g.fillStyle = '#8B96A5';
      g.fillRect(0, 0, 64, 64);
      g.strokeStyle = '#64748B';
      g.lineWidth = 2;
      g.strokeRect(1, 1, 62, 62);
      g.fillStyle = 'rgba(255,255,255,0.08)';
      g.fillRect(4, 4, 56, 12);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  function makeWordSprite(wordText, hpPct = 1) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 84;
    const g = c.getContext('2d');
    g.clearRect(0, 0, 256, 84);
    // Pill background
    g.fillStyle = 'rgba(15, 23, 42, 0.88)';
    g.fillRect(10, 8, 236, 46);
    g.strokeStyle = '#FACC15';
    g.lineWidth = 3;
    g.strokeRect(10, 8, 236, 46);
    // English word
    g.fillStyle = '#FEF08A';
    g.font = '800 28px "Be Vietnam Pro", Arial, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(wordText.slice(0, 16), 128, 32);
    // HP bar
    g.fillStyle = '#1E293B';
    g.fillRect(36, 62, 184, 12);
    g.fillStyle = hpPct > 0.45 ? '#22C55E' : '#EF4444';
    g.fillRect(36, 62, Math.max(0, Math.round(184 * hpPct)), 12);
    const tex = new THREE.CanvasTexture(c);
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sp = new THREE.Sprite(mat);
    sp.scale.set(2.8, 0.92, 1);
    sp.userData.canvas = c;
    sp.userData.tex = tex;
    return sp;
  }

  function updateWordSprite(sp, wordText, hpPct) {
    const c = sp.userData.canvas;
    const g = c.getContext('2d');
    g.clearRect(0, 0, 256, 84);
    g.fillStyle = 'rgba(15, 23, 42, 0.88)';
    g.fillRect(10, 8, 236, 46);
    g.strokeStyle = '#FACC15';
    g.lineWidth = 3;
    g.strokeRect(10, 8, 236, 46);
    g.fillStyle = '#FEF08A';
    g.font = '800 28px "Be Vietnam Pro", Arial, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(wordText.slice(0, 16), 128, 32);
    g.fillStyle = '#1E293B';
    g.fillRect(36, 62, 184, 12);
    g.fillStyle = hpPct > 0.45 ? '#22C55E' : '#EF4444';
    g.fillRect(36, 62, Math.max(0, Math.round(184 * hpPct)), 12);
    sp.userData.tex.needsUpdate = true;
  }

  function initEngine() {
    const canvas = document.getElementById('fps-canvas');
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x82CCF5);
    scene.fog = new THREE.Fog(0xA6D9F7, 36, 88);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 140);
    scene.add(camera);

    // Lighting
    const hemi = new THREE.HemisphereLight(0xFFFFFF, 0x8C6D46, 0.92);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xFFF3D6, 0.95);
    sun.position.set(28, 46, 22);
    scene.add(sun);

    const texSand = makeVoxelTex('sand');
    texSand.repeat.set(24, 24);
    const texWall = makeVoxelTex('wall');
    const texCrate = makeVoxelTex('crate');
    const texStone = makeVoxelTex('stone');

    // Ground
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(66, 66),
      new THREE.MeshLambertMaterial({ map: texSand })
    );
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    const colliders = [];
    const worldMeshes = [];

    function addBox(x, y, z, w, h, d, tex, repX = 1, repY = 1) {
      let mat;
      if (tex) {
        const t = tex.clone();
        t.needsUpdate = true;
        t.repeat.set(repX, repY);
        mat = new THREE.MeshLambertMaterial({ map: t });
      } else {
        mat = new THREE.MeshLambertMaterial({ color: 0xC8A56E });
      }
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      scene.add(m);
      worldMeshes.push(m);
      colliders.push({
        minX: x - w / 2, maxX: x + w / 2,
        minY: y - h / 2, maxY: y + h / 2,
        minZ: z - d / 2, maxZ: z + d / 2
      });
      return m;
    }

    // Perimeter sandstone arena walls (64x64)
    addBox(0, 3.5, -32, 66, 7, 2, texWall, 18, 2);
    addBox(0, 3.5, 32, 66, 7, 2, texWall, 18, 2);
    addBox(-32, 3.5, 0, 2, 7, 66, texWall, 18, 2);
    addBox(32, 3.5, 0, 2, 7, 66, texWall, 18, 2);

    // Central Sandstorm Crates & Courtyard Cover
    addBox(0, 1.2, 0, 2.4, 2.4, 2.4, texCrate);
    addBox(2.5, 1.2, 0.4, 2.4, 2.4, 2.4, texCrate);
    addBox(1.1, 3.4, 0.1, 2.0, 2.0, 2.0, texCrate);

    // 4 Corner Tactical Walls & Archways
    addBox(-13, 2.5, -12, 9, 5, 1.8, texWall, 3, 2);
    addBox(13, 2.5, -12, 9, 5, 1.8, texWall, 3, 2);
    addBox(-13, 2.5, 12, 9, 5, 1.8, texWall, 3, 2);
    addBox(13, 2.5, 12, 9, 5, 1.8, texWall, 3, 2);

    // Flanking Crates & Concrete Pillars
    addBox(-20, 1.25, 0, 2.5, 2.5, 2.5, texCrate);
    addBox(-20, 1.25, 2.8, 2.5, 2.5, 2.5, texCrate);
    addBox(20, 1.25, -1, 2.5, 2.5, 2.5, texCrate);
    addBox(20, 3.5, -1, 2.2, 2.2, 2.2, texCrate);

    // North & South Concrete Sniper Towers
    addBox(0, 2.0, -23, 10, 4, 6, texStone, 3, 1);
    addBox(0, 2.0, 23, 10, 4, 6, texStone, 3, 1);
    // Arch bridge columns
    addBox(-7, 3.5, 0, 2.2, 7, 2.2, texStone, 1, 3);
    addBox(7, 3.5, 0, 2.2, 7, 2.2, texStone, 1, 3);
    addBox(0, 6.2, 0, 16.5, 1.4, 2.4, texStone, 5, 1);

    // Side cover boxes
    addBox(-10, 1.2, 21, 2.4, 2.4, 2.4, texCrate);
    addBox(10, 1.2, -21, 2.4, 2.4, 2.4, texCrate);
    addBox(-22, 2.2, -20, 5, 4.4, 5, texWall, 2, 2);
    addBox(22, 2.2, 20, 5, 4.4, 5, texWall, 2, 2);

    // First-person 3D Voxel Gun Viewmodel attached to camera
    const gunGroup = new THREE.Group();
    camera.add(gunGroup);
    let muzzleFlash = null;

    function buildGunModel(clsId) {
      while (gunGroup.children.length) gunGroup.remove(gunGroup.children[0]);
      const bodyCol = clsId === 'hunter' ? 0x365314 : clsId === 'smg' ? 0x0EA5E9 : clsId === 'vince' ? 0x991B1B : 0x334155;
      const accentCol = clsId === 'triggerman' ? 0xB45309 : 0xFACC15;
      const len = clsId === 'hunter' ? 1.15 : clsId === 'smg' ? 0.62 : 0.88;

      const receiver = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.16, len * 0.65),
        new THREE.MeshLambertMaterial({ color: bodyCol })
      );
      receiver.position.set(0, 0, -len * 0.25);
      gunGroup.add(receiver);

      const barrel = new THREE.Mesh(
        new THREE.BoxGeometry(0.07, 0.07, len * 0.6),
        new THREE.MeshLambertMaterial({ color: 0x1E293B })
      );
      barrel.position.set(0, 0.03, -len * 0.72);
      gunGroup.add(barrel);

      const mag = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.22, 0.12),
        new THREE.MeshLambertMaterial({ color: accentCol })
      );
      mag.position.set(0, -0.15, -0.25);
      mag.rotation.x = 0.2;
      gunGroup.add(mag);

      if (clsId === 'hunter') {
        const scope = new THREE.Mesh(
          new THREE.BoxGeometry(0.075, 0.075, 0.38),
          new THREE.MeshLambertMaterial({ color: 0x0F172A })
        );
        scope.position.set(0, 0.13, -0.26);
        gunGroup.add(scope);
      }

      muzzleFlash = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.18, 0.18),
        new THREE.MeshBasicMaterial({ color: 0xFDE047, transparent: true, opacity: 0 })
      );
      muzzleFlash.position.set(0, 0.03, -len * 1.05);
      gunGroup.add(muzzleFlash);

      gunGroup.position.set(0.32, -0.28, -0.42);
    }

    // Spawn Points around Sandstorm
    const SPAWNS = [
      [-24, 0, -24], [24, 0, -24], [-24, 0, 24], [24, 0, 24],
      [-24, 0, 0], [24, 0, 0], [0, 0, -14], [0, 0, 14],
      [-14, 0, -22], [14, 0, 22], [-16, 0, 4], [16, 0, -4]
    ];

    function collidesXZ(x, z, r = 0.65) {
      if (Math.abs(x) > 30.2 || Math.abs(z) > 30.2) return true;
      for (const c of colliders) {
        if (c.minY > 1.8) continue; // Walk under arch bridge!
        if (x + r > c.minX && x - r < c.maxX && z + r > c.minZ && z - r < c.maxZ) return true;
      }
      return false;
    }

    // Match State
    let inMatch = false;
    let matchWords = [];
    let wordCursor = 0;
    let matchCls = Store.getClass();
    let matchCallbacks = null;
    let matchTimeLeft = 120;
    let hp = 100;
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

    const pos = new THREE.Vector3(0, 1.75, 16);
    const vel = new THREE.Vector3();
    let yaw = 0;
    let pitch = 0;
    let grounded = true;
    let slideBoost = 0;

    const keys = {};
    let mouseDown = false;
    let dragLook = false;
    let lastDrag = { x: 0, y: 0 };

    // Mobile multi-touch state
    let touchMode = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (window.innerWidth <= 900);
    let joyVec = { x: 0, y: 0 };
    let joyTouchId = null;
    let lookTouchId = null;
    let lookPrev = { x: 0, y: 0 };
    let fireTouchId = null;
    let firePrev = { x: 0, y: 0 };
    let touchFiring = false;

    // 3D Enemies & FX
    const bots = [];
    const tracers = [];
    const sparks = [];
    const raycaster = new THREE.Raycaster();

    function nextBatchWord() {
      if (!matchWords.length) return Store.DATA.words[0];
      const w = matchWords[wordCursor % matchWords.length];
      wordCursor += 1;
      return w;
    }

    function createBot(idx) {
      const grp = new THREE.Group();
      const headMat = new THREE.MeshLambertMaterial({ color: 0xFCD9A8 });
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.62, 0.62), headMat);
      head.position.y = 1.65;
      head.userData = { botIdx: idx, isHead: true };
      grp.add(head);

      // Red Krunker headband
      const band = new THREE.Mesh(
        new THREE.BoxGeometry(0.66, 0.14, 0.66),
        new THREE.MeshLambertMaterial({ color: 0xEF4444 })
      );
      band.position.y = 1.76;
      band.userData = { botIdx: idx, isHead: true };
      grp.add(band);

      const torso = new THREE.Mesh(
        new THREE.BoxGeometry(0.84, 0.92, 0.46),
        new THREE.MeshLambertMaterial({ color: 0xDC2626 })
      );
      torso.position.y = 0.92;
      torso.userData = { botIdx: idx, isHead: false };
      grp.add(torso);

      const legL = new THREE.Mesh(
        new THREE.BoxGeometry(0.34, 0.72, 0.36),
        new THREE.MeshLambertMaterial({ color: 0x1E293B })
      );
      legL.position.set(-0.22, 0.36, 0);
      legL.userData = { botIdx: idx, isHead: false };
      grp.add(legL);

      const legR = legL.clone();
      legR.position.set(0.22, 0.36, 0);
      legR.userData = { botIdx: idx, isHead: false };
      grp.add(legR);

      const gun = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.14, 0.75),
        new THREE.MeshLambertMaterial({ color: 0x0F172A })
      );
      gun.position.set(0.45, 1.05, 0.35);
      grp.add(gun);

      const wObj = nextBatchWord();
      const sprite = makeWordSprite(wObj.w, 1);
      sprite.position.y = 2.55;
      grp.add(sprite);

      scene.add(grp);
      const sp = SPAWNS[(idx * 2) % SPAWNS.length];
      grp.position.set(sp[0], 0, sp[2]);

      return {
        idx,
        name: BOT_TAGS[idx % BOT_TAGS.length],
        group: grp,
        head,
        torso,
        legL,
        legR,
        sprite,
        word: wObj,
        hp: 100,
        alive: true,
        respawnAt: 0,
        kills: 0,
        dir: Math.random() * Math.PI * 2,
        changeDirAt: 0,
        fireAt: performance.now() + 2500 + idx * 600
      };
    }

    function clearBots() {
      for (const b of bots) scene.remove(b.group);
      bots.length = 0;
    }

    function spawnTracer(p1, p2, col) {
      const geo = new THREE.BufferGeometry().setFromPoints([p1, p2]);
      const mat = new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.9 });
      const line = new THREE.Line(geo, mat);
      scene.add(line);
      tracers.push({ line, life: 0.09 });
    }

    function spawnSparks(pt, col, count = 10) {
      for (let i = 0; i < count; i++) {
        const m = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, 0.12, 0.12),
          new THREE.MeshBasicMaterial({ color: col })
        );
        m.position.copy(pt);
        scene.add(m);
        sparks.push({
          mesh: m,
          vel: new THREE.Vector3((Math.random() - 0.5) * 8, 2 + Math.random() * 5, (Math.random() - 0.5) * 8),
          life: 0.35 + Math.random() * 0.2
        });
      }
    }

    // HUD helpers
    const elTimer = document.getElementById('k-timer');
    const elKills = document.getElementById('k-kills');
    const elHs = document.getElementById('k-hs');
    const elScore = document.getElementById('k-score');
    const elHpNum = document.getElementById('k-hp-num');
    const elHpFill = document.getElementById('k-hp-fill');
    const elAmmo = document.getElementById('k-ammo');
    const elAmmoMax = document.getElementById('k-ammo-max');
    const elGunLbl = document.getElementById('k-gun-lbl');
    const elClass = document.getElementById('k-hud-class');
    const elCrosshair = document.getElementById('crosshair');
    const elScope = document.getElementById('sniper-scope');
    const elHit = document.getElementById('hitmarker');
    const elKillPop = document.getElementById('kill-popup');
    const elKf = document.getElementById('k-killfeed');
    const elWordFlash = document.getElementById('k-word-flash');
    const elDmgFlash = document.getElementById('dmg-flash');
    const elLockPrompt = document.getElementById('lock-prompt');
    const elFpsHud = document.getElementById('fps-hud');
    const elMobCtrl = document.getElementById('mobile-controls');
    const elTouchToggle = document.getElementById('btn-touch-toggle');
    const elJoyZone = document.getElementById('joy-zone');
    const elJoyBase = document.getElementById('joy-base');
    const elJoyKnob = document.getElementById('joy-knob');
    const elLookZone = document.getElementById('touch-look-zone');
    const elMobFire = document.getElementById('m-fire');
    const elMobScope = document.getElementById('m-scope');
    const elMobJump = document.getElementById('m-jump');
    const elMobSlide = document.getElementById('m-slide');
    const elMobReload = document.getElementById('m-reload');

    function applyTouchModeUI() {
      elMobCtrl.classList.toggle('hidden', !touchMode);
      elFpsHud.classList.toggle('touch-on', touchMode);
      if (elTouchToggle) {
        elTouchToggle.classList.toggle('yellow', touchMode);
        elTouchToggle.textContent = touchMode ? '📱 Tay cầm: BẬT' : '📱 Tay cầm';
      }
      if (touchMode && inMatch) {
        elLockPrompt.classList.add('hidden');
      }
    }
    applyTouchModeUI();
    if (elTouchToggle) {
      elTouchToggle.addEventListener('click', () => {
        touchMode = !touchMode;
        applyTouchModeUI();
      });
    }

    let hitTo = null, popTo = null, wfTo = null;

    function syncHud() {
      const m = Math.floor(Math.max(0, matchTimeLeft) / 60);
      const s = Math.floor(Math.max(0, matchTimeLeft) % 60);
      elTimer.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      elKills.textContent = String(kills);
      elHs.textContent = String(headshots);
      elScore.textContent = String(score);
      elHpNum.textContent = String(Math.max(0, Math.round(hp)));
      const hpPct = Math.max(0, Math.round((hp * 100) / matchCls.hp));
      elHpFill.style.width = hpPct + '%';
      elHpFill.classList.toggle('low', hpPct < 35);
      elAmmo.textContent = reloading ? '...' : String(ammo);
      elAmmoMax.textContent = String(matchCls.ammo);
      elGunLbl.textContent = reloading ? 'ĐANG NẠP ĐẠN...' : `${matchCls.gun} · Nạp [R]`;
      elClass.textContent = matchCls.name;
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
        elWordFlash.innerHTML = `🎯 <strong>${wordObj.w}</strong> = ${wordObj.m}<div style="font-size:0.72rem;color:#CBD5E1;margin-top:2px;">${wordObj.e.replace(/\*\*(.+?)\*\*/g, '<strong class="kw">$1</strong>')}</div>`;
        elWordFlash.classList.remove('hidden');
        if (wfTo) clearTimeout(wfTo);
        wfTo = setTimeout(() => elWordFlash.classList.add('hidden'), 3600);
        Audio.speak(wordObj.w);
      }
    }

    function triggerReload() {
      if (reloading || ammo >= matchCls.ammo) return;
      reloading = true;
      reloadEnd = performance.now() + 1050;
      Audio.reload();
      syncHud();
    }

    function fireWeapon() {
      if (!inMatch || reloading) return;
      const now = performance.now();
      if (now - lastShot < matchCls.fireMs) return;
      if (ammo <= 0) { triggerReload(); return; }

      lastShot = now;
      ammo -= 1;
      recoilKick = matchCls.id === 'hunter' ? 0.24 : matchCls.id === 'vince' ? 0.22 : 0.09;
      flashAlpha = 1.0;
      Audio.shoot(matchCls.id);

      elCrosshair.classList.add('recoil');
      setTimeout(() => elCrosshair.classList.remove('recoil'), 70);

      // Raycast from screen center
      raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
      const botMeshes = [];
      for (const b of bots) {
        if (!b.alive) continue;
        botMeshes.push(b.head, b.torso, b.legL, b.legR);
      }
      const wallHits = raycaster.intersectObjects(worldMeshes, false);
      const wallDist = wallHits.length ? wallHits[0].distance : 999;

      const enemyHits = raycaster.intersectObjects(botMeshes, false);
      const muzzleWorld = new THREE.Vector3(0.24, -0.18, -0.9).applyMatrix4(camera.matrixWorld);

      if (enemyHits.length && enemyHits[0].distance < wallDist) {
        const hit = enemyHits[0];
        const b = bots[hit.object.userData.botIdx];
        const isHs = Boolean(hit.object.userData.isHead);
        const dmg = isHs ? matchCls.hsDmg : matchCls.dmg;
        spawnTracer(muzzleWorld, hit.point, isHs ? 0xFACC15 : 0xFFFFFF);
        spawnSparks(hit.point, isHs ? 0xEF4444 : 0xFACC15, isHs ? 16 : 8);
        flashHit(isHs);
        if (isHs) Audio.headshot(); else Audio.hitmarker();

        b.hp -= dmg;
        updateWordSprite(b.sprite, b.word.w, Math.max(0, b.hp / 100));
        if (b.hp <= 0) {
          b.alive = false;
          b.group.visible = false;
          b.respawnAt = now + 2200;
          kills += 1;
          streak += 1;
          if (isHs) headshots += 1;
          const pts = isHs ? 150 : 100;
          score += pts;
          showKillPopup(isHs ? `💥 HEADSHOT! +${pts}` : `+${pts} KILL`, isHs);
          pushKill(`[YOU] ${matchCls.gun} ${isHs ? '🎯HS' : '▸'} ${b.name} (${b.word.w})`, isHs, b.word);
        }
      } else {
        const endPt = wallHits.length
          ? wallHits[0].point
          : raycaster.ray.origin.clone().add(raycaster.ray.direction.clone().multiplyScalar(55));
        spawnTracer(muzzleWorld, endPt, 0xFEF08A);
        if (wallHits.length) spawnSparks(wallHits[0].point, 0xE2E8F0, 5);
      }

      if (ammo === 0) triggerReload();
      syncHud();
    }

    function requestLock() {
      if (touchMode) {
        elLockPrompt.classList.add('hidden');
        return;
      }
      try {
        if (canvas.requestPointerLock) canvas.requestPointerLock();
      } catch (_) {}
      elLockPrompt.classList.add('hidden');
    }

    function startMatch(words30, callbacks) {
      matchWords = Store.shuffle(words30);
      wordCursor = 0;
      matchCls = Store.getClass();
      matchCallbacks = callbacks;
      matchTimeLeft = 120;
      hp = matchCls.hp;
      ammo = matchCls.ammo;
      reloading = false;
      kills = 0;
      headshots = 0;
      score = 0;
      streak = 0;
      adsZoom = false;
      pos.set(0, 1.75, 16);
      vel.set(0, 0, 0);
      yaw = 0;
      pitch = 0;

      buildGunModel(matchCls.id);
      clearBots();
      for (let i = 0; i < 6; i++) bots.push(createBot(i));

      elKf.innerHTML = '';
      elWordFlash.classList.add('hidden');
      elScope.classList.add('hidden');
      joyVec = { x: 0, y: 0 };
      touchFiring = false;
      elMobScope.classList.remove('active');
      inMatch = true;
      applyTouchModeUI();
      syncHud();
      if (!touchMode) requestLock();
    }

    function endMatch() {
      if (!inMatch) return;
      inMatch = false;
      mouseDown = false;
      touchFiring = false;
      joyVec = { x: 0, y: 0 };
      adsZoom = false;
      elMobScope.classList.remove('active');
      elScope.classList.add('hidden');
      elLockPrompt.classList.add('hidden');
      if (document.pointerLockElement === canvas && document.exitPointerLock) {
        try { document.exitPointerLock(); } catch (_) {}
      }
      const board = [
        { name: 'YOU (BẠN)', kills, hs: headshots, score, me: true },
        ...bots.map((b) => ({ name: b.name, kills: b.kills, hs: Math.floor(b.kills * 0.4), score: b.kills * 100, me: false }))
      ].sort((a, b) => b.score - a.score);
      const wordsCopy = matchWords.slice();
      clearBots();
      if (matchCallbacks) {
        matchCallbacks.onEnd({ kills, headshots, score, board, words: wordsCopy });
      }
    }

    // Input listeners
    document.addEventListener('pointerlockchange', () => {
      if (!inMatch || touchMode) return;
      const locked = document.pointerLockElement === canvas;
      elLockPrompt.classList.toggle('hidden', locked);
      if (!locked) { mouseDown = false; adsZoom = false; }
    });

    // ===== MOBILE MULTI-TOUCH JOYSTICK & AIM/ACTION HANDLERS =====
    function updateJoyFromPoint(clientX, clientY) {
      const rect = elJoyBase.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const maxR = rect.width * 0.42;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const d = Math.hypot(dx, dy);
      if (d > maxR) {
        dx = (dx / d) * maxR;
        dy = (dy / d) * maxR;
      }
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

    // Right-side 360° Touch Look Pad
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
      const sens = adsZoom ? 0.0028 : 0.0056;
      yaw -= (e.clientX - lookPrev.x) * sens;
      pitch = Math.max(-1.35, Math.min(1.35, pitch - (e.clientY - lookPrev.y) * sens));
      lookPrev = { x: e.clientX, y: e.clientY };
    });
    elLookZone.addEventListener('pointerup', (e) => { if (e.pointerId === lookTouchId) lookTouchId = null; });
    elLookZone.addEventListener('pointercancel', (e) => { if (e.pointerId === lookTouchId) lookTouchId = null; });

    // Fire Button (supports aiming while holding fire!)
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
      const sens = adsZoom ? 0.0024 : 0.0046;
      yaw -= (e.clientX - firePrev.x) * sens;
      pitch = Math.max(-1.35, Math.min(1.35, pitch - (e.clientY - firePrev.y) * sens));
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
      if (inMatch && grounded) {
        vel.y = 8.4;
        grounded = false;
        Audio.jump();
      }
    });
    elMobSlide.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (inMatch && grounded) slideBoost = 0.48;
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

    window.addEventListener('mousemove', (e) => {
      if (!inMatch) return;
      if (document.pointerLockElement === canvas) {
        const sens = adsZoom ? 0.0012 : 0.0023;
        yaw -= e.movementX * sens;
        pitch = Math.max(-1.35, Math.min(1.35, pitch - e.movementY * sens));
      } else if (dragLook) {
        const dx = e.clientX - lastDrag.x;
        const dy = e.clientY - lastDrag.y;
        lastDrag = { x: e.clientX, y: e.clientY };
        yaw -= dx * 0.005;
        pitch = Math.max(-1.35, Math.min(1.35, pitch - dy * 0.005));
      }
    });

    canvas.addEventListener('mousedown', (e) => {
      if (!inMatch) return;
      if (e.button === 2) {
        adsZoom = true;
        return;
      }
      if (document.pointerLockElement !== canvas) {
        requestLock();
        dragLook = true;
        lastDrag = { x: e.clientX, y: e.clientY };
      }
      mouseDown = true;
      fireWeapon();
    });
    window.addEventListener('mouseup', (e) => {
      if (e.button === 2) adsZoom = false;
      else { mouseDown = false; dragLook = false; }
    });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    window.addEventListener('keydown', (e) => {
      if (!inMatch) return;
      const k = e.key.toLowerCase();
      keys[k] = true;
      if (k === 'r') triggerReload();
      if (e.code === 'Space' && grounded) {
        vel.y = 8.4;
        grounded = false;
        Audio.jump();
      }
      if (k === 'shift' && grounded) {
        slideBoost = 0.42;
      }
    });
    window.addEventListener('keyup', (e) => {
      keys[e.key.toLowerCase()] = false;
    });

    document.getElementById('btn-resume-lock').addEventListener('click', requestLock);
    document.getElementById('btn-pause').addEventListener('click', () => {
      if (document.exitPointerLock) try { document.exitPointerLock(); } catch (_) {}
      elLockPrompt.classList.remove('hidden');
    });
    document.getElementById('btn-quit-match').addEventListener('click', endMatch);

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // 60FPS Render & Simulation Loop
    let lastTs = performance.now();
    let bobPhase = 0;

    function tick(ts) {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      if (!inMatch) {
        // Live Krunker Lobby Orbit Camera over sunlit Sandstorm arena!
        const t = ts * 0.00018;
        camera.fov = 72;
        camera.updateProjectionMatrix();
        camera.position.set(Math.cos(t) * 24, 11.5, Math.sin(t) * 24);
        camera.lookAt(0, 2.2, 0);
        gunGroup.visible = false;
        renderer.render(scene, camera);
        requestAnimationFrame(tick);
        return;
      }

      gunGroup.visible = !(adsZoom && matchCls.id === 'hunter');
      elScope.classList.toggle('hidden', !(adsZoom && matchCls.id === 'hunter'));
      elCrosshair.classList.toggle('hidden', adsZoom && matchCls.id === 'hunter');

      // Timer
      matchTimeLeft -= dt;
      if (matchTimeLeft <= 0) {
        endMatch();
        requestAnimationFrame(tick);
        return;
      }

      // Reload completion
      if (reloading && ts >= reloadEnd) {
        reloading = false;
        ammo = matchCls.ammo;
      }

      // Auto-fire while mouse or mobile fire button held
      if ((mouseDown || touchFiring) && (matchCls.id === 'triggerman' || matchCls.id === 'smg')) {
        fireWeapon();
      }

      // Keyboard fallback turning (ArrowLeft / ArrowRight)
      if (keys['arrowleft']) yaw += 2.2 * dt;
      if (keys['arrowright']) yaw -= 2.2 * dt;

      // Player Movement (Keyboard + Mobile Analog Joystick)
      const fwd = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
      const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
      const move = new THREE.Vector3();
      if (keys['w'] || keys['arrowup']) move.add(fwd);
      if (keys['s'] || keys['arrowdown']) move.sub(fwd);
      if (keys['d']) move.add(right);
      if (keys['a']) move.sub(right);
      if (Math.hypot(joyVec.x, joyVec.y) > 0.12) {
        move.addScaledVector(fwd, -joyVec.y);
        move.addScaledVector(right, joyVec.x);
      }
      if (move.lengthSq() > 0) {
        if (move.lengthSq() > 1) move.normalize();
        const boost = slideBoost > 0 ? 1.48 : 1.0;
        const sp = matchCls.speed * boost * (adsZoom ? 0.65 : 1.0);
        const nx = pos.x + move.x * sp * dt;
        const nz = pos.z + move.z * sp * dt;
        if (!collidesXZ(nx, pos.z)) pos.x = nx;
        if (!collidesXZ(pos.x, nz)) pos.z = nz;
        bobPhase += dt * (slideBoost > 0 ? 6 : 12);
      }
      if (slideBoost > 0) slideBoost = Math.max(0, slideBoost - dt);

      // Gravity & jump
      vel.y -= 22 * dt;
      pos.y += vel.y * dt;
      const eyeH = slideBoost > 0 ? 1.25 : 1.75;
      if (pos.y <= eyeH) {
        pos.y = eyeH;
        vel.y = 0;
        grounded = true;
      }

      // Passive Krunker HP regen after 4s out of combat
      if (hp < matchCls.hp && ts - lastHurtTs > 4000) {
        hp = Math.min(matchCls.hp, hp + 14 * dt);
      }

      // Camera & FOV Zoom
      const targetFov = adsZoom ? matchCls.fovZoom : 78;
      camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 14);
      camera.updateProjectionMatrix();
      camera.position.copy(pos);
      camera.rotation.order = 'YXZ';
      camera.rotation.y = yaw;
      camera.rotation.x = pitch + recoilKick * 0.16;

      // Gun viewmodel recoil & bob
      recoilKick = Math.max(0, recoilKick - dt * 1.4);
      const targetX = adsZoom ? 0.0 : 0.32;
      const targetY = reloading ? -0.52 : adsZoom ? -0.17 : -0.28 + Math.sin(bobPhase) * 0.012;
      gunGroup.position.x += (targetX - gunGroup.position.x) * Math.min(1, dt * 15);
      gunGroup.position.y += (targetY - gunGroup.position.y) * Math.min(1, dt * 15);
      gunGroup.position.z = -0.42 + recoilKick * 0.55;
      if (muzzleFlash) {
        flashAlpha = Math.max(0, flashAlpha - dt * 14);
        muzzleFlash.material.opacity = flashAlpha;
        muzzleFlash.rotation.z += 0.5;
      }

      // Update 3D Voxel Bots
      for (const b of bots) {
        if (!b.alive) {
          if (ts >= b.respawnAt) {
            const sp = SPAWNS[Math.floor(Math.random() * SPAWNS.length)];
            b.group.position.set(sp[0], 0, sp[2]);
            b.hp = 100;
            b.word = nextBatchWord();
            updateWordSprite(b.sprite, b.word.w, 1);
            b.alive = true;
            b.group.visible = true;
            b.fireAt = ts + 2200;
          }
          continue;
        }
        // Patrol movement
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
        // Face player when close
        const dx = pos.x - b.group.position.x;
        const dz = pos.z - b.group.position.z;
        const dPlayer = Math.hypot(dx, dz);
        b.group.rotation.y = Math.atan2(dx, dz);
        // Walking leg swing
        const swing = Math.sin(ts * 0.009 + b.idx) * 0.45;
        b.legL.rotation.x = swing;
        b.legR.rotation.x = -swing;

        // Bot fires back occasionally if close & in sight
        if (dPlayer < 24 && ts >= b.fireAt) {
          b.fireAt = ts + 2100 + Math.random() * 1400;
          const bOrigin = new THREE.Vector3(b.group.position.x, 1.35, b.group.position.z);
          const toP = pos.clone().sub(bOrigin).normalize();
          raycaster.set(bOrigin, toP);
          const wh = raycaster.intersectObjects(worldMeshes, false);
          if (!wh.length || wh[0].distance > dPlayer) {
            spawnTracer(bOrigin, pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.8, -0.3, (Math.random() - 0.5) * 0.8)), 0xEF4444);
            if (Math.random() < 0.35) {
              hp -= 14;
              lastHurtTs = ts;
              Audio.hurt();
              elDmgFlash.style.opacity = '0.9';
              setTimeout(() => { elDmgFlash.style.opacity = '0'; }, 160);
              if (hp <= 0) {
                b.kills += 1;
                streak = 0;
                hp = matchCls.hp;
                ammo = matchCls.ammo;
                const sp = SPAWNS[Math.floor(Math.random() * SPAWNS.length)];
                pos.set(sp[0], 1.75, sp[2]);
                pushKill(`${b.name} ▸ [YOU] (Hồi sinh!)`, false, null);
              }
            }
          }
        }
      }

      // FX updates
      for (let i = tracers.length - 1; i >= 0; i--) {
        tracers[i].life -= dt;
        if (tracers[i].life <= 0) { scene.remove(tracers[i].line); tracers.splice(i, 1); }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.mesh.position.addScaledVector(s.vel, dt);
        s.vel.y -= 16 * dt;
        s.life -= dt;
        if (s.life <= 0) { scene.remove(s.mesh); sparks.splice(i, 1); }
      }

      syncHud();
      renderer.render(scene, camera);
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
    return { startMatch, endMatch };
  }

  window.KFps3D = { initEngine };
})();
