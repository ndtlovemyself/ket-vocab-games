(function () {
  const Store = window.KStore;
  const Audio = window.KAudio;

  const BOT_TAGS = ['Guest_42', 'Guest_89', 'KrukPro', 'SniperVN', 'SlideHop', 'BurgKing'];

  /* ==================== HIGH-DETAIL 128x128 PROCEDURAL PBR TEXTURES ==================== */
  function makePbrTex(kind) {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const g = c.getContext('2d');

    if (kind === 'sand') {
      const grad = g.createLinearGradient(0, 0, 128, 128);
      grad.addColorStop(0, '#E8CE99');
      grad.addColorStop(1, '#D8B97F');
      g.fillStyle = grad;
      g.fillRect(0, 0, 128, 128);
      // Warm sandstone paving tiles + natural grit
      g.strokeStyle = 'rgba(128, 92, 46, 0.22)';
      g.lineWidth = 2;
      g.strokeRect(1, 1, 62, 62);
      g.strokeRect(65, 1, 62, 62);
      g.strokeRect(1, 65, 62, 62);
      g.strokeRect(65, 65, 62, 62);
      for (let i = 0; i < 160; i++) {
        const px = (i * 37) % 126;
        const py = (i * 53) % 126;
        g.fillStyle = i % 2 === 0 ? 'rgba(255,245,220,0.28)' : 'rgba(130,90,40,0.18)';
        g.fillRect(px, py, 3, 3);
      }
    } else if (kind === 'wall') {
      g.fillStyle = '#CFA86E';
      g.fillRect(0, 0, 128, 128);
      // 4 courses of beveled desert sandstone masonry
      for (let row = 0; row < 4; row++) {
        const y = row * 32;
        const off = (row % 2) * 32;
        for (let col = -1; col < 3; col++) {
          const x = col * 64 + off;
          const shade = ((row * 3 + col) & 1) ? '#D6B178' : '#C69D63';
          g.fillStyle = shade;
          g.fillRect(x + 2, y + 2, 60, 28);
          // Top sunlit bevel
          g.fillStyle = 'rgba(255, 248, 224, 0.22)';
          g.fillRect(x + 2, y + 2, 60, 4);
          // Bottom shadow seam
          g.fillStyle = 'rgba(84, 58, 28, 0.34)';
          g.fillRect(x + 2, y + 27, 60, 3);
          g.strokeStyle = '#8F6A38';
          g.lineWidth = 2;
          g.strokeRect(x + 1, y + 1, 62, 30);
        }
      }
      // Subtle plaster wear
      for (let i = 0; i < 90; i++) {
        g.fillStyle = 'rgba(92, 62, 28, 0.14)';
        g.fillRect((i * 43) % 124, (i * 71) % 124, 4, 2);
      }
    } else if (kind === 'crate') {
      g.fillStyle = '#AD723C';
      g.fillRect(0, 0, 128, 128);
      // Horizontal wood planks + grain
      for (let y = 0; y < 128; y += 16) {
        g.fillStyle = (y / 16) % 2 === 0 ? '#B57942' : '#9E6633';
        g.fillRect(0, y, 128, 15);
        g.fillStyle = 'rgba(56, 30, 10, 0.32)';
        g.fillRect(0, y + 15, 128, 1);
      }
      // Diagonal brace
      g.strokeStyle = '#6C3F19';
      g.lineWidth = 12;
      g.beginPath();
      g.moveTo(14, 14); g.lineTo(114, 114);
      g.moveTo(114, 14); g.lineTo(14, 114);
      g.stroke();
      // Heavy outer frame
      g.strokeStyle = '#5B3414';
      g.lineWidth = 14;
      g.strokeRect(7, 7, 114, 114);
      // Riveted steel corner brackets
      g.fillStyle = '#475569';
      [[0, 0], [108, 0], [0, 108], [108, 108]].forEach(([cx, cy]) => {
        g.fillRect(cx, cy, 20, 20);
        g.fillStyle = '#CBD5E1';
        g.fillRect(cx + 7, cy + 7, 5, 5);
        g.fillStyle = '#475569';
      });
    } else if (kind === 'stone') {
      g.fillStyle = '#7E8A9B';
      g.fillRect(0, 0, 128, 128);
      g.fillStyle = '#8C97A8';
      g.fillRect(3, 3, 122, 110);
      g.strokeStyle = '#475569';
      g.lineWidth = 3;
      g.strokeRect(2, 2, 124, 124);
      // Industrial hazard stripe along bottom trim
      g.fillStyle = '#FACC15';
      g.fillRect(0, 112, 128, 16);
      g.fillStyle = '#1E293B';
      for (let x = -16; x < 144; x += 24) {
        g.beginPath();
        g.moveTo(x, 112); g.lineTo(x + 12, 112); g.lineTo(x + 2, 128); g.lineTo(x - 10, 128);
        g.closePath(); g.fill();
      }
    } else {
      // Sandbag weave
      g.fillStyle = '#B89B6A';
      g.fillRect(0, 0, 128, 128);
      g.strokeStyle = '#7C653D';
      g.lineWidth = 3;
      for (let y = 0; y < 128; y += 32) {
        g.strokeRect(2, y + 2, 124, 28);
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 8;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  function makeSkyDome() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0.0, '#1D6FA5');
    grad.addColorStop(0.45, '#59B4E8');
    grad.addColorStop(0.72, '#BFE6FA');
    grad.addColorStop(0.92, '#FCE5B4');
    grad.addColorStop(1.0, '#E8C58E');
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return new THREE.Mesh(
      new THREE.SphereGeometry(125, 24, 16),
      new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false })
    );
  }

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

  function initEngine() {
    const canvas = document.getElementById('fps-canvas');
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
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
    scene.fog = new THREE.FogExp2(0xC5E2F5, 0.0105);
    scene.add(makeSkyDome());

    // Glowing Sun Disc
    const sunDisc = new THREE.Mesh(
      new THREE.SphereGeometry(5.5, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xFFF7D1, fog: false })
    );
    sunDisc.position.set(54, 62, 36);
    scene.add(sunDisc);

    // Drifting Voxel Clouds
    const clouds = [];
    const cloudMat = new THREE.MeshBasicMaterial({ color: 0xFFFFFF, transparent: true, opacity: 0.78, fog: false });
    for (let i = 0; i < 12; i++) {
      const cg = new THREE.Group();
      const mainC = new THREE.Mesh(new THREE.BoxGeometry(8 + (i % 4) * 3, 1.8, 4.5), cloudMat);
      const puff = new THREE.Mesh(new THREE.BoxGeometry(5, 1.5, 3.2), cloudMat);
      puff.position.set(1.5, 1.1, 0.4);
      cg.add(mainC, puff);
      cg.position.set(-55 + (i * 19) % 110, 26 + (i % 3) * 4, -55 + (i * 27) % 110);
      scene.add(cg);
      clouds.push(cg);
    }

    const camera = new THREE.PerspectiveCamera(76, window.innerWidth / window.innerHeight, 0.1, 180);
    scene.add(camera);

    // Three-point Sunlight + Hemisphere Ambient + Warm Bounce
    const hemi = new THREE.HemisphereLight(0xDFF4FF, 0x9A7342, 0.72);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xFFF3D6, 1.35);
    sun.position.set(34, 48, 24);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.near = 10;
    sun.shadow.camera.far = 125;
    const sh = 42;
    sun.shadow.camera.left = -sh;
    sun.shadow.camera.right = sh;
    sun.shadow.camera.top = sh;
    sun.shadow.camera.bottom = -sh;
    sun.shadow.bias = -0.0005;
    scene.add(sun);

    const texSand = makePbrTex('sand');
    texSand.repeat.set(22, 22);
    const texWall = makePbrTex('wall');
    const texCrate = makePbrTex('crate');
    const texStone = makePbrTex('stone');
    const texBag = makePbrTex('bag');

    // Ground receiving crisp shadows
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(72, 72),
      new THREE.MeshStandardMaterial({ map: texSand, roughness: 0.92, metalness: 0.02 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const colliders = [];
    const worldMeshes = [];

    function addBox(x, y, z, w, h, d, tex, repX = 1, repY = 1, rough = 0.82) {
      let mat;
      if (tex) {
        const t = tex.clone();
        t.needsUpdate = true;
        t.repeat.set(repX, repY);
        mat = new THREE.MeshStandardMaterial({ map: t, roughness: rough, metalness: 0.06 });
      } else {
        mat = new THREE.MeshStandardMaterial({ color: 0xC8A56E, roughness: rough });
      }
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      m.castShadow = true;
      m.receiveShadow = true;
      scene.add(m);
      worldMeshes.push(m);
      colliders.push({
        minX: x - w / 2, maxX: x + w / 2,
        minY: y - h / 2, maxY: y + h / 2,
        minZ: z - d / 2, maxZ: z + d / 2
      });
      return m;
    }

    function addPalm(x, z) {
      const grp = new THREE.Group();
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x7C4F28, roughness: 0.92 });
      const leafMat = new THREE.MeshStandardMaterial({ color: 0x2F7D32, roughness: 0.78 });
      for (let i = 0; i < 6; i++) {
        const seg = new THREE.Mesh(new THREE.BoxGeometry(0.55 - i * 0.04, 1.05, 0.55 - i * 0.04), trunkMat);
        seg.position.set(i * 0.12, 0.5 + i * 0.95, 0);
        seg.castShadow = true;
        grp.add(seg);
      }
      for (let a = 0; a < 5; a++) {
        const ang = (a / 5) * Math.PI * 2;
        const leaf = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.22, 0.85), leafMat);
        leaf.position.set(0.65 + Math.cos(ang) * 1.15, 5.9, Math.sin(ang) * 1.15);
        leaf.rotation.y = -ang;
        leaf.rotation.z = -0.25;
        leaf.castShadow = true;
        grp.add(leaf);
      }
      grp.position.set(x, 0, z);
      scene.add(grp);
    }

    // Perimeter sandstone battlements
    addBox(0, 3.8, -32, 66, 7.6, 2, texWall, 16, 2);
    addBox(0, 3.8, 32, 66, 7.6, 2, texWall, 16, 2);
    addBox(-32, 3.8, 0, 2, 7.6, 66, texWall, 16, 2);
    addBox(32, 3.8, 0, 2, 7.6, 66, texWall, 16, 2);

    // Central Sandstorm Supply Crates
    addBox(0, 1.2, 0, 2.4, 2.4, 2.4, texCrate, 1, 1, 0.72);
    addBox(2.55, 1.2, 0.45, 2.4, 2.4, 2.4, texCrate, 1, 1, 0.72);
    addBox(1.15, 3.4, 0.15, 2.0, 2.0, 2.0, texCrate, 1, 1, 0.72);

    // 4 Tactical Courtyard Walls
    addBox(-13, 2.6, -12, 9.5, 5.2, 1.8, texWall, 3, 2);
    addBox(13, 2.6, -12, 9.5, 5.2, 1.8, texWall, 3, 2);
    addBox(-13, 2.6, 12, 9.5, 5.2, 1.8, texWall, 3, 2);
    addBox(13, 2.6, 12, 9.5, 5.2, 1.8, texWall, 3, 2);

    // Sandbag barricades
    addBox(-6.5, 0.65, 12, 3.4, 1.3, 1.1, texBag, 2, 1, 0.95);
    addBox(6.5, 0.65, -12, 3.4, 1.3, 1.1, texBag, 2, 1, 0.95);

    // Flanking Crates & Towers
    addBox(-20, 1.25, 0, 2.5, 2.5, 2.5, texCrate, 1, 1, 0.72);
    addBox(-20, 1.25, 2.8, 2.5, 2.5, 2.5, texCrate, 1, 1, 0.72);
    addBox(20, 1.25, -1, 2.5, 2.5, 2.5, texCrate, 1, 1, 0.72);
    addBox(20, 3.5, -1, 2.2, 2.2, 2.2, texCrate, 1, 1, 0.72);

    // Concrete Bunkers & Arch Bridge
    addBox(0, 2.1, -23, 10.5, 4.2, 6, texStone, 3, 1, 0.75);
    addBox(0, 2.1, 23, 10.5, 4.2, 6, texStone, 3, 1, 0.75);
    addBox(-7.2, 3.6, 0, 2.2, 7.2, 2.4, texStone, 1, 2, 0.75);
    addBox(7.2, 3.6, 0, 2.2, 7.2, 2.4, texStone, 1, 2, 0.75);
    addBox(0, 6.4, 0, 16.8, 1.5, 2.6, texStone, 5, 1, 0.75);

    // Corner compounds & palm trees
    addBox(-10, 1.2, 21, 2.4, 2.4, 2.4, texCrate);
    addBox(10, 1.2, -21, 2.4, 2.4, 2.4, texCrate);
    addBox(-22, 2.4, -20, 5.2, 4.8, 5.2, texWall, 2, 2);
    addBox(22, 2.4, 20, 5.2, 4.8, 5.2, texWall, 2, 2);
    addPalm(-26, 26);
    addPalm(26, -26);
    addPalm(-27, -10);
    addPalm(27, 10);

    // Floating sunlit dust motes for atmosphere
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = new Float32Array(120 * 3);
    for (let i = 0; i < 120; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 58;
      dustPos[i * 3 + 1] = 0.8 + Math.random() * 8;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 58;
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustPts = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({ color: 0xFEF3C7, size: 0.14, transparent: true, opacity: 0.55 })
    );
    scene.add(dustPts);

    /* ==================== UPGRADED 3D FIRST-PERSON GUN VIEWMODEL ==================== */
    const gunGroup = new THREE.Group();
    camera.add(gunGroup);
    let muzzleFlash = null;
    const muzzleLight = new THREE.PointLight(0xFFAE33, 0, 8);
    muzzleLight.position.set(0.25, -0.1, -1.2);
    camera.add(muzzleLight);

    function buildGunModel(clsId) {
      while (gunGroup.children.length) gunGroup.remove(gunGroup.children[0]);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: clsId === 'hunter' ? 0x365314 : clsId === 'smg' ? 0x0EA5E9 : clsId === 'vince' ? 0x991B1B : 0x263143,
        roughness: 0.35, metalness: 0.65
      });
      const darkSteel = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.3, metalness: 0.8 });
      const accentMat = new THREE.MeshStandardMaterial({
        color: clsId === 'triggerman' ? 0xA16207 : 0xFACC15,
        roughness: 0.45, metalness: clsId === 'triggerman' ? 0.15 : 0.75
      });
      const glowDot = new THREE.MeshBasicMaterial({ color: 0x22C55E });
      const len = clsId === 'hunter' ? 1.18 : clsId === 'smg' ? 0.66 : 0.92;

      const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, len * 0.62), bodyMat);
      receiver.position.set(0, 0, -len * 0.22);
      gunGroup.add(receiver);

      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, len * 0.42), darkSteel);
      rail.position.set(0, 0.095, -len * 0.2);
      gunGroup.add(rail);

      const barrel = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.065, len * 0.62), darkSteel);
      barrel.position.set(0, 0.03, -len * 0.72);
      gunGroup.add(barrel);

      const muzzleTip = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.09), accentMat);
      muzzleTip.position.set(0, 0.03, -len * 1.0);
      gunGroup.add(muzzleTip);

      const mag = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.24, 0.12), accentMat);
      mag.position.set(0, -0.16, -0.24);
      mag.rotation.x = 0.22;
      gunGroup.add(mag);

      // Red-dot / holographic sight or sniper scope
      if (clsId === 'hunter') {
        const scope = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.085, 0.42), darkSteel);
        scope.position.set(0, 0.15, -0.26);
        gunGroup.add(scope);
      } else {
        const opticL = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.06, 0.07), darkSteel);
        opticL.position.set(-0.04, 0.13, -0.14);
        const opticR = opticL.clone();
        opticR.position.x = 0.04;
        const dot = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.018, 0.018), glowDot);
        dot.position.set(0, 0.13, -0.14);
        gunGroup.add(opticL, opticR, dot);
      }

      // Crossed 3D star muzzle flash
      muzzleFlash = new THREE.Group();
      const mfMat = new THREE.MeshBasicMaterial({ color: 0xFEF08A, transparent: true, opacity: 0 });
      const mf1 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.07, 0.07), mfMat);
      const mf2 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.28, 0.07), mfMat);
      muzzleFlash.add(mf1, mf2);
      muzzleFlash.position.set(0, 0.03, -len * 1.09);
      muzzleFlash.userData.mat = mfMat;
      gunGroup.add(muzzleFlash);

      gunGroup.position.set(0.32, -0.27, -0.44);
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
      const grp = new THREE.Group();
      const headMat = new THREE.MeshStandardMaterial({ color: 0xFCD9A8, roughness: 0.72 });
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.64, 0.64), headMat);
      head.position.y = 1.66;
      head.castShadow = true;
      head.userData = { botIdx: idx, isHead: true };
      grp.add(head);

      // Tactical helmet + glowing red visor
      const helm = new THREE.Mesh(
        new THREE.BoxGeometry(0.7, 0.26, 0.7),
        new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.45, metalness: 0.4 })
      );
      helm.position.y = 1.92;
      helm.userData = { botIdx: idx, isHead: true };
      grp.add(helm);

      const visor = new THREE.Mesh(
        new THREE.BoxGeometry(0.54, 0.14, 0.1),
        new THREE.MeshBasicMaterial({ color: 0xEF4444 })
      );
      visor.position.set(0, 1.72, 0.31);
      visor.userData = { botIdx: idx, isHead: true };
      grp.add(visor);

      const torsoMat = new THREE.MeshStandardMaterial({ color: 0xDC2626, roughness: 0.55, metalness: 0.2 });
      const torso = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.94, 0.48), torsoMat);
      torso.position.y = 0.94;
      torso.castShadow = true;
      torso.userData = { botIdx: idx, isHead: false };
      grp.add(torso);

      const pack = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.62, 0.24),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 })
      );
      pack.position.set(0, 0.98, -0.34);
      pack.userData = { botIdx: idx, isHead: false };
      grp.add(pack);

      const legMat = new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.8 });
      const legL = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.72, 0.36), legMat);
      legL.position.set(-0.22, 0.36, 0);
      legL.castShadow = true;
      legL.userData = { botIdx: idx, isHead: false };
      grp.add(legL);

      const legR = legL.clone();
      legR.position.set(0.22, 0.36, 0);
      legR.userData = { botIdx: idx, isHead: false };
      grp.add(legR);

      const gun = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.14, 0.8),
        new THREE.MeshStandardMaterial({ color: 0x0F172A, metalness: 0.7, roughness: 0.3 })
      );
      gun.position.set(0.48, 1.04, 0.38);
      grp.add(gun);

      const wObj = nextBatchWord();
      const sprite = makeWordSprite(wObj.w, 1);
      sprite.position.y = 2.68;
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
        torsoMat,
        legL,
        legR,
        hitMeshes: [head, helm, visor, torso, pack, legL, legR],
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
      const grp = new THREE.Group();
      const headMat = new THREE.MeshStandardMaterial({ color: 0xFCD9A8, roughness: 0.7 });
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.64, 0.64), headMat);
      head.position.y = 1.66;
      head.castShadow = true;
      head.userData = { remoteId: st.id, isHead: true };
      grp.add(head);

      const helm = new THREE.Mesh(
        new THREE.BoxGeometry(0.72, 0.28, 0.72),
        new THREE.MeshStandardMaterial({ color: 0x0F172A, roughness: 0.4, metalness: 0.45 })
      );
      helm.position.y = 1.92;
      helm.userData = { remoteId: st.id, isHead: true };
      grp.add(helm);

      const visor = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.15, 0.12),
        new THREE.MeshBasicMaterial({ color: 0x38BDF8 })
      );
      visor.position.set(0, 1.72, -0.31);
      visor.userData = { remoteId: st.id, isHead: true };
      grp.add(visor);

      const torsoMat = new THREE.MeshStandardMaterial({ color: st.color || 0x0EA5E9, roughness: 0.48, metalness: 0.22 });
      const torso = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.96, 0.5), torsoMat);
      torso.position.y = 0.94;
      torso.castShadow = true;
      torso.userData = { remoteId: st.id, isHead: false };
      grp.add(torso);

      const pack = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.62, 0.24),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 })
      );
      pack.position.set(0, 0.98, 0.34);
      pack.userData = { remoteId: st.id, isHead: false };
      grp.add(pack);

      const legMat = new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.8 });
      const legL = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.72, 0.36), legMat);
      legL.position.set(-0.22, 0.36, 0);
      legL.castShadow = true;
      legL.userData = { remoteId: st.id, isHead: false };
      grp.add(legL);

      const legR = legL.clone();
      legR.position.set(0.22, 0.36, 0);
      legR.userData = { remoteId: st.id, isHead: false };
      grp.add(legR);

      const gun = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.14, 0.88),
        new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.75, roughness: 0.25 })
      );
      gun.position.set(0.46, 1.06, -0.44);
      grp.add(gun);

      const wLabel = st.word && st.word.w ? st.word.w : 'KET';
      const sprite = makeWordSprite(wLabel, Math.max(0, (st.hp || 100) / (st.maxHp || 100)), st.name || 'Player');
      sprite.position.y = 2.8;
      grp.add(sprite);

      const startPos = new THREE.Vector3(st.x || 0, Math.max(0, (st.y || 1.75) - 1.75), st.z || 0);
      grp.position.copy(startPos);
      scene.add(grp);

      return {
        id: st.id,
        name: st.name || 'Player',
        group: grp,
        hitMeshes: [head, helm, visor, torso, pack, legL, legR],
        torsoMat,
        legL,
        legR,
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

    function onNetDamaged(evt) {
      if (!inMatch || !mpMode || !evt) return;
      const myId = mpRoomInfo ? mpRoomInfo.myId : '';
      if (evt.victimId === myId) {
        hp = evt.hp;
        lastHurtTs = performance.now();
        Audio.hurt();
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

    function onNetKill(evt) {
      if (!inMatch || !mpMode || !evt) return;
      const myId = mpRoomInfo ? mpRoomInfo.myId : '';
      const isMeKiller = evt.killerId === myId;
      const isMeVictim = evt.victimId === myId;
      const wordTag = evt.word && evt.word.w ? ` (${evt.word.w})` : '';
      pushKill(
        `[${evt.killerName}] ${evt.gun} ${evt.isHs ? '🎯HS' : '▸'} [${evt.victimName}]${wordTag}`,
        evt.isHs,
        isMeKiller ? evt.word : null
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
      if (elSpeedPill) {
        const horizSpeed = Math.hypot(vel.x, vel.z);
        elSpeedPill.textContent = `⚡ ${horizSpeed.toFixed(1)} m/s`;
      }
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
      reloadEnd = performance.now() + 1000;
      Audio.reload();
      syncHud();
    }

    function fireWeapon() {
      if (!inMatch || reloading || (mpMode && performance.now() < mpDeadUntil)) return;
      const now = performance.now();
      if (now - lastShot < matchCls.fireMs) return;
      if (ammo <= 0) { triggerReload(); return; }

      lastShot = now;
      ammo -= 1;
      recoilKick = matchCls.id === 'hunter' ? 0.25 : matchCls.id === 'vince' ? 0.23 : 0.085;
      flashAlpha = 1.0;
      muzzleLight.intensity = 4.2;
      Audio.shoot(matchCls.id);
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
      const pellets = matchCls.id === 'vince' ? 5 : 1;
      let anyHit = false;
      let anyHs = false;

      for (let p = 0; p < pellets; p++) {
        const spread = pellets > 1 ? (adsZoom ? 0.032 : 0.055) : 0;
        const ox = p === 0 ? 0 : (Math.random() - 0.5) * spread * 2;
        const oy = p === 0 ? 0 : (Math.random() - 0.5) * spread * 2;
        raycaster.setFromCamera(new THREE.Vector2(ox, oy), camera);
        const wallHits = raycaster.intersectObjects(worldMeshes, false);
        const wallDist = wallHits.length ? wallHits[0].distance : 999;
        const enemyHits = raycaster.intersectObjects(targetMeshes, false);

        if (enemyHits.length && enemyHits[0].distance < wallDist) {
          const hit = enemyHits[0];
          const isHs = Boolean(hit.object.userData.isHead);
          const dmg = pellets > 1
            ? Math.round((isHs ? matchCls.hsDmg : matchCls.dmg) / (pellets * 0.68))
            : (isHs ? matchCls.hsDmg : matchCls.dmg);
          const col = isHs ? 0xFACC15 : 0xFFFFFF;
          spawnTracer(muzzleWorld, hit.point, col);
          spawnSparks(hit.point, isHs ? 0xEF4444 : 0xFACC15, pellets > 1 ? 5 : (isHs ? 18 : 9));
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
              if (mpNet) mpNet.sendHit(rid, dmg, isHs, matchCls.gun);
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
              const pts = isHs ? 150 : 100;
              score += pts;
              showKillPopup(isHs ? `💥 HEADSHOT! +${pts}` : `+${pts} KILL`, isHs);
              pushKill(`[${mpNickname}] ${matchCls.gun} ${isHs ? '🎯HS' : '▸'} ${b.name} (${b.word.w})`, isHs, b.word);
            }
          }
        } else {
          const endPt = wallHits.length
            ? wallHits[0].point
            : raycaster.ray.origin.clone().add(raycaster.ray.direction.clone().multiplyScalar(58));
          spawnTracer(muzzleWorld, endPt, 0xFEF08A);
          if (mpMode && mpNet && p === 0) {
            mpNet.sendShot([muzzleWorld.x, muzzleWorld.y, muzzleWorld.z], [endPt.x, endPt.y, endPt.z], 0xFEF08A);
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

    function startMatch(words30, callbacks) {
      matchWords = Store.shuffle(words30);
      wordCursor = 0;
      matchCls = Store.getClass();
      matchCallbacks = callbacks || {};
      mpMode = matchCallbacks.mode === 'pvp';
      mpNet = mpMode ? matchCallbacks.net : null;
      mpRoomInfo = mpMode ? matchCallbacks.roomInfo : null;
      mpNickname = matchCallbacks.nickname || Store.state.nickname || 'YOU';
      mpFillBots = Boolean(matchCallbacks.fillBots);
      mpMyWord = nextBatchWord();
      mpDeadUntil = 0;
      mpPlayersList = mpNet ? mpNet.getState().players : [];
      chatOpen = false;

      matchTimeLeft = mpMode && mpRoomInfo ? (mpRoomInfo.timeLeft || 180) : 120;
      hp = matchCls.hp;
      ammo = matchCls.ammo;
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

      buildGunModel(matchCls.id);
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
        elMapTag.textContent = mpMode && mpRoomInfo
          ? `🌐 PHÒNG ${mpRoomInfo.roomCode} · PVP ONLINE`
          : 'SANDSTORM · LUYỆN TẬP BOT';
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
      clearBots();
      clearRemotePlayers();
      mpMode = false;
      mpNet = null;
      if (matchCallbacks && matchCallbacks.onEnd) {
        matchCallbacks.onEnd({ kills, headshots, score, board, words: wordsCopy });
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
        const url = window.KNet.getInviteUrl(mpRoomInfo.roomCode);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).catch(() => {});
        }
        showKillPopup(`📋 ĐÃ COPY LINK PHÒNG ${mpRoomInfo.roomCode}!`, false);
        pushSystemNotice(`🔗 Mã phòng: ${mpRoomInfo.roomCode} — Gửi link cho bạn bè để vào bắn ngay!`);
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

      gunGroup.visible = !(adsZoom && matchCls.id === 'hunter');
      elScope.classList.toggle('hidden', !(adsZoom && matchCls.id === 'hunter'));
      elCrosshair.classList.toggle('hidden', adsZoom && matchCls.id === 'hunter');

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
        hp = matchCls.hp;
        ammo = matchCls.ammo;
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
            word: mpMyWord, clsId: matchCls.id
          });
        }
      }

      if (reloading && ts >= reloadEnd) {
        reloading = false;
        ammo = matchCls.ammo;
      }

      if (!isDead && (mouseDown || touchFiring) && (matchCls.id === 'triggerman' || matchCls.id === 'smg')) {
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

      if (!mpMode && hp < matchCls.hp && ts - lastHurtTs > 4000) {
        hp = Math.min(matchCls.hp, hp + 14 * dt);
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
        flashAlpha = Math.max(0, flashAlpha - dt * 16);
        muzzleFlash.userData.mat.opacity = flashAlpha;
        muzzleFlash.rotation.z += 0.6;
      }
      muzzleLight.intensity = Math.max(0, muzzleLight.intensity - dt * 32);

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
              elDmgFlash.style.opacity = '0.9';
              setTimeout(() => { elDmgFlash.style.opacity = '0'; }, 160);
              if (hp <= 0) {
                b.kills += 1;
                streak = 0;
                hp = matchCls.hp;
                ammo = matchCls.ammo;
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

      syncHud();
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
      pushSystemNotice,
      pushChat
    };
  }

  window.KFps3D = { initEngine };
})();
