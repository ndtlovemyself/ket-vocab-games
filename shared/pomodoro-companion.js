/*
 * LMS Của NDT — Chibi NDT Pomodoro Companion, Smooth Web Audio Rain/Lo-Fi/Piano,
 * Multi-Platform Custom Music Link Player & Adorable Exit-Intent Retention.
 * Classic strict-CSP script (zero inline handlers).
 */
(function () {
  "use strict";

  var pageAttr = (document.documentElement.getAttribute("data-ka-page") || "").toLowerCase();
  if (pageAttr === "admin" || pageAttr === "ctv") return;

  var STATE_KEY = "lms_ndt_pomo_state_v1";
  var PLAYLIST_KEY = "lms_ndt_pomo_playlist_v1";
  var EXIT_COUNT_KEY = "lms_ndt_exit_shown_cnt";
  var EXIT_LAST_KEY = "lms_ndt_exit_last_ms";
  var RING_CIRC = 2 * Math.PI * 50; // r=50

  function getSharedBase() {
    var scripts = document.querySelectorAll('script[src*="pomodoro-companion.js"]');
    if (scripts.length) {
      var src = scripts[scripts.length - 1].getAttribute("src") || "";
      var idx = src.lastIndexOf("pomodoro-companion.js");
      if (idx > 0) return src.slice(0, idx);
    }
    var p = (location.pathname || "").toLowerCase();
    if (/\/(quiz-co-so-van-hoa|listening-tests|quiz-kinh-te-du-lich|quiz-dia-ly-du-lich|speaking-ta-12|speaking-ta-34|toeic-300|quiz-quan-tri-hoc|quiz-kiem-toan|quiz-ctdl-gt|ket-play|ket-fire|ket-krunker|web-game)\b/.test(p)) {
      return "../shared/";
    }
    return "./shared/";
  }

  // ===== 30-Minute Eye-Care & Stand-Up Break Reminder (Active on ALL study pages) =====
  var EYECARE_KEY = "lms_ndt_eyecare_v1";
  var EYECARE_INTERVAL_SEC = 30 * 60; // 30 minutes
  var EYECARE_SNOOZE_SEC = 5 * 60;    // 5 minutes
  var EYECARE_REST_SEC = 30;          // 30s guided eye break
  var isStudyPage = (pageAttr !== "hub" && pageAttr !== "admin" && pageAttr !== "ctv" && pageAttr !== "payroll" && pageAttr !== "");

  function defaultEyeCare() {
    return {
      day: todayStr(),
      enabled: true,
      elapsedSec: 0,
      targetSec: EYECARE_INTERVAL_SEC,
      breaksTaken: 0
    };
  }

  function loadEyeCare() {
    var def = defaultEyeCare();
    try {
      var raw = JSON.parse(localStorage.getItem(EYECARE_KEY) || "null");
      if (!raw || typeof raw !== "object") return def;
      if (raw.day !== todayStr()) {
        def.enabled = raw.enabled !== false;
        return def;
      }
      return {
        day: todayStr(),
        enabled: raw.enabled !== false,
        elapsedSec: Math.max(0, Number(raw.elapsedSec) || 0),
        targetSec: Math.max(60, Number(raw.targetSec) || EYECARE_INTERVAL_SEC),
        breaksTaken: Math.max(0, Number(raw.breaksTaken) || 0)
      };
    } catch (_e) {
      return def;
    }
  }

  var eyeCare = loadEyeCare();
  var eyeRestTimer = null;
  var eyeRestLeft = 0;

  function saveEyeCare() {
    try { localStorage.setItem(EYECARE_KEY, JSON.stringify(eyeCare)); } catch (_e) {}
  }

  function eyeCareRemainingSec() {
    return Math.max(0, (eyeCare.targetSec || EYECARE_INTERVAL_SEC) - (eyeCare.elapsedSec || 0));
  }

  function stopEyeRestCountdown() {
    if (eyeRestTimer) { clearInterval(eyeRestTimer); eyeRestTimer = null; }
    eyeRestLeft = 0;
  }

  function renderEyeCareUi() {
    var row = document.getElementById("ndt-eyecare-status");
    var chk = document.getElementById("ndt-chk-eyecare");
    if (chk) chk.checked = Boolean(eyeCare.enabled);
    if (row) {
      if (!isStudyPage) {
        row.textContent = "👁 Tự đếm khi vào trang học phần (nhắc mỗi 30p)";
      } else if (!eyeCare.enabled) {
        row.textContent = "👁 Nhắc nghỉ mắt 30p: đang tắt";
      } else {
        row.textContent = "👁 Nhắc nghỉ mắt 30p: còn " + fmtMMSS(eyeCareRemainingSec()) + " · Đã nghỉ: " + eyeCare.breaksTaken + " lần";
      }
    }
  }

  function showEyeCareModal() {
    var ov = document.getElementById("ndt-eyecare-overlay");
    if (!ov) return false;
    stopEyeRestCountdown();
    var cdEl = document.getElementById("ndt-eyecare-countdown");
    if (cdEl) cdEl.textContent = "Nhìn xa 6 mét, chớp mắt nhẹ và vươn vai đi lại quanh phòng nhé!";
    var restBtn = document.getElementById("ndt-eyecare-rest-btn");
    if (restBtn) {
      restBtn.disabled = false;
      restBtn.textContent = "🚶 Nghỉ mắt 30 giây cùng Thịnh";
    }
    try { audioEngine.playChime(); } catch (_e) {}
    ov.classList.add("open");
    return true;
  }

  function hideEyeCareModal() {
    stopEyeRestCountdown();
    var ov = document.getElementById("ndt-eyecare-overlay");
    if (ov) ov.classList.remove("open");
  }

  function resetEyeCare(incrementBreak) {
    eyeCare.day = todayStr();
    eyeCare.elapsedSec = 0;
    eyeCare.targetSec = EYECARE_INTERVAL_SEC;
    if (incrementBreak) eyeCare.breaksTaken = (Number(eyeCare.breaksTaken) || 0) + 1;
    saveEyeCare();
    renderEyeCareUi();
  }

  function snoozeEyeCare() {
    eyeCare.day = todayStr();
    eyeCare.elapsedSec = 0;
    eyeCare.targetSec = EYECARE_SNOOZE_SEC;
    saveEyeCare();
    hideEyeCareModal();
    renderEyeCareUi();
    showPeeker("⏰ Thịnh sẽ nhắc lại sau 5 phút nữa — nhớ nghỉ mắt kẻo cận nha!", 3600);
  }

  function startEyeRestCountdown() {
    stopEyeRestCountdown();
    eyeRestLeft = EYECARE_REST_SEC;
    var restBtn = document.getElementById("ndt-eyecare-rest-btn");
    var cdEl = document.getElementById("ndt-eyecare-countdown");
    if (restBtn) { restBtn.disabled = true; restBtn.textContent = "⏳ Đang nghỉ mắt... (" + eyeRestLeft + "s)"; }
    if (cdEl) cdEl.textContent = "Đứng dậy vươn vai, nhìn ra xa ngoài cửa sổ: còn " + eyeRestLeft + " giây...";
    eyeRestTimer = setInterval(function () {
      eyeRestLeft -= 1;
      if (eyeRestLeft <= 0) {
        stopEyeRestCountdown();
        hideEyeCareModal();
        resetEyeCare(true);
        try { audioEngine.playChime(); } catch (_e) {}
        showPeeker("💚 Tuyệt vời! Mắt đã được thư giãn rồi, tiếp tục học cùng Thịnh nhé!", 4500);
        return;
      }
      if (restBtn) restBtn.textContent = "⏳ Đang nghỉ mắt... (" + eyeRestLeft + "s)";
      if (cdEl) cdEl.textContent = "Đứng dậy vươn vai, nhìn ra xa ngoài cửa sổ: còn " + eyeRestLeft + " giây...";
    }, 1000);
  }

  var SHARED = getSharedBase();
  var MASCOT = {
    study: SHARED + "mascot/ndt-study.webp?v=202612pomo1",
    plead: SHARED + "mascot/ndt-plead.webp?v=202612pomo1",
    cheer: SHARED + "mascot/ndt-cheer.webp?v=202612pomo1"
  };

  // 24 adorable Vietnamese stay-and-study retention pleas
  var STAY_PLEAS = [
    "Ơ kìa, mới đưa chuột lên góc trên thôi mà tim Thịnh đã hẫng một nhịp rồi đó! Ở lại học thêm 5 phút đi mà~ 🥺",
    "Khoan đã bạn ơi! Thịnh đang pha trà nóng mở nhạc mưa lofi sẵn rồi, ở lại ôn nốt vài câu cho ấm lòng nha! 🌧️🍵",
    "Bạn rời đi là Thịnh ngồi nghe tiếng mưa một mình buồn thiu luôn á... Bấm ở lại học cùng Thịnh đi mà! ☔🥺",
    "Chạy đi đâu đó? Đề thi cuối kỳ đang đứng ngoài cửa vẫy tay gọi kìa, nán lại làm thêm 5 câu cho chắc điểm 9+ nào! 📚✨",
    "Hứa luôn: học trọn 1 phiên Pomodoro với Thịnh thôi rồi Thịnh cho đi uống trà sữa liền nha! 🧋🍅",
    "Top 1 bảng Chăm Học nhận gói tài liệu FREE vĩnh viễn đang nhìn bạn đắm đuối đó, đừng bỏ dở giữa chừng nha! 🏆",
    "Nghe nói ai ở lại học thêm 5 phút tối nay đi thi trúng tủ 100% đó, tin Thịnh một lần đi~ ✨📖",
    "Đừng bấm dấu X mà... góc đó lạnh lẽo lắm, ở đây có nhạc mưa rơi êm dịu với Thịnh nè! 🎧🌧️",
    "Nếu bạn thoát trang bây giờ là tên bạn có nguy cơ bị điểm danh vào Hội Ngủ Đông đó nha, hihi! Ở lại học tiếp đi~ 😴➡️🔥",
    "Chỉ thêm 3 phút nữa thôi! Kiến thức đang chui vào đầu êm ru rồi, đừng cắt ngang mạch tập trung uổng lắm! 🧠💫",
    "Thịnh năn nỉ đó 🥺 Nán lại làm thêm 1 lượt câu hỏi nữa rồi nghỉ cũng chưa muộn mà!",
    "Đôi kính của Thịnh vừa mờ đi vì thấy bạn định rời đi đó... Ở lại bật nhạc piano êm êm học tiếp cùng mình nha! 👓🎹",
    "Người yêu cũ có thể quên nhưng kiến thức hôm nay ôn xong là điểm cao mãi bên bạn! Ở lại thêm xíu đi nè~ 💯",
    "Mưa ngoài trời rơi tí tách, còn trong web có Thịnh ngồi canh giờ Pomodoro cho bạn nè. Đừng bỏ Thịnh bơ vơ nha! 🌧️🍅",
    "Chớp mắt cái là tới ngày thi rồi đó bạn ơi! Học cùng Thịnh thêm 10 phút hôm nay để mai khỏi thức trắng đêm nha! 🌙📘",
    "Bạn ơi, còn bao nhiêu câu tủ hay ho đang đợi phía sau kìa! Ở lại khám phá thêm vài câu với Thịnh đi~ 🎯",
    "Thịnh đã bật sẵn chế độ chăm học cực chill rồi, bạn chỉ việc ngồi yên bấm tiếp thôi! Đừng đi mà~ 🥺💚",
    "Một phiên Pomodoro ngắn 15 phút thôi cũng đủ giúp bạn vượt mấy đối thủ trên bảng xếp hạng tháng rồi đó! 🚀",
    "Đừng để cuốn vở đóng bụi bạn ơi! Ở lại nghe nhạc lofi mưa rơi với Thịnh thêm chút xíu nữa nha~ 🎧☔",
    "Ơ sao định chuồn êm thế? Thịnh thấy hết rồi nha! Ở lại làm thêm vài câu thưởng bản thân đi nào~ 👀✨",
    "Mỗi câu bạn ôn thêm hôm nay là bớt một nỗi lo trong phòng thi đó! Ở lại với Thịnh thêm 5 phút nha! 💪📚",
    "Thịnh giữ sẵn một góc bàn học ấm áp, đèn vàng và tiếng mưa rơi cho bạn nè — đừng tắt tab vội nhé! 🕯️🌧️",
    "Bạn định bỏ đi thật hả? Nhìn đôi mắt long lanh sau cặp kính này đi... ở lại học cùng Thịnh thêm xíu nha! 🥺👓",
    "Đi đâu mà vội mà vàng, dừng chân ở lại học cùng Thịnh sang trang điểm 10! Ở lại nhé bạn ơi~ 🌟🍅"
  ];

  var TAB_AWAY_TITLES = [
    "🥺 Đừng bỏ Thịnh ở lại một mình...",
    "☔ Nhạc mưa vẫn chờ bạn học tiếp nè!",
    "📚 Quay lại ôn nốt vài câu với Thịnh đi mà~",
    "🍅 Thịnh đang giữ giờ Pomodoro cho bạn đó!"
  ];

  var FOCUS_LINES = [
    "Thịnh đang ngồi học cùng bạn nè, cố gắng tập trung nhé! 🎧",
    "Tiếng mưa êm quá ha~ Cứ từ từ làm từng câu một nha! 🌧️",
    "Bạn học chăm thế này chắc chắn thi điểm cao chót vót luôn! ✨",
    "Hít sâu, giữ nhịp tập trung — sắp xong phiên Pomodoro rồi! 🍅",
    "Thịnh vẫn ở đây canh giờ cho bạn, cứ yên tâm ôn bài nhé! 📚"
  ];

  var BREAK_LINES = [
    "Giỏi quá trời luôn! Uống ngụm nước, vươn vai nghỉ xíu nha~ 🍵✨",
    "Hoàn thành xuất sắc! Nghỉ ngơi vài phút rồi chiến tiếp nhé! 🎉",
    "Mắt nghỉ ngơi xíu nha bạn ơi, Thịnh pha trà đợi bạn quay lại! 🧋"
  ];

  var IDLE_LINES = [
    "Bấm Bắt đầu để Thịnh bật nhạc mưa êm & canh giờ học cùng bạn nhé! 🌧️",
    "Chọn 25p chuẩn Pomodoro hoặc 15p ôn nhanh, thích nhạc nào gắn link luôn! 🎧",
    "Học 1 phiên tập trung bằng 2 tiếng học lướt đó — bấm bắt đầu cùng Thịnh nha! 🍅"
  ];

  function todayStr() {
    if (window.KETAuth && typeof window.KETAuth.getTodayKey === "function") {
      return window.KETAuth.getTodayKey();
    }
    var d = new Date(Date.now() + 7 * 3600000);
    return d.getUTCFullYear() + "-" + String(d.getUTCMonth() + 1).padStart(2, "0") + "-" + String(d.getUTCDate()).padStart(2, "0");
  }

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtMMSS(sec) {
    var s = Math.max(0, Math.ceil(Number(sec) || 0));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
  }

  // ===== Multi-Platform Music Link Parser (Strict HTTPS & Allowlisted Embeds) =====
  function parseMusicLink(rawUrl, customTitle) {
    var trimmed = String(rawUrl || "").trim();
    if (!trimmed) return { ok: false, error: "Hãy dán link bài nhạc hoặc playlist trước." };
    if (!/^https:\/\//i.test(trimmed)) {
      if (/^[a-z0-9.-]+\.[a-z]{2,}\//i.test(trimmed)) trimmed = "https://" + trimmed;
      else return { ok: false, error: "Link nhạc phải bắt đầu bằng https:// (không chấp nhận link không an toàn)." };
    }
    var u;
    try {
      u = new URL(trimmed);
    } catch (_e) {
      return { ok: false, error: "Đường dẫn link nhạc không hợp lệ." };
    }
    if (u.protocol !== "https:") return { ok: false, error: "Chỉ hỗ trợ link nhạc https:// an toàn." };

    var host = u.hostname.toLowerCase().replace(/^www\./, "");
    var pathname = u.pathname || "/";
    var titleClean = String(customTitle || "").trim().slice(0, 70);

    // 1. Direct Audio File (.mp3, .wav, .ogg, .m4a, .aac, .flac, .opus)
    if (/\.(mp3|wav|ogg|m4a|aac|flac|opus)(\?.*)?$/i.test(pathname)) {
      var fileLabel = decodeURIComponent(pathname.split("/").pop() || "Nhạc trực tiếp").replace(/\.[^.]+$/, "").slice(0, 48);
      return {
        ok: true,
        kind: "audio",
        platform: "🎵 Audio",
        title: titleClean || fileLabel || "Nhạc trực tiếp",
        sourceUrl: trimmed,
        embedUrl: trimmed
      };
    }

    // 2. YouTube / YouTube Music
    if (host === "youtube.com" || host === "m.youtube.com" || host === "music.youtube.com" || host === "youtu.be") {
      var vid = "";
      var listId = u.searchParams.get("list") || "";
      if (host === "youtu.be") {
        vid = pathname.replace(/^\/+/, "").split("/")[0] || "";
      } else if (pathname === "/watch") {
        vid = u.searchParams.get("v") || "";
      } else {
        var ym = /^\/(shorts|embed|live)\/([A-Za-z0-9_-]{6,20})/.exec(pathname);
        if (ym) vid = ym[2];
      }
      vid = /^[A-Za-z0-9_-]{6,20}$/.test(vid) ? vid : "";
      listId = /^[A-Za-z0-9_-]{6,64}$/.test(listId) ? listId : "";
      var isYtMusic = host === "music.youtube.com";
      if (vid) {
        var ytEmbed = "https://www.youtube-nocookie.com/embed/" + vid + "?autoplay=1&rel=0&modestbranding=1" + (listId ? "&list=" + encodeURIComponent(listId) : "");
        return {
          ok: true,
          kind: "iframe",
          height: 158,
          platform: isYtMusic ? "🎵 YT Music" : "▶ YouTube",
          title: titleClean || (isYtMusic ? "YouTube Music · " + vid : "YouTube · " + vid),
          sourceUrl: trimmed,
          embedUrl: ytEmbed
        };
      }
      if (listId) {
        return {
          ok: true,
          kind: "iframe",
          height: 158,
          platform: isYtMusic ? "🎵 YT Music" : "▶ YouTube",
          title: titleClean || "Playlist YouTube",
          sourceUrl: trimmed,
          embedUrl: "https://www.youtube-nocookie.com/embed/videoseries?list=" + encodeURIComponent(listId) + "&autoplay=1&rel=0"
        };
      }
      return { ok: false, error: "Link YouTube chưa có mã video (v=...) hoặc playlist (list=...)." };
    }

    // 3. Spotify
    if (host === "open.spotify.com") {
      var spClean = pathname.replace(/^\/intl-[a-z-]+/i, "");
      var sm = /^\/(track|playlist|album|episode|show)\/([A-Za-z0-9]{10,40})/.exec(spClean);
      if (sm) {
        return {
          ok: true,
          kind: "iframe",
          height: sm[1] === "track" || sm[1] === "episode" ? 152 : 200,
          platform: "🟢 Spotify",
          title: titleClean || ("Spotify " + sm[1] + " · " + sm[2].slice(0, 8)),
          sourceUrl: trimmed,
          embedUrl: "https://open.spotify.com/embed/" + sm[1] + "/" + sm[2] + "?utm_source=generator&theme=0"
        };
      }
      return { ok: false, error: "Link Spotify cần có dạng open.spotify.com/track/... hoặc /playlist/..." };
    }

    // 4. SoundCloud
    if (host === "soundcloud.com" || host === "m.soundcloud.com") {
      var scName = decodeURIComponent(pathname.replace(/^\/+|\/+$/g, "").split("/").slice(-1)[0] || "SoundCloud").replace(/[-_]+/g, " ").slice(0, 46);
      return {
        ok: true,
        kind: "iframe",
        height: 140,
        platform: "🟠 SoundCloud",
        title: titleClean || scName || "SoundCloud",
        sourceUrl: trimmed,
        embedUrl: "https://w.soundcloud.com/player/?url=" + encodeURIComponent(trimmed) + "&color=%23004646&auto_play=true&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false"
      };
    }

    // 5. Apple Music
    if (host === "music.apple.com") {
      return {
        ok: true,
        kind: "iframe",
        height: 175,
        platform: "🍎 Apple Music",
        title: titleClean || "Apple Music",
        sourceUrl: trimmed,
        embedUrl: "https://embed.music.apple.com" + pathname + (u.search || "")
      };
    }

    // 6. Mixcloud
    if (host === "mixcloud.com") {
      return {
        ok: true,
        kind: "iframe",
        height: 120,
        platform: "☁️ Mixcloud",
        title: titleClean || "Mixcloud Mix",
        sourceUrl: trimmed,
        embedUrl: "https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&mini=1&autoplay=1&feed=" + encodeURIComponent(pathname)
      };
    }

    // 7. Other Platforms (Zing MP3, NhacCuaTui, TikTok, Bilibili, etc. -> mini popup player!)
    var pBadge = "🔗 Nhạc ngoài";
    if (host.indexOf("zingmp3") >= 0) pBadge = "💜 Zing MP3";
    else if (host.indexOf("nhaccuatui") >= 0) pBadge = "🔵 NCT";
    else if (host.indexOf("tiktok") >= 0) pBadge = "🎵 TikTok";
    else if (host.indexOf("bilibili") >= 0) pBadge = "📺 Bilibili";
    return {
      ok: true,
      kind: "popup",
      platform: pBadge,
      title: titleClean || (host + pathname).slice(0, 44),
      sourceUrl: trimmed,
      embedUrl: ""
    };
  }

  // ===== Ultra-Smooth Web Audio Soundscape Engine (Rain, Lo-Fi Rain, Soft Piano, Bell) =====
  var audioEngine = (function () {
    var ctx = null;
    var masterGain = null;
    var rainNode = null;
    var rainGain = null;
    var dropletTimer = null;
    var musicTimer = null;
    var isPlaying = false;
    var activeMode = "rain";
    var volume = 0.45;
    var rainBuffer = null;
    var chordIdx = 0;
    var pianoStep = 0;

    function ensureCtx() {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) {
        ctx = new AC();
        masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
        masterGain.connect(ctx.destination);
      }
      if (ctx.state === "suspended") {
        ctx.resume().catch(function () {});
      }
      return ctx;
    }

    // Seamless pink/brown warm noise buffer (6s with wrap crossfade — zero click, zero harsh hiss)
    function getRainBuffer(ac) {
      if (rainBuffer && rainBuffer.sampleRate === ac.sampleRate) return rainBuffer;
      var sr = ac.sampleRate;
      var len = sr * 6;
      var buf = ac.createBuffer(2, len, sr);
      for (var ch = 0; ch < 2; ch++) {
        var data = buf.getChannelData(ch);
        var b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        var last = 0;
        for (var i = 0; i < len; i++) {
          var white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          var pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.05;
          b6 = white * 0.115926;
          // Gentle warm brown smoothing
          last = last * 0.82 + pink * 0.18;
          data[i] = last * 1.8;
        }
        // Smooth loop boundary crossfade (last 0.15s blended into first 0.15s)
        var xf = Math.floor(sr * 0.15);
        for (var k = 0; k < xf; k++) {
          var t = k / xf;
          data[k] = data[k] * t + data[len - xf + k] * (1 - t);
        }
      }
      rainBuffer = buf;
      return buf;
    }

    function stopRainBed() {
      if (dropletTimer) { clearTimeout(dropletTimer); dropletTimer = null; }
      if (rainNode) {
        try { rainNode.stop(); rainNode.disconnect(); } catch (_e) {}
        rainNode = null;
      }
      if (rainGain) {
        try { rainGain.disconnect(); } catch (_e) {}
        rainGain = null;
      }
    }

    function startRainBed(levelMultiplier) {
      var ac = ensureCtx();
      if (!ac) return;
      stopRainBed();

      var src = ac.createBufferSource();
      src.buffer = getRainBuffer(ac);
      src.loop = true;

      // Dual warm filters: deep roof hum + gentle raindrop window shimmer (cuts all sharp hiss)
      var warmLow = ac.createBiquadFilter();
      warmLow.type = "lowpass";
      warmLow.frequency.setValueAtTime(380, ac.currentTime);
      warmLow.Q.setValueAtTime(0.6, ac.currentTime);

      var softMid = ac.createBiquadFilter();
      softMid.type = "bandpass";
      softMid.frequency.setValueAtTime(1050, ac.currentTime);
      softMid.Q.setValueAtTime(0.55, ac.currentTime);

      var lowGain = ac.createGain();
      lowGain.gain.setValueAtTime(0.85, ac.currentTime);
      var midGain = ac.createGain();
      midGain.gain.setValueAtTime(0.32, ac.currentTime);

      // Slow breathing LFO on rain patter so it feels alive & natural
      var lfo = ac.createOscillator();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(0.075, ac.currentTime);
      var lfoGain = ac.createGain();
      lfoGain.gain.setValueAtTime(0.08, ac.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(midGain.gain);
      lfo.start();

      var bus = ac.createGain();
      bus.gain.setValueAtTime(levelMultiplier || 1, ac.currentTime);

      src.connect(warmLow);
      warmLow.connect(lowGain);
      lowGain.connect(bus);

      src.connect(softMid);
      softMid.connect(midGain);
      midGain.connect(bus);

      bus.connect(masterGain);
      src.start();

      rainNode = {
        stop: function () {
          try { src.stop(); } catch (_e) {}
          try { lfo.stop(); } catch (_e) {}
        },
        disconnect: function () {
          try { src.disconnect(); lfo.disconnect(); warmLow.disconnect(); softMid.disconnect(); bus.disconnect(); } catch (_e) {}
        }
      };
      rainGain = bus;

      // Tiny soft muffled water droplets
      function scheduleDroplet() {
        if (!isPlaying || !rainGain) return;
        var wait = 900 + Math.random() * 2400;
        dropletTimer = setTimeout(function () {
          if (!isPlaying || !ctx || !rainGain) return;
          try {
            var now = ctx.currentTime;
            var osc = ctx.createOscillator();
            var dg = ctx.createGain();
            var f = 780 + Math.random() * 640;
            osc.type = "sine";
            osc.frequency.setValueAtTime(f, now);
            osc.frequency.exponentialRampToValueAtTime(f * 1.24, now + 0.045);
            dg.gain.setValueAtTime(0.0001, now);
            dg.gain.linearRampToValueAtTime(0.014 * (levelMultiplier || 1), now + 0.008);
            dg.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
            osc.connect(dg);
            dg.connect(masterGain);
            osc.start(now);
            osc.stop(now + 0.09);
          } catch (_e) {}
          scheduleDroplet();
        }, wait);
      }
      scheduleDroplet();
    }

    function playWarmNote(freq, startTime, duration, peakGain, cutoffHz, type) {
      if (!ctx || !masterGain) return;
      var osc = ctx.createOscillator();
      var filt = ctx.createBiquadFilter();
      var g = ctx.createGain();
      osc.type = type || "triangle";
      osc.frequency.setValueAtTime(freq, startTime);
      filt.type = "lowpass";
      filt.frequency.setValueAtTime(cutoffHz || 880, startTime);
      filt.frequency.exponentialRampToValueAtTime(Math.max(240, (cutoffHz || 880) * 0.45), startTime + duration);
      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(peakGain, startTime + 0.09);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
      osc.connect(filt);
      filt.connect(g);
      g.connect(masterGain);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.05);
    }

    function startLofiLoop() {
      var chords = [
        [174.61, 220.00, 261.63, 329.63], // Fmaj7
        [164.81, 196.00, 246.94, 293.66], // Em7
        [146.83, 220.00, 261.63, 329.63], // Dm9
        [130.81, 196.00, 246.94, 329.63]  // Cmaj7
      ];
      function tick() {
        if (!isPlaying || activeMode !== "lofi" || !ctx) return;
        var now = ctx.currentTime + 0.05;
        var ch = chords[chordIdx % chords.length];
        chordIdx += 1;
        ch.forEach(function (f, idx) {
          playWarmNote(f, now + idx * 0.055, 3.2, 0.055, 760, idx === 0 ? "sine" : "triangle");
        });
        // Subtle dreamy top Rhodes bell note
        var topNote = ch[ch.length - 1] * (chordIdx % 2 === 0 ? 2 : 1.5);
        playWarmNote(topNote, now + 1.45, 1.8, 0.024, 920, "sine");
        musicTimer = setTimeout(tick, 3400);
      }
      tick();
    }

    function startPianoLoop() {
      // Gentle felt-piano arpeggios in C major / A minor pentatonic
      var motifs = [
        [261.63, 329.63, 392.00, 493.88, 523.25, 392.00], // Cmaj7
        [220.00, 261.63, 329.63, 392.00, 440.00, 329.63], // Am7
        [174.61, 220.00, 261.63, 329.63, 392.00, 329.63], // Fmaj9
        [196.00, 246.94, 293.66, 392.00, 440.00, 392.00]  // G6
      ];
      function tick() {
        if (!isPlaying || activeMode !== "piano" || !ctx) return;
        var now = ctx.currentTime + 0.04;
        var bar = motifs[Math.floor(pianoStep / 6) % motifs.length];
        var noteIdx = pianoStep % 6;
        var freq = bar[noteIdx];
        if (noteIdx === 0) {
          // Soft bass root
          playWarmNote(freq / 2, now, 3.6, 0.06, 520, "sine");
        }
        playWarmNote(freq, now, 2.2, 0.052 + (noteIdx === 4 ? 0.01 : 0), 1080, "triangle");
        pianoStep += 1;
        musicTimer = setTimeout(tick, noteIdx === 5 ? 920 : 660);
      }
      tick();
    }

    function stopAllMusicTimers() {
      if (musicTimer) { clearTimeout(musicTimer); musicTimer = null; }
    }

    function start(mode, vol, mixRainUnderCustom) {
      activeMode = mode || "rain";
      volume = typeof vol === "number" ? Math.max(0, Math.min(1, vol)) : volume;
      var ac = ensureCtx();
      if (!ac) return;
      stopAllMusicTimers();
      stopRainBed();

      var shouldPlayWebAudio = activeMode === "rain" || activeMode === "lofi" || activeMode === "piano" || (activeMode === "custom" && mixRainUnderCustom);
      if (!shouldPlayWebAudio) {
        isPlaying = false;
        masterGain.gain.cancelScheduledValues(ac.currentTime);
        masterGain.gain.setTargetAtTime(0.0001, ac.currentTime, 0.15);
        return;
      }

      isPlaying = true;
      masterGain.gain.cancelScheduledValues(ac.currentTime);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), ac.currentTime);
      masterGain.gain.linearRampToValueAtTime(Math.max(0.001, volume), ac.currentTime + 0.65);

      if (activeMode === "rain") {
        startRainBed(1.0);
      } else if (activeMode === "lofi") {
        startRainBed(0.62);
        startLofiLoop();
      } else if (activeMode === "piano") {
        startRainBed(0.16); // feather-soft room warmth
        startPianoLoop();
      } else if (activeMode === "custom" && mixRainUnderCustom) {
        startRainBed(0.42);
      }
    }

    function stop() {
      isPlaying = false;
      stopAllMusicTimers();
      if (ctx && masterGain) {
        masterGain.gain.cancelScheduledValues(ctx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
      }
      setTimeout(function () {
        if (!isPlaying) stopRainBed();
      }, 380);
    }

    function setVolume(vol) {
      volume = Math.max(0, Math.min(1, Number(vol) || 0));
      if (ctx && masterGain && isPlaying) {
        masterGain.gain.cancelScheduledValues(ctx.currentTime);
        masterGain.gain.setTargetAtTime(Math.max(0.0001, volume), ctx.currentTime, 0.08);
      }
    }

    function playChime() {
      var ac = ensureCtx();
      if (!ac) return;
      var now = ac.currentTime + 0.04;
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
        var osc = ac.createOscillator();
        var g = ac.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now + i * 0.16);
        g.gain.setValueAtTime(0.0001, now + i * 0.16);
        g.gain.linearRampToValueAtTime(0.11, now + i * 0.16 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.16 + 1.1);
        osc.connect(g);
        g.connect(ac.destination);
        osc.start(now + i * 0.16);
        osc.stop(now + i * 0.16 + 1.2);
      });
    }

    return {
      start: start,
      stop: stop,
      setVolume: setVolume,
      playChime: playChime,
      isPlaying: function () { return isPlaying; }
    };
  })();

  // ===== Persistent State =====
  function loadState() {
    var def = {
      mode: "focus",       // focus | break
      totalSec: 25 * 60,
      remainingSec: 25 * 60,
      endAt: 0,
      running: false,
      soundMode: "rain",   // rain | lofi | piano | custom
      volume: 45,
      autoMusic: true,
      mixRain: false,
      musicActive: false,
      completedToday: 0,
      completedDay: todayStr(),
      activeTrackId: "",
      panelOpen: false
    };
    try {
      var raw = JSON.parse(localStorage.getItem(STATE_KEY) || "null");
      if (!raw || typeof raw !== "object") return def;
      var s = Object.assign({}, def, raw);
      if (s.completedDay !== todayStr()) {
        s.completedDay = todayStr();
        s.completedToday = 0;
      }
      if (s.running && Number(s.endAt) > Date.now()) {
        s.remainingSec = Math.ceil((Number(s.endAt) - Date.now()) / 1000);
      } else if (s.running && Number(s.endAt) > 0 && Number(s.endAt) <= Date.now()) {
        s.running = false;
        s.endAt = 0;
        s.remainingSec = s.totalSec;
      }
      // Browser autoplay policy requires gesture on fresh page load for Web Audio
      s.musicActive = false;
      return s;
    } catch (_e) {
      return def;
    }
  }

  function saveState(s) {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify({
        mode: s.mode,
        totalSec: s.totalSec,
        remainingSec: s.remainingSec,
        endAt: s.endAt,
        running: s.running,
        soundMode: s.soundMode,
        volume: s.volume,
        autoMusic: s.autoMusic,
        mixRain: s.mixRain,
        completedToday: s.completedToday,
        completedDay: s.completedDay,
        activeTrackId: s.activeTrackId,
        panelOpen: s.panelOpen
      }));
    } catch (_e) {}
  }

  function loadPlaylist() {
    try {
      var arr = JSON.parse(localStorage.getItem(PLAYLIST_KEY) || "[]");
      return Array.isArray(arr) ? arr.filter(function (x) { return x && x.id && x.sourceUrl; }).slice(0, 30) : [];
    } catch (_e) {
      return [];
    }
  }

  function savePlaylist(list) {
    try { localStorage.setItem(PLAYLIST_KEY, JSON.stringify(list.slice(0, 30))); } catch (_e) {}
  }

  var state = loadState();
  var playlist = loadPlaylist();
  var lastPleaIdx = -1;
  var speechIdx = 0;
  var origTitle = document.title;
  var awayTitleTimer = null;
  var awayTitleTick = 0;
  var peekerTimer = null;
  var tickInterval = null;
  var currentEmbedId = "";

  function pickNextPlea() {
    var idx = Math.floor(Math.random() * STAY_PLEAS.length);
    if (idx === lastPleaIdx) idx = (idx + 1) % STAY_PLEAS.length;
    lastPleaIdx = idx;
    var base = STAY_PLEAS[idx];
    if (state.running && state.remainingSec > 10) {
      return base + " (Phiên tập trung còn " + fmtMMSS(state.remainingSec) + " nữa thôi!)";
    }
    return base;
  }

  function pickMascotUrl() {
    if (state.mode === "break") return MASCOT.cheer;
    return MASCOT.study;
  }

  function currentSpeech() {
    if (state.mode === "break") return BREAK_LINES[speechIdx % BREAK_LINES.length];
    if (state.running) return FOCUS_LINES[speechIdx % FOCUS_LINES.length];
    return IDLE_LINES[speechIdx % IDLE_LINES.length];
  }

  function showPeeker(msg, ms) {
    var el = document.getElementById("ndt-peeker-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    if (peekerTimer) clearTimeout(peekerTimer);
    peekerTimer = setTimeout(function () {
      el.classList.remove("show");
    }, ms || 4200);
  }

  function syncAudioPlayback(forceStart) {
    var shouldRun = forceStart || state.musicActive;
    if (!shouldRun) {
      audioEngine.stop();
      return;
    }
    state.musicActive = true;
    audioEngine.start(state.soundMode, state.volume / 100, state.mixRain);
    var au = document.getElementById("ndt-native-audio");
    if (au) au.volume = Math.max(0, Math.min(1, state.volume / 100));
  }

  function renderEmbedPlayer() {
    var wrap = document.getElementById("ndt-embed-wrap");
    if (!wrap) return;
    if (state.soundMode !== "custom") {
      wrap.innerHTML = "";
      wrap.style.display = "none";
      currentEmbedId = "";
      return;
    }
    var track = playlist.find(function (t) { return t.id === state.activeTrackId; }) || playlist[0] || null;
    if (!track) {
      wrap.innerHTML = "";
      wrap.style.display = "none";
      currentEmbedId = "";
      return;
    }
    state.activeTrackId = track.id;
    if (currentEmbedId === track.id && wrap.childElementCount > 0) {
      wrap.style.display = "block";
      return;
    }
    currentEmbedId = track.id;
    wrap.style.display = "block";

    if (track.kind === "audio") {
      wrap.innerHTML = '<audio id="ndt-native-audio" controls autoplay loop src="' + esc(track.embedUrl) + '"></audio>';
      var au = document.getElementById("ndt-native-audio");
      if (au) au.volume = Math.max(0, Math.min(1, state.volume / 100));
    } else if (track.kind === "iframe") {
      var h = Number(track.height) || 158;
      wrap.innerHTML =
        '<iframe src="' + esc(track.embedUrl) + '" height="' + h + '" title="' + esc(track.title) + '"' +
        ' allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"' +
        ' referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    } else {
      wrap.innerHTML =
        '<div style="padding:0.65rem 0.75rem;color:#E2E8F0;font-size:0.75rem;display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
          '<span>' + esc(track.platform) + ' · ' + esc(track.title) + '</span>' +
          '<button type="button" class="ndt-icon-btn" id="ndt-open-popup-track">↗ Mở nghe</button>' +
        '</div>';
      var popBtn = document.getElementById("ndt-open-popup-track");
      if (popBtn) {
        popBtn.addEventListener("click", function () {
          window.open(track.sourceUrl, "ndt_music_pop", "width=460,height=640,noopener,noreferrer");
        });
      }
    }
  }

  function renderPlaylist() {
    var listEl = document.getElementById("ndt-playlist");
    if (!listEl) return;
    if (!playlist.length) {
      listEl.innerHTML = "";
      return;
    }
    listEl.innerHTML = playlist.map(function (t) {
      var playing = state.soundMode === "custom" && state.activeTrackId === t.id;
      return (
        '<li class="ndt-pl-item' + (playing ? " playing" : "") + '">' +
          '<span class="ndt-pl-badge">' + esc(t.platform) + "</span>" +
          '<span class="ndt-pl-name" title="' + esc(t.title) + '">' + esc(t.title) + "</span>" +
          '<button type="button" class="ndt-pl-btn" data-pl-play="' + esc(t.id) + '" title="Phát bài này">' + (playing ? "🔊" : "▶") + "</button>" +
          '<button type="button" class="ndt-pl-btn" data-pl-del="' + esc(t.id) + '" title="Xóa bài">✕</button>' +
        "</li>"
      );
    }).join("");

    listEl.querySelectorAll("[data-pl-play]").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-pl-play");
        var tr = playlist.find(function (x) { return x.id === id; });
        if (!tr) return;
        state.soundMode = "custom";
        state.activeTrackId = tr.id;
        currentEmbedId = "";
        saveState(state);
        if (tr.kind === "popup") {
          window.open(tr.sourceUrl, "ndt_music_pop", "width=460,height=640,noopener,noreferrer");
        }
        syncAudioPlayback(true);
        renderAllUi();
      });
    });

    listEl.querySelectorAll("[data-pl-del]").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-pl-del");
        playlist = playlist.filter(function (x) { return x.id !== id; });
        savePlaylist(playlist);
        if (state.activeTrackId === id) {
          state.activeTrackId = playlist[0] ? playlist[0].id : "";
          currentEmbedId = "";
        }
        saveState(state);
        renderAllUi();
      });
    });
  }

  function renderAllUi() {
    var timeTxt = fmtMMSS(state.remainingSec);
    var mascotUrl = pickMascotUrl();

    var dockBtn = document.getElementById("ndt-dock-btn");
    var dockAva = document.getElementById("ndt-dock-ava");
    var dockTime = document.getElementById("ndt-dock-time");
    var dockSub = document.getElementById("ndt-dock-sub");
    if (dockBtn) dockBtn.classList.toggle("running", state.running);
    if (dockAva && dockAva.getAttribute("src") !== mascotUrl) dockAva.setAttribute("src", mascotUrl);
    if (dockTime) dockTime.textContent = timeTxt;
    if (dockSub) {
      var sndTag = state.musicActive
        ? (state.soundMode === "rain" ? "🌧️ Mưa" : state.soundMode === "lofi" ? "🎧 Lo-Fi" : state.soundMode === "piano" ? "🎹 Piano" : "🔗 Nhạc")
        : (state.running ? (state.mode === "break" ? "☕ Nghỉ" : "🍅 Tập trung") : "Pomodoro NDT");
      dockSub.textContent = sndTag;
    }

    var panel = document.getElementById("ndt-pomo-panel");
    if (panel) panel.classList.toggle("open", Boolean(state.panelOpen));

    var ringWrap = document.getElementById("ndt-ring-wrap");
    var ringFg = document.getElementById("ndt-ring-fg");
    var chibiImg = document.getElementById("ndt-chibi-img");
    if (ringWrap) {
      ringWrap.classList.toggle("running", state.running);
      ringWrap.classList.toggle("is-break", state.mode === "break");
    }
    if (ringFg) {
      var frac = state.totalSec > 0 ? (state.remainingSec / state.totalSec) : 1;
      ringFg.style.strokeDasharray = String(RING_CIRC);
      ringFg.style.strokeDashoffset = String(RING_CIRC * (1 - Math.max(0, Math.min(1, frac))));
    }
    if (chibiImg && chibiImg.getAttribute("src") !== mascotUrl) chibiImg.setAttribute("src", mascotUrl);

    var modeBadge = document.getElementById("ndt-mode-badge");
    if (modeBadge) {
      modeBadge.textContent = state.mode === "break" ? "☕ Giờ nghỉ thư giãn" : (state.running ? "🍅 Đang tập trung học" : "✨ Sẵn sàng học cùng Thịnh");
    }
    var clockBig = document.getElementById("ndt-clock-big");
    if (clockBig) clockBig.textContent = timeTxt;
    var speechEl = document.getElementById("ndt-speech");
    if (speechEl) speechEl.textContent = currentSpeech();
    var statEl = document.getElementById("ndt-session-stat");
    if (statEl) statEl.textContent = "🍅 Hoàn thành hôm nay: " + (Number(state.completedToday) || 0) + " phiên";

    var toggleBtn = document.getElementById("ndt-btn-start");
    if (toggleBtn) {
      toggleBtn.classList.toggle("pause", state.running);
      toggleBtn.textContent = state.running ? "⏸ Tạm dừng" : (state.remainingSec < state.totalSec ? "▶ Tiếp tục học" : "▶ Bắt đầu Pomodoro");
    }

    document.querySelectorAll("#ndt-pomo-root [data-pomo-preset]").forEach(function (b) {
      var min = Number(b.getAttribute("data-pomo-min")) || 25;
      var md = b.getAttribute("data-pomo-mode") || "focus";
      b.classList.toggle("active", state.mode === md && state.totalSec === min * 60);
    });

    document.querySelectorAll("#ndt-pomo-root [data-sound-mode]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-sound-mode") === state.soundMode);
    });

    var musicToggle = document.getElementById("ndt-btn-music-toggle");
    if (musicToggle) {
      musicToggle.textContent = state.musicActive ? "🔊 Đang phát · Tắt" : "🔇 Đang tắt · Bật nhạc";
    }
    var volSlider = document.getElementById("ndt-vol-slider");
    var volVal = document.getElementById("ndt-vol-val");
    if (volSlider) volSlider.value = String(state.volume);
    if (volVal) volVal.textContent = state.volume + "%";

    var autoChk = document.getElementById("ndt-chk-auto-music");
    if (autoChk) autoChk.checked = Boolean(state.autoMusic);
    var mixChk = document.getElementById("ndt-chk-mix-rain");
    if (mixChk) mixChk.checked = Boolean(state.mixRain);

    var linkArea = document.getElementById("ndt-link-area");
    if (linkArea) linkArea.style.display = state.soundMode === "custom" ? "flex" : "none";

    renderPlaylist();
    renderEmbedPlayer();
    renderEyeCareUi();
  }

  function startTimer(withMusic) {
    if (state.remainingSec <= 0) state.remainingSec = state.totalSec;
    state.running = true;
    state.endAt = Date.now() + state.remainingSec * 1000;
    speechIdx = (speechIdx + 1) % FOCUS_LINES.length;
    if (withMusic || state.autoMusic) {
      syncAudioPlayback(true);
    }
    saveState(state);
    renderAllUi();
  }

  function pauseTimer() {
    if (state.running && state.endAt > Date.now()) {
      state.remainingSec = Math.ceil((state.endAt - Date.now()) / 1000);
    }
    state.running = false;
    state.endAt = 0;
    saveState(state);
    renderAllUi();
  }

  function resetTimer() {
    state.running = false;
    state.endAt = 0;
    state.remainingSec = state.totalSec;
    saveState(state);
    renderAllUi();
  }

  function setPreset(minutes, mode) {
    var m = Math.max(1, Math.min(120, Math.round(Number(minutes) || 25)));
    state.mode = mode === "break" ? "break" : "focus";
    state.totalSec = m * 60;
    state.remainingSec = m * 60;
    state.running = false;
    state.endAt = 0;
    saveState(state);
    renderAllUi();
  }

  function onSessionComplete() {
    state.running = false;
    state.endAt = 0;
    audioEngine.playChime();
    if (state.mode === "focus") {
      if (state.completedDay !== todayStr()) {
        state.completedDay = todayStr();
        state.completedToday = 0;
      }
      state.completedToday += 1;
      state.mode = "break";
      state.totalSec = 5 * 60;
      state.remainingSec = 5 * 60;
      showPeeker("🎉 Quá đỉnh! Bạn vừa hoàn thành 1 phiên Pomodoro cùng Thịnh! Nghỉ 5 phút uống nước nha~ 🍵", 6500);
    } else {
      state.mode = "focus";
      state.totalSec = 25 * 60;
      state.remainingSec = 25 * 60;
      showPeeker("✨ Hết giờ nghỉ rồi! Quay lại chinh phục thêm 1 phiên Pomodoro cùng Thịnh nhé~ 🍅", 6000);
    }
    saveState(state);
    renderAllUi();
  }

  var eyeCareLastTickMs = Date.now();
  function startClockLoop() {
    if (tickInterval) return;
    eyeCareLastTickMs = Date.now();
    tickInterval = setInterval(function () {
      var now = Date.now();
      var dtSec = Math.min(5, Math.max(0, (now - eyeCareLastTickMs) / 1000));
      eyeCareLastTickMs = now;

      // Eye-care active study clock (runs only on study pages while tab visible)
      if (isStudyPage && eyeCare.enabled && document.visibilityState === "visible") {
        var eyeOv = document.getElementById("ndt-eyecare-overlay");
        var eyeOpen = eyeOv && eyeOv.classList.contains("open");
        var gateOpen = Boolean(document.querySelector(".ka-gate-overlay"));
        if (!eyeOpen && !gateOpen && dtSec > 0) {
          if (eyeCare.day !== todayStr()) {
            eyeCare.day = todayStr();
            eyeCare.elapsedSec = 0;
            eyeCare.targetSec = EYECARE_INTERVAL_SEC;
            eyeCare.breaksTaken = 0;
          }
          var prevWhole = Math.floor(eyeCare.elapsedSec);
          eyeCare.elapsedSec += dtSec;
          var curWhole = Math.floor(eyeCare.elapsedSec);
          if (curWhole !== prevWhole) {
            renderEyeCareUi();
            if (curWhole % 15 === 0) saveEyeCare();
          }
          if (eyeCare.elapsedSec >= (eyeCare.targetSec || EYECARE_INTERVAL_SEC)) {
            eyeCare.elapsedSec = 0;
            eyeCare.targetSec = EYECARE_INTERVAL_SEC;
            saveEyeCare();
            showEyeCareModal();
          }
        }
      }

      if (!state.running) return;
      var rem = Math.ceil((state.endAt - now) / 1000);
      if (rem <= 0) {
        state.remainingSec = 0;
        onSessionComplete();
      } else if (rem !== state.remainingSec) {
        state.remainingSec = rem;
        var dt = document.getElementById("ndt-dock-time");
        var cb = document.getElementById("ndt-clock-big");
        var fg = document.getElementById("ndt-ring-fg");
        var txt = fmtMMSS(rem);
        if (dt) dt.textContent = txt;
        if (cb) cb.textContent = txt;
        if (fg && state.totalSec > 0) {
          fg.style.strokeDashoffset = String(RING_CIRC * (1 - Math.max(0, Math.min(1, rem / state.totalSec))));
        }
        if (rem % 30 === 0) saveState(state);
      }
    }, 500);
  }

  // ===== Adorable Exit-Intent Modal =====
  function showStayModal(manual) {
    var ov = document.getElementById("ndt-stay-overlay");
    if (!ov) return false;
    if (!manual) {
      var shownCnt = Number(sessionStorage.getItem(EXIT_COUNT_KEY) || "0");
      var lastMs = Number(sessionStorage.getItem(EXIT_LAST_KEY) || "0");
      if (shownCnt >= 2) return false;
      if (lastMs && Date.now() - lastMs < 5 * 60000) return false;
      sessionStorage.setItem(EXIT_COUNT_KEY, String(shownCnt + 1));
      sessionStorage.setItem(EXIT_LAST_KEY, String(Date.now()));
    }
    var quoteEl = document.getElementById("ndt-stay-quote");
    if (quoteEl) quoteEl.textContent = pickNextPlea();
    var subBtn = document.getElementById("ndt-stay-pomo-btn");
    if (subBtn) {
      subBtn.textContent = state.running
        ? "🎧 Bật nhạc mưa rơi êm & tiếp tục học"
        : "🌧️ Bật Pomodoro 25p + Nhạc mưa rơi êm";
    }
    ov.classList.add("open");
    return true;
  }

  function hideStayModal() {
    var ov = document.getElementById("ndt-stay-overlay");
    if (ov) ov.classList.remove("open");
  }

  function installExitRetention() {
    // Desktop exit-intent: cursor moves out the top edge (toward tab close / back / URL bar)
    document.addEventListener("mouseout", function (e) {
      if (e.relatedTarget || e.toElement) return;
      if (typeof e.clientY === "number" && e.clientY <= 12) {
        if (document.querySelector(".ka-gate-overlay")) return; // don't interrupt login gate
        showStayModal(false);
      }
    });

    // Cute rotating tab title when switching away, welcome-back bubble on return
    var wasHidden = false;
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        wasHidden = true;
        origTitle = document.title;
        awayTitleTick = 0;
        document.title = TAB_AWAY_TITLES[0];
        if (awayTitleTimer) clearInterval(awayTitleTimer);
        awayTitleTimer = setInterval(function () {
          if (!document.hidden) return;
          awayTitleTick = (awayTitleTick + 1) % TAB_AWAY_TITLES.length;
          document.title = TAB_AWAY_TITLES[awayTitleTick];
        }, 3200);
      } else if (wasHidden) {
        wasHidden = false;
        if (awayTitleTimer) { clearInterval(awayTitleTimer); awayTitleTimer = null; }
        if (origTitle) document.title = origTitle;
        showPeeker("🎉 Aaa bạn quay lại rồi! Thịnh tưởng bạn quên mình luôn chứ~ Học tiếp nhé! 💚", 3800);
      }
    });

    // Gentle browser confirm ONLY if Pomodoro focus session is actively running
    window.addEventListener("beforeunload", function (e) {
      if (state.running && state.mode === "focus") {
        e.preventDefault();
        e.returnValue = "Phiên Pomodoro học cùng Thịnh vẫn đang chạy! Bạn chắc chắn muốn rời trang?";
      }
    });
  }

  function watchGameplayHide() {
    var root = document.getElementById("ndt-pomo-root");
    if (!root) return;
    function syncVis() {
      var fps = document.getElementById("fps-hud");
      var gs = document.getElementById("game-screen");
      var inGame = Boolean((fps && !fps.classList.contains("hidden")) || (gs && !gs.classList.contains("hidden")));
      root.classList.toggle("ndt-hidden-in-game", inGame);
    }
    syncVis();
    var targets = [document.getElementById("fps-hud"), document.getElementById("game-screen")].filter(Boolean);
    if (targets.length && typeof MutationObserver === "function") {
      var obs = new MutationObserver(syncVis);
      targets.forEach(function (t) { obs.observe(t, { attributes: true, attributeFilter: ["class"] }); });
    }
  }

  function mountDom() {
    if (document.getElementById("ndt-pomo-root")) return;

    var root = document.createElement("div");
    root.id = "ndt-pomo-root";
    root.setAttribute("data-allow-select", "1");
    root.innerHTML =
      '<div class="ndt-dock-wrap">' +
        '<div id="ndt-peeker-toast" class="ndt-peeker-toast" role="status" aria-live="polite"></div>' +
        '<section id="ndt-pomo-panel" class="ndt-panel" aria-label="Bộ hẹn giờ Pomodoro & Nhạc học tập cùng Thịnh">' +
          '<div class="ndt-panel-head">' +
            '<div class="ndt-panel-title">🍅 Pomodoro cùng Thịnh</div>' +
            '<div class="ndt-head-actions">' +
              '<button type="button" class="ndt-icon-btn" id="ndt-btn-plea-preview" title="Xem câu níu kéo dễ thương">🥺 Níu kéo</button>' +
              '<button type="button" class="ndt-icon-btn" id="ndt-btn-close-panel" aria-label="Thu gọn">✕</button>' +
            '</div>' +
          '</div>' +
          '<div class="ndt-panel-body">' +
            '<div class="ndt-stage">' +
              '<div id="ndt-ring-wrap" class="ndt-ring-wrap">' +
                '<svg class="ndt-ring-svg" viewBox="0 0 112 112" aria-hidden="true">' +
                  '<circle class="ndt-ring-bg" cx="56" cy="56" r="50"></circle>' +
                  '<circle id="ndt-ring-fg" class="ndt-ring-fg" cx="56" cy="56" r="50"></circle>' +
                '</svg>' +
                '<div class="ndt-chibi-frame"><img id="ndt-chibi-img" class="ndt-chibi-img" src="' + esc(MASCOT.study) + '" alt="Nhân vật chibi Thịnh học Pomodoro" /></div>' +
              '</div>' +
              '<div class="ndt-timer-col">' +
                '<span id="ndt-mode-badge" class="ndt-mode-badge">✨ Sẵn sàng học cùng Thịnh</span>' +
                '<div id="ndt-clock-big" class="ndt-clock-big">25:00</div>' +
                '<div id="ndt-speech" class="ndt-speech"></div>' +
                '<div id="ndt-session-stat" class="ndt-session-stat">🍅 Hoàn thành hôm nay: 0 phiên</div>' +
              '</div>' +
            '</div>' +

            '<div class="ndt-presets">' +
              '<button type="button" class="ndt-preset-btn" data-pomo-preset data-pomo-min="15" data-pomo-mode="focus">⚡ 15p</button>' +
              '<button type="button" class="ndt-preset-btn" data-pomo-preset data-pomo-min="25" data-pomo-mode="focus">🍅 25p</button>' +
              '<button type="button" class="ndt-preset-btn" data-pomo-preset data-pomo-min="50" data-pomo-mode="focus">🔥 50p</button>' +
              '<button type="button" class="ndt-preset-btn" data-pomo-preset data-pomo-min="5" data-pomo-mode="break">☕ Nghỉ 5p</button>' +
              '<button type="button" class="ndt-preset-btn" data-pomo-preset data-pomo-min="15" data-pomo-mode="break">🌿 Nghỉ 15p</button>' +
              '<input type="number" id="ndt-custom-min" class="ndt-custom-min" min="1" max="120" placeholder="Phút" title="Nhập số phút tùy chỉnh (1-120)" aria-label="Số phút tùy chỉnh" />' +
            '</div>' +

            '<div class="ndt-ctrl-row">' +
              '<button type="button" id="ndt-btn-start" class="ndt-btn-primary">▶ Bắt đầu Pomodoro</button>' +
              '<button type="button" id="ndt-btn-reset" class="ndt-btn-soft" title="Đặt lại đồng hồ">↺</button>' +
            '</div>' +

            '<div class="ndt-eyecare-box">' +
              '<div class="ndt-eyecare-head">' +
                '<span id="ndt-eyecare-status">👁 Nhắc nghỉ mắt 30p: còn 30:00</span>' +
                '<button type="button" id="ndt-btn-eyecare-now" class="ndt-icon-btn" title="Mở nhắc nghỉ mắt ngay">🚶 Nghỉ ngay</button>' +
              '</div>' +
              '<label class="ndt-eyecare-toggle"><input type="checkbox" id="ndt-chk-eyecare" checked /> Nhắc đứng dậy đi lại mỗi 30 phút (bảo vệ mắt)</label>' +
            '</div>' +

            '<div class="ndt-music-box">' +
              '<div class="ndt-music-head">' +
                '<span>🎵 Nhạc tập trung êm dịu</span>' +
                '<button type="button" id="ndt-btn-music-toggle" class="ndt-icon-btn">🔇 Đang tắt · Bật nhạc</button>' +
              '</div>' +
              '<div class="ndt-sound-pills">' +
                '<button type="button" class="ndt-snd-btn" data-sound-mode="rain">🌧️ Mưa rơi êm</button>' +
                '<button type="button" class="ndt-snd-btn" data-sound-mode="lofi">🎧 Lo-Fi mưa rơi</button>' +
                '<button type="button" class="ndt-snd-btn" data-sound-mode="piano">🎹 Piano êm dịu</button>' +
                '<button type="button" class="ndt-snd-btn" data-sound-mode="custom">🔗 Gắn link nhạc</button>' +
              '</div>' +
              '<div class="ndt-vol-row">' +
                '<span>🔉 Âm lượng</span>' +
                '<input type="range" id="ndt-vol-slider" class="ndt-vol-slider" min="0" max="100" value="45" aria-label="Âm lượng nhạc nền" />' +
                '<span id="ndt-vol-val">45%</span>' +
              '</div>' +
              '<div class="ndt-check-row">' +
                '<label><input type="checkbox" id="ndt-chk-auto-music" checked /> Tự bật nhạc khi chạy Pomodoro</label>' +
                '<label><input type="checkbox" id="ndt-chk-mix-rain" /> Trộn tiếng mưa dưới link nhạc</label>' +
              '</div>' +

              '<div id="ndt-link-area" class="ndt-link-area" style="display:none;">' +
                '<div class="ndt-link-form">' +
                  '<input type="url" id="ndt-link-url" class="ndt-link-input" placeholder="Dán link YouTube, Spotify, SoundCloud, Apple Music, MP3..." />' +
                  '<button type="button" id="ndt-btn-add-link" class="ndt-icon-btn" style="background:#004646;color:#FFF;border-color:#004646;">➕ Phát</button>' +
                '</div>' +
                '<div class="ndt-link-hint">Hỗ trợ đa nền tảng: <strong>YouTube / YT Music · Spotify · SoundCloud · Apple Music · Mixcloud · MP3 trực tiếp · Zing MP3 / NCT</strong> (tự lưu danh sách phát).</div>' +
                '<div id="ndt-link-msg" class="ndt-link-msg"></div>' +
                '<div id="ndt-embed-wrap" class="ndt-embed-wrap" style="display:none;"></div>' +
                '<ul id="ndt-playlist" class="ndt-playlist"></ul>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<button type="button" id="ndt-dock-btn" class="ndt-dock-btn" aria-label="Mở bộ đếm Pomodoro cùng Thịnh">' +
          '<span class="ndt-dock-ava-box"><img id="ndt-dock-ava" class="ndt-dock-ava" src="' + esc(MASCOT.study) + '" alt="Chibi Thịnh" /></span>' +
          '<span class="ndt-dock-txt">' +
            '<span id="ndt-dock-time" class="ndt-dock-time">25:00</span>' +
            '<span id="ndt-dock-sub" class="ndt-dock-sub">Pomodoro NDT</span>' +
          '</span>' +
        '</button>' +
      '</div>';

    document.body.appendChild(root);

    // Exit-Intent Adorable Stay Modal
    var stay = document.createElement("div");
    stay.id = "ndt-stay-overlay";
    stay.className = "ndt-stay-overlay";
    stay.setAttribute("role", "dialog");
    stay.setAttribute("aria-modal", "true");
    stay.setAttribute("aria-labelledby", "ndt-stay-title");
    stay.innerHTML =
      '<div class="ndt-stay-card">' +
        '<img class="ndt-stay-avatar" src="' + esc(MASCOT.plead) + '" alt="Chibi Thịnh níu kéo bạn ở lại học tiếp" />' +
        '<span class="ndt-stay-tag">🥺 THỊNH ĐANG NÍU KÉO BẠN NÈ</span>' +
        '<h2 id="ndt-stay-title" class="ndt-stay-title">Khoan rời đi vội bạn ơi~</h2>' +
        '<div id="ndt-stay-quote" class="ndt-stay-quote"></div>' +
        '<div class="ndt-stay-actions">' +
          '<button type="button" id="ndt-stay-keep-btn" class="ndt-stay-btn-main">💚 Ở lại học tiếp cùng Thịnh</button>' +
          '<button type="button" id="ndt-stay-pomo-btn" class="ndt-stay-btn-sub">🌧️ Bật Pomodoro 25p + Nhạc mưa rơi êm</button>' +
        '</div>' +
        '<div class="ndt-stay-foot-row">' +
          '<button type="button" id="ndt-stay-another-btn" class="ndt-stay-link">🎲 Nghe Thịnh năn nỉ câu khác</button>' +
          '<button type="button" id="ndt-stay-dismiss-btn" class="ndt-stay-link">Để lát mình quay lại nha</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(stay);

    // 30-Minute Eye-Care & Stand-Up Break Modal
    var eyeModal = document.createElement("div");
    eyeModal.id = "ndt-eyecare-overlay";
    eyeModal.className = "ndt-stay-overlay ndt-eyecare-overlay";
    eyeModal.setAttribute("role", "dialog");
    eyeModal.setAttribute("aria-modal", "true");
    eyeModal.setAttribute("aria-labelledby", "ndt-eyecare-title");
    eyeModal.innerHTML =
      '<div class="ndt-stay-card">' +
        '<img class="ndt-stay-avatar" src="' + esc(MASCOT.cheer) + '" alt="Chibi Thịnh nhắc bạn đứng dậy nghỉ mắt" />' +
        '<span class="ndt-stay-tag ndt-eye-tag">👁️ BẢO VỆ MẮT · ĐỦ 30 PHÚT RỒI</span>' +
        '<h2 id="ndt-eyecare-title" class="ndt-stay-title">Đứng dậy đi lại xíu kẻo hỏng mắt nha!</h2>' +
        '<div class="ndt-stay-quote">Bạn đã tập trung học liền <strong>30 phút</strong> rồi! Hãy đứng dậy vươn vai đi lại, uống ngụm nước và nhìn ra xa 6m để thư giãn mắt kẻo cận &amp; mỏi mắt nhé~ 👀🚶‍♂️💚</div>' +
        '<p id="ndt-eyecare-countdown" class="ndt-eye-cd">Nhìn xa 6 mét, chớp mắt nhẹ và vươn vai đi lại quanh phòng nhé!</p>' +
        '<div class="ndt-stay-actions">' +
          '<button type="button" id="ndt-eyecare-rest-btn" class="ndt-stay-btn-main">🚶 Nghỉ mắt 30 giây cùng Thịnh</button>' +
          '<button type="button" id="ndt-eyecare-done-btn" class="ndt-stay-btn-sub">✅ Đã đứng dậy nghỉ rồi</button>' +
        '</div>' +
        '<div class="ndt-stay-foot-row" style="justify-content:center;">' +
          '<button type="button" id="ndt-eyecare-snooze-btn" class="ndt-stay-link">⏰ Nhắc lại sau 5 phút</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(eyeModal);

    document.getElementById("ndt-chk-eyecare").addEventListener("change", function () {
      eyeCare.enabled = Boolean(this.checked);
      saveEyeCare();
      renderEyeCareUi();
    });
    document.getElementById("ndt-btn-eyecare-now").addEventListener("click", function () {
      showEyeCareModal();
    });
    document.getElementById("ndt-eyecare-rest-btn").addEventListener("click", startEyeRestCountdown);
    document.getElementById("ndt-eyecare-done-btn").addEventListener("click", function () {
      hideEyeCareModal();
      resetEyeCare(true);
      showPeeker("💪 Giỏi quá! Đã reset mốc 30 phút bảo vệ mắt cho bạn nhé!", 3200);
    });
    document.getElementById("ndt-eyecare-snooze-btn").addEventListener("click", snoozeEyeCare);
    eyeModal.addEventListener("click", function (e) {
      if (e.target === eyeModal) snoozeEyeCare();
    });

    // Wire dock & panel events
    document.getElementById("ndt-dock-btn").addEventListener("click", function () {
      state.panelOpen = !state.panelOpen;
      saveState(state);
      renderAllUi();
    });
    document.getElementById("ndt-btn-close-panel").addEventListener("click", function () {
      state.panelOpen = false;
      saveState(state);
      renderAllUi();
    });
    document.getElementById("ndt-btn-plea-preview").addEventListener("click", function () {
      showStayModal(true);
    });
    document.getElementById("ndt-btn-start").addEventListener("click", function () {
      if (state.running) pauseTimer();
      else startTimer(false);
    });
    document.getElementById("ndt-btn-reset").addEventListener("click", resetTimer);

    root.querySelectorAll("[data-pomo-preset]").forEach(function (b) {
      b.addEventListener("click", function () {
        setPreset(Number(b.getAttribute("data-pomo-min")), b.getAttribute("data-pomo-mode"));
      });
    });

    var customMin = document.getElementById("ndt-custom-min");
    customMin.addEventListener("change", function () {
      var v = Number(this.value);
      if (v >= 1 && v <= 120) {
        setPreset(v, "focus");
        this.value = "";
      }
    });

    root.querySelectorAll("[data-sound-mode]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.soundMode = b.getAttribute("data-sound-mode") || "rain";
        saveState(state);
        if (state.soundMode !== "custom") {
          syncAudioPlayback(true);
        } else {
          syncAudioPlayback(state.mixRain);
        }
        renderAllUi();
      });
    });

    document.getElementById("ndt-btn-music-toggle").addEventListener("click", function () {
      if (state.musicActive) {
        state.musicActive = false;
        audioEngine.stop();
        var au = document.getElementById("ndt-native-audio");
        if (au) au.pause();
      } else {
        syncAudioPlayback(true);
        var au2 = document.getElementById("ndt-native-audio");
        if (au2) au2.play().catch(function () {});
      }
      renderAllUi();
    });

    document.getElementById("ndt-vol-slider").addEventListener("input", function () {
      state.volume = Number(this.value) || 0;
      audioEngine.setVolume(state.volume / 100);
      var au = document.getElementById("ndt-native-audio");
      if (au) au.volume = Math.max(0, Math.min(1, state.volume / 100));
      var vv = document.getElementById("ndt-vol-val");
      if (vv) vv.textContent = state.volume + "%";
      saveState(state);
    });

    document.getElementById("ndt-chk-auto-music").addEventListener("change", function () {
      state.autoMusic = Boolean(this.checked);
      saveState(state);
    });
    document.getElementById("ndt-chk-mix-rain").addEventListener("change", function () {
      state.mixRain = Boolean(this.checked);
      saveState(state);
      if (state.soundMode === "custom") {
        if (state.mixRain) syncAudioPlayback(true);
        else audioEngine.stop();
      }
    });

    function addCustomMusicLink() {
      var inp = document.getElementById("ndt-link-url");
      var msgEl = document.getElementById("ndt-link-msg");
      var parsed = parseMusicLink(inp.value, "");
      if (!parsed.ok) {
        msgEl.className = "ndt-link-msg err";
        msgEl.textContent = "⚠ " + parsed.error;
        return;
      }
      var existing = playlist.find(function (t) { return t.sourceUrl === parsed.sourceUrl; });
      var track = existing || Object.assign({ id: "trk_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6) }, parsed);
      if (!existing) {
        playlist.unshift(track);
        savePlaylist(playlist);
      }
      state.soundMode = "custom";
      state.activeTrackId = track.id;
      currentEmbedId = "";
      inp.value = "";
      msgEl.className = "ndt-link-msg";
      msgEl.textContent = "✓ Đã thêm " + track.platform + " (" + track.title + ")!";
      saveState(state);
      if (track.kind === "popup") {
        window.open(track.sourceUrl, "ndt_music_pop", "width=460,height=640,noopener,noreferrer");
      }
      if (state.mixRain) syncAudioPlayback(true);
      renderAllUi();
    }

    document.getElementById("ndt-btn-add-link").addEventListener("click", addCustomMusicLink);
    document.getElementById("ndt-link-url").addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); addCustomMusicLink(); }
    });

    // Stay modal events
    document.getElementById("ndt-stay-keep-btn").addEventListener("click", function () {
      hideStayModal();
      showPeeker("🥰 Yêu ghê! Cảm ơn bạn đã ở lại học tiếp cùng Thịnh nha!", 3600);
    });
    document.getElementById("ndt-stay-pomo-btn").addEventListener("click", function () {
      hideStayModal();
      if (!state.running) {
        state.mode = "focus";
        state.soundMode = "rain";
        state.panelOpen = true;
        startTimer(true);
      } else {
        state.soundMode = "rain";
        syncAudioPlayback(true);
        state.panelOpen = true;
        saveState(state);
        renderAllUi();
      }
      showPeeker("🌧️ Đã bật nhạc mưa rơi êm & Pomodoro cùng Thịnh rồi nè! Tập trung nhé~", 4000);
    });
    document.getElementById("ndt-stay-another-btn").addEventListener("click", function () {
      var q = document.getElementById("ndt-stay-quote");
      if (q) q.textContent = pickNextPlea();
    });
    document.getElementById("ndt-stay-dismiss-btn").addEventListener("click", hideStayModal);
    stay.addEventListener("click", function (e) {
      if (e.target === stay) hideStayModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && stay.classList.contains("open")) hideStayModal();
    });

    watchGameplayHide();
    startClockLoop();
    renderAllUi();
  }

  function init() {
    mountDom();
    installExitRetention();
  }

  window.NDTPomodoro = {
    getState: function () { return Object.assign({}, state); },
    getPlaylist: function () { return playlist.slice(); },
    parseMusicLink: parseMusicLink,
    getPleasCount: function () { return STAY_PLEAS.length; },
    showStayModal: function () { return showStayModal(true); },
    hideStayModal: hideStayModal,
    getEyeCareState: function () {
      return Object.assign({}, eyeCare, {
        isStudyPage: isStudyPage,
        remainingSec: eyeCareRemainingSec()
      });
    },
    triggerEyeCareReminder: function () { return showEyeCareModal(); },
    resetEyeCareTimer: function () { resetEyeCare(false); return true; },
    setEyeCareEnabled: function (flag) {
      eyeCare.enabled = Boolean(flag);
      saveEyeCare();
      renderEyeCareUi();
      return eyeCare.enabled;
    },
    start: function () { startTimer(true); },
    pause: pauseTimer,
    reset: resetTimer,
    setSoundMode: function (m) {
      state.soundMode = m;
      saveState(state);
      syncAudioPlayback(m !== "custom" || state.mixRain);
      renderAllUi();
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
