/*
  EWHA DS 반응 버튼 저장소 (Cloudflare Worker + D1)

  GET  /?path=/posts/tech/vibe-coding/          → {"counts":{"insight":3,"love":1,...}}
  POST /  {"path": "...", "key": "love", "delta": 1 | -1} → 같은 형식

  반응 종류(KEYS)는 src/lib/characters.ts 의 REACTIONS key 와 같아야 합니다.
*/
const KEYS = ["insight", "love", "new", "cheer"];

// 사이트 주소. 도메인을 바꾸면 여기에 추가하세요.
const ORIGINS = ["https://ewha-ds.github.io", "http://localhost:4321"];

// 공개된 글과 소식 주소만 허용
const PATH_RE = /^\/(posts\/(tech|research|career)|news)\/[a-z0-9][a-z0-9_-]{0,120}\/$/;

const cors = (origin) => ({
  "Access-Control-Allow-Origin": ORIGINS.includes(origin) ? origin : ORIGINS[0],
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
  Vary: "Origin",
});

const json = (data, status, origin) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...cors(origin) },
  });

async function counts(db, path) {
  const { results } = await db.prepare("SELECT key, count FROM reactions WHERE path = ?").bind(path).all();
  const out = Object.fromEntries(KEYS.map((k) => [k, 0]));
  for (const r of results) if (KEYS.includes(r.key)) out[r.key] = r.count;
  return out;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });

    const url = new URL(request.url);

    if (request.method === "GET") {
      const path = url.searchParams.get("path") || "";
      if (!PATH_RE.test(path)) return json({ error: "bad path" }, 400, origin);
      return json({ counts: await counts(env.DB, path) }, 200, origin);
    }

    if (request.method === "POST") {
      // 다른 사이트에서 보내는 요청은 거절
      if (!ORIGINS.includes(origin)) return json({ error: "forbidden" }, 403, origin);

      let body;
      try {
        body = await request.json();
      } catch {
        return json({ error: "bad json" }, 400, origin);
      }
      const { path, key, delta } = body || {};
      if (!PATH_RE.test(path || "") || !KEYS.includes(key) || (delta !== 1 && delta !== -1)) {
        return json({ error: "bad request" }, 400, origin);
      }

      await env.DB.prepare(
        `INSERT INTO reactions (path, key, count) VALUES (?1, ?2, MAX(?3, 0))
         ON CONFLICT(path, key) DO UPDATE SET count = MAX(count + ?3, 0)`,
      )
        .bind(path, key, delta)
        .run();

      return json({ counts: await counts(env.DB, path) }, 200, origin);
    }

    return json({ error: "method not allowed" }, 405, origin);
  },
};
