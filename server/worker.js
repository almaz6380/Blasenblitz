// Blasenblitz auf blasenblitz.wellapps.app: liefert das Spiel aus GitHub Pages aus und führt die Rangliste (D1, Bindung DB).
// Eigener Worker, unabhängig von plattform-production. Bereitstellen: werkzeug/server-deploy.sh
const QUELLE = "https://almaz6380.github.io/Blasenblitz";
const MODI = { endlos: 2000000, taeglich: 200000, sterne: 3000 };   // Höchstwerte gegen offensichtlichen Unsinn
const ERLAUBT = [/^https:\/\/blasenblitz\.wellapps\.app$/, /^https:\/\/almaz6380\.github\.io$/, /^http:\/\/localhost(:\d+)?$/, /^http:\/\/127\.0\.0\.1(:\d+)?$/,
  /^https:\/\/localhost$/, /^capacitor:\/\/localhost$/];   // die letzten beiden: Store-App (Android, iPhone)
/* Seit Blasenblitz auf WELLapps steht, leitet die Startseite dorthin um. Leer = keine Umleitung.
   Einladungs-Links (?join=…) und alle anderen Dateien bleiben hier, damit Online-Duelle und installierte Fassungen gehen. */
const PLATTFORM_SPIEL = "https://wellapps.app/spiel/18";
const SPERRWOERTER = ["nazi", "hitler", "fick", "fuck", "hure", "nigg", "schlampe", "wichser", "fotze", "porn"];

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname.startsWith("/api/")) return api(req, env, url);
    return spiel(req, url);
  },
};

/* Spiel: Dateien aus GitHub Pages durchreichen (kurz zwischengespeichert). Ein Push auf main ist nach ~1 Minute hier. */
async function spiel(req, url) {
  if (req.method !== "GET" && req.method !== "HEAD") return new Response("Nur GET", { status: 405 });
  const pfad = url.pathname === "/" ? "/" : url.pathname;
  if (PLATTFORM_SPIEL && (pfad === "/" || pfad === "/index.html") && !url.searchParams.has("join") && !url.searchParams.has("net"))
    return Response.redirect(PLATTFORM_SPIEL, 301);
  const r = await fetch(QUELLE + pfad + url.search, { cf: { cacheTtl: 60, cacheEverything: true }, redirect: "follow" });
  const h = new Headers(r.headers);
  for (const k of ["x-github-request-id", "x-fastly-request-id", "x-served-by", "x-cache", "x-cache-hits", "x-timer", "via", "set-cookie"]) h.delete(k);
  if (pfad === "/sw.js" || pfad.endsWith(".html") || pfad === "/") h.set("cache-control", "no-cache");
  return new Response(r.body, { status: r.status, headers: h });
}

/* Rangliste */
async function api(req, env, url) {
  const origin = req.headers.get("origin") || "";
  const cors = { "access-control-allow-origin": ERLAUBT.some(re => re.test(origin)) ? origin : "https://blasenblitz.wellapps.app",
    "access-control-allow-methods": "GET, POST, OPTIONS", "access-control-allow-headers": "content-type", "vary": "origin" };
  const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  try {
    if (url.pathname === "/api/score" && req.method === "POST") {
      const b = await req.json().catch(() => ({}));
      const id = String(b.id || ""), modus = String(b.modus || ""), name = sauber(b.name), wert = Math.floor(Number(b.wert));
      if (!/^[a-z0-9]{16,40}$/.test(id) || !(modus in MODI) || !name || !Number.isFinite(wert) || wert < 0 || wert > MODI[modus]) return json({ ok: false, fehler: "ungültig" }, 400);
      const jetzt = Date.now(), zeitraeume = modus === "endlos" ? ["alle", woche(jetzt)] : modus === "taeglich" ? [tagOk(b.tag, jetzt)] : ["alle"];
      if (!zeitraeume[0]) return json({ ok: false, fehler: "tag" }, 400);
      // höchstens ein Eintrag pro Gerät und Modus alle 3 s
      const letzte = await env.DB.prepare("SELECT MAX(zeit) AS z FROM punkte WHERE id = ? AND modus = ?").bind(id, modus).first();
      if (letzte && letzte.z && jetzt - letzte.z < 3000) return json({ ok: false, fehler: "zu schnell" }, 429);
      const st = env.DB.prepare(`INSERT INTO punkte (id, modus, zeitraum, name, wert, zeit) VALUES (?, ?, ?, ?, ?, ?)
        ON CONFLICT (id, modus, zeitraum) DO UPDATE SET name = excluded.name, zeit = excluded.zeit,
        wert = ${modus === "sterne" ? "excluded.wert" : "MAX(punkte.wert, excluded.wert)"}`);
      await env.DB.batch(zeitraeume.map(z => st.bind(id, modus, z, name, wert, jetzt)));
      return json({ ok: true });
    }
    if (url.pathname === "/api/top" && req.method === "GET") {
      const modus = url.searchParams.get("modus") || "endlos", id = url.searchParams.get("id") || "", jetzt = Date.now();
      if (!(modus in MODI)) return json({ ok: false, fehler: "modus" }, 400);
      const z = modus === "endlos" ? (url.searchParams.get("zeitraum") === "alle" ? "alle" : woche(jetzt)) : modus === "taeglich" ? tagOk(url.searchParams.get("tag"), jetzt) : "alle";
      if (!z) return json({ ok: false, fehler: "tag" }, 400);
      const top = await env.DB.prepare("SELECT id, name, wert FROM punkte WHERE modus = ? AND zeitraum = ? ORDER BY wert DESC, zeit ASC LIMIT 50").bind(modus, z).all();
      let ich = null;
      if (/^[a-z0-9]{16,40}$/.test(id)) {
        const e = await env.DB.prepare("SELECT wert, zeit FROM punkte WHERE id = ? AND modus = ? AND zeitraum = ?").bind(id, modus, z).first();
        if (e) { const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM punkte WHERE modus = ? AND zeitraum = ? AND (wert > ? OR (wert = ? AND zeit < ?))").bind(modus, z, e.wert, e.wert, e.zeit).first(); ich = { platz: r.n + 1, wert: e.wert }; }
      }
      const anzahl = await env.DB.prepare("SELECT COUNT(*) AS n FROM punkte WHERE modus = ? AND zeitraum = ?").bind(modus, z).first();
      return json({ ok: true, zeitraum: z, anzahl: anzahl.n, ich, liste: top.results.map(r => ({ name: r.name, wert: r.wert, ich: r.id === id })) });
    }
    return json({ ok: false, fehler: "unbekannt" }, 404);
  } catch (e) { return json({ ok: false, fehler: "server" }, 500); }
}
function sauber(n) {
  const s = String(n || "").replace(/[^\p{L}\p{N} _.\-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 16);
  const klein = s.toLowerCase().replace(/[^a-zäöü]/g, "");
  return SPERRWOERTER.some(w => klein.includes(w)) ? "" : s;
}
function woche(ms) { // ISO-Woche, z. B. 2026-W49
  const d = new Date(ms); d.setUTCHours(0, 0, 0, 0); d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const j = new Date(Date.UTC(d.getUTCFullYear(), 0, 1)); return `${d.getUTCFullYear()}-W${String(Math.ceil(((d - j) / 86400000 + 1) / 7)).padStart(2, "0")}`;
}
function tagOk(t, jetzt) { // nur heute, gestern oder morgen (Zeitzonen der Spieler)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(t || ""))) return "";
  const ms = Date.parse(t + "T12:00:00Z"); return Math.abs(ms - jetzt) < 2 * 86400000 ? t : "";
}
