// DeepRoot — endpoint AI server-side (Vercel serverless function).
//
// POST /api/chat meneruskan permintaan chat-completions (format OpenAI-compatible)
// ke provider memakai API key dari environment variable server. Key tidak pernah
// dikirim ke browser.
//
// Environment variable (diatur pemilik di dashboard Vercel, JANGAN ditulis di kode):
//   AI_API_KEY   (wajib)  API key provider, mis. key Groq.
//   AI_BASE_URL  (opsional, default https://api.groq.com/openai/v1)
//   AI_MODEL     (opsional, default llama-3.3-70b-versatile)
//
// Keamanan: hanya POST, hanya dari origin DeepRoot sendiri (+ localhost untuk dev),
// model ditentukan server (model dari client diabaikan), max_tokens dan ukuran
// body dibatasi, rate limit sederhana per IP.

const ALLOWED_HOSTS = new Set([
  "deeproot.vercel.app",
  "deciq.vercel.app",
  "localhost",
  "127.0.0.1",
]);
const MAX_BODY_BYTES = 64 * 1024;
const MAX_MESSAGES = 4;
const MAX_CONTENT_CHARS = 24000;
const MAX_TOKENS_CAP = 6144;
const RATE_LIMIT = 40; // permintaan (termasuk retry otomatis format JSON)
const RATE_WINDOW_MS = 10 * 60 * 1000; // per 10 menit per IP

const hits = new Map(); // ip -> [timestamps]

function send(res, status, obj) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(obj));
}
function fail(res, status, message, code) {
  send(res, status, { error: { message, code: code || "error" } });
}
function originAllowed(req) {
  const raw = req.headers.origin || req.headers.referer || "";
  if (!raw) return false;
  try {
    return ALLOWED_HOSTS.has(new URL(raw).hostname);
  } catch {
    return false;
  }
}
function clientIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (fwd) return String(fwd).split(",")[0].trim();
  return (req.socket && req.socket.remoteAddress) || "unknown";
}
function rateLimited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (arr.length >= RATE_LIMIT) {
    hits.set(ip, arr);
    return true;
  }
  arr.push(now);
  hits.set(ip, arr);
  return false;
}
async function readBody(req) {
  if (req.body !== undefined && req.body !== null) {
    // Vercel sudah mem-parse JSON bila Content-Type application/json.
    return typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) {
      const err = new Error("too_large");
      err.code = "too_large";
      throw err;
    }
    chunks.push(chunk);
  }
  const text = Buffer.concat(chunks).toString("utf8");
  return text ? JSON.parse(text) : {};
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return fail(res, 405, "Endpoint ini hanya menerima POST.", "method_not_allowed");
  }
  if (!originAllowed(req)) {
    return fail(res, 403, "Permintaan ditolak: endpoint ini hanya untuk aplikasi DeepRoot.", "forbidden_origin");
  }
  const declared = Number(req.headers["content-length"] || 0);
  if (declared > MAX_BODY_BYTES) {
    return fail(res, 413, "Permintaan terlalu besar. Persingkat isi masalah atau konteksnya.", "too_large");
  }
  if (rateLimited(clientIp(req))) {
    return fail(res, 429, "Terlalu banyak permintaan dalam waktu singkat. Tunggu beberapa menit lalu coba lagi.", "rate_limited");
  }

  let body;
  try {
    body = await readBody(req);
  } catch (e) {
    if (e && e.code === "too_large") {
      return fail(res, 413, "Permintaan terlalu besar. Persingkat isi masalah atau konteksnya.", "too_large");
    }
    return fail(res, 400, "Isi permintaan tidak valid.", "bad_request");
  }
  if (JSON.stringify(body).length > MAX_BODY_BYTES) {
    return fail(res, 413, "Permintaan terlalu besar. Persingkat isi masalah atau konteksnya.", "too_large");
  }

  const apiKey = (process.env.AI_API_KEY || "").trim();
  const baseUrl = (process.env.AI_BASE_URL || "https://api.groq.com/openai/v1").trim().replace(/\/+$/, "");
  const model = (process.env.AI_MODEL || "llama-3.3-70b-versatile").trim();

  // Ping untuk tombol Tes Koneksi: melaporkan status tanpa memanggil provider.
  if (body && body.ping === true) {
    if (!apiKey) {
      return fail(res, 503, "Endpoint belum aktif: pemilik perlu mengatur AI_API_KEY di Vercel.", "not_configured");
    }
    return send(res, 200, { ok: true, configured: true, model });
  }

  if (!apiKey) {
    return fail(res, 503, "Endpoint belum aktif: pemilik perlu mengatur AI_API_KEY di Vercel.", "not_configured");
  }
  let base;
  try {
    base = new URL(baseUrl);
  } catch {
    return fail(res, 500, "Konfigurasi endpoint di server tidak valid. Pemilik perlu memeriksa AI_BASE_URL di Vercel.", "bad_config");
  }
  if (base.protocol !== "https:" && base.hostname !== "localhost" && base.hostname !== "127.0.0.1") {
    return fail(res, 500, "Konfigurasi endpoint di server tidak valid. Pemilik perlu memeriksa AI_BASE_URL di Vercel.", "bad_config");
  }

  const messages = body && body.messages;
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES) {
    return fail(res, 400, "Isi permintaan tidak valid: messages wajib berupa daftar pesan.", "bad_request");
  }
  for (const m of messages) {
    if (!m || !["system", "user", "assistant"].includes(m.role) ||
        typeof m.content !== "string" || m.content.length > MAX_CONTENT_CHARS) {
      return fail(res, 400, "Isi permintaan tidak valid: ada pesan yang terlalu panjang atau formatnya salah.", "bad_request");
    }
  }
  const maxTokens = Math.min(
    MAX_TOKENS_CAP,
    Math.max(256, Math.floor(Number(body.max_tokens) || 4096))
  );
  const temperature = Math.min(1, Math.max(0, Number.isFinite(Number(body.temperature)) ? Number(body.temperature) : 0.4));
  // Mode JSON hanya diteruskan bila client memintanya persis json_object.
  const wantJsonMode = !!(body.response_format && body.response_format.type === "json_object");

  async function callUpstream(useJsonMode, tokens) {
    const payload = { model, messages, max_tokens: tokens, temperature };
    if (useJsonMode) payload.response_format = { type: "json_object" };
    return fetch(baseUrl + "/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + apiKey,
      },
      body: JSON.stringify(payload),
    });
  }

  let upstream;
  try {
    upstream = await callUpstream(wantJsonMode, maxTokens);
    // Sebagian model/provider menolak response_format atau max_tokens besar:
    // lepas parameter itu dan ulangi, jangan langsung gagalkan pengguna.
    if ((upstream.status === 400 || upstream.status === 422) && wantJsonMode) {
      await upstream.text().catch(() => "");
      upstream = await callUpstream(false, maxTokens);
    }
    if ((upstream.status === 400 || upstream.status === 422) && maxTokens > 2048) {
      await upstream.text().catch(() => "");
      upstream = await callUpstream(false, 2048);
    }
  } catch {
    return fail(res, 502, "Endpoint AI tidak bisa menjangkau penyedia AI. Coba lagi sebentar lagi.", "upstream_unreachable");
  }
  const text = await upstream.text();
  if (!upstream.ok) {
    let detail = "";
    try {
      const j = JSON.parse(text);
      detail = String((j.error && (j.error.message || j.error)) || "").split(apiKey).join("[key]").slice(0, 200);
    } catch {}
    return fail(res, 502, `Penyedia AI menolak permintaan (HTTP ${upstream.status})${detail ? ": " + detail : ""}. Pemilik perlu memeriksa AI_API_KEY, AI_BASE_URL, dan AI_MODEL di Vercel.`, "upstream_error");
  }
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    return fail(res, 502, "Penyedia AI mengembalikan jawaban yang tidak bisa dibaca. Coba lagi.", "upstream_bad_response");
  }
  return send(res, 200, data);
};
