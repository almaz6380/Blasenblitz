# Blasenblitz

Ein eigener Bubble-Shooter fürs Handy, gemacht als Web-App. Du zielst mit dem Finger, verbindest drei gleiche Farben
und zündest Spezialkugeln. Dazu gibt es Münzen mit Tagesbonus, Aufgaben und Shop, ein Online-Duell gegen Freunde
und ein Duell gegen den Computer. 1000 Level in 10 Welten, Glücksrad, Truhen, Abzeichen und eine Rangliste.

**Kostenlos:** keine Anmeldung und keine Käufe mit echtem Geld. Werbung gibt es nur in der Store-App, und dort nur als
freiwillige Videos gegen eine Belohnung.

## Spielen
- **Lokal:** Im Ordner `python3 -m http.server 8766` starten und `http://localhost:8766/` öffnen.
  Ein Doppelklick auf `index.html` geht auch, dann aber ohne Installation und ohne Offline-Modus.
- **Auf WELLapps:** `https://wellapps.app/spiel/18`. Dorthin leitet auch `https://blasenblitz.wellapps.app/` um. Auf
  der Plattform gibt es kein Online-Duell mit Freunden, keine Rangliste und keine Videos, weil sie keine fremden
  Server erlaubt.
- **Volle Fassung im Browser:** `https://almaz6380.github.io/Blasenblitz/`, mit Online-Duell und Rangliste.
- **App:** für Android und iPhone im Ordner `app/`. Veröffentlichen: siehe `store/README.md`.
- **Als Web-App installieren** (volle Fassung öffnen, dann):
  - iPhone: *Teilen → Zum Home-Bildschirm*
  - Android: *App installieren*

## Bedienung
- **Zielen:** Finger aufs Feld legen und ziehen. Die leuchtenden Punkte zeigen die Flugbahn. Ohne Abprall zeigt eine
  blasse Kugel, wo deine Kugel landet.
- **Schießen:** Finger loslassen. Kugeln prallen an den Seitenwänden ab.
- **Tauschen:** auf die Kanone oder auf die kleine Kugel daneben tippen.
- **Am Computer:** Maus zielt, Klick schießt. Pfeiltasten zielen, Leertaste schießt, `T` tauscht.
- **Ton-Knopf:** schaltet reihum zwischen Ton mit Musik, nur Ton und aus. Auf Android vibriert das Handy beim
  Platzen.
- **Erster Start:** Level 1 zeigt mit einer Hand, wie man zielt und tauscht.

## Regeln
- **Treffer:** Ab 3 gleichen Farben platzt die Gruppe (10 Punkte pro Kugel).
- **Fallende Kugeln:** Alles, was danach nicht mehr an der Decke hängt, fällt herunter. Das bringt 20 Punkte pro
  Kugel und einen Bonus ab 4 Kugeln.
- **Combo:** Jeder Treffer in Folge erhöht den Multiplikator um 0,5, höchstens bis ×4.
- **Druck:** Nach mehreren Fehlschüssen in Folge sinkt die Decke (Abenteuer, Tages-Rätsel) oder es kommt eine neue
  Reihe dazu (Endlos, Duell). Die Punkte über der Kanone zeigen, wie viele Fehlschüsse noch bleiben.
- **Verloren:** Eine Kugel berührt die rote Linie.

## Besondere Kugeln
| Kugel | Wirkung |
| --- | --- |
| 💣 Bombe | sprengt alles im Umkreis von etwa drei Kugeln |
| ⚡ Blitz | räumt die getroffene Reihe und die Landereihe ab |
| 🌈 Regenbogen | nimmt die Farbe an, mit der die größte Gruppe entsteht |
| 🎨 Farbbombe | entfernt alle Kugeln einer Farbe im Feld (die Nachbarfarbe mit den meisten Kugeln) |
| 🧊 Eiskugel | liegt im Feld und braucht zwei Treffer |
| 🪨 Stein | ab Level 8. Platzt nicht, fällt aber, wenn nichts ihn hält. Bombe und Blitz räumen ihn weg |
| ⛓️ Kette | ab Level 12. Hält alles, was an ihr hängt. Erster Treffer sprengt die Kette, der zweite die Kugel |
| 👑 Boss-Kugel | in jedem 10. Level. Braucht drei Treffer |
| 🪙 Münzkugel | bringt 3 Münzen, wenn sie platzt oder fällt |

**Blitzleiste:** Der blaue Ring um die Kanone füllt sich mit jeder abgeräumten Kugel. Nach 40 Kugeln ist die nächste
Kugel eine zufällige Spezialkugel.

## Modi
- **🗺️ Abenteuer:**
  - **1000 Level in 10 Welten**, z. B. Bonbon-Tal, Eisgipfel, Dschungel, Meerestiefe, Wüste, Vulkan und Weltall. Jede
    Welt hat ihren eigenen Hintergrund und ihren Schwerpunkt, im Eisgipfel z. B. viel Eis. Eine geschaffte Welt bringt 500 Münzen.
  - Die Level liegen auf einer Karte, Level 1 ganz unten. Mit den Pfeilen wechselst du die Welt.
  - Level freiräumen und bis zu 3 Sterne nach Punkten holen. Der Balken oben zeigt, wie weit es noch bis 2 und 3
    Sterne ist.
  - **Boss-Level** (10, 20, 30 …): Besiege die drei Kronen-Kugeln. Alle 20 Sekunden kommt eine neue Reihe dazu.
  - Wer ein Level zweimal verliert, bekommt beim nächsten Versuch einmal die lange Zielhilfe geschenkt.
  - Mit jedem Level kommen mehr Farben, neue Formen und Eiskugeln dazu, und die Decke sinkt früher.
  - Ab Level 31 geht es mit erzeugten Leveln weiter.
- **♾️ Endlos:** Von oben schieben sich immer schneller neue Reihen ins Feld. Ist es leer, kommen 3 neue Reihen und
  300 Bonuspunkte.
- **📅 Tages-Rätsel:**
  - Jeden Tag ein neues Feld, für alle gleich.
  - Ein Versuch mit 40 Schüssen. Übrige Schüsse bringen Bonuspunkte.
  - Das Ergebnis lässt sich teilen.
- **👥 Duell:**
  - Online gegen einen Freund oder gegen den Computer (leicht, mittel, schwer).
  - Mit 😀 schickst du Emojis. Das Spiel merkt sich die Bilanz gegen jeden Freund.
  - Beide spielen gleichzeitig dasselbe Feld.
  - Wer Kugeln fallen lässt, 6 oder mehr auf einmal platzen lässt oder eine Combo ab 3 schafft, schickt dem anderen
    graue Kugeln.
  - Wer zuerst unten ankommt, verliert die Runde. Wer zuerst zwei Runden gewinnt, gewinnt das Duell.

## Belohnungen, Rangliste, Teilen
- **🎁 Belohnungen:**
  - Glücksrad einmal am Tag gratis.
  - Alle 30 Sterne eine Truhe.
  - 9 Abzeichen in drei Stufen, zum Beispiel „Boss-Jäger“ oder „Combo-König“.
- **🏆 Rangliste:**
  - Ranglisten: Endlos-Punkte (diese Woche und für immer), Tages-Rätsel von heute und Sterne.
  - Dafür brauchst du einen Namen (⚙️).
  - Gespeichert werden nur der Name, die Punkte und eine zufällige Geräte-ID.
- **📤 Teilen:** Im Ergebnis-Fenster erzeugt das Spiel ein Bild mit Sternen und Punkten, das du z. B. über WhatsApp
  schicken kannst.
- **⚙️ Einstellungen:** Name, Farbenblind-Modus (jede Farbe bekommt ein Zeichen) und Vibration.

## Münzen
- **Geldbörse:** Die Münzen liegen auf dem Gerät unter dem Schlüssel `mz_wallet`. Eine neue Geldbörse startet mit
  100 Münzen.
- **Verdienen:**
  - **Level:** 10 Münzen plus 5 pro Stern.
  - **Endlos:** 1 Münze pro 400 Punkte, höchstens 60.
  - **Tages-Rätsel:** 20 Münzen plus Punkte-Bonus.
  - **Duell:** 40 Münzen für den Sieg, 10 für die Niederlage. Gegen den Computer 20 bzw. 5.
  - **Außerdem:** Münzkugeln, der Tagesbonus und drei Tagesaufgaben. Der Tagesbonus steigt mit jedem Tag in Folge,
    bis zu 70 Münzen.
- **Ausgeben:**
  - **Booster:** Start-Bombe, Regenbogen, Farbbombe und lange Zielhilfe, einmal pro Runde.
  - **Kugel-Designs:** Bonbon, Juwel, Gesichter und Planeten.
  - **Kanonen-Farben.**
- **Videos (freiwillig):** Ein kurzes Video bringt Münzen extra, einen weiteren Dreh am Glücksrad oder eine zweite
  Chance nach dem Verlieren. Höchstens 10 am Tag. Solange kein Werbe-Konto eingetragen ist, läuft ein Platzhalter.

## Online-Duell: so geht's
1. „Duell“ antippen, dann „Freund einladen“. Du bekommst einen 4-stelligen Code und einen Link.
2. Dein Freund öffnet den Link oder gibt den Code ein.
3. Das Duell startet von selbst. Nach dem Ende kann jeder eine Revanche starten.

Gegen den Computer: „Duell“ antippen und eine Stufe wählen. Das geht auch ohne Internet.

**Grenzen:**
- Die Handys verbinden sich direkt (WebRTC). In manchen Firmen- oder Mobilfunknetzen klappt das nicht.
- Beim Verbindungsaufbau hilft der kostenlose öffentliche PeerJS-Dienst. Er gibt keine Garantie für Verfügbarkeit.
- Wer die App wechselt oder den Bildschirm sperrt, pausiert sein eigenes Feld.

## Veröffentlichen mit GitHub Pages
- **Adresse:** `https://almaz6380.github.io/Blasenblitz/`
- **Einmalig einschalten:** Im Repo unter *Settings → Pages* den Branch `main` und den Ordner `/ (root)` wählen und
  speichern. Nach 1 bis 2 Minuten ist das Spiel erreichbar.

GitHub Pages liefert HTTPS. Das brauchen die Installation und der Online-Modus.

## Server
Ein eigener Cloudflare-Worker (`server/worker.js`, Gratis-Tarif) liefert das Spiel unter `blasenblitz.wellapps.app`
aus. Die Dateien holt er von GitHub Pages. Außerdem speichert er die Rangliste in einer D1-Datenbank.
Bereitstellen: `bash werkzeug/server-deploy.sh`.

## Technik
- **Aufbau:** eine Datei `index.html` mit Canvas 2D und reinem JavaScript. Dazu kommen Manifest, Service-Worker und
  Icons. Die Solo-Modi laufen auch offline.
- **Spielkern** zwischen `/* SIM-START` und `/* SIM-END */`:
  - Sechseck-Raster, Flugbahn mit Wandabprall, Andocken, Gruppen- und Schwebe-Erkennung.
  - Fester Zeitschritt und Seed-Zufall: gleicher Seed bedeutet gleicher Ablauf.
- **Ton:** Platzen und Musik werden mit WebAudio erzeugt, es gibt keine Ton-Dateien.
- **Online:** Beide Handys rechnen ihr eigenes Feld. Verschickt werden nur Angriffe, alle 0,5 s eine kleine
  Momentaufnahme und das Rundenende. Bibliothek: `peerjs@1.5.5`, nur für den Online-Modus.

## Tests
```bash
node tests/sim.test.js                 # Spielkern ohne Browser: Regeln, Spezialkugeln, Boss, Determinismus, Gewinnquoten
python3 -m http.server 8766 &          # App lokal starten
node tests/ui.test.js                  # Menü, Level 1, Shop, Endlos, Tages-Rätsel, Karte, Boss, Computer-Duell (Playwright, iPhone)
node tests/online.test.js local        # Duell mit zwei Fenstern, ohne Internet
node tests/online.test.js peer         # dasselbe über den echten PeerJS-Dienst
node tests/umgebung.test.js            # Plattform WELLapps (ohne Online, Rangliste, Videos) und App (AdMob-Stub)
node werkzeug/icons.js                 # App-Icons neu zeichnen
```
