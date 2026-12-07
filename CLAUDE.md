# CLAUDE.md – Projekt „Blasenblitz“

Arbeitsanweisung für jede Claude-Code-Sitzung an diesem Spiel. Lies sie komplett, bevor du etwas änderst.

## Worum es geht
- **Spiel:** **Blasenblitz** ist ein eigener Bubble-Shooter fürs Handy, eine Web-App mit Installation (PWA).
- **Anlass:** Der User hat ein Video von einem Spieleportal mit einem Bubble-Shooter gezeigt und wollte so etwas
  „mit Besonderheiten“.
- **Besonderheiten:** Münzen mit Tagesbonus, Aufgaben und Shop, Online-Duell gegen Freunde, installierbar.
- **Herkunft:** Name, Regeln und Grafik sind eigene. Nichts aus bestehenden Spielen übernehmen.

**Repo:** `almaz6380/Blasenblitz`, öffentlich. Alles liegt auf `main`. GitHub Pages veröffentlicht `main` unter
`https://almaz6380.github.io/Blasenblitz/`.

**Stand:** Der Prototyp ist fertig und automatisch getestet. Er stammt aus dem Repo `almaz6380/brainstorm` (Ordner
`blasen-blitz/`). Hier geht es weiter, die Kopie in `brainstorm` wird nicht mehr gepflegt.

**Noch nie geprüft:**
- Spielgefühl auf echten Handys.
- Schwierigkeit für Menschen. Bisher lief nur der Computer-Spieler, und der zielt perfekt.
- Online zwischen zwei echten Handys in verschiedenen Netzen.

## Feste Regeln (nicht verhandelbar)
- **Eine Datei:** Das Spiel bleibt in `index.html`. Keine Build-Tools, keine Frameworks. Einzige fremde Bibliothek
  ist `peerjs@1.5.5`, fest gepinnt und nur für den Online-Modus nachgeladen.
- **Keine Kosten:** keine API-Keys, kein eigener Server. Es gibt nur Spielmünzen, nie echtes Geld. Keine Werbung
  ohne ausdrückliche Anweisung.
- **Deutsch:** alle Texte im Spiel, in Kommentaren und in Commit-Nachrichten.
- **Handy zuerst:**
  - Hochformat, Canvas 720 × 1280.
  - Bedienung mit dem Daumen.
  - Muss in iPhone-Safari und Android-Chrome laufen.
- **Deterministisch:** Zwischen `/* SIM-START` und `/* SIM-END */` stehen nur `mulberry32`, Rechnungen und Klassen.
  - Kein `Math.random`, kein `Date`, kein DOM. `tests/sim.test.js` prüft das.
  - Gleicher Seed muss den gleichen Ablauf ergeben. Das Duell braucht das, weil beide Handys dasselbe Feld aus dem
    Seed bauen.
- **Kompatibel bleiben:**
  - Speicher-Präfix `bl_` und Schlüssel `mz_wallet` nicht ändern.
  - Netz-Präfix `blasenblitz-v1-` nicht ändern. Ändert sich das Online-Protokoll unverträglich, die Versionsnummer
    hochzählen.
- **Speicher:** `localStorage` immer in try/catch. Das Spiel muss auch ohne Speicher laufen.

## Dateien
| Datei | Inhalt |
| --- | --- |
| `index.html` | Das komplette Spiel |
| `manifest.webmanifest`, `sw.js`, `icons/` | Installierbare Web-App. Bei Änderungen an `sw.js` oder gespeicherten Dateien `VERSION` hochzählen |
| `werkzeug/icons.js` | Zeichnet die Icons neu (Playwright) |
| `grafik/`, `werkzeug/freistellen.js`, `werkzeug/hintergrund.js` | Bilder aus Gemini und das Werkzeug, das sie freistellt (siehe „Grafik“) |
| `tests/sim.test.js` | Spielkern ohne Browser |
| `tests/ui.test.js` | Solo-Modi, Shop, Aufgaben und Speichern im simulierten iPhone |
| `tests/online.test.js` | Duell mit zwei Fenstern: `local` (BroadcastChannel) oder `peer` (echter Dienst) |

## Grafik
- **Herkunft:** Der User erzeugt die Bilder mit Gemini. Die Prompts stehen in `GRAFIK-PROMPTS.md` (Stil „Bonbon-Glanz“).
- **Freistellen:** `node werkzeug/freistellen.js <roh> grafik/<name>.png [größe]` entfernt den einfarbigen
  Hintergrund (Magenta oder Grün), macht Schatten schwarz, schneidet zu und speichert ein quadratisches PNG
  (Standard 128 px). Mit `b480` statt einer Zahl bleibt das Seitenverhältnis (480 px breit), für Knöpfe, Logo, Fenster.
- **Hintergründe:** `node werkzeug/hintergrund.js <roh> grafik/<name>.jpg [oben]` skaliert auf 720 × 1280. `oben`
  schneidet einen Anteil oben ab (beim Spiel-Hintergrund 0.29, weil Gemini dort Kugeln gemalt hat).
- **App-Symbol:** `node werkzeug/icons.js grafik/app-symbol.png` verkleinert das Bild auf `icons/icon-180/192/512.png`.
  Ohne Argument wird das alte Symbol gezeichnet.
- **Rohbilder** gehören nicht ins Repo.
- **Einbau:** Die Liste `GRAFIK` in `index.html` lädt jedes Bild. Fehlt eins, bleibt die gezeichnete Kugel bzw. das
  Emoji. Ist ein Bild geladen, wird der Sprite-Speicher geleert.
  - `kugel-0` … `kugel-5`: Kugeln im Design „Glanz“. Münz- und Eis-Auflage werden darübergezeichnet.
  - `bombe`, `blitz`, `regenbogen`: Spezialkugeln in allen Designs und im Shop.
  - `stein`: graue Müll-Kugeln im Duell.
  - `kanone`: dreht sich als Ganzes um die Kugelmitte. Die Shop-Farben (Gold, Neon, Lava) färbt `cannonImg()` ein,
    Silber ist das Original.
  - `symbol-*`: Menü-Knöpfe, Shop, Aufgaben, Münze (auch im Spiel oben rechts), Sterne im Ergebnis.
  - `start.jpg` + `logo`: Menü. Mit Startbild wird das Vorführ-Spiel im Menü nicht gezeichnet (es läuft weiter).
  - `spiel.jpg`: Hintergrund in allen Spielmodi.
  - `knopf-*`, `fenster`: über CSS `border-image` (9-Teilung, Enden bleiben rund). Erst wenn alle sechs geladen sind,
    bekommt `<html>` die Klasse `gfx`, sonst bleibt die alte Flach-Optik.
- **Neue Datei:** in `GRAFIK` und in `SHELL` von `sw.js` eintragen und `VERSION` hochzählen.

## Spielkern (SIM-Block)
Alle Werte stehen als Konstanten am Anfang: `R = 32`, `COLS = 11`, Kanone bei `(352, 1000)`, Verlustlinie
`LOSE_Y = 920`, `SHOT_V = 1900`, `CHARGE_MAX = 40`.

| Baustein | Aufgabe |
| --- | --- |
| `Board` | Sechseck-Raster. Versetzte Reihen haben 10 statt 11 Plätze. `parity` merkt sich, welche Reihen versetzt sind. `pushRow` schiebt oben eine Reihe ein. `drops` = wie weit die Decke gesunken ist |
| `trace(board, winkel)` | Flugbahn in 6-Punkte-Schritten mit Wandabprall. Liefert Punkte, Ziel-Zelle und Länge. Wird für den Schuss **und** die Zielhilfe benutzt, darum stimmen beide immer überein |
| `snapCell` | Nächste freie Zelle, die an der Decke oder an einer Kugel hängt |
| `levelParams(L)`, `SHAPES`, `fillBoard` | Level-Bau: Farben, Reihen, Form, Eis, Münzen, Fehlschuss-Grenze. Level `L` hat immer den Seed `1000 + L` |
| `Game` | Eine Partie. `fire(a)`, `swap()`, `step()` (1/120 s), `resolve()` nach der Landung. Ereignisse landen in `events` |
| `Bot` | Probiert Winkel in Schritten von 0,025 rad für die aktuelle und die nächste Kugel und bewertet die Landestelle. Läuft im Menü als Vorführung und in den Tests |

**Modi in `Game`:**
- **`adv`:** Abenteuer, die Decke sinkt.
- **`daily`:** 40 Schüsse, die Decke sinkt, keine Blitzleiste.
- **`endless`** und **`demo`:** neue Reihen nach Zeit. Ist das Feld leer, kommen 3 neue Reihen.
- **`duel`:** wie Endlos, dazu Müll vom Gegner.

**Messwerte** (`sim.test.js`, Computer-Spieler mit perfektem Zielen):
- Er schafft alle 30 Level.
- Sterne: 2★ bei 19 Leveln, 3★ bei 11 Leveln.
- Die Sterne-Schwellen liegen bei 30 und 45 Punkten pro Startkugel (`Game.stars()`).
- Menschen werden deutlich schlechter abschneiden. Die Schwellen erst nach Rückmeldung vom User anpassen.

## Münzen (`Wallet`)
- **Speicher:** gemeinsame Geldbörse in `localStorage["mz_wallet"]`.
  - Inhalt: `coins`, `log`, `day`, `streak`, `bonus`, `tasks`.
  - Gleiche Herkunft (Domain) heißt gleicher Speicher. Nur Spiele unter derselben Adresse könnten die Münzen teilen.
    Native Store-Apps haben immer einen eigenen Speicher.
- **Andere Spiele (Entscheidung des Users vom 07.12.2026):** Die Geldbörse wird **nicht** in andere Spiele eingebaut.
  - **Worm Attack** (`almaz6380/Worm-Attack`) bleibt, wie es ist. Es hat mit ⭐ Sternen eine eigene Währung. Die
    Web-Fassung leitet zu `wellapps.app` weiter, und es gibt Store-Apps. Ein Push auf `main` geht dort automatisch
    an Google Play und Apple.
  - **color-clash** ist auf Eis gelegt. Dort nichts ändern.
- **Schreiben:** Vor jeder Änderung liest `Wallet` den Speicher neu (`fresh()`) und hört auf das `storage`-Ereignis.
  Ganz gleichzeitige Gutschriften aus zwei Tabs können sich trotzdem überschreiben, weil `localStorage` nicht atomar
  ist. Für den Alltag reicht das.
- **Tagesaufgaben:** 3 Stück pro Tag. Sie werden aus dem Datum gewählt, sind also für alle gleich. Der Tagesbonus
  beträgt 20 + 10 pro Tag in Folge, höchstens 70.
- **Spielstände:** Spieleigene Stände liegen unter `bl_`: `level`, `stars`, `best`, `daily`, `boost`, `skins`,
  `sound`, `duelWins`.

## Online-Duell
- **Verbinden:** Gastgeber-Code mit 4 Stellen oder Link `?join=CODE`. PeerJS-ID `blasenblitz-v1-<Code>`.
  `?net=local` ersetzt PeerJS durch einen `BroadcastChannel`, für Tests.
- **Kein Spielstand-Abgleich:** Beide rechnen ihr eigenes Feld aus demselben Seed. Nur der Gastgeber entscheidet die
  Runden.
- **Nachrichten** (JSON, Feld `k`):

  | Art | Richtung | Inhalt |
  | --- | --- | --- |
  | `hello` | Gast → Gastgeber | nach dem Verbinden |
  | `start` | Gastgeber → Gast | `seed`, `round`, `score` |
  | `atk` | beide | `n` graue Kugeln. Kommen nach dem nächsten eigenen Schuss als Reihe oben ins Feld |
  | `mini` | beide, alle 0,5 s | `m` = `Game.mini()` (Reihen als Text), `s` = Punkte |
  | `over` | Gast → Gastgeber | Gast hat die Linie erreicht |
  | `round` | Gastgeber → Gast | `w` Sieger (0 Gastgeber, 1 Gast), `score`, `final` |
  | `again` | Gast → Gastgeber | Revanche |
  | `bye` | beide | verlassen |

- **Angriffsstärke:** fallende Kugeln minus 2, +1 bei 6 oder mehr geplatzten Kugeln, +1 ab Combo 3, höchstens 8.
- **Bekannte Grenzen:**
  - Kein TURN-Server, darum klappt die Verbindung nicht in jedem Netz.
  - Wechselt einer die App, pausiert nur sein Feld.
  - Kommen beide fast gleichzeitig unten an, entscheidet die Reihenfolge beim Gastgeber.

## Nächste Schritte (nur nach Rückmeldung des Users)
1. **Auf echten Handys testen:** GitHub Pages einschalten. Den User bitten, auf iPhone und Android zu spielen und das
   Duell mit zwei Handys zu testen.
2. **Schwierigkeit für Menschen einstellen:** Fehlschuss-Grenze, Farben pro Level, Sterne-Schwellen.
3. **Mehr Inhalt:**
   - Handgebaute Level.
   - Weitere Spezialkugeln, z. B. eine Farbbombe, die eine ganze Farbe entfernt.
   - Hindernisse wie Stein und Kette.
   - Duell gegen den Computer.
4. **Später, nur auf Anweisung:** Rangliste mit Fremden (braucht einen Server) oder Store-App.

## Arbeitsweise
- **Vor jedem Commit:**
  ```bash
  node tests/sim.test.js
  python3 -m http.server 8766 &
  node tests/ui.test.js
  node tests/online.test.js local
  ```
  Nach Änderungen am Netz-Code zusätzlich `node tests/online.test.js peer`.
- **Oberfläche:** Bei Änderungen die Screenshots in `tests/screenshots/` ansehen.
- **Commits:** klein, klar und auf Deutsch.
- **Ehrlich bleiben:** sagen, was nur simuliert und was auf echten Handys getestet wurde.
