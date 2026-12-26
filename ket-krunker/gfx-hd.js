(function () {
  /* ============================================================================
     KRUNKER.KET — Sandstone HD PBR Visual Engine (window.KGfxHD)
     Standoff 2 / CS2 Sandstone Moroccan-Mediterranean Courtyard
     - 512px/256px procedural PBR albedo + linear bump maps (deterministic PRNG)
     - PMREMGenerator sky/sun reflections for real metal/glass specular sheen
     - Multi-story sandstone buildings, carved balconies, draped Persian carpets,
       recessed arched windows, AC units, drainpipes, KET CAFE sign, power lines
     - Cobblestone plaza, stacked cedar crates, wicker baskets, steel oil drums,
       corrugated gates, curved date palms, ground AO contact shadows
     - Gloved tactical 4-class FPS weapons (P90, AK-47, AWM, Shotgun) + fire flash
     - Articulated CT/SWAT tactical soldier models (non-blocky!)
     ============================================================================ */

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function finishTex(canvas, isColor, repeat = true) {
    const tex = new THREE.CanvasTexture(canvas);
    if (isColor) {
      tex.encoding = THREE.sRGBEncoding;
      tex.anisotropy = 8;
    } else {
      tex.anisotropy = 4;
    }
    if (repeat) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
    } else {
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
    }
    tex.needsUpdate = true;
    return tex;
  }

  function mkCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return [c, c.getContext('2d')];
  }

  /* ==================== HIGH-RES PROCEDURAL PBR ATLAS ==================== */
  let _atlas = null;
  function getAtlas() {
    if (_atlas) return _atlas;
    const rnd = mulberry32(202605);

    // 1. Cobblestone plaza (512x512 albedo + bump) — rich warm weathered Mediterranean stone
    const [cbC, cb] = mkCanvas(512, 512);
    const [cbBC, cbB] = mkCanvas(512, 512);
    cb.fillStyle = '#3B2F22'; cb.fillRect(0, 0, 512, 512);
    cbB.fillStyle = '#141414'; cbB.fillRect(0, 0, 512, 512);
    const stonePalette = ['#B8A07A', '#A88E67', '#C2AA84', '#9D835D', '#B09670', '#A38963'];
    const rows = 8;
    const rh = 512 / rows;
    for (let r = 0; r < rows; r++) {
      let x = -((r % 2) * 42 + Math.floor(rnd() * 14));
      while (x < 512) {
        const w = 68 + Math.floor(rnd() * 34);
        const y = r * rh;
        const pad = 4;
        const col = stonePalette[Math.floor(rnd() * stonePalette.length)];
        const bv = 175 + Math.floor(rnd() * 65);
        cb.fillStyle = col;
        cb.beginPath();
        if (cb.roundRect) cb.roundRect(x + pad, y + pad, w - pad * 2, rh - pad * 2, 5);
        else cb.rect(x + pad, y + pad, w - pad * 2, rh - pad * 2);
        cb.fill();
        // Top-left sunlit bevel & bottom-right shadow
        cb.fillStyle = 'rgba(255,248,228,0.28)';
        cb.fillRect(x + pad + 2, y + pad + 1, w - pad * 2 - 6, 4);
        cb.fillStyle = 'rgba(68,50,30,0.34)';
        cb.fillRect(x + pad + 2, y + rh - pad - 5, w - pad * 2 - 4, 4);
        // Subtle bump face
        cbB.fillStyle = `rgb(${bv},${bv},${bv})`;
        cbB.fillRect(x + pad + 1, y + pad + 1, w - pad * 2 - 2, rh - pad * 2 - 2);
        // Micro pits & hairline stone crack
        for (let p = 0; p < 16; p++) {
          const px = x + pad + rnd() * (w - pad * 2);
          const py = y + pad + rnd() * (rh - pad * 2);
          cb.fillStyle = p % 2 ? 'rgba(255,248,224,0.22)' : 'rgba(90,68,42,0.18)';
          cb.fillRect(px, py, 2 + rnd() * 3, 2);
          cbB.fillStyle = p % 2 ? '#FFFFFF' : '#707070';
          cbB.fillRect(px, py, 2, 2);
        }
        if (rnd() < 0.28) {
          cb.strokeStyle = 'rgba(72,54,34,0.32)';
          cb.lineWidth = 1.2;
          cb.beginPath();
          const cx = x + pad + 10 + rnd() * (w - 28);
          const cy = y + pad + 6 + rnd() * 14;
          cb.moveTo(cx, cy); cb.lineTo(cx + (rnd() - 0.5) * 18, cy + 16 + rnd() * 18);
          cb.stroke();
        }
        x += w;
      }
    }
    // Wind-swept sand dusting
    for (let i = 0; i < 650; i++) {
      cb.fillStyle = `rgba(222,196,148,${0.08 + rnd() * 0.14})`;
      cb.fillRect(rnd() * 512, rnd() * 512, 3 + rnd() * 6, 2);
    }

    // 2. Weathered desert stucco plaster (512x512 albedo + bump)
    const [plC, pl] = mkCanvas(512, 512);
    const [plBC, plB] = mkCanvas(512, 512);
    const pg = pl.createLinearGradient(0, 0, 0, 512);
    pg.addColorStop(0.0, '#C7B08A');
    pg.addColorStop(0.55, '#B29970');
    pg.addColorStop(0.84, '#927B58');
    pg.addColorStop(1.0, '#6B583D');
    pl.fillStyle = pg; pl.fillRect(0, 0, 512, 512);
    plB.fillStyle = '#9A9A9A'; plB.fillRect(0, 0, 512, 512);
    // Organic stucco blotches & exposed sandstone patches
    for (let i = 0; i < 160; i++) {
      const bx = rnd() * 512, by = rnd() * 512, br = 12 + rnd() * 44;
      const g2 = pl.createRadialGradient(bx, by, 2, bx, by, br);
      const warm = rnd() < 0.52;
      g2.addColorStop(0, warm ? 'rgba(246,236,214,0.16)' : 'rgba(138,110,76,0.18)');
      g2.addColorStop(1, 'rgba(0,0,0,0)');
      pl.fillStyle = g2;
      pl.beginPath(); pl.arc(bx, by, br, 0, Math.PI * 2); pl.fill();
      plB.fillStyle = warm ? 'rgba(215,215,215,0.18)' : 'rgba(72,72,72,0.18)';
      plB.beginPath(); plB.arc(bx, by, br * 0.7, 0, Math.PI * 2); plB.fill();
    }
    // Fine plaster sand grit & faint masonry peeking through
    for (let i = 0; i < 2200; i++) {
      const sx = rnd() * 512, sy = rnd() * 512;
      pl.fillStyle = i % 2 ? 'rgba(255,248,230,0.14)' : 'rgba(84,64,40,0.13)';
      pl.fillRect(sx, sy, 2, 2);
      plB.fillStyle = i % 2 ? '#C8C8C8' : '#707070';
      plB.fillRect(sx, sy, 2, 2);
    }
    for (let i = 0; i < 6; i++) {
      pl.strokeStyle = 'rgba(92,70,45,0.28)';
      pl.lineWidth = 1.4;
      let cx = rnd() * 512, cy = rnd() * 380;
      pl.beginPath(); pl.moveTo(cx, cy);
      for (let s = 0; s < 5; s++) { cx += (rnd() - 0.5) * 24; cy += 12 + rnd() * 20; pl.lineTo(cx, cy); }
      pl.stroke();
    }

    // 3. Upper story sunlit ivory-sandstone facade (512x512 albedo + bump)
    const [puC, pu] = mkCanvas(512, 512);
    const [puBC, puB] = mkCanvas(512, 512);
    const ug = pu.createLinearGradient(0, 0, 0, 512);
    ug.addColorStop(0.0, '#DECBA8');
    ug.addColorStop(0.65, '#CEB892');
    ug.addColorStop(1.0, '#B89E74');
    pu.fillStyle = ug; pu.fillRect(0, 0, 512, 512);
    puB.fillStyle = '#A8A8A8'; puB.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 120; i++) {
      const bx = rnd() * 512, by = rnd() * 512, br = 14 + rnd() * 48;
      const g2 = pu.createRadialGradient(bx, by, 2, bx, by, br);
      g2.addColorStop(0, rnd() < 0.5 ? 'rgba(255,250,236,0.18)' : 'rgba(155,126,88,0.14)');
      g2.addColorStop(1, 'rgba(0,0,0,0)');
      pu.fillStyle = g2; pu.beginPath(); pu.arc(bx, by, br, 0, Math.PI * 2); pu.fill();
    }
    // Subtle sandstone ashlar courses + trim band
    for (let y = 0; y < 512; y += 64) {
      pu.fillStyle = 'rgba(120,94,62,0.12)'; pu.fillRect(0, y, 512, 2);
      puB.fillStyle = '#606060'; puB.fillRect(0, y, 512, 2);
    }
    pu.fillStyle = 'rgba(130,104,70,0.22)'; pu.fillRect(0, 240, 512, 16);
    pu.fillStyle = 'rgba(255,250,236,0.3)'; pu.fillRect(0, 236, 512, 5);
    puB.fillStyle = '#E0E0E0'; puB.fillRect(0, 236, 512, 20);

    // 4. Warm cedar/amber wooden shipping crates (256x256 albedo + bump)
    const [crC, cr] = mkCanvas(256, 256);
    const [crBC, crB] = mkCanvas(256, 256);
    cr.fillStyle = '#B86A2E'; cr.fillRect(0, 0, 256, 256);
    crB.fillStyle = '#303030'; crB.fillRect(0, 0, 256, 256);
    for (let p = 0; p < 6; p++) {
      const py = 24 + p * 35;
      const tone = p % 2 === 0 ? '#D98943' : '#C97A36';
      cr.fillStyle = tone; cr.fillRect(20, py, 216, 32);
      crB.fillStyle = '#B8B8B8'; crB.fillRect(20, py, 216, 32);
      for (let g = 0; g < 18; g++) {
        cr.fillStyle = g % 2 ? 'rgba(92,46,16,0.16)' : 'rgba(255,212,158,0.14)';
        cr.fillRect(20, py + rnd() * 30, 216, 1 + rnd() * 1.5);
      }
      cr.fillStyle = 'rgba(48,22,8,0.52)'; cr.fillRect(20, py + 31, 216, 3);
      crB.fillStyle = '#202020'; crB.fillRect(20, py + 31, 216, 3);
    }
    // Outer cedar batten frame + diagonal brace
    cr.strokeStyle = '#9E5620'; cr.lineWidth = 22; cr.strokeRect(11, 11, 234, 234);
    crB.strokeStyle = '#EAEAEA'; crB.lineWidth = 22; crB.strokeRect(11, 11, 234, 234);
    cr.strokeStyle = '#6C3712'; cr.lineWidth = 3; cr.strokeRect(22, 22, 212, 212);
    // Subtle dark military stencil
    cr.fillStyle = 'rgba(54,28,10,0.48)';
    cr.font = '800 22px "Barlow Condensed", Arial, sans-serif';
    cr.textAlign = 'center';
    cr.fillText('KET-A2 ↑↑', 128, 134);
    // Iron nail rivets
    cr.fillStyle = '#2E3440';
    for (let nx = 0; nx < 2; nx++) {
      for (let ny = 0; ny < 6; ny++) {
        const px = nx ? 242 : 14;
        const py = 36 + ny * 36;
        cr.beginPath(); cr.arc(px, py, 3, 0, Math.PI * 2); cr.fill();
      }
    }

    // 5. Woven wicker market basket (256x256 albedo + bump)
    const [wkC, wk] = mkCanvas(256, 256);
    const [wkBC, wkB] = mkCanvas(256, 256);
    wk.fillStyle = '#6E451B'; wk.fillRect(0, 0, 256, 256);
    wkB.fillStyle = '#252525'; wkB.fillRect(0, 0, 256, 256);
    for (let row = 0; row < 16; row++) {
      const y = row * 16;
      const off = (row % 2) * 16;
      for (let x = -16; x < 272; x += 32) {
        const col = (row + (x / 32)) % 2 === 0 ? '#AE7B41' : '#966530';
        wk.fillStyle = col;
        wk.beginPath();
        if (wk.roundRect) wk.roundRect(x + off + 1, y + 2, 29, 12, 5);
        else wk.rect(x + off + 1, y + 2, 29, 12);
        wk.fill();
        wk.fillStyle = 'rgba(255,222,168,0.28)';
        wk.fillRect(x + off + 4, y + 3, 22, 3);
        wkB.fillStyle = '#D8D8D8';
        wkB.fillRect(x + off + 2, y + 3, 27, 10);
      }
    }

    // 6. Three ornate Persian carpets (256x256, ClampToEdge)
    function makeCarpet(bg, inner, accent, gold) {
      const [c, g] = mkCanvas(256, 256);
      g.fillStyle = bg; g.fillRect(0, 0, 256, 256);
      g.strokeStyle = gold; g.lineWidth = 10; g.strokeRect(12, 12, 232, 212);
      g.strokeStyle = accent; g.lineWidth = 6; g.strokeRect(24, 24, 208, 188);
      g.fillStyle = inner; g.fillRect(34, 34, 188, 168);
      // Border diamond motifs
      g.fillStyle = gold;
      for (let i = 36; i <= 212; i += 22) {
        g.fillRect(i, 10, 6, 6); g.fillRect(i, 216, 6, 6);
      }
      // Central ornate medallion
      g.save(); g.translate(128, 118);
      g.fillStyle = bg;
      g.beginPath(); g.moveTo(0, -64); g.lineTo(54, 0); g.lineTo(0, 64); g.lineTo(-54, 0); g.closePath(); g.fill();
      g.strokeStyle = gold; g.lineWidth = 5; g.stroke();
      g.fillStyle = gold;
      g.beginPath(); g.moveTo(0, -34); g.lineTo(28, 0); g.lineTo(0, 34); g.lineTo(-28, 0); g.closePath(); g.fill();
      g.fillStyle = accent;
      g.beginPath(); g.arc(0, 0, 12, 0, Math.PI * 2); g.fill();
      g.restore();
      // Corner spandrels
      g.fillStyle = gold;
      [[42, 42], [214, 42], [42, 194], [214, 194]].forEach(([cx, cy]) => {
        g.beginPath(); g.arc(cx, cy, 10, 0, Math.PI * 2); g.fill();
      });
      // Bottom woven tassels
      g.fillStyle = '#EFE3C6';
      for (let x = 6; x < 252; x += 9) g.fillRect(x, 232, 3, 24);
      // Subtle wool weave texture
      for (let y = 0; y < 232; y += 3) {
        g.fillStyle = 'rgba(0,0,0,0.08)'; g.fillRect(0, y, 256, 1);
      }
      return finishTex(c, true, false);
    }

    // 7. Moroccan carved sandstone balcony parapet (256x128 albedo + bump)
    const [blC, bl] = mkCanvas(256, 128);
    const [blBC, blB] = mkCanvas(256, 128);
    bl.fillStyle = '#E6CE9E'; bl.fillRect(0, 0, 256, 128);
    blB.fillStyle = '#C8C8C8'; blB.fillRect(0, 0, 256, 128);
    bl.strokeStyle = '#9C7846'; bl.lineWidth = 6; bl.strokeRect(4, 4, 248, 120);
    for (let i = 0; i < 4; i++) {
      const cx = 32 + i * 64, cy = 64;
      bl.fillStyle = '#C6A570'; bl.fillRect(cx - 24, 18, 48, 92);
      blB.fillStyle = '#6E6E6E'; blB.fillRect(cx - 24, 18, 48, 92);
      bl.strokeStyle = '#F7E7C4'; bl.lineWidth = 3;
      bl.beginPath(); bl.moveTo(cx, 28); bl.lineTo(cx + 18, cy); bl.lineTo(cx, 100); bl.lineTo(cx - 18, cy); bl.closePath(); bl.stroke();
      blB.strokeStyle = '#FFFFFF'; blB.lineWidth = 4; blB.stroke();
      bl.fillStyle = '#8F6A3B'; bl.beginPath(); bl.arc(cx, cy, 8, 0, Math.PI * 2); bl.fill();
    }

    // 8. Corrugated steel gate (256x256 albedo + bump)
    const [cgC, cg] = mkCanvas(256, 256);
    const [cgBC, cgB] = mkCanvas(256, 256);
    for (let x = 0; x < 256; x += 16) {
      const grd = cg.createLinearGradient(x, 0, x + 16, 0);
      grd.addColorStop(0.0, '#596370');
      grd.addColorStop(0.42, '#BCC5CF');
      grd.addColorStop(0.58, '#A6B0BC');
      grd.addColorStop(1.0, '#4E5763');
      cg.fillStyle = grd; cg.fillRect(x, 0, 16, 256);
      const bgrd = cgB.createLinearGradient(x, 0, x + 16, 0);
      bgrd.addColorStop(0.0, '#282828'); bgrd.addColorStop(0.5, '#F0F0F0'); bgrd.addColorStop(1.0, '#282828');
      cgB.fillStyle = bgrd; cgB.fillRect(x, 0, 16, 256);
    }
    const rg = cg.createLinearGradient(0, 200, 0, 256);
    rg.addColorStop(0, 'rgba(130,72,36,0)'); rg.addColorStop(1, 'rgba(120,64,28,0.42)');
    cg.fillStyle = rg; cg.fillRect(0, 200, 256, 56);

    // 9. Industrial oil drum barrel (256x256 albedo + bump)
    const [brC, br] = mkCanvas(256, 256);
    const [brBC, brB] = mkCanvas(256, 256);
    br.fillStyle = '#4B5B66'; br.fillRect(0, 0, 256, 256);
    brB.fillStyle = '#909090'; brB.fillRect(0, 0, 256, 256);
    br.fillStyle = '#D9DEE3'; br.fillRect(0, 108, 256, 38);
    br.fillStyle = '#B84B32'; br.fillRect(0, 120, 256, 14);
    [76, 178].forEach((ry) => {
      br.fillStyle = '#6E7F8A'; br.fillRect(0, ry, 256, 10);
      br.fillStyle = '#2B353D'; br.fillRect(0, ry + 10, 256, 4);
      brB.fillStyle = '#FFFFFF'; brB.fillRect(0, ry, 256, 10);
    });
    for (let i = 0; i < 160; i++) {
      br.fillStyle = rnd() < 0.5 ? 'rgba(130,68,34,0.3)' : 'rgba(220,226,232,0.16)';
      br.fillRect(rnd() * 256, rnd() * 256, 3 + rnd() * 8, 2 + rnd() * 4);
    }

    // 10. Recessed dark window with sky reflection (128x256 albedo)
    const [wnC, wn] = mkCanvas(128, 256);
    wn.fillStyle = '#4B3E2E'; wn.fillRect(0, 0, 128, 256);
    wn.fillStyle = '#1D2C34'; wn.fillRect(14, 18, 100, 220);
    const wgl = wn.createLinearGradient(14, 18, 114, 238);
    wgl.addColorStop(0, '#3D6278'); wgl.addColorStop(0.5, '#1B2A33'); wgl.addColorStop(1, '#0F181F');
    wn.fillStyle = wgl; wn.fillRect(20, 24, 88, 208);
    // Diagonal sky reflection highlight
    wn.fillStyle = 'rgba(180,224,255,0.22)';
    wn.beginPath(); wn.moveTo(22, 130); wn.lineTo(95, 26); wn.lineTo(106, 26); wn.lineTo(22, 155); wn.closePath(); wn.fill();
    // Wooden mullions
    wn.fillStyle = '#2F393D';
    wn.fillRect(60, 18, 8, 220);
    wn.fillRect(14, 118, 100, 8);
    wn.strokeStyle = '#6D5A43'; wn.lineWidth = 5; wn.strokeRect(12, 16, 104, 224);

    // 11. KET CAFE vintage wall plaque (256x128)
    const [cfC, cf] = mkCanvas(256, 128);
    cf.fillStyle = '#E8BE4D'; cf.fillRect(0, 0, 256, 128);
    cf.strokeStyle = '#5C3A16'; cf.lineWidth = 8; cf.strokeRect(8, 8, 240, 112);
    cf.strokeStyle = '#7A4E1D'; cf.lineWidth = 2; cf.strokeRect(18, 18, 220, 92);
    cf.fillStyle = '#3E230B';
    cf.textAlign = 'center';
    cf.font = '800 44px "Barlow Condensed", Georgia, serif';
    cf.fillText('KET CAFE', 128, 66);
    cf.font = '700 20px "Be Vietnam Pro", Arial, sans-serif';
    cf.fillText('☕  SANDSTORM  ☕', 128, 96);

    // 12. Brushed dark gunmetal (256x256 albedo + bump)
    const [gmC, gm] = mkCanvas(256, 256);
    const [gmBC, gmB] = mkCanvas(256, 256);
    gm.fillStyle = '#262C35'; gm.fillRect(0, 0, 256, 256);
    gmB.fillStyle = '#888888'; gmB.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y++) {
      gm.fillStyle = y % 3 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.06)';
      gm.fillRect(0, y, 256, 1);
      gmB.fillStyle = y % 2 === 0 ? '#969696' : '#787878';
      gmB.fillRect(0, y, 256, 1);
    }

    // 13. Fiery volumetric muzzle flash sprite (256x256 alpha)
    const [mfC, mf] = mkCanvas(256, 256);
    mf.clearRect(0, 0, 256, 256);
    const mGrad = mf.createRadialGradient(128, 128, 6, 128, 128, 118);
    mGrad.addColorStop(0.0, 'rgba(255,255,240,1.0)');
    mGrad.addColorStop(0.24, 'rgba(255,220,90,0.95)');
    mGrad.addColorStop(0.55, 'rgba(255,120,24,0.68)');
    mGrad.addColorStop(1.0, 'rgba(255,60,0,0)');
    mf.fillStyle = mGrad; mf.fillRect(0, 0, 256, 256);
    for (let a = 0; a < 10; a++) {
      const ang = (a / 10) * Math.PI * 2 + rnd() * 0.25;
      const len = 72 + rnd() * 52;
      mf.save(); mf.translate(128, 128); mf.rotate(ang);
      const spg = mf.createLinearGradient(0, 0, len, 0);
      spg.addColorStop(0, 'rgba(255,245,190,0.92)');
      spg.addColorStop(0.5, 'rgba(255,145,25,0.62)');
      spg.addColorStop(1, 'rgba(255,70,0,0)');
      mf.fillStyle = spg;
      mf.beginPath(); mf.moveTo(0, -14); mf.lineTo(len, 0); mf.lineTo(0, 14); mf.closePath(); mf.fill();
      mf.restore();
    }

    // 14. Soft gun smoke puff (128x128)
    const [smC, sm] = mkCanvas(128, 128);
    const smg = sm.createRadialGradient(64, 64, 6, 64, 64, 58);
    smg.addColorStop(0, 'rgba(225,220,210,0.55)');
    smg.addColorStop(0.5, 'rgba(195,188,175,0.28)');
    smg.addColorStop(1, 'rgba(180,170,155,0)');
    sm.fillStyle = smg; sm.fillRect(0, 0, 128, 128);

    // 15. Soft ground contact AO shadow blob (128x128)
    const [aoC, ao] = mkCanvas(128, 128);
    const aog = ao.createRadialGradient(64, 64, 10, 64, 64, 62);
    aog.addColorStop(0, 'rgba(22,16,10,0.52)');
    aog.addColorStop(0.58, 'rgba(22,16,10,0.26)');
    aog.addColorStop(1, 'rgba(22,16,10,0)');
    ao.fillStyle = aog; ao.fillRect(0, 0, 128, 128);

    _atlas = {
      cobble: finishTex(cbC, true), cobbleB: finishTex(cbBC, false),
      plaster: finishTex(plC, true), plasterB: finishTex(plBC, false),
      plasterUpper: finishTex(puC, true), plasterUpperB: finishTex(puBC, false),
      crate: finishTex(crC, true), crateB: finishTex(crBC, false),
      wicker: finishTex(wkC, true), wickerB: finishTex(wkBC, false),
      carpetA: makeCarpet('#8C2323', '#6E1818', '#1F2F4D', '#D9A84C'),
      carpetB: makeCarpet('#B56B2A', '#8E4E1B', '#4F1F24', '#F0D59E'),
      carpetC: makeCarpet('#2C3F66', '#9A2C2A', '#1F2C48', '#E3B961'),
      balcony: finishTex(blC, true), balconyB: finishTex(blBC, false),
      corrugated: finishTex(cgC, true), corrugatedB: finishTex(cgBC, false),
      barrel: finishTex(brC, true), barrelB: finishTex(brBC, false),
      windowArch: finishTex(wnC, true, false),
      cafeSign: finishTex(cfC, true, false),
      gunMetal: finishTex(gmC, true), gunMetalB: finishTex(gmBC, false),
      muzzleFire: finishTex(mfC, true, false),
      smokePuff: finishTex(smC, true, false),
      aoBlob: finishTex(aoC, true, false)
    };
    return _atlas;
  }

  function cloneRepeat(tex, rx, ry) {
    const t = tex.clone();
    t.needsUpdate = true;
    t.repeat.set(rx, ry);
    return t;
  }

  /* ==================== PMREM SKY ENVIRONMENT REFLECTIONS ==================== */
  function createEnvironment(renderer, scene) {
    try {
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envScene = new THREE.Scene();
      const [c, g] = mkCanvas(256, 128);
      const gr = g.createLinearGradient(0, 0, 0, 128);
      gr.addColorStop(0.0, '#1D52A8');
      gr.addColorStop(0.45, '#72B0EA');
      gr.addColorStop(0.55, '#EBD6B4');
      gr.addColorStop(1.0, '#9B7A50');
      g.fillStyle = gr; g.fillRect(0, 0, 256, 128);
      const envTex = finishTex(c, true, false);
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(20, 16, 12),
        new THREE.MeshBasicMaterial({ map: envTex, side: THREE.BackSide })
      );
      envScene.add(dome);
      const sunSpot = new THREE.Mesh(
        new THREE.SphereGeometry(2.2, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xFFF3CE })
      );
      sunSpot.position.set(12, 11, 8);
      envScene.add(sunSpot);
      const rt = pmrem.fromScene(envScene, 0.04);
      scene.environment = rt.texture;
      dome.geometry.dispose();
      dome.material.dispose();
      sunSpot.geometry.dispose();
      sunSpot.material.dispose();
      envTex.dispose();
      pmrem.dispose();
    } catch (_) {}
  }

  /* ==================== MEDITERRANEAN SKY DOME ==================== */
  function createSkyDome() {
    const [c, g] = mkCanvas(512, 256);
    const grad = g.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0.0, '#1C4FA1');
    grad.addColorStop(0.26, '#3F7FCE');
    grad.addColorStop(0.48, '#8EC1EE');
    grad.addColorStop(0.64, '#E8D8BC');
    grad.addColorStop(0.76, '#D9C096');
    grad.addColorStop(1.0, '#B89B6E');
    g.fillStyle = grad; g.fillRect(0, 0, 512, 256);

    // Soft sunlit cirrus/cumulus cloud streaks blended into the Mediterranean sky
    const rnd = mulberry32(9911);
    for (let i = 0; i < 65; i++) {
      const cx = rnd() * 512;
      const cy = 28 + rnd() * 92;
      const rx = 18 + rnd() * 64;
      const ry = 4 + rnd() * 12;
      const cg = g.createRadialGradient(cx, cy, 2, cx, cy, rx);
      cg.addColorStop(0, `rgba(255,250,242,${0.08 + rnd() * 0.22})`);
      cg.addColorStop(1, 'rgba(255,250,242,0)');
      g.save(); g.translate(cx, cy); g.scale(1, ry / rx); g.translate(-cx, -cy);
      g.fillStyle = cg; g.beginPath(); g.arc(cx, cy, rx, 0, Math.PI * 2); g.fill();
      g.restore();
    }

    const tex = finishTex(c, true, false);
    return new THREE.Mesh(
      new THREE.SphereGeometry(140, 28, 18),
      new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false })
    );
  }

  /* ==================== SANDSTONE MULTI-STORY COURTYARD MAP ==================== */
  function buildSandstoneMap(scene, colliders, worldMeshes) {
    const A = getAtlas();
    const carpets = [A.carpetA, A.carpetB, A.carpetC];
    const aoMat = new THREE.MeshBasicMaterial({ map: A.aoBlob, transparent: true, opacity: 0.62, depthWrite: false });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xBCA278, roughness: 0.92, metalness: 0.02, envMapIntensity: 0.25 });
    const darkIronMat = new THREE.MeshStandardMaterial({ color: 0x1F242B, roughness: 0.52, metalness: 0.65, envMapIntensity: 0.4 });
    const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x4A3420, roughness: 0.9, metalness: 0.02, envMapIntensity: 0.2 });
    const acMat = new THREE.MeshStandardMaterial({ color: 0xA8A49B, roughness: 0.62, metalness: 0.28, envMapIntensity: 0.3 });
    const barrelMat = new THREE.MeshStandardMaterial({ map: A.barrel, bumpMap: A.barrelB, bumpScale: 0.035, roughness: 0.48, metalness: 0.58, envMapIntensity: 0.45 });
    const wickerMat = new THREE.MeshStandardMaterial({ map: A.wicker, bumpMap: A.wickerB, bumpScale: 0.055, roughness: 0.94, metalness: 0.0, envMapIntensity: 0.2 });
    const corrMat = new THREE.MeshStandardMaterial({ map: cloneRepeat(A.corrugated, 2, 1), bumpMap: cloneRepeat(A.corrugatedB, 2, 1), bumpScale: 0.06, roughness: 0.45, metalness: 0.62, envMapIntensity: 0.45 });
    const winMat = new THREE.MeshStandardMaterial({ map: A.windowArch, roughness: 0.28, metalness: 0.38, envMapIntensity: 0.5 });
    const balconyMat = new THREE.MeshStandardMaterial({ map: A.balcony, bumpMap: A.balconyB, bumpScale: 0.055, roughness: 0.88, metalness: 0.02, envMapIntensity: 0.25 });

    function plasterMat(rx, ry, upper = false) {
      return new THREE.MeshStandardMaterial({
        map: cloneRepeat(upper ? A.plasterUpper : A.plaster, rx, ry),
        bumpMap: cloneRepeat(upper ? A.plasterUpperB : A.plasterB, rx, ry),
        bumpScale: upper ? 0.045 : 0.065,
        roughness: 0.94,
        metalness: 0.0,
        envMapIntensity: 0.22
      });
    }

    function addSolid(x, y, z, w, h, d, mat, registerCollider = true, cast = true) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      m.castShadow = cast;
      m.receiveShadow = true;
      scene.add(m);
      worldMeshes.push(m);
      if (registerCollider) {
        colliders.push({
          minX: x - w / 2, maxX: x + w / 2,
          minY: y - h / 2, maxY: y + h / 2,
          minZ: z - d / 2, maxZ: z + d / 2
        });
      }
      return m;
    }

    function addAO(x, z, sx, sz, op = 0.58) {
      const m = aoMat;
      const p = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), op === 0.58 ? m : new THREE.MeshBasicMaterial({ map: A.aoBlob, transparent: true, opacity: op, depthWrite: false }));
      p.rotation.x = -Math.PI / 2;
      p.position.set(x, 0.022, z);
      scene.add(p);
    }

    function addCrate(x, y, z, s = 2.0, rotY = 0) {
      const mat = new THREE.MeshStandardMaterial({ map: A.crate, bumpMap: A.crateB, bumpScale: 0.05, roughness: 0.86, metalness: 0.02, envMapIntensity: 0.22 });
      const m = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), mat);
      m.position.set(x, y, z);
      m.rotation.y = rotY;
      m.castShadow = true;
      m.receiveShadow = true;
      scene.add(m);
      worldMeshes.push(m);
      if (y - s / 2 < 2.2) {
        const hs = s * 0.52;
        colliders.push({ minX: x - hs, maxX: x + hs, minY: y - s / 2, maxY: y + s / 2, minZ: z - hs, maxZ: z + hs });
      }
      if (y - s / 2 < 0.35) addAO(x, z, s * 1.65, s * 1.65, 0.52);
    }

    function addBasket(x, z, r = 0.62, h = 1.05) {
      const grp = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.12, r * 0.84, h, 14), wickerMat);
      body.position.y = h / 2;
      body.castShadow = true;
      body.receiveShadow = true;
      const rim = new THREE.Mesh(new THREE.TorusGeometry(r * 1.1, 0.075, 8, 16), wickerMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = h;
      const topFill = new THREE.Mesh(
        new THREE.CircleGeometry(r * 1.04, 12),
        new THREE.MeshStandardMaterial({ color: 0xC8A15E, roughness: 0.96 })
      );
      topFill.rotation.x = -Math.PI / 2;
      topFill.position.y = h - 0.05;
      grp.add(body, rim, topFill);
      grp.position.set(x, 0, z);
      scene.add(grp);
      worldMeshes.push(body);
      colliders.push({ minX: x - r, maxX: x + r, minY: 0, maxY: h, minZ: z - r, maxZ: z + r });
      addAO(x, z, r * 3.1, r * 3.1, 0.5);
    }

    function addBarrel(x, z) {
      const grp = new THREE.Group();
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 1.32, 16), barrelMat);
      cyl.position.y = 0.66;
      cyl.castShadow = true;
      cyl.receiveShadow = true;
      const rimTop = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.032, 6, 16), darkIronMat);
      rimTop.rotation.x = Math.PI / 2; rimTop.position.y = 1.31;
      const rimBot = rimTop.clone(); rimBot.position.y = 0.03;
      grp.add(cyl, rimTop, rimBot);
      grp.position.set(x, 0, z);
      scene.add(grp);
      worldMeshes.push(cyl);
      colliders.push({ minX: x - 0.5, maxX: x + 0.5, minY: 0, maxY: 1.32, minZ: z - 0.5, maxZ: z + 0.5 });
      addAO(x, z, 1.6, 1.6, 0.52);
    }

    function addCarpet(x, y, z, w, h, rotY, variant = 0) {
      const mat = new THREE.MeshStandardMaterial({
        map: carpets[variant % carpets.length],
        roughness: 0.94,
        metalness: 0.02,
        side: THREE.DoubleSide
      });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      m.position.set(x, y, z);
      m.rotation.y = rotY;
      m.rotation.x = 0.035;
      m.castShadow = true;
      scene.add(m);
    }

    function addWindow(x, y, z, w, h, rotY, hasAwning = false) {
      const grp = new THREE.Group();
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), winMat);
      grp.add(pane);
      const sill = new THREE.Mesh(new THREE.BoxGeometry(w + 0.28, 0.14, 0.28), trimMat);
      sill.position.set(0, -h / 2 - 0.05, 0.12);
      grp.add(sill);
      if (hasAwning) {
        const awn = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, 0.09, 0.65), new THREE.MeshStandardMaterial({ color: 0x355C3A, roughness: 0.88 }));
        awn.position.set(0, h / 2 + 0.08, 0.3);
        awn.rotation.x = 0.32;
        grp.add(awn);
      }
      grp.position.set(x, y, z);
      grp.rotation.y = rotY;
      scene.add(grp);
    }

    function addACUnit(x, y, z, rotY) {
      const grp = new THREE.Group();
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.72, 0.56), acMat);
      box.castShadow = true;
      const fan = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 12), darkIronMat);
      fan.rotation.x = Math.PI / 2;
      fan.position.set(-0.22, 0, 0.28);
      const bL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.58), darkIronMat);
      bL.position.set(-0.4, -0.4, -0.02);
      const bR = bL.clone(); bR.position.x = 0.4;
      grp.add(box, fan, bL, bR);
      grp.position.set(x, y, z);
      grp.rotation.y = rotY;
      scene.add(grp);
    }

    function addDrainpipe(x, z, h = 11.5) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, h, 8), darkIronMat);
      p.position.set(x, h / 2, z);
      p.castShadow = true;
      scene.add(p);
    }

    function addBalcony(x, y, z, w, d, rotY, carpetVariant = -1) {
      const grp = new THREE.Group();
      const slab = new THREE.Mesh(new THREE.BoxGeometry(w, 0.32, d), trimMat);
      slab.castShadow = true; slab.receiveShadow = true;
      grp.add(slab);
      const front = new THREE.Mesh(new THREE.BoxGeometry(w, 1.05, 0.22), balconyMat);
      front.position.set(0, 0.68, d / 2 - 0.11);
      front.castShadow = true; front.receiveShadow = true;
      grp.add(front);
      const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.05, d), trimMat);
      sideL.position.set(-w / 2 + 0.1, 0.68, 0);
      const sideR = sideL.clone(); sideR.position.x = w / 2 - 0.1;
      grp.add(sideL, sideR);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(w + 0.12, 0.08, 0.26), darkIronMat);
      rail.position.set(0, 1.24, d / 2 - 0.11);
      grp.add(rail);
      if (carpetVariant >= 0) {
        const rug = new THREE.Mesh(
          new THREE.PlaneGeometry(Math.min(2.6, w * 0.48), 2.85),
          new THREE.MeshStandardMaterial({ map: carpets[carpetVariant % carpets.length], roughness: 0.94, side: THREE.DoubleSide })
        );
        rug.position.set(0, -0.15, d / 2 + 0.06);
        rug.rotation.x = 0.04;
        rug.castShadow = true;
        grp.add(rug);
      }
      grp.position.set(x, y, z);
      grp.rotation.y = rotY;
      scene.add(grp);
    }

    function addCurvedPalm(x, z, rotY = 0) {
      const grp = new THREE.Group();
      const trMat = new THREE.MeshStandardMaterial({ color: 0x6F4A2B, roughness: 0.94 });
      const lfMat = new THREE.MeshStandardMaterial({ color: 0x326E30, roughness: 0.78, side: THREE.DoubleSide });
      let cx = 0, cy = 0;
      for (let i = 0; i < 8; i++) {
        const hSeg = 1.25;
        const rBot = 0.42 - i * 0.028;
        const rTop = 0.39 - i * 0.028;
        const seg = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, hSeg, 9), trMat);
        seg.position.set(cx, cy + hSeg / 2, 0);
        seg.rotation.z = -0.055 * (i + 1) * 0.6;
        seg.castShadow = true;
        grp.add(seg);
        cx += 0.08 * (i + 1) * 0.38;
        cy += hSeg - 0.08;
      }
      const crownX = cx, crownY = cy + 0.1;
      for (let f = 0; f < 9; f++) {
        const ang = (f / 9) * Math.PI * 2;
        const frond = new THREE.Group();
        frond.position.set(crownX, crownY, 0);
        frond.rotation.y = ang;
        const seg1 = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.08, 0.72), lfMat);
        seg1.position.set(1.0, 0.35, 0); seg1.rotation.z = 0.28; seg1.castShadow = true;
        const seg2 = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.06, 0.56), lfMat);
        seg2.position.set(2.75, 0.25, 0); seg2.rotation.z = -0.32; seg2.castShadow = true;
        const seg3 = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.05, 0.3), lfMat);
        seg3.position.set(4.1, -0.45, 0); seg3.rotation.z = -0.68;
        frond.add(seg1, seg2, seg3);
        grp.add(frond);
      }
      grp.position.set(x, 0, z);
      grp.rotation.y = rotY;
      scene.add(grp);
    }

    function addPowerLine(p1, p2, sag = 1.6) {
      const mid = new THREE.Vector3((p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2 - sag, (p1[2] + p2[2]) / 2);
      const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(...p1), mid, new THREE.Vector3(...p2)]);
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.036, 5, false), darkIronMat);
      scene.add(mesh);
    }

    // 1. Cobblestone plaza floor (72x72) + perimeter sandstone sidewalk curbs
    const floorMat = new THREE.MeshStandardMaterial({
      map: cloneRepeat(A.cobble, 16, 16),
      bumpMap: cloneRepeat(A.cobbleB, 16, 16),
      bumpScale: 0.12,
      roughness: 0.94,
      metalness: 0.0,
      envMapIntensity: 0.18
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(72, 72), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Subtle decorative central courtyard curb border
    const curbH = 0.08;
    [[-6.8, 0, 0.5, 13.6], [6.8, 0, 0.5, 13.6], [0, -6.8, 13.6, 0.5], [0, 6.8, 13.6, 0.5]].forEach(([cx, cz, cw, cd]) => {
      const c = new THREE.Mesh(new THREE.BoxGeometry(cw, curbH, cd), trimMat);
      c.position.set(cx, curbH / 2, cz); c.receiveShadow = true;
      scene.add(c);
    });

    // 2. Perimeter Lower Sandstone Walls (±32, keeping exact playable ±30.2 bounds)
    addSolid(0, 2.3, -32, 66, 4.6, 2, plasterMat(12, 1), true);
    addSolid(0, 2.3, 32, 66, 4.6, 2, plasterMat(12, 1), true);
    addSolid(-32, 2.3, 0, 2, 4.6, 66, plasterMat(12, 1), true);
    addSolid(32, 2.3, 0, 2, 4.6, 66, plasterMat(12, 1), true);

    // Stone coping cap along perimeter lower walls
    addSolid(0, 4.68, -31.8, 66, 0.28, 2.35, trimMat, false);
    addSolid(0, 4.68, 31.8, 66, 0.28, 2.35, trimMat, false);
    addSolid(-31.8, 4.68, 0, 2.35, 0.28, 66, trimMat, false);
    addSolid(31.8, 4.68, 0, 2.35, 0.28, 66, trimMat, false);

    // Multi-story Mediterranean sandstone buildings behind ALL 4 sides!
    const upperBuildings = [
      // North (-Z) facing +Z
      { x: -19, y: 8.6, z: -34.2, w: 15, h: 8.4, d: 4.5, ry: 0, wins: 3, bal: 0, rug: 0, ac: true },
      { x: -3, y: 10.2, z: -34.8, w: 14, h: 11.4, d: 5.5, ry: 0, wins: 3, bal: 2, rug: 1, ac: true, cafe: true },
      { x: 14, y: 9.0, z: -34.2, w: 16, h: 9.2, d: 4.5, ry: 0, wins: 3, bal: 1, rug: 2, ac: false },
      { x: 27, y: 7.4, z: -34.0, w: 9, h: 6.2, d: 4.2, ry: 0, wins: 2, bal: -1, rug: -1, ac: false },
      // South (+Z) facing -Z
      { x: -16, y: 9.2, z: 34.4, w: 16, h: 9.4, d: 4.8, ry: Math.PI, wins: 3, bal: 1, rug: 2, ac: true },
      { x: 2, y: 10.0, z: 34.8, w: 15, h: 11.0, d: 5.4, ry: Math.PI, wins: 3, bal: 0, rug: 0, ac: false },
      { x: 20, y: 8.4, z: 34.2, w: 14, h: 8.0, d: 4.4, ry: Math.PI, wins: 3, bal: -1, rug: -1, ac: true },
      // West (-X) facing +X
      { x: -34.4, y: 9.4, z: -15, w: 16, h: 9.8, d: 4.8, ry: Math.PI / 2, wins: 3, bal: 0, rug: 1, ac: true },
      { x: -34.8, y: 8.8, z: 4, w: 15, h: 8.6, d: 5.0, ry: Math.PI / 2, wins: 3, bal: 1, rug: 0, ac: false },
      { x: -34.2, y: 9.6, z: 21, w: 14, h: 10.2, d: 4.5, ry: Math.PI / 2, wins: 3, bal: -1, rug: -1, ac: true },
      // East (+X) facing -X
      { x: 34.4, y: 9.8, z: -16, w: 15, h: 10.6, d: 4.8, ry: -Math.PI / 2, wins: 3, bal: 2, rug: 0, ac: true },
      { x: 34.8, y: 8.6, z: 3, w: 15, h: 8.4, d: 5.2, ry: -Math.PI / 2, wins: 3, bal: 0, rug: 2, ac: false },
      { x: 34.2, y: 9.4, z: 20, w: 14, h: 9.8, d: 4.6, ry: -Math.PI / 2, wins: 3, bal: -1, rug: -1, ac: true }
    ];

    for (const b of upperBuildings) {
      const bw = (b.ry === 0 || b.ry === Math.PI) ? b.w : b.d;
      const bd = (b.ry === 0 || b.ry === Math.PI) ? b.d : b.w;
      addSolid(b.x, b.y, b.z, bw, b.h, bd, plasterMat(Math.max(2, Math.round(b.w / 4)), 2, true), false);
      // Roof cornice trim
      const cap = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.5, 0.35, bd + 0.5), trimMat);
      cap.position.set(b.x, b.y + b.h / 2 + 0.14, b.z);
      scene.add(cap);

      // Compute inward normal vector
      const nx = Math.sin(b.ry), nz = Math.cos(b.ry);
      const tx = Math.cos(b.ry), tz = -Math.sin(b.ry);
      const faceDist = (b.d / 2) + 0.08;
      // Windows across upper story
      for (let wi = 0; wi < b.wins; wi++) {
        const off = (wi - (b.wins - 1) / 2) * (b.w / (b.wins + 0.5));
        addWindow(b.x + nx * faceDist + tx * off, b.y - 0.8, b.z + nz * faceDist + tz * off, 1.45, 2.25, b.ry, wi === 1);
        if (b.h > 9.6) {
          addWindow(b.x + nx * faceDist + tx * off, b.y + 2.8, b.z + nz * faceDist + tz * off, 1.35, 1.9, b.ry, false);
        }
      }
      if (b.bal >= 0) {
        addBalcony(b.x + nx * (b.d / 2 + 0.72), 5.05, b.z + nz * (b.d / 2 + 0.72), Math.min(7.4, b.w * 0.55), 1.45, b.ry, b.rug);
      }
      if (b.ac) {
        addACUnit(b.x + nx * (b.d / 2 + 0.32) + tx * (b.w * 0.32), 6.2, b.z + nz * (b.d / 2 + 0.32) + tz * (b.w * 0.32), b.ry);
      }
      if (b.cafe) {
        const sign = new THREE.Mesh(
          new THREE.PlaneGeometry(2.6, 1.3),
          new THREE.MeshStandardMaterial({ map: A.cafeSign, roughness: 0.65 })
        );
        sign.position.set(b.x + nx * (b.d / 2 + 0.12) + tx * 4.2, 3.65, b.z + nz * (b.d / 2 + 0.12) + tz * 4.2);
        sign.rotation.y = b.ry;
        scene.add(sign);
      }
      // Corner iron drainpipe
      addDrainpipe(b.x + nx * (b.d / 2 + 0.15) - tx * (b.w * 0.44), b.z + nz * (b.d / 2 + 0.15) - tz * (b.w * 0.44), b.y + b.h / 2);
    }

    // Corrugated steel alley gates on perimeter lower walls
    const gateN = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 3.8), corrMat);
    gateN.position.set(14, 1.9, -30.92); scene.add(gateN);
    const gateS = gateN.clone(); gateS.position.set(-14, 1.9, 30.92); gateS.rotation.y = Math.PI; scene.add(gateS);
    const gateW = gateN.clone(); gateW.position.set(-30.92, 1.9, 13); gateW.rotation.y = Math.PI / 2; scene.add(gateW);
    const gateE = gateN.clone(); gateE.position.set(30.92, 1.9, -13); gateE.rotation.y = -Math.PI / 2; scene.add(gateE);

    // Sagging overhead catenary power lines crossing the blue sky
    addPowerLine([-31, 12.2, -16], [31, 11.4, -10], 2.2);
    addPowerLine([-31, 11.8, -15.3], [31, 10.9, -9.2], 2.5);
    addPowerLine([-14, 13.0, -31], [18, 12.0, 31], 2.8);
    addPowerLine([22, 12.5, -31], [-20, 11.6, 31], 2.6);

    // 3. Central Courtyard Crate Cluster + Woven Wicker Baskets
    addCrate(0, 1.15, 0, 2.3, 0.04);
    addCrate(2.5, 1.15, 0.42, 2.3, -0.05);
    addCrate(1.18, 3.2, 0.16, 1.85, 0.08);
    addCrate(-1.95, 0.8, 0.2, 1.6, 0.12);
    addBasket(-3.3, 1.35, 0.62, 1.05);
    addBasket(-2.45, 2.25, 0.56, 0.94);
    addBasket(3.9, -1.25, 0.65, 1.12);

    // 4. Four Tactical Courtyard Sandstone Divider Walls (±13, ±12) with coping caps & carpets
    const dividers = [
      [-13, -12, 0, 0], [13, -12, 0, 1], [-13, 12, Math.PI, 2], [13, 12, Math.PI, 0]
    ];
    for (const [dx, dz, rot, cVar] of dividers) {
      addSolid(dx, 2.4, dz, 9.5, 4.8, 1.8, plasterMat(2.5, 1.2), true);
      addSolid(dx, 4.92, dz, 9.85, 0.28, 2.15, trimMat, false);
      addAO(dx, dz, 11.5, 3.6, 0.46);
      const side = dz < 0 ? 0.96 : -0.96;
      addCarpet(dx + (dx < 0 ? 1.8 : -1.8), 3.35, dz + side, 2.3, 2.65, rot, cVar);
    }

    // 5. Stepped Sandstone Half-Walls (evoking foreground ledge cover in reference!)
    addSolid(-6.5, 0.68, 12, 3.8, 1.36, 1.15, plasterMat(1.2, 0.5), true);
    addSolid(-6.5, 1.4, 12, 4.0, 0.14, 1.32, trimMat, false);
    addBasket(-9.0, 12.1, 0.58, 0.98);
    addSolid(6.5, 0.68, -12, 3.8, 1.36, 1.15, plasterMat(1.2, 0.5), true);
    addSolid(6.5, 1.4, -12, 4.0, 0.14, 1.32, trimMat, false);
    addBasket(9.0, -12.1, 0.58, 0.98);

    // 6. Central Ornate Sandstone Archway Bridge (warm limestone replacing grey concrete)
    addSolid(-7.2, 3.6, 0, 2.2, 7.2, 2.4, plasterMat(1, 2), true);
    addSolid(7.2, 3.6, 0, 2.2, 7.2, 2.4, plasterMat(1, 2), true);
    addSolid(-7.2, 4.9, 0, 2.55, 0.34, 2.75, trimMat, false);
    addSolid(7.2, 4.9, 0, 2.55, 0.34, 2.75, trimMat, false);
    addSolid(0, 6.35, 0, 17.0, 1.65, 2.65, plasterMat(4, 0.7, true), true);
    addSolid(0, 7.25, 0, 17.3, 0.25, 2.95, trimMat, false);
    // Draped crimson carpet hanging from BOTH faces of central arch bridge
    addCarpet(0, 5.85, 1.39, 2.5, 2.75, 0, 0);
    addCarpet(0, 5.85, -1.39, 2.5, 2.75, Math.PI, 2);

    // 7. Flanking Industrial Crates & Weathered Oil Drums (±20, 0)
    addCrate(-20, 1.2, 0, 2.4, 0.03);
    addCrate(-20, 1.2, 2.75, 2.4, -0.06);
    addBarrel(-18.2, -1.9);
    addBarrel(-17.4, -2.5);
    addCrate(20, 1.2, -1.0, 2.4, -0.04);
    addCrate(20, 3.35, -1.0, 1.9, 0.09);
    addBarrel(18.1, 1.5);
    addBarrel(17.5, 2.35);

    // 8. North & South Sandstone Guardhouses (0, ±23) — keeping SPAWNS (0, ±14) wide open!
    for (const gz of [-23, 23]) {
      const fRot = gz < 0 ? 0 : Math.PI;
      const nz = gz < 0 ? 3.06 : -3.06;
      addSolid(0, 2.3, gz, 10.5, 4.6, 6.0, plasterMat(3, 1.4), true);
      addSolid(0, 4.72, gz, 10.9, 0.34, 6.4, trimMat, false);
      addWindow(-2.6, 2.6, gz + nz, 1.35, 1.95, fRot, false);
      addWindow(2.6, 2.6, gz + nz, 1.35, 1.95, fRot, false);
      addACUnit(4.6, 3.2, gz + (gz < 0 ? 1.5 : -1.5), gz < 0 ? Math.PI / 2 : -Math.PI / 2);
      addAO(0, gz, 12.6, 7.8, 0.48);
    }

    // Extra side crates & corner watchtowers (keeping all 12 SPAWNS clear!)
    addCrate(-10, 1.1, 21, 2.2, 0.05);
    addCrate(10, 1.1, -21, 2.2, -0.05);
    for (const [tx, tz, rot] of [[-22, -20, Math.PI * 0.25], [22, 20, -Math.PI * 0.75]]) {
      addSolid(tx, 3.4, tz, 5.2, 6.8, 5.2, plasterMat(1.6, 2), true);
      addSolid(tx, 6.95, tz, 5.7, 0.38, 5.7, trimMat, false);
      addWindow(tx + (tx < 0 ? 2.66 : -2.66), 4.6, tz, 1.25, 1.75, tx < 0 ? Math.PI / 2 : -Math.PI / 2, true);
      addWindow(tx, 4.6, tz + (tz < 0 ? 2.66 : -2.66), 1.25, 1.75, tz < 0 ? 0 : Math.PI, false);
      addDrainpipe(tx + (tx < 0 ? 2.62 : -2.62), tz + (tz < 0 ? 2.4 : -2.4), 7.0);
    }

    // Curved Mediterranean date palms rising above courtyard corners
    addCurvedPalm(-27.2, 27.0, 0.7);
    addCurvedPalm(27.2, -27.0, 3.8);
    addCurvedPalm(-28.0, -10.5, 0.2);
    addCurvedPalm(28.0, 10.5, 3.3);

    // Ultra-subtle high altitude cloud wisps (sky dome carries primary clouds naturally!)
    const clouds = [];
    const cloudMat = new THREE.MeshBasicMaterial({ color: 0xFFFDF8, transparent: true, opacity: 0.14, fog: false });
    for (let i = 0; i < 6; i++) {
      const cg = new THREE.Group();
      const s1 = new THREE.Mesh(new THREE.PlaneGeometry(24, 6), cloudMat);
      s1.rotation.x = Math.PI / 2;
      cg.add(s1);
      cg.position.set(-55 + (i * 25) % 110, 38 + (i % 3) * 4, -55 + (i * 31) % 110);
      scene.add(cg);
      clouds.push(cg);
    }

    // Subtle sunlit desert dust motes
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = new Float32Array(130 * 3);
    const drnd = mulberry32(4207);
    for (let i = 0; i < 130; i++) {
      dustPos[i * 3] = (drnd() - 0.5) * 56;
      dustPos[i * 3 + 1] = 0.8 + drnd() * 9;
      dustPos[i * 3 + 2] = (drnd() - 0.5) * 56;
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustPts = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({ color: 0xFFF2CC, size: 0.12, transparent: true, opacity: 0.45 })
    );
    scene.add(dustPts);

    return { clouds, dustPts };
  }

  /* ==================== GLOVED TACTICAL 8-CATEGORY / 100-GUN FPS WEAPONS ==================== */
  function resolveWeaponSpec(input) {
    if (input && typeof input === 'object' && input.cat) return input;
    const legacy = {
      triggerman: { cat: 'ar', primaryCol: 0x262C35, accentCol: 0x6B3B1B, glowCol: 0, silenced: false, barrelScale: 1.0, rotary: false },
      hunter: { cat: 'sniper', primaryCol: 0x3D4C30, accentCol: 0x1F242B, glowCol: 0, silenced: false, barrelScale: 1.0, rotary: false },
      smg: { cat: 'smg', primaryCol: 0x22272F, accentCol: 0x9C6B2E, glowCol: 0, silenced: false, barrelScale: 0.9, rotary: false },
      vince: { cat: 'shotgun', primaryCol: 0x262C35, accentCol: 0x6B3B1B, glowCol: 0, silenced: false, barrelScale: 1.0, rotary: false }
    };
    return legacy[input] || legacy.triggerman;
  }

  function disposeGunChildren(gunGroup) {
    while (gunGroup.children.length) {
      const child = gunGroup.children[0];
      child.traverse((obj) => {
        if (obj.geometry && typeof obj.geometry.dispose === 'function') obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m && m.dispose && m.dispose());
          else if (obj.material.dispose) obj.material.dispose();
        }
      });
      gunGroup.remove(child);
    }
  }

  function buildWeaponViewmodel(gunGroup, weaponOrClsId) {
    disposeGunChildren(gunGroup);
    const A = getAtlas();
    const spec = resolveWeaponSpec(weaponOrClsId);
    const cat = spec.cat || 'ar';
    const bScale = Math.max(0.72, Math.min(1.32, spec.barrelScale || 1.0));
    const hasGlow = Boolean(spec.glowCol);

    const steelMat = new THREE.MeshStandardMaterial({
      map: A.gunMetal, bumpMap: A.gunMetalB, bumpScale: 0.02,
      color: spec.primaryCol !== undefined ? spec.primaryCol : 0x262C35,
      roughness: 0.36, metalness: 0.72, envMapIntensity: 0.45
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: spec.accentCol !== undefined ? spec.accentCol : 0x6B3B1B,
      roughness: 0.56, metalness: 0.25, envMapIntensity: 0.32
    });
    const polymerMat = new THREE.MeshStandardMaterial({ color: 0x181C23, roughness: 0.68, metalness: 0.14, envMapIntensity: 0.22 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xC69A3B, roughness: 0.3, metalness: 0.82, envMapIntensity: 0.5 });
    const glowMat = hasGlow ? new THREE.MeshBasicMaterial({ color: spec.glowCol }) : null;
    const sleeveMat = new THREE.MeshStandardMaterial({ color: 0x1D222A, roughness: 0.96, metalness: 0.0, envMapIntensity: 0.12 });
    const gloveMat = new THREE.MeshStandardMaterial({ color: 0x12151B, roughness: 0.82, metalness: 0.06, envMapIntensity: 0.18 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xB8855D, roughness: 0.8, envMapIntensity: 0.18 });
    const glowGreen = new THREE.MeshBasicMaterial({ color: 0x4ADE80 });
    const glowRed = new THREE.MeshBasicMaterial({ color: 0xFF3B3B });

    let muzzleZ = -0.96;
    let muzzleY = 0.04;
    let rotaryGroup = null;

    if (cat === 'smg') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.14, 0.58), steelMat);
      body.position.set(0, -0.015, -0.18);
      const topSlide = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.062, 0.52), accentMat);
      topSlide.position.set(0, 0.072, -0.2);
      const topMag = new THREE.Mesh(
        new THREE.BoxGeometry(0.076, 0.036, 0.32),
        glowMat || new THREE.MeshStandardMaterial({ color: spec.accentCol || 0x7C5A28, roughness: 0.32, metalness: 0.3, transparent: true, opacity: 0.86 })
      );
      topMag.position.set(0, 0.098, -0.14);
      const sightRail = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.022, 0.26), polymerMat);
      sightRail.position.set(0, 0.142, -0.26);
      const fPost = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.06, 0.04), steelMat);
      fPost.position.set(0, 0.142, -0.37);
      const bLen = 0.24 * bScale;
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, bLen, 12), steelMat);
      barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.04, -0.45 - bLen / 2);
      gunGroup.add(body, topSlide, topMag, sightRail, fPost, barrel);
      muzzleZ = -0.46 - bLen; muzzleY = 0.04;
    } else if (cat === 'sniper' || cat === 'dmr') {
      const isDmr = cat === 'dmr';
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.13, isDmr ? 0.68 : 0.78), steelMat);
      chassis.position.set(0, -0.02, -0.22);
      const gripWrap = new THREE.Mesh(new THREE.BoxGeometry(0.116, 0.09, 0.28), accentMat);
      gripWrap.position.set(0, -0.025, -0.46);
      const bLen = (isDmr ? 0.54 : 0.7) * bScale;
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, bLen, 14), steelMat);
      barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.04, -0.5 - bLen / 2);
      const brake = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.048, 0.11), brassMat);
      brake.position.set(0, 0.04, -0.5 - bLen);
      const scope = new THREE.Mesh(new THREE.CylinderGeometry(isDmr ? 0.032 : 0.042, isDmr ? 0.028 : 0.036, isDmr ? 0.32 : 0.44, 16), polymerMat);
      scope.rotation.x = Math.PI / 2; scope.position.set(0, 0.132, -0.26);
      const lens = new THREE.Mesh(
        new THREE.CircleGeometry(isDmr ? 0.026 : 0.036, 14),
        glowMat || new THREE.MeshStandardMaterial({ color: 0x38BDF8, roughness: 0.08, metalness: 0.92 })
      );
      lens.position.set(0, 0.132, isDmr ? -0.098 : -0.038);
      const m1 = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.075, 0.03), steelMat); m1.position.set(0, 0.085, -0.18);
      const m2 = m1.clone(); m2.position.z = -0.36;
      const mag = new THREE.Mesh(new THREE.BoxGeometry(0.062, isDmr ? 0.19 : 0.16, 0.13), accentMat); mag.position.set(0, -0.14, -0.28);
      const bolt = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 10), brassMat); bolt.position.set(0.082, 0.02, -0.08);
      gunGroup.add(chassis, gripWrap, barrel, brake, scope, lens, m1, m2, mag, bolt);
      muzzleZ = -0.58 - bLen; muzzleY = 0.04;
    } else if (cat === 'shotgun') {
      const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.135, 0.48), steelMat);
      receiver.position.set(0, 0, -0.14);
      const bLen = 0.56 * bScale;
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.035, bLen, 14), steelMat);
      barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.045, -0.32 - bLen / 2);
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, bLen * 0.85, 12), polymerMat);
      tube.rotation.x = Math.PI / 2; tube.position.set(0, -0.025, -0.3 - bLen * 0.42);
      const pump = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.24, 12), accentMat);
      pump.rotation.x = Math.PI / 2; pump.position.set(0, -0.028, -0.46);
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), glowMat || glowRed);
      bead.position.set(0, 0.085, -0.3 - bLen);
      gunGroup.add(receiver, barrel, tube, pump, bead);
      const shellCol = new THREE.MeshStandardMaterial({ color: spec.glowCol || 0xDC2626, roughness: 0.35 });
      for (let i = 0; i < 4; i++) {
        const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.075, 8), shellCol);
        sh.position.set(-0.072, 0.01, -0.08 - i * 0.045);
        gunGroup.add(sh);
      }
      muzzleZ = -0.34 - bLen; muzzleY = 0.045;
    } else if (cat === 'lmg') {
      const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.16, 0.56), steelMat);
      receiver.position.set(0, 0.005, -0.18);
      const boxMag = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, 0.18), accentMat);
      boxMag.position.set(-0.01, -0.17, -0.26);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.032, 0.34), polymerMat);
      rail.position.set(0, 0.105, -0.18);
      gunGroup.add(receiver, boxMag, rail);
      const bLen = 0.56 * bScale;
      if (spec.rotary) {
        rotaryGroup = new THREE.Group();
        rotaryGroup.position.set(0, 0.025, -0.46 - bLen / 2);
        for (let bi = 0; bi < 6; bi++) {
          const ang = (bi / 6) * Math.PI * 2;
          const b = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, bLen + 0.08, 8), steelMat);
          b.rotation.x = Math.PI / 2;
          b.position.set(Math.cos(ang) * 0.038, Math.sin(ang) * 0.038, 0);
          rotaryGroup.add(b);
        }
        const clamp = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.045, 14), brassMat);
        clamp.rotation.x = Math.PI / 2; clamp.position.z = -bLen * 0.34;
        rotaryGroup.add(clamp);
        gunGroup.add(rotaryGroup);
        muzzleZ = -0.52 - bLen;
      } else {
        const shroud = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.042, 0.34, 10), polymerMat);
        shroud.rotation.x = Math.PI / 2; shroud.position.set(0, 0.035, -0.58);
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.023, 0.026, bLen, 12), steelMat);
        barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.035, -0.44 - bLen / 2);
        const handle = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.06, 0.14), accentMat);
        handle.position.set(0.05, 0.115, -0.34);
        gunGroup.add(shroud, barrel, handle);
        muzzleZ = -0.48 - bLen;
      }
      if (glowMat) {
        const strip = new THREE.Mesh(new THREE.BoxGeometry(0.152, 0.022, 0.42), glowMat);
        strip.position.set(0, 0.03, -0.18);
        gunGroup.add(strip);
      }
      muzzleY = 0.03;
    } else if (cat === 'pistol') {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.085, 0.34), polymerMat);
      frame.position.set(0, -0.02, -0.14);
      const slide = new THREE.Mesh(new THREE.BoxGeometry(0.074, 0.068, 0.38 * bScale), steelMat);
      slide.position.set(0, 0.042, -0.14 - (0.38 * (bScale - 1)) / 2);
      const grip = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.19, 0.088), accentMat);
      grip.position.set(0, -0.11, -0.02); grip.rotation.x = 0.22;
      const fDot = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.022, 0.02), glowMat || glowGreen);
      fDot.position.set(0, 0.086, -0.3 * bScale);
      gunGroup.add(frame, slide, grip, fDot);
      muzzleZ = -0.36 * bScale; muzzleY = 0.042;
    } else if (cat === 'special') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.145, 0.56), steelMat);
      body.position.set(0, 0, -0.18);
      const coreMat = glowMat || new THREE.MeshBasicMaterial({ color: 0x38BDF8 });
      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.48, 12), coreMat);
      core.rotation.x = Math.PI / 2; core.position.set(0, 0.04, -0.52);
      const railT = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.028, 0.68 * bScale), accentMat);
      railT.position.set(0, 0.095, -0.44 - (bScale - 1) * 0.2);
      const railB = railT.clone(); railB.position.y = -0.015;
      const mag = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.19, 0.12), coreMat);
      mag.position.set(0, -0.14, -0.24);
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.066, 0.01, 6, 16), coreMat);
      ring1.position.set(0, 0.04, -0.56);
      const ring2 = ring1.clone(); ring2.position.z = -0.76 * bScale;
      gunGroup.add(body, core, railT, railB, mag, ring1, ring2);
      muzzleZ = -0.82 * bScale - 0.1; muzzleY = 0.04;
    } else {
      // Assault Rifle (AR)
      const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.135, 0.48), steelMat);
      receiver.position.set(0, 0, -0.15);
      const dustCover = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.44, 10, 1, false, 0, Math.PI), steelMat);
      dustCover.rotation.z = Math.PI / 2; dustCover.rotation.y = Math.PI / 2;
      dustCover.position.set(0, 0.055, -0.15);
      const handguard = new THREE.Mesh(new THREE.BoxGeometry(0.098, 0.115, 0.28), accentMat);
      handguard.position.set(0, 0.0, -0.5);
      const bLen = 0.44 * bScale;
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.022, bLen, 12), steelMat);
      barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.028, -0.6 - bLen / 2);
      const gasTube = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.28, 10), steelMat);
      gasTube.rotation.x = Math.PI / 2; gasTube.position.set(0, 0.068, -0.58);
      const muzzleBrake = new THREE.Mesh(new THREE.CylinderGeometry(0.027, 0.025, 0.07, 10), brassMat);
      muzzleBrake.rotation.x = Math.PI / 2; muzzleBrake.position.set(0, 0.028, -0.62 - bLen);
      const fSight = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.08, 0.03), steelMat);
      fSight.position.set(0, 0.072, -0.54 - bLen);
      const mag1 = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.22, 0.11), polymerMat);
      mag1.position.set(0, -0.15, -0.32); mag1.rotation.x = 0.26;
      const optL = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.068, 0.09), polymerMat); optL.position.set(-0.04, 0.115, -0.14);
      const optR = optL.clone(); optR.position.x = 0.04;
      const optTop = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.014, 0.09), polymerMat); optTop.position.set(0, 0.148, -0.14);
      const dot = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.015, 0.015), glowMat || glowGreen); dot.position.set(0, 0.116, -0.14);
      gunGroup.add(receiver, dustCover, handguard, barrel, gasTube, muzzleBrake, fSight, mag1, optL, optR, optTop, dot);
      muzzleZ = -0.66 - bLen; muzzleY = 0.028;
    }

    // Optional Silencer / Suppressor cylinder
    if (spec.silenced) {
      const sup = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.03, 0.24, 12), polymerMat);
      sup.rotation.x = Math.PI / 2;
      sup.position.set(0, muzzleY, muzzleZ - 0.1);
      gunGroup.add(sup);
      muzzleZ -= 0.22;
    }

    // Gloved tactical right trigger hand & compact low-profile left support grip
    const rHand = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.1, 0.12), gloveMat);
    rHand.position.set(0.02, -0.11, 0.06); rHand.rotation.x = -0.3;
    const rCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.072, 0.24, 10), sleeveMat);
    rCuff.rotation.x = Math.PI / 2 - 0.25; rCuff.position.set(0.06, -0.18, 0.22);
    const lHand = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.068, 0.11), gloveMat);
    lHand.position.set(-0.048, -0.09, -0.3);
    const lThumb = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.055, 8), skinMat);
    lThumb.rotation.z = 0.72; lThumb.position.set(-0.036, -0.046, -0.29);
    const lArm = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.06, 0.32, 10), sleeveMat);
    lArm.position.set(-0.15, -0.22, -0.18); lArm.rotation.set(0.95, 0.55, -0.68);
    gunGroup.add(rHand, rCuff, lHand, lThumb, lArm);

    // Volumetric intersecting fiery muzzle flash planes (tinted for sci-fi guns!)
    const muzzleFlash = new THREE.Group();
    const mfMat = new THREE.MeshBasicMaterial({
      map: A.muzzleFire,
      color: spec.glowCol ? spec.glowCol : 0xFFFFFF,
      transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
    });
    const flSz = spec.silenced ? 0.38 : 0.76;
    const p1 = new THREE.Mesh(new THREE.PlaneGeometry(flSz, flSz), mfMat);
    const p2 = p1.clone(); p2.rotation.y = Math.PI / 2;
    const p3 = new THREE.Mesh(new THREE.PlaneGeometry(flSz * 0.85, flSz * 0.85), mfMat);
    p3.rotation.x = Math.PI / 2;
    muzzleFlash.add(p1, p2, p3);
    muzzleFlash.position.set(-0.03, muzzleY + 0.01, muzzleZ - 0.14);
    muzzleFlash.userData.mat = mfMat;
    gunGroup.add(muzzleFlash);

    gunGroup.position.set(0.32, -0.27, -0.44);
    return { muzzleFlash, muzzleTipLocal: new THREE.Vector3(0, muzzleY, muzzleZ), rotaryGroup };
  }

  function makeMuzzleSmokeMat() {
    const A = getAtlas();
    return new THREE.SpriteMaterial({ map: A.smokePuff, transparent: true, opacity: 0.46, depthWrite: false });
  }

  /* ==================== ARTICULATED CT / SWAT SOLDIER MODEL ==================== */
  function createSoldierModel(opts) {
    const A = getAtlas();
    const idKey = opts.idKey;
    const idVal = opts.idVal;
    const fDir = opts.facingNegZ ? -1 : 1; // remote players face -Z, bots face +Z
    const accent = opts.accentColor !== undefined ? opts.accentColor : (opts.isRemote ? 0x38BDF8 : 0xEF4444);

    const grp = new THREE.Group();
    const hitMeshes = [];
    const tag = (mesh, isHead) => {
      mesh.userData[idKey] = idVal;
      mesh.userData.isHead = isHead;
      hitMeshes.push(mesh);
      return mesh;
    };

    const suitMat = new THREE.MeshStandardMaterial({ color: opts.isRemote ? 0x3A4756 : 0x3C3131, roughness: 0.82, metalness: 0.08 });
    const torsoMat = new THREE.MeshStandardMaterial({ color: opts.isRemote ? 0x1F2D3D : 0x5E1F1F, roughness: 0.56, metalness: 0.2 });
    const gearMat = new THREE.MeshStandardMaterial({ color: 0x1A2027, roughness: 0.55, metalness: 0.32 });
    const accentMat = new THREE.MeshStandardMaterial({ color: accent, roughness: 0.42, metalness: 0.38 });
    const visorMat = new THREE.MeshStandardMaterial({ color: accent, roughness: 0.14, metalness: 0.86, emissive: accent, emissiveIntensity: 0.22 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xD8A880, roughness: 0.72 });
    const gunMat = new THREE.MeshStandardMaterial({ map: A.gunMetal, roughness: 0.3, metalness: 0.8 });

    // Contact AO shadow decal on ground
    const ao = new THREE.Mesh(
      new THREE.PlaneGeometry(1.75, 1.75),
      new THREE.MeshBasicMaterial({ map: A.aoBlob, transparent: true, opacity: 0.56, depthWrite: false })
    );
    ao.rotation.x = -Math.PI / 2; ao.position.y = 0.028;
    grp.add(ao);

    // Legs (hip pivot groups at y = 0.78)
    function makeLeg(sideX) {
      const leg = new THREE.Group();
      leg.position.set(sideX, 0.78, 0);
      const thigh = tag(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.125, 0.42, 10), suitMat), false);
      thigh.position.y = -0.21; thigh.castShadow = true;
      const knee = tag(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.16, 0.16), gearMat), false);
      knee.position.set(0, -0.4, 0.07 * fDir);
      const shin = tag(new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.105, 0.34, 10), suitMat), false);
      shin.position.y = -0.54; shin.castShadow = true;
      const boot = tag(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.16, 0.32), gearMat), false);
      boot.position.set(0, -0.7, 0.05 * fDir); boot.castShadow = true;
      leg.add(thigh, knee, shin, boot);
      return leg;
    }
    const legL = makeLeg(-0.18);
    const legR = makeLeg(0.18);
    grp.add(legL, legR);

    // Pelvis belt
    const belt = tag(new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.14, 0.36), gearMat), false);
    belt.position.y = 0.82;
    grp.add(belt);

    // Contoured Torso + MOLLE Plate Carrier Vest + Mag Pouches + Shoulder Pads
    const torso = tag(new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.68, 0.36), suitMat), false);
    torso.position.y = 1.18; torso.castShadow = true;
    const vest = tag(new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.52, 0.42), torsoMat), false);
    vest.position.y = 1.2; vest.castShadow = true;
    for (let i = -1; i <= 1; i++) {
      const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.2, 0.1), gearMat);
      pouch.position.set(i * 0.18, 1.07, 0.22 * fDir);
      grp.add(pouch);
    }
    const patch = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.09, 0.06), accentMat);
    patch.position.set(0, 1.32, 0.22 * fDir);
    const pack = tag(new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.5, 0.22), gearMat), false);
    pack.position.set(0, 1.22, -0.27 * fDir);
    const padL = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), accentMat);
    padL.position.set(-0.4, 1.4, 0);
    const padR = padL.clone(); padR.position.x = 0.4;
    grp.add(torso, vest, patch, pack, padL, padR);

    // Articulated Arms holding multi-part tactical rifle
    const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.075, 0.56, 8), suitMat);
    armL.position.set(-0.36, 1.2, 0.2 * fDir);
    armL.rotation.set(fDir * 1.12, 0, -0.28);
    const armR = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.075, 0.52, 8), suitMat);
    armR.position.set(0.36, 1.18, 0.2 * fDir);
    armR.rotation.set(fDir * 1.28, 0, 0.12);
    grp.add(armL, armR);

    const rifle = new THREE.Group();
    const rBody = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.11, 0.52), gunMat);
    const rBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.42, 8), gunMat);
    rBarrel.rotation.x = Math.PI / 2; rBarrel.position.set(0, 0.02, 0.44 * fDir);
    const rMag = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.16, 0.08), gearMat);
    rMag.position.set(0, -0.1, 0.1 * fDir);
    const rOptic = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.05, 0.1), gearMat);
    rOptic.position.set(0, 0.08, 0.0);
    rifle.add(rBody, rBarrel, rMag, rOptic);
    rifle.position.set(0.28, 1.16, 0.42 * fDir);
    grp.add(rifle);

    // Head + Curved MICH Helmet + Tactical Goggles + Comms Headset (all tagged isHead: true!)
    const head = tag(new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), skinMat), true);
    head.position.y = 1.72; head.castShadow = true;
    const helm = tag(new THREE.Mesh(new THREE.SphereGeometry(0.285, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58), gearMat), true);
    helm.position.set(0, 1.76, -0.01 * fDir); helm.castShadow = true;
    const helmRim = tag(new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.032, 6, 16), gearMat), true);
    helmRim.rotation.x = Math.PI / 2; helmRim.position.y = 1.75;
    const visor = tag(new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.13, 0.14), visorMat), true);
    visor.position.set(0, 1.73, 0.2 * fDir);
    const balaclava = tag(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.2, 12), gearMat), true);
    balaclava.position.set(0, 1.61, 0.02 * fDir);
    const earL = tag(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.06, 10), gearMat), true);
    earL.rotation.z = Math.PI / 2; earL.position.set(-0.27, 1.71, 0);
    const earR = earL.clone(); earR.position.x = 0.27;
    tag(earR, true);
    grp.add(head, helm, helmRim, visor, balaclava, earL, earR);

    if (opts.sprite) {
      opts.sprite.position.y = opts.isRemote ? 2.75 : 2.65;
      grp.add(opts.sprite);
    }

    return { group: grp, hitMeshes, torsoMat, legL, legR, sprite: opts.sprite || null };
  }

  /* ==================== HUD WEAPON SILHOUETTE SVGS (8 CATEGORIES) ==================== */
  function getWeaponSvg(catOrWeapon) {
    const spec = resolveWeaponSpec(catOrWeapon);
    const cat = spec.cat || 'ar';
    if (cat === 'smg') {
      return `<svg viewBox="0 0 110 42" width="102" height="38" fill="currentColor" aria-hidden="true">
        <path d="M12 18h20l6-6h48l6 4h10v6H92v5H80l-5 8h-8l4-8H52l-4 7H30l2-7H18l-6-4zM42 15h34v3H42z"/>
        <circle cx="48" cy="29" r="3" fill="none" stroke="currentColor" stroke-width="2.5"/>
      </svg>`;
    }
    if (cat === 'sniper') {
      return `<svg viewBox="0 0 120 40" width="110" height="36" fill="currentColor" aria-hidden="true">
        <path d="M6 21h18l6-5h14v-6h26v6h46v4H72v4H58v8h-9v-8H36l-8 8H12l3-8H6z"/>
      </svg>`;
    }
    if (cat === 'dmr') {
      return `<svg viewBox="0 0 120 40" width="108" height="35" fill="currentColor" aria-hidden="true">
        <path d="M6 22l16-6h24v-5h20v5h48v4H74v4H62l2 10h-8l-2-10H38l-8 7H14l3-7H6z"/>
      </svg>`;
    }
    if (cat === 'shotgun') {
      return `<svg viewBox="0 0 112 38" width="104" height="34" fill="currentColor" aria-hidden="true">
        <path d="M8 22l14-6h82v5H68v5H44v-5H30l-10 8H8z"/>
      </svg>`;
    }
    if (cat === 'lmg') {
      return `<svg viewBox="0 0 122 44" width="110" height="38" fill="currentColor" aria-hidden="true">
        <path d="M6 24l14-8h26v-4h16v4h24v3h30v4H86v4H66v10H48V27H32l-8 7H10l3-7H6zM48 12h12v4H48z"/>
      </svg>`;
    }
    if (cat === 'pistol') {
      return `<svg viewBox="0 0 88 44" width="80" height="36" fill="currentColor" aria-hidden="true">
        <path d="M18 12h48v10H44l-4 16H26l6-16H18zM44 22h10v6H44z"/>
      </svg>`;
    }
    if (cat === 'special') {
      return `<svg viewBox="0 0 120 42" width="110" height="36" fill="currentColor" aria-hidden="true">
        <path d="M8 22l16-9h48l6 4h34v4H78l-6 4H56l-3 9H43l3-9H30l-8 6H12zM48 16h26v3H48z"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 116 42" width="108" height="38" fill="currentColor" aria-hidden="true">
      <path d="M6 24l16-8h22v-5h12v5h28l4-4h4v4h18v4H82v4H62l3 11h-9l-3-11H42l-4 8h-8l3-8H20L10 31z"/>
    </svg>`;
  }

  window.KGfxHD = {
    createEnvironment,
    createSkyDome,
    buildSandstoneMap,
    buildWeaponViewmodel,
    createSoldierModel,
    getWeaponSvg,
    makeMuzzleSmokeMat
  };
})();
