// Blasenblitz Service-Worker: macht das Spiel installierbar und die Solo-Modi offline spielbar.
const VERSION = "blasenblitz-v10";
const PEER = "https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-180.png", "./icons/icon-192.png", "./icons/icon-512.png",
  "./grafik/kugel-0.png", "./grafik/kugel-1.png", "./grafik/kugel-2.png", "./grafik/kugel-3.png", "./grafik/kugel-4.png", "./grafik/kugel-5.png", "./grafik/bombe.png", "./grafik/symbol-endlos.png", "./grafik/symbol-taeglich.png", "./grafik/symbol-duell.png", "./grafik/symbol-shop.png", "./grafik/symbol-aufgaben.png", "./grafik/symbol-muenze.png", "./grafik/symbol-stern.png", "./grafik/symbol-ton.png", "./grafik/symbol-hilfe.png",
  "./grafik/symbol-abenteuer.png", "./grafik/logo.png", "./grafik/start.jpg", "./grafik/spiel.jpg", "./grafik/fenster.png", "./grafik/knopf-gelb.png", "./grafik/knopf-tuerkis.png", "./grafik/knopf-pink.png", "./grafik/knopf-dunkel.png", "./grafik/knopf-rund.png",
  "./grafik/blitz.png", "./grafik/regenbogen.png", "./grafik/stein.png", "./grafik/kanone.png",
  "./grafik/farbbombe.png", "./grafik/kette.png", "./grafik/krone.png"];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await cache.addAll(SHELL);
    await cache.add(new Request(PEER, { mode: "cors" })).catch(() => {});
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key !== VERSION) await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const req = event.request, url = new URL(req.url);
  if (req.method !== "GET" || url.pathname.includes("/api/")) return;   // Rangliste immer frisch aus dem Netz
  // Seite selbst: erst Netz (damit Updates ankommen), sonst gespeicherte Version
  if (req.mode === "navigate") {
    event.respondWith((async () => {
      try { const res = await fetch(req); (await caches.open(VERSION)).put("./index.html", res.clone()); return res; }
      catch { return (await caches.match("./index.html")) || Response.error(); }
    })());
    return;
  }
  if (url.origin === self.location.origin || req.url === PEER) {
    event.respondWith((async () => {
      const hit = await caches.match(req, { ignoreSearch: url.origin === self.location.origin });
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) (await caches.open(VERSION)).put(req, res.clone());
      return res;
    })());
  }
});
