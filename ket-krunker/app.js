(function () {
  const Store = window.KStore;
  const Audio = window.KAudio;
  const Gate = window.KGate;
  const Fps3D = window.KFps3D;

  const menuOverlay = document.getElementById('menu-overlay');
  const menuStage = document.getElementById('menu-stage');
  const fpsHud = document.getElementById('fps-hud');
  const endOverlay = document.getElementById('end-overlay');
  const endCard = document.getElementById('end-card');
  const armoryModal = document.getElementById('armory-modal');
  let detachGateKeys = null;
  let activeNet = null;
  let syncGateInvite = null;

  const inviteModal = document.getElementById('invite-modal');
  const invCodeInput = document.getElementById('inv-code-input');
  const invUrlInput = document.getElementById('inv-url-input');
  const invCopyStatus = document.getElementById('inv-copy-status');
  const invNewBtn = document.getElementById('inv-new-code');
  const invPresetsWrap = document.querySelector('#invite-modal .inv-presets');

  function updateInviteModalFields(code, savePending = true) {
    const c = window.KNet.cleanCode(code) || window.KNet.genRoomCode();
    if (savePending) {
      Store.state.pendingRoom = c;
      Store.save();
    }
    if (invCodeInput) invCodeInput.value = c;
    if (invUrlInput) invUrlInput.value = window.KNet.getInviteUrl(c);
    if (savePending && syncGateInvite) syncGateInvite();
    return c;
  }

  function showInvStatus(msg, isErr = false) {
    if (!invCopyStatus) return;
    invCopyStatus.textContent = msg;
    invCopyStatus.classList.remove('hidden', 'err');
    if (isErr) invCopyStatus.classList.add('err');
  }

  function openInviteModal(fixedCode = '', autoCopy = false) {
    if (!inviteModal || !window.KNet) return;
    const inGameInvite = Boolean(fixedCode);
    if (invCodeInput) invCodeInput.readOnly = inGameInvite;
    if (invNewBtn) invNewBtn.classList.toggle('hidden', inGameInvite);
    if (invPresetsWrap) invPresetsWrap.classList.toggle('hidden', inGameInvite);
    const urlRoom = window.KNet.readRoomFromUrl();
    const cur = inGameInvite
      ? updateInviteModalFields(fixedCode, false)
      : updateInviteModalFields(window.KNet.cleanCode(Store.state.pendingRoom) || urlRoom || window.KNet.genRoomCode(), true);
    if (invCopyStatus) invCopyStatus.classList.add('hidden');
    inviteModal.classList.remove('hidden');
    if (autoCopy) {
      const res = window.KNet.copyInvite(cur);
      if (invUrlInput) {
        invUrlInput.value = res.url;
        invUrlInput.focus();
        invUrlInput.select();
      }
      showInvStatus(`✓ Đã copy link mời phòng [${res.code}]! Gửi link cho bạn bè ngay!`, false);
    }
  }

  function openArmoryModal(opts = {}) {
    if (!armoryModal || !Gate.openArmoryModal) return;
    Gate.openArmoryModal(armoryModal, {
      startUnlock: Boolean(opts.startUnlock),
      syncTopbar,
      onChange: () => {
        syncTopbar();
        if (opts.onChange) opts.onChange();
        else if (!menuOverlay.classList.contains('hidden')) showMenu();
      }
    });
  }

  const engine = Fps3D.initEngine({ openInviteModal });
  window.KApp = { openArmoryModal, getEngineDebug: () => engine.getMatchDebug ? engine.getMatchDebug() : null };

  function closeInviteModal() {
    if (!inviteModal) return;
    inviteModal.classList.add('hidden');
    if (syncGateInvite) syncGateInvite();
  }

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function syncTopbar() {
    document.getElementById('st-mastered').textContent = `${Store.masteredSet.size.toLocaleString('vi-VN')} / ${Store.DATA.words.length.toLocaleString('vi-VN')}`;
    document.getElementById('st-kr').textContent = Store.state.kr.toLocaleString('vi-VN');
    document.getElementById('st-matches').textContent = String(Store.state.matches);
    const armBtn = document.getElementById('btn-top-armory');
    if (armBtn && window.KWeapons) {
      armBtn.textContent = `🔫 Súng ${Store.state.unlockedGunIds.length}/${window.KWeapons.LIST.length}`;
    }
    document.getElementById('btn-speed').textContent = `🔊 ${Store.state.speed.toFixed(2).replace(/\.00$/, '.0')}x`;
    const sb = document.getElementById('btn-sfx');
    sb.textContent = Store.state.sfx ? '🎵 SFX' : '🔇 Tắt';
    sb.classList.toggle('off', !Store.state.sfx);
  }

  function showMenu() {
    if (activeNet) { activeNet.disconnect(); activeNet = null; }
    fpsHud.classList.add('hidden');
    endOverlay.classList.add('hidden');
    menuOverlay.classList.remove('hidden');
    if (detachGateKeys) detachGateKeys();
    detachGateKeys = Gate.renderGate(menuStage, {
      syncTopbar,
      startFpsMatch: launchFpsMatch,
      startPvpMatch: launchPvpMatch,
      openInviteModal,
      openArmoryModal,
      registerInviteSync: (fn) => { syncGateInvite = fn; }
    });
  }

  function launchFpsMatch(wordsBatch, opts = {}) {
    const gm = opts.gateMode === '100' ? '100' : Store.state.gateMode;
    const lo = Array.isArray(opts.loadout) && opts.loadout.length ? opts.loadout : Store.getLoadoutWeapons(gm);
    if (detachGateKeys) { detachGateKeys(); detachGateKeys = null; }
    if (activeNet) { activeNet.disconnect(); activeNet = null; }
    menuOverlay.classList.add('hidden');
    endOverlay.classList.add('hidden');
    fpsHud.classList.remove('hidden');

    engine.startMatch(wordsBatch, {
      mode: 'solo',
      gateMode: gm,
      loadout: lo,
      onEnd(res) {
        fpsHud.classList.add('hidden');
        Store.consumeMatchUnlock(res, res.gateMode || gm);
        syncTopbar();
        renderEndScreen(res);
      }
    });
  }

  function launchPvpMatch(cfg) {
    if (activeNet) { activeNet.disconnect(); activeNet = null; }
    const gm = cfg.gateMode === '100' ? '100' : Store.state.gateMode;
    const lo = Array.isArray(cfg.loadout) && cfg.loadout.length ? cfg.loadout : Store.getLoadoutWeapons(gm);
    const primary = lo[0] || Store.getClass();
    let entered = false;

    const net = window.KNet.createClient({
      onStatus(msg) {
        if (!entered && cfg.onStatus) cfg.onStatus(msg);
      },
      onError(msg) {
        if (!entered) {
          if (cfg.onError) cfg.onError(msg);
        } else {
          engine.pushSystemNotice(`⚠ ${msg}`);
        }
      },
      onHostLost() {
        if (entered) {
          engine.pushSystemNotice('⚠ Chủ phòng đã thoát — kết thúc trận!');
          setTimeout(() => engine.endMatch(), 900);
        }
      },
      onConnected(info) {
        entered = true;
        if (cfg.onEntered) cfg.onEntered();
        if (detachGateKeys) { detachGateKeys(); detachGateKeys = null; }
        menuOverlay.classList.add('hidden');
        endOverlay.classList.add('hidden');
        fpsHud.classList.remove('hidden');

        engine.startMatch(cfg.words30, {
          mode: 'pvp',
          gateMode: gm,
          loadout: lo,
          net,
          roomInfo: info,
          nickname: cfg.nickname,
          fillBots: cfg.fillBots,
          onEnd(res) {
            if (activeNet) { activeNet.disconnect(); activeNet = null; }
            fpsHud.classList.add('hidden');
            Store.consumeMatchUnlock(res, res.gateMode || gm);
            syncTopbar();
            renderEndScreen(res);
          }
        });
      },
      onPlayersUpdate(list) { if (entered) engine.onNetPlayers(list); },
      onRemoteShot(pkt) { if (entered) engine.onNetShot(pkt); },
      onDamaged(evt) { if (entered) engine.onNetDamaged(evt); },
      onKill(evt) { if (entered) engine.onNetKill(evt); },
      onSystemMsg(txt) { if (entered) engine.pushSystemNotice(txt); },
      onChat(pkt) { if (entered) engine.pushChat(pkt.name, pkt.text); },
      onTimerSync(t) { if (entered) engine.onNetTimer(t); },
      onMatchEnd(board) { if (entered) engine.endMatch(board); }
    });

    activeNet = net;
    net.joinOrHost(
      cfg.roomCode,
      {
        name: cfg.nickname,
        clsId: primary.id,
        maxHp: Math.max.apply(null, lo.map((w) => w.hp || 100)),
        word: cfg.words30[0] || null
      },
      Boolean(cfg.forceJoinOnly)
    );
  }

  function renderEndScreen(res) {
    const gm = res.gateMode === '100' ? '100' : '30';
    const wCount = res.words.length || (gm === '100' ? 100 : 30);
    const krEarned = (res.score || 0) * (gm === '100' ? 2 : 1);
    const rank = res.board.findIndex((r) => r.me) + 1;
    const rowsHtml = res.board
      .map(
        (r, i) => `<tr class="${r.me ? 'me' : ''}">
          <td>#${i + 1}</td>
          <td>${esc(r.name)}</td>
          <td>${r.kills}</td>
          <td>${r.hs}</td>
          <td>${r.score}</td>
        </tr>`
      )
      .join('');

    const wordsHtml = res.words
      .map(
        (w) => `<div class="wrg-item">
          <div><strong>${esc(w.w)}</strong> <span style="color:#94A3B8;">${esc(w.m)}</span></div>
          <button type="button" class="k-btn sm" style="padding:1px 5px;" data-say="${esc(w.w)}">🔊</button>
        </div>`
      )
      .join('');

    endCard.innerHTML = `
      <div class="end-title">${rank === 1 ? '🏆 #1 VICTORY · KRUNKER PRO!' : `🏁 HẠNG #${rank} · HẾT TRẬN!`}</div>
      <p style="text-align:center;color:#CBD5E1;font-size:0.86rem;">
        Hạ gục <strong>${res.kills}</strong> địch (<strong>${res.headshots}</strong> Headshot) · Nhận <strong>+${krEarned.toLocaleString('vi-VN')} KR${gm === '100' ? ' (x2 Marathon!)' : ''}</strong> · Đã khóa chặt <strong>${wCount} từ mới</strong> vào kho đã thuộc!
      </p>
      <table class="lb-table">
        <thead><tr><th>Hạng</th><th>Người chơi</th><th>Kills</th><th>Headshot</th><th>Điểm</th></tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <div>
        <div style="font-size:0.74rem;font-weight:800;color:#86EFAC;margin-bottom:4px;">✓ ${wCount} TỪ MỚI BẠN ĐÃ CHINH PHỤC TRONG TRẬN NÀY (BẤM LOA NGHE LẠI):</div>
        <div class="word-recap-grid">${wordsHtml}</div>
      </div>
      <button type="button" class="play-mega-btn" id="btn-next-batch" style="font-size:1.55rem;padding:0.8rem 1rem;">
        🔐 NẠP ${gm === '100' ? '100' : '30'} TỪ MỚI CHO TRẬN TIẾP THEO →
      </button>
    `;
    endOverlay.classList.remove('hidden');
    endCard.querySelectorAll('[data-say]').forEach((b) => b.addEventListener('click', () => Audio.speak(b.dataset.say)));
    endCard.querySelector('#btn-next-batch').addEventListener('click', () => {
      Audio.click();
      showMenu();
    });
  }

  document.getElementById('btn-speed').addEventListener('click', () => {
    const seq = [0.85, 1.0, 1.15];
    Store.state.speed = seq[(seq.indexOf(Store.state.speed) + 1) % seq.length];
    Store.save();
    Audio.click();
    syncTopbar();
  });

  document.getElementById('btn-sfx').addEventListener('click', () => {
    Store.state.sfx = !Store.state.sfx;
    Store.save();
    syncTopbar();
    if (Store.state.sfx) Audio.click();
  });

  const btnTopArmory = document.getElementById('btn-top-armory');
  if (btnTopArmory) {
    btnTopArmory.addEventListener('click', () => {
      Audio.click();
      openArmoryModal();
    });
  }

  const btnTopInvite = document.getElementById('btn-top-invite');
  if (btnTopInvite) btnTopInvite.addEventListener('click', () => { Audio.click(); openInviteModal(); });
  const btnCloseInvite = document.getElementById('btn-close-invite');
  if (btnCloseInvite) btnCloseInvite.addEventListener('click', closeInviteModal);
  if (inviteModal) {
    inviteModal.addEventListener('click', (e) => { if (e.target === inviteModal) closeInviteModal(); });
  }
  if (invCodeInput) {
    invCodeInput.addEventListener('input', () => {
      if (invCodeInput.readOnly) return;
      const c = window.KNet.cleanCode(invCodeInput.value);
      if (invUrlInput) invUrlInput.value = c ? window.KNet.getInviteUrl(c) : '';
      if (c) {
        Store.state.pendingRoom = c;
        Store.save();
        if (syncGateInvite) syncGateInvite();
      }
    });
  }
  const btnInvNew = document.getElementById('inv-new-code');
  if (btnInvNew) {
    btnInvNew.addEventListener('click', () => {
      Audio.click();
      const c = updateInviteModalFields(window.KNet.genRoomCode());
      showInvStatus(`🎲 Đã tạo mã phòng mới [${c}] — bấm Copy để gửi bạn!`, false);
    });
  }
  document.querySelectorAll('[data-inv-preset]').forEach((b) => {
    b.addEventListener('click', () => {
      Audio.click();
      const c = updateInviteModalFields(b.dataset.invPreset);
      showInvStatus(`🌐 Đã chọn phòng công khai [${c}] — bấm Copy để gửi bạn!`, false);
    });
  });
  const btnInvCopy = document.getElementById('inv-copy-btn');
  if (btnInvCopy) {
    btnInvCopy.addEventListener('click', () => {
      Audio.click();
      const locked = invCodeInput && invCodeInput.readOnly;
      const c = locked
        ? window.KNet.cleanCode(invCodeInput.value)
        : updateInviteModalFields(invCodeInput ? invCodeInput.value : Store.state.pendingRoom, true);
      const res = window.KNet.copyInvite(c);
      if (invUrlInput) {
        invUrlInput.value = res.url;
        invUrlInput.focus();
        invUrlInput.select();
      }
      showInvStatus(`✓ Đã copy link mời phòng [${res.code}]! Gửi link cho bạn bè ngay!`, false);
    });
  }
  if (invUrlInput) {
    invUrlInput.addEventListener('click', () => {
      invUrlInput.focus();
      invUrlInput.select();
    });
  }

  syncTopbar();
  showMenu();
})();
