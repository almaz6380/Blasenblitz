// Erzeugt die Store-Bilder aus dem echten Spiel: 6 Szenen mit Überschrift in allen Größen (iPhone 6,7", iPad 13",
// Android) und das Werbebild für Google Play (1024 × 500).
// Aufruf: python3 -m http.server 8766 &   dann   node store/werkzeug/bilder.js
"use strict";
const path = require("path"), fs = require("fs");
const { chromium } = require("playwright");
const URL = process.env.BL_URL || "http://localhost:8766/";
const ROOT = path.join(__dirname, "..", ".."), OUT = path.join(__dirname, "..", "bilder", "de");

const SZENEN = [
  { id: "1-menue", text: "Zielen, treffen, platzen lassen!" },
  { id: "2-welten", text: "1000 Level in 10 Welten" },
  { id: "3-karte", text: "Dein Weg durch jede Welt" },
  { id: "4-boss", text: "Boss-Level mit Kronen-Kugeln" },
  { id: "5-duell", text: "Duell gegen Computer und Freunde" },
  { id: "6-belohnungen", text: "Glücksrad, Truhen und Abzeichen" },
];
const GROESSEN = [["iphone-6.7", 1290, 2796], ["ipad-13", 2048, 2732], ["android", 1080, 1920]];

async function spielBild(browser, id) {
  const ctx = await browser.newContext({ viewport: { width: 430, height: 764 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: "de-DE" });
  await ctx.addInitScript(() => { const s = (k, v) => localStorage.setItem("bl_" + k, JSON.stringify(v)); s("tut", 1); s("level", 57); s("name", "Lea"); s("sound", false); });
  const p = await ctx.newPage();
  await p.goto(URL); await p.waitForTimeout(1500);
  const zielen = async (lv, x, y, warten = 900) => {
    await p.evaluate(lv => BL.startGame("adv", lv), lv); await p.waitForTimeout(warten);
    await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 20, y - 30, { steps: 5 }); await p.waitForTimeout(400);
  };
  if (id === "2-welten") await zielen(257, 140, 400, 1500);
  if (id === "3-karte") { await p.click("#advBtn"); await p.waitForTimeout(800); }
  if (id === "4-boss") await zielen(330, 250, 430, 1500);
  if (id === "5-duell") { await p.click("#duelBtn"); await p.click('[data-bot="mittel"]'); await p.waitForTimeout(12000); }
  if (id === "6-belohnungen") { await p.click("#rewardBtn"); await p.waitForTimeout(600); }
  const bild = await p.screenshot({ type: "jpeg", quality: 92 });
  await ctx.close();
  return bild.toString("base64");
}

(async () => {
  const browser = await chromium.launch();
  for (const [name] of GROESSEN) fs.mkdirSync(path.join(OUT, name), { recursive: true });
  const seite = await browser.newPage();
  for (const sz of SZENEN) {
    const b64 = await spielBild(browser, sz.id);
    for (const [name, w, h] of GROESSEN) {
      await seite.setViewportSize({ width: w, height: h });
      const band = Math.round(h * 0.15), rand = Math.round(w * 0.05);
      await seite.setContent(`<body style="margin:0;width:${w}px;height:${h}px;overflow:hidden;background:radial-gradient(circle at 50% 30%,#3b1b7a,#120a24 70%);font-family:system-ui,sans-serif">
        <div style="height:${band}px;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 ${rand}px;color:#fff;font-weight:900;font-size:${Math.round(w * 0.068)}px;line-height:1.1;text-shadow:0 4px 14px rgba(0,0,0,.6)">${sz.text}</div>
        <div style="height:${h - band - rand}px;display:flex;justify-content:center"><img src="data:image/jpeg;base64,${b64}" style="height:100%;border-radius:${Math.round(w * 0.04)}px;box-shadow:0 10px 50px rgba(0,0,0,.6)"></div></body>`);
      await seite.screenshot({ path: path.join(OUT, name, sz.id + ".jpg"), type: "jpeg", quality: 88 });
    }
    console.log("Szene", sz.id);
  }
  // Werbebild für Google Play
  await seite.setViewportSize({ width: 1024, height: 500 });
  const start = fs.readFileSync(path.join(ROOT, "grafik", "start.jpg")).toString("base64"), logo = fs.readFileSync(path.join(ROOT, "grafik", "logo.png")).toString("base64");
  await seite.setContent(`<body style="margin:0;width:1024px;height:500px;overflow:hidden;background:url(data:image/jpeg;base64,${start}) 0 -478px/1024px auto no-repeat">
    <img src="data:image/png;base64,${logo}" style="position:absolute;left:50%;top:18px;width:660px;transform:translateX(-50%)"></body>`);
  await seite.waitForTimeout(300);
  await seite.screenshot({ path: path.join(OUT, "werbebild-1024x500.jpg"), type: "jpeg", quality: 90 });
  await browser.close();
  console.log("Fertig:", OUT);
})();
