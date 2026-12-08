// Baut den Ordner, der auf WELLapps hochgeladen wird: nur das Spiel (index.html, Manifest, Symbole, Grafiken),
// ohne Tests, Server, Werkzeuge und Service-Worker (der läuft auf der Plattform ohnehin nicht).
// Aufruf: node werkzeug/plattform-paket.js <zielordner>
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, ".."), ziel = process.argv[2];
if (!ziel) { console.log("Aufruf: node werkzeug/plattform-paket.js <zielordner>"); process.exit(1); }
fs.rmSync(ziel, { recursive: true, force: true });
fs.mkdirSync(ziel, { recursive: true });
fs.copyFileSync(path.join(ROOT, "manifest.webmanifest"), path.join(ziel, "manifest.webmanifest"));
// Das Paket läuft nur auf der Plattform: Plattform-Modus fest einschalten, egal unter welcher Adresse (auch Vorschau).
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8"), alt = /const PLATTFORM = [^;]+;/;
if (!alt.test(html)) throw new Error("PLATTFORM-Schalter in index.html nicht gefunden");
fs.writeFileSync(path.join(ziel, "index.html"), html.replace(alt, "const PLATTFORM = !NATIVE;   // fest: WELLapps-Paket"));
for (const d of ["grafik", "icons"]) fs.cpSync(path.join(ROOT, d), path.join(ziel, d), { recursive: true, filter: s => fs.statSync(s).isDirectory() || /\.(png|jpe?g|webp)$/i.test(s) });
let n = 0, b = 0;
(function lauf(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const v = path.join(d, e.name); if (e.isDirectory()) lauf(v); else { n++; b += fs.statSync(v).size; } } })(ziel);
console.log(`Paket in ${ziel}: ${n} Dateien, ${(b / 1048576).toFixed(1)} MB`);
