// Macht aus einem Gemini-Hintergrund ein JPG in Spielgröße 720 × 1280.
// Aufruf: node werkzeug/hintergrund.js <rohbild> <ziel.jpg> [oben=0]
//   oben = Anteil der Bildhöhe, der oben abgeschnitten wird (z. B. 0.28, wenn dort Kugeln gemalt sind).
"use strict";
const fs = require("fs");
const { chromium } = require("playwright");
(async () => {
  const [src, dst, oben = "0"] = process.argv.slice(2);
  if (!dst) { console.log("Aufruf: node werkzeug/hintergrund.js <rohbild> <ziel.jpg> [oben]"); process.exit(1); }
  const browser = await chromium.launch(), page = await browser.newPage();
  const url = await page.evaluate(async ({ data, oben }) => {
    const img = new Image(); img.src = data; await img.decode();
    const c = document.createElement("canvas"); c.width = 720; c.height = 1280;
    const g = c.getContext("2d"); g.imageSmoothingQuality = "high";
    const sy = img.naturalHeight * oben;
    g.drawImage(img, 0, sy, img.naturalWidth, img.naturalHeight - sy, 0, 0, 720, 1280);
    return c.toDataURL("image/jpeg", 0.85);
  }, { data: `data:image/jpeg;base64,${fs.readFileSync(src).toString("base64")}`, oben: +oben });
  fs.writeFileSync(dst, Buffer.from(url.split(",")[1], "base64"));
  await browser.close();
  console.log(`${src} → ${dst}`);
})();
