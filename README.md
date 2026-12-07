# Blasenblitz

Ein eigener Bubble-Shooter fürs Handy, gemacht als Web-App. Du zielst mit dem Finger, verbindest drei gleiche Farben
und zündest Spezialkugeln. Dazu gibt es Münzen mit Tagesbonus, Aufgaben und Shop, ein Online-Duell gegen Freunde
und ein Duell gegen den Computer.

**Kostenlos:** keine API-Keys, kein eigener Server, keine Anmeldung und keine Käufe mit echtem Geld.

## Spielen
- **Lokal:** Im Ordner `python3 -m http.server 8766` starten und `http://localhost:8766/` öffnen.
  Ein Doppelklick auf `index.html` geht auch, dann aber ohne Installation und ohne Offline-Modus.
- **Online:** `https://almaz6380.github.io/Blasenblitz/` (GitHub Pages, siehe unten). Danach auf dem Handy öffnen und so installieren:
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
  - Die Level liegen auf einer Karte, Level 1 ganz unten.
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
  - Beide spielen gleichzeitig dasselbe Feld.
  - Wer Kugeln fallen lässt, 6 oder mehr auf einmal platzen lässt oder eine Combo ab 3 schafft, schickt dem anderen
    graue Kugeln.
  - Wer zuerst unten ankommt, verliert die Runde. Wer zuerst zwei Runden gewinnt, gewinnt das Duell.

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
node werkzeug/icons.js                 # App-Icons neu zeichnen
```
