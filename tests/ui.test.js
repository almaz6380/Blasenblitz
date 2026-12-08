// Spielt Blasenblitz im simulierten iPhone: Menü, Tagesbonus, Level 1 mit echten Klicks, Shop, Tages-Rätsel,
// Endlos, gespeicherte Münzen nach Neuladen. Macht Screenshots in tests/screenshots/.
// Aufruf: node tests/ui.test.js   (App muss laufen: python3 -m http.server 8766)
"use strict";
const path = require("path"), fs = require("fs");
const { chromium, devices } = require("playwright");
const BASE = process.env.BL_URL || "http://localhost:8766/?probewerbung";   // Probe-Werbung: Video-Abläufe ohne echte Werbung
const shots = path.join(__dirname, "screenshots");
fs.mkdirSync(shots, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices["iPhone 13"] });
  const page = await ctx.newPage();
  // Rangliste nie echt ansprechen: Anfragen abfangen und mitzählen
  const rang = [];
  await ctx.route("**/api/**", async r => {
    const u = new URL(r.request().url());
    if (u.pathname.endsWith("/score")) { rang.push(JSON.parse(r.request().postData())); return r.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: '{"ok":true}' }); }
    return r.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" },
      body: JSON.stringify({ ok: true, anzahl: 3, ich: { platz: 2, wert: 900 }, liste: [{ name: "Mia", wert: 1500, ich: false }, { name: "Tester", wert: 900, ich: true }, { name: "Tom", wert: 400, ich: false }] }) });
  });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => m.type() === "error" && !/sw\.js|favicon/.test(m.text()) && errors.push(m.text()));
  let failed = 0;
  const check = (ok, msg) => { console.log(`${ok ? "OK  " : "FAIL"} ${msg}`); if (!ok) failed++; };
  const shot = n => page.screenshot({ path: path.join(shots, n + ".png") });
  const coins = () => page.evaluate(() => BL.Wallet.coins());

  await page.goto(BASE);
  await page.waitForTimeout(1200);
  check(await page.isVisible("#menuPanel"), "Menü sichtbar");
  check(await coins() === 100, "Neue Geldbörse startet mit 100 Münzen");
  const bilder = await page.evaluate(() => Promise.all(BL.GRAFIK.map(n => new Promise(ok => {
    const im = new Image(); im.onload = () => ok(im.naturalWidth > 0 ? null : n); im.onerror = () => ok(n); im.src = BL.grafikDatei(n);
  }))));
  const fehlt = bilder.filter(Boolean);
  check(fehlt.length === 0, `Alle ${bilder.length} Grafiken laden${fehlt.length ? " – fehlt: " + fehlt.join(", ") : ""}`);
  check(await page.locator("#menuPanel img.ico").count() >= 6, "Menü-Knöpfe zeigen Bild-Symbole");
  check(await page.evaluate(() => document.documentElement.classList.contains("gfx")), "Knöpfe und Fenster mit Bild-Optik");
  await shot("1-menu");

  // Tagesbonus abholen
  await page.click("#tasksBtn");
  await shot("2-aufgaben");
  const before = await coins();
  await page.locator("#taskList .item").first().locator("button").click();
  check(await coins() === before + 20, `Tagesbonus +20 (${before} → ${await coins()})`);
  const tasks = await page.evaluate(() => BL.Wallet.tasks().map(t => t.text));
  check(tasks.length === 3, `Drei Tagesaufgaben: ${tasks.join(" | ")}`);
  await page.locator("#tasksPanel [data-back]").click();

  // Level 1 mit echten Klicks spielen; der Computer-Spieler sagt, wohin
  await page.click("#advBtn");
  await page.click(".lv.cur");
  await page.click("#preStart");
  await page.waitForTimeout(300);
  check(await page.evaluate(() => BL.app.tut && BL.app.tut.step === 0), "Anleitung zeigt beim ersten Level das Zielen");
  await shot("3a-anleitung");
  const box = await page.locator("#cv").boundingBox();
  const toPage = (x, y) => [box.x + x * box.width / 720, box.y + y * box.height / 1280];
  let n = 0;
  for (; n < 80; n++) {
    await page.waitForFunction(() => !BL.app.g.shot || BL.app.g.over, null, { timeout: 5000 });
    const st = await page.evaluate(() => {
      const g = BL.app.g; if (g.over) return { over: true };
      const m = new BL.Bot(g.shots + 1, 1).think(g); return { a: m.a, swap: m.swap };
    });
    if (st.over) break;
    if (st.swap) { const [sx, sy] = toPage(8 + 352, 150 + 1000); await page.mouse.click(sx, sy); }
    const [x, y] = toPage(8 + 352 + Math.sin(st.a) * 320, 150 + 1000 - Math.cos(st.a) * 320);
    await page.mouse.click(x, y);
    if (n === 2) { await page.waitForTimeout(150); await shot("3-level-flug"); }
  }
  await page.waitForSelector("#endPanel:not(.hidden)", { timeout: 5000 });
  const res = await page.evaluate(() => ({ won: BL.app.g.won, score: BL.app.g.score, level: BL.state.level, stars: BL.state.stars[1] }));
  check(res.won && res.level === 2 && res.stars >= 1, `Level 1 mit ${n} Schüssen geschafft, ${res.score} Punkte, ${res.stars} Sterne, Level 2 frei`);
  const afterLevel = await coins();
  check(afterLevel > before + 20, `Münzen für das Level gutgeschrieben (jetzt ${afterLevel})`);
  await shot("4-level-geschafft");

  // Shop: Booster kaufen, Design mit genug Münzen kaufen und wählen
  await page.click("#endMenu");
  await page.click("#shopBtn");
  const aim0 = await page.evaluate(() => BL.state.boost.aim);
  await page.locator("#shopList .item", { hasText: "Lange Zielhilfe" }).locator("button").click();
  const aim1 = await page.evaluate(() => BL.state.boost.aim);
  check(aim1 === aim0 + 1 && await coins() === afterLevel - 30, `Zielhilfe gekauft (${aim0} → ${aim1}), 30 Münzen abgezogen`);
  await page.evaluate(() => BL.Wallet.add(500, "Test"));
  await page.locator("#shopList .item", { hasText: "Gesichter" }).locator("button").click();
  check(await page.evaluate(() => BL.state.skins.ball) === "gesicht", "Design „Gesichter“ gekauft und aktiv");
  await shot("5-shop");
  await page.locator("#shopPanel [data-back]").click();

  // Endlos mit Booster
  await page.click("#endlessBtn");
  await page.locator("#preBoosts .item", { hasText: "Start-Bombe" }).locator("button").click();
  await page.locator("#preBoosts .item", { hasText: "Lange Zielhilfe" }).locator("button").click();
  await page.click("#preStart");
  const eg = await page.evaluate(() => ({ mode: BL.app.mode, cur: BL.app.g.cur.s, aim: BL.state.boostActive.aim, bomb: BL.state.boost.bomb }));
  check(eg.mode === "endless" && eg.cur === "bomb" && eg.aim && eg.bomb === 0, "Endlos startet mit Bombe und langer Zielhilfe, Booster verbraucht");
  const [ax, ay] = toPage(8 + 352 - 120, 600);
  await page.mouse.move(ax, ay); await page.mouse.down(); await page.mouse.move(ax - 10, ay, { steps: 2 });
  await shot("6-endlos-zielhilfe");
  await page.mouse.up();
  await page.waitForTimeout(900);
  check(await page.evaluate(() => BL.app.g.specialsUsed === 1), "Bombe gezündet");
  await shot("7-endlos-bombe");
  await page.click("#quitBtn");

  // Tages-Rätsel: ein Versuch pro Tag
  await page.click("#dailyBtn");
  check(await page.evaluate(() => BL.app.mode === "daily" && BL.app.g.shotsLeft === 40), "Tages-Rätsel startet mit 40 Schüssen");
  const seed1 = await page.evaluate(() => BL.app.g.seed);
  await shot("8-taeglich");
  await page.click("#quitBtn");
  await page.click("#dailyBtn");
  check(await page.isVisible("#endPanel") && (await page.textContent("#endMain")).includes("teilen"), "Zweiter Versuch am selben Tag zeigt nur das Ergebnis");
  await shot("9-taeglich-ergebnis");
  await page.click("#endMenu");

  // Neu laden: Münzen, Level und Design bleiben, Geldbörse liegt unter mz_wallet
  const c0 = await coins();
  await page.reload(); await page.waitForTimeout(600);
  const kept = await page.evaluate(() => ({ c: BL.Wallet.coins(), lv: BL.state.level, skin: BL.state.skins.ball, raw: !!localStorage.getItem("mz_wallet") }));
  check(kept.c === c0 && kept.lv === 2 && kept.skin === "gesicht" && kept.raw, `Nach Neuladen: ${kept.c} Münzen, Level ${kept.lv}, Design ${kept.skin}`);
  check(await page.evaluate(s => BL.app.g && true, seed1), "Vorführ-Spiel läuft im Menü");

  // Ton-Knopf: Ton + Musik → nur Ton → aus → wieder alles
  const tonZustand = () => page.evaluate(() => [BL.state.sound, BL.state.music].map(Number).join(""));
  const t0 = await tonZustand(); await page.click("#soundBtn"); const t1 = await tonZustand(); await page.click("#soundBtn"); const t2 = await tonZustand(); await page.click("#soundBtn"); const t3 = await tonZustand();
  check([t0, t1, t2, t3].join(" ") === "11 10 00 11", `Ton-Knopf schaltet reihum (${[t0, t1, t2, t3].join(" → ")})`);

  // Belohnungen: Glücksrad einmal am Tag gratis, Sterne-Truhe, Abzeichen; Einstellungen
  await page.click("#rewardBtn");
  const vorRad = await page.evaluate(() => BL.Wallet.coins() + Object.values(BL.state.boost).reduce((a, b) => a + b, 0));
  await page.click("#radBtn"); await page.waitForTimeout(3900);
  const nachRad = await page.evaluate(() => BL.Wallet.coins() + Object.values(BL.state.boost).reduce((a, b) => a + b, 0));
  check(nachRad > vorRad && (await page.textContent("#radBtn")).includes("Video"), `Glücksrad gibt etwas, danach nur noch per Video (${await page.textContent("#radBtn")})`);
  await page.click("#radBtn"); await page.waitForTimeout(5600);
  check(await page.isVisible("#werbeProbe") === false && await page.evaluate(() => BL.state.werbung.rad === 1 && BL.state.werbung.n === 1), "Video (Probe) angesehen, Rad dreht nochmal");
  await page.waitForTimeout(3800);
  await shot("13-belohnungen");
  check(await page.locator("#abzList .item").count() === 9, "Neun Abzeichen mit Fortschritt");
  await page.locator("#rewardPanel [data-back]").click();
  await page.click("#setBtn"); await page.fill("#nameInput", "Tester<>!"); await page.press("#nameInput", "Tab"); await page.check("#cbToggle");
  check(await page.evaluate(() => BL.state.name === "Tester" && BL.state.cb), "Name wird gesäubert gespeichert, Farbenblind-Modus an");
  await page.uncheck("#cbToggle");
  await page.locator("#setPanel [data-back]").click();
  await page.waitForTimeout(600);
  check(rang.some(e => e.modus === "sterne" && e.name === "Tester" && e.wert >= 1) && rang.every(e => e.id === rang[0].id && /^[a-z0-9]{24}$/.test(e.id)), `Mit Namen gehen die Sterne an die Rangliste (${rang.map(e => e.modus + " " + e.wert).join(", ")})`);
  await page.click("#rankBtn"); await page.waitForTimeout(400);
  check(await page.locator("#rankList .platz").count() === 3 && (await page.textContent("#rankNote")).includes("Platz 2"), "Rangliste zeigt Plätze und den eigenen Platz");
  await shot("14-rangliste");
  await page.locator("#rankPanel [data-back]").click();

  // Verloren im Abenteuer: Video ansehen und weiterspielen
  await page.evaluate(() => { BL.startGame("adv", 5); });
  await page.waitForTimeout(300);
  await page.evaluate(() => { const g = BL.app.g; g.over = true; g.won = false; });
  await page.waitForSelector("#endPanel:not(.hidden)", { timeout: 5000 });
  check(await page.isVisible("#endAd") && (await page.textContent("#endAd")).includes("weiterspielen"), "Nach dem Verlieren: Angebot „Video: weiterspielen“");
  await shot("15-weiterspielen");
  await page.click("#endAd"); await page.waitForTimeout(5600);
  check(await page.evaluate(() => BL.app.mode === "adv" && !BL.app.g.over && BL.app.g.rescued === 1) && !(await page.isVisible("#endPanel")), "Nach dem Video geht dieselbe Runde weiter");
  await page.click("#quitBtn");

  // Level-Karte: geschwungener Weg, aktuelles Level hervorgehoben, gesperrte mit Schloss
  await page.click("#advBtn"); await page.waitForTimeout(300);
  const karte = await page.evaluate(() => ({ n: document.querySelectorAll(".lv").length, cur: document.querySelector(".lv.cur").textContent.trim(), zu: document.querySelectorAll(".lv:disabled .zu").length, svg: !!document.querySelector("#levelGrid svg path") }));
  check(karte.n >= 30 && karte.cur.startsWith("2") && karte.zu === karte.n - 2 && karte.svg, `Level-Karte: ${karte.n} Level, aktuell ${karte.cur}, ${karte.zu} gesperrt`);
  await shot("12-karte");
  await page.locator("#levelPanel [data-back]").click();

  // Eigener Hintergrund für Welt 2, erst bei Bedarf geladen
  check(await page.evaluate(() => !BL.IMG["welt-3"]), "Weltbilder werden nicht beim Start geladen");
  await page.evaluate(() => BL.startGame("adv", 105));
  await page.waitForFunction(() => !!BL.IMG["welt-2"], null, { timeout: 5000 }).catch(() => {});
  check(await page.evaluate(() => BL.weltBild(2) === BL.IMG["welt-2"] && BL.IMG["welt-2"].naturalWidth === 720), "Welt 2 hat ihr eigenes Bild welt-2.jpg");
  await shot("16-welt2");
  await page.click("#quitBtn");

  // Boss-Level: drei Kronen, Anzeige oben
  await page.evaluate(() => BL.startGame("adv", 10));
  await page.waitForTimeout(500);
  check(await page.evaluate(() => BL.app.g.b.bosses()) === 3, "Boss-Level 10 hat drei Kronen");
  await shot("10-boss");
  await page.click("#quitBtn");

  // Duell gegen den Computer
  await page.click("#duelBtn");
  await page.click('[data-bot="schwer"]');
  await page.waitForTimeout(9000);
  const duel = await page.evaluate(() => ({ bot: BL.app.net && BL.app.net.bot, shots: BL.app.net && BL.app.net.g ? BL.app.net.g.shots : 0, opp: !!(BL.app.duel && BL.app.duel.opp), mode: BL.app.mode }));
  check(duel.bot && duel.mode === "duel" && duel.shots >= 3 && duel.opp, `Duell gegen den Computer läuft (Computer: ${duel.shots} Schüsse, Feld sichtbar: ${duel.opp})`);
  await shot("11-duell-computer");
  await page.evaluate(() => { BL.app.g.over = true; });   // eigene Runde verlieren
  await page.waitForTimeout(800);
  check(await page.evaluate(() => BL.app.duel.score[1]) === 1, "Computer gewinnt die Runde, wenn du unten ankommst");
  await page.click("#quitBtn");

  check(errors.length === 0, `Keine Konsolenfehler${errors.length ? ": " + errors.join("; ") : ""}`);
  console.log(`Screenshots: ${shots}`);
  await browser.close();
  process.exit(failed ? 1 : 0);
})();
