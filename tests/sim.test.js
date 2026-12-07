// Prüft den Spielkern ohne Browser: Raster, Andocken, Treffer, Spezialkugeln, Determinismus, Lösbarkeit.
// Aufruf: node tests/sim.test.js   (Node 18+, keine Abhängigkeiten)
"use strict";
const fs = require("fs");
const path = require("path");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const a = html.indexOf("/* SIM-START"), b = html.indexOf("/* SIM-END */");
if (a < 0 || b < 0) throw new Error("SIM-Marker in index.html nicht gefunden");
const code = html.slice(a, b);
const bare = code.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
if (/Math\.random|Date\b|document\.|window\./.test(bare)) throw new Error("SIM-Block darf kein Math.random, Date oder DOM nutzen");
const S = new Function(code + ";return { Board, Game, Bot, trace, snapCell, levelParams, WELTEN, weltVon, MAX_LEVEL, R, ROWH, W, COLS, LOSE_Y, DT, CHARGE_MAX, GARB, STAR2, STAR3 };")();
const { Board, Game, Bot, trace, R, W, COLS, GARB } = S;

let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? "OK  " : "FAIL"} ${msg}`); if (!ok) failed++; };

// 1) Raster: Nachbarn in versetzten Reihen
{
  const bd = new Board();
  check(bd.ncols(0) === COLS && bd.ncols(1) === COLS - 1, "Gerade Reihe 11, versetzte Reihe 10 Kugeln");
  const n = bd.neighbors(1, 3).map(p => p.join(",")).sort().join(" ");
  check(n === "0,3 0,4 1,2 1,4 2,3 2,4", `Nachbarn in versetzter Reihe (${n})`);
  for (let c = 0; c < 11; c++) bd.set(0, c, { k: 0 });
  bd.pushRow(() => ({ k: 1 }));
  check(bd.shifted(1) === false && bd.shifted(0) === true && bd.get(1, 10).k === 0, "Neue Reihe oben: alte Reihen behalten ihre Lage");
}

// 2) Schuss gerade nach oben dockt an der Decke an, Winkel prallt an der Wand ab
{
  const bd = new Board();
  const t = trace(bd, 0);
  check(t.r === 0 && t.c === 5 && t.bounces === 0, `Gerader Schuss landet oben in der Mitte (${t.r},${t.c})`);
  const t2 = trace(bd, 1.2);
  check(t2.bounces >= 1 && t2.r === 0, `Schräger Schuss prallt ab (${t2.bounces}×) und landet oben`);
  bd.set(0, 5, { k: 2 });
  const t3 = trace(bd, 0);
  check(t3.r === 1 && (t3.c === 4 || t3.c === 5), `Schuss dockt unter einer Kugel an (${t3.r},${t3.c})`);
}

// 3) Drei gleiche platzen, schwebende fallen
{
  const g = new Game({ mode: "adv", seed: 1, level: 1 });
  g.b = new Board();
  g.b.set(0, 3, { k: 0 }); g.b.set(0, 4, { k: 0 }); g.b.set(0, 6, { k: 1 });
  g.b.set(1, 3, { k: 2 }); g.b.set(2, 3, { k: 2 });
  // (0,5) ist leer, Schuss gerade nach oben ⇒ (0,5) mit Farbe 0 ⇒ Gruppe (0,3),(0,4),(0,5); (1,3) und (2,3) hängen dann frei
  g.cur = { k: 0 };
  g.fire(0); while (g.shot) g.step();
  const ev = g.events.find(e => e.e === "pop");
  check(ev && ev.removed.length === 3, `Drei gleiche platzen (${ev && ev.removed.length})`);
  check(ev && ev.fallen.length === 2, `Zwei hängende Kugeln fallen herunter (${ev && ev.fallen.length})`);
  check(g.b.count() === 1 && g.score > 0, `Rest: ${g.b.count()} Kugel, Punkte ${g.score}`);
}

// 4) Eiskugel braucht zwei Treffer
{
  const g = new Game({ mode: "adv", seed: 2, level: 1 });
  g.b = new Board();
  g.b.set(0, 0, { k: 3 }); g.b.set(0, 4, { k: 1, ice: 1 }); g.b.set(0, 6, { k: 1 });
  g.cur = { k: 1 }; g.fire(0); while (g.shot) g.step();
  check(g.b.get(0, 4) && g.b.get(0, 4).ice === 0, "Eis bricht beim ersten Treffer, Kugel bleibt");
}

// 5) Spezialkugeln
{
  const g = new Game({ mode: "adv", seed: 3, level: 1 });
  g.b = new Board(); for (let r = 0; r < 5; r++) for (let c = 0; c < 10; c++) g.b.set(r, c, { k: (r + c) % 4 });
  const before = g.b.count();
  g.cur = { s: "bomb" }; g.fire(0); while (g.shot) g.step();
  check(before - g.b.count() >= 10, `Bombe sprengt viele Kugeln (${before - g.b.count()})`);

  const h = new Game({ mode: "adv", seed: 4, level: 1 });
  h.b = new Board(); for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) h.b.set(r, c, { k: (r * 3 + c) % 4 });
  h.cur = { s: "bolt" }; h.fire(0); while (h.shot) h.step();
  const ev = h.events.find(e => e.e === "bolt");
  check(ev && (h.b.rows[2] || []).every(v => !v), "Blitz räumt die getroffene Reihe ab");

  const q = new Game({ mode: "adv", seed: 5, level: 1 });
  q.b = new Board(); q.b.set(0, 4, { k: 2 }); q.b.set(0, 6, { k: 2 }); q.b.set(0, 0, { k: 1 });
  q.cur = { s: "rainbow" }; q.fire(0); while (q.shot) q.step();
  check(!q.b.get(0, 4) && !q.b.get(0, 6), "Regenbogen nimmt die passende Farbe an und lässt sie platzen");
}

// 5b) Neue Kugeln: Farbbombe, Stein, Kette, Krone
{
  const g = new Game({ mode: "adv", seed: 6, level: 1 });
  g.b = new Board();
  for (let c = 0; c < 11; c++) g.b.set(0, c, { k: c === 5 ? 9 : c % 2 ? 1 : 2 });  // Reihe 0: abwechselnd 1 und 2
  g.b.set(0, 5, null); g.b.set(1, 3, { k: 1 }); g.b.set(2, 3, { k: 1 });
  const count = k => { let n = 0; g.b.each(v => { if (v.k === k) n++; }); return n; };
  const before2 = count(2);
  g.cur = { s: "farbbombe" }; g.fire(0); while (g.shot) g.step();
  const ev = g.events.find(e => e.e === "farbbombe");
  check(ev && ev.k === 2 && before2 === 6 && count(2) === 0, `Farbbombe entfernt eine ganze Farbe (Farbe ${ev && ev.k}: ${before2} → ${count(2)})`);

  const st = new Game({ mode: "adv", seed: 7, level: 1 });
  st.b = new Board(); st.b.set(0, 4, { k: 0 }); st.b.set(0, 6, { k: 0 }); st.b.set(1, 6, { k: GARB });
  st.cur = { k: 0 }; st.fire(0); while (st.shot) st.step();
  check(!st.b.get(1, 6) && st.events.some(e => e.e === "pop" && e.fallen.some(o => o.v.k === GARB)), "Stein platzt nicht, fällt aber, wenn nichts ihn hält");

  const ch = new Game({ mode: "adv", seed: 8, level: 1 });
  ch.b = new Board();
  ch.b.set(0, 4, { k: 3 }); ch.b.set(1, 4, { k: 0, chain: 1 }); ch.b.set(2, 4, { k: 2 });
  ch.b.set(1, 3, { k: 0 });
  ch.b.rows[0][4] = null;   // Kette hängt nicht mehr an der Decke
  ch.b.dropFloating();
  check(ch.b.get(1, 4) && ch.b.get(2, 4) && ch.b.get(1, 3), "Kette hält Kugeln fest wie die Decke");
  // Treffer auf die Gruppe: erst bricht die Kette, beim zweiten Mal platzt die Kugel
  const h = new Game({ mode: "adv", seed: 9, level: 1 });
  h.b = new Board(); h.b.set(0, 4, { k: 0, chain: 1 }); h.b.set(0, 3, { k: 0 }); h.b.set(0, 0, { k: 5 });
  h.cur = { k: 0 }; h.fire(0); while (h.shot) h.step();
  const v = h.b.get(0, 4);
  check(v && !v.chain && h.events.some(e => e.e === "unchain"), "Erster Treffer sprengt nur die Kette");
}
{
  // Krone: drei Treffer, dann gewonnen
  const g = new Game({ mode: "adv", seed: 10, level: 10 });
  check(g.p.boss === 3 && g.b.bosses() === 3 && g.pushEvery === 20, `Boss-Level 10: ${g.b.bosses()} Kronen, neue Reihe alle ${g.pushEvery} s`);
  g.b = new Board(); g.b.set(0, 4, { k: 1, boss: 2 }); g.b.set(0, 3, { k: 1 }); g.b.set(0, 0, { k: 4 });
  g.cur = { k: 1 }; g.fire(-0.02); while (g.shot) g.step();
  const k = g.b.get(0, 4);
  check(k && k.boss === 1 && !g.over, `Treffer nimmt der Krone ein Leben (${k && k.boss} übrig)`);
  g.b.set(0, 3, { k: 1 }); g.b.set(0, 5, null);
  g.cur = { s: "bomb" }; g.fire(0); while (g.shot) g.step();
  check(g.over && g.won && g.b.bosses() === 0, "Letzte Krone weg ⇒ Boss-Level gewonnen");
}

// 6) Determinismus und Lösbarkeit: der Computer spielt Level 1–30
function play(mode, opts, maxShots = 400) {
  const g = new Game({ mode, ...opts }), bot = new Bot(opts.seed + 99, opts.skill || 1, opts.aimErr || 0);
  let guard = 0;
  while (!g.over && g.shots < maxShots && guard++ < 400000) {
    if (!g.shot) { const m = bot.think(g); if (m.swap) g.swap(); g.fire(m.a); }
    g.step();
  }
  return g;
}
{
  const x = play("adv", { seed: 1005, level: 5 }), y = play("adv", { seed: 1005, level: 5 });
  check(x.score === y.score && x.shots === y.shots && x.won === y.won, `Gleicher Seed ⇒ gleicher Ablauf (Punkte ${x.score}, Schüsse ${x.shots})`);
}
{
  let won = 0; const stars = [0, 0, 0, 0]; const rows = [];
  for (let L = 1; L <= 30; L++) {
    const g = play("adv", { seed: 1000 + L, level: L });
    if (g.won) won++; stars[g.stars()]++;
    rows.push(`L${L}:${g.won ? "✓" : "✗"}${g.stars()}★ ${g.shots}S ${(g.score / g.n0).toFixed(0)}P/K`);
  }
  console.log("     " + rows.join("  "));
  check(won >= 26, `Computer schafft ${won} von 30 Leveln (Ziel ≥ 26)`);
  check(stars[3] >= 3 && stars[3] <= 24, `Sterne verteilt: 0★ ${stars[0]}, 1★ ${stars[1]}, 2★ ${stars[2]}, 3★ ${stars[3]}`);
}
{
  const g = play("endless", { seed: 77 }, 300);
  check(g.shots >= 60, `Endlos: Computer hält ${g.shots} Schüsse durch, ${g.score} Punkte, ${g.t.toFixed(0)} s`);
  const d = play("daily", { seed: 20261207 });
  check(d.over && d.shots <= 40, `Tages-Rätsel endet nach höchstens 40 Schüssen (${d.shots}, ${d.won ? "geschafft" : "nicht geschafft"}, ${d.score} Punkte)`);
}

// 6b) Schwierigkeit: Mensch-Ersatz (wählt ungenau, zielt ±0,08 rad daneben) spielt Level 1–40 mit 6 Versuchen
{
  const SEEDS = 6, quote = {}, pk = [];
  for (let L = 1; L <= 40; L++) {
    for (let s = 0; s < SEEDS; s++) {
      const g = new Game({ mode: "adv", seed: 1000 + L, level: L }), bot = new Bot(s * 7919 + L, 0.2, 0.08);
      let guard = 0;
      while (!g.over && g.shots < 200 && guard++ < 300000) { if (!g.shot) { const m = bot.think(g); if (m.swap) g.swap(); g.fire(m.a); } g.step(); }
      const k = Math.ceil(L / 10); quote[k] = (quote[k] || 0) + (g.won ? 1 : 0);
      if (g.won && L <= 30) pk.push(g.score / g.n0);
    }
  }
  const pc = k => Math.round(100 * quote[k] / (10 * SEEDS));
  pk.sort((x, y) => x - y);
  console.log(`     Mensch-Ersatz gewinnt: L1–10 ${pc(1)} %, L11–20 ${pc(2)} %, L21–30 ${pc(3)} %, L31–40 ${pc(4)} %; Punkte/Kugel Mitte ${pk[pk.length >> 1].toFixed(0)}, bestes Viertel ab ${pk[(pk.length * 3) >> 2].toFixed(0)}`);
  check(pc(1) >= 90 && pc(2) >= 70 && pc(3) >= 55, "Schwierigkeit steigt sanft (Ziele: ≥ 90 %, ≥ 70 %, ≥ 55 %)");
  check(pc(4) < pc(1), "Späte Level sind schwerer als frühe");
}

// 6c) 1000 Level in 10 Welten: alle bauen sich, Stichproben pro Welt sind lösbar, später wird es schwerer
{
  let minN = 1e9; for (let L = 1; L <= S.MAX_LEVEL; L++) minN = Math.min(minN, new Game({ mode: "adv", seed: 1000 + L, level: L }).n0);
  check(minN >= 30 && S.WELTEN.length === 10 && S.weltVon(100) === 1 && S.weltVon(101) === 2 && S.weltVon(1000) === 10, `Alle ${S.MAX_LEVEL} Level haben genug Kugeln (mindestens ${minN}), 10 Welten zu je 100`);
  const run = (L, skill, err, seed) => { const g = new Game({ mode: "adv", seed: 1000 + L, level: L }), bot = new Bot(seed, skill, err); let guard = 0;
    while (!g.over && g.shots < 250 && guard++ < 400000) { if (!g.shot) { const m = bot.think(g); if (m.swap) g.swap(); g.fire(m.a); } g.step(); } return g.won ? 1 : 0; };
  const mensch = [], perfekt = [];
  for (let w = 1; w <= 10; w++) {
    let h = 0, hn = 0;
    for (const off of [3, 29, 58, 86, 100]) { const L = (w - 1) * 100 + off; perfekt.push(run(L, 1, 0, L)); for (let s = 0; s < 3; s++) { h += run(L, 0.2, 0.08, s * 7919 + L); hn++; } }
    mensch.push(Math.round(100 * h / hn));
  }
  const pOk = perfekt.reduce((a, b) => a + b, 0);
  console.log(`     Mensch-Ersatz je Welt: ${mensch.map((q, i) => `W${i + 1} ${q} %`).join(", ")}`);
  check(pOk >= perfekt.length - 2, `Perfekter Computer schafft ${pOk} von ${perfekt.length} Stichproben aus allen Welten`);
  check(mensch[0] >= 80 && mensch[9] < mensch[0] && Math.min(...mensch) >= 25, "Welten werden schwerer, bleiben aber machbar (W1 ≥ 80 %, keine unter 25 %)");
}

// 6d) Zweite Chance nach dem Video: unterste Reihen weg, Runde läuft weiter
{
  const g = new Game({ mode: "adv", seed: 1037, level: 37 }), bot = new Bot(5, 0.1, 0.2);
  let guard = 0; while (!g.over && guard++ < 400000) { if (!g.shot) { const m = bot.think(g); g.fire(m.a); } g.step(); }
  const vorher = g.b.count(), bosse = g.b.bosses();
  if (!g.won) {
    g.rescue();
    check(!g.over && g.b.bottom() <= S.LOSE_Y - 2 * S.ROWH + 1 && g.b.count() < vorher && g.b.bosses() === bosse && g.rescued === 1, `Zweite Chance: ${vorher} → ${g.b.count()} Kugeln, Abstand zur Linie wieder da`);
    g.fire(0); let n = 0; while (g.shot && n++ < 2000) g.step();
    check(g.shots > 0, "Nach der zweiten Chance geht das Spiel normal weiter");
  } else check(false, "Testpartie sollte verloren gehen");
}

// 7) Duell: Angriff erzeugt Müll beim Gegner
{
  const g = new Game({ mode: "duel", seed: 9 });
  const before = g.b.rows.length;
  g.addGarbage(4); g.cur = { k: g.b.colorsLeft()[0] }; g.fire(0); while (g.shot) g.step();
  let grey = 0; g.b.each(v => { if (v.k === GARB) grey++; });
  check(grey >= 1 && g.events.some(e => e.e === "garbage"), `Müllreihe kommt an (${grey} graue Kugeln)`);
  const m = g.mini();
  check(Array.isArray(m.rows) && m.rows.every(s => typeof s === "string"), "Momentaufnahme für den Gegner ist klein und lesbar");
  let atk = 0;
  for (let s = 0; s < 5; s++) { const d = play("duel", { seed: 300 + s }, 60); atk += d.events.filter(e => e.e === "atk").length; }
  check(atk >= 5, `Computer löst im Duell Angriffe aus (${atk} in 5 Partien)`);
}

console.log(failed ? `\n${failed} Prüfung(en) fehlgeschlagen` : "\nAlle Prüfungen bestanden");
process.exit(failed ? 1 : 0);
