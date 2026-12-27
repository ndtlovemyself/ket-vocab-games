(function () {
  const Store = window.KStore;
  const Audio = window.KAudio;
  const W = window.KWeapons;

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

  function lvBadge(lv) {
    const code = String(lv || 'A2').toUpperCase();
    return `<span class="k-cefr-badge lv-${esc(code)}">${esc(code)}</span>`;
  }

  function weaponSvg(w) {
    const HD = window.KGfxHD;
    return HD && HD.getWeaponSvg ? HD.getWeaponSvg(w) : '';
  }

  function statPct(val, max) {
    return Math.max(8, Math.min(100, Math.round((val / max) * 100)));
  }

  function renderLoadoutStripHtml(gateMode, hooks) {
    const loadout = Store.getLoadoutWeapons(gateMode);
    const unlockedCnt = Store.state.unlockedGunIds.length;
    const totalGuns = W ? W.LIST.length : 100;
    const unlockTargetId = Store.state.gunUnlockTargetId;
    const unlockTarget = unlockTargetId && W ? W.byId(unlockTargetId) : null;
    const unlockProg = Store.state.gunUnlockPassed ? Store.state.gunUnlockPassed.length : 0;

    const slotsHtml = [0, 1, 2]
      .map((i) => {
        const g = loadout[i];
        if (!g) {
          return `<button type="button" class="loadout-slot empty" data-open-armory="1">
            <span class="ls-key">${i + 1}</span>
            <span class="ls-info"><strong>+ Ô trống</strong><small>Bấm chọn súng</small></span>
          </button>`;
        }
        const rm = W ? W.RARITY_META[g.rarity] || W.RARITY_META.common : { color: '#94A3B8' };
        return `<button type="button" class="loadout-slot filled" style="border-color:${rm.color}" data-open-armory="1" title="${esc(g.desc)}">
          <span class="ls-key">${i + 1}</span>
          <span class="ls-svg">${weaponSvg(g)}</span>
          <span class="ls-info"><strong>${esc(g.name)}</strong><small>${String(g.cat).toUpperCase()} · ${g.ammo} viên</small></span>
        </button>`;
      })
      .join('');

    const resumeChip = unlockTarget
      ? `<button type="button" class="k-btn sm cyan" id="g-resume-gun-unlock">⏳ Tiếp tục mở ${esc(unlockTarget.name)} (${unlockProg}/20)</button>`
      : '';

    return `
      <div class="loadout-strip">
        <div class="loadout-head">
          <div>
            <span class="lh-title">🔫 TRANG BỊ ${gateMode === '100' ? 'CHẾ ĐỘ 100 TỪ' : 'CHẾ ĐỘ 30 TỪ'} (TỐI ĐA 3 SÚNG · PHÍM 1-2-3 / X / CUỘN CHUỘT)</span>
            <span class="lh-cnt">Đã mở: <strong>${unlockedCnt} / ${totalGuns}</strong> khẩu súng</span>
          </div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;align-items:center;">
            ${resumeChip}
            <button type="button" class="k-btn sm yellow" id="g-open-armory">🔫 Chọn / Mở 100 Súng (20 từ/súng)</button>
          </div>
        </div>
        <div class="loadout-slots">${slotsHtml}</div>
      </div>
    `;
  }

  function renderGate(stageEl, hooks) {
    let activeMag = 0;
    let mode = 'study'; // 'study' | 'drill'
    let reviewingUnlocked = false;
    let drillQueue = [];
    let drillLocked = false;
    let drillTimer = null;
    let hearTimer = null;
    let hearToken = 0;
    let keyHandler = null;

    function stopHear() {
      hearToken += 1;
      if (hearTimer) { clearTimeout(hearTimer); hearTimer = null; }
    }

    function detachKeys() {
      if (keyHandler) { window.removeEventListener('keydown', keyHandler); keyHandler = null; }
      if (drillTimer) { clearTimeout(drillTimer); drillTimer = null; }
      stopHear();
    }

    function pickInitialMag(gm) {
      const words = Store.getBatchWords(gm);
      const passed = new Set(Store.getPassedArray(gm));
      const numMags = Math.ceil(words.length / 10);
      for (let m = 0; m < numMags; m++) {
        const slice = words.slice(m * 10, m * 10 + 10);
        if (slice.some((w) => !passed.has(w.id))) return m;
      }
      return 0;
    }

    activeMag = pickInitialMag(Store.state.gateMode);

    function draw() {
      detachKeys();
      const gateMode = Store.state.gateMode === '100' ? '100' : '30';
      const gateSize = Store.getGateSize(gateMode);
      const numMags = Math.ceil(gateSize / 10);
      if (activeMag >= numMags) activeMag = 0;

      const words = Store.getBatchWords(gateMode);
      const passedArr = Store.getPassedArray(gateMode);
      const passed = new Set(passedArr);
      const passedCount = passed.size;
      const unlocked = Store.isModeUnlocked(gateMode) && !reviewingUnlocked;

      const p30 = new Set(Store.getPassedArray('30')).size;
      const p100 = new Set(Store.getPassedArray('100')).size;
      const modeSwitchHtml = `
        <div class="mode-switch-row" role="tablist" aria-label="Chọn chế độ từ vựng">
          <button type="button" class="mode-tab ${gateMode === '30' ? 'active' : ''}" data-gmode="30">
            <strong>⚡ CHẾ ĐỘ 30 TỪ</strong>
            <small>Chuẩn · 3 băng × 10 · ${p30}/30 ${Store.isModeUnlocked('30') ? '🔓' : ''}</small>
          </button>
          <button type="button" class="mode-tab m100 ${gateMode === '100' ? 'active' : ''}" data-gmode="100">
            <strong>👑 CHẾ ĐỘ 100 TỪ (x2 KR)</strong>
            <small>Siêu cấp · 10 băng × 10 · ${p100}/100 ${Store.isModeUnlocked('100') ? '🔓' : ''}</small>
          </button>
        </div>
      `;

      const bulletsHtml = words
        .map((w, i) => {
          const isCur = Math.floor(i / 10) === activeMag && !unlocked;
          return `<div class="bullet-cell ${passed.has(w.id) ? 'loaded' : ''} ${isCur ? 'cur-mag' : ''}" title="${esc(w.w)} — ${esc(w.m)}"></div>`;
        })
        .join('');

      const curLv = Store.state.level || 'all';
      const lvCounts = Store.getLevelCounts ? Store.getLevelCounts() : { all: Store.DATA.words.length };
      const lvBase = Store.DATA.words.filter((w) => curLv === 'all' || (w.lv || 'A2') === curLv);
      const hCnt = lvBase.filter((w) => w.tier === 'h').length;
      const lCnt = lvBase.filter((w) => w.tier === 'l').length;
      const allCnt = lvBase.length;

      const levelOpts = [
        ['all', `🌐 Tất cả A1–C2 (${(lvCounts.all || Store.DATA.words.length).toLocaleString('vi-VN')})`],
        ['A1', `A1 · Sơ cấp (${(lvCounts.A1 || 0).toLocaleString('vi-VN')})`],
        ['A2', `A2 · Cơ bản KET (${(lvCounts.A2 || 0).toLocaleString('vi-VN')})`],
        ['B1', `B1 · Trung cấp PET (${(lvCounts.B1 || 0).toLocaleString('vi-VN')})`],
        ['B2', `B2 · Trung cao FCE (${(lvCounts.B2 || 0).toLocaleString('vi-VN')})`],
        ['C1', `C1 · Nâng cao CAE (${(lvCounts.C1 || 0).toLocaleString('vi-VN')})`],
        ['C2', `C2 · Thành thạo CPE (${(lvCounts.C2 || 0).toLocaleString('vi-VN')})`]
      ].map(([v, lbl]) => `<option value="${v}" ${curLv === v ? 'selected' : ''}>${lbl}</option>`).join('');

      const topicOpts =
        `<option value="0">Tất cả 18 chủ đề</option>` +
        Store.DATA.topics.map((t) => `<option value="${t.id}" ${Store.state.topicId === t.id ? 'selected' : ''}>${t.icon} ${t.id}. ${esc(t.vi)}</option>`).join('');

      const filterHtml = `
        <div class="filter-row">
          <select id="g-level" class="k-select" aria-label="Chọn cấp độ CEFR">${levelOpts}</select>
          <select id="g-tier" class="k-select" aria-label="Chọn bảng tần suất">
            <option value="h" ${Store.state.tier === 'h' ? 'selected' : ''}>★ Cốt lõi (${hCnt.toLocaleString('vi-VN')})</option>
            <option value="l" ${Store.state.tier === 'l' ? 'selected' : ''}>○ Mở rộng (${lCnt.toLocaleString('vi-VN')})</option>
            <option value="all" ${Store.state.tier === 'all' ? 'selected' : ''}>⚡ Toàn bộ (${allCnt.toLocaleString('vi-VN')})</option>
          </select>
          <select id="g-topic" class="k-select" aria-label="Chọn chủ đề">${topicOpts}</select>
          <button type="button" class="k-btn sm" id="g-redraw" title="Rút bộ ${gateSize} từ mới khác">🎲 Đổi ${gateSize} từ</button>
        </div>
      `;

      const urlRoom = window.KNet ? window.KNet.readRoomFromUrl() : '';
      if (urlRoom && window.KNet.cleanCode(Store.state.pendingRoom) !== urlRoom) {
        Store.state.pendingRoom = urlRoom;
        Store.save();
      }
      const activeRoom = urlRoom || (window.KNet ? window.KNet.cleanCode(Store.state.pendingRoom) : '');

      function buildInviteStripHtml(roomCode, fromUrl) {
        if (roomCode) {
          const shareUrl = window.KNet ? window.KNet.getInviteUrl(roomCode) : '';
          return `
            <div class="pvp-inv-left">
              <span>🌐 ${fromUrl ? 'Bạn được mời vào phòng PvP' : 'Phòng hẹn bắn PvP'}: <strong id="g-inv-room-code">[${esc(roomCode)}]</strong></span>
              <input type="text" id="g-inv-url" class="k-input inv-url-mini" readonly value="${esc(shareUrl)}" />
            </div>
            <div class="pvp-inv-actions">
              <button type="button" class="k-btn sm green" id="g-copy-invite">📋 Copy Link Mời Bạn</button>
              <button type="button" class="k-btn sm cyan" id="g-open-invite">✏️ Đổi mã</button>
              <span id="g-inv-toast" class="inv-toast hidden"></span>
            </div>
          `;
        }
        return `
          <div class="pvp-inv-left">
            <span>🌐 Muốn bắn cùng bạn bè? Tạo phòng &amp; gửi link để 2 người nạp từ song song!</span>
          </div>
          <div class="pvp-inv-actions">
            <button type="button" class="k-btn sm green" id="g-quick-create-invite">📋 Tạo phòng &amp; Copy Link Mời Bạn</button>
            <button type="button" class="k-btn sm cyan" id="g-open-invite">🔗 Nhập mã bạn</button>
            <span id="g-inv-toast" class="inv-toast hidden"></span>
          </div>
        `;
      }

      let innerHtml = '';

      if (unlocked) {
        const loadout = Store.getLoadoutWeapons(gateMode);
        const matchMin = gateMode === '100' ? '4 phút Solo / 5 phút PvP · x2 KR' : '2 phút Solo / 3 phút PvP';
        innerHtml = `
          <div style="background:rgba(22,163,74,0.18);border:1.5px solid #22C55E;border-radius:8px;padding:0.65rem 0.95rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
            <div>
              <strong style="color:#86EFAC;font-size:0.92rem;">🔓 ĐÃ NẠP ĐỦ ${gateSize}/${gateSize} TỪ MỚI — MỞ KHÓA ${gateMode === '100' ? '👑 MARATHON 100 TỪ (x2 KR)' : 'ĐẤU TRƯỜNG PVP ONLINE'}!</strong>
              <div style="font-size:0.76rem;color:#CBD5E1;">Thời lượng: ${matchMin} · Mang ${loadout.length}/3 khẩu súng vào trận — bấm phím <strong>1 / 2 / 3</strong> để đổi súng!</div>
            </div>
            <button type="button" class="k-btn sm" id="g-review-words">👀 Xem lại ${gateSize} từ</button>
          </div>

          <div class="mp-panel">
            ${
              activeRoom
                ? `<div class="pending-join-bar">
                    <button type="button" class="k-btn green" id="btn-enter-pending">🚀 VÀO THẲNG PHÒNG [${esc(activeRoom)}] BẮN CÙNG BẠN!</button>
                    <button type="button" class="k-btn sm cyan" id="btn-copy-pending">📋 Copy Link Mời Bạn</button>
                  </div>`
                : ''
            }
            <div class="mp-head">
              <h3>🌐 BẮN PVP ONLINE (NGƯỜI VS NGƯỜI · TỐI ĐA 8 NGƯỜI/PHÒNG)</h3>
              <label class="mp-nick-wrap">
                <span>Tên của bạn:</span>
                <input type="text" id="mp-nick" class="k-input" maxlength="16" value="${esc(Store.state.nickname)}" placeholder="Nhập tên..." />
              </label>
            </div>

            <div class="mp-pub-grid">
              <button type="button" class="mp-room-btn" data-pub="PUB1">
                <strong>🌐 PHÒNG CÔNG KHAI #1</strong>
                <span>Tự ghép trận · Mở hoặc vào ngay!</span>
              </button>
              <button type="button" class="mp-room-btn" data-pub="PUB2">
                <strong>🌐 PHÒNG CÔNG KHAI #2</strong>
                <span>Sandstorm PvP · ${gateMode === '100' ? '05:00 x2 KR' : '03:00'}</span>
              </button>
              <button type="button" class="mp-room-btn" data-pub="PUB3">
                <strong>🌐 PHÒNG CÔNG KHAI #3</strong>
                <span>Sandstorm PvP · ${gateMode === '100' ? '05:00 x2 KR' : '03:00'}</span>
              </button>
            </div>

            <div class="mp-private-row">
              <button type="button" class="k-btn yellow" id="btn-create-room">➕ TẠO PHÒNG RIÊNG &amp; LẤY LINK MỜI BẠN</button>
              <span style="color:#64748B;font-size:0.78rem;font-weight:700;">HOẶC</span>
              <input type="text" id="mp-room-code" class="k-input code" maxlength="8" value="${esc(activeRoom)}" placeholder="MÃ PHÒNG" />
              <button type="button" class="k-btn cyan" id="btn-join-room">🔗 VÀO PHÒNG BẠN BÈ</button>
              <button type="button" class="k-btn sm green" id="btn-copy-lobby-invite">📋 Copy Link</button>
            </div>

            <div id="mp-status" class="mp-status hidden"></div>

            <div class="mp-opts-row">
              <label class="mp-chk">
                <input type="checkbox" id="mp-fill-bots" ${Store.state.pvpFillBots ? 'checked' : ''} />
                <span>Thêm 2 Bot tập bắn trong lúc chờ bạn bè vào (tự ẩn khi có ≥2 người)</span>
              </label>
              <button type="button" class="k-btn sm" id="btn-launch-solo">🎯 Luyện tập 1 mình với Máy (Offline)</button>
            </div>
          </div>
        `;
      } else if (mode === 'study') {
        const magTabs = Array.from({ length: numMags }, (_, m) => {
          const sl = words.slice(m * 10, m * 10 + 10);
          const done = sl.filter((w) => passed.has(w.id)).length;
          const label = gateMode === '100' ? `B${m + 1}` : `BĂNG ${m + 1} (Từ ${m * 10 + 1}–${m * 10 + 10})`;
          return `<button type="button" class="mag-tab ${gateMode === '100' ? 'compact' : ''} ${activeMag === m ? 'active' : ''} ${done === 10 ? 'done' : ''}" data-mag="${m}">
            <span>${label}</span>
            <span>${done === 10 ? '✓' : `${done}/10`}</span>
          </button>`;
        }).join('');

        const slice = words.slice(activeMag * 10, activeMag * 10 + 10);
        const allMagDone = slice.every((w) => passed.has(w.id));
        const cardsHtml = slice
          .map(
            (w) => `<button type="button" class="study-card ${passed.has(w.id) ? 'passed' : ''}" data-say="${esc(w.w)}">
              <div class="sc-top">
                <span class="sc-w">${esc(w.w)}</span>
                <span style="display:inline-flex;align-items:center;gap:4px;">${lvBadge(w.lv)}<span style="font-size:0.85rem;">${passed.has(w.id) ? '✓' : '🔊'}</span></span>
              </div>
              ${w.g ? `<span class="sc-g">≈ ${esc(w.g)}</span>` : ''}
              <div class="sc-m">${esc(w.m)}</div>
              <div class="sc-e">${fmtEx(w.e)}</div>
            </button>`
          )
          .join('');

        innerHtml = `
          <div class="mag-tabs ${gateMode === '100' ? 'm100' : ''}">${magTabs}</div>
          <div class="study-grid">${cardsHtml}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.6rem;">
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <button type="button" class="k-btn sm" id="g-hear10">🔊 Đọc lần lượt 10 từ này</button>
              <button type="button" class="k-btn sm ${Store.state.listenOnly ? 'cyan' : ''}" id="g-listen-toggle">
                🎧 Kiểm tra nghe thuần: ${Store.state.listenOnly ? 'BẬT' : 'TẮT'}
              </button>
            </div>
            <button type="button" class="k-btn yellow" id="g-start-drill">
              ${passedCount >= gateSize ? '🔓 QUAY LẠI CHỌN PHÒNG & BẮN →' : allMagDone ? `↻ Ôn lại Băng ${activeMag + 1}` : `⚡ KIỂM TRA NẠP BĂNG ${activeMag + 1} (10 TỪ) →`}
            </button>
          </div>
        `;
      } else {
        const cur = drillQueue[0];
        if (!cur) {
          mode = 'study';
          activeMag = pickInitialMag(gateMode);
          if (Store.isModeUnlocked(gateMode)) Audio.unlock();
          draw();
          return;
        }
        const dists = Store.pickDistractors(cur, 3);
        const opts = Store.shuffle([cur, ...dists]);
        const lo = Store.state.listenOnly;

        innerHtml = `
          <div class="drill-box">
            <div class="drill-head">
              <button type="button" class="k-btn sm" id="d-back">← Xem lại thẻ Băng ${activeMag + 1}</button>
              <strong style="color:#38BDF8;font-size:0.86rem;">⚡ NẠP ĐẠN BĂNG ${activeMag + 1}/${numMags} (${gateMode === '100' ? '100 TỪ x2 KR' : '30 TỪ'}) · CÒN ${drillQueue.length} TỪ</strong>
              <button type="button" class="k-btn sm" id="d-speak">🔊 Nghe lại (Space)</button>
            </div>

            <div class="drill-word" id="d-word">${lo ? '🎧 NGHE PHÁT ÂM...' : esc(cur.w)}</div>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;justify-content:center;align-items:center;">
              ${lvBadge(cur.lv)}
              ${!lo && cur.v ? `<span class="k-stat-box" style="font-size:0.72rem;">Biến thể: ${esc(cur.v)}</span>` : ''}
              ${cur.g ? `<span class="k-stat-box" style="font-size:0.72rem;color:#5EEAD4;">≈ ${esc(cur.g)}</span>` : ''}
            </div>

            <div class="drill-opts" id="d-opts">
              ${opts
                .map(
                  (o, i) => `<button type="button" class="drill-opt" data-idx="${i}" data-oid="${o.id}">
                    <span class="dk">${i + 1}</span>${esc(o.m)}
                  </button>`
                )
                .join('')}
            </div>
            <div id="d-fb" style="width:100%;max-width:680px;"></div>
            <div style="font-size:0.73rem;color:#94A3B8;">Bấm phím <kbd>1</kbd>–<kbd>4</kbd> chọn nhanh · Sai sẽ quay lại cuối băng đến khi thuộc 100%!</div>
          </div>
        `;
      }

      stageEl.innerHTML = `
        <section class="gate-panel ${gateMode === '100' ? 'mode-100' : ''}">
          ${modeSwitchHtml}
          <div class="gate-top">
            <div>
              <h1>${unlocked ? `🔓 SẴN SÀNG BẮN ${gateMode === '100' ? 'MARATHON 100 TỪ (x2 KR)' : 'PVP ONLINE'}!` : gateMode === '100' ? '👑 THỬ THÁCH 100 TỪ MỚI (x2 KR · TRẬN 4–5 PHÚT)' : '🔐 CỔNG NẠP ĐẠN: THUỘC 30 TỪ MỚI ĐỂ MỞ TRẬN'}</h1>
              <p>${unlocked ? 'Vào Phòng Công Khai hoặc Tạo Phòng Riêng gửi link mời bạn bè bắn súng 3D thời gian thực!' : `Hoàn thành ${numMags} băng đạn (${numMags} × 10 từ) để mở khóa trận đấu. Mỗi chế độ được chọn tối đa 3 súng!`}</p>
            </div>
            ${!unlocked ? filterHtml : ''}
          </div>
          ${renderLoadoutStripHtml(gateMode, hooks)}
          ${!unlocked ? `<div class="pvp-invite-strip" id="g-invite-strip">${buildInviteStripHtml(activeRoom, Boolean(urlRoom))}</div>` : ''}

          <div class="mag-bar-wrap">
            <div class="mag-head">
              <span>TIẾN ĐỘ NẠP ĐẠN ${gateMode === '100' ? 'MARATHON 100 TỪ' : 'TRẬN NÀY (30 TỪ MỚI)'}</span>
              <strong>${passedCount} / ${gateSize} VIÊN</strong>
            </div>
            <div class="bullets-30 ${gateMode === '100' ? 'bullets-100' : ''}">${bulletsHtml}</div>
          </div>

          ${innerHtml}
        </section>
      `;

      hooks.syncTopbar();

      // Mode switch tabs
      stageEl.querySelectorAll('[data-gmode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextMode = btn.dataset.gmode;
          if (nextMode === gateMode) return;
          Audio.click();
          Store.setGateMode(nextMode);
          reviewingUnlocked = false;
          mode = 'study';
          activeMag = pickInitialMag(nextMode);
          draw();
        });
      });

      // Armory triggers
      stageEl.querySelectorAll('#g-open-armory, [data-open-armory]').forEach((b) => {
        b.addEventListener('click', () => {
          Audio.click();
          detachKeys();
          if (hooks.openArmoryModal) hooks.openArmoryModal({ onChange: draw, startUnlock: false });
        });
      });
      const resumeGunBtn = stageEl.querySelector('#g-resume-gun-unlock');
      if (resumeGunBtn) {
        resumeGunBtn.addEventListener('click', () => {
          Audio.click();
          detachKeys();
          if (hooks.openArmoryModal) hooks.openArmoryModal({ onChange: draw, startUnlock: true });
        });
      }

      let invToastTo = null;
      function flashInvToast(msg) {
        const toast = stageEl.querySelector('#g-inv-toast');
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.remove('hidden');
        if (invToastTo) clearTimeout(invToastTo);
        invToastTo = setTimeout(() => toast.classList.add('hidden'), 2800);
      }

      function bindInviteStrip() {
        const strip = stageEl.querySelector('#g-invite-strip');
        if (!strip) return;
        const urlIn = strip.querySelector('#g-inv-url');
        if (urlIn) urlIn.addEventListener('click', () => { urlIn.focus(); urlIn.select(); });
        const quickBtn = strip.querySelector('#g-quick-create-invite');
        if (quickBtn) {
          quickBtn.addEventListener('click', () => {
            Audio.click();
            const code = window.KNet.genRoomCode();
            Store.state.pendingRoom = code;
            Store.save();
            const res = window.KNet.copyInvite(code);
            strip.innerHTML = buildInviteStripHtml(res.code, false);
            bindInviteStrip();
            flashInvToast(`✓ Đã copy link phòng [${res.code}]! Gửi link cho bạn ngay!`);
          });
        }
        const copyBtn = strip.querySelector('#g-copy-invite');
        if (copyBtn) {
          copyBtn.addEventListener('click', () => {
            Audio.click();
            const code = window.KNet.cleanCode(Store.state.pendingRoom) || activeRoom;
            const res = window.KNet.copyInvite(code);
            flashInvToast(`✓ Đã copy link phòng [${res.code}]!`);
          });
        }
        const openBtn = strip.querySelector('#g-open-invite');
        if (openBtn) {
          openBtn.addEventListener('click', () => {
            Audio.click();
            if (hooks.openInviteModal) hooks.openInviteModal();
          });
        }
      }

      if (hooks.registerInviteSync) {
        hooks.registerInviteSync(() => {
          const curRoom = window.KNet ? window.KNet.cleanCode(Store.state.pendingRoom) : '';
          const strip = stageEl.querySelector('#g-invite-strip');
          if (strip) {
            strip.innerHTML = buildInviteStripHtml(curRoom, Boolean(urlRoom && urlRoom === curRoom));
            bindInviteStrip();
          }
          const codeField = stageEl.querySelector('#mp-room-code');
          if (codeField) codeField.value = curRoom;
          const enterBtn = stageEl.querySelector('#btn-enter-pending');
          if (enterBtn && curRoom) {
            enterBtn.textContent = `🚀 VÀO THẲNG PHÒNG [${curRoom}] BẮN CÙNG BẠN!`;
          }
        });
      }

      bindInviteStrip();

      const levelSel = stageEl.querySelector('#g-level');
      const tierSel = stageEl.querySelector('#g-tier');
      const topicSel = stageEl.querySelector('#g-topic');
      const redrawBtn = stageEl.querySelector('#g-redraw');
      if (levelSel) {
        levelSel.addEventListener('change', () => {
          Store.state.level = levelSel.value;
          Store.drawNewBatch(gateMode, false);
          mode = 'study';
          activeMag = 0;
          draw();
        });
      }
      if (tierSel) {
        tierSel.addEventListener('change', () => {
          Store.state.tier = tierSel.value;
          Store.drawNewBatch(gateMode, false);
          mode = 'study';
          activeMag = 0;
          draw();
        });
      }
      if (topicSel) {
        topicSel.addEventListener('change', () => {
          Store.state.topicId = Number(topicSel.value);
          Store.drawNewBatch(gateMode, false);
          mode = 'study';
          activeMag = 0;
          draw();
        });
      }
      if (redrawBtn) {
        redrawBtn.addEventListener('click', () => {
          Audio.click();
          reviewingUnlocked = false;
          Store.drawNewBatch(gateMode, true);
          mode = 'study';
          activeMag = 0;
          draw();
        });
      }

      if (unlocked) {
        stageEl.querySelector('#g-review-words').addEventListener('click', () => {
          reviewingUnlocked = true;
          mode = 'study';
          draw();
        });

        const nickIn = stageEl.querySelector('#mp-nick');
        const codeIn = stageEl.querySelector('#mp-room-code');
        const fillChk = stageEl.querySelector('#mp-fill-bots');
        const statusEl = stageEl.querySelector('#mp-status');

        function saveNick() {
          const v = (nickIn.value || '').trim().slice(0, 16) || 'KetPro';
          Store.state.nickname = v;
          Store.save();
          return v;
        }
        nickIn.addEventListener('change', saveNick);
        fillChk.addEventListener('change', () => {
          Store.state.pvpFillBots = fillChk.checked;
          Store.save();
        });

        function showMpStatus(msg, isErr = false) {
          if (!statusEl) return;
          statusEl.textContent = msg;
          statusEl.classList.remove('hidden', 'err');
          if (isErr) statusEl.classList.add('err');
        }

        function launchOnline(roomCode, forceJoinOnly = false) {
          const nick = saveNick();
          const c = window.KNet.cleanCode(roomCode) || window.KNet.genRoomCode();
          Store.state.pendingRoom = c;
          Store.save();
          Audio.unlock();
          showMpStatus(`⏳ Đang kết nối máy chủ PvP vào phòng ${c}...`);
          hooks.startPvpMatch({
            words30: Store.getBatchWords(gateMode),
            gateMode,
            loadout: Store.getLoadoutWeapons(gateMode),
            roomCode: c,
            forceJoinOnly,
            nickname: nick,
            fillBots: Store.state.pvpFillBots,
            onStatus: (m) => showMpStatus(m, false),
            onError: (m) => showMpStatus(`⚠ ${m}`, true),
            onEntered: () => detachKeys()
          });
        }

        const enterPendingBtn = stageEl.querySelector('#btn-enter-pending');
        if (enterPendingBtn) {
          enterPendingBtn.addEventListener('click', () => {
            const c = window.KNet.cleanCode(Store.state.pendingRoom) || activeRoom;
            if (c) launchOnline(c, false);
          });
        }
        const copyPendingBtn = stageEl.querySelector('#btn-copy-pending');
        if (copyPendingBtn) {
          copyPendingBtn.addEventListener('click', () => {
            const c = window.KNet.cleanCode(Store.state.pendingRoom) || activeRoom;
            const res = window.KNet.copyInvite(c);
            showMpStatus(`✓ Đã copy link mời phòng [${res.code}]: ${res.url}`, false);
          });
        }
        const copyLobbyInvBtn = stageEl.querySelector('#btn-copy-lobby-invite');
        if (copyLobbyInvBtn) {
          copyLobbyInvBtn.addEventListener('click', () => {
            const c = window.KNet.cleanCode(codeIn.value) || window.KNet.genRoomCode();
            codeIn.value = c;
            Store.state.pendingRoom = c;
            Store.save();
            const res = window.KNet.copyInvite(c);
            showMpStatus(`✓ Đã copy link mời phòng [${res.code}]: ${res.url}`, false);
          });
        }

        stageEl.querySelectorAll('[data-pub]').forEach((b) => {
          b.addEventListener('click', () => launchOnline(b.dataset.pub, false));
        });
        stageEl.querySelector('#btn-create-room').addEventListener('click', () => {
          const code = window.KNet.genRoomCode();
          codeIn.value = code;
          launchOnline(code, false);
        });
        stageEl.querySelector('#btn-join-room').addEventListener('click', () => {
          const code = window.KNet.cleanCode(codeIn.value);
          if (!code) {
            showMpStatus('⚠ Hãy nhập mã phòng bạn bè (VD: K842) hoặc chọn Phòng Công Khai!', true);
            codeIn.focus();
            return;
          }
          launchOnline(code, true);
        });
        stageEl.querySelector('#btn-launch-solo').addEventListener('click', () => {
          Audio.unlock();
          detachKeys();
          hooks.startFpsMatch(Store.getBatchWords(gateMode), {
            gateMode,
            loadout: Store.getLoadoutWeapons(gateMode)
          });
        });
      } else if (mode === 'study') {
        stageEl.querySelectorAll('.mag-tab').forEach((b) => {
          b.addEventListener('click', () => {
            Audio.click();
            activeMag = Number(b.dataset.mag);
            draw();
          });
        });
        stageEl.querySelectorAll('.study-card').forEach((c) => {
          c.addEventListener('click', () => {
            stopHear();
            Audio.speak(c.dataset.say);
          });
        });
        const hearBtn = stageEl.querySelector('#g-hear10');
        if (hearBtn) {
          hearBtn.addEventListener('click', () => {
            stopHear();
            const myTok = hearToken;
            const slice = words.slice(activeMag * 10, activeMag * 10 + 10);
            let i = 0;
            const step = () => {
              if (myTok !== hearToken || i >= slice.length || mode !== 'study') return;
              Audio.speak(slice[i++].w);
              hearTimer = setTimeout(step, 1200);
            };
            step();
          });
        }
        const loBtn = stageEl.querySelector('#g-listen-toggle');
        if (loBtn) {
          loBtn.addEventListener('click', () => {
            Store.state.listenOnly = !Store.state.listenOnly;
            Store.save();
            draw();
          });
        }
        const startDrillBtn = stageEl.querySelector('#g-start-drill');
        if (startDrillBtn) {
          startDrillBtn.addEventListener('click', () => {
            Audio.click();
            if (passedCount >= gateSize) {
              reviewingUnlocked = false;
              draw();
              return;
            }
            const slice = words.slice(activeMag * 10, activeMag * 10 + 10);
            const remaining = slice.filter((w) => !passed.has(w.id));
            drillQueue = Store.shuffle(remaining.length ? remaining : slice);
            mode = 'drill';
            draw();
          });
        }
      } else {
        const cur = drillQueue[0];
        drillLocked = false;
        Audio.speak(cur.w);

        stageEl.querySelector('#d-back').addEventListener('click', () => {
          mode = 'study';
          draw();
        });
        stageEl.querySelector('#d-speak').addEventListener('click', () => Audio.speak(cur.w));

        function answer(chosenId, btnEl) {
          if (drillLocked) return;
          drillLocked = true;
          const ok = chosenId === cur.id;
          stageEl.querySelectorAll('.drill-opt').forEach((b) => {
            b.disabled = true;
            if (Number(b.dataset.oid) === cur.id) b.classList.add('ok');
          });
          if (Store.state.listenOnly) {
            const dw = stageEl.querySelector('#d-word');
            if (dw) dw.textContent = cur.w;
          }
          const fb = stageEl.querySelector('#d-fb');
          if (ok) {
            Audio.magLoad();
            Store.markPassedInBatch(cur.id, gateMode);
            drillQueue.shift();
            hooks.syncTopbar();
            fb.innerHTML = `<div class="drill-fb ok">
              <div><strong>✓ CẠCH! ĐÃ NẠP VIÊN ĐẠN: ${esc(cur.w)} = ${esc(cur.m)}</strong>
              <div style="font-size:0.78rem;margin-top:2px;">${fmtEx(cur.e)}</div></div>
              <button type="button" class="k-btn green sm" id="d-next">Tiếp →</button>
            </div>`;
            fb.querySelector('#d-next').addEventListener('click', () => draw());
            drillTimer = setTimeout(() => draw(), 820);
          } else {
            Audio.wrong();
            if (btnEl) btnEl.classList.add('bad');
            drillQueue.push(drillQueue.shift());
            fb.innerHTML = `<div class="drill-fb bad">
              <div><strong>✕ HỤT! ${esc(cur.w)} = ${esc(cur.m)} (sẽ hỏi lại cuối băng)</strong>
              <div style="font-size:0.78rem;margin-top:2px;">${fmtEx(cur.e)}</div></div>
              <button type="button" class="k-btn cyan sm" id="d-next">Học tiếp →</button>
            </div>`;
            fb.querySelector('#d-next').addEventListener('click', () => draw());
          }
        }

        stageEl.querySelectorAll('.drill-opt').forEach((b) => {
          b.addEventListener('click', () => answer(Number(b.dataset.oid), b));
        });

        keyHandler = (e) => {
          if (e.target && ['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
          if (e.code === 'Space') {
            e.preventDefault();
            Audio.speak(cur.w);
          } else if (!drillLocked && /^[1-4]$/.test(e.key)) {
            const b = stageEl.querySelector(`.drill-opt[data-idx="${Number(e.key) - 1}"]`);
            if (b) b.click();
          } else if (drillLocked && e.key === 'Enter') {
            const nb = stageEl.querySelector('#d-next');
            if (nb) nb.click();
          }
        };
        window.addEventListener('keydown', keyHandler);
      }
    }

    draw();
    return detachKeys;
  }

  /* ==================== 100-GUN ARMORY & 20-WORD UNLOCK CHALLENGE MODAL ==================== */
  function openArmoryModal(modalEl, opts = {}) {
    if (!modalEl || !W) return () => {};
    let view = opts.startUnlock && Store.state.gunUnlockTargetId ? 'unlock' : 'browse'; // 'browse' | 'unlock' | 'unlocked_done'
    let unlockedGunId = '';
    let filterCat = 'all';
    let filterStatus = 'all'; // 'all' | 'unlocked' | 'locked'
    let searchText = '';
    let unlockMag = 0; // 0 (0..9) | 1 (10..19)
    let unlockMode = 'study'; // 'study' | 'drill'
    let unlockQueue = [];
    let unlockLocked = false;
    let unlockTimer = null;
    let keyHandler = null;
    let statusMsg = '';

    function cleanup() {
      if (keyHandler) { window.removeEventListener('keydown', keyHandler); keyHandler = null; }
      if (unlockTimer) { clearTimeout(unlockTimer); unlockTimer = null; }
    }

    function close() {
      cleanup();
      modalEl.classList.add('hidden');
      if (opts.onChange) opts.onChange();
    }

    function pickUnlockMag() {
      const words = Store.getGunUnlockWords();
      const passed = new Set(Store.state.gunUnlockPassed);
      for (let m = 0; m < 2; m++) {
        const sl = words.slice(m * 10, m * 10 + 10);
        if (sl.some((w) => !passed.has(w.id))) return m;
      }
      return 0;
    }

    function render() {
      cleanup();
      const gateMode = Store.state.gateMode === '100' ? '100' : '30';
      const loadoutIds = Store.getLoadoutIds(gateMode);
      const loadout = Store.getLoadoutWeapons(gateMode);
      const unlockedCnt = Store.state.unlockedGunIds.length;

      let bodyHtml = '';

      if (view === 'unlocked_done' && unlockedGunId) {
        const g = W.byId(unlockedGunId);
        const rm = W.RARITY_META[g.rarity] || W.RARITY_META.common;
        const canAdd = loadoutIds.length < 3;
        bodyHtml = `
          <div class="armory-celebrate">
            <div class="ac-badge">🎉 MỞ KHÓA THÀNH CÔNG · +100 KR!</div>
            <div class="ac-svg" style="color:${rm.color}">${weaponSvg(g)}</div>
            <h2>${esc(g.name)}</h2>
            <p style="color:${rm.color};font-weight:800;">${rm.label} · ${String(g.cat).toUpperCase()} · ${g.desc}</p>
            <div class="ac-actions">
              ${
                canAdd
                  ? `<button type="button" class="k-btn green" id="ac-equip-new">+ Trang bị ngay vào Slot ${loadoutIds.length + 1}</button>`
                  : `<span style="font-size:0.8rem;color:#CBD5E1;width:100%;">Đang mang đủ 3 súng — chọn ô muốn thay thế:</span>
                     ${loadout.map((eq, idx) => `<button type="button" class="k-btn yellow sm" data-rep-slot="${idx}">⇄ Thay Slot ${idx + 1} (${esc(eq.name)})</button>`).join('')}`
              }
              <button type="button" class="k-btn sm cyan" id="ac-back-browse">← Về Kho 100 Súng</button>
            </div>
          </div>
        `;
      } else if (view === 'unlock' && Store.state.gunUnlockTargetId) {
        const g = W.byId(Store.state.gunUnlockTargetId);
        const rm = W.RARITY_META[g.rarity] || W.RARITY_META.common;
        const words = Store.getGunUnlockWords();
        const passed = new Set(Store.state.gunUnlockPassed);
        const pCnt = passed.size;
        const bullets = words.map((w, i) => `<div class="bullet-cell ${passed.has(w.id) ? 'loaded' : ''} ${Math.floor(i / 10) === unlockMag ? 'cur-mag' : ''}"></div>`).join('');

        let inner = '';
        if (unlockMode === 'study') {
          const slice = words.slice(unlockMag * 10, unlockMag * 10 + 10);
          const allDone = slice.every((w) => passed.has(w.id));
          inner = `
            <div class="mag-tabs">
              ${[0, 1].map((m) => {
                const sl = words.slice(m * 10, m * 10 + 10);
                const dn = sl.filter((w) => passed.has(w.id)).length;
                return `<button type="button" class="mag-tab ${unlockMag === m ? 'active' : ''} ${dn === 10 ? 'done' : ''}" data-umag="${m}">
                  <span>BĂNG ${m + 1} (Từ ${m * 10 + 1}–${m * 10 + 10})</span><span>${dn}/10</span>
                </button>`;
              }).join('')}
            </div>
            <div class="study-grid">
              ${slice.map((w) => `<button type="button" class="study-card ${passed.has(w.id) ? 'passed' : ''}" data-usay="${esc(w.w)}">
                <div class="sc-top"><span class="sc-w">${esc(w.w)}</span><span style="display:inline-flex;align-items:center;gap:4px;">${lvBadge(w.lv)}<span>${passed.has(w.id) ? '✓' : '🔊'}</span></span></div>
                <div class="sc-m">${esc(w.m)}</div>
                <div class="sc-e">${fmtEx(w.e)}</div>
              </button>`).join('')}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
              <button type="button" class="k-btn sm" id="u-back-browse">← Về Kho Súng (tự lưu ${pCnt}/20)</button>
              <button type="button" class="k-btn yellow" id="u-start-drill">${allDone ? `↻ Ôn lại Băng ${unlockMag + 1}` : `⚡ KIỂM TRA MỞ KHÓA BĂNG ${unlockMag + 1} (10 TỪ) →`}</button>
            </div>
          `;
        } else {
          const cur = unlockQueue[0];
          if (!cur) {
            unlockMode = 'study';
            unlockMag = pickUnlockMag();
            render();
            return;
          }
          const optsList = Store.shuffle([cur, ...Store.pickDistractors(cur, 3)]);
          inner = `
            <div class="drill-box">
              <div class="drill-head">
                <button type="button" class="k-btn sm" id="ud-back">← Xem thẻ Băng ${unlockMag + 1}</button>
                <strong style="color:#38BDF8;font-size:0.84rem;">🔓 MỞ ${esc(g.name)} · BĂNG ${unlockMag + 1}/2 · CÒN ${unlockQueue.length} TỪ</strong>
                <button type="button" class="k-btn sm" id="ud-speak">🔊 Nghe (Space)</button>
              </div>
              <div class="drill-word">${esc(cur.w)} ${lvBadge(cur.lv)}</div>
              <div class="drill-opts">
                ${optsList.map((o, i) => `<button type="button" class="drill-opt" data-idx="${i}" data-oid="${o.id}"><span class="dk">${i + 1}</span>${esc(o.m)}</button>`).join('')}
              </div>
              <div id="ud-fb" style="width:100%;max-width:680px;"></div>
            </div>
          `;
        }

        bodyHtml = `
          <div class="unlock-target-bar" style="border-color:${rm.color}">
            <div class="ut-svg" style="color:${rm.color}">${weaponSvg(g)}</div>
            <div class="ut-info">
              <strong>🔓 THỬ THÁCH 20 TỪ MỞ KHÓA: ${esc(g.name)}</strong>
              <small>${rm.label} · ${esc(g.desc)}</small>
            </div>
            <div class="ut-prog">${pCnt} / 20</div>
          </div>
          <div class="bullets-30 bullets-20">${bullets}</div>
          ${inner}
        `;
      } else {
        // Browse 100 guns
        const catTabs = `<button type="button" class="cat-chip ${filterCat === 'all' ? 'active' : ''}" data-cat="all">Tất cả (${W.LIST.length})</button>` +
          W.CATEGORIES.map((c) => {
            const cnt = W.getByCat(c.id).length;
            return `<button type="button" class="cat-chip ${filterCat === c.id ? 'active' : ''}" data-cat="${c.id}">${c.icon} ${c.short} (${cnt})</button>`;
          }).join('');

        const q = searchText.trim().toLowerCase();
        const filtered = W.LIST.filter((g) => {
          if (filterCat !== 'all' && g.cat !== filterCat) return false;
          const isUnl = Store.isGunUnlocked(g.id);
          if (filterStatus === 'unlocked' && !isUnl) return false;
          if (filterStatus === 'locked' && isUnl) return false;
          if (q && g.name.toLowerCase().indexOf(q) < 0 && g.cat.indexOf(q) < 0 && g.desc.toLowerCase().indexOf(q) < 0) return false;
          return true;
        });

        const topSlots = [0, 1, 2].map((i) => {
          const eq = loadout[i];
          if (!eq) return `<div class="arm-slot empty"><span>Slot ${i + 1}: Trống</span></div>`;
          const rm = W.RARITY_META[eq.rarity] || W.RARITY_META.common;
          return `<div class="arm-slot" style="border-color:${rm.color}">
            <span class="as-key">${i + 1}</span>
            <span class="as-name">${esc(eq.name)}</span>
            ${loadout.length > 1 ? `<button type="button" class="as-rm" data-unequip="${esc(eq.id)}" title="Bỏ súng khỏi slot">✕</button>` : ''}
          </div>`;
        }).join('');

        const cardsHtml = filtered.map((g) => {
          const isUnl = Store.isGunUnlocked(g.id);
          const eqIdx = loadoutIds.indexOf(g.id);
          const rm = W.RARITY_META[g.rarity] || W.RARITY_META.common;
          const isTarget = Store.state.gunUnlockTargetId === g.id;
          const uProg = isTarget ? Store.state.gunUnlockPassed.length : 0;

          let actionHtml = '';
          if (!isUnl) {
            actionHtml = `<button type="button" class="k-btn sm ${isTarget ? 'cyan' : 'yellow'} gun-act" data-unlock="${esc(g.id)}">
              ${isTarget ? `⏳ Tiếp tục (${uProg}/20 từ)` : '🔒 Học 20 từ mở súng'}
            </button>`;
          } else if (eqIdx >= 0) {
            actionHtml = `<button type="button" class="k-btn sm green gun-act" data-toggle-eq="${esc(g.id)}" ${loadoutIds.length <= 1 ? 'disabled' : ''}>✓ Đang ở Slot #${eqIdx + 1}${loadoutIds.length > 1 ? ' (Bỏ)' : ''}</button>`;
          } else if (loadoutIds.length < 3) {
            actionHtml = `<button type="button" class="k-btn sm cyan gun-act" data-toggle-eq="${esc(g.id)}">+ Trang bị Slot ${loadoutIds.length + 1}</button>`;
          } else {
            actionHtml = `<div class="swap-slot-row">
              <span>Đổi ô:</span>
              <button type="button" class="sw-btn" data-rep-id="${esc(g.id)}" data-rep-idx="0">1</button>
              <button type="button" class="sw-btn" data-rep-id="${esc(g.id)}" data-rep-idx="1">2</button>
              <button type="button" class="sw-btn" data-rep-id="${esc(g.id)}" data-rep-idx="2">3</button>
            </div>`;
          }

          return `
            <article class="gun-card ${isUnl ? 'unlocked' : 'locked'} ${eqIdx >= 0 ? 'equipped' : ''} rar-${g.rarity}">
              <div class="gc-top">
                <span class="gc-rar" style="color:${rm.color};background:${rm.bg}">${rm.label}</span>
                <span class="gc-cat">${String(g.cat).toUpperCase()} #${g.idx}</span>
              </div>
              <div class="gc-svg" style="color:${isUnl ? rm.color : '#64748B'}">${weaponSvg(g)}</div>
              <div class="gc-name">${esc(g.name)}</div>
              <div class="gc-desc">${esc(g.desc)}</div>
              <div class="gc-stats">
                <div><span>DMG</span><i><b style="width:${statPct(g.dmg, 128)}%"></b></i><em>${g.dmg}</em></div>
                <div><span>RPM</span><i><b style="width:${statPct(1000 / g.fireMs, 21)}%"></b></i><em>${Math.round(60000 / g.fireMs)}</em></div>
                <div><span>ĐẠN</span><i><b style="width:${statPct(g.ammo, 150)}%"></b></i><em>${g.ammo}</em></div>
                <div><span>TỐC</span><i><b style="width:${statPct(g.speed, 16.5)}%"></b></i><em>${g.speed}</em></div>
              </div>
              ${actionHtml}
            </article>
          `;
        }).join('');

        bodyHtml = `
          <div class="arm-loadout-bar">
            <span class="alb-lbl">Trang bị ${gateMode === '100' ? 'Chế độ 100 từ' : 'Chế độ 30 từ'} (tối đa 3):</span>
            <div class="alb-slots">${topSlots}</div>
          </div>
          ${statusMsg ? `<div class="mp-status">${esc(statusMsg)}</div>` : ''}
          <div class="arm-filters">
            <input type="search" id="arm-search" class="k-input arm-search" placeholder="Tìm súng (VD: Railgun, Barrett, Vector, Gold, Minigun...)" value="${esc(searchText)}" />
            <select id="arm-status" class="k-select">
              <option value="all" ${filterStatus === 'all' ? 'selected' : ''}>Tất cả (${W.LIST.length})</option>
              <option value="unlocked" ${filterStatus === 'unlocked' ? 'selected' : ''}>Đã mở (${unlockedCnt})</option>
              <option value="locked" ${filterStatus === 'locked' ? 'selected' : ''}>Đang khóa (${W.LIST.length - unlockedCnt})</option>
            </select>
          </div>
          <div class="cat-chips">${catTabs}</div>
          <div class="armory-grid">${cardsHtml || '<div style="grid-column:1/-1;text-align:center;color:#94A3B8;padding:1.5rem;">Không tìm thấy khẩu súng nào khớp bộ lọc.</div>'}</div>
        `;
      }

      modalEl.innerHTML = `
        <div class="end-card armory-card">
          <div class="inv-modal-head">
            <div>
              <h2>🔫 KHO 100 KHẨU SÚNG · ĐÃ MỞ ${unlockedCnt} / ${W.LIST.length}</h2>
              <p style="font-size:0.78rem;color:#CBD5E1;">3 súng miễn phí khởi đầu (AK-47, P90, AWM) · Học 20 từ mới để mở vĩnh viễn bất kỳ khẩu nào khác!</p>
            </div>
            <button type="button" class="k-btn sm danger" id="btn-close-armory" aria-label="Đóng kho súng">✕</button>
          </div>
          ${bodyHtml}
        </div>
      `;
      modalEl.classList.remove('hidden');

      // Bindings
      modalEl.querySelector('#btn-close-armory').addEventListener('click', close);

      if (view === 'unlocked_done') {
        const eqNew = modalEl.querySelector('#ac-equip-new');
        if (eqNew) {
          eqNew.addEventListener('click', () => {
            Store.toggleEquipGun(unlockedGunId, gateMode);
            statusMsg = `✓ Đã lắp ${W.byId(unlockedGunId).name} vào chế độ ${gateMode} từ!`;
            view = 'browse';
            if (opts.syncTopbar) opts.syncTopbar();
            render();
          });
        }
        modalEl.querySelectorAll('[data-rep-slot]').forEach((b) => {
          b.addEventListener('click', () => {
            const idx = Number(b.dataset.repSlot);
            Store.toggleEquipGun(unlockedGunId, gateMode, idx);
            statusMsg = `✓ Đã lắp ${W.byId(unlockedGunId).name} vào Slot ${idx + 1}!`;
            view = 'browse';
            if (opts.syncTopbar) opts.syncTopbar();
            render();
          });
        });
        modalEl.querySelector('#ac-back-browse').addEventListener('click', () => { view = 'browse'; render(); });
      } else if (view === 'unlock') {
        if (unlockMode === 'study') {
          modalEl.querySelectorAll('[data-umag]').forEach((b) => {
            b.addEventListener('click', () => { Audio.click(); unlockMag = Number(b.dataset.umag); render(); });
          });
          modalEl.querySelectorAll('[data-usay]').forEach((b) => {
            b.addEventListener('click', () => Audio.speak(b.dataset.usay));
          });
          modalEl.querySelector('#u-back-browse').addEventListener('click', () => { view = 'browse'; render(); });
          modalEl.querySelector('#u-start-drill').addEventListener('click', () => {
            Audio.click();
            const words = Store.getGunUnlockWords();
            const passed = new Set(Store.state.gunUnlockPassed);
            const slice = words.slice(unlockMag * 10, unlockMag * 10 + 10);
            const rem = slice.filter((w) => !passed.has(w.id));
            unlockQueue = Store.shuffle(rem.length ? rem : slice);
            unlockMode = 'drill';
            render();
          });
        } else {
          const cur = unlockQueue[0];
          unlockLocked = false;
          Audio.speak(cur.w);
          modalEl.querySelector('#ud-back').addEventListener('click', () => { unlockMode = 'study'; render(); });
          modalEl.querySelector('#ud-speak').addEventListener('click', () => Audio.speak(cur.w));

          function answerUnlock(chosenId, btnEl) {
            if (unlockLocked) return;
            unlockLocked = true;
            const ok = chosenId === cur.id;
            modalEl.querySelectorAll('.drill-opt').forEach((b) => {
              b.disabled = true;
              if (Number(b.dataset.oid) === cur.id) b.classList.add('ok');
            });
            const fb = modalEl.querySelector('#ud-fb');
            if (ok) {
              Audio.magLoad();
              const res = Store.markGunUnlockWord(cur.id);
              unlockQueue.shift();
              if (opts.syncTopbar) opts.syncTopbar();
              if (res.completed) {
                Audio.unlock();
                unlockedGunId = res.gunId;
                view = 'unlocked_done';
                render();
                return;
              }
              fb.innerHTML = `<div class="drill-fb ok"><div><strong>✓ Đã nạp ${Store.state.gunUnlockPassed.length}/20 từ: ${esc(cur.w)} = ${esc(cur.m)}</strong></div><button type="button" class="k-btn green sm" id="ud-next">Tiếp →</button></div>`;
              fb.querySelector('#ud-next').addEventListener('click', () => render());
              unlockTimer = setTimeout(() => render(), 680);
            } else {
              Audio.wrong();
              if (btnEl) btnEl.classList.add('bad');
              unlockQueue.push(unlockQueue.shift());
              fb.innerHTML = `<div class="drill-fb bad"><div><strong>✕ Sai: ${esc(cur.w)} = ${esc(cur.m)} (sẽ hỏi lại)</strong></div><button type="button" class="k-btn cyan sm" id="ud-next">Học tiếp →</button></div>`;
              fb.querySelector('#ud-next').addEventListener('click', () => render());
            }
          }

          modalEl.querySelectorAll('.drill-opt').forEach((b) => {
            b.addEventListener('click', () => answerUnlock(Number(b.dataset.oid), b));
          });
          keyHandler = (e) => {
            if (e.target && ['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
            if (e.code === 'Space') { e.preventDefault(); Audio.speak(cur.w); }
            else if (!unlockLocked && /^[1-4]$/.test(e.key)) {
              const b = modalEl.querySelector(`.drill-opt[data-idx="${Number(e.key) - 1}"]`);
              if (b) b.click();
            } else if (unlockLocked && e.key === 'Enter') {
              const nb = modalEl.querySelector('#ud-next');
              if (nb) nb.click();
            }
          };
          window.addEventListener('keydown', keyHandler);
        }
      } else {
        const sIn = modalEl.querySelector('#arm-search');
        if (sIn) {
          sIn.addEventListener('input', () => {
            searchText = sIn.value;
            const pos = sIn.selectionStart;
            render();
            const nIn = modalEl.querySelector('#arm-search');
            if (nIn) { nIn.focus(); nIn.setSelectionRange(pos, pos); }
          });
        }
        modalEl.querySelector('#arm-status').addEventListener('change', (e) => {
          filterStatus = e.target.value;
          render();
        });
        modalEl.querySelectorAll('[data-cat]').forEach((b) => {
          b.addEventListener('click', () => { Audio.click(); filterCat = b.dataset.cat; render(); });
        });
        modalEl.querySelectorAll('[data-unequip]').forEach((b) => {
          b.addEventListener('click', () => {
            Audio.click();
            Store.toggleEquipGun(b.dataset.unequip, gateMode);
            statusMsg = '';
            render();
          });
        });
        modalEl.querySelectorAll('[data-toggle-eq]').forEach((b) => {
          b.addEventListener('click', () => {
            Audio.click();
            const res = Store.toggleEquipGun(b.dataset.toggleEq, gateMode);
            statusMsg = res.ok ? `✓ Đã cập nhật súng cho Chế độ ${gateMode} từ!` : (res.reason === 'full' ? '⚠ Đã đủ tối đa 3 súng! Hãy bấm số 1 / 2 / 3 để thay.' : '');
            render();
          });
        });
        modalEl.querySelectorAll('[data-rep-id]').forEach((b) => {
          b.addEventListener('click', () => {
            Audio.click();
            const gid = b.dataset.repId;
            const idx = Number(b.dataset.repIdx);
            Store.toggleEquipGun(gid, gateMode, idx);
            statusMsg = `✓ Đã thay Slot ${idx + 1} bằng ${W.byId(gid).name}!`;
            render();
          });
        });
        modalEl.querySelectorAll('[data-unlock]').forEach((b) => {
          b.addEventListener('click', () => {
            Audio.click();
            Store.startGunUnlock(b.dataset.unlock);
            unlockMag = pickUnlockMag();
            unlockMode = 'study';
            view = 'unlock';
            render();
          });
        });
      }
    }

    modalEl.onclick = (e) => { if (e.target === modalEl) close(); };
    if (view === 'unlock') unlockMag = pickUnlockMag();
    render();
    return close;
  }

  window.KGate = { renderGate, openArmoryModal };
})();
