// Stellt Gemini-Bilder frei: entfernt den einfarbigen Hintergrund (Magenta oder Grün), schneidet zu und verkleinert.
// Aufruf: node werkzeug/freistellen.js <rohbild> <ziel.png> [größe=128]
//   oder: node werkzeug/freistellen.js --liste <datei.json>   (Liste [[roh, ziel, größe], …])
// Braucht Playwright (Canvas im Browser), keine weiteren Pakete.
"use strict";
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");

async function freistellen(page, src, dst, size) {
  const mime = /\.png$/i.test(src) ? "image/png" : "image/jpeg";
  const dataUrl = `data:${mime};base64,${fs.readFileSync(src).toString("base64")}`;
  const out = await page.evaluate(async ({ dataUrl, size }) => {
    const img = new Image(); img.src = dataUrl; await img.decode();
    const w = img.naturalWidth, h = img.naturalHeight;
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const g = c.getContext("2d"); g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, w, h), p = d.data;
    // Hintergrundfarbe = Median der Randpixel
    const rs = [], gs = [], bs = [];
    const take = (x, y) => { const i = (y * w + x) * 4; rs.push(p[i]); gs.push(p[i + 1]); bs.push(p[i + 2]); };
    for (let x = 0; x < w; x += 4) { take(x, 0); take(x, h - 1); }
    for (let y = 0; y < h; y += 4) { take(0, y); take(w - 1, y); }
    const med = a => a.sort((x, y) => x - y)[a.length >> 1];
    const bg = [med(rs), med(gs), med(bs)];
    // Deckkraft aus dem Farbabstand, weiche Kante zwischen LO und HI
    const LO = 35, HI = 85;
    let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const dist = Math.hypot(p[i] - bg[0], p[i + 1] - bg[1], p[i + 2] - bg[2]);
      let a = dist <= LO ? 0 : dist >= HI ? 1 : (dist - LO) / (HI - LO);
      if (a > 0 && a < 1) for (let k = 0; k < 3; k++) p[i + k] = Math.max(0, Math.min(255, (p[i + k] - (1 - a) * bg[k]) / a));
      p[i + 3] = Math.round(a * 255);
      if (a > 0.1) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    g.putImageData(d, 0, 0);
    // Zuschneiden und quadratisch mittig einpassen
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1, s = Math.max(bw, bh);
    const o = document.createElement("canvas"); o.width = o.height = size;
    const og = o.getContext("2d"); og.imageSmoothingQuality = "high";
    const k = size / s;
    og.drawImage(c, x0, y0, bw, bh, (size - bw * k) / 2, (size - bh * k) / 2, bw * k, bh * k);
    return { url: o.toDataURL("image/png"), bg, box: [bw, bh] };
  }, { dataUrl, size });
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.writeFileSync(dst, Buffer.from(out.url.split(",")[1], "base64"));
  console.log(`${path.basename(src)} → ${dst}  (Hintergrund rgb(${out.bg.join(",")}), Inhalt ${out.box.join("×")} px)`);
}

(async () => {
  const args = process.argv.slice(2);
  const jobs = args[0] === "--liste" ? JSON.parse(fs.readFileSync(args[1], "utf8")) : [[args[0], args[1], +(args[2] || 128)]];
  if (!jobs[0][0]) { console.log("Aufruf: node werkzeug/freistellen.js <rohbild> <ziel.png> [größe]"); process.exit(1); }
  const browser = await chromium.launch(), page = await browser.newPage();
  for (const [src, dst, size] of jobs) await freistellen(page, src, dst, size || 128);
  await browser.close();
})();
