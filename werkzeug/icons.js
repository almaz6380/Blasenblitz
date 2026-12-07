// Zeichnet die App-Icons (180, 192, 512 px) mit Canvas im Browser und speichert sie in icons/.
// Aufruf: node werkzeug/icons.js   (braucht Playwright)
"use strict";
const path = require("path"), fs = require("fs");
const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch(), page = await browser.newPage();
  for (const size of [180, 192, 512]) {
    const data = await page.evaluate(size => {
      const c = document.createElement("canvas"); c.width = c.height = size; const g = c.getContext("2d"), s = size / 512;
      const bg = g.createLinearGradient(0, 0, 0, size); bg.addColorStop(0, "#2a1458"); bg.addColorStop(1, "#120a24");
      g.fillStyle = bg; g.fillRect(0, 0, size, size);
      const ball = (x, y, r, base, light, dark) => {
        const gr = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); gr.addColorStop(0, light); gr.addColorStop(0.45, base); gr.addColorStop(1, dark);
        g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
        g.fillStyle = "rgba(255,255,255,0.55)"; g.beginPath(); g.ellipse(x - r * 0.33, y - r * 0.45, r * 0.32, r * 0.18, -0.5, 0, 7); g.fill();
      };
      const C = [["#ff4d6d", "#ffc2cf", "#9e1236"], ["#ffe14d", "#fff7c2", "#a88d00"], ["#3da5ff", "#c4e3ff", "#0c4f9c"], ["#b065ff", "#e6d0ff", "#5b1ea8"], ["#3ddc84", "#c4f7da", "#11804a"]];
      const r = 62 * s, h = r * Math.sqrt(3);
      const cells = [[0, 0, 0], [1, 0, 1], [2, 0, 2], [0.5, 1, 3], [1.5, 1, 0]];
      for (const [cx, cy, k] of cells) ball(256 * s + (cx - 1) * 2 * r, 140 * s + cy * h, r, ...C[k]);
      // Blitz
      g.save(); g.translate(256 * s, 395 * s); g.scale(s * 3.2, s * 3.2);
      g.fillStyle = "#ffd34d"; g.strokeStyle = "#7a5a00"; g.lineWidth = 2;
      g.beginPath(); g.moveTo(6, -30); g.lineTo(-16, 4); g.lineTo(-2, 4); g.lineTo(-8, 30); g.lineTo(16, -6); g.lineTo(2, -6); g.closePath(); g.fill(); g.stroke();
      g.restore();
      return c.toDataURL("image/png");
    }, size);
    fs.writeFileSync(path.join(__dirname, "..", "icons", `icon-${size}.png`), Buffer.from(data.split(",")[1], "base64"));
  }
  await browser.close();
  console.log("Icons gespeichert in icons/");
})();
