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

      if (unlocked) {
        const clsCards = Store.CLASSES.map(
          (c) => `<button type="button" class="class-card ${Store.state.classId === c.id ? 'active' : ''}" data-cls="${c.id}">
            <div class="cc-name">${esc(c.name)}</div>
            <div class="cc-gun">${esc(c.gun)} · ${c.ammo} viên · ${c.hp} HP</div>
            <div class="cc-desc">${esc(c.desc)}</div>
          </button>`
        ).join('');

        innerHtml = `
          <div style="background:rgba(22,163,74,0.18);border:1.5px solid #22C55E;border-radius:8px;padding:0.7rem 0.95rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
            <div>
              <strong style="color:#86EFAC;font-size:0.95rem;">🔓 ĐÃ NẠP ĐỦ 30/30 TỪ MỚI — KHÓA SÚNG ĐÃ MỞ!</strong>
              <div style="font-size:0.78rem;color:#CBD5E1;">Trong trận 3D, mỗi kẻ địch mang 1 trong 30 từ bạn vừa học trên đầu — bắn hạ để ghi nhớ vĩnh viễn!</div>
            </div>
            <button type="button" class="k-btn sm" id="g-review30">👀 Xem lại 30 từ</button>
          </div>

          <div>
            <div style="font-size:0.74rem;font-weight:800;color:#94A3B8;margin-bottom:0.45rem;letter-spacing:0.6px;">CHỌN LỚP NHÂN VẬT (KRUNKER CLASS)</div>
            <div class="class-grid">${clsCards}</div>
          </div>

          <button type="button" class="play-mega-btn" id="btn-launch-fps">
            🔫 CLICK TO PLAY · VÀO TRẬN KRUNKER 3D (02:00)!
          </button>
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
              <h1>${unlocked ? '🔓 SẴN SÀNG NHẢY VÀO ĐẤU TRƯỜNG 3D!' : '🔐 CỔNG NẠP ĐẠN: THUỘC 30 TỪ MỚI ĐỂ MỞ TRẬN'}</h1>
              <p>${unlocked ? 'Chọn Class Krunker bên dưới rồi bấm PLAY — bắn 2 phút thả ga bằng chính 30 từ bạn vừa chinh phục!' : 'Hoàn thành 3 băng đạn (3 × 10 từ) để mở khóa trận đấu Krunker 3D 60fps. Bắn xong mỗi trận sẽ mở bộ 30 từ mới tiếp theo!'}</p>
            </div>
            ${!unlocked ? filterHtml : ''}
          </div>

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
        stageEl.querySelector('#btn-launch-fps').addEventListener('click', () => {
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
