(function () {
  const Store = window.KStore;
  const Audio = window.KAudio;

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

  function renderGate(stageEl, hooks) {
    let activeMag = 0; // 0 (words 0..9), 1 (10..19), 2 (20..29)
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

    function pickInitialMag() {
      const words = Store.getBatchWords();
      const passed = new Set(Store.state.passedInBatch);
      for (let m = 0; m < 3; m++) {
        const slice = words.slice(m * 10, m * 10 + 10);
        if (slice.some((w) => !passed.has(w.id))) return m;
      }
      return 0;
    }
    activeMag = pickInitialMag();

    function draw() {
      detachKeys();
      const words = Store.getBatchWords();
      const passed = new Set(Store.state.passedInBatch);
      const passedCount = passed.size;
      const unlocked = Store.state.matchUnlocked && passedCount >= 30 && !reviewingUnlocked;

      // Bullet bar (30 rounds)
      const bulletsHtml = words
        .map((w, i) => {
          const isCur = Math.floor(i / 10) === activeMag && !unlocked;
          return `<div class="bullet-cell ${passed.has(w.id) ? 'loaded' : ''} ${isCur ? 'cur-mag' : ''}" title="${esc(w.w)} — ${esc(w.m)}"></div>`;
        })
        .join('');

      const topicOpts =
        `<option value="0">Tất cả 18 chủ đề</option>` +
        Store.DATA.topics.map((t) => `<option value="${t.id}" ${Store.state.topicId === t.id ? 'selected' : ''}>${t.icon} ${t.id}. ${esc(t.vi)}</option>`).join('');

      const filterHtml = `
        <div class="filter-row">
          <select id="g-tier" class="k-select" aria-label="Chọn bảng tần suất">
            <option value="h" ${Store.state.tier === 'h' ? 'selected' : ''}>★ Lặp nhiều ≥10 (871)</option>
            <option value="l" ${Store.state.tier === 'l' ? 'selected' : ''}>○ Lặp ít 1–9 (1.070)</option>
            <option value="all" ${Store.state.tier === 'all' ? 'selected' : ''}>⚡ Toàn bộ (1.941)</option>
          </select>
          <select id="g-topic" class="k-select" aria-label="Chọn chủ đề">${topicOpts}</select>
          <button type="button" class="k-btn sm" id="g-redraw" title="Rút bộ 30 từ mới khác">🎲 Đổi 30 từ</button>
        </div>
      `;

      let innerHtml = '';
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
            <span>🌐 Muốn bắn cùng bạn bè? Tạo phòng &amp; gửi link để 2 người học 30 từ song song!</span>
          </div>
          <div class="pvp-inv-actions">
            <button type="button" class="k-btn sm green" id="g-quick-create-invite">📋 Tạo phòng &amp; Copy Link Mời Bạn</button>
            <button type="button" class="k-btn sm cyan" id="g-open-invite">🔗 Nhập mã bạn</button>
            <span id="g-inv-toast" class="inv-toast hidden"></span>
          </div>
        `;
      }

      if (unlocked) {
        const clsCards = Store.CLASSES.map(
          (c) => `<button type="button" class="class-card ${Store.state.classId === c.id ? 'active' : ''}" data-cls="${c.id}">
            <div class="cc-name">${esc(c.name)}</div>
            <div class="cc-gun">${esc(c.gun)} · ${c.ammo} viên · ${c.hp} HP</div>
            <div class="cc-desc">${esc(c.desc)}</div>
          </button>`
        ).join('');

        innerHtml = `
          <div style="background:rgba(22,163,74,0.18);border:1.5px solid #22C55E;border-radius:8px;padding:0.65rem 0.95rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
            <div>
              <strong style="color:#86EFAC;font-size:0.92rem;">🔓 ĐÃ NẠP ĐỦ 30/30 TỪ MỚI — MỞ KHÓA ĐẤU TRƯỜNG PVP ONLINE!</strong>
              <div style="font-size:0.76rem;color:#CBD5E1;">Mỗi người chơi thật mang 1 trong 30 từ mới trên đầu — hạ đối thủ thật để ghi điểm &amp; nghe phát âm!</div>
            </div>
            <button type="button" class="k-btn sm" id="g-review30">👀 Xem lại 30 từ</button>
          </div>

          <div>
            <div style="font-size:0.72rem;font-weight:800;color:#94A3B8;margin-bottom:0.4rem;letter-spacing:0.6px;">1. CHỌN LỚP NHÂN VẬT (KRUNKER CLASS)</div>
            <div class="class-grid">${clsCards}</div>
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
              <h3>🌐 2. BẮN PVP ONLINE (NGƯỜI VS NGƯỜI · TỐI ĐA 8 NGƯỜI/PHÒNG)</h3>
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
                <span>Sandstorm PvP · 03:00</span>
              </button>
              <button type="button" class="mp-room-btn" data-pub="PUB3">
                <strong>🌐 PHÒNG CÔNG KHAI #3</strong>
                <span>Sandstorm PvP · 03:00</span>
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
        const magTabs = [0, 1, 2]
          .map((m) => {
            const sl = words.slice(m * 10, m * 10 + 10);
            const done = sl.filter((w) => passed.has(w.id)).length;
            return `<button type="button" class="mag-tab ${activeMag === m ? 'active' : ''} ${done === 10 ? 'done' : ''}" data-mag="${m}">
              <span>BĂNG ${m + 1} (Từ ${m * 10 + 1}–${m * 10 + 10})</span>
              <span>${done === 10 ? '✓ 10/10' : `${done}/10`}</span>
            </button>`;
          })
          .join('');

        const slice = words.slice(activeMag * 10, activeMag * 10 + 10);
        const allMagDone = slice.every((w) => passed.has(w.id));
        const cardsHtml = slice
          .map(
            (w) => `<button type="button" class="study-card ${passed.has(w.id) ? 'passed' : ''}" data-say="${esc(w.w)}">
              <div class="sc-top">
                <span class="sc-w">${esc(w.w)}</span>
                <span style="font-size:0.85rem;">${passed.has(w.id) ? '✓' : '🔊'}</span>
              </div>
              ${w.g ? `<span class="sc-g">≈ ${esc(w.g)}</span>` : ''}
              <div class="sc-m">${esc(w.m)}</div>
              <div class="sc-e">${fmtEx(w.e)}</div>
            </button>`
          )
          .join('');

        innerHtml = `
          <div class="mag-tabs">${magTabs}</div>
          <div class="study-grid">${cardsHtml}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.6rem;">
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <button type="button" class="k-btn sm" id="g-hear10">🔊 Đọc lần lượt 10 từ này</button>
              <button type="button" class="k-btn sm ${Store.state.listenOnly ? 'cyan' : ''}" id="g-listen-toggle">
                🎧 Kiểm tra nghe thuần: ${Store.state.listenOnly ? 'BẬT' : 'TẮT'}
              </button>
            </div>
            <button type="button" class="k-btn yellow" id="g-start-drill">
              ${allMagDone ? `↻ Ôn lại Băng ${activeMag + 1}` : `⚡ KIỂM TRA NẠP BĂNG ${activeMag + 1} (10 TỪ) →`}
            </button>
          </div>
        `;
      } else {
        // DRILL MODE (Active Recall for current 10-word magazine)
        const cur = drillQueue[0];
        if (!cur) {
          mode = 'study';
          activeMag = pickInitialMag();
          if (Store.state.matchUnlocked) Audio.unlock();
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
              <strong style="color:#38BDF8;font-size:0.86rem;">⚡ NẠP ĐẠN BĂNG ${activeMag + 1} · CÒN ${drillQueue.length} TỪ</strong>
              <button type="button" class="k-btn sm" id="d-speak">🔊 Nghe lại (Space)</button>
            </div>

            <div class="drill-word" id="d-word">${lo ? '🎧 NGHE PHÁT ÂM...' : esc(cur.w)}</div>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;justify-content:center;">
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
            <div style="font-size:0.73rem;color:#94A3B8;">Bấm phím <kbd>1</kbd>–<kbd>4</kbd> chọn nhanh · Trả lời sai từ sẽ quay lại cuối băng đến khi thuộc 100%!</div>
          </div>
        `;
      }

      stageEl.innerHTML = `
        <section class="gate-panel">
          <div class="gate-top">
            <div>
              <h1>${unlocked ? '🔓 SẴN SÀNG BẮN PVP ONLINE (NGƯỜI VS NGƯỜI)!' : '🔐 CỔNG NẠP ĐẠN: THUỘC 30 TỪ MỚI ĐỂ MỞ TRẬN'}</h1>
              <p>${unlocked ? 'Vào Phòng Công Khai hoặc Tạo Phòng Riêng gửi link mời bạn bè bắn súng 3D thời gian thực!' : 'Hoàn thành 3 băng đạn (3 × 10 từ) để mở khóa trận đấu PvP Krunker 3D với người thật. Hết mỗi trận sẽ mở bộ 30 từ mới!'}</p>
            </div>
            ${!unlocked ? filterHtml : ''}
          </div>
          ${
            !unlocked
              ? `<div class="pvp-invite-strip" id="g-invite-strip">${buildInviteStripHtml(activeRoom, Boolean(urlRoom))}</div>`
              : ''
          }

          <div class="mag-bar-wrap">
            <div class="mag-head">
              <span>TIẾN ĐỘ NẠP ĐẠN TRẬN NÀY (30 TỪ MỚI)</span>
              <strong>${passedCount} / 30 VIÊN</strong>
            </div>
            <div class="bullets-30">${bulletsHtml}</div>
          </div>

          ${innerHtml}
        </section>
      `;

      hooks.syncTopbar();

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
        if (urlIn) {
          urlIn.addEventListener('click', () => { urlIn.focus(); urlIn.select(); });
        }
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

      // Bindings
      const tierSel = stageEl.querySelector('#g-tier');
      const topicSel = stageEl.querySelector('#g-topic');
      const redrawBtn = stageEl.querySelector('#g-redraw');
      if (tierSel) {
        tierSel.addEventListener('change', () => {
          Store.state.tier = tierSel.value;
          Store.drawNewBatch30();
          mode = 'study';
          activeMag = 0;
          draw();
        });
      }
      if (topicSel) {
        topicSel.addEventListener('change', () => {
          Store.state.topicId = Number(topicSel.value);
          Store.drawNewBatch30();
          mode = 'study';
          activeMag = 0;
          draw();
        });
      }
      if (redrawBtn) {
        redrawBtn.addEventListener('click', () => {
          Audio.click();
          reviewingUnlocked = false;
          Store.drawNewBatch30(true);
          mode = 'study';
          activeMag = 0;
          draw();
        });
      }

      if (unlocked) {
        stageEl.querySelectorAll('.class-card').forEach((b) => {
          b.addEventListener('click', () => {
            Audio.click();
            Store.state.classId = b.dataset.cls;
            Store.save();
            draw();
          });
        });
        stageEl.querySelector('#g-review30').addEventListener('click', () => {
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
            words30: Store.getBatchWords(),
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
          hooks.startFpsMatch(Store.getBatchWords());
        });
      } else if (mode === 'study') {
        // If all 30 passed (user clicked review30), show quick button back to Play
        if (passedCount >= 30) {
          const btnWrap = stageEl.querySelector('#g-start-drill');
          if (btnWrap) {
            btnWrap.textContent = '🔓 QUAY LẠI CHỌN SÚNG & VÀO TRẬN →';
            btnWrap.onclick = () => { reviewingUnlocked = false; Store.state.matchUnlocked = true; Store.save(); draw(); };
          }
        }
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
        if (startDrillBtn && passedCount < 30) {
          startDrillBtn.addEventListener('click', () => {
            Audio.click();
            const slice = words.slice(activeMag * 10, activeMag * 10 + 10);
            const remaining = slice.filter((w) => !passed.has(w.id));
            drillQueue = Store.shuffle(remaining.length ? remaining : slice);
            mode = 'drill';
            draw();
          });
        }
      } else {
        // DRILL MODE bindings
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
            Store.markPassedInBatch(cur.id);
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
            // Push missed word to back of magazine queue!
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

  window.KGate = { renderGate };
})();
