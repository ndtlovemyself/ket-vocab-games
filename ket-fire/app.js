(function () {
  const Store = window.FFStore;
  const Audio = window.FFAudio;
  const Engine = window.FFEngine;

  const lobbyScreen = document.getElementById('lobby-screen');
  const gameScreen = document.getElementById('game-screen');
  const armoryModal = document.getElementById('armory-modal');

  let activeMatch = null;

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function populateTopicSelect() {
    const sel = document.getElementById('lobby-topic');
    sel.innerHTML =
      `<option value="0">🗺 Tất cả 18 khu vực (1.941 từ)</option>` +
      Store.DATA.topics
        .map((t) => `<option value="${t.id}">${t.icon} ${t.id}. ${esc(t.vi)} (${t.highCount} nhiều · ${t.lowCount} ít)</option>`)
        .join('');
    sel.value = String(Store.state.topicId || 0);
  }

  function syncLobby() {
    document.getElementById('lobby-rank').textContent = Store.getRank();
    document.getElementById('lobby-mastered').textContent = `${Store.masteredSet.size.toLocaleString('vi-VN')} / ${Store.DATA.words.length.toLocaleString('vi-VN')}`;
    document.getElementById('lobby-booyah').textContent = `${Store.state.booyahs} BOOYAH`;
    document.getElementById('lobby-kills').textContent = `${Store.state.kills} KILLS`;

    const errCnt = Object.keys(Store.state.mistakes).length;
    document.getElementById('lobby-err-sub').textContent = `${errCnt} từ đang nợ máu`;

    const pool = Store.getPool();
    const doneInPool = pool.filter((w) => Store.masteredSet.has(w.id)).length;
    const pct = pool.length ? Math.round((doneInPool * 100) / pool.length) : 0;
    document.getElementById('lobby-pool-cnt').textContent = `${pool.length.toLocaleString('vi-VN')} từ`;
    document.getElementById('lobby-pool-bar').style.width = pct + '%';
    document.getElementById('lobby-pool-pct').textContent = `Đã hạ gục: ${doneInPool}/${pool.length} (${pct}%)`;

    document.querySelectorAll('.ammo-btn').forEach((b) => b.classList.toggle('active', b.dataset.tier === Store.state.tier));
    document.querySelectorAll('.mode-card').forEach((b) => b.classList.toggle('active', b.dataset.mode === Store.state.mode));

    const modeName = { br: 'Sinh Tồn Bermuda', cs: 'Tử Chiến 4v4', awm: 'Bắn Tỉa AWM' }[Store.state.mode];
    const tierName = { h: 'Lặp nhiều', l: 'Lặp ít', all: 'Toàn bộ', mistakes: 'Trả thù từ sai' }[Store.state.tier];
    document.getElementById('start-sub').textContent = `${modeName} · ${pool.length.toLocaleString('vi-VN')} từ (${tierName})`;

    const spdTxt = `🔊 ${Store.state.speed.toFixed(2).replace(/\.00$/, '.0')}x`;
    document.getElementById('btn-speed').textContent = spdTxt;
    document.getElementById('btn-hud-speed').textContent = spdTxt;
    const sfxTxt = Store.state.sfx ? '🎵 SFX' : '🔇 Tắt';
    document.getElementById('btn-sfx').textContent = sfxTxt;
    document.getElementById('btn-sfx').classList.toggle('off', !Store.state.sfx);
    document.getElementById('btn-hud-sfx').textContent = Store.state.sfx ? '🎵' : '🔇';
  }

  function showLobby() {
    if (activeMatch) {
      activeMatch.cleanup();
      activeMatch = null;
    }
    gameScreen.classList.add('hidden');
    lobbyScreen.classList.remove('hidden');
    syncLobby();
  }

  function startMatch() {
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

  // Lobby bindings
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
  const armTier = document.getElementById('armory-tier');
  const armList = document.getElementById('armory-list');
  const armCount = document.getElementById('armory-count');

  function renderArmory() {
    const q = armSearch.value.trim().toLowerCase();
    const tier = armTier.value;
    const rows = Store.DATA.words.filter((w) => {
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
        return `<div class="ar-row ${done ? 'done' : ''}">
          <button type="button" class="ar-chk ${done ? 'on' : ''}" data-tg="${w.id}">${done ? '✓' : ''}</button>
          <button type="button" class="ff-mini-btn" style="padding:3px 6px;" data-say="${esc(w.w)}">🔊</button>
          <div><strong>${esc(w.w)}</strong>${w.g ? `<div style="font-size:0.68rem;color:#5EEAD4;">≈ ${esc(w.g)}</div>` : ''}</div>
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
    armoryModal.classList.remove('hidden');
    renderArmory();
    armSearch.focus();
  });
  document.getElementById('btn-close-armory').addEventListener('click', () => armoryModal.classList.add('hidden'));
  armoryModal.addEventListener('click', (e) => { if (e.target === armoryModal) armoryModal.classList.add('hidden'); });
  armSearch.addEventListener('input', renderArmory);
  armTier.addEventListener('change', renderArmory);

  populateTopicSelect();
  syncLobby();
})();
