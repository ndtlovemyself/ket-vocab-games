/*
 * LMS Của NDT — SePay Free Webhook Auto-Approve Worker (Cloudflare Workers · 0đ)
 * Verifies SePay `Authorization: Apikey <SEPAY_API_KEY>`, commits idempotent approval
 * to Firestore REST API via Firebase Service Account RS256 OAuth2, and triggers
 * existing Apps Script Gmail confirmation.
 *
 * Required Cloudflare Secrets (NEVER commit secrets to Git):
 *   - SEPAY_API_KEY                (>= 16 chars, matches SePay Webhook API Key)
 *   - FIREBASE_SERVICE_ACCOUNT_JSON (raw JSON string of Firebase Service Account key)
 * Optional Cloudflare Secrets / Vars:
 *   - NOTIFY_ADMIN_KEY             (optional override; otherwise reads entitlements/_notify_admin.adminKey)
 *   - SKIP_ACCOUNT_CHECK           ("1" only for sandbox testing without matching bank accountNumber)
 */

const PRIVATE_OWNER_SALT = "LMS_NDT_PRIV_V1:";
const PRIV_CTCN2_OWNER_HASH = "a53b42694b83a0b93d127bbd2aa3987f56b42439387cd05c733454f56f30ff82";
const APPS_SCRIPT_RE = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec(\?.*)?$/i;
const EMAIL_RE = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
const MAX_BODY_BYTES = 65536;

export const DEFAULT_PRICES = Object.freeze({
  listening_vip: 20000,
  quiz_ktdl: 10000,
  quiz_dldl: 10000,
  quiz_tourism_combo: 15000,
  speaking_ta12: 10000,
  speaking_ta34: 10000,
  speaking_ta_combo: 15000,
  quiz_csvh: 35000,
  toeic_300: 60000,
  ielts_listening: 60000,
  quiz_qth: 25000,
  quiz_ktcb: 30000,
  quiz_ctdl: 20000,
  quiz_triet: 20000,
  quiz_tlgt: 25000,
  quiz_tlhdc: 25000,
  quiz_pldc: 25000,
  priv_ctcn2_p168: 20000,
  vip_all_lifetime: 500000
});

export const PRODUCT_CATALOG = Object.freeze({
  listening_vip: {
    prefix: "KETVIP",
    scopeKey: "listening",
    label: "Listening A1–C2 VIP",
    patch: { active: true, plan: "vip_20k" }
  },
  quiz_ktdl: {
    prefix: "KTDL",
    scopeKey: "ktdl",
    label: "Kinh tế Du lịch",
    patch: { quizKtdl: true }
  },
  quiz_dldl: {
    prefix: "DLDL",
    scopeKey: "dldl",
    label: "Địa lý Du lịch VN",
    patch: { quizDldl: true }
  },
  quiz_tourism_combo: {
    prefix: "COMBODL",
    scopeKey: "tourism_combo",
    label: "Combo 2 môn Du lịch (KTDL + ĐLDL)",
    patch: { quizKtdl: true, quizDldl: true }
  },
  speaking_ta12: {
    prefix: "TA12",
    scopeKey: "ta12",
    label: "Speaking Tiếng Anh 1–2",
    patch: { speakingTa12: true }
  },
  speaking_ta34: {
    prefix: "TA34",
    scopeKey: "ta34",
    label: "Speaking Tiếng Anh 3–4",
    patch: { speakingTa34: true }
  },
  speaking_ta_combo: {
    prefix: "COMBOTA",
    scopeKey: "speaking_combo",
    label: "Combo Speaking TA 1–4",
    patch: { speakingTa12: true, speakingTa34: true }
  },
  quiz_csvh: {
    prefix: "CSVH",
    scopeKey: "csvh",
    label: "Cơ sở Văn hóa Việt Nam",
    patch: { quizCsvh: true }
  },
  toeic_300: {
    prefix: "TOEIC300",
    scopeKey: "toeic300",
    label: "Lộ trình TOEIC 0–300+",
    patch: { toeic300: true }
  },
  ielts_listening: {
    prefix: "IELTSL",
    scopeKey: "ielts_listening",
    label: "IELTS Listening Actual Tests",
    patch: { ieltsListening: true }
  },
  quiz_qth: {
    prefix: "QTH",
    scopeKey: "qth",
    label: "Quản trị học",
    patch: { quizQth: true }
  },
  quiz_ktcb: {
    prefix: "KTCB",
    scopeKey: "ktcb",
    label: "Kiểm toán căn bản",
    patch: { quizKtcb: true }
  },
  quiz_ctdl: {
    prefix: "CTDL",
    scopeKey: "ctdl",
    label: "Cấu trúc Dữ liệu & Giải thuật",
    patch: { quizCtdl: true }
  },
  quiz_triet: {
    prefix: "TRIET",
    scopeKey: "triet",
    label: "Triết học Mác – Lênin",
    patch: { quizTriet: true }
  },
  quiz_tlgt: {
    prefix: "TLGT",
    scopeKey: "tlgt",
    label: "Tâm lý & Nghệ thuật giao tiếp DL",
    patch: { quizTlgt: true }
  },
  quiz_tlhdc: {
    prefix: "TLHDC",
    scopeKey: "tlhdc",
    label: "Tâm lý học đại cương",
    patch: { quizTlhdc: true }
  },
  quiz_pldc: {
    prefix: "PLDC",
    scopeKey: "pldc",
    label: "Pháp luật đại cương",
    patch: { quizPldc: true }
  },
  priv_ctcn2_p168: {
    prefix: "CTCN2",
    scopeKey: "priv_ctcn2",
    label: "CTCN Cơ thể người 2 (Riêng tư)",
    fixedPrice: true,
    privateOwnerHash: PRIV_CTCN2_OWNER_HASH,
    patch: { privCtcn2P168: true }
  },
  vip_all_lifetime: {
    prefix: "",
    scopeKey: "vip_all",
    label: "VIP Toàn Web (auto môn mới)",
    patch: {
      vipAll: true,
      active: true,
      plan: "vip_all_lifetime",
      quizKtdl: true,
      quizDldl: true,
      speakingTa12: true,
      speakingTa34: true,
      quizCsvh: true,
      toeic300: true,
      ieltsListening: true,
      quizQth: true,
      quizKtcb: true,
      quizCtdl: true,
      quizTriet: true,
      quizTlgt: true,
      quizTlhdc: true,
      quizPldc: true
    }
  }
});

function buildPrefixPairs(notePrefixOverride) {
  const custom = cleanCodeToken(notePrefixOverride);
  const pairs = [];
  for (const [productId, meta] of Object.entries(PRODUCT_CATALOG)) {
    if (meta.prefix) pairs.push({ prefix: meta.prefix, productId });
  }
  if (custom && custom !== "KETVIP" && !pairs.some((p) => p.prefix === custom)) {
    pairs.push({ prefix: custom, productId: "listening_vip" });
  }
  pairs.sort((a, b) => b.prefix.length - a.prefix.length);
  return pairs;
}

function cleanCodeToken(raw) {
  return String(raw || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}

function cleanAccountToken(raw) {
  return String(raw || "").toUpperCase().replace(/[^0-9A-Z]/g, "");
}

function safeDocId(raw, fallback) {
  const s = String(raw || "").trim().replace(/[^A-Za-z0-9_-]/g, "");
  return (s || fallback || "tx").slice(0, 80);
}

function jsonResp(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

function timingSafeEqualStr(a, b) {
  const enc = new TextEncoder();
  const ba = enc.encode(String(a));
  const bb = enc.encode(String(b));
  const maxLen = Math.max(ba.length, bb.length);
  let diff = ba.length ^ bb.length;
  for (let i = 0; i < maxLen; i++) {
    diff |= (ba[i] || 0) ^ (bb[i] || 0);
  }
  return diff === 0;
}

export function verifySePayAuth(authHeader, expectedKey) {
  const key = String(expectedKey || "").trim();
  if (key.length < 16) return false;
  const hdr = String(authHeader || "").trim();
  const m = hdr.match(/^Apikey\s+(.+)$/i);
  if (!m) return false;
  const supplied = m[1].trim();
  if (!supplied) return false;
  return timingSafeEqualStr(supplied, key);
}

export function normalizeTransferText(payload) {
  const p = payload || {};
  const combined = [p.code, p.content, p.description]
    .filter((x) => x !== null && x !== undefined && String(x).trim() !== "")
    .join(" ");
  let ascii = String(combined);
  if (typeof ascii.normalize === "function") {
    ascii = ascii.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  ascii = ascii.replace(/[đĐ]/g, "D").toUpperCase();
  const normText = ascii.replace(/[^A-Z0-9]+/g, " ").replace(/\s+/g, " ").trim();
  const compactText = normText.replace(/\s+/g, "");
  return { raw: combined, normText, compactText };
}

function escapeRe(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matchesTxCode(txCode, normObj) {
  const compactCode = cleanCodeToken(txCode);
  if (compactCode.length < 6) return false;
  const normCode = String(txCode || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (normCode) {
    const wordRe = new RegExp("(?:^|\\s)" + escapeRe(normCode) + "(?:$|\\s)");
    if (wordRe.test(normObj.normText)) return true;
  }
  return normObj.compactText.includes(compactCode);
}

export function matchPendingOrder(pendingOrders, normObj) {
  if (!Array.isArray(pendingOrders) || !pendingOrders.length) return null;
  const candidates = [];
  for (const order of pendingOrders) {
    if (!order || order.status !== "pending") continue;
    const txCode = String(order.txCode || "").trim();
    if (!txCode) continue;
    if (matchesTxCode(txCode, normObj)) {
      candidates.push({
        order,
        codeLen: cleanCodeToken(txCode).length,
        createdMs: Number(order.createdMs) || 0
      });
    }
  }
  if (!candidates.length) return null;
  candidates.sort((a, b) => (b.codeLen - a.codeLen) || (b.createdMs - a.createdMs));
  return candidates[0].order;
}

function refMatchesScope(refObj, scopeKey) {
  if (!refObj || !scopeKey) return false;
  const scopes = Array.isArray(refObj.scopes) ? refObj.scopes : ["all"];
  return scopes.includes("all") || scopes.includes(scopeKey);
}

function resolveExpectedPrice(productId, payCfg, refCode, referralList) {
  const meta = PRODUCT_CATALOG[productId];
  const baseDef = DEFAULT_PRICES[productId] || 20000;
  let basePrice = baseDef;
  if (!meta || !meta.fixedPrice) {
    const cp = payCfg && payCfg.coursePrices && typeof payCfg.coursePrices === "object"
      ? payCfg.coursePrices[productId]
      : null;
    const nCp = Number(cp);
    if (Number.isFinite(nCp) && nCp >= 1000 && nCp <= 500000) {
      basePrice = Math.round(nCp);
    } else if (productId === "listening_vip") {
      const legacyAmt = Number(payCfg && payCfg.amount);
      if (Number.isFinite(legacyAmt) && legacyAmt >= 1000 && legacyAmt <= 500000) {
        basePrice = Math.round(legacyAmt);
      }
    }
  }
  let finalAmount = basePrice;
  let matchedRef = null;
  if (refCode && meta && !meta.fixedPrice && Array.isArray(referralList)) {
    const upperRef = String(refCode).toUpperCase();
    const hit = referralList.find((c) => c && c.active !== false && String(c.code || "").toUpperCase() === upperRef);
    if (hit && refMatchesScope(hit, meta.scopeKey)) {
      matchedRef = hit;
      if (hit.type === "discount") {
        const pct = Math.max(0, Math.min(100, Number(hit.discountPct) || 0));
        finalAmount = Math.max(1000, Math.round(basePrice * (100 - pct) / 100));
      }
    }
  }
  return { basePrice, finalAmount, matchedRef };
}

export function parseDirectTransfer(normObj, payCfg, referralList) {
  if (!normObj || (!normObj.normText && !normObj.compactText)) return null;
  const pairs = buildPrefixPairs(payCfg && payCfg.notePrefix);
  const activeRefCodes = (Array.isArray(referralList) ? referralList : [])
    .filter((c) => c && c.active !== false && String(c.code || "").trim())
    .map((c) => cleanCodeToken(c.code))
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);

  for (const { prefix, productId } of pairs) {
    const spacedRe = new RegExp("(?:^|\\s)" + escapeRe(prefix) + "\\s+([A-Z0-9]{6})(?:\\s+([A-Z0-9_-]{3,32}))?(?:$|\\s)");
    const sm = normObj.normText.match(spacedRe);
    let uid6 = "";
    let trailingToken = "";
    if (sm) {
      uid6 = sm[1];
      trailingToken = sm[2] || "";
    } else {
      const compactRe = new RegExp(escapeRe(prefix) + "([A-Z0-9]{6})");
      const cm = normObj.compactText.match(compactRe);
      if (cm) {
        uid6 = cm[1];
        const idx = cm.index + cm[0].length;
        const tail = normObj.compactText.slice(idx);
        for (const rc of activeRefCodes) {
          if (tail.startsWith(rc)) {
            trailingToken = rc;
            break;
          }
        }
      }
    }
    if (!uid6 || uid6 === "GUEST") continue;
    let referralCode = "";
    if (trailingToken) {
      const cleanTrail = cleanCodeToken(trailingToken);
      if (activeRefCodes.includes(cleanTrail)) {
        referralCode = cleanTrail;
      }
    }
    return {
      productId,
      prefix,
      uid6,
      referralCode,
      txCode: prefix + " " + uid6 + (referralCode ? (" " + referralCode) : "")
    };
  }
  return null;
}

async function sha256Hex(str) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(str)));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function base64UrlEncode(bytesOrStr) {
  const bytes = typeof bytesOrStr === "string"
    ? new TextEncoder().encode(bytesOrStr)
    : bytesOrStr instanceof Uint8Array
      ? bytesOrStr
      : new Uint8Array(bytesOrStr);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function pemToArrayBuffer(pem) {
  const clean = String(pem || "")
    .replace(/\\n/g, "\n")
    .replace(/-----BEGIN [^-]+-----/g, "")
    .replace(/-----END [^-]+-----/g, "")
    .replace(/\s+/g, "");
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes.buffer;
}

function toFsValue(val) {
  if (val === null || val === undefined) return { nullValue: null };
  if (typeof val === "boolean") return { booleanValue: val };
  if (typeof val === "number") {
    if (Number.isInteger(val)) return { integerValue: String(val) };
    return { doubleValue: val };
  }
  if (typeof val === "string") return { stringValue: val };
  if (Array.isArray(val)) return { arrayValue: { values: val.map(toFsValue) } };
  if (typeof val === "object") {
    const fields = {};
    for (const [k, v] of Object.entries(val)) {
      if (v !== undefined) fields[k] = toFsValue(v);
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(val) };
}

function fromFsValue(v) {
  if (!v || typeof v !== "object") return undefined;
  if ("nullValue" in v) return null;
  if ("booleanValue" in v) return Boolean(v.booleanValue);
  if ("integerValue" in v) return Number(v.integerValue);
  if ("doubleValue" in v) return Number(v.doubleValue);
  if ("stringValue" in v) return String(v.stringValue);
  if ("timestampValue" in v) return String(v.timestampValue);
  if ("arrayValue" in v) {
    const vals = v.arrayValue && Array.isArray(v.arrayValue.values) ? v.arrayValue.values : [];
    return vals.map(fromFsValue);
  }
  if ("mapValue" in v) {
    return fromFsFields((v.mapValue && v.mapValue.fields) || {});
  }
  return undefined;
}

function fromFsFields(fields) {
  const out = {};
  if (!fields || typeof fields !== "object") return out;
  for (const [k, v] of Object.entries(fields)) {
    out[k] = fromFsValue(v);
  }
  return out;
}

function docIdFromName(name) {
  const s = String(name || "");
  const idx = s.lastIndexOf("/");
  return idx >= 0 ? s.slice(idx + 1) : s;
}

function tsIsoToMs(ts) {
  if (!ts) return 0;
  const n = Date.parse(String(ts));
  return Number.isFinite(n) ? n : 0;
}

function buildUpdateWrite(docName, dataObj, serverTsFields, opts) {
  const fields = {};
  const fieldPaths = [];
  for (const [k, v] of Object.entries(dataObj || {})) {
    if (v === undefined) continue;
    fields[k] = toFsValue(v);
    fieldPaths.push(k);
  }
  const write = {
    update: { name: docName, fields }
  };
  if (opts && opts.useMask !== false) {
    write.updateMask = { fieldPaths };
  }
  if (Array.isArray(serverTsFields) && serverTsFields.length) {
    write.updateTransforms = serverTsFields.map((fp) => ({
      fieldPath: fp,
      setToServerValue: "REQUEST_TIME"
    }));
  }
  if (opts && opts.mustNotExist) {
    write.currentDocument = { exists: false };
  }
  return write;
}

function isAlreadyExistsCommitError(status, text) {
  if (status === 409) return true;
  const s = String(text || "");
  return status === 400 && /ALREADY_EXISTS|FAILED_PRECONDITION|already exists|exists is false/i.test(s);
}

function createFirestoreClient(env, fetchFn, tokenCache) {
  let cachedProjectId = "";

  function getServiceAccount() {
    const raw = String(env.FIREBASE_SERVICE_ACCOUNT_JSON || "").trim();
    if (!raw) throw new Error("Missing FIREBASE_SERVICE_ACCOUNT_JSON");
    const sa = JSON.parse(raw);
    if (!sa || !sa.client_email || !sa.private_key || !sa.project_id) {
      throw new Error("Invalid FIREBASE_SERVICE_ACCOUNT_JSON");
    }
    return sa;
  }

  async function getAccessToken() {
    const sa = getServiceAccount();
    cachedProjectId = sa.project_id;
    const nowMs = Date.now();
    const cacheKey = sa.project_id + "|" + sa.client_email;
    const hit = tokenCache ? tokenCache.get(cacheKey) : null;
    if (hit && hit.token && hit.expMs - 120000 > nowMs) {
      return { token: hit.token, projectId: sa.project_id };
    }
    const nowSec = Math.floor(nowMs / 1000);
    const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
    const claims = base64UrlEncode(JSON.stringify({
      iss: sa.client_email,
      sub: sa.client_email,
      aud: "https://oauth2.googleapis.com/token",
      scope: "https://www.googleapis.com/auth/datastore",
      iat: nowSec,
      exp: nowSec + 3600
    }));
    const signingInput = header + "." + claims;
    const key = await crypto.subtle.importKey(
      "pkcs8",
      pemToArrayBuffer(sa.private_key),
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
      false,
      ["sign"]
    );
    const sig = await crypto.subtle.sign(
      "RSASSA-PKCS1-v1_5",
      key,
      new TextEncoder().encode(signingInput)
    );
    const assertion = signingInput + "." + base64UrlEncode(sig);
    const resp = await fetchFn("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: "grant_type=" + encodeURIComponent("urn:ietf:params:oauth:grant-type:jwt-bearer") +
        "&assertion=" + encodeURIComponent(assertion)
    });
    if (!resp.ok) {
      throw new Error("OAuth2 token exchange failed: HTTP " + resp.status);
    }
    const tokJson = await resp.json();
    const nextToken = String(tokJson.access_token || "");
    const nextExpMs = nowMs + ((Number(tokJson.expires_in) || 3600) * 1000);
    if (tokenCache) tokenCache.set(cacheKey, { token: nextToken, expMs: nextExpMs });
    return { token: nextToken, projectId: sa.project_id };
  }

  function docBase(projectId) {
    return "projects/" + projectId + "/databases/(default)/documents";
  }

  async function fsGetDoc(path) {
    const { token, projectId } = await getAccessToken();
    const url = "https://firestore.googleapis.com/v1/" + docBase(projectId) + "/" + path;
    const resp = await fetchFn(url, {
      method: "GET",
      headers: { Authorization: "Bearer " + token }
    });
    if (resp.status === 404) return null;
    if (!resp.ok) throw new Error("fsGetDoc failed: HTTP " + resp.status + " (" + path + ")");
    const doc = await resp.json();
    return { id: docIdFromName(doc.name), data: fromFsFields(doc.fields || {}) };
  }

  async function fsRunQuery(structuredQuery) {
    const { token, projectId } = await getAccessToken();
    const url = "https://firestore.googleapis.com/v1/" + docBase(projectId) + ":runQuery";
    const resp = await fetchFn(url, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ structuredQuery })
    });
    if (!resp.ok) throw new Error("fsRunQuery failed: HTTP " + resp.status);
    const rows = await resp.json();
    if (!Array.isArray(rows)) return [];
    const out = [];
    for (const row of rows) {
      if (row && row.document && row.document.name) {
        const data = fromFsFields(row.document.fields || {});
        out.push({
          id: docIdFromName(row.document.name),
          data,
          createdMs: tsIsoToMs(data.createdAt)
        });
      }
    }
    return out;
  }

  async function fsListCollection(colPath, fieldPaths, maxDocs = 2000) {
    const { token, projectId } = await getAccessToken();
    const out = [];
    let pageToken = "";
    while (out.length < maxDocs) {
      const qs = new URLSearchParams();
      qs.set("pageSize", String(Math.min(300, maxDocs - out.length)));
      if (pageToken) qs.set("pageToken", pageToken);
      if (Array.isArray(fieldPaths)) {
        for (const fp of fieldPaths) qs.append("mask.fieldPaths", fp);
      }
      const url = "https://firestore.googleapis.com/v1/" + docBase(projectId) + "/" + colPath + "?" + qs.toString();
      const resp = await fetchFn(url, {
        method: "GET",
        headers: { Authorization: "Bearer " + token }
      });
      if (!resp.ok) throw new Error("fsListCollection failed: HTTP " + resp.status + " (" + colPath + ")");
      const json = await resp.json();
      const docs = Array.isArray(json.documents) ? json.documents : [];
      for (const d of docs) {
        out.push({ id: docIdFromName(d.name), data: fromFsFields(d.fields || {}) });
      }
      pageToken = String(json.nextPageToken || "");
      if (!pageToken || !docs.length) break;
    }
    return out;
  }

  async function fsCommitWrites(writes) {
    const { token, projectId } = await getAccessToken();
    const url = "https://firestore.googleapis.com/v1/" + docBase(projectId) + ":commit";
    const resp = await fetchFn(url, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ writes })
    });
    if (resp.ok) return { ok: true, deduped: false };
    const errTxt = await resp.text();
    if (isAlreadyExistsCommitError(resp.status, errTxt)) {
      return { ok: false, deduped: true };
    }
    throw new Error("fsCommitWrites failed: HTTP " + resp.status + " " + errTxt.slice(0, 240));
  }

  function fullDocName(path) {
    const p = cachedProjectId || getServiceAccount().project_id;
    return docBase(p) + "/" + path;
  }

  return { fsGetDoc, fsRunQuery, fsListCollection, fsCommitWrites, fullDocName };
}

function resolveReviewerForReferral(refCode, referralList, ctvDocs) {
  const code = cleanCodeToken(refCode);
  if (!code) {
    return { reviewedBy: "SePay Tự động", reviewedByRole: "sepay_auto" };
  }
  const staffList = Array.isArray(ctvDocs) ? ctvDocs.map((d) => ({ email: d.id, ...(d.data || {}) })) : [];
  const activeCtvEmails = new Set(
    staffList
      .filter((c) => c && c.active !== false)
      .map((c) => String(c.email || "").trim().toLowerCase())
      .filter(Boolean)
  );
  const hitRef = (Array.isArray(referralList) ? referralList : []).find(
    (r) => r && r.active !== false && cleanCodeToken(r.code) === code && r.ownerEmail
  );
  if (hitRef) {
    const own = String(hitRef.ownerEmail).trim().toLowerCase();
    if (activeCtvEmails.has(own)) {
      return { reviewedBy: own, reviewedByRole: "ctv" };
    }
  }
  const hitStaff = staffList.find(
    (c) => c && c.active !== false && cleanCodeToken(c.refCode || c.promoCode) === code
  );
  if (hitStaff && hitStaff.email) {
    return { reviewedBy: String(hitStaff.email).trim().toLowerCase(), reviewedByRole: "ctv" };
  }
  return { reviewedBy: "SePay Tự động", reviewedByRole: "sepay_auto" };
}

async function triggerAppsScriptNotify(fetchFn, fs, env, payCfg, reqId, orderSummary) {
  try {
    if (!payCfg || !payCfg.notifyEnabled) return { sent: false, reason: "notify_disabled" };
    const webhookUrl = String(payCfg.notifyWebhookUrl || "").trim();
    if (!APPS_SCRIPT_RE.test(webhookUrl)) return { sent: false, reason: "invalid_webhook" };
    const studentEmail = String((orderSummary && orderSummary.email) || "").trim().toLowerCase();
    if (!EMAIL_RE.test(studentEmail) || studentEmail.endsWith("@nick.lmsndt.local")) {
      return { sent: false, reason: "no_student_email" };
    }
    let adminKey = String(env.NOTIFY_ADMIN_KEY || "").trim();
    if (!adminKey) {
      const notifyDoc = await fs.fsGetDoc("entitlements/_notify_admin");
      adminKey = String((notifyDoc && notifyDoc.data && notifyDoc.data.adminKey) || "").trim();
    }
    if (!adminKey) return { sent: false, reason: "missing_notify_admin_key" };

    const ctrl = typeof AbortController === "function" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => { try { ctrl.abort(); } catch (_e) {} }, 6000) : null;
    try {
      const resp = await fetchFn(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        redirect: "follow",
        signal: ctrl ? ctrl.signal : undefined,
        body: JSON.stringify({
          action: "notify_order_approved",
          reqId,
          adminKey,
          fallbackOrder: {
            email: studentEmail,
            displayName: String(orderSummary.displayName || "Học viên").slice(0, 80),
            product: String(orderSummary.product || "listening_vip").slice(0, 40),
            productLabel: String(orderSummary.productLabel || "Khóa học VIP").slice(0, 80),
            amount: Number(orderSummary.amount) || 0,
            txCode: String(orderSummary.txCode || "").slice(0, 60)
          }
        })
      });
      return { sent: resp.ok, status: resp.status };
    } finally {
      if (timer) clearTimeout(timer);
    }
  } catch (err) {
    return { sent: false, reason: err && err.message ? err.message : "notify_error" };
  }
}

export function createSePayHandler(deps = {}) {
  const fetchFn = deps.fetchImpl || ((...args) => fetch(...args));
  const tokenCache = new Map();

  return async function handleRequest(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (request.method === "GET" && (path === "/" || path === "/health")) {
      return jsonResp({
        ok: true,
        service: "LMS CỦA NDT · SePay Auto-Approve Worker",
        version: "1.0.0",
        configured: {
          sepayKey: String((env && env.SEPAY_API_KEY) || "").trim().length >= 16,
          firebaseSa: Boolean(env && env.FIREBASE_SERVICE_ACCOUNT_JSON)
        }
      });
    }

    if (request.method !== "POST" || (path !== "/" && path !== "/webhook/sepay")) {
      return jsonResp({ success: false, error: "Method or path not allowed" }, 405);
    }

    if (!verifySePayAuth(request.headers.get("Authorization"), env && env.SEPAY_API_KEY)) {
      return jsonResp({ success: false, error: "Unauthorized" }, 401);
    }

    const rawBody = await request.text();
    if (rawBody.length > MAX_BODY_BYTES) {
      return jsonResp({ success: false, error: "Payload too large" }, 413);
    }

    let payload;
    try {
      payload = JSON.parse(rawBody || "{}");
    } catch (_e) {
      return jsonResp({ success: false, error: "Invalid JSON" }, 400);
    }

    const transferType = String(payload.transferType || "").trim().toLowerCase();
    const transferAmount = Math.round(Number(payload.transferAmount) || 0);
    if (transferType !== "in" || transferAmount <= 0) {
      return jsonResp({ success: true, ignored: "not_incoming_or_zero" });
    }

    const txDocId = payload.id !== undefined && payload.id !== null && String(payload.id).trim() !== ""
      ? "sepay_" + safeDocId(payload.id, "id")
      : "ref_" + safeDocId(payload.referenceCode, "unknown");
    const sepayRef = String(payload.referenceCode || "").trim().slice(0, 80);
    const sepayGateway = String(payload.gateway || "").trim().slice(0, 40);
    const txDate = String(payload.transactionDate || "").trim().slice(0, 40);

    let fs;
    try {
      fs = deps.firestoreClient || createFirestoreClient(env, fetchFn, tokenCache);
      const payCfgDoc = await fs.fsGetDoc("config/payment");
      const payCfg = (payCfgDoc && payCfgDoc.data) || {};

      // Guard against matching transfers from an unrelated bank account.
      if (String(env.SKIP_ACCOUNT_CHECK || "") !== "1" && payCfg.payMethod === "bank" && payCfg.accountNo) {
        const expectedAcc = cleanAccountToken(payCfg.accountNo);
        const gotMain = cleanAccountToken(payload.accountNumber);
        const gotSub = cleanAccountToken(payload.subAccount);
        if (expectedAcc && gotMain !== expectedAcc && gotSub !== expectedAcc) {
          return jsonResp({ success: true, ignored: "account_mismatch" });
        }
      }

      const normObj = normalizeTransferText(payload);

      // Load referral admin list & CTV staff lazily when needed.
      const [refAdminDoc, ctvDocs] = await Promise.all([
        fs.fsGetDoc("entitlements/_referral_admin").catch(() => null),
        fs.fsListCollection("ctv_staff", ["active", "refCode", "promoCode"], 200).catch(() => [])
      ]);
      const referralList = (refAdminDoc && refAdminDoc.data && Array.isArray(refAdminDoc.data.codes))
        ? refAdminDoc.data.codes
        : (Array.isArray(payCfg.referralCodes) ? payCfg.referralCodes : []);

      // Helper to record non-approved transaction outcome idempotently.
      async function recordIgnoredTx(status, extra) {
        const txWrite = buildUpdateWrite(
          fs.fullDocName("sepay_transactions/" + txDocId),
          Object.assign({
            status,
            sepayId: String(payload.id || ""),
            referenceCode: sepayRef,
            gateway: sepayGateway,
            transferAmount,
            accountNumber: String(payload.accountNumber || "").slice(0, 40),
            content: String(normObj.normText || "").slice(0, 240),
            transactionDate: txDate
          }, extra || {}),
          ["processedAt"],
          { mustNotExist: true }
        );
        const cRes = await fs.fsCommitWrites([txWrite]);
        return cRes.deduped;
      }

      // Tier 1: Match existing pending payment_requests
      const pendingRows = await fs.fsRunQuery({
        from: [{ collectionId: "payment_requests" }],
        where: {
          fieldFilter: {
            field: { fieldPath: "status" },
            op: "EQUAL",
            value: { stringValue: "pending" }
          }
        },
        limit: 100
      });
      const pendingOrders = pendingRows.map((r) => ({ id: r.id, createdMs: r.createdMs, ...(r.data || {}) }));
      const matchedOrder = matchPendingOrder(pendingOrders, normObj);

      if (matchedOrder) {
        const productId = String(matchedOrder.product || "listening_vip").trim() || "listening_vip";
        const meta = PRODUCT_CATALOG[productId];
        if (!meta) {
          const deduped = await recordIgnoredTx("unknown_product", { reqId: matchedOrder.id, product: productId });
          return jsonResp({ success: true, status: deduped ? "deduped" : "unknown_product", deduped });
        }
        const expectedAmount = Math.round(Number(matchedOrder.amount) || DEFAULT_PRICES[productId] || 0);
        if (transferAmount < expectedAmount) {
          const deduped = await recordIgnoredTx("underpaid", {
            reqId: matchedOrder.id,
            uid: String(matchedOrder.uid || ""),
            product: productId,
            expectedAmount
          });
          return jsonResp({ success: true, status: deduped ? "deduped" : "underpaid", deduped });
        }

        const reviewer = resolveReviewerForReferral(matchedOrder.referralCode, referralList, ctvDocs);
        const txWrite = buildUpdateWrite(
          fs.fullDocName("sepay_transactions/" + txDocId),
          {
            status: "approved",
            tier: "pending_order",
            reqId: matchedOrder.id,
            uid: String(matchedOrder.uid || ""),
            product: productId,
            expectedAmount,
            transferAmount,
            sepayId: String(payload.id || ""),
            referenceCode: sepayRef,
            gateway: sepayGateway,
            accountNumber: String(payload.accountNumber || "").slice(0, 40),
            content: String(normObj.normText || "").slice(0, 240),
            transactionDate: txDate
          },
          ["processedAt"],
          { mustNotExist: true }
        );
        const entWrite = buildUpdateWrite(
          fs.fullDocName("entitlements/" + matchedOrder.uid),
          Object.assign({}, meta.patch, {
            requestId: matchedOrder.id,
            approvedVia: "sepay_auto",
            sepayTxId: txDocId
          }),
          ["grantedAt", "updatedAt"]
        );
        const reqWrite = buildUpdateWrite(
          fs.fullDocName("payment_requests/" + matchedOrder.id),
          {
            status: "approved",
            reviewedBy: reviewer.reviewedBy,
            reviewedByRole: reviewer.reviewedByRole,
            approvedVia: "sepay_auto",
            sepayTxId: txDocId,
            sepayRef,
            sepayGateway,
            sepayAmount: transferAmount
          },
          ["reviewedAt"]
        );

        const cRes = await fs.fsCommitWrites([txWrite, entWrite, reqWrite]);
        if (cRes.deduped) {
          return jsonResp({ success: true, deduped: true });
        }

        const notifyRes = await triggerAppsScriptNotify(fetchFn, fs, env, payCfg, matchedOrder.id, {
          email: matchedOrder.email || "",
          displayName: matchedOrder.displayName || "Học viên",
          product: productId,
          productLabel: matchedOrder.productLabel || meta.label,
          amount: expectedAmount,
          txCode: matchedOrder.txCode || ""
        });
        return jsonResp({
          success: true,
          approved: true,
          tier: "pending_order",
          reqId: matchedOrder.id,
          product: productId,
          reviewedByRole: reviewer.reviewedByRole,
          mailSent: notifyRes.sent
        });
      }

      // Tier 2: Zero-click direct transfer match (PREFIX + UID6 [+ REFCODE])
      const direct = parseDirectTransfer(normObj, payCfg, referralList);
      if (!direct) {
        const deduped = await recordIgnoredTx("unmatched");
        return jsonResp({ success: true, status: deduped ? "deduped" : "unmatched", deduped });
      }
      const meta = PRODUCT_CATALOG[direct.productId];
      const priceInfo = resolveExpectedPrice(direct.productId, payCfg, direct.referralCode, referralList);
      if (transferAmount < priceInfo.finalAmount) {
        const deduped = await recordIgnoredTx("underpaid", {
          product: direct.productId,
          txCode: direct.txCode,
          expectedAmount: priceInfo.finalAmount
        });
        return jsonResp({ success: true, status: deduped ? "deduped" : "underpaid", deduped });
      }

      const userDocs = await fs.fsListCollection("users", ["email", "contactEmail", "displayName"], 2000);
      const matchedUsers = userDocs.filter((u) => String(u.id || "").toUpperCase().startsWith(direct.uid6));
      if (matchedUsers.length === 0) {
        const deduped = await recordIgnoredTx("user_not_found", {
          product: direct.productId,
          txCode: direct.txCode,
          uid6: direct.uid6
        });
        return jsonResp({ success: true, status: deduped ? "deduped" : "user_not_found", deduped });
      }
      if (matchedUsers.length > 1) {
        const deduped = await recordIgnoredTx("ambiguous_uid", {
          product: direct.productId,
          txCode: direct.txCode,
          uid6: direct.uid6,
          matchCount: matchedUsers.length
        });
        return jsonResp({ success: true, status: deduped ? "deduped" : "ambiguous_uid", deduped });
      }

      const userDoc = matchedUsers[0];
      const uData = userDoc.data || {};
      const userEmail = String(uData.contactEmail || uData.email || "").trim().toLowerCase();
      const userName = String(uData.displayName || (userEmail ? userEmail.split("@")[0] : "Học viên")).slice(0, 80);

      if (meta.privateOwnerHash) {
        const gotHash = userEmail ? await sha256Hex(PRIVATE_OWNER_SALT + userEmail) : "";
        if (gotHash !== meta.privateOwnerHash) {
          const deduped = await recordIgnoredTx("private_owner_mismatch", {
            product: direct.productId,
            uid: userDoc.id,
            txCode: direct.txCode
          });
          return jsonResp({ success: true, status: deduped ? "deduped" : "private_owner_mismatch", deduped });
        }
      }

      const reqId = "sepay_" + txDocId;
      const reviewer = resolveReviewerForReferral(direct.referralCode, referralList, ctvDocs);
      const txWrite = buildUpdateWrite(
        fs.fullDocName("sepay_transactions/" + txDocId),
        {
          status: "approved",
          tier: "direct_transfer",
          reqId,
          uid: userDoc.id,
          product: direct.productId,
          txCode: direct.txCode,
          expectedAmount: priceInfo.finalAmount,
          transferAmount,
          sepayId: String(payload.id || ""),
          referenceCode: sepayRef,
          gateway: sepayGateway,
          accountNumber: String(payload.accountNumber || "").slice(0, 40),
          content: String(normObj.normText || "").slice(0, 240),
          transactionDate: txDate
        },
        ["processedAt"],
        { mustNotExist: true }
      );
      const entWrite = buildUpdateWrite(
        fs.fullDocName("entitlements/" + userDoc.id),
        Object.assign({}, meta.patch, {
          requestId: reqId,
          approvedVia: "sepay_auto",
          sepayTxId: txDocId
        }),
        ["grantedAt", "updatedAt"]
      );
      const reqWrite = buildUpdateWrite(
        fs.fullDocName("payment_requests/" + reqId),
        {
          uid: userDoc.id,
          email: userEmail,
          displayName: userName,
          amount: transferAmount,
          txCode: direct.txCode,
          referralCode: direct.referralCode || "",
          product: direct.productId,
          productLabel: meta.label,
          note: "[SePay Tự động] " + (sepayGateway || "VietQR") + (sepayRef ? (" · " + sepayRef) : ""),
          status: "approved",
          reviewedBy: reviewer.reviewedBy,
          reviewedByRole: reviewer.reviewedByRole,
          approvedVia: "sepay_auto",
          sepayTxId: txDocId,
          sepayRef,
          sepayGateway,
          sepayAmount: transferAmount
        },
        ["createdAt", "reviewedAt"],
        { useMask: false, mustNotExist: true }
      );

      const cRes = await fs.fsCommitWrites([txWrite, entWrite, reqWrite]);
      if (cRes.deduped) {
        return jsonResp({ success: true, deduped: true });
      }

      const notifyRes = await triggerAppsScriptNotify(fetchFn, fs, env, payCfg, reqId, {
        email: userEmail,
        displayName: userName,
        product: direct.productId,
        productLabel: meta.label,
        amount: transferAmount,
        txCode: direct.txCode
      });

      return jsonResp({
        success: true,
        approved: true,
        tier: "direct_transfer",
        reqId,
        uid: userDoc.id,
        product: direct.productId,
        reviewedByRole: reviewer.reviewedByRole,
        mailSent: notifyRes.sent
      });
    } catch (err) {
      return jsonResp({ success: false, error: err && err.message ? err.message : String(err) }, 500);
    }
  };
}

export default {
  fetch: createSePayHandler()
};
