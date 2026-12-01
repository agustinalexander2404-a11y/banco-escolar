import { getStore } from "@netlify/blobs";

const json = (d, s = 200) =>
  new Response(JSON.stringify(d), {
    status: s,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

export default async (req) => {
  const store = getStore("banco");
  const parts = new URL(req.url).pathname.replace(/^\/api\/?/, "").split("/").filter(Boolean);
  try {
    // Verifica la contraseña del administrador (variable ADMIN_PASSWORD en Netlify)
    if (parts[0] === "admin" && req.method === "POST") {
      const { pw } = await req.json();
      return json({ ok: pw === (process.env.ADMIN_PASSWORD || "admin123") });
    }
    // Marca de versión: los celulares solo descargan todo cuando cambia
    if (parts[0] === "version") {
      const m = await store.get("meta", { type: "json" });
      return json({ v: (m && m.v) || "0" });
    }
    if (parts[0] === "users" && !parts[1] && req.method === "GET") {
      const { blobs } = await store.list({ prefix: "users/" });
      const out = {};
      await Promise.all(
        blobs.map(async (b) => {
          const d = await store.get(b.key, { type: "json" });
          if (d) out[b.key.slice(6)] = d;
        })
      );
      return json(out);
    }
    if (parts[0] === "users" && parts[1]) {
      const acc = parts[1];
      if (!/^[A-Za-z0-9_-]{1,40}$/.test(acc)) return json({ error: "id" }, 400);
      if (req.method === "PUT") {
        const body = await req.json();
        if (!body || typeof body !== "object" || JSON.stringify(body).length > 200000)
          return json({ error: "body" }, 400);
        await store.setJSON("users/" + acc, body);
      } else if (req.method === "DELETE") {
        await store.delete("users/" + acc);
      } else return json({ error: "method" }, 405);
      await store.setJSON("meta", { v: Date.now() + "-" + Math.random().toString(36).slice(2, 8) });
      return json({ ok: true });
    }
    return json({ error: "not found" }, 404);
  } catch (e) {
    return json({ error: "server" }, 500);
  }
};

export const config = { path: "/api/*" };
