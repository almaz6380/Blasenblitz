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

**Hauptadresse:** `https://blasenblitz.wellapps.app/`. Der eigene Cloudflare-Worker `blasenblitz` reicht die Dateien von
GitHub Pages durch (etwa 1 Minute nach einem Push aktuell) und führt die Rangliste. Siehe „Server und Rangliste“.

**Stand:** Der Prototyp ist fertig und automatisch getestet. Er stammt aus dem Repo `almaz6380/brainstorm` (Ordner
`blasen-blitz/`). Hier geht es weiter, die Kopie in `brainstorm` wird nicht mehr gepflegt.

**Noch nie geprüft:**
- Spielgefühl, Musik und Vibration auf echten Handys.
- Schwierigkeit mit echten Menschen. Gemessen ist sie nur mit einem Computer-Spieler, der absichtlich ungenau zielt
  (siehe „Messwerte“).
- Online zwischen zwei echten Handys in verschiedenen Netzen.

## Feste Regeln (nicht verhandelbar)
- **Eine Datei:** Das Spiel bleibt in `index.html`. Keine Build-Tools, keine Frameworks. Einzige fremde Bibliothek
  ist `peerjs@1.5.5`, fest gepinnt und nur für den Online-Modus nachgeladen.
- **Keine Kosten:** nur Gratis-Tarife. Es gibt nur Spielmünzen, nie Käufe mit echtem Geld.
- **Server und Werbung (Entscheidung des Users vom 07.12.2026):**
  - Erlaubt sind genau ein eigener Cloudflare-Worker mit D1 für Rangliste und Auslieferung (siehe unten) und
    **nur freiwillige Belohnungs-Videos**, und zwar **nur in der Store-App** (AdMob, Entscheidung vom 08.12.2026).
  - Im Web zeigt Blasenblitz keine eigene Werbung. Werbung im Web macht die Plattform WELLapps, auf der das Spiel
    als Spiel 18 steht (siehe „WELLapps“).
  - Keine Zwischenwerbung, keine Banner, ohne neue Anweisung.
  - Den Worker `plattform-production` und die Routen von `wellapps.app` nie anfassen. Dort laufen andere Projekte
    (Worm Attack). Spiele kommen nur über `tools/einstellen.mjs` der Plattform hinein (immer „wartet auf Prüfung“).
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
  - Netz-Präfix ist `blasenblitz-v2-` (`NET_PREFIX`). Ändert sich das Online-Protokoll oder der Spielkern
    unverträglich, die Versionsnummer hochzählen. Sonst laufen alte und neue Fassung im Duell auseinander.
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
| `server/worker.js`, `server/schema.sql` | Cloudflare-Worker: Auslieferung von GitHub Pages und Ranglisten-API, D1-Tabelle `punkte` |
| `werkzeug/server-deploy.sh` | Legt Datenbank, Worker und Route an bzw. aktualisiert sie (mehrfach aufrufbar) |
| `werkzeug/plattform-paket.js` | Baut den Upload-Ordner für WELLapps (Plattform-Modus fest eingeschaltet) |
| `tests/umgebung.test.js` | Plattform (mit derselben CSP wie WELLapps) und App (AdMob-Stub) |
| `app/` | Store-App mit Capacitor 9 (Android, iPhone). `app/kopieren.js` kopiert das Spiel nach `app/www/` |
| `.github/workflows/app.yml` | Baut die App bei jeder Änderung (Test-APK, iOS-Simulator; mit Geheimnissen Store-Dateien und Upload) |
| `store/` | Anleitung für den User (`store/README.md`), Texte, Bilder (`store/werkzeug/bilder.js`), Kontakt, Version |
| `datenschutz.html` | Datenschutzerklärung (für App und Stores), Kontaktdaten aus `store/kontakt.json` |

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
  - `stein`: graue Müll-Kugeln im Duell und Steine im Abenteuer.
  - `kanone`: dreht sich als Ganzes um die Kugelmitte. Die Shop-Farben (Gold, Neon, Lava) färbt `cannonImg()` ein,
    Silber ist das Original.
  - `symbol-*`: Menü-Knöpfe, Shop, Aufgaben, Münze (auch im Spiel oben rechts), Sterne im Ergebnis.
  - `start.jpg` + `logo`: Menü. Mit Startbild wird das Vorführ-Spiel im Menü nicht gezeichnet (es läuft weiter).
  - `spiel.jpg`: Hintergrund in allen Spielmodi.
  - `knopf-*`, `fenster`: über CSS `border-image` (9-Teilung, Enden bleiben rund). Erst wenn alle sechs geladen sind,
    bekommt `<html>` die Klasse `gfx`, sonst bleibt die alte Flach-Optik.
  - `farbbombe` (ganze Kugel), `kette` (Ring über der Kugel, Mitte durchsichtig), `krone` (über der Boss-Kugel, die
    Treffer-Punkte zeichnet das Spiel weiter selbst).
- **Neue Datei:** in `GRAFIK` und in `SHELL` von `sw.js` eintragen und `VERSION` hochzählen.

## Spielkern (SIM-Block)
Alle Werte stehen als Konstanten am Anfang: `R = 32`, `COLS = 11`, Kanone bei `(352, 1000)`, Verlustlinie
`LOSE_Y = 920`, `SHOT_V = 1900`, `CHARGE_MAX = 40`.

| Baustein | Aufgabe |
| --- | --- |
| `Board` | Sechseck-Raster. Versetzte Reihen haben 10 statt 11 Plätze. `parity` merkt sich, welche Reihen versetzt sind. `pushRow` schiebt oben eine Reihe ein. `drops` = wie weit die Decke gesunken ist |
| `trace(board, winkel)` | Flugbahn in 6-Punkte-Schritten mit Wandabprall. Liefert Punkte, Ziel-Zelle und Länge. Wird für den Schuss **und** die Zielhilfe benutzt, darum stimmen beide immer überein |
| `snapCell` | Nächste freie Zelle, die an der Decke oder an einer Kugel hängt |
| `levelParams(L)`, `SHAPES`, `fillBoard` | Level-Bau: Farben, Reihen, Form, Eis, Stein (ab 8), Kette (ab 12), Münzen, Fehlschuss-Grenze, Boss (jedes 10. Level). Level `L` hat immer den Seed `1000 + L`. Level 1–40 sind fest eingestellt (nicht ändern, sonst stimmen die Messwerte nicht), ab 41 rechnet `levelParams` mit Welt und Zehner-Rhythmus |
| `WELTEN`, `weltVon(L)`, `MAX_LEVEL` | 10 Welten zu je 100 Level (1000 insgesamt). Jede Welt hat Name, Farbe und Faktoren für Eis, Stein, Kette, Münzen. Neue Formen nur hinten an `SHAPES` anhängen |
| `Game.rescue()` | Zweite Chance nach einem Belohnungs-Video: unterste drei Reihen weg (Kronen bleiben), Decke 2 Reihen hoch |
| `Game` | Eine Partie. `fire(a)`, `swap()`, `step()` (1/120 s), `resolve()` nach der Landung. Ereignisse landen in `events` |
| `Bot(seed, skill, aimErr)` | Probiert Winkel in Schritten von 0,025 rad für die aktuelle und die nächste Kugel und bewertet die Landestelle. `aimErr` verschiebt den Winkel zufällig (Mensch-Ersatz). Läuft im Menü als Vorführung, als Gegner im Computer-Duell und in den Tests |

**Kugeln und Hindernisse:**
- **Spezialkugeln** (`v.s`, Liste `SPECIALS`): `bomb`, `bolt`, `rainbow`, `farbbombe`. Die Farbbombe wählt die
  Nachbarfarbe mit den meisten Kugeln im Feld und trifft alle Kugeln dieser Farbe.
- **Stein** `{ k: GARB }`: platzt nicht, fällt, wenn nichts ihn hält. Bombe und Blitz räumen ihn weg.
- **Kette** `v.chain`: hält wie die Decke (`Board.attached()` startet auch bei Ketten). Der erste Treffer sprengt die
  Kette (Ereignis `unchain`), der zweite lässt die Kugel platzen.
- **Boss** `v.boss` = Treffer bis zum Platzen (3). Jedes 10. Level hat 3 Boss-Kugeln in Reihe 1 und alle 20 s eine
  neue Reihe. Gewonnen, sobald `Board.bosses()` 0 ist, auch wenn noch Kugeln liegen.
- **Reihenfolge bei einem Treffer** (`hitCell`): Boss verliert einen Punkt, sonst Kette ab, sonst Eis knacken, sonst
  weg.
- **`Game.queue`:** Kugeln, die vor dem Zufall kommen (Booster Farbbombe als dritte Kugel).

**Modi in `Game`:**
- **`adv`:** Abenteuer, die Decke sinkt.
- **`daily`:** 40 Schüsse, die Decke sinkt, keine Blitzleiste.
- **`endless`** und **`demo`:** neue Reihen nach Zeit. Ist das Feld leer, kommen 3 neue Reihen.
- **`duel`:** wie Endlos, dazu Müll vom Gegner.

**Messwerte** (`sim.test.js`):
- **Perfekter Computer-Spieler:** schafft alle 30 Level. Sterne: 1★ 7, 2★ 15, 3★ 8.
- **Mensch-Ersatz** (`Bot` mit Skill 0,2 und Zielfehler ±0,08 rad, 6 Seeds pro Level), Gewinnquote:

  | Level | Quote | Ziel im Test |
  | --- | --- | --- |
  | 1–10 | 100 % | ≥ 90 % |
  | 11–20 | 98 % | ≥ 70 % |
  | 21–30 | 87 % | ≥ 55 % |
  | 31–40 | 73 % | schwerer als 1–10 |

- **Sterne-Schwellen:** `STAR2 = 38` und `STAR3 = 52` Punkte pro Startkugel (`Game.stars()`). Das ist etwa der
  Mittelwert bzw. das beste Viertel des Mensch-Ersatzes.
- **Welten** (Stichproben, Mensch-Ersatz): W1 93 %, W2 93 %, W3 80 %, W4 73 %, W5 73 %, W6 67 %, W7 73 %, W8 53 %,
  W9 40 %, W10 53 %. Der perfekte Computer schafft alle 50 Stichproben.
- **Ehrlich:** Das ist simuliert. Mit echten Menschen ist es noch nicht geprüft.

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
  `sound`, `music`, `tut` (Anleitung gesehen), `fails` / `gift` (nach 2 Niederlagen im selben Level gibt es einmal
  eine kostenlose Zielhilfe), `duelWins`, `name`, `cb` (Farbenblind), `vib`, `rad` / `radExtra` (Glücksrad),
  `truhen`, `abz` (Abzeichen-Stufen), `stats` (Zähler für Abzeichen), `rivalen` (Bilanz gegen Freunde), `pid`
  (zufällige Geräte-ID für die Rangliste), `rangOffen` (noch zu sendende Werte), `werbung` (Videos heute).
- **Belohnungen:** Glücksrad (`RAD`, einmal am Tag gratis), Sterne-Truhe alle `TRUHE_STERNE` = 30 Sterne,
  `ABZEICHEN` mit drei Stufen (`ABZ_LOHN` 50/150/500), 500 Münzen pro geschaffter Welt.

## Online-Duell
- **Verbinden:** Gastgeber-Code mit 4 Stellen oder Link `?join=CODE`. PeerJS-ID `blasenblitz-v2-<Code>`.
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

- **Gegen den Computer:** `makeBotOpponent(stufe)` ist ein Schein-Transport mit `send`, `tick` und `close`
  (`bot: true`). Er spielt eine eigene `Game` mit `Bot` (Stufen in `BOT_STUFEN`: leicht, mittel, schwer) und
  antwortet mit `atk`, `mini` und `over` wie ein Mensch. Der Rest des Duell-Ablaufs bleibt gleich. Münzen 20 / 5,
  Siege zählen nicht zu `duelWins`.
- **Namen und Emojis:** `hello` und `start` tragen `n` (Name), `emo` mit `e` = Index in `EMOJIS` (feste Auswahl,
  kein freier Text). Das ist mit v2 verträglich: Alte Fassungen ignorieren neue Felder und unbekannte Nachrichten.
- **Angriffsstärke:** fallende Kugeln minus 2, +1 bei 6 oder mehr geplatzten Kugeln, +1 ab Combo 3, höchstens 8.
- **Bekannte Grenzen:**
  - Kein TURN-Server, darum klappt die Verbindung nicht in jedem Netz.
  - Wechselt einer die App, pausiert nur sein Feld.
  - Kommen beide fast gleichzeitig unten an, entscheidet die Reihenfolge beim Gastgeber.

## Server und Rangliste
- **Worker `blasenblitz`** (Konto des Users, Gratis-Tarif), Route `blasenblitz.wellapps.app/*`. Sie ist genauer als
  `*.wellapps.app/*` von `plattform-production` und gewinnt darum.
- **D1-Datenbank `blasenblitz`**, Tabelle `punkte` (`id`, `modus`, `zeitraum`, `name`, `wert`, `zeit`). Pro Gerät,
  Modus und Zeitraum steht ein Eintrag mit dem besten Wert, bei Sternen der aktuelle Wert.
- **API:**
  - `POST /api/score {id, name, modus, wert, tag}`
  - `GET /api/top?modus=endlos|taeglich|sterne&zeitraum=alle&tag=…&id=…` liefert die Top 50, den eigenen Platz und
    die Anzahl.
  - CORS erlaubt: die eigene Adresse, github.io und localhost.
- **Schutz:** Name gesäubert (höchstens 16 Zeichen, Sperrwörter), Höchstwerte je Modus, 3 s Abstand pro Gerät und
  Modus. Betrug ist trotzdem möglich (kein Server-Spielstand). Ehrlich so sagen.
- **Daten:** nur Name, Punkte und eine zufällige ID. Testeinträge nach Tests wieder löschen.
- **Bereitstellen:** `bash werkzeug/server-deploy.sh`. In der Claude-Sitzung kommt der Cloudflare-Schlüssel über den
  Proxy, sonst `CF_TOKEN` setzen.
- **Tests:** `ui.test.js` und `online.test.js` fangen `/api/` ab und sprechen die echte Rangliste nie an.
- **Service-Worker:** `/api/` wird nie zwischengespeichert.

## Drei Umgebungen (`KANN`)
- **Erkennung** am Anfang des Hauptskripts:
  - `NATIVE`: Capacitor-App.
  - `PLATTFORM`: `*.wellapps.app` außer `blasenblitz.wellapps.app`. Im Upload-Paket fest auf true gesetzt.
- **`KANN = { online, rang, werbung }`:**
  - Plattform: alles aus. Dort sperrt eine CSP alle fremden Server.
  - App: alles an.
  - Sonstiges Web: Online und Rangliste an, Werbung aus.
- **Ausblenden:**
  - Elemente mit `data-braucht="online|rang|werbung"` verschwinden über die Klasse `ohne-…` an `<html>`.
  - `data-ohne="online"` zeigt den Ersatz (z. B. „Gegen den Computer“).
  - Funktionen prüfen `KANN` selbst: `hostGame`, `joinGame`, `rangMelden`, `werbungMoeglich`.
- **Service-Worker** nur im sonstigen Web.
- **`?probewerbung`** schaltet im Web den 5-s-Platzhalter ein. `ui.test.js` nutzt das.

## WELLapps (Spiel 18)
- **Plattform-Repo:** brainstorm, Zweig `claude/epic-maxwell-xy8d3p`, Ordner `plattform/`.
  - Nur dessen `tools/` benutzen, nie `src/` ändern oder die Plattform deployen.
  - Konto `kontakt@wellapps.app`, Kategorie Geschick.
- **Neue Version hochladen:**
  ```bash
  node werkzeug/plattform-paket.js /tmp/paket
  cd <plattform> && node tools/pruefen.mjs /tmp/paket bild.png      # keine gesperrten Verbindungen, keine Fehler
  UPDATE=18 SYMBOL=… SCREENS=… node tools/einstellen.mjs /tmp/paket kontakt@wellapps.app "Blasenblitz" "Geschick" "<Text>" vorschau.jpg
  ```
  - Umgebung: `CLOUDFLARE_ACCOUNT_ID=786a5c47bdc8bbd933efe2763b957d70`, `CLOUDFLARE_API_TOKEN=platzhalter` (der Proxy
    setzt den echten).
  - Danach gibt der User die neue Version in `wellapps.app/admin` frei.
- **Umleitung:** `PLATTFORM_SPIEL` in `server/worker.js` leitet `/` und `/index.html` von `blasenblitz.wellapps.app`
  auf `wellapps.app/spiel/18` um.
  - Nicht umgeleitet werden Einladungs-Links (`?join=`), `/api/` und alle anderen Dateien.
  - Erst deployen, wenn Spiel 18 freigegeben ist.

## Werbung (nur Belohnungs-Videos, nur in der App)
- **Technik:** Google AdMob über `@capacitor-community/admob`, wie bei Worm Attack.
  - `adsInit()`: Einwilligung (UMP), auf dem iPhone dazu die Tracking-Frage.
  - `zeigeWerbung()` zeigt das vorgeladene Video und lädt das nächste vor.
  - ⚙️ → „Werbe-Einstellungen“ ruft `showPrivacyOptionsForm`.
- **Kennungen:**
  - `ADS` in `index.html` sowie die App-IDs in `strings.xml` und `Info.plist`.
  - Zurzeit Googles Test-Kennungen, die echten schickt der User (`store/README.md`, Schritt F).
  - Die Test-APK baut mit `BB_ADS_TEST=1` immer Probe-Werbung ein.
- **Plätze:**
  - Ergebnis: Münzen extra, oder nach dem Verlieren im Abenteuer weiterspielen (einmal pro Versuch).
  - Glücksrad: bis zu 3× am Tag nochmal drehen.
  - Shop: +25 Münzen.
  - Höchstens 10 Videos am Tag (`WERBUNG_PRO_TAG`).

## Store-App
- **Grundlage:** gebaut nach dem Muster von Worm Attack. Worm Attack selbst nie ändern.
- **Kennung:** `io.github.almaz6380.blasenblitz`.
- **Bauen:**
  - Lokal: `cd app && npm ci && node kopieren.js && npx -y node@24 node_modules/@capacitor/cli/bin/capacitor sync`.
    Die Capacitor-CLI braucht Node 24.
  - Symbole: `npm run symbole`, aus `app/assets/`.
- **Android-Schlüssel:** Der User hat ihn bekommen. Geheimnisse `BB_KEYSTORE_BASE64` und `BB_KEYSTORE_PASSWORD`.
- **Apple:** dieselben Geheimnisse wie bei Worm Attack.
- **Rangliste:** `RANG_API` zeigt in der App absolut auf `blasenblitz.wellapps.app`. Der Worker erlaubt die
  Herkünfte `https://localhost` und `capacitor://localhost`.

## Oberfläche und Spielgefühl
- **Ton:** WebAudio, keine Dateien. `blopp()` für das Platzen (Tonhöhe steigt mit der Combo), `MUSIK` ist eine
  selbst erzeugte Schleife (`musicTick`, `updateMusic`). Der Ton-Knopf schaltet reihum: Ton + Musik → nur Ton → aus.
- **Vibration:** `buzz()` über `navigator.vibrate`, nur wenn Ton an ist. Läuft nur auf Android.
- **Platzen:** Teilchen `pop` mit Verzögerung nach Abstand zum Einschlag (Welle), dazu ein Ring an der Landestelle.
- **Anleitung:** `app.tut` beim ersten Level 1 (Hand zum Zielen, dann Hinweis zum Tauschen).
- **Level-Karte:** `openLevels()` baut einen geschwungenen Weg (`kartePunkt`), Level 1 unten. Die Klassen `.lv` und
  `.lv.cur` braucht `ui.test.js`.
- **Welten-Karte:** `openLevels(welt)` zeigt eine Welt (100 Knöpfe) mit Pfeilen. Hintergrund im Spiel:
  `weltBild(w)` nimmt `grafik/welt-N.jpg`. Die Weltbilder stehen nicht in `GRAFIK` und nicht in der SHELL von
  `sw.js`: `weltLaden(w)` lädt sie erst beim ersten Bedarf (Karte oder Levelstart), bis dahin wird `spiel.jpg`
  eingefärbt. `drawBackground` dunkelt Weltbilder unten ab, damit die nächste Kugel lesbar bleibt.
  Gemalte Kugeln in neuen Bildern wegschneiden, sie sehen sonst wie Spielkugeln aus.
- **Menü:** 🏆 Rangliste und ⚙️ Einstellungen oben rechts, 🎁 Belohnungen neben Duell.
- **Teilen:** `ergebnisBild(app.ergebnis)` zeichnet eine Karte 720 × 960. `teileErgebnis()` nutzt das Teilen-Menü
  (`navigator.share` mit Datei), sonst Download.
- **Farbenblind:** `drawFarbZeichen` (Kreis, Dreieck, Quadrat, Raute, Stern, Kreuz). Der Sprite-Schlüssel enthält
  `state.cb`.
- **Kopfzeile:** Name in einer Glas-Pille, Punkte darunter. Im Abenteuer zeigt `drawStarBar` den Weg zu 2★ und 3★.
- **Zielhilfe:** leuchtende Punkte in der Kugelfarbe. Die Vorschau-Kugel an der Landestelle gibt es ohne Abprall
  immer, mit Abprall nur mit dem Booster „Lange Zielhilfe“, damit der Booster seinen Wert behält.

## Nächste Schritte (nur nach Rückmeldung des Users)
1. **Auf echten Handys testen:** Den User bitten, auf iPhone und Android zu spielen, das Duell mit zwei Handys zu
   testen und zu sagen, ob es zu leicht oder zu schwer ist.
2. **Freigabe von Spiel 18** auf WELLapps abwarten, dann die Umleitung deployen (`bash werkzeug/server-deploy.sh`).
3. **Store-App:** Der User folgt `store/README.md`. Wenn er die AdMob-Kennungen schickt, trägt Claude sie ein. Wenn er
   sagt, welche Kontaktdaten in `store/kontakt.json` sollen, trägt Claude sie ein.

## Arbeitsweise
- **Vor jedem Commit:**
  ```bash
  node tests/sim.test.js
  python3 -m http.server 8766 &
  node tests/ui.test.js
  node tests/online.test.js local
  node tests/umgebung.test.js
  ```
  Nach Änderungen am Netz-Code zusätzlich `node tests/online.test.js peer`.
- **Oberfläche:** Bei Änderungen die Screenshots in `tests/screenshots/` ansehen.
- **Commits:** klein, klar und auf Deutsch.
- **Ehrlich bleiben:** sagen, was nur simuliert und was auf echten Handys getestet wurde.
