(function () {
  const Store = window.KETStore;
  const Audio = window.KETAudio;
  const Games = window.KETGames;

  const root = document.getElementById('app-root');
  const modal = document.getElementById('explorer-modal');
  const toastEl = document.getElementById('toast');

  let activeCleanup = null;
  let currentGameId = null;
  let sprintInterval = null;
  let toastTimeout = null;

  const GAME_CATALOG = [
    {
      id: 'fast-english',
      title: 'Fast English',
      vi: 'Nghe Nhanh Bấm Đúng',
      desc: 'Nghe phát âm chuẩn và bấm nhanh nghĩa đúng trước khi hết giờ. Bật chế độ Nghe Thuần để luyện phản xạ KET thật!',
      tags: ['🎧 Luyện nghe', '⚡ Tốc độ', 'Phím 1–6'],
      color: 'sky',
      btnColor: '',
      art: '⚡'
    },
    {
      id: 'monster-vocab',
      title: 'Monster Vocab',
      vi: 'Quái Vật 3 Bước Nhớ Sâu',
      desc: 'Lộ trình 3 bước kinh điển: 1. Nghe cụm 6 từ → 2. Ghép đôi Anh–Việt → 3. Kiểm tra phản xạ để quái vật lên cấp!',
      tags: ['👾 3 Bước', '🔗 Theo cụm', 'Nhớ chắc'],
      color: 'emerald',
      btnColor: 'green',
      art: '👾'
    },
    {
      id: 'spelling-bee',
      title: 'Spelling Bee',
      vi: 'Ong Đánh Vần Nghe',
      desc: 'Nghe từ + xem câu ví dụ khuyết chỗ trống rồi ghép chữ cái hoặc gõ phím — cực hợp luyện Part 2 điền từ KET!',
      tags: ['🐝 Đánh vần', '⌨ Gõ phím', 'Part 2 KET'],
      color: 'amber',
      btnColor: 'amber',
      art: '🐝'
    },
    {
      id: 'synonym-match',
      title: 'Synonym Link',
      vi: 'Ghép Cụm Đồng Nghĩa',
      desc: 'Ghép 6 cặp từ đồng nghĩa / cùng họ (A1–C2: mum ↔ mother, mitigate ↔ alleviate...) vừa ghép vừa nghe phát âm!',
      tags: ['🔗 Đồng nghĩa', 'Đủ 6 cấp A1–C2', 'Mẹo nhớ nhanh'],
      color: 'teal',
      btnColor: 'teal',
      art: '🔗'
    },
    {
      id: 'context-fill',
      title: 'Context Listen',
      vi: 'Nghe Câu Điền Từ',
      desc: 'Nghe trọn câu hội thoại chuẩn CEFR A1–C2 rồi chọn đúng từ còn thiếu trong câu. Rèn tai bắt từ khóa giữa câu nói nhanh!',
      tags: ['🎙 Nghe cả câu', '3.698 ví dụ', 'Sát đề thật'],
      color: 'blue',
      btnColor: 'blue',
      art: '🎧'
    },
    {
      id: 'speed-flash',
      title: '4-Hour Sprint',
      vi: 'Lướt Siêu Tốc 4 Giờ',
      desc: 'Quét cực nhanh toàn bộ từ chưa thuộc theo đúng thứ tự cụm nghĩa: → Đã thuộc, ← Cần ôn lại, Space nghe lại!',
      tags: ['🚀 4 Giờ xong hết', '⌨ Phím ← →', 'Phân loại nhanh'],
      color: 'orange',
      btnColor: 'orange',
      art: '🚀'
    }
  ];

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtClock(sec) {
    const s = Math.max(0, sec);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    return [h, m, r].map((v) => String(v).padStart(2, '0')).join(':');
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.add('hidden'), 2200);
  }

  // Lightweight celebratory confetti burst
  window.KETConfetti = function () {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#0EA5E9', '#10B981', '#F59E0B', '#EF4444', '#14B8A6', '#F97316'];
    const parts = Array.from({ length: 75 }, () => ({
      x: canvas.width * (0.2 + Math.random() * 0.6),
      y: canvas.height * 0.28,
      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 9 - 3,
      size: 6 + Math.random() * 6,
      rot: Math.random() * 6.28,
      vr: (Math.random() - 0.5) * 0.25,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    let frames = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frames += 1;
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.34;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        ctx.restore();
      }
      if (frames < 85) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    tick();
  };

  function syncTopbar() {
    document.getElementById('stat-mastered').textContent = `${Store.masteredSet.size.toLocaleString('vi-VN')} / ${Store.DATA.words.length.toLocaleString('vi-VN')}`;
    document.getElementById('stat-streak').textContent = String(Store.state.streak);
    document.getElementById('stat-score').textContent = Store.state.score.toLocaleString('vi-VN');
    document.getElementById('sprint-clock').textContent = fmtClock(Store.state.sprintSec);
    document.getElementById('btn-speed').textContent = `🔊 ${Store.state.speed.toFixed(2).replace(/\.00$/, '.0')}x`;
    const sfxBtn = document.getElementById('btn-sfx');
    sfxBtn.textContent = Store.state.sfx ? '🎵 SFX' : '🔇 Tắt';
    sfxBtn.classList.toggle('off', !Store.state.sfx);
    sfxBtn.setAttribute('aria-pressed', String(Store.state.sfx));
  }

  function leaveCurrentGame() {
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }
    currentGameId = null;
  }

  function launchGame(gameId) {
    const pool = Store.getFilteredPool();
    if (pool.length === 0 && Store.state.tier === 'mistakes') {
      showToast('Chưa có từ hay sai nào! Chuyển sang nhóm Lặp nhiều nhé.');
      Store.state.tier = 'h';
      Store.save();
    }
    leaveCurrentGame();
    currentGameId = gameId;
    const runner = Games[gameId];
    if (!runner) return;
    Audio.playClick();
    activeCleanup = runner(root, {
      syncTopbar,
      goHome: () => renderHub(),
      restart: () => launchGame(gameId)
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderHub() {
    leaveCurrentGame();
    const pool = Store.getFilteredPool();
    const totalWords = Store.DATA.words.length;
    const lvCounts = Store.getLevelCounts(0);
    const activeLv = Store.state.level || 'all';
    const levelBase = Store.DATA.words.filter((w) => activeLv === 'all' || (w.lv || 'A2') === activeLv);
    const lvHighCnt = levelBase.filter((w) => w.tier === 'h').length;
    const lvLowCnt = levelBase.filter((w) => w.tier === 'l').length;
    const lvAllCnt = levelBase.length;
    const lvMastered = levelBase.filter((w) => Store.masteredSet.has(w.id)).length;
    const masteredInPool = pool.filter((w) => Store.masteredSet.has(w.id)).length;
    const poolPct = pool.length ? Math.round((masteredInPool * 100) / pool.length) : 0;
    const errCount = Store.getMistakeCount(activeLv);
    const activeTopic = Store.state.topicId ? Store.topicsById.get(Store.state.topicId) : null;

    const LEVEL_META = {
      all: { label: 'Tất cả A1–C2', short: 'Tất cả' },
      A1: { label: 'A1 Sơ cấp', short: 'A1' },
      A2: { label: 'A2 Cơ bản (KET)', short: 'A2' },
      B1: { label: 'B1 Trung cấp (PET)', short: 'B1' },
      B2: { label: 'B2 Trung cao (FCE)', short: 'B2' },
      C1: { label: 'C1 Nâng cao (CAE)', short: 'C1' },
      C2: { label: 'C2 Thành thạo (CPE)', short: 'C2' }
    };

    const tierLabel = {
      h: `★ Cốt lõi / Lặp nhiều (${lvHighCnt.toLocaleString('vi-VN')} từ)`,
      l: `○ Mở rộng / Lặp ít (${lvLowCnt.toLocaleString('vi-VN')} từ)`,
      all: `Tất cả ${lvAllCnt.toLocaleString('vi-VN')} từ`,
      unmastered: 'Chưa thuộc',
      mistakes: `Hay sai (${errCount})`
    }[Store.state.tier];

    const levelTabsHtml = ['all', ...Store.LEVELS]
      .map((lv) => {
        const cnt = lvCounts[lv] || 0;
        const isOn = activeLv === lv;
        const cls = lv === 'all' ? 'lv-all' : `lv-${lv}`;
        return `<button type="button" role="tab" aria-selected="${isOn}" class="cefr-pill-btn ${cls} ${isOn ? 'active' : ''}" data-level="${lv}">
          <strong>${LEVEL_META[lv].short}</strong>
          <span>${cnt.toLocaleString('vi-VN')}</span>
        </button>`;
      })
      .join('');

    const gamesHtml = GAME_CATALOG.map(
      (g) => `
      <article class="game-card">
        <div class="gc-banner ${g.color}">
          <div class="gc-title-wrap">
            <h3>${esc(g.title)}</h3>
            <small>${esc(g.vi)}</small>
          </div>
          <div class="gc-art" aria-hidden="true">${g.art}</div>
        </div>
        <div class="gc-body">
          <p class="gc-desc">${esc(g.desc)}</p>
          <div class="gc-tags">
            ${g.tags.map((t) => `<span class="gc-tag">${esc(t)}</span>`).join('')}
          </div>
          <button type="button" class="btn-3d ${g.btnColor} gc-play-btn" data-game="${g.id}">▶ CHƠI NGAY</button>
        </div>
      </article>`
    ).join('');

    const topicsHtml = [
      `<button type="button" class="topic-tile ${Store.state.topicId === 0 ? 'selected' : ''}" data-tid="0">
        <div class="tt-top"><span class="tt-ico">📚</span><span class="tt-cnt">${lvAllCnt.toLocaleString('vi-VN')}</span></div>
        <div class="tt-vi">Tất cả 18 chủ đề</div>
        <div class="tt-bar"><div class="tt-bar-fill" style="width:${lvAllCnt ? Math.round((lvMastered * 100) / lvAllCnt) : 0}%"></div></div>
      </button>`,
      ...Store.DATA.topics.map((t) => {
        const prog = Store.getTopicProgress(t.id, activeLv);
        const cnt = Store.getFilteredPool({ level: activeLv, topicId: t.id, tier: Store.state.tier === 'h' || Store.state.tier === 'l' ? Store.state.tier : 'all' }).length;
        return `<button type="button" class="topic-tile ${Store.state.topicId === t.id ? 'selected' : ''}" data-tid="${t.id}">
          <div class="tt-top"><span class="tt-ico">${t.icon}</span><span class="tt-cnt">${cnt} từ</span></div>
          <div class="tt-vi">${t.id}. ${esc(t.vi)}</div>
          <div class="tt-bar"><div class="tt-bar-fill" style="width:${prog.pct}%;background:${t.color};"></div></div>
        </button>`;
      })
    ].join('');

    root.innerHTML = `
      <section class="scope-bar" aria-label="Bộ lọc bộ từ học">
        <div class="scope-top">
          <div class="scope-heading">
            <h1>Chọn cấp độ CEFR A1–C2 &amp; chơi ngay để thuộc trọn ${totalWords.toLocaleString('vi-VN')} từ vựng!</h1>
            <p>Đủ 6 cấp độ A1 · A2 · B1 · B2 · C1 · C2 · Có phát âm chuẩn · Gom cụm đồng nghĩa &amp; câu ví dụ ngữ cảnh thật.</p>
          </div>
          <div class="tier-tabs" role="tablist" aria-label="Chọn bảng tần suất">
            <button type="button" role="tab" class="tier-tab t-high ${Store.state.tier === 'h' ? 'active' : ''}" data-tier="h">★ Cốt lõi (${lvHighCnt.toLocaleString('vi-VN')})</button>
            <button type="button" role="tab" class="tier-tab t-low ${Store.state.tier === 'l' ? 'active' : ''}" data-tier="l">○ Mở rộng (${lvLowCnt.toLocaleString('vi-VN')})</button>
            <button type="button" role="tab" class="tier-tab ${Store.state.tier === 'all' ? 'active' : ''}" data-tier="all">Tất cả (${lvAllCnt.toLocaleString('vi-VN')})</button>
            <button type="button" role="tab" class="tier-tab ${Store.state.tier === 'unmastered' ? 'active' : ''}" data-tier="unmastered">Chưa thuộc</button>
            <button type="button" role="tab" class="tier-tab t-err ${Store.state.tier === 'mistakes' ? 'active' : ''}" data-tier="mistakes">⚠ Hay sai (${errCount})</button>
          </div>
        </div>
        <div class="cefr-level-bar" id="cefr-level-bar" role="tablist" aria-label="Chọn cấp độ CEFR">
          <span class="cefr-bar-lbl">🎯 Cấp độ CEFR:</span>
          <div class="cefr-pills-wrap">${levelTabsHtml}</div>
        </div>
        <div class="scope-meta">
          <div class="active-filter-summary">
            <span>Đang chọn:</span>
            <span class="cefr-badge lv-${esc(activeLv === 'all' ? 'ALL' : activeLv)}">${esc(LEVEL_META[activeLv].label)}</span>
            <span class="chip">${esc(tierLabel)}</span>
            <span class="chip green">${activeTopic ? `${activeTopic.icon} ${esc(activeTopic.vi)}` : '📚 Cả 18 chủ đề'}</span>
            <span class="chip amber">${pool.length.toLocaleString('vi-VN')} từ trong bộ</span>
          </div>
          <div class="master-progress-wrap" title="Tiến độ đã thuộc trong bộ đang chọn">
            <span style="font-size:0.78rem;font-weight:700;color:#475569;">Đã thuộc:</span>
            <div class="progress-track"><div class="progress-fill" style="width:${poolPct}%"></div></div>
            <span class="progress-pct">${poolPct}%</span>
          </div>
        </div>
      </section>

      <section aria-label="6 trò chơi luyện từ vựng">
        <div class="section-head">
          <h2>🎮 6 Chế Độ Game (Chuẩn Games to Learn English)</h2>
          <span>Bấm CHƠI NGAY trên game bất kỳ — tự lưu tiến độ trên máy</span>
        </div>
        <div class="games-grid">${gamesHtml}</div>
      </section>

      <section aria-label="Chọn chủ đề từ vựng">
        <div class="section-head">
          <h2>🗂 Lọc Theo 18 Chủ Đề (Tùy chọn)</h2>
          <span>Bấm 1 chủ đề để tập trung luyện riêng chủ đề đó</span>
        </div>
        <div class="topics-grid">${topicsHtml}</div>
      </section>
    `;

    root.querySelectorAll('.cefr-pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        Store.state.level = btn.dataset.level;
        Store.save();
        Audio.playClick();
        renderHub();
      });
    });

    root.querySelectorAll('.tier-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        Store.state.tier = btn.dataset.tier;
        Store.save();
        Audio.playClick();
        renderHub();
      });
    });

    root.querySelectorAll('.topic-tile').forEach((btn) => {
      btn.addEventListener('click', () => {
        Store.state.topicId = Number(btn.dataset.tid);
        Store.save();
        Audio.playClick();
        renderHub();
      });
    });

    root.querySelectorAll('.gc-play-btn').forEach((btn) => {
      btn.addEventListener('click', () => launchGame(btn.dataset.game));
    });
  }

  /* ==================== WORD EXPLORER MODAL ==================== */
  function initExplorer() {
    const selLevel = document.getElementById('explorer-level');
    const selTopic = document.getElementById('explorer-topic');
    selTopic.innerHTML =
      `<option value="0">Tất cả 18 chủ đề</option>` +
      Store.DATA.topics.map((t) => `<option value="${t.id}">${t.id}. ${esc(t.vi)} (${t.totalCount})</option>`).join('');

    const searchIn = document.getElementById('explorer-search');
    const selTier = document.getElementById('explorer-tier');
    const listEl = document.getElementById('explorer-list');
    const countEl = document.getElementById('explorer-count');

    function renderExplorerList() {
      const q = searchIn.value.trim().toLowerCase();
      const lv = selLevel ? selLevel.value : 'all';
      const tid = Number(selTopic.value);
      const tier = selTier.value;

      const filtered = Store.DATA.words.filter((w) => {
        if (lv && lv !== 'all' && (w.lv || 'A2') !== lv) return false;
        if (tid && w.t !== tid) return false;
        if (tier === 'h' && w.tier !== 'h') return false;
        if (tier === 'l' && w.tier !== 'l') return false;
        if (tier === 'mastered' && !Store.masteredSet.has(w.id)) return false;
        if (tier === 'unmastered' && Store.masteredSet.has(w.id)) return false;
        if (tier === 'mistakes' && !(Store.state.mistakes[w.id] > 0)) return false;
        if (q) {
          return (
            w.w.toLowerCase().includes(q) ||
            w.m.toLowerCase().includes(q) ||
            w.g.toLowerCase().includes(q) ||
            w.v.toLowerCase().includes(q)
          );
        }
        return true;
      });

      const shown = filtered.slice(0, 180);
      countEl.textContent = `Hiển thị ${shown.length} / ${filtered.length.toLocaleString('vi-VN')} từ khớp bộ lọc${filtered.length > 180 ? ' (gõ thêm từ khóa hoặc chọn cấp/chủ đề để xem chi tiết)' : ''}`;

      if (!shown.length) {
        listEl.innerHTML = `<div style="text-align:center;padding:2rem;color:#64748B;">Không tìm thấy từ nào khớp bộ lọc hiện tại.</div>`;
        return;
      }

      listEl.innerHTML = shown
        .map((w) => {
          const isM = Store.masteredSet.has(w.id);
          const lvCode = esc(w.lv || 'A2');
          return `<div class="exp-row ${isM ? 'is-mastered' : ''}">
            <button type="button" class="exp-chk ${isM ? 'on' : ''}" data-toggle="${w.id}" aria-label="Đánh dấu thuộc ${esc(w.w)}">${isM ? '✓' : ''}</button>
            <button type="button" class="exp-spk" data-say="${esc(w.w)}" aria-label="Nghe ${esc(w.w)}">🔊</button>
            <div>
              <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
                <span class="cefr-badge lv-${lvCode}">${lvCode}</span>
                <strong>${esc(w.w)}</strong>
              </div>
              ${w.g ? `<div style="font-size:0.7rem;color:#0F766E;font-weight:700;">≈ ${esc(w.g)}</div>` : ''}
            </div>
            <div class="exp-mean-col">${esc(w.m)}</div>
            <div class="exp-ex-col" style="color:#475569;font-size:0.8rem;">${esc(w.e).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')}</div>
            <div style="text-align:right;font-weight:800;font-size:0.75rem;color:${w.f >= 30 ? '#059669' : w.f >= 10 ? '#B45309' : '#64748B'};">${w.f >= 30 ? '★' : w.f >= 10 ? '●' : ''}${w.f}</div>
          </div>`;
        })
        .join('');

      listEl.querySelectorAll('[data-say]').forEach((b) => {
        b.addEventListener('click', () => Audio.speak(b.dataset.say));
      });
      listEl.querySelectorAll('[data-toggle]').forEach((b) => {
        b.addEventListener('click', () => {
          const nowOn = Store.toggleMastered(Number(b.dataset.toggle));
          b.classList.toggle('on', nowOn);
          b.textContent = nowOn ? '✓' : '';
          b.closest('.exp-row').classList.toggle('is-mastered', nowOn);
          syncTopbar();
        });
      });
    }

    searchIn.addEventListener('input', renderExplorerList);
    if (selLevel) selLevel.addEventListener('change', renderExplorerList);
    selTopic.addEventListener('change', renderExplorerList);
    selTier.addEventListener('change', renderExplorerList);

    document.getElementById('btn-explorer').addEventListener('click', () => {
      if (selLevel) selLevel.value = Store.state.level || 'all';
      selTopic.value = String(Store.state.topicId || 0);
      modal.classList.remove('hidden');
      renderExplorerList();
      searchIn.focus();
    });
    document.getElementById('btn-close-explorer').addEventListener('click', () => {
      modal.classList.add('hidden');
      if (!currentGameId) renderHub();
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.add('hidden');
        if (!currentGameId) renderHub();
      }
    });
  }

  /* ==================== GLOBAL CONTROLS & 4H TIMER ==================== */
  document.getElementById('btn-home').addEventListener('click', () => {
    Audio.playClick();
    renderHub();
  });

  document.getElementById('btn-speed').addEventListener('click', () => {
    const seq = [0.85, 1.0, 1.15];
    const next = seq[(seq.indexOf(Store.state.speed) + 1) % seq.length];
    Store.state.speed = next;
    Store.save();
    syncTopbar();
    showToast(`Tốc độ đọc tiếng Anh: ${next}x`);
  });

  document.getElementById('btn-sfx').addEventListener('click', () => {
    Store.state.sfx = !Store.state.sfx;
    Store.save();
    syncTopbar();
    if (Store.state.sfx) Audio.playClick();
  });

  const sprintBtn = document.getElementById('btn-sprint-timer');
  sprintBtn.addEventListener('click', () => {
    if (sprintInterval) {
      clearInterval(sprintInterval);
      sprintInterval = null;
      sprintBtn.classList.remove('running');
      Store.save();
      showToast('Đã tạm dừng đồng hồ 4 giờ');
    } else {
      if (Store.state.sprintSec <= 0) Store.state.sprintSec = 14400;
      sprintBtn.classList.add('running');
      showToast('Bắt đầu đếm ngược phiên học 4 giờ!');
      sprintInterval = setInterval(() => {
        Store.state.sprintSec = Math.max(0, Store.state.sprintSec - 1);
        document.getElementById('sprint-clock').textContent = fmtClock(Store.state.sprintSec);
        if (Store.state.sprintSec % 15 === 0) Store.save();
        if (Store.state.sprintSec === 0) {
          clearInterval(sprintInterval);
          sprintInterval = null;
          sprintBtn.classList.remove('running');
          Audio.playWin();
          showToast('Hết 4 giờ! Bạn làm tốt lắm!');
        }
      }, 1000);
    }
  });

  initExplorer();
  syncTopbar();
  renderHub();
})();
