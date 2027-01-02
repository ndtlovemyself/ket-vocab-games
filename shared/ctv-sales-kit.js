/*
 * LMS Của NDT — CTV Sales Kit (Quick Links, Ready-to-Post Copy & FAQ Scripts)
 * Classic IIFE exposing window.LMSCTVSalesKit = { render }
 * Strict CSP: zero inline scripts, zero inline event handlers, XSS-escaped DOM.
 */
(function () {
  "use strict";

  var DEFAULT_PRICES = {
    combo_all_vip: 99000,
    group_class_pack: 199000,
    ielts_listening: 60000,
    toeic_300: 60000,
    quiz_pldc: 25000,
    quiz_csvh: 35000
  };

  var DEFAULT_BASE_URL = "https://lmsndt.ap.vn/";
  var PLACEHOLDER_REF = "MACTV";
  var copyStore = Object.create(null);

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeRefCode(raw) {
    if (window.KETReferral && typeof window.KETReferral.normalizeCode === "function") {
      return String(window.KETReferral.normalizeCode(raw) || "").slice(0, 20);
    }
    return String(raw || "")
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9_-]/g, "")
      .slice(0, 20);
  }

  function normalizeBaseUrl(raw) {
    var base = String(raw || DEFAULT_BASE_URL).trim();
    if (!base) base = DEFAULT_BASE_URL;
    base = base.split("#")[0].split("?")[0];
    if (!/^https?:\/\//i.test(base)) base = DEFAULT_BASE_URL;
    if (base.charAt(base.length - 1) !== "/") base += "/";
    return base;
  }

  function getPrice(key, customPrices) {
    var fallback = DEFAULT_PRICES[key] || 20000;
    if (customPrices && typeof customPrices === "object") {
      var n = Math.round(Number(customPrices[key]));
      if (Number.isFinite(n) && n >= 1000) return n;
    }
    if (window.LMSCoursePrices && typeof window.LMSCoursePrices.get === "function") {
      var live = Math.round(Number(window.LMSCoursePrices.get(key, fallback)));
      if (Number.isFinite(live) && live >= 1000) return live;
    }
    return fallback;
  }

  function formatVnd(n) {
    var v = Math.round(Number(n) || 0);
    if (window.LMSCoursePrices && typeof window.LMSCoursePrices.formatVnd === "function") {
      return window.LMSCoursePrices.formatVnd(v);
    }
    return v.toLocaleString("vi-VN") + "đ";
  }

  function formatShort(n) {
    var v = Math.round(Number(n) || 0);
    if (window.LMSCoursePrices && typeof window.LMSCoursePrices.formatShort === "function") {
      return window.LMSCoursePrices.formatShort(v);
    }
    if (v >= 1000 && v % 1000 === 0) return (v / 1000) + "k";
    return formatVnd(v);
  }

  function withRef(baseUrl, path, refCode) {
    var base = normalizeBaseUrl(baseUrl);
    var rawPath = String(path || "/");
    var hashIdx = rawPath.indexOf("#");
    var hash = hashIdx >= 0 ? rawPath.slice(hashIdx) : "";
    var beforeHash = hashIdx >= 0 ? rawPath.slice(0, hashIdx) : rawPath;
    var qIdx = beforeHash.indexOf("?");
    var existingQuery = qIdx >= 0 ? beforeHash.slice(qIdx + 1) : "";
    var cleanPath = (qIdx >= 0 ? beforeHash.slice(0, qIdx) : beforeHash).replace(/^\/+/, "");
    var code = normalizeRefCode(refCode) || PLACEHOLDER_REF;

    var params = [];
    if (existingQuery) {
      existingQuery.split("&").forEach(function (part) {
        if (part && !/^ref=/i.test(part)) params.push(part);
      });
    }
    params.push("ref=" + encodeURIComponent(code));
    return base + cleanPath + "?" + params.join("&") + hash;
  }

  function fallbackCopyText(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    ta.style.left = "-9999px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    var ok = false;
    try {
      ta.focus();
      ta.select();
      if (typeof ta.setSelectionRange === "function") {
        ta.setSelectionRange(0, text.length);
      }
      ok = document.execCommand("copy");
    } catch (_e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text) {
    var str = String(text == null ? "" : text);
    var canAsyncClipboard = Boolean(
      window.isSecureContext &&
      (!document.hasFocus || document.hasFocus()) &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === "function"
    );
    if (canAsyncClipboard) {
      return navigator.clipboard.writeText(str).then(function () {
        return true;
      }).catch(function () {
        return fallbackCopyText(str);
      });
    }
    return Promise.resolve(fallbackCopyText(str));
  }

  function flashButton(btn, ok) {
    if (!btn) return;
    var defaultLabel = btn.getAttribute("data-sk-label") || "📋 Copy";
    if (btn._skTimer) {
      clearTimeout(btn._skTimer);
      btn._skTimer = null;
    }
    btn.textContent = ok ? "✓ Đã copy" : "⚠ Chưa copy được";
    btn.classList.toggle("sk-copied", Boolean(ok));
    btn._skTimer = setTimeout(function () {
      btn.textContent = defaultLabel;
      btn.classList.remove("sk-copied");
      btn._skTimer = null;
    }, 1600);
  }

  function bindDelegatedCopy(container) {
    if (!container || container.getAttribute("data-sk-bound") === "1") return;
    container.setAttribute("data-sk-bound", "1");
    container.addEventListener("click", function (ev) {
      var target = ev.target;
      var btn = target && typeof target.closest === "function" ? target.closest("[data-sk-copy]") : null;
      if (!btn || !container.contains(btn)) return;
      var key = btn.getAttribute("data-sk-copy");
      if (!key || !Object.prototype.hasOwnProperty.call(copyStore, key)) return;
      copyText(copyStore[key]).then(function (ok) {
        flashButton(btn, ok);
      });
    });
  }

  function storeCopy(id, value) {
    copyStore[id] = String(value == null ? "" : value);
    return id;
  }

  function buildData(opts) {
    var rawRef = normalizeRefCode(opts.refCode);
    var activeRef = rawRef || PLACEHOLDER_REF;
    var baseUrl = normalizeBaseUrl(opts.baseUrl);
    var prices = {
      combo_all_vip: getPrice("combo_all_vip", opts.prices),
      group_class_pack: getPrice("group_class_pack", opts.prices),
      ielts_listening: getPrice("ielts_listening", opts.prices),
      toeic_300: getPrice("toeic_300", opts.prices),
      quiz_pldc: getPrice("quiz_pldc", opts.prices),
      quiz_csvh: getPrice("quiz_csvh", opts.prices)
    };
    var perPerson5 = Math.round(prices.group_class_pack / 5);
    var staffLabel = String(opts.staffName || "").trim();
    var senderSign = staffLabel ? staffLabel.replace(/\s*\(CTV\)\s*$/i, "").trim() : "mình";

    var links = {
      home: withRef(baseUrl, "/", activeRef),
      pricing: withRef(baseUrl, "/#lms-pricing-tiers", activeRef),
      ielts: withRef(baseUrl, "/ielts-listening/", activeRef),
      toeic: withRef(baseUrl, "/toeic-300/", activeRef),
      pldc: withRef(baseUrl, "/quiz-phap-luat-dai-cuong/", activeRef),
      csvh: withRef(baseUrl, "/quiz-co-so-van-hoa/", activeRef)
    };

    var quickLinks = [
      {
        id: "sk-link-home",
        icon: "🏠",
        title: "Trang chủ LMS Của NDT",
        desc: "Mở toàn bộ 18 học phần & cho học thử miễn phí",
        url: links.home
      },
      {
        id: "sk-link-combo",
        icon: "👑",
        title: "Combo VIP Trọn Bộ · " + formatShort(prices.combo_all_vip),
        desc: "Nhảy thẳng tới bảng giá Combo VIP 18 học phần",
        url: links.pricing
      },
      {
        id: "sk-link-group",
        icon: "👥",
        title: "Gói Nhóm 3–5 Bạn · " + formatShort(prices.group_class_pack),
        desc: "Chỉ ~" + formatVnd(perPerson5) + "/bạn nếu đủ nhóm 5 người",
        url: links.pricing
      },
      {
        id: "sk-link-ielts",
        icon: "🎧",
        title: "IELTS Listening 10 Đề · " + formatShort(prices.ielts_listening),
        desc: "Trang ôn thi IELTS Listening Actual Tests",
        url: links.ielts
      },
      {
        id: "sk-link-toeic",
        icon: "🎯",
        title: "TOEIC 0–300+ · " + formatShort(prices.toeic_300),
        desc: "Lộ trình nền tảng TOEIC từ mất gốc",
        url: links.toeic
      },
      {
        id: "sk-link-pldc",
        icon: "⚖️",
        title: "Pháp luật ĐC · " + formatShort(prices.quiz_pldc),
        desc: "Quiz đại cương (gợi ý thêm Cơ sở VH VN: " + formatShort(prices.quiz_csvh) + ")",
        url: links.pldc
      }
    ];

    var posts = [
      {
        id: "sk-post-group",
        badge: "Group trường / Facebook",
        title: "Bài đăng kéo Combo VIP Trọn Bộ",
        meta: "Nhấn mạnh 18 học phần · giá " + formatShort(prices.combo_all_vip),
        text: [
          "Mùa ôn thi tới rồi, bạn nào đang chạy deadline đại cương + tiếng Anh thì ghé xem thử LMS Của NDT nha.",
          "",
          "Một tài khoản có sẵn trọn bộ 18 học phần:",
          "- Trắc nghiệm đại cương & chuyên ngành: Pháp luật ĐC, Triết học MLN, Tâm lý học ĐC, Quản trị học, Cơ sở VH VN, Kinh tế/Địa lý DL, Kiểm toán CB, CTDL&GT...",
          "- Tiếng Anh thực chiến: IELTS Listening 10 đề, TOEIC 0–300+, Listening A1–C2 (40+ đề), Speaking TA 1–4.",
          "- Giao diện gọn, làm bài ngay trên điện thoại hoặc laptop.",
          "",
          "Combo VIP Trọn Bộ mở hết 18 học phần hiện chỉ " + formatVnd(prices.combo_all_vip) + " (tính ra rẻ hơn nhiều so với mua lẻ từng môn). Vào web học thử miễn phí trước, thấy hợp rồi mới nâng cấp.",
          "",
          "Link vào thẳng bảng giá: " + links.pricing,
          "Mã giới thiệu hỗ trợ duyệt nhanh: " + activeRef
        ].join("\n")
      },
      {
        id: "sk-post-team",
        badge: "Rủ mua chung",
        title: "Bài rủ gom Gói Nhóm 3–5 bạn",
        meta: "Giá gói " + formatVnd(prices.group_class_pack) + " · chia 5 chỉ " + formatVnd(perPerson5) + "/bạn",
        text: [
          "Lớp mình có ai cần ôn chung các môn đại cương, IELTS Listening hay TOEIC không? Mình rủ gom nhóm 3–5 bạn mua chung Gói Nhóm trên LMS Của NDT cho tiết kiệm.",
          "",
          "- Tổng gói nhóm (3–5 bạn): " + formatVnd(prices.group_class_pack),
          "- Đủ 5 bạn chia ra chỉ còn " + formatVnd(perPerson5) + "/người, mở full 18 học phần luôn.",
          "- Vẫn học bằng tài khoản Google riêng của từng bạn, tiến độ không bị lẫn.",
          "",
          "Bạn nào ghép nhóm thì bình luận hoặc nhắn mình giữ suất nha. Xem chi tiết gói tại đây:",
          links.pricing,
          "Mã giới thiệu: " + activeRef
        ].join("\n")
      },
      {
        id: "sk-post-short",
        badge: "TikTok / Threads / Story",
        title: "Caption ngắn dễ đọc",
        meta: "Hợp đăng kèm ảnh chụp đề thi hoặc bảng giá",
        text: [
          "Gom 18 học phần ôn thi (đại cương, IELTS Listening, TOEIC, Speaking) vô đúng 1 web làm trên điện thoại cho đỡ rối.",
          "Combo VIP " + formatShort(prices.combo_all_vip) + " mở hết 18 môn. Rủ đủ 5 bạn lấy Gói Nhóm " + formatShort(prices.group_class_pack) + " còn có " + formatShort(perPerson5) + "/đứa.",
          "Học thử miễn phí trước tại: " + links.home,
          "Nhập mã " + activeRef + " để được hỗ trợ duyệt đơn nhanh nha."
        ].join("\n")
      },
      {
        id: "sk-post-zalo",
        badge: "Tin nhắn Zalo",
        title: "Nhắn riêng bạn cùng lớp / nhóm chat",
        meta: "Giọng tự nhiên, không bị cảm giác spam",
        text: [
          "Ê cậu, kỳ này cậu có ôn Pháp luật ĐC, Cơ sở VH VN hay luyện nghe IELTS/TOEIC không?",
          senderSign + " đang dùng bên LMS Của NDT thấy có đủ 18 học phần, vào làm đề thử miễn phí được luôn. Nếu lấy Combo VIP trọn bộ là " + formatVnd(prices.combo_all_vip) + ", còn gom nhóm 5 bạn thì " + formatVnd(prices.group_class_pack) + " chia ra chỉ " + formatVnd(perPerson5) + "/người.",
          "Cậu xem thử trước ở link này nha: " + links.pricing,
          "Nếu mở VIP thì nhập mã " + activeRef + " để bên mình duyệt đơn liền cho cậu."
        ].join("\n")
      }
    ];

    var faqs = [
      {
        id: "sk-faq-trial",
        q: "Có được học thử trước khi mua không?",
        text: [
          "Có bạn nhé. Bạn cứ bấm vào link này đăng nhập Google là làm thử miễn phí các bài mẫu của từng môn ngay: " + links.home,
          "Học thấy hợp giao diện và chất lượng đề rồi mới chọn mua lẻ (từ " + formatShort(prices.quiz_pldc) + "), Combo VIP " + formatShort(prices.combo_all_vip) + " hoặc rủ bạn lấy Gói Nhóm " + formatShort(prices.group_class_pack) + " (nhớ giữ mã " + activeRef + " nha)."
        ].join("\n")
      },
      {
        id: "sk-faq-unlock",
        q: "Chuyển khoản xong bao lâu được mở khóa?",
        text: [
          "Thường sau khi bạn chuyển khoản đúng nội dung, tải ảnh minh chứng lên và nhập mã giới thiệu " + activeRef + ", hệ thống sẽ báo ngay cho mình kiểm tra.",
          "Mình duyệt tay rất nhanh (thường vài phút là mở khóa ngay). Xong sẽ có Gmail báo về tài khoản bạn đăng ký, chỉ cần tải lại trang là học full được liền."
        ].join("\n")
      },
      {
        id: "sk-faq-group",
        q: "Mua nhóm 3–5 bạn đăng ký thế nào?",
        text: [
          "Gói Nhóm 3–5 bạn giá " + formatVnd(prices.group_class_pack) + " (đủ 5 bạn chỉ " + formatVnd(perPerson5) + "/bạn), mỗi bạn vẫn dùng Gmail Google riêng.",
          "Một bạn đại diện chuyển khoản gói nhóm qua link " + links.pricing + " (nhập mã " + activeRef + "), sau đó gửi cho mình danh sách 3–5 Gmail của cả nhóm kèm ảnh biên lai. Bên mình sẽ kiểm tra và kích hoạt đầy đủ cho từng bạn trong nhóm nhé."
        ].join("\n")
      }
    ];

    return {
      hasRef: Boolean(rawRef),
      activeRef: activeRef,
      quickLinks: quickLinks,
      posts: posts,
      faqs: faqs
    };
  }

  function render(opts) {
    opts = opts || {};
    var containerId = opts.containerId || "ctv-sales-kit-root";
    var root = document.getElementById(containerId);
    if (!root) return false;

    copyStore = Object.create(null);
    bindDelegatedCopy(root);

    var data = buildData(opts);
    var html = [];

    if (!data.hasRef) {
      html.push(
        '<div class="banner warn sk-note">' +
          '<span>⚠ <strong>Tạo mã giới thiệu ở mục trên để tự động gắn mã ?ref= vào toàn bộ link và bài đăng.</strong> ' +
          'Hiện đang xem trước bằng mã mẫu <code>' + esc(PLACEHOLDER_REF) + '</code>.</span>' +
        '</div>'
      );
    } else {
      html.push(
        '<div class="banner ok sk-note">' +
          '<span>✓ Đang tự động gắn mã giới thiệu riêng <code>' + esc(data.activeRef) + '</code> vào toàn bộ 6 link, 4 mẫu bài đăng và 3 kịch bản FAQ bên dưới.</span>' +
        '</div>'
      );
    }

    // A. 6 Quick Sales Links
    html.push('<div class="sk-group">');
    html.push('<div class="sk-sub-title">A. 6 Link bán hàng nhanh (1-bấm Copy)</div>');
    html.push('<div class="sk-link-list">');
    data.quickLinks.forEach(function (item) {
      storeCopy(item.id, item.url);
      html.push(
        '<div class="sk-link-row">' +
          '<div class="sk-link-info">' +
            '<div class="sk-link-title"><span>' + esc(item.icon) + '</span> ' + esc(item.title) + '</div>' +
            '<div class="sk-link-desc">' + esc(item.desc) + '</div>' +
            '<code class="sk-link-url">' + esc(item.url) + '</code>' +
          '</div>' +
          '<button type="button" class="btn primary xs sk-copy-btn" data-sk-copy="' + esc(item.id) + '" data-sk-label="📋 Copy link">📋 Copy link</button>' +
        '</div>'
      );
    });
    html.push('</div></div>');

    // B. 4 Post Templates
    html.push('<div class="sk-group">');
    html.push('<div class="sk-sub-title">B. 4 Mẫu bài đăng có sẵn (tự điền giá &amp; mã ?ref=)</div>');
    html.push('<div class="sk-grid">');
    data.posts.forEach(function (post) {
      storeCopy(post.id, post.text);
      html.push(
        '<article class="sk-card">' +
          '<div class="sk-card-head">' +
            '<div>' +
              '<span class="badge ref-tag">' + esc(post.badge) + '</span>' +
              '<h3 class="sk-card-title">' + esc(post.title) + '</h3>' +
              '<div class="sk-card-meta">' + esc(post.meta) + '</div>' +
            '</div>' +
            '<button type="button" class="btn amber xs sk-copy-btn" data-sk-copy="' + esc(post.id) + '" data-sk-label="📋 Copy mẫu">📋 Copy mẫu</button>' +
          '</div>' +
          '<pre class="sk-pre">' + esc(post.text) + '</pre>' +
        '</article>'
      );
    });
    html.push('</div></div>');

    // C. 3 FAQ Quick Replies
    html.push('<div class="sk-group">');
    html.push('<div class="sk-sub-title">C. 3 Kịch bản trả lời nhanh FAQ (1-bấm Copy)</div>');
    html.push('<div class="sk-grid sk-grid-3">');
    data.faqs.forEach(function (faq, idx) {
      storeCopy(faq.id, faq.text);
      html.push(
        '<article class="sk-card">' +
          '<div class="sk-card-head">' +
            '<div>' +
              '<span class="badge pending">FAQ ' + (idx + 1) + '</span>' +
              '<h3 class="sk-card-title">“' + esc(faq.q) + '”</h3>' +
            '</div>' +
            '<button type="button" class="btn xs sk-copy-btn" data-sk-copy="' + esc(faq.id) + '" data-sk-label="📋 Copy">📋 Copy</button>' +
          '</div>' +
          '<pre class="sk-pre">' + esc(faq.text) + '</pre>' +
        '</article>'
      );
    });
    html.push('</div></div>');

    root.innerHTML = html.join("");
    return true;
  }

  window.LMSCTVSalesKit = {
    render: render
  };
})();
