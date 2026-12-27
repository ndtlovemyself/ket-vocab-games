(function () {
  const Store = window.FFStore;
  const Audio = window.FFAudio;
  const Engine = window.FFEngine;

  const lobbyScreen = document.getElementById('lobby-screen');
  const gameScreen = document.getElementById('game-screen');
  const armoryModal = document.getElementById('armory-modal');
  const nickInput = document.getElementById('ff-nick');
  const codeInput = document.getElementById('ff-room-code');
  const pvpBox = document.getElementById('ff-pvp-box');
  const pvpStatus = document.getElementById('ff-pvp-status');
  const ffInvModal = document.getElementById('ff-invite-modal');
  const ffInvCodeIn = document.getElementById('ff-inv-code-input');
  const ffInvUrlIn = document.getElementById('ff-inv-url-input');
  const ffInvStatus = document.getElementById('ff-inv-status');
  const ffInvNewBtn = document.getElementById('ff-inv-new-code');
  const ffInvPresets = document.getElementById('ff-inv-presets');

  function showFfInvStatus(msg, isErr = false) {
    if (!ffInvStatus) return;
    ffInvStatus.textContent = msg;
    ffInvStatus.classList.remove('hidden', 'err');
    if (isErr) ffInvStatus.classList.add('err');
  }

  function updateFfInvFields(code, syncLobbyCode = true) {
    const c = window.FFNet.cleanCode(code) || window.FFNet.genRoomCode();
    if (syncLobbyCode && codeInput) codeInput.value = c;
    if (ffInvCodeIn) ffInvCodeIn.value = c;
    if (ffInvUrlIn) ffInvUrlIn.value = window.FFNet.getInviteUrl(c);
    return c;
  }

  function openFfInviteModal(fixedCode = '', autoCopy = false) {
    if (!ffInvModal || !window.FFNet) return;
    const locked = Boolean(fixedCode);
    if (ffInvCodeIn) ffInvCodeIn.readOnly = locked;
    if (ffInvNewBtn) ffInvNewBtn.classList.toggle('hidden', locked);
    if (ffInvPresets) ffInvPresets.classList.toggle('hidden', locked);
    const code = locked
      ? updateFfInvFields(fixedCode, false)
      : updateFfInvFields((codeInput && codeInput.value) || window.FFNet.genRoomCode(), true);
    if (ffInvStatus) ffInvStatus.classList.add('hidden');
    ffInvModal.classList.remove('hidden');
    if (autoCopy) {
      const res = window.FFNet.copyInvite(code);
      if (ffInvUrlIn) {
        ffInvUrlIn.value = res.url;
        ffInvUrlIn.focus();
        ffInvUrlIn.select();
      }
      showFfInvStatus(`✓ Đã copy link mời phòng [${res.code}]! Gửi link cho bạn bè vào bắn chung!`, false);
    }
  }

  function closeFfInviteModal() {
    if (ffInvModal) ffInvModal.classList.add('hidden');
  }

  let activeMatch = null;
  let activeNet = null;

  if (nickInput) nickInput.value = Store.state.nickname || 'FirePro';
  const urlRoom = window.FFNet ? window.FFNet.readRoomFromUrl() : '';
  if (urlRoom && codeInput) {
    codeInput.value = urlRoom;
    Store.state.mode = 'pvp';
  }

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function populateTopicSelect() {
    const sel = document.getElementById('lobby-topic');
    const lv = Store.state.level || 'all';
    const baseWords = Store.DATA.words.filter((w) => lv === 'all' || (w.lv || 'A2') === lv);
    const lvLabel = lv === 'all' ? 'A1–C2' : lv;
    sel.innerHTML =
      `<option value="0">🗺 Tất cả 18 khu vực (${baseWords.length.toLocaleString('vi-VN')} từ ${lvLabel})</option>` +
      Store.DATA.topics
        .map((t) => {
          const inT = baseWords.filter((w) => w.t === t.id);
          const hCnt = inT.filter((w) => w.tier === 'h').length;
          const lCnt = inT.length - hCnt;
          return `<option value="${t.id}">${t.icon} ${t.id}. ${esc(t.vi)} (${hCnt} cốt lõi · ${lCnt} mở rộng)</option>`;
        })
        .join('');
    sel.value = String(Store.state.topicId || 0);
  }

  function syncLobby() {
    document.getElementById('lobby-rank').textContent = Store.getRank();
    document.getElementById('lobby-mastered').textContent = `${Store.masteredSet.size.toLocaleString('vi-VN')} / ${Store.DATA.words.length.toLocaleString('vi-VN')}`;
    document.getElementById('lobby-booyah').textContent = `${Store.state.booyahs} BOOYAH`;
    document.getElementById('lobby-kills').textContent = `${Store.state.kills} KILLS`;

    const lv = Store.state.level || 'all';
    const lvBase = Store.DATA.words.filter((w) => lv === 'all' || (w.lv || 'A2') === lv);
    const lvHigh = lvBase.filter((w) => w.tier === 'h').length;
    const lvLow = lvBase.filter((w) => w.tier === 'l').length;
    const errCnt = lvBase.filter((w) => (Store.state.mistakes[w.id] || 0) > 0).length;

    const hSub = document.getElementById('lobby-h-sub');
    const lSub = document.getElementById('lobby-l-sub');
    const allSub = document.getElementById('lobby-all-sub');
    if (hSub) hSub.textContent = `${lvHigh.toLocaleString('vi-VN')} từ trọng tâm`;
    if (lSub) lSub.textContent = `${lvLow.toLocaleString('vi-VN')} từ mở rộng`;
    if (allSub) allSub.textContent = `${lvBase.length.toLocaleString('vi-VN')} từ ${lv === 'all' ? 'A1–C2' : lv}`;
    document.getElementById('lobby-err-sub').textContent = `${errCnt} từ đang nợ máu`;

    const pool = Store.getPool();
    const doneInPool = pool.filter((w) => Store.masteredSet.has(w.id)).length;
    const pct = pool.length ? Math.round((doneInPool * 100) / pool.length) : 0;
    document.getElementById('lobby-pool-cnt').textContent = `${pool.length.toLocaleString('vi-VN')} từ`;
    document.getElementById('lobby-pool-bar').style.width = pct + '%';
    document.getElementById('lobby-pool-pct').textContent = `Đã hạ gục: ${doneInPool}/${pool.length} (${pct}%)`;

    document.querySelectorAll('.ff-lv-btn').forEach((b) => b.classList.toggle('active', b.dataset.level === lv));
    document.querySelectorAll('.ammo-btn').forEach((b) => b.classList.toggle('active', b.dataset.tier === Store.state.tier));
    document.querySelectorAll('.mode-card').forEach((b) => b.classList.toggle('active', b.dataset.mode === Store.state.mode));

    const modeName = { pvp: 'Đấu Trường PvP Online', br: 'Sinh Tồn Bermuda', cs: 'Tử Chiến 4v4', awm: 'Bắn Tỉa AWM' }[Store.state.mode] || 'Đấu Trường PvP Online';
    const tierName = { h: 'Cốt lõi', l: 'Mở rộng', all: 'Toàn bộ', mistakes: 'Trả thù từ sai' }[Store.state.tier];
    const lvTag = lv === 'all' ? 'A1–C2' : lv;
    document.getElementById('start-sub').textContent = `${modeName} · ${lvTag} · ${pool.length.toLocaleString('vi-VN')} từ (${tierName})`;
    const mainBtnTxt = document.querySelector('#btn-drop-in .start-main');
    if (mainBtnTxt) mainBtnTxt.textContent = Store.state.mode === 'pvp' ? '🌐 VÀO PHÒNG PVP NGAY!' : 'BẮT ĐẦU · NHẢY DÙ!';
    if (pvpBox) pvpBox.classList.toggle('hidden', Store.state.mode !== 'pvp');

    const spdTxt = `🔊 ${Store.state.speed.toFixed(2).replace(/\.00$/, '.0')}x`;
    document.getElementById('btn-speed').textContent = spdTxt;
    document.getElementById('btn-hud-speed').textContent = spdTxt;
    const sfxTxt = Store.state.sfx ? '🎵 SFX' : '🔇 Tắt';
    document.getElementById('btn-sfx').textContent = sfxTxt;
    document.getElementById('btn-sfx').classList.toggle('off', !Store.state.sfx);
    document.getElementById('btn-hud-sfx').textContent = Store.state.sfx ? '🎵' : '🔇';
  }

  function showPvpStatus(msg, isErr = false) {
    if (!pvpStatus) return;
    pvpStatus.textContent = msg;
    pvpStatus.classList.remove('hidden', 'err');
    if (isErr) pvpStatus.classList.add('err');
  }

  function showLobby() {
    if (activeMatch) {
      activeMatch.cleanup();
      activeMatch = null;
    }
    if (activeNet) {
      activeNet.disconnect();
      activeNet = null;
    }
    gameScreen.classList.add('hidden');
    lobbyScreen.classList.remove('hidden');
    if (pvpStatus) pvpStatus.classList.add('hidden');
    syncLobby();
  }

  function saveNick() {
    const v = ((nickInput && nickInput.value) || '').trim().slice(0, 16) || 'FirePro';
    Store.state.nickname = v;
    Store.save();
    return v;
  }

  function startPvpMatch(roomCode, forceJoinOnly = false) {
    if (Store.state.tier === 'mistakes' && Object.keys(Store.state.mistakes).length === 0) {
      Store.state.tier = 'h';
      Store.save();
    }
    if (activeNet) { activeNet.disconnect(); activeNet = null; }
    const nickname = saveNick();
    Audio.click();
    showPvpStatus(`⏳ Đang kết nối máy chủ PvP vào phòng ${roomCode}...`);

    const defaultDrops = [0, 1, 2, 3].map((i) => {
      const ang = (i * Math.PI) / 2 + 0.55;
      return { x: Math.round(900 + Math.cos(ang) * 340), y: Math.round(900 + Math.sin(ang) * 340), opened: false };
    });

    let entered = false;
    const net = window.FFNet.createClient({
      onStatus(m) { if (!entered) showPvpStatus(m, false); },
      onError(m) {
        if (!entered) showPvpStatus(`⚠ ${m}`, true);
        else if (activeMatch) activeMatch.onNetSystem(`⚠ ${m}`);
      },
      onHostLost() {
        if (entered && activeMatch) {
          activeMatch.onNetSystem('⚠ Chủ phòng đã rời — kết thúc trận!');
          setTimeout(() => { if (activeMatch) activeMatch.endPvpNow(); }, 900);
        }
      },
      onConnected(info) {
        entered = true;
        lobbyScreen.classList.add('hidden');
        gameScreen.classList.remove('hidden');
        activeMatch = Engine.createMatch('pvp', {
          net,
          roomInfo: info,
          nickname,
          goLobby: showLobby,
          restart: () => startPvpMatch(info.roomCode, false),
          onMatchStatsChanged: syncLobby,
          openInviteModal: openFfInviteModal
        });
      },
      onPlayersUpdate(list) { if (entered && activeMatch) activeMatch.onNetPlayers(list); },
      onWorldSync(ws) { if (entered && activeMatch) activeMatch.onNetWorld(ws); },
      onHitFx(evt) { if (entered && activeMatch) activeMatch.onNetHitFx(evt); },
      onKill(evt) { if (entered && activeMatch) activeMatch.onNetKill(evt); },
      onSystemMsg(txt) { if (entered && activeMatch) activeMatch.onNetSystem(txt); },
      onRemoteGloo(g) { if (entered && activeMatch) activeMatch.onNetGloo(g); },
      onAirdropOpened(ev) { if (entered && activeMatch) activeMatch.onNetAirdropOpened(ev); },
      onMatchEnd(board) { if (entered && activeMatch) activeMatch.endPvpNow(board); }
    });
    activeNet = net;
    net.joinOrHost(roomCode, { name: nickname, x: 900, y: 1070, airdrops: defaultDrops }, forceJoinOnly);
  }

  function startMatch() {
    if (Store.state.mode === 'pvp') {
      const code = window.FFNet.cleanCode(codeInput && codeInput.value) || 'PUB1';
      startPvpMatch(code, Boolean(codeInput && window.FFNet.cleanCode(codeInput.value)));
      return;
    }
    if (Store.state.tier === 'mistakes' && Object.keys(Store.state.mistakes).length === 0) {
      Store.state.tier = 'h';
      Store.save();
    }
    Audio.click();
    lobbyScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    activeMatch = Engine.createMatch(Store.state.mode, {
      goLobby: showLobby,
      restart: startMatch,
      onMatchStatsChanged: syncLobby
    });
  }

  if (nickInput) nickInput.addEventListener('change', saveNick);
  const bPub1 = document.getElementById('ff-pub1');
  const bPub2 = document.getElementById('ff-pub2');
  const bCreate = document.getElementById('ff-create-room');
  const bJoin = document.getElementById('ff-join-room');
  const bCopyInv = document.getElementById('ff-copy-invite');
  const ffInvRow = document.getElementById('ff-invite-link-row');
  const ffInvUrl = document.getElementById('ff-invite-url');
  if (bPub1) bPub1.addEventListener('click', () => startPvpMatch('PUB1', false));
  if (bPub2) bPub2.addEventListener('click', () => startPvpMatch('PUB2', false));
  if (bCreate) {
    bCreate.addEventListener('click', () => {
      const code = window.FFNet.genRoomCode();
      if (codeInput) codeInput.value = code;
      startPvpMatch(code, false);
    });
  }
  if (bJoin) {
    bJoin.addEventListener('click', () => {
      const code = window.FFNet.cleanCode(codeInput && codeInput.value);
      if (!code) { showPvpStatus('⚠ Hãy nhập mã phòng (VD: A7K2) hoặc chọn Phòng Chung!', true); return; }
      startPvpMatch(code, true);
    });
  }
  if (bCopyInv) {
    bCopyInv.addEventListener('click', () => {
      const code = window.FFNet.cleanCode(codeInput && codeInput.value) || window.FFNet.genRoomCode();
      if (codeInput) codeInput.value = code;
      const res = window.FFNet.copyInvite(code);
      if (ffInvUrl) ffInvUrl.value = res.url;
      if (ffInvRow) ffInvRow.classList.remove('hidden');
      showPvpStatus(`✓ Đã copy link mời phòng [${res.code}]! Gửi link cho bạn bè vào bắn chung!`, false);
    });
  }
  if (ffInvUrl) {
    ffInvUrl.addEventListener('click', () => {
      ffInvUrl.focus();
      ffInvUrl.select();
    });
  }

  const bTopInv = document.getElementById('btn-ff-top-invite');
  const bCloseInv = document.getElementById('btn-ff-close-invite');
  const bInvCopy = document.getElementById('ff-inv-copy-btn');
  if (bTopInv) bTopInv.addEventListener('click', () => { Audio.click(); openFfInviteModal('', false); });
  if (bCloseInv) bCloseInv.addEventListener('click', closeFfInviteModal);
  if (ffInvModal) ffInvModal.addEventListener('click', (e) => { if (e.target === ffInvModal) closeFfInviteModal(); });
  if (ffInvCodeIn) {
    ffInvCodeIn.addEventListener('input', () => {
      if (ffInvCodeIn.readOnly) return;
      const c = window.FFNet.cleanCode(ffInvCodeIn.value);
      if (ffInvUrlIn) ffInvUrlIn.value = c ? window.FFNet.getInviteUrl(c) : '';
      if (c && codeInput) codeInput.value = c;
    });
  }
  if (ffInvNewBtn) {
    ffInvNewBtn.addEventListener('click', () => {
      Audio.click();
      const c = updateFfInvFields(window.FFNet.genRoomCode(), true);
      showFfInvStatus(`🎲 Đã tạo mã phòng mới [${c}] — bấm Copy để gửi bạn!`, false);
    });
  }
  document.querySelectorAll('[data-ff-preset]').forEach((b) => {
    b.addEventListener('click', () => {
      Audio.click();
      const c = updateFfInvFields(b.dataset.ffPreset, true);
      showFfInvStatus(`🌐 Đã chọn phòng công khai [${c}] — bấm Copy để gửi bạn!`, false);
    });
  });
  if (bInvCopy) {
    bInvCopy.addEventListener('click', () => {
      Audio.click();
      const c = ffInvCodeIn && ffInvCodeIn.readOnly
        ? window.FFNet.cleanCode(ffInvCodeIn.value)
        : updateFfInvFields(ffInvCodeIn ? ffInvCodeIn.value : '', true);
      const res = window.FFNet.copyInvite(c);
      if (ffInvUrlIn) {
        ffInvUrlIn.value = res.url;
        ffInvUrlIn.focus();
        ffInvUrlIn.select();
      }
      showFfInvStatus(`✓ Đã copy link mời phòng [${res.code}]! Gửi link cho bạn bè vào bắn chung!`, false);
    });
  }
  if (ffInvUrlIn) {
    ffInvUrlIn.addEventListener('click', () => {
      ffInvUrlIn.focus();
      ffInvUrlIn.select();
    });
  }

  // Lobby bindings
  document.querySelectorAll('.ff-lv-btn').forEach((b) => {
    b.addEventListener('click', () => {
      Store.state.level = b.dataset.level;
      Store.save();
      Audio.click();
      populateTopicSelect();
      syncLobby();
    });
  });

  document.querySelectorAll('.ammo-btn').forEach((b) => {
    b.addEventListener('click', () => {
      Store.state.tier = b.dataset.tier;
      Store.save();
      Audio.click();
      syncLobby();
    });
  });

  document.getElementById('lobby-topic').addEventListener('change', (e) => {
    Store.state.topicId = Number(e.target.value);
    Store.save();
    Audio.click();
    syncLobby();
  });

  document.querySelectorAll('.mode-card').forEach((b) => {
    b.addEventListener('click', () => {
      Store.state.mode = b.dataset.mode;
      Store.save();
      Audio.click();
      syncLobby();
    });
  });

  document.getElementById('btn-drop-in').addEventListener('click', startMatch);

  function cycleSpeed() {
    const seq = [0.85, 1.0, 1.15];
    Store.state.speed = seq[(seq.indexOf(Store.state.speed) + 1) % seq.length];
    Store.save();
    Audio.click();
    syncLobby();
  }
  function toggleSfx() {
    Store.state.sfx = !Store.state.sfx;
    Store.save();
    syncLobby();
    if (Store.state.sfx) Audio.click();
  }
  document.getElementById('btn-speed').addEventListener('click', cycleSpeed);
  document.getElementById('btn-hud-speed').addEventListener('click', cycleSpeed);
  document.getElementById('btn-sfx').addEventListener('click', toggleSfx);
  document.getElementById('btn-hud-sfx').addEventListener('click', toggleSfx);

  // Armory modal
  const armSearch = document.getElementById('armory-search');
  const armLevel = document.getElementById('armory-level');
  const armTier = document.getElementById('armory-tier');
  const armList = document.getElementById('armory-list');
  const armCount = document.getElementById('armory-count');

  function renderArmory() {
    const q = armSearch.value.trim().toLowerCase();
    const lv = armLevel ? armLevel.value : 'all';
    const tier = armTier.value;
    const rows = Store.DATA.words.filter((w) => {
      if (lv && lv !== 'all' && (w.lv || 'A2') !== lv) return false;
      if (tier === 'h' && w.tier !== 'h') return false;
      if (tier === 'l' && w.tier !== 'l') return false;
      if (tier === 'mastered' && !Store.masteredSet.has(w.id)) return false;
      if (tier === 'mistakes' && !(Store.state.mistakes[w.id] > 0)) return false;
      if (q) {
        return w.w.toLowerCase().includes(q) || w.m.toLowerCase().includes(q) || w.g.toLowerCase().includes(q);
      }
      return true;
    });
    const slice = rows.slice(0, 160);
    armCount.textContent = `Hiển thị ${slice.length} / ${rows.length.toLocaleString('vi-VN')} từ`;
    armList.innerHTML = slice
      .map((w) => {
        const done = Store.masteredSet.has(w.id);
        const lvCode = esc(w.lv || 'A2');
        return `<div class="ar-row ${done ? 'done' : ''}">
          <button type="button" class="ar-chk ${done ? 'on' : ''}" data-tg="${w.id}">${done ? '✓' : ''}</button>
          <button type="button" class="ff-mini-btn" style="padding:3px 6px;" data-say="${esc(w.w)}">🔊</button>
          <div>
            <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
              <span class="ff-cefr-badge lv-${lvCode}">${lvCode}</span>
              <strong>${esc(w.w)}</strong>
            </div>
            ${w.g ? `<div style="font-size:0.68rem;color:#5EEAD4;">≈ ${esc(w.g)}</div>` : ''}
          </div>
          <div class="ar-m">${esc(w.m)}</div>
          <div class="ar-ex" style="color:#94A3B8;font-size:0.75rem;">${esc(w.e).replace(/\*\*(.+?)\*\*/g, '<strong style="color:#FEF08A;">$1</strong>')}</div>
          <div style="text-align:right;font-weight:800;font-size:0.74rem;color:${w.f >= 30 ? '#4ADE80' : w.f >= 10 ? '#FACC15' : '#94A3B8'};">${w.f}</div>
        </div>`;
      })
      .join('');
    armList.querySelectorAll('[data-say]').forEach((b) => b.addEventListener('click', () => Audio.speak(b.dataset.say)));
    armList.querySelectorAll('[data-tg]').forEach((b) => {
      b.addEventListener('click', () => {
        const on = Store.toggleMastered(Number(b.dataset.tg));
        b.classList.toggle('on', on);
        b.textContent = on ? '✓' : '';
        b.closest('.ar-row').classList.toggle('done', on);
        syncLobby();
      });
    });
  }

  document.getElementById('btn-armory').addEventListener('click', () => {
    if (armLevel) armLevel.value = Store.state.level || 'all';
    armoryModal.classList.remove('hidden');
    renderArmory();
    armSearch.focus();
  });
  document.getElementById('btn-close-armory').addEventListener('click', () => armoryModal.classList.add('hidden'));
  armoryModal.addEventListener('click', (e) => { if (e.target === armoryModal) armoryModal.classList.add('hidden'); });
  armSearch.addEventListener('input', renderArmory);
  if (armLevel) armLevel.addEventListener('change', renderArmory);
  armTier.addEventListener('change', renderArmory);

  populateTopicSelect();
  syncLobby();
})();
