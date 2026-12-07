// Online-Duell mit zwei Browser-Fenstern: einladen, per Link beitreten, Angriff, Runden, Sieg, Revanche, Verlassen.
// Aufruf: node tests/online.test.js [local|peer]
//   local = Test-Verbindung zwischen zwei Tabs (ohne Internet)
//   peer  = echte Verbindung über den öffentlichen PeerJS-Dienst (braucht Internet und WebRTC)
// App muss laufen: python3 -m http.server 8766
"use strict";
const path = require("path"), fs = require("fs");
const { chromium, devices } = require("playwright");
const MODE = process.argv[2] || "local";
const BASE = (process.env.BL_URL || "http://localhost:8766/") + (MODE === "local" ? "?net=local" : "");
const shots = path.join(__dirname, "screenshots");
fs.mkdirSync(shots, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices["iPhone 13"] });
  await ctx.route("**/api/**", r => r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true,"liste":[]}' }));   // Rangliste nicht echt ansprechen
  const host = await ctx.newPage(), guest = await ctx.newPage();
  const errors = [];
  for (const [n, p] of [["Gastgeber", host], ["Gast", guest]]) {
    p.on("pageerror", e => errors.push(`${n}: ${e.message}`));
    p.on("console", m => m.type() === "error" && !/sw\.js|favicon/.test(m.text()) && errors.push(`${n}: ${m.text()}`));
  }
  let failed = 0;
  const check = (ok, msg) => { console.log(`${ok ? "OK  " : "FAIL"} ${msg}`); if (!ok) failed++; };
  const wait = MODE === "peer" ? 30000 : 10000;
  // Beide Fenster müssen „laufen“: im Test abwechselnd nach vorne holen
  const pump = async ms => { const end = Date.now() + ms; while (Date.now() < end) { await host.bringToFront(); await host.waitForTimeout(100); await guest.bringToFront(); await guest.waitForTimeout(100); } };
  const until = async (fn, ms = wait) => { const end = Date.now() + ms; while (Date.now() < end) { if (await fn()) return true; await pump(250); } return false; };

  // Gastgeber lädt ein
  await host.goto(BASE);
  await host.evaluate(() => { BL.state.name = "Anna"; });          // nur im Speicher: beide Fenster teilen localStorage
  await guest.addInitScript(() => localStorage.setItem("bl_name", JSON.stringify("Ben")));
  await host.click("#duelBtn");
  await host.click("#hostBtn");
  await host.waitForFunction(() => document.getElementById("lobbyStatus").textContent.includes("Warte") || document.getElementById("lobbyStatus").classList.contains("err"), null, { timeout: wait });
  const code = await host.evaluate(() => BL.app.code);
  check(/^\d{4}$/.test(code), `Einladung erstellt, Code ${code}`);
  await host.screenshot({ path: path.join(shots, `online-${MODE}-1-einladung.png`) });

  // Gast tritt über den Link bei
  await guest.goto(BASE + (BASE.includes("?") ? "&" : "?") + "join=" + code);
  const both = await until(async () => (await host.evaluate(() => BL.app.mode)) === "duel" && (await guest.evaluate(() => BL.app.mode)) === "duel");
  check(both, "Beide sind im Duell, Runde 1");
  if (!both) { console.log(errors); await browser.close(); process.exit(1); }
  const seeds = [await host.evaluate(() => BL.app.g.seed), await guest.evaluate(() => BL.app.g.seed)];
  check(seeds[0] === seeds[1], "Beide spielen dasselbe Feld (gleicher Seed)");
  await until(async () => (await host.evaluate(() => BL.app.duel.count <= 0)) && (await guest.evaluate(() => BL.app.duel.count <= 0)), 8000);

  // Namen und Emojis
  check(await until(async () => (await host.evaluate(() => BL.app.oppName)) === "Ben" && (await guest.evaluate(() => BL.app.oppName)) === "Anna"), "Beide sehen den Namen des anderen (Anna gegen Ben)");
  await guest.bringToFront(); await guest.click("#emoBtn"); await guest.click('[data-emo="4"]');
  check(await until(async () => await host.evaluate(() => (BL.app.emos || []).some(x => x.e === "🔥" && x.wer === "du"))), "Emoji vom Gast kommt beim Gastgeber an");

  // Gast schießt mit echtem Klick
  await guest.bringToFront();
  const box = await guest.locator("#cv").boundingBox();
  await guest.mouse.click(box.x + box.width * 0.4, box.y + box.height * 0.45);
  await pump(800);
  check(await guest.evaluate(() => BL.app.g.shots === 1), "Schuss des Gastes");
  check(await until(async () => await host.evaluate(() => !!BL.app.duel.opp)), "Gastgeber sieht das Feld des Gastes (Momentaufnahme)");
  await host.bringToFront();
  await host.screenshot({ path: path.join(shots, `online-${MODE}-2-duell.png`) });

  // Angriff: Gast löst einen Angriff aus ⇒ beim Gastgeber kommen graue Kugeln an
  await guest.evaluate(() => BL.app.g.events.push({ e: "atk", n: 4 }));
  check(await until(async () => await host.evaluate(() => BL.app.g.incoming >= 4)), "Angriff kommt beim Gastgeber an (mindestens 4 graue Kugeln unterwegs)");
  await host.bringToFront();
  await host.mouse.click(box.x + box.width * 0.6, box.y + box.height * 0.45);
  const grey = await until(async () => await host.evaluate(() => { let n = 0; BL.app.g.b.each(v => { if (v.k === -1) n++; }); return n > 0; }));
  check(grey, "Nach dem nächsten Schuss steht eine graue Reihe im Feld des Gastgebers");
  await host.screenshot({ path: path.join(shots, `online-${MODE}-3-muell.png`) });

  // Runde 1: Gast verliert ⇒ 1:0 für den Gastgeber
  await guest.evaluate(() => { BL.app.g.over = true; });
  check(await until(async () => JSON.stringify(await host.evaluate(() => BL.app.duel.score)) === "[1,0]" && JSON.stringify(await guest.evaluate(() => BL.app.duel.score)) === "[1,0]"), "Runde 1 an den Gastgeber, beide sehen 1:0");
  check(await until(async () => (await host.evaluate(() => BL.app.duel.round)) === 2 && (await guest.evaluate(() => BL.app.duel.round)) === 2), "Runde 2 startet bei beiden");
  await until(async () => (await host.evaluate(() => BL.app.duel.count <= 0)), 8000);

  // Runde 2: Gastgeber verliert ⇒ 1:1, Runde 3: Gast verliert ⇒ Gastgeber gewinnt 2:1
  await host.evaluate(() => { BL.app.g.over = true; });
  check(await until(async () => JSON.stringify(await guest.evaluate(() => BL.app.duel.score)) === "[1,1]"), "Runde 2 an den Gast, 1:1");
  await until(async () => (await guest.evaluate(() => BL.app.duel.round)) === 3 && (await guest.evaluate(() => BL.app.duel.count <= 0)), 10000);
  await guest.evaluate(() => { BL.app.g.over = true; });
  const ended = await until(async () => (await host.isVisible("#endPanel")) && (await guest.isVisible("#endPanel")));
  check(ended, "Duell vorbei, beide sehen das Ergebnis");
  // Beide Test-Fenster teilen sich eine Geldbörse (gleiche Adresse). Gleichzeitiges Schreiben aus zwei Tabs ist nicht
  // atomar, darum hier die Gutschrift aus dem Ergebnis-Fenster prüfen. Echte Gegner sitzen an zwei Handys.
  const notes = [await host.textContent("#endNote"), await guest.textContent("#endNote")];
  check(notes[0].includes("+40") && notes[1].includes("+10"), `Münzen: Sieger +40, Verlierer +10 (${notes.map(n => n.split("·")[0].trim()).join(" / ")})`);
  check((await host.textContent("#endTitle")).includes("gewonnen") && !(await guest.textContent("#endTitle")).includes("gewonnen"), "Gastgeber hat gewonnen, Gast verloren");
  await guest.screenshot({ path: path.join(shots, `online-${MODE}-4-ende.png`) });
  check(notes[0].includes("Du gegen Ben: 1 : 0") && notes[1].includes("Du gegen Anna: 0 : 1"), `Bilanz gegen den Freund (${notes.map(n => n.split("·")[1].trim()).join(" / ")})`);

  // Revanche vom Gast
  await guest.bringToFront(); await guest.click("#endMain");
  check(await until(async () => (await host.evaluate(() => BL.app.duel.round === 1 && JSON.stringify(BL.app.duel.score) === "[0,0]")) && (await guest.evaluate(() => BL.app.mode === "duel" && BL.app.duel.round === 1))), "Revanche startet neues Duell bei 0:0");

  // Gast verlässt das Spiel
  await guest.bringToFront(); await guest.click("#quitBtn");
  check(await until(async () => await host.evaluate(() => BL.app.mode === "menu" && document.getElementById("menuStatus").textContent.includes("verlassen"))), "Gastgeber erfährt, dass der Freund gegangen ist");

  check(errors.length === 0, `Keine Konsolenfehler${errors.length ? ": " + errors.join("; ") : ""}`);
  await browser.close();
  process.exit(failed ? 1 : 0);
})();
