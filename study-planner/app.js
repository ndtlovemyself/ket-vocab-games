/*
 * LMS Của NDT — Smart Syllabus-to-Roadmap Planner (study-planner/app.js)
 * Zero-CDN client-side parser for .txt / .md / .csv / .docx (ZIP Central Directory + DecompressionStream) / .pdf (local PDF.js 3.11.174 + ToUnicode CMap + mojibake guard)
 * Spaced-repetition roadmap generator tailored to study days + daily minutes + target score (5-6 / 7-8 / 9-10).
 */
(function () {
  "use strict";

  var root = document.getElementById("sp-root");
  if (!root) return;

  var STORAGE_KEY = "lms_study_planners_v1";
  var DRAFT_KEY = "lms_personal_req_draft_v1";

  var SAMPLES = {
    csvh: {
      subject: "Cơ sở văn hóa Việt Nam",
      format: "mixed",
      text: "Chương 1. Đặc trưng và chức năng của văn hóa\n- Định nghĩa văn hóa của Trần Ngọc Thêm (4 từ khóa)\n- 4 cặp đặc trưng và chức năng\nChương 2. Loại hình văn hóa gốc nông nghiệp\n- Nhận thức, tổ chức cộng đồng, ứng xử tự nhiên và xã hội\nChương 3. Triết lý âm dương & Thuyết ngũ hành\n- Quy luật thành tố và quan hệ âm dương\n- Tương sinh và tương khắc ngũ hành\nChương 4. Làng xã Việt Nam truyền thống\n- Tính cộng đồng (sân đình, bến nước, cây đa)\n- Tính tự trị (lũy tre, hương ước)\nChương 5. Tín ngưỡng truyền thống & Ẩm thực Việt Nam\n- Phồn thực, thờ tổ tiên, Thổ công, Thành hoàng\n- 5 đặc trưng ẩm thực Việt Nam\nChương 6. Kiến trúc và điêu khắc Chăm\n- Dương tính trong kiến trúc tháp và phù điêu"
    },
    triet: {
      subject: "Triết học Mác – Lênin",
      format: "mixed",
      text: "Chương 1. Khái lược về triết học & Triết học Mác – Lênin\n- Vấn đề cơ bản của triết học (2 mặt)\n- Điều kiện ra đời triết học Mác\nChương 2. Vật chất và ý thức\n- Định nghĩa vật chất của V.I.Lênin\n- Nguồn gốc, bản chất và kết cấu của ý thức\n- Mối quan hệ biện chứng giữa vật chất và ý thức\nChương 3. Hai nguyên lý & 3 quy luật cơ bản\n- Nguyên lý mối liên hệ phổ biến và sự phát triển\n- Quy luật Lượng – Chất\n- Quy luật Mâu thuẫn\n- Quy luật Phủ định của phủ định\nChương 4. Lý luận nhận thức duy vật biện chứng\n- Vai trò của thực tiễn đối với nhận thức\n- Tính chất của chân lý\nChương 5. Chủ nghĩa duy vật lịch sử\n- Quy luật LLSX – QHSX & vận dụng tại Việt Nam\n- Cơ sở hạ tầng và Kiến trúc thượng tầng\n- Tồn tại xã hội và Ý thức xã hội"
    },
    tlhdc: {
      subject: "Tâm lý học đại cương",
      format: "mixed",
      text: "Chương 1. Bản chất hiện tượng tâm lý người\n- Đối tượng, nhiệm vụ và phương pháp nghiên cứu\n- Tâm lý là chức năng của não và có bản chất xã hội – lịch sử\nChương 2. Hoạt động và Giao tiếp\n- Vai trò của hoạt động và giao tiếp đối với tâm lý\nChương 3. Nhận thức cảm tính\n- Cảm giác và các quy luật cảm giác\n- Tri giác và các quy luật tri giác\nChương 4. Nhận thức lý tính & Trí nhớ\n- Tư duy và tưởng tượng\n- Các quá trình trí nhớ và cách ghi nhớ hiệu quả\nChương 5. Tình cảm, Ý chí & Thói quen – Kỹ xảo\n- 6 quy luật tình cảm\n- Phẩm chất ý chí\n- So sánh thói quen và kỹ xảo\nChương 6. Nhân cách\n- 4 yếu tố ảnh hưởng sự hình thành nhân cách"
    }
  };

  var TIER_META = {
    "5-6": {
      label: "5–6đ · Qua môn an toàn",
      desc: "Tập trung ~70% nội dung cốt lõi nhất, thuộc khung định nghĩa & ý chính.",
      depth: "Nắm chắc định nghĩa ngắn + gạch đầu dòng chính.",
      coverageRatio: 0.72
    },
    "7-8": {
      label: "7–8đ · Khá chắc tay",
      desc: "Phủ đủ 100% chương/câu đề cương, luyện dàn ý 3 phần & ôn lặp ngắt quãng.",
      depth: "Lập dàn ý Mở–Thân–Kết + 1 ví dụ minh họa mỗi ý.",
      coverageRatio: 1.0
    },
    "9-10": {
      label: "9–10đ · Giỏi / Xuất sắc",
      desc: "Phủ sâu 100%, thêm so sánh phản biện, mẹo nhớ, bẫy mất điểm & thi thử bấm giờ.",
      depth: "Phân tích sâu, so sánh đối chiếu, dẫn chứng thực tiễn & diệt bẫy.",
      coverageRatio: 1.0
    }
  };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function todayIso() {
    var d = new Date(Date.now() + 7 * 3600000);
    return d.toISOString().slice(0, 10);
  }

  function addDaysIso(iso, n) {
    var p = String(iso || todayIso()).split("-").map(Number);
    var dt = new Date(Date.UTC(p[0], (p[1] || 1) - 1, p[2] || 1));
    dt.setUTCDate(dt.getUTCDate() + n);
    return dt.getUTCDate().toString().padStart(2, "0") + "/" + (dt.getUTCMonth() + 1).toString().padStart(2, "0") + "/" + dt.getUTCFullYear();
  }

  // ==================== ZERO-CDN FILE EXTRACTORS ====================
  var PDFJS_VER = "3.11.174";
  var pdfJsPromise = null;

  function loadPdfJs() {
    if (window.pdfjsLib && typeof window.pdfjsLib.getDocument === "function") {
      if (window.pdfjsLib.GlobalWorkerOptions && !window.pdfjsLib.GlobalWorkerOptions.workerSrc) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = "./vendor/pdf.worker.min.js?v=" + PDFJS_VER;
      }
      return Promise.resolve(window.pdfjsLib);
    }
    if (pdfJsPromise) return pdfJsPromise;
    pdfJsPromise = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "./vendor/pdf.min.js?v=" + PDFJS_VER;
      s.async = true;
      s.onload = function () {
        if (!window.pdfjsLib || typeof window.pdfjsLib.getDocument !== "function") {
          pdfJsPromise = null;
          reject(new Error("Không khởi tạo được bộ đọc PDF nội bộ (pdfjsLib)."));
          return;
        }
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = "./vendor/pdf.worker.min.js?v=" + PDFJS_VER;
        resolve(window.pdfjsLib);
      };
      s.onerror = function () {
        pdfJsPromise = null;
        reject(new Error("Không tải được bộ đọc PDF nội bộ (./vendor/pdf.min.js)."));
      };
      document.head.appendChild(s);
    });
    return pdfJsPromise;
  }

  async function inflateBytes(bytes, fmt) {
    if (typeof DecompressionStream === "undefined") {
      throw new Error("Trình duyệt chưa hỗ trợ DecompressionStream để giải nén tệp.");
    }
    var ds = new DecompressionStream(fmt);
    var writer = ds.writable.getWriter();
    writer.write(bytes);
    writer.close();
    var res = new Response(ds.readable);
    var buf = await res.arrayBuffer();
    return new Uint8Array(buf);
  }

  function locateZipEntryViaCentralDir(bytes, dv, targetName) {
    var dec = new TextDecoder("utf-8");
    var minOff = Math.max(0, bytes.length - 65557);
    var eocd = -1;
    for (var i = bytes.length - 22; i >= minOff; i--) {
      if (dv.getUint32(i, true) === 0x06054b50) {
        eocd = i;
        break;
      }
    }
    if (eocd < 0) return null;
    var totalEntries = dv.getUint16(eocd + 10, true);
    var cdOffset = dv.getUint32(eocd + 16, true);
    var off = cdOffset;
    for (var e = 0; e < totalEntries && off + 46 <= bytes.length; e++) {
      if (dv.getUint32(off, true) !== 0x02014b50) break;
      var method = dv.getUint16(off + 10, true);
      var compSize = dv.getUint32(off + 20, true);
      var nameLen = dv.getUint16(off + 28, true);
      var extraLen = dv.getUint16(off + 30, true);
      var commentLen = dv.getUint16(off + 32, true);
      var localOff = dv.getUint32(off + 42, true);
      var entryName = dec.decode(bytes.slice(off + 46, off + 46 + nameLen));
      if (entryName === targetName) {
        if (localOff + 30 > bytes.length || dv.getUint32(localOff, true) !== 0x04034b50) return null;
        var lNameLen = dv.getUint16(localOff + 26, true);
        var lExtraLen = dv.getUint16(localOff + 28, true);
        var dataStart = localOff + 30 + lNameLen + lExtraLen;
        return { method: method, dataStart: dataStart, dataEnd: dataStart + compSize };
      }
      off += 46 + nameLen + extraLen + commentLen;
    }
    return null;
  }

  function extractDocxParagraphText(p) {
    var out = "";
    var walker = document.createTreeWalker(p, NodeFilter.SHOW_ELEMENT, null);
    var node;
    while ((node = walker.nextNode())) {
      var ln = node.localName || node.tagName;
      if (ln === "t" || ln === "w:t") {
        out += node.textContent || "";
      } else if (ln === "tab" || ln === "w:tab") {
        out += "\t";
      } else if (ln === "br" || ln === "w:br" || ln === "cr" || ln === "w:cr") {
        out += "\n";
      }
    }
    return out.replace(/[ \t]+/g, " ").trim();
  }

  async function extractDocxText(arrayBuffer) {
    var bytes = new Uint8Array(arrayBuffer);
    var dv = new DataView(arrayBuffer);
    var xmlBytes = null;
    var entry = locateZipEntryViaCentralDir(bytes, dv, "word/document.xml");
    if (entry) {
      var rawCd = bytes.slice(entry.dataStart, entry.dataEnd);
      if (entry.method === 0) xmlBytes = rawCd;
      else if (entry.method === 8) xmlBytes = await inflateBytes(rawCd, "deflate-raw");
      else throw new Error("Định dạng nén DOCX không hỗ trợ (method " + entry.method + ").");
    } else {
      // Fallback: scan local file headers (supports minimal/synthetic ZIPs without EOCD)
      var off = 0;
      while (off + 30 <= bytes.length) {
        var sig = dv.getUint32(off, true);
        if (sig !== 0x04034b50) break;
        var flags = dv.getUint16(off + 6, true);
        var method = dv.getUint16(off + 8, true);
        var compSize = dv.getUint32(off + 18, true);
        var nameLen = dv.getUint16(off + 26, true);
        var extraLen = dv.getUint16(off + 28, true);
        var nameBytes = bytes.slice(off + 30, off + 30 + nameLen);
        var entryName = new TextDecoder("utf-8").decode(nameBytes);
        var dataStart = off + 30 + nameLen + extraLen;
        var actualCompSize = compSize;
        if ((flags & 0x08) && actualCompSize === 0) {
          var next = dataStart;
          while (next + 4 <= bytes.length) {
            var s2 = dv.getUint32(next, true);
            if (s2 === 0x08074b50 || s2 === 0x04034b50 || s2 === 0x02014b50) {
              actualCompSize = next - dataStart;
              break;
            }
            next++;
          }
        }
        var dataEnd = dataStart + actualCompSize;
        if (entryName === "word/document.xml") {
          var raw = bytes.slice(dataStart, dataEnd);
          if (method === 0) xmlBytes = raw;
          else if (method === 8) xmlBytes = await inflateBytes(raw, "deflate-raw");
          else throw new Error("Định dạng nén DOCX không hỗ trợ (method " + method + ").");
          break;
        }
        off = dataEnd;
        if ((flags & 0x08) && off + 4 <= bytes.length && dv.getUint32(off, true) === 0x08074b50) off += 16;
      }
    }
    if (!xmlBytes) {
      throw new Error("Không tìm thấy word/document.xml trong tệp .docx.");
    }
    var xmlText = new TextDecoder("utf-8").decode(xmlBytes);
    var doc = new DOMParser().parseFromString(xmlText, "application/xml");
    var paras = Array.from(doc.getElementsByTagName("w:p"));
    var lines = [];
    paras.forEach(function (p) {
      var t = extractDocxParagraphText(p);
      if (!t) return;
      t.split(/\r?\n/).forEach(function (sub) {
        var trimmed = sub.trim();
        if (trimmed) lines.push(trimmed);
      });
    });
    return lines.join("\n").normalize("NFC");
  }

  var VALID_VI_LETTER_RE = /[A-Za-zÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚÝàáâãèéêìíòóôõùúýĂăĐđĨĩŨũƠơƯưẠ-ỹ]/;
  var UNICODE_LETTER_RE = null;
  try { UNICODE_LETTER_RE = new RegExp("\\p{L}", "u"); } catch (_e) { UNICODE_LETTER_RE = /[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]/; }
  var CTRL_OR_REPLACE_RE = /[\uFFFD\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/;
  var MID_WORD_SYM_RE = /[A-Za-zÀ-ỹ][@`~^<>\\|;$#][A-Za-zÀ-ỹ]/g;

  function assessExtractedTextQuality(text) {
    var normalized = String(text || "").normalize("NFC");
    var compact = normalized.replace(/\s+/g, "");
    var total = compact.length;
    if (total < 30) {
      return {
        ok: false,
        reason: "scanned",
        message: "Tệp PDF này là bản scan/ảnh (không có lớp chữ) nên máy không trích được văn bản. Hãy copy văn bản đề cương dán vào ô bên dưới, hoặc mở PDF bằng Google Docs để chuyển sang .docx rồi tải lại."
      };
    }
    var replacementCount = 0;
    var validLetters = 0;
    var digits = 0;
    var allLetters = 0;
    for (var i = 0; i < total; i++) {
      var ch = compact[i];
      if (CTRL_OR_REPLACE_RE.test(ch)) {
        replacementCount++;
        continue;
      }
      if (VALID_VI_LETTER_RE.test(ch)) {
        validLetters++;
        allLetters++;
      } else if (ch >= "0" && ch <= "9") {
        digits++;
      } else if (UNICODE_LETTER_RE.test(ch)) {
        allLetters++;
      }
    }
    var weirdLetters = allLetters - validLetters;
    var validRatio = (validLetters + digits) / total;
    var words = normalized.trim().split(/\s+/).filter(Boolean);
    var midMatches = normalized.match(MID_WORD_SYM_RE) || [];
    if (
      replacementCount / total > 0.03 ||
      validRatio < 0.45 ||
      (allLetters >= 30 && weirdLetters / allLetters > 0.08) ||
      (words.length >= 15 && midMatches.length / words.length > 0.08)
    ) {
      return {
        ok: false,
        reason: "mojibake",
        stats: { total: total, replacementCount: replacementCount, validRatio: validRatio, weirdLetters: weirdLetters, allLetters: allLetters, midSym: midMatches.length },
        message: "Tệp PDF này dùng bảng mã font đặc biệt hoặc bị khóa chống copy (thường gặp ở bản tải từ Scribd/Studocu) nên chữ trích ra bị mã hóa lỗi. Hệ thống đã chặn không dán ký tự rác vào ô đề cương — bạn hãy copy text từ file gốc Word/Google Docs hoặc lưu sang .docx rồi tải lại."
      };
    }
    return { ok: true, normalized: normalized };
  }

  function rebuildPdfPageLines(items) {
    if (!Array.isArray(items) || !items.length) return [];
    var lines = [];
    var cur = "";
    var lastY = null;
    var lastXEnd = null;
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (!it || typeof it.str !== "string") continue;
      var s = it.str;
      var tr = Array.isArray(it.transform) ? it.transform : [1, 0, 0, 1, 0, 0];
      var x = Number(tr[4]) || 0;
      var y = Number(tr[5]) || 0;
      var w = Number(it.width) || 0;
      if (lastY !== null && Math.abs(y - lastY) > 2.5) {
        var flushed = cur.replace(/[ \t]+/g, " ").trim();
        if (flushed && !/^\d{1,4}$/.test(flushed)) lines.push(flushed);
        cur = "";
        lastXEnd = null;
      } else if (cur && lastXEnd !== null && s.trim() && x - lastXEnd > 1.5 && !/\s$/.test(cur) && !/^\s/.test(s)) {
        cur += " ";
      }
      cur += s;
      if (it.hasEOL) {
        var eolLine = cur.replace(/[ \t]+/g, " ").trim();
        if (eolLine && !/^\d{1,4}$/.test(eolLine)) lines.push(eolLine);
        cur = "";
        lastY = null;
        lastXEnd = null;
      } else {
        lastY = y;
        lastXEnd = x + w;
      }
    }
    var tail = cur.replace(/[ \t]+/g, " ").trim();
    if (tail && !/^\d{1,4}$/.test(tail)) lines.push(tail);
    return lines;
  }

  async function extractPdfText(arrayBuffer, onProgress) {
    var pdfjsLib = await loadPdfJs();
    var dataCopy = new Uint8Array(arrayBuffer.slice ? arrayBuffer.slice(0) : arrayBuffer);
    var loadingTask = pdfjsLib.getDocument({
      data: dataCopy,
      isEvalSupported: false,
      useSystemFonts: false,
      disableFontFace: true,
      verbosity: 0
    });
    var pdf = null;
    try {
      pdf = await loadingTask.promise;
      var maxPages = Math.min(pdf.numPages || 0, 120);
      var allLines = [];
      var charCount = 0;
      for (var p = 1; p <= maxPages; p++) {
        if (typeof onProgress === "function") onProgress(p, maxPages, pdf.numPages);
        var page = await pdf.getPage(p);
        var tc = await page.getTextContent({ normalizeWhitespace: false });
        var pLines = rebuildPdfPageLines(tc && tc.items);
        for (var k = 0; k < pLines.length; k++) {
          allLines.push(pLines[k]);
          charCount += pLines[k].length + 1;
        }
        if (typeof page.cleanup === "function") page.cleanup();
        if (charCount > 80000) break;
      }
      var joined = allLines.join("\n").normalize("NFC").trim();
      var quality = assessExtractedTextQuality(joined);
      if (!quality.ok) {
        throw new Error(quality.message);
      }
      return quality.normalized;
    } finally {
      if (pdf && typeof pdf.destroy === "function") {
        try { await pdf.destroy(); } catch (_e) {}
      }
    }
  }

  // ==================== SYLLABUS PARSER & ROADMAP GENERATOR ====================
  function mergeOrphanHeadingLines(lines) {
    var orphanRe = /^(?:[IVX]{1,4}\.|(?:chương|phần|chủ đề|bài|chuyên đề|mục|unit|chapter|topic|lesson|part|module)\s*(?:\d+|[IVX]{1,4})[:.)]?)$/i;
    var merged = [];
    for (var i = 0; i < lines.length; i++) {
      var cur = lines[i];
      if (orphanRe.test(cur) && i + 1 < lines.length && lines[i + 1].length <= 160 && !orphanRe.test(lines[i + 1])) {
        merged.push((cur + " " + lines[i + 1]).replace(/\s+/g, " ").trim());
        i++;
      } else {
        merged.push(cur);
      }
    }
    return merged;
  }

  function chunkTopicsIntoGroups(list, groupSize) {
    var groups = [];
    for (var i = 0; i < list.length; i += groupSize) {
      var slice = list.slice(i, i + groupSize);
      var firstShort = slice[0].title.replace(/\s+/g, " ").slice(0, 32);
      var lastShort = slice[slice.length - 1].title.replace(/\s+/g, " ").slice(0, 32);
      groups.push({
        title: "Nhóm " + (groups.length + 1) + " (" + firstShort + " → " + lastShort + ")",
        subItems: slice.map(function (item) { return item.title; })
      });
    }
    return groups;
  }

  function parseSyllabusTopics(rawText) {
    var rawLines = String(rawText || "").normalize("NFC").split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    var lines = mergeOrphanHeadingLines(rawLines);
    var majorHeadRe = /^(?:chương|phần|chủ đề|chuyên đề|unit|chapter|part|module)\s*(?:\d+|[IVX]{1,4})\b|^[IVX]{1,4}\.\s+\S/i;
    var minorHeadRe = /^(?:bài|câu|mục|topic|lesson)\s*(?:\d+|[IVX]{1,4})\b|^\d+[.)]\s+[A-ZÀ-Ỹ]/i;

    var majorHits = lines.filter(function (line) {
      return line.length <= 160 && !/^[-•*]/.test(line) && majorHeadRe.test(line);
    }).length;
    var useMajorOnly = majorHits >= 2;

    var topics = [];
    var current = null;

    lines.forEach(function (line) {
      var isBullet = /^[-•*]/.test(line);
      var isMajor = !isBullet && line.length <= 160 && majorHeadRe.test(line);
      var isMinor = !isBullet && line.length <= 160 && minorHeadRe.test(line);
      var isHead = useMajorOnly ? isMajor : (isMajor || isMinor);
      if (isHead) {
        if (current) topics.push(current);
        current = { title: line.replace(/\s+/g, " ").trim(), subItems: [] };
      } else if (current) {
        current.subItems.push(line.replace(/^[-•*+]\s*/, "").trim());
      } else {
        current = { title: line.replace(/^[-•*+]\s*/, "").trim(), subItems: [] };
      }
    });
    if (current) topics.push(current);

    if (topics.length === 1 && topics[0].subItems.length >= 3) {
      var base = topics[0];
      topics = base.subItems.map(function (sub, i) {
        return { title: (i + 1) + ". " + sub, subItems: [] };
      });
    } else if (topics.length === 1 && rawText.length > 180) {
      var sents = rawText.split(/[.;\n]+/).map(function (x) { return x.trim(); }).filter(function (x) { return x.length > 16; });
      topics = sents.slice(0, 12).map(function (s, i) {
        return { title: "Chủ đề " + (i + 1) + ": " + s.slice(0, 90), subItems: [] };
      });
    }

    if (topics.length > 24) {
      var targetGroups = Math.min(16, Math.max(12, Math.ceil(topics.length / 10)));
      var groupSize = Math.ceil(topics.length / targetGroups);
      topics = chunkTopicsIntoGroups(topics, groupSize);
    }

    return topics.map(function (t, idx) {
      var weight = Math.max(1, 1 + Math.min(3, Math.floor(t.subItems.length / 2)));
      return {
        index: idx,
        title: t.title.slice(0, 140),
        subItems: t.subItems.slice(0, 12),
        weight: weight,
        priority: idx < Math.ceil(topics.length * 0.72) ? "core" : "bonus"
      };
    });
  }

  function generateRoadmap(cfg, topics) {
    var days = Math.max(1, Math.min(60, Math.round(Number(cfg.days) || 7)));
    var minsPerDay = Math.max(30, Math.min(480, Math.round(Number(cfg.minsPerDay) || 90)));
    var tierKey = TIER_META[cfg.targetScore] ? cfg.targetScore : "7-8";
    var tier = TIER_META[tierKey];
    var format = cfg.format || "mixed";
    var startDate = cfg.startDate || todayIso();

    var activeTopics = tierKey === "5-6" && topics.length >= 3
      ? topics.slice(0, Math.max(2, Math.ceil(topics.length * tier.coverageRatio)))
      : topics.slice();
    var skippedBonus = topics.length - activeTopics.length;

    var planDays = [];
    var learnDaysCount = days === 1 ? 1 : (days <= 3 ? Math.max(1, days - 1) : Math.max(1, Math.floor(days * 0.65)));
    var reviewQueue = []; // { topicTitle, dueDayIdx }

    for (var d = 0; d < days; d++) {
      var tasks = [];
      var stage = d < learnDaysCount ? "Nạp kiến thức cốt lõi" : (d === days - 1 ? "Tổng ôn & Thi thử bấm giờ" : "Ôn lặp ngắt quãng & Khoét sâu");
      var dateLabel = addDaysIso(startDate, d);

      if (days === 1) {
        activeTopics.forEach(function (t, i) {
          tasks.push({
            id: "d" + d + "-t" + i,
            tag: "learn",
            tagLabel: "Học nhanh",
            label: "Nắm trục chính: " + t.title,
            tip: tier.depth,
            minutes: Math.max(10, Math.round((minsPerDay * 0.65) / Math.max(1, activeTopics.length)))
          });
        });
        tasks.push({
          id: "d0-mock",
          tag: "exam",
          tagLabel: "Thi thử",
          label: "Tự kiểm tra 1 đề ngắn + chốt các ý dễ quên (" + (format === "essay" ? "viết dàn ý" : "trắc nghiệm & dàn ý") + ")",
          tip: "Chấm nhanh lỗi sai, đánh dấu từ khóa vàng trước khi đi ngủ.",
          minutes: Math.max(15, Math.round(minsPerDay * 0.35))
        });
      } else if (d < learnDaysCount) {
        var perDay = activeTopics.length / learnDaysCount;
        var from = Math.floor(d * perDay);
        var to = d === learnDaysCount - 1 ? activeTopics.length : Math.floor((d + 1) * perDay);
        var slice = activeTopics.slice(from, Math.max(from, to));

        // Carry spaced-repetition reviews due today
        var dueToday = reviewQueue.filter(function (r) { return r.dueDayIdx === d; }).slice(0, 2);
        var reviewBudget = dueToday.length ? Math.min(25, Math.round(minsPerDay * 0.25)) : 0;
        var newBudget = Math.max(20, minsPerDay - reviewBudget);

        slice.forEach(function (t, idx) {
          var unitMin = Math.max(20, Math.round(newBudget / Math.max(1, slice.length)));
          var hasEssayPart = (format === "essay" || format === "mixed");
          var learnMin = hasEssayPart ? Math.max(12, Math.round(unitMin * 0.65)) : unitMin;
          var essayMin = hasEssayPart ? Math.max(8, unitMin - learnMin) : 0;
          tasks.push({
            id: "d" + d + "-n" + idx,
            tag: "learn",
            tagLabel: "Học mới",
            label: t.title + (t.subItems.length ? (" (" + t.subItems.length + " ý nhỏ)") : ""),
            tip: tier.depth,
            minutes: learnMin
          });
          if (hasEssayPart) {
            tasks.push({
              id: "d" + d + "-e" + idx,
              tag: "tip",
              tagLabel: tierKey === "9-10" ? "Mẹo nhớ & Bẫy" : "Dàn ý",
              label: (tierKey === "9-10"
                ? "Chốt mẹo nhớ nhanh, dẫn chứng thực tiễn & bẫy mất điểm cho: "
                : "Viết nháp dàn ý 3 phần (Mở–Thân–Kết) cho: ") + t.title,
              tip: tierKey === "5-6" ? "Chỉ cần đủ các ý lớn đúng trọng tâm." : "Gạch chân từ khóa vàng bắt buộc có khi chấm.",
              minutes: essayMin
            });
          }
          if (d + 1 < days) reviewQueue.push({ topicTitle: t.title, dueDayIdx: d + 1 });
          if (d + 3 < days) reviewQueue.push({ topicTitle: t.title, dueDayIdx: d + 3 });
          if (d + 7 < days) reviewQueue.push({ topicTitle: t.title, dueDayIdx: d + 7 });
        });

        dueToday.forEach(function (r, rIdx) {
          tasks.push({
            id: "d" + d + "-r" + rIdx,
            tag: "review",
            tagLabel: "Ôn lặp",
            label: "Active Recall (không mở tài liệu): nhắc lại ý chính " + r.topicTitle,
            tip: "Khoảng ôn ngắt quãng D+1 / D+3 / D+7 giúp nhớ lâu gấp đôi.",
            minutes: Math.max(8, Math.round(reviewBudget / dueToday.length))
          });
        });

        if (!slice.length && !dueToday.length) {
          tasks.push({
            id: "d" + d + "-fill",
            tag: "review",
            tagLabel: "Ôn lặp",
            label: "Tổng hợp từ khóa vàng và hệ thống lại các chương đã học",
            tip: "Tự vẽ sơ đồ tư duy 1 trang cho phần vừa nạp.",
            minutes: minsPerDay
          });
        }
      } else if (d === days - 1) {
        tasks.push({
          id: "d" + d + "-mock",
          tag: "exam",
          tagLabel: "Thi thử",
          label: "Thi thử bấm giờ đúng cấu trúc môn " + (cfg.subject || "") + " (" + (format === "mcq" ? "Full Trắc nghiệm" : format === "essay" ? "Viết nhanh dàn ý Tự luận" : "Trắc nghiệm + Tự luận") + ")",
          tip: "Làm nghiêm túc không mở vở, sau đó tự chấm rubric để tìm lỗ hổng cuối.",
          minutes: Math.round(minsPerDay * 0.5)
        });
        tasks.push({
          id: "d" + d + "-mem",
          tag: "tip",
          tagLabel: "Mẹo nhớ",
          label: "Quét nhanh toàn bộ công thức/mẹo nhớ ngắn & bẫy hay mất điểm",
          tip: "Không học thêm kiến thức mới sát giờ thi; chỉ khóa chặt cái đã chắc.",
          minutes: Math.round(minsPerDay * 0.35)
        });
        tasks.push({
          id: "d" + d + "-rest",
          tag: "review",
          tagLabel: "Ổn định",
          label: "Nghỉ mắt, ngủ đủ giấc & chuẩn bị tâm lý phòng thi",
          tip: "Não cần giấc ngủ để cố định trí nhớ dài hạn.",
          minutes: Math.max(10, Math.round(minsPerDay * 0.15))
        });
      } else {
        var rIdxBase = d - learnDaysCount;
        var batch = activeTopics.filter(function (_t, ti) { return ti % Math.max(1, days - learnDaysCount - 1) === rIdxBase % Math.max(1, days - learnDaysCount - 1); });
        if (!batch.length) batch = activeTopics.slice(0, 2);
        batch.forEach(function (t, bi) {
          tasks.push({
            id: "d" + d + "-rev" + bi,
            tag: "review",
            tagLabel: "Ôn lặp",
            label: "Khoét sâu & luyện câu hỏi sai / điền từ khóa cho: " + t.title,
            tip: tierKey === "9-10" ? "So sánh điểm dễ nhầm và thêm 1 ví dụ thực tiễn nâng điểm." : "Tập diễn đạt lại bằng lời của chính mình.",
            minutes: Math.max(15, Math.round(minsPerDay / Math.max(1, batch.length)))
          });
        });
        if (tierKey === "9-10") {
          tasks.push({
            id: "d" + d + "-trap",
            tag: "tip",
            tagLabel: "Diệt bẫy",
            label: "Rà soát câu phân loại 9–10đ & các bẫy diễn đạt dễ bị trừ điểm",
            tip: "Dành 15–20 phút luyện viết đoạn phân tích/phản biện sắc nét.",
            minutes: 20
          });
        }
      }

      var totalMin = tasks.reduce(function (sum, tk) { return sum + (Number(tk.minutes) || 0); }, 0);
      planDays.push({
        dayNum: d + 1,
        dateLabel: dateLabel,
        stage: stage,
        totalMin: totalMin,
        eyeBreak: totalMin >= 45,
        tasks: tasks
      });
    }

    return {
      id: "rm-" + Date.now(),
      subject: cfg.subject || "Học phần tự nạp",
      targetScore: tierKey,
      targetLabel: tier.label,
      format: format,
      days: days,
      minsPerDay: minsPerDay,
      startDate: startDate,
      syllabusText: String(cfg.syllabusText || "").slice(0, 25000),
      topicCount: topics.length,
      coveredCount: activeTopics.length,
      skippedBonus: skippedBonus,
      planDays: planDays,
      doneMap: {},
      createdAt: Date.now()
    };
  }

  function loadSaved() {
    try {
      var arr = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (_e) { return []; }
  }

  function saveAll(list) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 12))); } catch (_e) {}
    var api = window.KETAuth;
    if (api && api.configured && api.getUser && api.getUser() && api._fb && api._fb.db) {
      var u = api.getUser();
      var slim = list.slice(0, 6).map(function (r) {
        return Object.assign({}, r, { syllabusText: String(r.syllabusText || "").slice(0, 3000) });
      });
      api._fb.fsMod.setDoc(api._fb.fsMod.doc(api._fb.db, "users", u.uid), { studyPlanners: slim }, { merge: true }).catch(function () {});
    }
  }

  var state = {
    subject: "",
    syllabusText: "",
    days: 7,
    minsPerDay: 90,
    targetScore: "9-10",
    format: "mixed",
    startDate: todayIso(),
    msg: null,
    saved: loadSaved(),
    activeId: null
  };
  if (state.saved.length) state.activeId = state.saved[0].id;

  function activePlan() {
    return state.saved.find(function (p) { return p.id === state.activeId; }) || null;
  }

  function toMarkdown(plan) {
    var lines = [
      "# Lộ trình ôn thi: " + plan.subject,
      "- **Mục tiêu:** " + plan.targetLabel,
      "- **Thời lượng:** " + plan.days + " ngày · " + plan.minsPerDay + " phút/ngày",
      "- **Độ phủ đề cương:** " + plan.coveredCount + "/" + plan.topicCount + " chủ đề",
      ""
    ];
    plan.planDays.forEach(function (d) {
      lines.push("## Ngày " + d.dayNum + " (" + d.dateLabel + ") — " + d.stage + " (~" + d.totalMin + " phút)");
      d.tasks.forEach(function (t) {
        var mark = plan.doneMap[t.id] ? "x" : " ";
        lines.push("- [" + mark + "] **[" + t.tagLabel + " · " + t.minutes + "p]** " + t.label + " — *" + t.tip + "*");
      });
      if (d.eyeBreak) lines.push("> Nhắc bảo vệ mắt: nghỉ đứng dậy đi lại mỗi 30 phút học.");
      lines.push("");
    });
    return lines.join("\n");
  }

  function renderPlanView(plan) {
    var totalTasks = 0;
    var doneTasks = 0;
    plan.planDays.forEach(function (d) {
      d.tasks.forEach(function (t) {
        totalTasks++;
        if (plan.doneMap[t.id]) doneTasks++;
      });
    });
    var pct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;

    var daysHtml = plan.planDays.map(function (d) {
      var tasksHtml = d.tasks.map(function (t) {
        var chk = Boolean(plan.doneMap[t.id]);
        var pillCls = t.tag === "review" ? " review" : t.tag === "exam" ? " exam" : t.tag === "tip" ? " tip" : "";
        return '<label class="sp-task-row' + (chk ? " done" : "") + '">' +
          '<input type="checkbox" data-sp-chk="' + esc(t.id) + '"' + (chk ? " checked" : "") + ' />' +
          '<div class="sp-task-main">' +
            '<strong><span class="sp-pill' + pillCls + '">' + esc(t.tagLabel) + ' · ' + t.minutes + 'p</span> ' + esc(t.label) + '</strong>' +
            '<small>' + esc(t.tip) + '</small>' +
          '</div>' +
        '</label>';
      }).join("");
      return '<article class="sp-day-card">' +
        '<div class="sp-day-head">' +
          '<div><strong>Ngày ' + d.dayNum + ' · ' + esc(d.dateLabel) + '</strong> — <span style="color:var(--sp-muted);font-size:.86rem;">' + esc(d.stage) + '</span></div>' +
          '<span class="sp-pill">~' + d.totalMin + ' phút</span>' +
        '</div>' +
        tasksHtml +
        (d.eyeBreak ? '<div style="font-size:.78rem;color:var(--sp-muted);margin-top:6px;">👀 Nhớ nghỉ mắt &amp; đi lại sau mỗi 30 phút học.</div>' : '') +
      '</article>';
    }).join("");

    return '<section class="sp-card" id="sp-active-plan">' +
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">' +
        '<div>' +
          '<span class="sp-pill">' + esc(plan.targetLabel) + '</span>' +
          '<h2 style="margin:6px 0 2px;">📅 ' + esc(plan.subject) + '</h2>' +
          '<div style="font-size:.84rem;color:var(--sp-muted);">' + plan.days + ' ngày · ~' + plan.minsPerDay + ' phút/ngày · Phủ ' + plan.coveredCount + '/' + plan.topicCount + ' chủ đề' +
            (plan.skippedBonus > 0 ? (" (tạm lược " + plan.skippedBonus + " phần phụ để ưu tiên qua môn)") : "") + '</div>' +
        '</div>' +
        '<div class="sp-actions sp-no-print">' +
          '<button type="button" class="sp-btn sm" id="sp-btn-print">🖨 In / Lưu PDF</button>' +
          '<button type="button" class="sp-btn sm" id="sp-btn-md">⬇ Tải .md</button>' +
          '<button type="button" class="sp-btn sm amber" id="sp-btn-send-personal">✨ Đặt Admin làm Bài cá nhân</button>' +
        '</div>' +
      '</div>' +
      '<div class="sp-kpi-row">' +
        '<div class="sp-kpi"><strong>' + pct + '%</strong><span>Tiến độ hoàn thành</span></div>' +
        '<div class="sp-kpi"><strong>' + doneTasks + '/' + totalTasks + '</strong><span>Nhiệm vụ đã xong</span></div>' +
        '<div class="sp-kpi"><strong>' + plan.days + '</strong><span>Tổng số ngày ôn</span></div>' +
        '<div class="sp-kpi"><strong>' + plan.coveredCount + '</strong><span>Chủ đề trọng tâm</span></div>' +
      '</div>' +
      '<div class="sp-prog-bar"><div class="sp-prog-fill" style="width:' + pct + '%;"></div></div>' +
    '</section>' + daysHtml;
  }

  function render() {
    var plan = activePlan();
    var savedHtml = state.saved.map(function (p) {
      return '<div class="sp-saved-row">' +
        '<div><strong>' + esc(p.subject) + '</strong> <span class="sp-pill">' + p.days + ' ngày · ' + esc(p.targetScore) + 'đ</span></div>' +
        '<div style="display:flex;gap:6px;">' +
          '<button type="button" class="sp-btn sm' + (p.id === state.activeId ? " primary" : "") + '" data-sp-open="' + esc(p.id) + '">Mở</button>' +
          '<button type="button" class="sp-btn sm" data-sp-del="' + esc(p.id) + '">Xóa</button>' +
        '</div>' +
      '</div>';
    }).join("");

    root.innerHTML =
      '<header class="sp-topbar">' +
        '<div class="sp-brand">' +
          '<a class="sp-btn sm" href="../index.html">← Trang chủ LMS</a>' +
          '<strong>🗓 Tự Tạo Lộ Trình Từ Đề Cương</strong>' +
        '</div>' +
        '<div class="sp-actions">' +
          '<button type="button" class="lms-theme-btn" data-lms-theme-toggle data-compact>🌙 Tối</button>' +
          '<a class="sp-btn sm" href="../personal-hub/">🔒 Bài cá nhân</a>' +
        '</div>' +
      '</header>' +
      '<section class="sp-hero sp-no-print">' +
        '<span class="sp-kicker">Spaced Repetition · Không cần tải CDN ngoài</span>' +
        '<h1>Nạp đề cương → Có ngay lộ trình học theo ngày &amp; mục tiêu điểm</h1>' +
        '<p>Dán văn bản hoặc tải tệp <strong>.txt / .md / .csv / .docx / .pdf</strong>, chọn số ngày còn lại và mục tiêu điểm (<strong>5–6đ, 7–8đ, 9–10đ</strong>). Lộ trình tự phân bổ thời gian, chèn lịch ôn lặp D+1 / D+3 / D+7 và thi thử ngày cuối.</p>' +
      '</section>' +
      '<section class="sp-card sp-no-print">' +
        '<div class="sp-grid">' +
          '<div class="sp-field"><label for="sp-subject">Tên môn học</label><input id="sp-subject" class="sp-input" value="' + esc(state.subject) + '" placeholder="VD: Cơ sở văn hóa Việt Nam / Kinh tế vi mô" /></div>' +
          '<div class="sp-field"><label for="sp-start">Ngày bắt đầu học</label><input id="sp-start" type="date" class="sp-input" value="' + esc(state.startDate) + '" /></div>' +
          '<div class="sp-field full">' +
            '<label for="sp-file">Tải tệp đề cương (xử lý trực tiếp trên máy bạn, bảo mật tuyệt đối)</label>' +
            '<div class="sp-upload-row">' +
              '<input id="sp-file" type="file" accept=".txt,.md,.csv,.docx,.pdf" />' +
              '<span style="font-size:.78rem;color:var(--sp-muted);">Hoặc thử đề cương mẫu:</span>' +
              '<button type="button" class="sp-btn sm" data-sp-sample="csvh">CSVHVN</button>' +
              '<button type="button" class="sp-btn sm" data-sp-sample="triet">Triết học</button>' +
              '<button type="button" class="sp-btn sm" data-sp-sample="tlhdc">Tâm lý học</button>' +
            '</div>' +
          '</div>' +
          '<div class="sp-field full">' +
            '<label for="sp-text">Nội dung đề cương / danh sách chương</label>' +
            '<textarea id="sp-text" class="sp-textarea" placeholder="Dán đề cương của bạn tại đây (mỗi chương/câu 1 dòng để tách chuẩn nhất)...">' + esc(state.syllabusText) + '</textarea>' +
          '</div>' +
          '<div class="sp-field">' +
            '<label for="sp-days">Số ngày muốn ôn (1–60 ngày)</label>' +
            '<div class="sp-chips" style="margin-bottom:6px;">' +
              [1, 3, 7, 14, 30].map(function (d) {
                return '<button type="button" class="sp-btn sm' + (Number(state.days) === d ? " active" : "") + '" data-sp-days="' + d + '">' + d + ' ngày</button>';
              }).join("") +
            '</div>' +
            '<input id="sp-days" type="number" min="1" max="60" class="sp-input" value="' + esc(state.days) + '" />' +
          '</div>' +
          '<div class="sp-field">' +
            '<label for="sp-mins">Thời gian học mỗi ngày (phút)</label>' +
            '<div class="sp-chips" style="margin-bottom:6px;">' +
              [30, 60, 90, 120, 180].map(function (m) {
                return '<button type="button" class="sp-btn sm' + (Number(state.minsPerDay) === m ? " active" : "") + '" data-sp-mins="' + m + '">' + m + 'p</button>';
              }).join("") +
            '</div>' +
            '<input id="sp-mins" type="number" min="30" max="480" class="sp-input" value="' + esc(state.minsPerDay) + '" />' +
          '</div>' +
          '<div class="sp-field full">' +
            '<label>Chọn mục tiêu điểm</label>' +
            '<div class="sp-tier-grid">' +
              ["5-6", "7-8", "9-10"].map(function (k) {
                var t = TIER_META[k];
                return '<button type="button" class="sp-tier' + (state.targetScore === k ? " active" : "") + '" data-sp-tier="' + k + '">' +
                  '<strong>' + esc(t.label) + '</strong><span>' + esc(t.desc) + '</span></button>';
              }).join("") +
            '</div>' +
          '</div>' +
          '<div class="sp-field">' +
            '<label for="sp-format">Hình thức thi</label>' +
            '<select id="sp-format" class="sp-select">' +
              '<option value="mixed"' + (state.format === "mixed" ? " selected" : "") + '>Hỗn hợp (Trắc nghiệm + Tự luận)</option>' +
              '<option value="mcq"' + (state.format === "mcq" ? " selected" : "") + '>Chuyên Trắc nghiệm</option>' +
              '<option value="essay"' + (state.format === "essay" ? " selected" : "") + '>Chuyên Tự luận</option>' +
            '</select>' +
          '</div>' +
          '<div class="sp-field" style="justify-content:flex-end;">' +
            '<button type="button" class="sp-btn primary" id="sp-btn-generate">🚀 Tạo lộ trình học ngay</button>' +
          '</div>' +
        '</div>' +
        (state.msg ? '<div class="sp-msg ' + esc(state.msg.type) + '">' + esc(state.msg.text) + '</div>' : '') +
      '</section>' +
      (savedHtml ? '<section class="sp-card sp-no-print"><h3 style="margin:0 0 8px;">📚 Lộ trình đã lưu (' + state.saved.length + ')</h3>' + savedHtml + '</section>' : '') +
      (plan ? renderPlanView(plan) : '');

    bind();
  }

  function bind() {
    if (window.LMSTheme && typeof window.LMSTheme.sync === "function") window.LMSTheme.sync();
    root.querySelectorAll("[data-lms-theme-toggle]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (window.LMSTheme && typeof window.LMSTheme.toggle === "function") window.LMSTheme.toggle();
      });
    });

    var subj = document.getElementById("sp-subject");
    if (subj) subj.addEventListener("input", function () { state.subject = this.value; });
    var stDt = document.getElementById("sp-start");
    if (stDt) stDt.addEventListener("change", function () { state.startDate = this.value; });
    var txt = document.getElementById("sp-text");
    if (txt) txt.addEventListener("input", function () { state.syllabusText = this.value; });
    var daysInp = document.getElementById("sp-days");
    if (daysInp) daysInp.addEventListener("input", function () { state.days = Number(this.value) || 7; });
    var minsInp = document.getElementById("sp-mins");
    if (minsInp) minsInp.addEventListener("input", function () { state.minsPerDay = Number(this.value) || 90; });
    var fmtSel = document.getElementById("sp-format");
    if (fmtSel) fmtSel.addEventListener("change", function () { state.format = this.value; });

    root.querySelectorAll("[data-sp-days]").forEach(function (b) {
      b.addEventListener("click", function () { state.days = Number(b.getAttribute("data-sp-days")) || 7; render(); });
    });
    root.querySelectorAll("[data-sp-mins]").forEach(function (b) {
      b.addEventListener("click", function () { state.minsPerDay = Number(b.getAttribute("data-sp-mins")) || 90; render(); });
    });
    root.querySelectorAll("[data-sp-tier]").forEach(function (b) {
      b.addEventListener("click", function () { state.targetScore = b.getAttribute("data-sp-tier"); render(); });
    });
    root.querySelectorAll("[data-sp-sample]").forEach(function (b) {
      b.addEventListener("click", function () {
        var s = SAMPLES[b.getAttribute("data-sp-sample")];
        if (!s) return;
        state.subject = s.subject;
        state.syllabusText = s.text;
        state.format = s.format;
        state.msg = { type: "info", text: "Đã nạp đề cương mẫu " + s.subject + ". Chọn số ngày & mục tiêu rồi bấm Tạo lộ trình." };
        render();
      });
    });

    var fileInp = document.getElementById("sp-file");
    if (fileInp) fileInp.addEventListener("change", async function () {
      var f = fileInp.files && fileInp.files[0];
      if (!f) return;
      var name = f.name.toLowerCase();
      var uploadRow = fileInp.closest(".sp-upload-row");
      var statusEl = document.getElementById("sp-upload-status");
      if (!statusEl && uploadRow) {
        statusEl = document.createElement("div");
        statusEl.id = "sp-upload-status";
        uploadRow.appendChild(statusEl);
      }
      if (statusEl) statusEl.textContent = "⏳ Đang đọc tệp " + f.name + "...";
      try {
        var extracted = "";
        if (name.endsWith(".docx")) {
          extracted = await extractDocxText(await f.arrayBuffer());
        } else if (name.endsWith(".pdf")) {
          extracted = await extractPdfText(await f.arrayBuffer(), function (p, limit, total) {
            if (statusEl) statusEl.textContent = "⏳ Đang đọc PDF trang " + p + "/" + limit + (total > limit ? " (trên " + total + " trang)" : "") + "...";
          });
        } else {
          extracted = (await f.text()).normalize("NFC");
        }
        state.syllabusText = extracted.trim();
        if (!state.subject) state.subject = f.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ");
        state.msg = { type: "ok", text: "✓ Đã đọc thành công tệp " + f.name + " (" + state.syllabusText.length.toLocaleString("vi-VN") + " ký tự)." };
      } catch (err) {
        state.msg = { type: "warn", text: err && err.message ? err.message : "Không đọc được tệp." };
      }
      render();
    });

    var genBtn = document.getElementById("sp-btn-generate");
    if (genBtn) genBtn.addEventListener("click", function () {
      if (!state.syllabusText.trim()) {
        state.msg = { type: "warn", text: "Hãy dán đề cương, tải tệp hoặc chọn 1 đề cương mẫu trước khi tạo lộ trình." };
        render();
        return;
      }
      var topics = parseSyllabusTopics(state.syllabusText);
      var plan = generateRoadmap({
        subject: state.subject.trim() || "Học phần cá nhân",
        days: state.days,
        minsPerDay: state.minsPerDay,
        targetScore: state.targetScore,
        format: state.format,
        startDate: state.startDate,
        syllabusText: state.syllabusText
      }, topics);
      state.saved.unshift(plan);
      state.saved = state.saved.slice(0, 12);
      state.activeId = plan.id;
      saveAll(state.saved);
      state.msg = { type: "ok", text: "✓ Đã tạo lộ trình " + plan.days + " ngày (" + plan.coveredCount + "/" + plan.topicCount + " chủ đề) cho mục tiêu " + plan.targetLabel + "!" };
      render();
      var el = document.getElementById("sp-active-plan");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    root.querySelectorAll("[data-sp-open]").forEach(function (b) {
      b.addEventListener("click", function () { state.activeId = b.getAttribute("data-sp-open"); render(); });
    });
    root.querySelectorAll("[data-sp-del]").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-sp-del");
        state.saved = state.saved.filter(function (p) { return p.id !== id; });
        if (state.activeId === id) state.activeId = state.saved[0] ? state.saved[0].id : null;
        saveAll(state.saved);
        render();
      });
    });

    root.querySelectorAll("[data-sp-chk]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        var p = activePlan();
        if (!p) return;
        p.doneMap[cb.getAttribute("data-sp-chk")] = cb.checked;
        saveAll(state.saved);
        render();
      });
    });

    var prBtn = document.getElementById("sp-btn-print");
    if (prBtn) prBtn.addEventListener("click", function () { window.print(); });
    var mdBtn = document.getElementById("sp-btn-md");
    if (mdBtn) mdBtn.addEventListener("click", function () {
      var p = activePlan();
      if (!p) return;
      var blob = new Blob([toMarkdown(p)], { type: "text/markdown;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "lo-trinh-" + p.id + ".md";
      a.click();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });
    var sendBtn = document.getElementById("sp-btn-send-personal");
    if (sendBtn) sendBtn.addEventListener("click", function () {
      var p = activePlan();
      if (!p) return;
      try {
        sessionStorage.setItem(DRAFT_KEY, JSON.stringify({
          subject: p.subject,
          targetScore: p.targetScore,
          examDate: "",
          syllabusText: p.syllabusText
        }));
      } catch (_e) {}
      window.location.href = "../personal-hub/?tab=request&fromPlanner=1";
    });
  }

  window.LMSStudyPlanner = {
    extractDocxText: extractDocxText,
    extractPdfText: extractPdfText,
    parseSyllabusTopics: parseSyllabusTopics,
    generateRoadmap: generateRoadmap
  };

  render();
})();
