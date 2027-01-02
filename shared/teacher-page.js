/*
 * LMS Của NDT — B2B Multi-Tenant Self-Serve Teacher Portal Controller
 * 4 tabs: Brand & VietQR, CSV/Excel Deck Importer, Student Quota & Invites, Scores & 3-step Guide.
 * Strict CSP, zero inline scripts/handlers, full XSS escaping via TC.esc().
 */
(function () {
  "use strict";

  var TC = window.LMSTenantCore;
  if (!TC) return;

  var sp = new URLSearchParams(window.location.search || "");
  var state = {
    slug: TC.getSlugFromUrl(),
    demoFlag: sp.get("demo") === "1",
    isDemoMode: false,
    user: null,
    authResolved: false,
    tenant: null,
    decks: [],
    invites: [],
    members: [],
    activeTab: "brand",
    studentQuery: "",
    draftLogoUrl: "",
    draftAccent: "crimson",
    parsedPreview: null // { kind, items, errors, delimiter, title }
  };
  state.isDemoMode = TC.isDemoSlug(state.slug) && state.demoFlag;

  var toastTimer = null;

  function $(id) { return document.getElementById(id); }

  function showToast(msg) {
    var el = $("tb-toast");
    if (!el) return;
    el.textContent = String(msg || "");
    el.classList.remove("tb-hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.add("tb-hidden"); }, 3000);
  }

  function applyTenantAccent(accent) {
    var clean = TC.normalizeAccent(accent);
    document.documentElement.setAttribute("data-accent", clean);
    var meta = TC.getAccentMeta(clean);
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta && meta) {
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      themeMeta.setAttribute("content", dark ? meta.darkHex : meta.lightHex);
    }
  }

  function syncThemeBtn() {
    var btn = $("btn-tp-theme");
    if (!btn) return;
    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.textContent = isDark ? "☀ Sáng" : "🌙 Tối";
  }

  function getClassUrl() {
    var base = window.location.href.split("?")[0].replace(/teacher\.html$/i, "class.html");
    return base + "?t=" + encodeURIComponent(state.slug);
  }

  function copyText(text, okMsg) {
    var str = String(text || "");
    if (!str) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(str).then(function () {
        showToast(okMsg || "Đã sao chép!");
      }).catch(function () { fallbackCopy(str, okMsg); });
    } else fallbackCopy(str, okMsg);
  }

  function fallbackCopy(str, okMsg) {
    var ta = document.createElement("textarea");
    ta.value = str;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showToast(okMsg || "Đã sao chép!"); } catch (_e) { showToast("Không sao chép tự động được."); }
    document.body.removeChild(ta);
  }

  function downloadCsvFile(filename, content) {
    var blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function getInitials(name) {
    var parts = String(name || "GV").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "GV";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function renderHeader() {
    var t = state.tenant;
    if (!t) return;
    applyTenantAccent(state.draftAccent || t.accent);
    document.title = "Quản trị · " + t.name;

    var logoEl = $("tp-logo");
    if (logoEl) {
      var lu = t.logoUrl;
      if (lu && TC.isSafeLogoUrl(lu)) {
        logoEl.innerHTML = '<img src="' + TC.esc(lu) + '" alt="Logo lớp" />';
      } else {
        logoEl.textContent = getInitials(t.name);
      }
    }
    $("tp-title").textContent = t.name;
    var plan = TC.getPlanMeta(t.planId);
    $("tp-plan-pill").textContent = plan.shortLabel || (t.maxStudents + " HV");
    $("tp-sub").textContent = "Slug: " + state.slug + " · Tối đa " + (t.maxStudents || plan.maxStudents) + " học viên";
    var clsHref = "./class.html?t=" + encodeURIComponent(state.slug);
    $("tp-open-class").setAttribute("href", clsHref);
    var demoCls = $("tp-demo-class-link");
    if (demoCls) demoCls.setAttribute("href", clsHref);
    $("tp-demo-bar").classList.toggle("tb-hidden", !state.isDemoMode);
  }

  function canAccessTeacher() {
    if (state.isDemoMode) return true;
    if (!state.user) return false;
    if (TC.isPlatformAdmin(state.user)) return true;
    if (state.tenant && TC.isTenantOwner(state.tenant, state.user)) return true;
    return false;
  }

  function renderGuard(kind, msg) {
    $("tp-workspace").classList.add("tb-hidden");
    var box = $("tp-guard-box");
    box.classList.remove("tb-hidden");
    var html = '<div class="tb-card" style="max-width:560px;margin:2rem auto;text-align:center;">';
    if (kind === "demo-hint") {
      html += '<h2 class="tb-card-title">🧪 Chế độ dùng thử Quản trị lớp Demo</h2>';
      html += '<p class="tb-muted" style="margin:0.65rem 0 1rem;">Để mở bảng quản trị lớp Demo (<code>' + TC.esc(state.slug) + '</code>) mà không cần đăng nhập, hãy bật tham số <code>demo=1</code>.</p>';
      html += '<a class="tb-btn tb-btn-primary" href="./teacher.html?t=' + encodeURIComponent(state.slug) + '&demo=1">Mở chế độ Dùng thử Quản trị</a>';
    } else if (kind === "not-found") {
      html += '<h2 class="tb-card-title">Không tìm thấy lớp học</h2>';
      html += '<p class="tb-muted" style="margin:0.65rem 0 1rem;">Không tìm thấy mã lớp <code>' + TC.esc(state.slug) + "</code>.</p>";
      html += '<a class="tb-btn" href="./teacher.html?t=demo-class&demo=1">Xem Demo Quản trị</a>';
    } else {
      html += '<h2 class="tb-card-title">🔒 Không có quyền truy cập</h2>';
      html += '<p class="tb-muted" style="margin:0.65rem 0 1rem;">' + TC.esc(msg || "Chỉ giáo viên sở hữu lớp (ownerEmail) hoặc Quản trị viên hệ thống mới được vào trang này.") + "</p>";
      html += '<div class="tb-row-flex" style="justify-content:center;">';
      if (!state.user && window.KETAuth && typeof window.KETAuth.openLoginGate === "function") {
        html += '<button type="button" id="btn-guard-login" class="tb-btn tb-btn-primary">🔑 Đăng nhập Google</button>';
      }
      html += '<a class="tb-btn" href="./class.html?t=' + encodeURIComponent(state.slug) + '">← Về trang lớp học</a>';
      html += '<a class="tb-btn" href="./teacher.html?t=demo-class&demo=1">Thử Demo</a>';
      html += "</div>";
    }
    html += "</div>";
    box.innerHTML = html;
    var loginBtn = $("btn-guard-login");
    if (loginBtn) {
      loginBtn.addEventListener("click", function () {
        window.KETAuth.openLoginGate({ allowClose: true, mode: "voluntary" });
      });
    }
  }

  /* ===== Tab 1: Brand & VietQR Settings ===== */

  function renderBrandTab() {
    var panel = $("tp-panel-brand");
    var t = state.tenant;
    if (!panel || !t) return;

    var swatchesHtml = TC.ACCENTS.map(function (a) {
      return '<button type="button" class="tb-swatch' + (state.draftAccent === a.id ? " active" : "") + '" data-accent-pick="' + TC.esc(a.id) + '">' +
        '<span class="tb-swatch-dot tb-dot-' + TC.esc(a.id) + '" aria-hidden="true"></span>' +
        '<span>' + TC.esc(a.label) + "</span></button>";
    }).join("");

    var bankOpts = TC.BANKS.map(function (b) {
      return '<option value="' + TC.esc(b.id) + '"' + (TC.normalizeBankId(t.bankId) === b.id ? " selected" : "") + ">" +
        TC.esc(b.id + " — " + b.name) + "</option>";
    }).join("");

    var logoPreview = (state.draftLogoUrl && TC.isSafeLogoUrl(state.draftLogoUrl))
      ? '<img src="' + TC.esc(state.draftLogoUrl) + '" alt="Xem trước logo" />'
      : TC.esc(getInitials(t.name));

    var html = '<div class="tb-grid-2">';
    // Left column: Brand fields
    html += '<div class="tb-card">';
    html += '<h2 class="tb-card-title" style="margin-bottom:0.85rem;">🎨 Nhận diện thương hiệu lớp học</h2>';
    html += '<div class="tb-field"><label for="inp-name">Tên lớp học</label><input id="inp-name" class="tb-input" type="text" maxlength="90" value="' + TC.esc(t.name) + '" /></div>';
    html += '<div class="tb-field"><label for="inp-tagline">Slogan ngắn</label><input id="inp-tagline" class="tb-input" type="text" maxlength="140" value="' + TC.esc(t.tagline || "") + '" placeholder="VD: Luyện thi 6.5+ cấp tốc · Mẹo nhớ thực chiến" /></div>';

    html += '<div class="tb-field"><label>Logo lớp (tự nén ≤ 192px &amp; ≤ 48KB)</label>';
    html += '<div class="tb-dropzone">';
    html += '<div id="tp-logo-preview" class="tb-logo-box tb-logo-lg">' + logoPreview + "</div>";
    html += '<div style="flex:1 1 180px;min-width:0;">';
    html += '<input id="inp-logo-file" type="file" accept="image/png,image/jpeg,image/webp,image/gif" style="max-width:100%;" />';
    html += '<div class="tb-muted" style="margin-top:0.35rem;">Tải ảnh trực tiếp để nén tự động &amp; hiển thị nhanh nhất.</div>';
    html += '<div class="tb-row-flex" style="margin-top:0.45rem;"><button type="button" id="btn-clear-logo" class="tb-btn tb-btn-sm">Xóa logo</button></div>';
    html += "</div></div></div>";

    html += '<div class="tb-field"><label for="inp-logo-url">Hoặc dán URL logo HTTPS (tùy chọn)</label><input id="inp-logo-url" class="tb-input" type="url" value="' + (state.draftLogoUrl.indexOf("https://") === 0 ? TC.esc(state.draftLogoUrl) : "") + '" placeholder="https://..." /></div>';
    html += '<div class="tb-field"><label>Màu chủ đạo (6 bộ màu Light/Dark)</label><div class="tb-swatches">' + swatchesHtml + "</div></div>";
    html += '<div class="tb-field"><label for="inp-notice">Thông báo đầu trang lớp</label><textarea id="inp-notice" class="tb-textarea" style="min-height:74px;font-family:var(--ff-body);" maxlength="320">' + TC.esc(t.notice || "") + "</textarea></div>";
    html += '<div class="tb-field" style="max-width:220px;"><label for="inp-free-count">Số câu/thẻ học thử miễn phí (1–15)</label><input id="inp-free-count" class="tb-input" type="number" min="1" max="15" value="' + TC.esc(String(t.freePreviewCount || 5)) + '" /></div>';
    html += "</div>";

    // Right column: VietQR tuition config
    html += '<div class="tb-card">';
    html += '<h2 class="tb-card-title" style="margin-bottom:0.85rem;">💳 Ngân hàng &amp; VietQR thu học phí riêng</h2>';
    html += '<p class="tb-muted" style="margin:0 0 0.85rem;">Học phí chuyển thẳng vào tài khoản cá nhân của bạn — nền tảng không thu hoa hồng trên học phí.</p>';
    html += '<div class="tb-field"><label for="inp-bank">Ngân hàng</label><select id="inp-bank" class="tb-select">' + bankOpts + "</select></div>";
    html += '<div class="tb-field"><label for="inp-acc-no">Số tài khoản</label><input id="inp-acc-no" class="tb-input" type="text" maxlength="32" value="' + TC.esc(t.bankAccNo || "") + '" placeholder="VD: 0987654321" /></div>';
    html += '<div class="tb-field"><label for="inp-acc-name">Tên chủ tài khoản (không dấu, in hoa)</label><input id="inp-acc-name" class="tb-input" type="text" maxlength="64" value="' + TC.esc(t.bankAccName || "") + '" placeholder="NGUYEN MINH ANH" /></div>';
    html += '<div class="tb-field"><label for="inp-tuition">Học phí (VNĐ)</label><input id="inp-tuition" class="tb-input" type="number" min="0" step="1000" value="' + TC.esc(String(t.tuitionVnd || 0)) + '" /></div>';
    html += '<div id="tp-qr-live" class="tb-qr-preview"></div>';
    html += '<div style="margin-top:1rem;"><button type="button" id="btn-save-brand" class="tb-btn tb-btn-primary" style="width:100%;">💾 Lưu cài đặt</button></div>';
    html += '<div id="tp-brand-status"></div>';
    html += "</div>";
    html += "</div>";

    panel.innerHTML = html;

    function updateLiveQr() {
      var box = $("tp-qr-live");
      if (!box) return;
      var bankId = $("inp-bank").value;
      var accNo = $("inp-acc-no").value.trim();
      var accName = $("inp-acc-name").value.trim();
      var amt = Number($("inp-tuition").value) || 0;
      var url = TC.buildVietQrUrl(bankId, accNo, accName, amt, "LOP " + state.slug.replace(/-/g, "").toUpperCase().slice(0, 12));
      if (!url) {
        box.innerHTML = '<div class="tb-muted">Nhập số tài khoản để xem trước mã VietQR.</div>';
        return;
      }
      box.innerHTML = '<img src="' + TC.esc(url) + '" alt="Xem trước VietQR" />' +
        '<div class="tb-pill">' + TC.esc(TC.getBankName(bankId) + " · " + TC.formatVnd(amt)) + "</div>";
    }
    updateLiveQr();

    ["inp-bank", "inp-acc-no", "inp-acc-name", "inp-tuition"].forEach(function (id) {
      var el = $(id);
      if (el) el.addEventListener("input", updateLiveQr);
      if (el) el.addEventListener("change", updateLiveQr);
    });

    panel.querySelectorAll("[data-accent-pick]").forEach(function (sw) {
      sw.addEventListener("click", function () {
        state.draftAccent = sw.getAttribute("data-accent-pick");
        applyTenantAccent(state.draftAccent);
        panel.querySelectorAll("[data-accent-pick]").forEach(function (other) {
          other.classList.toggle("active", other.getAttribute("data-accent-pick") === state.draftAccent);
        });
      });
    });

    var fileInp = $("inp-logo-file");
    if (fileInp) fileInp.addEventListener("change", async function () {
      var file = fileInp.files && fileInp.files[0];
      if (!file) return;
      try {
        var res = await TC.compressLogoFile(file);
        state.draftLogoUrl = res.dataUrl;
        $("tp-logo-preview").innerHTML = '<img src="' + TC.esc(res.dataUrl) + '" alt="Logo đã nén" />';
        var urlInp = $("inp-logo-url");
        if (urlInp) urlInp.value = "";
        showToast("Đã nén logo gọn nhẹ (" + Math.round(res.bytes / 1024) + "KB)!");
      } catch (err) {
        showToast(err.message || "Không xử lý được ảnh logo.");
      }
    });

    var urlInp = $("inp-logo-url");
    if (urlInp) urlInp.addEventListener("input", function () {
      var val = urlInp.value.trim();
      if (!val) return;
      if (TC.isSafeLogoUrl(val) && val.indexOf("https://") === 0) {
        state.draftLogoUrl = val;
        $("tp-logo-preview").innerHTML = '<img src="' + TC.esc(val) + '" alt="Xem trước logo" />';
      }
    });

    var clearBtn = $("btn-clear-logo");
    if (clearBtn) clearBtn.addEventListener("click", function () {
      state.draftLogoUrl = "";
      if (urlInp) urlInp.value = "";
      if (fileInp) fileInp.value = "";
      $("tp-logo-preview").textContent = getInitials($("inp-name").value || t.name);
      showToast("Đã xóa logo (bấm Lưu để áp dụng).");
    });

    $("btn-save-brand").addEventListener("click", async function () {
      var status = $("tp-brand-status");
      var manualUrl = $("inp-logo-url").value.trim();
      var logoToSave = manualUrl ? manualUrl : state.draftLogoUrl;
      if (logoToSave && !TC.isSafeLogoUrl(logoToSave)) {
        status.innerHTML = '<div class="tb-alert tb-alert-err">URL logo phải bắt đầu bằng https:// hoặc dùng nút tải ảnh nén tự động (≤ 48KB).</div>';
        return;
      }
      var patch = {
        name: $("inp-name").value.trim(),
        tagline: $("inp-tagline").value.trim(),
        logoUrl: logoToSave,
        accent: state.draftAccent,
        notice: $("inp-notice").value.trim(),
        freePreviewCount: Math.max(1, Math.min(15, Number($("inp-free-count").value) || 5)),
        bankId: $("inp-bank").value,
        bankAccNo: $("inp-acc-no").value.trim(),
        bankAccName: $("inp-acc-name").value.trim(),
        tuitionVnd: Math.max(0, Number($("inp-tuition").value) || 0)
      };
      if (!patch.name) {
        status.innerHTML = '<div class="tb-alert tb-alert-err">Tên lớp học không được để trống.</div>';
        return;
      }
      try {
        state.tenant = await TC.saveTenantSettings(state.slug, patch);
        state.draftLogoUrl = state.tenant.logoUrl || "";
        state.draftAccent = state.tenant.accent || "crimson";
        renderHeader();
        status.innerHTML = '<div class="tb-alert tb-alert-ok">✓ Đã lưu cài đặt thương hiệu &amp; VietQR!</div>';
        showToast("Đã lưu cài đặt lớp học!");
      } catch (err) {
        status.innerHTML = '<div class="tb-alert tb-alert-err">' + TC.esc(err.message || "Lỗi lưu cài đặt.") + "</div>";
      }
    });
  }

  /* ===== Tab 2: Decks & CSV/Excel Importer ===== */

  function renderDecksTab() {
    var panel = $("tp-panel-decks");
    if (!panel) return;
    var deckRows = state.decks.map(function (d) {
      var kindLabel = d.kind === "flashcard" ? "🗂 Flashcard" : "📝 Trắc nghiệm";
      return "<tr>" +
        "<td><strong>" + TC.esc(d.title) + "</strong><div class=\"tb-muted\">ID: " + TC.esc(d.id) + "</div></td>" +
        "<td>" + kindLabel + "</td>" +
        "<td>" + TC.esc(String(d.totalItems || 0)) + " mục</td>" +
        "<td>" + TC.esc(String(d.freePreviewCount || 5)) + " mục đầu</td>" +
        '<td><button type="button" class="tb-btn tb-btn-sm tb-btn-danger" data-del-deck="' + TC.esc(d.id) + '">Xóa</button></td>' +
        "</tr>";
    }).join("");

    var html = '<div class="tb-card">';
    html += '<div class="tb-card-head"><div><h2 class="tb-card-title">📚 Nhập bộ đề từ CSV / Excel / Google Sheets</h2><p class="tb-muted">Mỗi bộ đề đóng gói gọn 1 tài liệu (≤ 600 câu/thẻ, ≤ 750KB) để tối ưu tốc độ &amp; chi phí.</p></div>';
    html += '<div class="tb-row-flex">';
    html += '<button type="button" id="btn-dl-mcq-csv" class="tb-btn tb-btn-sm">⬇ Mẫu CSV Trắc nghiệm</button>';
    html += '<button type="button" id="btn-dl-fc-csv" class="tb-btn tb-btn-sm">⬇ Mẫu CSV Flashcard</button>';
    html += "</div></div>";

    html += '<div class="tb-grid-2">';
    html += '<div class="tb-field"><label for="inp-deck-title">Tên bộ đề</label><input id="inp-deck-title" class="tb-input" type="text" maxlength="120" placeholder="VD: Đề luyện đọc tuần 2" /></div>';
    html += '<div class="tb-field"><label for="inp-deck-kind">Loại bộ đề</label><select id="inp-deck-kind" class="tb-select"><option value="mcq">📝 Trắc nghiệm (MCQ + Giải thích + Mẹo nhớ)</option><option value="flashcard">🗂 Flashcard từ vựng / công thức</option></select></div>';
    html += "</div>";

    html += '<div class="tb-field"><label for="inp-csv-file">Tải file CSV (UTF-8)</label><input id="inp-csv-file" type="file" accept=".csv,.tsv,.txt,text/csv,text/tab-separated-values" /></div>';
    html += '<div class="tb-field"><label for="inp-csv-text">Hoặc copy-paste trực tiếp các dòng từ Excel / Google Sheets vào đây</label>';
    html += '<textarea id="inp-csv-text" class="tb-textarea" placeholder="Cột MCQ: question, optA, optB, optC, optD, answer (A/B/C/D hoặc 1-4), explain, tip&#10;Cột Flashcard: front, back, example, tip"></textarea></div>';

    html += '<div class="tb-row-flex">';
    html += '<button type="button" id="btn-parse-preview" class="tb-btn">👁 Xem trước dữ liệu</button>';
    html += '<button type="button" id="btn-save-deck" class="tb-btn tb-btn-primary">💾 Lưu bộ đề vào lớp</button>';
    html += "</div>";
    html += '<div id="tp-preview-box" style="margin-top:0.9rem;"></div>';
    html += "</div>";

    html += '<div class="tb-card">';
    html += '<h2 class="tb-card-title" style="margin-bottom:0.75rem;">Danh sách bộ đề hiện có (' + state.decks.length + ")</h2>";
    if (!state.decks.length) {
      html += '<div class="tb-empty">Chưa có bộ đề nào trong lớp.</div>';
    } else {
      html += '<div class="tb-table-wrap"><table class="tb-table"><thead><tr><th>Bộ đề</th><th>Loại</th><th>Số lượng</th><th>Học thử</th><th></th></tr></thead><tbody>' + deckRows + "</tbody></table></div>";
    }
    html += "</div>";

    panel.innerHTML = html;

    function renderPreviewBox() {
      var box = $("tp-preview-box");
      if (!box || !state.parsedPreview) return;
      var p = state.parsedPreview;
      var delimLabel = p.delimiter === "\t" ? "Tab (Excel/Sheets)" : (p.delimiter === ";" ? "Dấu chấm phẩy (;)" : "CSV dấu phẩy (,)");
      var out = '<div class="tb-alert ' + (p.items.length ? "tb-alert-ok" : "tb-alert-err") + '">' +
        "Đã đọc được <strong>" + p.items.length + "</strong> mục hợp lệ · " + p.errors.length + " dòng lỗi · Định dạng: " + TC.esc(delimLabel) + "</div>";
      if (p.errors.length) {
        out += '<div class="tb-alert tb-alert-err"><strong>Các dòng lỗi:</strong><br/>' + p.errors.slice(0, 8).map(TC.esc).join("<br/>") + (p.errors.length > 8 ? "<br/>…và " + (p.errors.length - 8) + " lỗi khác." : "") + "</div>";
      }
      if (p.items.length) {
        var sample = p.items.slice(0, 6);
        out += '<div class="tb-table-wrap"><table class="tb-table">';
        if (p.kind === "flashcard") {
          out += "<thead><tr><th>#</th><th>Mặt trước</th><th>Mặt sau</th><th>Ví dụ</th><th>Mẹo nhớ</th></tr></thead><tbody>";
          sample.forEach(function (it, idx) {
            out += "<tr><td>" + (idx + 1) + "</td><td><strong>" + TC.esc(it.front) + "</strong></td><td>" + TC.esc(it.back) + "</td><td>" + TC.esc(it.example) + "</td><td>" + TC.esc(it.tip) + "</td></tr>";
          });
        } else {
          out += "<thead><tr><th>#</th><th>Câu hỏi</th><th>Đáp án đúng</th><th>Giải thích</th><th>Mẹo nhớ</th></tr></thead><tbody>";
          sample.forEach(function (it, idx) {
            var letter = ["A", "B", "C", "D"][it.ans] || "?";
            out += "<tr><td>" + (idx + 1) + "</td><td>" + TC.esc(it.q) + "</td><td><strong>" + letter + ":</strong> " + TC.esc(it.opts[it.ans]) + "</td><td>" + TC.esc(it.explain) + "</td><td>" + TC.esc(it.tip) + "</td></tr>";
          });
        }
        out += "</tbody></table></div>";
        if (p.items.length > 6) {
          out += '<p class="tb-muted" style="margin-top:0.45rem;">Đang xem trước 6/' + p.items.length + " mục đầu.</p>";
        }
      }
      box.innerHTML = out;
    }
    if (state.parsedPreview) renderPreviewBox();

    $("btn-dl-mcq-csv").addEventListener("click", function () {
      downloadCsvFile("mau-trac-nghiem-lms.csv", TC.buildSampleCsv("mcq"));
      showToast("Đã tải file mẫu CSV Trắc nghiệm.");
    });
    $("btn-dl-fc-csv").addEventListener("click", function () {
      downloadCsvFile("mau-flashcard-lms.csv", TC.buildSampleCsv("flashcard"));
      showToast("Đã tải file mẫu CSV Flashcard.");
    });
    $("inp-csv-file").addEventListener("change", function () {
      var f = this.files && this.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        $("inp-csv-text").value = String(reader.result || "");
        showToast("Đã nạp file " + f.name + ". Bấm Xem trước để kiểm tra!");
      };
      reader.readAsText(f, "UTF-8");
    });

    function runParse() {
      var kind = $("inp-deck-kind").value;
      var raw = $("inp-csv-text").value;
      var parsed = kind === "flashcard" ? TC.parseFlashcardTable(raw) : TC.parseMcqTable(raw);
      state.parsedPreview = Object.assign({ kind: kind, title: $("inp-deck-title").value.trim() }, parsed);
      renderPreviewBox();
      return state.parsedPreview;
    }
    $("btn-parse-preview").addEventListener("click", runParse);

    $("btn-save-deck").addEventListener("click", async function () {
      var parsed = runParse();
      var title = $("inp-deck-title").value.trim();
      if (!title) { showToast("Vui lòng nhập Tên bộ đề."); return; }
      if (!parsed.items.length) { showToast("Chưa có câu/thẻ hợp lệ để lưu."); return; }
      try {
        await TC.saveDeck(state.slug, {
          title: title,
          kind: parsed.kind,
          items: parsed.items,
          freePreviewCount: (state.tenant && state.tenant.freePreviewCount) || 5
        });
        state.decks = await TC.listDeckPreviews(state.slug, { force: true });
        state.parsedPreview = null;
        renderDecksTab();
        showToast("Đã lưu bộ đề \"" + title + "\" (" + parsed.items.length + " mục)!");
      } catch (err) {
        showToast(err.message || "Lỗi lưu bộ đề.");
      }
    });

    panel.querySelectorAll("[data-del-deck]").forEach(function (btn) {
      btn.addEventListener("click", async function () {
        var did = btn.getAttribute("data-del-deck");
        if (!window.confirm("Xóa bộ đề \"" + did + "\" khỏi lớp học?")) return;
        try {
          await TC.deleteDeck(state.slug, did);
          state.decks = await TC.listDeckPreviews(state.slug, { force: true });
          renderDecksTab();
          showToast("Đã xóa bộ đề.");
        } catch (err) {
          showToast(err.message || "Không xóa được bộ đề.");
        }
      });
    });
  }

  /* ===== Tab 3: Students & Quota-Enforced Bulk Invites ===== */

  function renderStudentsTab() {
    var panel = $("tp-panel-students");
    if (!panel || !state.tenant) return;
    var limit = Math.max(1, Number(state.tenant.maxStudents) || 30);
    var activeCount = state.invites.filter(function (x) { return x.active === true; }).length;
    var pct = Math.min(100, Math.round((activeCount / limit) * 100));
    var q = state.studentQuery.trim().toLowerCase();
    var filtered = state.invites.filter(function (x) {
      if (!q) return true;
      return String(x.email || "").toLowerCase().indexOf(q) >= 0;
    });

    var rows = filtered.map(function (inv) {
      var act = inv.active === true;
      return "<tr>" +
        "<td><strong>" + TC.esc(inv.email) + "</strong></td>" +
        '<td><span class="tb-pill ' + (act ? "tb-pill-ok" : "tb-pill-warn") + '">' + (act ? "Đang mở" : "Tạm tắt") + "</span></td>" +
        '<td><div class="tb-row-flex">' +
        '<button type="button" class="tb-btn tb-btn-sm" data-toggle-inv="' + TC.esc(inv.email) + '" data-next-active="' + (act ? "0" : "1") + '">' + (act ? "Tắt quyền" : "Bật lại") + "</button>" +
        '<button type="button" class="tb-btn tb-btn-sm tb-btn-danger" data-del-inv="' + TC.esc(inv.email) + '">Xóa</button>' +
        "</div></td></tr>";
    }).join("");

    var html = '<div class="tb-card">';
    html += '<h2 class="tb-card-title" style="margin-bottom:0.65rem;">👥 Hạn mức học viên gói lớp</h2>';
    html += '<div class="tb-quota-meta"><span>Đang kích hoạt: <strong>' + activeCount + " / " + limit + " HV</strong></span><span>Còn trống: <strong>" + Math.max(0, limit - activeCount) + " chỗ</strong></span></div>";
    html += '<div class="tb-progress-track"><div id="tp-quota-fill" class="tb-progress-fill"></div></div>';
    html += "</div>";

    html += '<div class="tb-card">';
    html += '<h2 class="tb-card-title" style="margin-bottom:0.5rem;">Cấp quyền hàng loạt bằng Gmail</h2>';
    html += '<p class="tb-muted" style="margin:0 0 0.7rem;">Nhập mỗi Gmail một dòng (hoặc cách nhau bằng dấu phẩy). Hệ thống tự chặn nếu vượt trần gói <strong>' + limit + " HV</strong>.</p>";
    html += '<textarea id="inp-bulk-emails" class="tb-textarea" placeholder="hocvien1@gmail.com&#10;hocvien2@gmail.com&#10;hocvien3@gmail.com"></textarea>';
    html += '<div style="margin-top:0.7rem;"><button type="button" id="btn-bulk-add" class="tb-btn tb-btn-primary">✨ Cấp quyền hàng loạt</button></div>';
    html += '<div id="tp-invite-status"></div>';
    html += "</div>";

    html += '<div class="tb-card">';
    html += '<div class="tb-card-head"><h2 class="tb-card-title">Danh sách học viên (' + state.invites.length + ')</h2><input id="inp-search-inv" class="tb-input" style="max-width:260px;" type="search" value="' + TC.esc(state.studentQuery) + '" placeholder="Tìm Gmail…" /></div>';
    if (!filtered.length) {
      html += '<div class="tb-empty">Không có học viên nào khớp.</div>';
    } else {
      html += '<div class="tb-table-wrap"><table class="tb-table"><thead><tr><th>Gmail học viên</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody>' + rows + "</tbody></table></div>";
    }
    html += "</div>";

    panel.innerHTML = html;
    var qFill = $("tp-quota-fill");
    if (qFill) qFill.style.width = pct + "%";

    $("btn-bulk-add").addEventListener("click", async function () {
      var box = $("tp-invite-status");
      var raw = $("inp-bulk-emails").value;
      var by = TC.getUserEmailLower(state.user) || (state.isDemoMode ? "demo-teacher" : "teacher");
      try {
        var res = await TC.bulkAddInvites(state.slug, raw, limit, by);
        state.invites = await TC.listInvites(state.slug);
        renderStudentsTab();
        var msg = "✓ Đã cấp quyền thêm " + res.added + " học viên" + (res.skipped ? " (bỏ qua " + res.skipped + " Gmail đã mở)" : "") + (res.invalid.length ? " · " + res.invalid.length + " dòng sai định dạng" : "") + ".";
        var newBox = $("tp-invite-status");
        if (newBox) newBox.innerHTML = '<div class="tb-alert tb-alert-ok">' + TC.esc(msg) + "</div>";
        showToast("Đã cấp quyền thành công!");
      } catch (err) {
        box.innerHTML = '<div class="tb-alert tb-alert-err">' + TC.esc(err.message || "Không cấp được quyền.") + "</div>";
      }
    });

    var sInp = $("inp-search-inv");
    if (sInp) sInp.addEventListener("input", function () {
      state.studentQuery = sInp.value;
      var pos = sInp.selectionStart;
      renderStudentsTab();
      var nf = $("inp-search-inv");
      if (nf) { nf.focus(); try { nf.setSelectionRange(pos, pos); } catch (_e) {} }
    });

    panel.querySelectorAll("[data-toggle-inv]").forEach(function (btn) {
      btn.addEventListener("click", async function () {
        var em = btn.getAttribute("data-toggle-inv");
        var next = btn.getAttribute("data-next-active") === "1";
        try {
          await TC.toggleInvite(state.slug, em, next);
          state.invites = await TC.listInvites(state.slug);
          renderStudentsTab();
          showToast(next ? "Đã bật lại quyền cho " + em : "Đã tạm tắt quyền cho " + em);
        } catch (err) {
          showToast(err.message || "Lỗi cập nhật trạng thái.");
        }
      });
    });

    panel.querySelectorAll("[data-del-inv]").forEach(function (btn) {
      btn.addEventListener("click", async function () {
        var em = btn.getAttribute("data-del-inv");
        if (!window.confirm("Xóa " + em + " khỏi danh sách học viên?")) return;
        try {
          await TC.deleteInvite(state.slug, em);
          state.invites = await TC.listInvites(state.slug);
          renderStudentsTab();
          showToast("Đã xóa học viên.");
        } catch (err) {
          showToast(err.message || "Lỗi xóa học viên.");
        }
      });
    });
  }

  /* ===== Tab 4: Scores CSV Export & 3-Step Self-Serve Guide ===== */

  function renderScoresTab() {
    var panel = $("tp-panel-scores");
    if (!panel || !state.tenant) return;
    var plan = TC.getPlanMeta(state.tenant.planId);
    var rows = state.members.map(function (m, idx) {
      var last = m.lastSeenMs ? new Date(m.lastSeenMs).toLocaleString("vi-VN") : "—";
      return "<tr>" +
        "<td>" + (idx + 1) + "</td>" +
        "<td><strong>" + TC.esc(m.displayName || "Học viên") + "</strong></td>" +
        "<td><strong>" + TC.esc(String(m.bestScore || 0)) + "%</strong></td>" +
        "<td>" + TC.esc(String(m.attempts || 0)) + "</td>" +
        "<td>" + TC.esc(String(m.totalCorrect || 0)) + "/" + TC.esc(String(m.totalAnswered || 0)) + "</td>" +
        "<td>" + TC.esc(last) + "</td></tr>";
    }).join("");

    var html = '<div class="tb-card">';
    html += '<div class="tb-card-head"><div><h2 class="tb-card-title">📊 Bảng điểm học viên (' + state.members.length + ')</h2><p class="tb-muted">Xuất CSV đã chống lỗi formula-injection để mở an toàn bằng Excel.</p></div>';
    html += '<button type="button" id="btn-export-scores" class="tb-btn tb-btn-primary">⬇ Xuất CSV điểm</button></div>';
    if (!state.members.length) {
      html += '<div class="tb-empty">Chưa có dữ liệu điểm thi thử.</div>';
    } else {
      html += '<div class="tb-table-wrap"><table class="tb-table"><thead><tr><th>#</th><th>Tên hiển thị</th><th>Điểm cao nhất</th><th>Lượt thi</th><th>Đúng/Tổng</th><th>Lần cuối</th></tr></thead><tbody>' + rows + "</tbody></table></div>";
    }
    html += "</div>";

    html += '<div class="tb-card">';
    html += '<h2 class="tb-card-title">📖 Hướng dẫn tự vận hành 3 bước</h2>';
    html += '<p class="tb-muted" style="margin:0.25rem 0 0;">Đóng gói sẵn để bạn tự quản lý lớp 100% — không cần nhắn kỹ thuật mỗi tuần.</p>';
    html += '<div class="tb-guide-grid">';
    html += '<div class="tb-guide-card"><span class="tb-guide-step">1</span><h4>Chuẩn bị file CSV / Excel</h4><p>Vào tab <strong>Bộ đề</strong> tải file mẫu. Điền câu hỏi, 4 đáp án, đáp án đúng (A–D hoặc 1–4), giải thích và mẹo nhớ. Có thể copy-paste thẳng từ Google Sheets.</p></div>';
    html += '<div class="tb-guide-card"><span class="tb-guide-step">2</span><h4>Thu học phí VietQR &amp; cấp Gmail</h4><p>Cấu hình tài khoản ngân hàng ở tab <strong>Thương hiệu &amp; Học phí</strong>. Học viên quét QR chuyển thẳng cho bạn, sau đó bạn dán Gmail vào tab <strong>Học viên</strong> để mở khóa tức thì.</p></div>';
    html += '<div class="tb-guide-card"><span class="tb-guide-step">3</span><h4>Giới hạn gói đóng hộp</h4><p>Lớp đang dùng gói <strong>' + TC.esc(plan.label) + "</strong> (≤ 600 câu/bộ đề, ≤ 750KB/file, tối đa " + TC.esc(String(state.tenant.maxStudents || plan.maxStudents)) + " HV hoạt động). Cần nâng gói vui lòng báo trước 24h.</p></div>";
    html += "</div></div>";

    panel.innerHTML = html;

    $("btn-export-scores").addEventListener("click", function () {
      var csvRows = [["hang", "ten_hien_thi", "diem_cao_nhat", "luot_thi", "cau_dung", "tong_cau", "lan_cuoi"]];
      state.members.forEach(function (m, idx) {
        csvRows.push([
          idx + 1,
          m.displayName || "Học viên",
          m.bestScore || 0,
          m.attempts || 0,
          m.totalCorrect || 0,
          m.totalAnswered || 0,
          m.lastSeenMs ? new Date(m.lastSeenMs).toISOString() : ""
        ]);
      });
      var content = "\uFEFF" + csvRows.map(function (r) { return r.map(TC.csvCell).join(","); }).join("\r\n");
      downloadCsvFile("diem-lop-" + state.slug + ".csv", content);
      showToast("Đã xuất file CSV bảng điểm!");
    });
  }

  /* ===== Tab Switching & Bootstrap ===== */

  function switchTab(tab) {
    state.activeTab = tab;
    document.querySelectorAll(".tb-tab[data-tp-tab]").forEach(function (btn) {
      var act = btn.getAttribute("data-tp-tab") === tab;
      btn.classList.toggle("active", act);
      btn.setAttribute("aria-selected", String(act));
    });
    ["brand", "decks", "students", "scores"].forEach(function (id) {
      var el = $("tp-panel-" + id);
      if (el) el.classList.toggle("tb-hidden", id !== tab);
    });
    if (tab === "brand") renderBrandTab();
    else if (tab === "decks") renderDecksTab();
    else if (tab === "students") renderStudentsTab();
    else if (tab === "scores") renderScoresTab();
  }

  async function bootWorkspace() {
    if (!state.tenant) {
      renderGuard("not-found");
      return;
    }
    if (TC.isDemoSlug(state.slug) && !state.demoFlag && !TC.isPlatformAdmin(state.user)) {
      renderGuard("demo-hint");
      return;
    }
    if (!canAccessTeacher()) {
      renderGuard("denied", state.user ? "Tài khoản hiện tại không phải chủ lớp này." : "Vui lòng đăng nhập bằng Gmail giáo viên sở hữu lớp.");
      return;
    }
    $("tp-guard-box").classList.add("tb-hidden");
    $("tp-workspace").classList.remove("tb-hidden");
    state.draftLogoUrl = state.tenant.logoUrl || "";
    state.draftAccent = state.tenant.accent || "crimson";
    state.decks = await TC.listDeckPreviews(state.slug, { force: true });
    state.invites = await TC.listInvites(state.slug).catch(function () { return []; });
    state.members = await TC.listMembers(state.slug).catch(function () { return []; });
    renderHeader();
    switchTab(state.activeTab);
  }

  function bindStaticEvents() {
    document.querySelectorAll(".tb-tab[data-tp-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () { switchTab(btn.getAttribute("data-tp-tab")); });
    });
    $("btn-copy-class-link").addEventListener("click", function () {
      copyText(getClassUrl(), "Đã sao chép link lớp học!");
    });
    $("btn-tp-theme").addEventListener("click", function () {
      if (window.LMSTheme && typeof window.LMSTheme.toggle === "function") window.LMSTheme.toggle();
      else {
        var cur = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", cur);
      }
      syncThemeBtn();
      applyTenantAccent(state.draftAccent || (state.tenant && state.tenant.accent));
    });
    document.addEventListener("ket-auth-user", async function (ev) {
      state.user = ev && ev.detail ? ev.detail.user : null;
      state.authResolved = true;
      if (!state.isDemoMode) {
        if (!state.tenant) state.tenant = await TC.loadTenant(state.slug, { force: true }).catch(function () { return null; });
        await bootWorkspace();
      }
    });
  }

  async function init() {
    syncThemeBtn();
    bindStaticEvents();
    if (window.KETAuth && typeof window.KETAuth.getUser === "function") {
      state.user = window.KETAuth.getUser();
    }
    try {
      state.tenant = await TC.loadTenant(state.slug);
    } catch (_e) {
      state.tenant = null;
    }
    await bootWorkspace();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
