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

  const engine = Fps3D.initEngine();
  let detachGateKeys = null;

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
    document.getElementById('btn-speed').textContent = `🔊 ${Store.state.speed.toFixed(2).replace(/\.00$/, '.0')}x`;
    const sb = document.getElementById('btn-sfx');
    sb.textContent = Store.state.sfx ? '🎵 SFX' : '🔇 Tắt';
    sb.classList.toggle('off', !Store.state.sfx);
  }

  function showMenu() {
    fpsHud.classList.add('hidden');
    endOverlay.classList.add('hidden');
    menuOverlay.classList.remove('hidden');
    if (detachGateKeys) detachGateKeys();
    detachGateKeys = Gate.renderGate(menuStage, {
      syncTopbar,
      startFpsMatch: launchFpsMatch
    });
  }

  function launchFpsMatch(words30) {
    if (detachGateKeys) { detachGateKeys(); detachGateKeys = null; }
    menuOverlay.classList.add('hidden');
    endOverlay.classList.add('hidden');
    fpsHud.classList.remove('hidden');

    engine.startMatch(words30, {
      onEnd(res) {
        fpsHud.classList.add('hidden');
        // Consume unlock & automatically load 30 BRAND-NEW words for next match!
        Store.consumeMatchUnlock(res);
        syncTopbar();
        renderEndScreen(res);
      }
    });
  }

  function renderEndScreen(res) {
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
        Hạ gục <strong>${res.kills}</strong> địch (<strong>${res.headshots}</strong> Headshot) · Nhận <strong>+${res.score} KR</strong> · Đã khóa chặt <strong>30 từ mới</strong> vào kho đã thuộc!
      </p>
      <table class="lb-table">
        <thead><tr><th>Hạng</th><th>Người chơi</th><th>Kills</th><th>Headshot</th><th>Điểm</th></tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <div>
        <div style="font-size:0.74rem;font-weight:800;color:#86EFAC;margin-bottom:4px;">✓ 30 TỪ MỚI BẠN ĐÃ CHINH PHỤC TRONG TRẬN NÀY (BẤM LOA NGHE LẠI):</div>
        <div class="word-recap-grid">${wordsHtml}</div>
      </div>
      <button type="button" class="play-mega-btn" id="btn-next30" style="font-size:1.65rem;padding:0.8rem 1rem;">
        🔐 NẠP 30 TỪ MỚI CHO TRẬN TIẾP THEO →
      </button>
    `;
    endOverlay.classList.remove('hidden');
    endCard.querySelectorAll('[data-say]').forEach((b) => b.addEventListener('click', () => Audio.speak(b.dataset.say)));
    endCard.querySelector('#btn-next30').addEventListener('click', () => {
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

  syncTopbar();
  showMenu();
})();
