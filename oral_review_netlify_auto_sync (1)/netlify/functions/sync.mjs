import { getStore } from "@netlify/blobs";

const STORE = "oral-review-sync";
const KEY = "backup.json";

function res(statusCode, data) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Content-Type, X-Sync-Password",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS"
    },
    body: JSON.stringify(data)
  };
}

function header(headers, name) {
  const target = name.toLowerCase();
  for (const [k, v] of Object.entries(headers || {})) {
    if (k.toLowerCase() === target) return v;
  }
  return "";
}

function checkPassword(event) {
  const expected = process.env.SYNC_PASSWORD;
  if (!expected) return { ok: false, status: 500, error: "Netlify 环境变量 SYNC_PASSWORD 还没有设置。" };
  const given = header(event.headers, "x-sync-password");
  if (!given || given !== expected) return { ok: false, status: 401, error: "同步密码错误。" };
  return { ok: true };
}

export const handler = async (event) => {
  if (event.httpMethod === "OPTIONS") return res(200, { ok: true });

  const auth = checkPassword(event);
  if (!auth.ok) return res(auth.status, { ok: false, error: auth.error });

  try {
    const store = getStore(STORE);

    if (event.httpMethod === "GET") {
      const data = await store.get(KEY, { type: "json" });
      return res(200, {
        ok: true,
        data: data || { app: "口腔艾宾浩斯背诵卡片", version: 1, updatedAt: null, cards: [] }
      });
    }

    if (event.httpMethod === "POST") {
      const body = event.body ? JSON.parse(event.body) : {};
      if (!Array.isArray(body.cards)) return res(400, { ok: false, error: "cards 必须是数组。" });

      const data = {
        app: "口腔艾宾浩斯背诵卡片",
        version: 1,
        updatedAt: new Date().toISOString(),
        cards: body.cards
      };

      await store.setJSON(KEY, data);
      return res(200, { ok: true, data });
    }

    return res(405, { ok: false, error: "Method not allowed" });
  } catch (e) {
    console.error(e);
    return res(500, { ok: false, error: e?.message || "同步服务异常。" });
  }
};
