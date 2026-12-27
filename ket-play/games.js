(function () {
  const Store = window.KETStore;
  const Audio = window.KETAudio;

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatExample(ex) {
    return esc(ex).replace(/\*\*(.+?)\*\*/g, '<strong class="kw">$1</strong>');
  }

  function extractTargetToken(wordObj) {
    const m = String(wordObj.e || '').match(/\*\*(.+?)\*\*/);
    return m ? m[1] : wordObj.w;
  }

  function blankExample(ex) {
    return esc(ex).replace(/\*\*(.+?)\*\*/g, '<strong class="kw">________</strong>');
  }

  function levelBadgeHtml(lv) {
    const code = String(lv || 'A2').toUpperCase();
    return `<span class="cefr-badge lv-${esc(code)}">${esc(code)}</span>`;
  }

  function freqBadgeHtml(f) {
    if (f >= 30) return `<span class="freq-pill hi">★ Siêu cốt lõi · ${f} lần</span>`;
    if (f >= 10) return `<span class="freq-pill mid">● Trọng tâm · ${f} lần</span>`;
    return `<span class="freq-pill lo">○ Lặp ít · ${f} lần</span>`;
  }

  function monsterSvg(mood = 'happy') {
    const eyes =
      mood === 'dizzy'
        ? `<path d="M24 30 L32 38 M32 30 L24 38 M44 30 L52 38 M52 30 L44 38" stroke="#0F172A" stroke-width="3" stroke-linecap="round"/>`
        : `<circle cx="28" cy="34" r="6" fill="#fff"/><circle cx="29" cy="34" r="3" fill="#0F172A"/><circle cx="48" cy="34" r="6" fill="#fff"/><circle cx="49" cy="34" r="3" fill="#0F172A"/>`;
    const mouth =
      mood === 'dizzy'
        ? `<path d="M30 50 Q38 44 46 50" stroke="#0F172A" stroke-width="3" fill="none" stroke-linecap="round"/>`
        : mood === 'win'
          ? `<path d="M26 45 Q38 58 50 45 Z" fill="#0F172A"/><path d="M32 51 Q38 55 44 51" stroke="#FB7185" stroke-width="3" fill="none" stroke-linecap="round"/>`
          : `<path d="M28 46 Q38 54 48 46" stroke="#0F172A" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    const crown =
      mood === 'win'
        ? `<path d="M24 14 L29 4 L38 11 L47 4 L52 14 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="2"/>`
        : `<circle cx="24" cy="14" r="4" fill="#FDE047"/><line x1="24" y1="18" x2="29" y2="23" stroke="#059669" stroke-width="3"/><circle cx="52" cy="14" r="4" fill="#FDE047"/><line x1="52" y1="18" x2="47" y2="23" stroke="#059669" stroke-width="3"/>`;
    return `<svg viewBox="0 0 76 76" width="66" height="66" aria-hidden="true">
      ${crown}
      <rect x="14" y="18" width="48" height="46" rx="20" fill="#10B981" stroke="#059669" stroke-width="3"/>
      <ellipse cx="38" cy="54" rx="14" ry="7" fill="#6EE7B7" opacity="0.65"/>
      ${eyes}
      ${mouth}
    </svg>`;
  }

  function renderSummary(root, opts) {
    const { title, total, correct, pts, results, onReplay, onHome, extraNote } = opts;
    const acc = total > 0 ? Math.round((correct * 100) / total) : 100;
    const stars = acc >= 90 ? '⭐⭐⭐' : acc >= 65 ? '⭐⭐☆' : '⭐☆☆';
    Audio.playWin();
    if (acc >= 70 && window.KETConfetti) window.KETConfetti();

    const rowsHtml = (results || [])
      .map(
        (r) => `
      <div class="sw-row ${r.ok ? 'passed' : 'missed'}">
        <div>
          ${levelBadgeHtml(r.word.lv)}
          <strong>${esc(r.word.w)}</strong>
          <span style="color:#64748B;">— ${esc(r.word.m)}</span>
        </div>
        <button type="button" class="exp-spk" data-say="${esc(r.word.w)}" aria-label="Nghe ${esc(r.word.w)}">🔊</button>
      </div>`
      )
      .join('');

    root.innerHTML = `
      <div class="stage-card">
        <div class="stage-body">
          <div class="summary-box">
            <div class="summary-stars">${stars}</div>
            <h2>${esc(title)}</h2>
            ${extraNote ? `<p style="color:#475569;font-size:0.9rem;">${esc(extraNote)}</p>` : ''}
            <div class="summary-metrics">
              <div class="sm-card"><strong>${acc}%</strong><span>Độ chính xác</span></div>
              <div class="sm-card"><strong style="color:#059669;">${correct}/${total}</strong><span>Từ vượt qua</span></div>
              <div class="sm-card"><strong style="color:#D97706;">+${pts}</strong><span>Điểm vòng này</span></div>
            </div>
            ${rowsHtml ? `<div class="summary-word-list">${rowsHtml}</div>` : ''}
            <div style="display:flex;gap:0.75rem;flex-wrap:wrap;justify-content:center;width:100%;">
              <button type="button" class="btn-3d green" id="sum-replay">▶ Chơi tiếp lượt mới</button>
              <button type="button" class="btn-3d neutral" id="sum-home">🏠 Chọn game khác</button>
            </div>
          </div>
        </div>
      </div>
    `;
    root.querySelectorAll('[data-say]').forEach((b) => {
      b.addEventListener('click', () => Audio.speak(b.dataset.say));
    });
    root.querySelector('#sum-replay').addEventListener('click', () => {
      Audio.playClick();
      onReplay();
    });
    root.querySelector('#sum-home').addEventListener('click', () => {
      Audio.playClick();
      onHome();
    });
  }

  /* =====================================================================
     GAME 1: FAST ENGLISH (Nghe Nhanh Bấm Đúng — gamestolearnenglish.com)
     ===================================================================== */
  function startFastEnglish(root, hooks) {
    const words = Store.pickRoundWords(12);
    let idx = 0;
    let hearts = 3;
    let roundPts = 0;
    let roundCorrect = 0;
    let locked = false;
    let timeMode = 'normal'; // 'off' | 'normal' (12s) | 'fast' (7s)
    let timerInt = null;
    let nextTo = null;
    const results = [];

    function clearTimers() {
      if (timerInt) { clearInterval(timerInt); timerInt = null; }
      if (nextTo) { clearTimeout(nextTo); nextTo = null; }
    }

    function renderQ() {
      clearTimers();
      if (idx >= words.length || hearts <= 0) {
        renderSummary(root, {
          title: hearts <= 0 ? 'Hết tim rồi — Chơi lại nhé!' : 'Xuất sắc! Xong vòng Fast English',
          total: results.length,
          correct: roundCorrect,
          pts: roundPts,
          results,
          onReplay: () => hooks.restart(),
          onHome: () => hooks.goHome()
        });
        return;
      }

      locked = false;
      const cur = words[idx];
      const distractors = Store.pickDistractors(cur, 5);
      const options = Store.shuffle([cur, ...distractors]);
      const listenOnly = Store.state.listenOnly;

      root.innerHTML = `
        <div class="stage-card">
          <div class="stage-hud">
            <div class="hud-left">
              <button type="button" class="btn-3d neutral sm" id="g-back">← Hub</button>
              <span class="hud-title">⚡ Fast English</span>
              <span class="hud-badge">${idx + 1} / ${words.length}</span>
            </div>
            <div class="hud-right">
              <button type="button" class="toggle-chip ${listenOnly ? 'on' : ''}" id="btn-listen-only">
                🎧 ${listenOnly ? 'Nghe thuần: BẬT' : 'Nghe thuần: TẮT'}
              </button>
              <button type="button" class="toggle-chip" id="btn-time-mode">
                ⏱ ${timeMode === 'fast' ? 'Nhanh 7s' : timeMode === 'normal' ? 'Vừa 12s' : 'Không giờ'}
              </button>
              <span class="hud-badge combo">🔥 x${Store.state.streak >= 10 ? 3 : Store.state.streak >= 5 ? 2 : 1}</span>
              <span class="hud-badge hearts">${'❤️'.repeat(hearts)}${'🤍'.repeat(3 - hearts)}</span>
            </div>
          </div>
          <div class="timer-strip"><div class="timer-fill" id="timer-fill"></div></div>
          <div class="stage-body">
            <div class="prompt-box">
              <button type="button" class="speak-big-btn" id="btn-speak-cur" aria-label="Nghe lại từ">🔊</button>
              <div class="prompt-word" id="prompt-word">${listenOnly ? '🎧 Nghe và chọn nghĩa...' : esc(cur.w)}</div>
              ${!listenOnly && cur.v ? `<div class="prompt-variants">Biến thể: ${esc(cur.v)}</div>` : ''}
              <div class="prompt-meta-row">
                ${levelBadgeHtml(cur.lv)}
                ${freqBadgeHtml(cur.f)}
                ${cur.g ? `<span class="syn-pill">≈ ${esc(cur.g)}</span>` : ''}
              </div>
            </div>
            <div class="options-grid" id="opt-grid">
              ${options
                .map(
                  (o, i) => `
                <button type="button" class="opt-tile" data-idx="${i}" data-wid="${o.id}">
                  <span class="opt-key">${i + 1}</span>
                  <span>${esc(o.m)}</span>
                </button>`
                )
                .join('')}
            </div>
            <div id="fb-slot" style="width:100%;max-width:720px;"></div>
            <div class="kbd-hint">Phím tắt: <kbd>1</kbd>–<kbd>6</kbd> chọn đáp án · <kbd>Space</kbd> nghe lại · <kbd>Enter</kbd> câu tiếp</div>
          </div>
        </div>
      `;

      const speakBtn = root.querySelector('#btn-speak-cur');
      const doSpeak = () => {
        speakBtn.classList.add('speaking');
        Audio.speak(cur.w, { onEnd: () => speakBtn.classList.remove('speaking') });
      };
      speakBtn.addEventListener('click', doSpeak);
      doSpeak();

      root.querySelector('#g-back').addEventListener('click', () => { clearTimers(); hooks.goHome(); });
      root.querySelector('#btn-listen-only').addEventListener('click', () => {
        Store.state.listenOnly = !Store.state.listenOnly;
        Store.save();
        renderQ();
      });
      root.querySelector('#btn-time-mode').addEventListener('click', () => {
        timeMode = timeMode === 'normal' ? 'fast' : timeMode === 'fast' ? 'off' : 'normal';
        renderQ();
      });

      function handleAnswer(chosenId, btnEl) {
        if (locked) return;
        locked = true;
        clearTimers();
        const isRight = chosenId === cur.id;
        const buttons = Array.from(root.querySelectorAll('.opt-tile'));
        buttons.forEach((b) => {
          b.disabled = true;
          if (Number(b.dataset.wid) === cur.id) b.classList.add('correct');
        });
        if (listenOnly) {
          const pw = root.querySelector('#prompt-word');
          if (pw) pw.textContent = cur.w;
        }
        if (isRight) {
          const { pts } = Store.recordCorrect(cur.id, true, 12);
          roundPts += pts;
          roundCorrect += 1;
          results.push({ word: cur, ok: true });
          Audio.playCorrect(Store.state.streak);
        } else {
          if (btnEl) btnEl.classList.add('wrong');
          hearts -= 1;
          Store.recordWrong(cur.id);
          results.push({ word: cur, ok: false });
          Audio.playWrong();
        }
        hooks.syncTopbar();

        const fbSlot = root.querySelector('#fb-slot');
        fbSlot.innerHTML = `
          <div class="feedback-banner ${isRight ? 'ok' : 'bad'}">
            <div class="fb-text">
              <strong>${isRight ? '✓ Chính xác!' : `✕ Đáp án đúng: ${esc(cur.w)} = ${esc(cur.m)}`}</strong>
              <div class="fb-example">${formatExample(cur.e)}</div>
            </div>
            <div style="display:flex;gap:0.45rem;flex-shrink:0;">
              <button type="button" class="btn-3d neutral sm" id="fb-say-ex">🔊 Nghe câu</button>
              <button type="button" class="btn-3d ${isRight ? 'green' : 'sky'} sm" id="fb-next">Tiếp →</button>
            </div>
          </div>
        `;
        fbSlot.querySelector('#fb-say-ex').addEventListener('click', () => {
          clearTimers();
          Audio.speak(cur.e);
        });
        fbSlot.querySelector('#fb-next').addEventListener('click', () => {
          idx += 1;
          renderQ();
        });

        if (isRight) {
          nextTo = setTimeout(() => {
            idx += 1;
            renderQ();
          }, 1550);
        }
      }

      root.querySelectorAll('.opt-tile').forEach((b) => {
        b.addEventListener('click', () => handleAnswer(Number(b.dataset.wid), b));
      });

      if (timeMode !== 'off') {
        const limitMs = timeMode === 'fast' ? 7000 : 12000;
        const tStart = Date.now();
        const fill = root.querySelector('#timer-fill');
        timerInt = setInterval(() => {
          const pct = Math.max(0, 100 - ((Date.now() - tStart) * 100) / limitMs);
          if (fill) {
            fill.style.width = pct + '%';
            fill.classList.toggle('warn', pct < 45 && pct >= 20);
            fill.classList.toggle('danger', pct < 20);
          }
          if (pct <= 0) handleAnswer(-1, null);
        }, 80);
      }
    }

    function onKey(e) {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.code === 'Space') {
        e.preventDefault();
        const b = root.querySelector('#btn-speak-cur');
        if (b) b.click();
      } else if (e.key === 'Enter' && locked) {
        const nb = root.querySelector('#fb-next');
        if (nb) nb.click();
      } else if (!locked && /^[1-6]$/.test(e.key)) {
        const b = root.querySelector(`.opt-tile[data-idx="${Number(e.key) - 1}"]`);
        if (b) b.click();
      }
    }
    window.addEventListener('keydown', onKey);
    renderQ();

    return () => {
      clearTimers();
      window.removeEventListener('keydown', onKey);
      Audio.stopSpeak();
    };
  }

  /* =====================================================================
     GAME 2: MONSTER VOCAB (3 Bước: Nghe → Ghép → Nhớ)
     ===================================================================== */
  function startMonsterVocab(root, hooks) {
    const words = Store.pickRoundWords(6, { groupFriendly: true });
    let phase = 1; // 1: Preview & Listen, 2: Match Board, 3: Active Recall
    const heardIds = new Set();
    let mood = 'happy';
    let roundPts = 0;
    let recallIdx = 0;
    let recallOrder = Store.shuffle(words);
    let recallMistakes = new Set();

    // Phase 2 state
    let leftList = [];
    let rightList = [];
    let pickedLeft = null;
    let pickedRight = null;
    let matchedIds = new Set();

    function renderShell(innerHtml, subtitle) {
      root.innerHTML = `
        <div class="stage-card">
          <div class="stage-hud">
            <div class="hud-left">
              <button type="button" class="btn-3d neutral sm" id="g-back">← Hub</button>
              <span class="hud-title">👾 Monster Vocab</span>
              <span class="hud-badge">${words.length} từ cụm</span>
            </div>
            <div class="hud-right">
              <span class="hud-badge">⭐ +${roundPts}</span>
            </div>
          </div>
          <div class="stage-body">
            <div class="monster-wrap">
              <div class="monster-header">
                <div class="monster-svg-box ${mood === 'happy' ? 'hop' : mood === 'dizzy' ? 'shake' : ''}" id="mon-box">
                  ${monsterSvg(mood)}
                </div>
                <div>
                  <strong style="font-size:0.98rem;color:#065F46;">${esc(subtitle)}</strong>
                  <div class="phase-pills">
                    <span class="phase-pill ${phase === 1 ? 'now' : 'done'}">1. Nghe &amp; Học</span>
                    <span class="phase-pill ${phase === 2 ? 'now' : phase > 2 ? 'done' : ''}">2. Ghép Đôi</span>
                    <span class="phase-pill ${phase === 3 ? 'now' : ''}">3. Phản Xạ</span>
                  </div>
                </div>
              </div>
              ${innerHtml}
            </div>
          </div>
        </div>
      `;
      root.querySelector('#g-back').addEventListener('click', () => hooks.goHome());
    }

    function renderPhase1() {
      const cardsHtml = words
        .map(
          (w) => `
        <button type="button" class="preview-card ${heardIds.has(w.id) ? 'heard' : ''}" data-wid="${w.id}">
          <div class="pc-word-row">
            <span class="pc-word">${esc(w.w)}</span>
            <span style="display:inline-flex;align-items:center;gap:4px;">${levelBadgeHtml(w.lv)}<span style="font-size:1.05rem;">🔊</span></span>
          </div>
          ${w.g ? `<span class="syn-pill" style="align-self:flex-start;">≈ ${esc(w.g)}</span>` : ''}
          <div class="pc-mean">${esc(w.m)}</div>
          <div class="pc-ex">${formatExample(w.e)}</div>
        </button>`
        )
        .join('');

      renderShell(
        `
        <div class="preview-cards-grid">${cardsHtml}</div>
        <div style="display:flex;gap:0.7rem;flex-wrap:wrap;justify-content:center;">
          <button type="button" class="btn-3d neutral sm" id="p1-hear-all">🔊 Đọc lần lượt cả ${words.length} từ</button>
          <button type="button" class="btn-3d green" id="p1-next">Sang Bước 2: Ghép Đôi →</button>
        </div>
        `,
        `Bước 1/3: Bấm từng thẻ để nghe phát âm & nhớ nhanh ${words.length} từ này!`
      );

      root.querySelectorAll('.preview-card').forEach((card) => {
        card.addEventListener('click', () => {
          const wid = Number(card.dataset.wid);
          const w = words.find((x) => x.id === wid);
          heardIds.add(wid);
          card.classList.add('heard');
          Audio.speak(w.w);
        });
      });

      root.querySelector('#p1-hear-all').addEventListener('click', () => {
        let i = 0;
        const step = () => {
          if (i >= words.length || phase !== 1) return;
          const w = words[i++];
          heardIds.add(w.id);
          const el = root.querySelector(`.preview-card[data-wid="${w.id}"]`);
          if (el) el.classList.add('heard');
          Audio.speak(w.w, { onEnd: () => setTimeout(step, 350) });
        };
        step();
      });

      root.querySelector('#p1-next').addEventListener('click', () => {
        Audio.playLevelUp();
        phase = 2;
        leftList = Store.shuffle(words);
        rightList = Store.shuffle(words);
        matchedIds = new Set();
        pickedLeft = null;
        pickedRight = null;
        mood = 'happy';
        renderPhase2();
      });
    }

    function renderPhase2() {
      const lHtml = leftList
        .map((w) => {
          const cls = matchedIds.has(w.id) ? 'matched' : pickedLeft === w.id ? 'picked' : '';
          return `<button type="button" class="match-item ${cls}" data-side="l" data-wid="${w.id}" ${matchedIds.has(w.id) ? 'disabled' : ''}>
            <span>${esc(w.w)}</span><span style="font-size:0.9rem;">🔊</span>
          </button>`;
        })
        .join('');
      const rHtml = rightList
        .map((w) => {
          const cls = matchedIds.has(w.id) ? 'matched' : pickedRight === w.id ? 'picked' : '';
          return `<button type="button" class="match-item ${cls}" data-side="r" data-wid="${w.id}" ${matchedIds.has(w.id) ? 'disabled' : ''}>
            <span>${esc(w.m)}</span>
          </button>`;
        })
        .join('');

      renderShell(
        `<div class="match-columns">
          <div class="match-col">${lHtml}</div>
          <div class="match-col">${rHtml}</div>
        </div>`,
        `Bước 2/3: Ghép từ tiếng Anh (trái) với nghĩa tiếng Việt (phải) · Đã ghép ${matchedIds.size}/${words.length}`
      );

      function checkPair() {
        if (pickedLeft === null || pickedRight === null) return;
        const lw = words.find((x) => x.id === pickedLeft);
        const rw = words.find((x) => x.id === pickedRight);
        // Accept exact ID OR exact same Vietnamese meaning!
        const ok = lw.id === rw.id || lw.m.trim().toLowerCase() === rw.m.trim().toLowerCase();
        if (ok) {
          matchedIds.add(lw.id);
          matchedIds.add(rw.id);
          const { pts } = Store.recordCorrect(lw.id, false, 8);
          roundPts += pts;
          mood = 'happy';
          Audio.playCorrect(Store.state.streak);
          pickedLeft = null;
          pickedRight = null;
          hooks.syncTopbar();
          if (matchedIds.size >= words.length) {
            setTimeout(() => {
              Audio.playLevelUp();
              phase = 3;
              recallIdx = 0;
              recallOrder = Store.shuffle(words);
              renderPhase3();
            }, 420);
          } else {
            renderPhase2();
          }
        } else {
          mood = 'dizzy';
          Audio.playWrong();
          const bL = root.querySelector(`.match-item[data-side="l"][data-wid="${pickedLeft}"]`);
          const bR = root.querySelector(`.match-item[data-side="r"][data-wid="${pickedRight}"]`);
          if (bL) bL.classList.add('wrong');
          if (bR) bR.classList.add('wrong');
          setTimeout(() => {
            pickedLeft = null;
            pickedRight = null;
            mood = 'happy';
            renderPhase2();
          }, 420);
        }
      }

      root.querySelectorAll('.match-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          const wid = Number(btn.dataset.wid);
          if (btn.dataset.side === 'l') {
            pickedLeft = wid;
            const w = words.find((x) => x.id === wid);
            Audio.speak(w.w);
          } else {
            pickedRight = wid;
            Audio.playClick();
          }
          if (pickedLeft !== null && pickedRight !== null) checkPair();
          else renderPhase2();
        });
      });
    }

    function renderPhase3() {
      if (recallIdx >= recallOrder.length) {
        mood = 'win';
        const results = words.map((w) => ({ word: w, ok: !recallMistakes.has(w.id) }));
        renderSummary(root, {
          title: 'Quái vật đã lên cấp! Hoàn thành 3 bước!',
          extraNote: `Cả ${words.length} từ trong cụm đã được luyện Nghe → Ghép → Phản xạ.`,
          total: words.length,
          correct: words.length - recallMistakes.size,
          pts: roundPts,
          results,
          onReplay: () => hooks.restart(),
          onHome: () => hooks.goHome()
        });
        return;
      }

      const cur = recallOrder[recallIdx];
      const opts = Store.shuffle(words);
      renderShell(
        `
        <div class="prompt-box">
          <button type="button" class="speak-big-btn" id="p3-speak" aria-label="Nghe từ cần chọn">🔊</button>
          <div class="prompt-word" style="font-size:1.65rem;color:#059669;">${esc(cur.m)}</div>
          <div style="font-size:0.86rem;color:#475569;">${blankExample(cur.e)}</div>
        </div>
        <div class="options-grid">
          ${opts
            .map(
              (o, i) => `
            <button type="button" class="opt-tile" data-wid="${o.id}">
              <span class="opt-key">${i + 1}</span>
              <span>${esc(o.w)}</span>
            </button>`
            )
            .join('')}
        </div>
        `,
        `Bước 3/3 (Phản xạ ${recallIdx + 1}/${recallOrder.length}): Nghe & nhìn nghĩa, chọn đúng từ tiếng Anh!`
      );

      root.querySelector('#p3-speak').addEventListener('click', () => Audio.speak(cur.w));
      Audio.speak(cur.w);

      let answered = false;
      root.querySelectorAll('.opt-tile').forEach((b) => {
        b.addEventListener('click', () => {
          if (answered) return;
          const wid = Number(b.dataset.wid);
          const chosen = words.find((x) => x.id === wid);
          const ok = wid === cur.id || chosen.m.trim().toLowerCase() === cur.m.trim().toLowerCase();
          if (ok) {
            answered = true;
            b.classList.add('correct');
            const { pts } = Store.recordCorrect(cur.id, true, 15);
            roundPts += pts;
            mood = 'happy';
            Audio.playCorrect(Store.state.streak);
            hooks.syncTopbar();
            setTimeout(() => {
              recallIdx += 1;
              renderPhase3();
            }, 680);
          } else {
            b.classList.add('wrong');
            b.disabled = true;
            recallMistakes.add(cur.id);
            Store.recordWrong(cur.id);
            mood = 'dizzy';
            Audio.playWrong();
            hooks.syncTopbar();
          }
        });
      });
    }

    renderPhase1();
    return () => Audio.stopSpeak();
  }

  /* =====================================================================
     GAME 3: SPELLING BEE (Ong Đánh Vần Nghe — gamestolearnenglish.com)
     ===================================================================== */
  function startSpellingBee(root, hooks) {
    // Prefer words with letters (skip single-char punctuation edge cases)
    const words = Store.pickRoundWords(10);
    let idx = 0;
    let roundPts = 0;
    let roundCorrect = 0;
    const results = [];
    let typed = [];
    let tiles = [];
    let usedHint = false;
    let solved = false;
    let nextTo = null;

    function isEditableChar(ch) {
      return /[a-z]/i.test(ch);
    }

    function setupWord() {
      if (nextTo) { clearTimeout(nextTo); nextTo = null; }
      if (idx >= words.length) {
        renderSummary(root, {
          title: 'Xong vòng Spelling Bee! 🐝',
          total: results.length,
          correct: roundCorrect,
          pts: roundPts,
          results,
          onReplay: () => hooks.restart(),
          onHome: () => hooks.goHome()
        });
        return;
      }
      const cur = words[idx];
      const targetLetters = cur.w.toLowerCase().split('').filter(isEditableChar);
      const decoys = Store.shuffle('aeiourstnlcdmpbg'.split('')).slice(0, Math.min(3, Math.max(2, 12 - targetLetters.length)));
      tiles = Store.shuffle([...targetLetters, ...decoys]).map((ch, i) => ({ id: i, ch, used: false }));
      typed = [];
      usedHint = false;
      solved = false;
      render();
      Audio.speak(cur.w);
    }

    function render() {
      const cur = words[idx];
      const chars = cur.w.toLowerCase().split('');
      let editPos = 0;
      const slotsHtml = chars
        .map((ch) => {
          if (!isEditableChar(ch)) {
            return `<span class="spell-slot fixed">${esc(ch)}</span>`;
          }
          const entered = typed[editPos];
          editPos += 1;
          const cls = solved ? 'ok' : entered ? 'filled' : '';
          return `<span class="spell-slot ${cls}">${entered ? esc(entered.ch) : ''}</span>`;
        })
        .join('');

      const tilesHtml = tiles
        .map(
          (t) => `
        <button type="button" class="letter-tile" data-tid="${t.id}" ${t.used || solved ? 'disabled' : ''}>
          ${esc(t.ch)}
        </button>`
        )
        .join('');

      root.innerHTML = `
        <div class="stage-card">
          <div class="stage-hud">
            <div class="hud-left">
              <button type="button" class="btn-3d neutral sm" id="g-back">← Hub</button>
              <span class="hud-title">🐝 Spelling Bee</span>
              <span class="hud-badge">${idx + 1} / ${words.length}</span>
            </div>
            <div class="hud-right">
              <span class="hud-badge">⭐ +${roundPts}</span>
            </div>
          </div>
          <div class="stage-body">
            <div class="prompt-box">
              <div style="display:flex;gap:0.75rem;align-items:center;">
                <button type="button" class="speak-big-btn" id="sb-speak" aria-label="Nghe từ">🔊</button>
                <button type="button" class="btn-3d neutral sm" id="sb-slow">🐢 Đọc chậm</button>
              </div>
              <div class="prompt-word" style="font-size:1.55rem;color:#B45309;">${esc(cur.m)}</div>
              <div style="font-size:0.9rem;color:#334155;">${blankExample(cur.e)}</div>
              <div class="prompt-meta-row">
                ${levelBadgeHtml(cur.lv)}
                ${freqBadgeHtml(cur.f)}
                ${cur.g ? `<span class="syn-pill">≈ ${esc(cur.g)}</span>` : ''}
              </div>
            </div>

            <div class="spell-slots" id="spell-slots">${slotsHtml}</div>
            <div class="letter-bank">${tilesHtml}</div>

            <div class="spell-actions">
              <button type="button" class="btn-3d neutral sm" id="sb-back">⌫ Xóa chữ</button>
              <button type="button" class="btn-3d amber sm" id="sb-hint">💡 Gợi ý 1 chữ</button>
              <button type="button" class="btn-3d neutral sm" id="sb-skip">Bỏ qua →</button>
            </div>
            <div id="sb-fb" style="width:100%;max-width:680px;"></div>
            <div class="kbd-hint">Gõ thẳng bàn phím <kbd>A–Z</kbd> · <kbd>Backspace</kbd> xóa · <kbd>Space</kbd> nghe lại</div>
          </div>
        </div>
      `;

      root.querySelector('#g-back').addEventListener('click', () => hooks.goHome());
      root.querySelector('#sb-speak').addEventListener('click', () => Audio.speak(cur.w));
      root.querySelector('#sb-slow').addEventListener('click', () => Audio.speak(cur.w, { rate: 0.72 }));
      root.querySelector('#sb-back').addEventListener('click', popLetter);
      root.querySelector('#sb-hint').addEventListener('click', giveHint);
      root.querySelector('#sb-skip').addEventListener('click', skipWord);
      root.querySelectorAll('.letter-tile').forEach((b) => {
        b.addEventListener('click', () => pushTile(Number(b.dataset.tid)));
      });
    }

    function checkComplete() {
      const cur = words[idx];
      const targetLetters = cur.w.toLowerCase().split('').filter(isEditableChar);
      if (typed.length < targetLetters.length) return;
      const attempt = typed.map((t) => t.ch).join('');
      const target = targetLetters.join('');
      if (attempt === target) {
        solved = true;
        const { pts } = Store.recordCorrect(cur.id, !usedHint, usedHint ? 8 : 15);
        roundPts += pts;
        roundCorrect += 1;
        results.push({ word: cur, ok: true });
        Audio.playCorrect(Store.state.streak);
        hooks.syncTopbar();
        render();
        const fb = root.querySelector('#sb-fb');
        if (fb) {
          fb.innerHTML = `<div class="feedback-banner ok">
            <div class="fb-text"><strong>✓ Đánh vần chuẩn: ${esc(cur.w)}!</strong>
            <div class="fb-example">${formatExample(cur.e)}</div></div>
            <button type="button" class="btn-3d green sm" id="sb-next">Tiếp →</button>
          </div>`;
          fb.querySelector('#sb-next').addEventListener('click', () => { idx += 1; setupWord(); });
        }
        nextTo = setTimeout(() => { idx += 1; setupWord(); }, 1500);
      } else {
        Audio.playWrong();
        root.querySelectorAll('.spell-slot').forEach((el) => {
          if (!el.classList.contains('fixed')) el.classList.add('err');
        });
        setTimeout(() => {
          // Clear wrong letters so user can retry immediately
          tiles.forEach((t) => (t.used = false));
          typed = [];
          render();
        }, 520);
      }
    }

    function pushTile(tid) {
      if (solved) return;
      const cur = words[idx];
      const maxLen = cur.w.toLowerCase().split('').filter(isEditableChar).length;
      if (typed.length >= maxLen) return;
      const tile = tiles.find((t) => t.id === tid && !t.used);
      if (!tile) return;
      tile.used = true;
      typed.push(tile);
      Audio.playClick();
      render();
      checkComplete();
    }

    function popLetter() {
      if (solved || !typed.length) return;
      const last = typed.pop();
      last.used = false;
      Audio.playClick();
      render();
    }

    function giveHint() {
      if (solved) return;
      const cur = words[idx];
      const targetLetters = cur.w.toLowerCase().split('').filter(isEditableChar);
      // Trim any wrong prefix first
      let goodPrefix = 0;
      while (goodPrefix < typed.length && typed[goodPrefix].ch === targetLetters[goodPrefix]) {
        goodPrefix += 1;
      }
      while (typed.length > goodPrefix) {
        const popped = typed.pop();
        popped.used = false;
      }
      const nextCh = targetLetters[goodPrefix];
      const tile = tiles.find((t) => !t.used && t.ch === nextCh);
      if (tile) {
        usedHint = true;
        pushTile(tile.id);
      }
    }

    function skipWord() {
      if (solved) { idx += 1; setupWord(); return; }
      const cur = words[idx];
      Store.recordWrong(cur.id);
      results.push({ word: cur, ok: false });
      Audio.playWrong();
      hooks.syncTopbar();
      solved = true;
      const fb = root.querySelector('#sb-fb');
      if (fb) {
        fb.innerHTML = `<div class="feedback-banner bad">
          <div class="fb-text"><strong>Đáp án đúng: ${esc(cur.w)} (${esc(cur.m)})</strong>
          <div class="fb-example">${formatExample(cur.e)}</div></div>
          <button type="button" class="btn-3d sky sm" id="sb-next">Câu tiếp →</button>
        </div>`;
        fb.querySelector('#sb-next').addEventListener('click', () => { idx += 1; setupWord(); });
      }
    }

    function onKey(e) {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (idx >= words.length) return;
      if (e.code === 'Space') {
        e.preventDefault();
        Audio.speak(words[idx].w);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        popLetter();
      } else if (e.key === 'Enter' && solved) {
        idx += 1;
        setupWord();
      } else if (!solved && /^[a-zA-Z]$/.test(e.key)) {
        const ch = e.key.toLowerCase();
        const tile = tiles.find((t) => !t.used && t.ch === ch);
        if (tile) pushTile(tile.id);
      }
    }

    window.addEventListener('keydown', onKey);
    setupWord();

    return () => {
      if (nextTo) clearTimeout(nextTo);
      window.removeEventListener('keydown', onKey);
      Audio.stopSpeak();
    };
  }

  /* =====================================================================
     GAME 4: SYNONYM LINK (Ghép Cụm Từ Đồng Nghĩa / Cùng Họ)
     ===================================================================== */
  function startSynonymMatch(root, hooks) {
    const pairs = Store.pickSynonymPairs(6);
    const cards = Store.shuffle(
      pairs.flatMap((p, pIdx) => [
        { cid: `a-${pIdx}`, pairId: pIdx, group: p.group, word: p.a, matched: false },
        { cid: `b-${pIdx}`, pairId: pIdx, group: p.group, word: p.b, matched: false }
      ])
    );
    let picked = null;
    let moves = 0;
    let matchedCount = 0;
    let roundPts = 0;
    let lastReveal = null;
    let busy = false;
    const t0 = Date.now();

    function render() {
      if (matchedCount >= pairs.length) {
        const secs = Math.max(1, Math.round((Date.now() - t0) / 1000));
        const results = pairs.flatMap((p) => [
          { word: p.a, ok: true },
          { word: p.b, ok: true }
        ]);
        renderSummary(root, {
          title: 'Hoàn hảo! Đã ghép trọn 6 cụm đồng nghĩa!',
          extraNote: `Hoàn thành trong ${secs} giây với ${moves} lượt chọn.`,
          total: pairs.length,
          correct: pairs.length,
          pts: roundPts,
          results,
          onReplay: () => hooks.restart(),
          onHome: () => hooks.goHome()
        });
        return;
      }

      root.innerHTML = `
        <div class="stage-card">
          <div class="stage-hud">
            <div class="hud-left">
              <button type="button" class="btn-3d neutral sm" id="g-back">← Hub</button>
              <span class="hud-title">🔗 Ghép Cụm Đồng Nghĩa</span>
              <span class="hud-badge">${matchedCount} / ${pairs.length} cặp</span>
            </div>
            <div class="hud-right">
              <span class="hud-badge">Lượt: ${moves}</span>
              <span class="hud-badge">⭐ +${roundPts}</span>
            </div>
          </div>
          <div class="stage-body">
            <div style="text-align:center;max-width:680px;">
              <strong style="font-size:0.98rem;color:#0F766E;">Chọn 2 thẻ tiếng Anh cùng nghĩa hoặc cùng cặp liên quan!</strong>
              <p style="font-size:0.82rem;color:#64748B;">Bấm thẻ sẽ đọc phát âm ngay để luyện tai nghe song song.</p>
            </div>
            <div class="syn-board">
              ${cards
                .map((c) => {
                  const isPicked = picked && picked.cid === c.cid;
                  return `<button type="button" class="syn-card ${c.matched ? 'matched' : isPicked ? 'picked' : ''}" data-cid="${c.cid}" ${c.matched ? 'disabled' : ''}>
                    <div style="display:flex;align-items:center;justify-content:center;gap:5px;flex-wrap:wrap;">${levelBadgeHtml(c.word.lv)}<strong>${esc(c.word.w)}</strong></div>
                    <small>${c.matched ? `≈ ${esc(c.group)}` : esc(c.word.m)}</small>
                  </button>`;
                })
                .join('')}
            </div>
            ${
              lastReveal
                ? `<div class="feedback-banner ok">
                    <div class="fb-text">
                      <strong>✓ Cụm [${esc(lastReveal.group)}]: ${esc(lastReveal.a.w)} ↔ ${esc(lastReveal.b.w)}</strong>
                      <div class="fb-example">${formatExample(lastReveal.a.e)}</div>
                    </div>
                  </div>`
                : ''
            }
          </div>
        </div>
      `;

      root.querySelector('#g-back').addEventListener('click', () => hooks.goHome());
      root.querySelectorAll('.syn-card').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (busy) return;
          const card = cards.find((c) => c.cid === btn.dataset.cid);
          if (!card || card.matched) return;
          Audio.speak(card.word.w);
          if (!picked) {
            picked = card;
            render();
            return;
          }
          if (picked.cid === card.cid) {
            picked = null;
            render();
            return;
          }
          moves += 1;
          if (picked.pairId === card.pairId) {
            picked.matched = true;
            card.matched = true;
            matchedCount += 1;
            lastReveal = pairs[card.pairId];
            const r1 = Store.recordCorrect(picked.word.id, true, 10);
            const r2 = Store.recordCorrect(card.word.id, true, 10);
            roundPts += r1.pts + r2.pts;
            picked = null;
            Audio.playCorrect(Store.state.streak);
            hooks.syncTopbar();
            render();
          } else {
            busy = true;
            Audio.playWrong();
            const el1 = root.querySelector(`.syn-card[data-cid="${picked.cid}"]`);
            const el2 = root.querySelector(`.syn-card[data-cid="${card.cid}"]`);
            if (el1) el1.classList.add('wrong');
            if (el2) el2.classList.add('wrong');
            setTimeout(() => {
              picked = null;
              busy = false;
              render();
            }, 460);
          }
        });
      });
    }

    render();
    return () => Audio.stopSpeak();
  }

  /* =====================================================================
     GAME 5: CONTEXT LISTEN (Nghe Câu Điền Từ — Chuẩn Đề Nghe KET)
     ===================================================================== */
  function startContextFill(root, hooks) {
    const words = Store.pickRoundWords(10);
    let idx = 0;
    let roundPts = 0;
    let roundCorrect = 0;
    let locked = false;
    let nextTo = null;
    const results = [];

    function renderQ() {
      if (nextTo) { clearTimeout(nextTo); nextTo = null; }
      if (idx >= words.length) {
        renderSummary(root, {
          title: 'Xong vòng Nghe Câu Điền Từ! 🎧',
          total: results.length,
          correct: roundCorrect,
          pts: roundPts,
          results,
          onReplay: () => hooks.restart(),
          onHome: () => hooks.goHome()
        });
        return;
      }

      locked = false;
      const cur = words[idx];
      const exactForm = extractTargetToken(cur);
      const distractors = Store.pickDistractors(cur, 3);
      const options = Store.shuffle([
        { id: cur.id, label: exactForm, sub: exactForm.toLowerCase() !== cur.w.toLowerCase() ? cur.w : '' },
        ...distractors.map((d) => ({ id: d.id, label: d.w, sub: '' }))
      ]);

      root.innerHTML = `
        <div class="stage-card">
          <div class="stage-hud">
            <div class="hud-left">
              <button type="button" class="btn-3d neutral sm" id="g-back">← Hub</button>
              <span class="hud-title">🎧 Nghe Câu Điền Từ</span>
              <span class="hud-badge">${idx + 1} / ${words.length}</span>
            </div>
            <div class="hud-right">
              <span class="hud-badge">⭐ +${roundPts}</span>
            </div>
          </div>
          <div class="stage-body">
            <div class="prompt-box">
              <div style="display:flex;gap:0.75rem;align-items:center;">
                <button type="button" class="speak-big-btn" id="cf-speak" aria-label="Nghe cả câu">🔊</button>
                <button type="button" class="btn-3d neutral sm" id="cf-slow">🐢 Nghe chậm</button>
              </div>
              <div style="font-size:1.3rem;font-weight:700;color:#0F172A;line-height:1.4;margin-top:0.25rem;" id="cf-sentence">
                ${blankExample(cur.e)}
              </div>
              <div style="font-size:0.9rem;font-weight:700;color:#0284C7;">Gợi ý nghĩa từ cần điền: “${esc(cur.m)}”</div>
              <div class="prompt-meta-row">
                ${levelBadgeHtml(cur.lv)}
                ${freqBadgeHtml(cur.f)}
                ${cur.g ? `<span class="syn-pill">≈ ${esc(cur.g)}</span>` : ''}
              </div>
            </div>

            <div class="options-grid cols-2">
              ${options
                .map(
                  (o, i) => `
                <button type="button" class="opt-tile" data-idx="${i}" data-wid="${o.id}">
                  <span class="opt-key">${i + 1}</span>
                  <div>
                    <div>${esc(o.label)}</div>
                    ${o.sub ? `<small style="font-size:0.72rem;color:#64748B;">(từ gốc: ${esc(o.sub)})</small>` : ''}
                  </div>
                </button>`
                )
                .join('')}
            </div>
            <div id="cf-fb" style="width:100%;max-width:680px;"></div>
            <div class="kbd-hint">Phím <kbd>1</kbd>–<kbd>4</kbd> chọn · <kbd>Space</kbd> nghe lại cả câu · <kbd>Enter</kbd> tiếp</div>
          </div>
        </div>
      `;

      const speakBtn = root.querySelector('#cf-speak');
      const playSentence = (rate) => {
        speakBtn.classList.add('speaking');
        Audio.speak(cur.e, { rate, onEnd: () => speakBtn.classList.remove('speaking') });
      };
      speakBtn.addEventListener('click', () => playSentence());
      root.querySelector('#cf-slow').addEventListener('click', () => playSentence(0.75));
      root.querySelector('#g-back').addEventListener('click', () => hooks.goHome());
      playSentence();

      root.querySelectorAll('.opt-tile').forEach((b) => {
        b.addEventListener('click', () => {
          if (locked) return;
          locked = true;
          const wid = Number(b.dataset.wid);
          const ok = wid === cur.id;
          root.querySelectorAll('.opt-tile').forEach((el) => {
            el.disabled = true;
            if (Number(el.dataset.wid) === cur.id) el.classList.add('correct');
          });
          root.querySelector('#cf-sentence').innerHTML = formatExample(cur.e);
          if (ok) {
            const { pts } = Store.recordCorrect(cur.id, true, 14);
            roundPts += pts;
            roundCorrect += 1;
            results.push({ word: cur, ok: true });
            Audio.playCorrect(Store.state.streak);
          } else {
            b.classList.add('wrong');
            Store.recordWrong(cur.id);
            results.push({ word: cur, ok: false });
            Audio.playWrong();
          }
          hooks.syncTopbar();
          const fb = root.querySelector('#cf-fb');
          fb.innerHTML = `<div class="feedback-banner ${ok ? 'ok' : 'bad'}">
            <div class="fb-text">
              <strong>${ok ? '✓ Bắt từ siêu chuẩn!' : `✕ Đáp án đúng: ${esc(exactForm)} (${esc(cur.m)})`}</strong>
              <div class="fb-example">Từ gốc: <strong>${esc(cur.w)}</strong>${cur.v ? ` (${esc(cur.v)})` : ''}</div>
            </div>
            <button type="button" class="btn-3d ${ok ? 'green' : 'sky'} sm" id="cf-next">Tiếp →</button>
          </div>`;
          fb.querySelector('#cf-next').addEventListener('click', () => { idx += 1; renderQ(); });
          if (ok) nextTo = setTimeout(() => { idx += 1; renderQ(); }, 1500);
        });
      });
    }

    function onKey(e) {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (idx >= words.length) return;
      if (e.code === 'Space') {
        e.preventDefault();
        Audio.speak(words[idx].e);
      } else if (e.key === 'Enter' && locked) {
        idx += 1;
        renderQ();
      } else if (!locked && /^[1-4]$/.test(e.key)) {
        const b = root.querySelector(`.opt-tile[data-idx="${Number(e.key) - 1}"]`);
        if (b) b.click();
      }
    }
    window.addEventListener('keydown', onKey);
    renderQ();

    return () => {
      if (nextTo) clearTimeout(nextTo);
      window.removeEventListener('keydown', onKey);
      Audio.stopSpeak();
    };
  }

  /* =====================================================================
     GAME 6: 4-HOUR SPEED FLASH SPRINT (Lướt Siêu Tốc Trọn 1.941 Từ)
     ===================================================================== */
  function startSpeedFlash(root, hooks) {
    let deck = Store.getFilteredPool();
    // Prioritize unmastered words first while keeping synonym clusters in exact printed order!
    const unm = deck.filter((w) => !Store.masteredSet.has(w.id));
    if (unm.length > 0) deck = unm;
    if (deck.length === 0) deck = Store.DATA.words.slice();

    let idx = 0;
    let showAll = true; // Fast scan mode: show meaning + example immediately, or flip mode!
    let revealed = true;
    let doneCount = 0;
    let reviewCount = 0;
    const t0 = Date.now();

    function render() {
      if (idx >= deck.length) {
        renderSummary(root, {
          title: 'Tuyệt vời! Bạn đã lướt hết bộ từ này! 🚀',
          extraNote: `Đã đánh dấu thuộc ${doneCount} từ · Đưa vào danh sách ôn lại ${reviewCount} từ.`,
          total: doneCount + reviewCount,
          correct: doneCount,
          pts: doneCount * 6,
          results: [],
          onReplay: () => hooks.restart(),
          onHome: () => hooks.goHome()
        });
        return;
      }

      const cur = deck[idx];
      const topic = Store.topicsById.get(cur.t);
      const mins = Math.max(0.1, (Date.now() - t0) / 60000);
      const wpm = Math.round((doneCount + reviewCount) / mins);
      const remain = deck.length - idx;
      const isRevealed = showAll || revealed;

      root.innerHTML = `
        <div class="stage-card">
          <div class="stage-hud">
            <div class="hud-left">
              <button type="button" class="btn-3d neutral sm" id="g-back">← Hub</button>
              <span class="hud-title">🚀 Lướt Siêu Tốc 4 Giờ</span>
              <span class="hud-badge">Còn ${remain} từ</span>
            </div>
            <div class="hud-right">
              <button type="button" class="toggle-chip ${showAll ? 'on' : ''}" id="sf-mode">
                ${showAll ? '👁 Hiện sẵn nghĩa' : '🙈 Tự đoán rồi lật'}
              </button>
              <span class="hud-badge">⚡ ${wpm || '—'} từ/phút</span>
            </div>
          </div>
          <div class="timer-strip">
            <div class="timer-fill" style="width:${Math.round((idx * 100) / deck.length)}%;"></div>
          </div>
          <div class="stage-body">
            <div class="flash-card">
              <div class="prompt-meta-row">
                ${levelBadgeHtml(cur.lv)}
                <span class="chip">${topic ? `${topic.icon} ${esc(topic.vi)}` : ''}</span>
                ${freqBadgeHtml(cur.f)}
                ${cur.g ? `<span class="syn-pill">≈ ${esc(cur.g)}</span>` : ''}
              </div>
              <button type="button" class="speak-big-btn" id="sf-speak" aria-label="Nghe từ">🔊</button>
              <div class="prompt-word">${esc(cur.w)}</div>
              ${cur.v ? `<div class="prompt-variants">Biến thể: ${esc(cur.v)}</div>` : ''}

              ${
                isRevealed
                  ? `<div class="flash-reveal-box">
                      <div class="flash-meaning">${esc(cur.m)}</div>
                      <div class="flash-example">${formatExample(cur.e)}</div>
                      <button type="button" class="btn-3d neutral sm" id="sf-speak-ex" style="margin-top:0.55rem;">🔊 Nghe ví dụ</button>
                    </div>`
                  : `<button type="button" class="btn-3d amber" id="sf-reveal">👁 Lật xem nghĩa &amp; ví dụ (Phím ↓)</button>`
              }
            </div>

            <div class="flash-actions">
              <button type="button" class="btn-3d coral" id="sf-need">← Cần ôn lại (Phím ←)</button>
              <button type="button" class="btn-3d green" id="sf-know">Đã thuộc ✓ (Phím →)</button>
            </div>
            <div class="kbd-hint">Lướt cực nhanh: <kbd>→</kbd> Đã thuộc · <kbd>←</kbd> Đưa vào mục Hay sai · <kbd>Space</kbd> Nghe lại</div>
          </div>
        </div>
      `;

      Audio.speak(cur.w);
      root.querySelector('#g-back').addEventListener('click', () => hooks.goHome());
      root.querySelector('#sf-speak').addEventListener('click', () => Audio.speak(cur.w));
      const exBtn = root.querySelector('#sf-speak-ex');
      if (exBtn) exBtn.addEventListener('click', () => Audio.speak(cur.e));
      const revBtn = root.querySelector('#sf-reveal');
      if (revBtn) revBtn.addEventListener('click', () => { revealed = true; render(); });
      root.querySelector('#sf-mode').addEventListener('click', () => {
        showAll = !showAll;
        revealed = showAll;
        render();
      });
      root.querySelector('#sf-need').addEventListener('click', markNeed);
      root.querySelector('#sf-know').addEventListener('click', markKnow);
    }

    function markNeed() {
      if (idx >= deck.length) return;
      const cur = deck[idx];
      Store.recordWrong(cur.id);
      reviewCount += 1;
      Audio.playClick();
      hooks.syncTopbar();
      idx += 1;
      revealed = showAll;
      render();
    }

    function markKnow() {
      if (idx >= deck.length) return;
      const cur = deck[idx];
      Store.recordCorrect(cur.id, true, 6);
      doneCount += 1;
      Audio.playCorrect(1);
      hooks.syncTopbar();
      idx += 1;
      revealed = showAll;
      render();
    }

    function onKey(e) {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.code === 'Space') {
        e.preventDefault();
        if (deck[idx]) Audio.speak(deck[idx].w);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        markKnow();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        markNeed();
      } else if (e.key === 'ArrowDown' && !showAll && !revealed) {
        e.preventDefault();
        revealed = true;
        render();
      }
    }
    window.addEventListener('keydown', onKey);
    render();

    return () => {
      window.removeEventListener('keydown', onKey);
      Audio.stopSpeak();
    };
  }

  window.KETGames = {
    'fast-english': startFastEnglish,
    'monster-vocab': startMonsterVocab,
    'spelling-bee': startSpellingBee,
    'synonym-match': startSynonymMatch,
    'context-fill': startContextFill,
    'speed-flash': startSpeedFlash
  };
})();
