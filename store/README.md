# Blasenblitz in den Stores veröffentlichen

Hier steht alles, was nur du selbst machen kannst: Konten, Formulare, Geheimnisse bei GitHub. Alles andere ist
vorbereitet. Viele Konten hast du schon von Worm Attack, die Schritte sind deshalb kürzer.

**Wichtig vorab:** Die App wird bei jeder Änderung automatisch gebaut, lief aber noch **nie auf einem echten Handy**.
Probier die Test-App zuerst selbst aus (Schritt B).

## Was wo liegt

| Was | Wo |
| --- | --- |
| Store-Texte (Deutsch, Englisch) | `store/texte/de/`, `store/texte/en/` |
| Bildschirmfotos und Werbebild | `store/bilder/de/` (iPhone 6,7", iPad 13", Android, Werbebild 1024 × 500) |
| App-Symbol 1024 × 1024 | `app/assets/icon-only.png` |
| Datenschutzerklärung | https://almaz6380.github.io/Blasenblitz/datenschutz.html |
| Kontaktdaten (eine einzige Stelle) | `store/kontakt.json` |
| Versionsnummer (beide Stores) | `store/version.txt` |

| Textdatei | Google Play | Apple App Store |
| --- | --- | --- |
| `titel.txt` | App-Name | Name |
| `untertitel.txt` | – | Untertitel |
| `kurz.txt` | Kurzbeschreibung | – |
| `beschreibung.txt` | Vollständige Beschreibung | Beschreibung |
| `werbetext.txt` | – | Werbetext |
| `stichwoerter.txt` | – | Schlüsselwörter |
| `neu.txt` | Versionshinweise | Neuerungen in dieser Version |

**App-Kennung** (beide Stores): `io.github.almaz6380.blasenblitz` · **Name im Store:** „Blasenblitz: Bubble Shooter“,
auf dem Handy steht „Blasenblitz“. Das Spiel ist auf Deutsch, darum ist **Deutsch die Hauptsprache**.

## A. Kontaktdaten

`store/kontakt.json` hat zurzeit nur die E-Mail `kontakt@wellapps.app`. Name, Anschrift und Land fehlen noch. Beide
Stores und das Impressum brauchen sie, weil die App Werbung zeigt. Sag Claude, ob dieselben Daten wie bei Worm Attack
hinein sollen.

## B. Test-App aufs Android-Handy

1. Im Repo **Actions** → **App bauen** → oberster grüner Lauf.
2. Unten bei **Artifacts** `blasenblitz-android-test-apk` herunterladen (ZIP, darin `app-debug.apk`).
3. Die APK auf dem Handy öffnen und Apps aus dieser Quelle einmal erlauben.
4. Ausprobieren: Level, Duell gegen den Computer, Duell mit einem Freund, Video (zeigt Googles Test-Werbung),
   Ergebnis teilen, Zurück-Taste.

## C. Android-Schlüssel bei GitHub hinterlegen

Den Upload-Schlüssel hat Claude neu erzeugt und dir im Chat geschickt: `upload-keystore.jks`, `passwort.txt`,
`keystore-base64.txt`. **An zwei Orten sichern**, nie ins Repo.

Im Blasenblitz-Repo: **Settings** → **Secrets and variables** → **Actions** → **New repository secret**:

| Name | Wert |
| --- | --- |
| `BB_KEYSTORE_BASE64` | ganzer Inhalt von `keystore-base64.txt` |
| `BB_KEYSTORE_PASSWORD` | Inhalt von `passwort.txt` |

Dann **Actions** → **App bauen** → **Run workflow**. Ab jetzt gibt es zusätzlich `blasenblitz-android-store-aab`.

## D. Google Play

1. Play Console (dein Konto von Worm Attack) → **App erstellen**: Name aus `store/texte/de/titel.txt`,
   Standardsprache **Deutsch**, Spiel, kostenlos.
2. **Erste Version von Hand:** Produktion (oder erst „Interner Test“) → neuen Release → die AAB aus Schritt C
   hochladen. Google verlangt die erste Datei von Hand; danach geht es automatisch (Schritt G).
3. **Store-Eintrag:** Texte aus `store/texte/de/`, dazu Englisch aus `en/`. Symbol: `app/assets/icon-only.png`
   (auf 512 × 512 verkleinert lädt Google es selbst). Werbebild: `store/bilder/de/werbebild-1024x500.jpg`.
   Handy-Fotos: `store/bilder/de/android/`, Tablet-Fotos: `ipad-13/`. Kategorie **Spiele → Puzzle**
   (oder Casual).
4. **App-Inhalte** wie bei Worm Attack, mit diesen Unterschieden:
   - Datenschutzerklärung: `https://almaz6380.github.io/Blasenblitz/datenschutz.html`
   - Werbung: **Ja**, nur freiwillige Belohnungs-Videos (Google AdMob)
   - Einstufung: keine Gewalt, kein Glücksspiel (das Glücksrad gibt nur Spielmünzen, kein Geld, keine Käufe).
     Nutzer können sich austauschen: **Ja**, nur Spielername und Emojis im Duell, Spielername in der Rangliste
   - Zielgruppe: **13 bis 15, 16 bis 17, 18+**
   - Datensicherheit: wie Worm Attack (AdMob), zusätzlich **Persönliche Infos → Nutzer-IDs** (Spielername und
     zufällige Geräte-Kennung für die Rangliste) · erhoben, nicht geteilt · App-Funktionen · optional

## E. Apple App Store

1. **Bundle ID:** developer.apple.com → Identifiers → „+“ → App IDs → App, Explicit `io.github.almaz6380.blasenblitz`.
2. **App anlegen:** App Store Connect → Apps → „+“ → iOS, Name aus `titel.txt`, Hauptsprache **Deutsch**, diese
   Bundle ID, SKU `blasenblitz`.
3. **Schlüssel für GitHub:** Denselben App-Store-Connect-API-Schlüssel wie bei Worm Attack wiederverwenden. Im
   Blasenblitz-Repo dieselben vier Geheimnisse anlegen: `APPLE_TEAM_ID`, `APPLE_API_KEY_ID`, `APPLE_API_ISSUER_ID`,
   `APPLE_API_KEY_P8`.
4. **Run workflow:** GitHub lädt die App zu TestFlight hoch. Auf `main` reicht sie danach automatisch zur Prüfung ein.
5. **Store-Eintrag:** Texte aus `de/` (und `en/`), Fotos aus `iphone-6.7/` und `ipad-13/`,
   Datenschutz-URL wie oben, Support-URL `https://github.com/almaz6380/Blasenblitz`, Kategorie Spiele → Puzzle.
6. **App-Datenschutz:** wie Worm Attack (Geräte-ID, Nutzungs- und Werbedaten, ungefährer Standort: Tracking ja;
   Diagnose: nein), zusätzlich **Kennungen → Nutzer-ID** (Rangliste): App-Funktionalität, nicht verknüpft, kein
   Tracking.
7. **Hinweis für die Prüfer** (englisch):

   > No login needed. Tap "Abenteuer" to play levels. "Duell" → "Leicht" starts a duel against the computer.
   > Online duel needs a second device: one taps "Freund einladen", the other enters the 4-digit code.

## F. AdMob-Kennungen (damit die Videos Geld bringen)

Zurzeit zeigt die App **Test-Werbung** (bringt kein Geld).

1. https://admob.google.com → **Apps** → **App hinzufügen** → Android → Name „Blasenblitz“. Dasselbe für **iOS**.
2. In jeder App: **Anzeigenblock hinzufügen** → **Mit Prämie**, Name „Video Belohnung“.
3. Claude diese vier Kennungen schicken (nicht geheim): App-ID Android, App-ID iOS (`ca-app-pub-…~…`),
   Prämien-Block Android, Prämien-Block iOS (`ca-app-pub-…/…`).
4. **Einwilligung:** In AdMob → Datenschutz und Mitteilungen → DSGVO-Mitteilung und IDFA-Erklärung um Blasenblitz
   ergänzen (oder neu anlegen).

## G. Updates automatisch

- **Google Play:** Mit dem Geheimnis `PLAY_SERVICE_ACCOUNT_JSON` (dasselbe wie bei Worm Attack) lädt jeder Push auf
  `main` die AAB direkt in die Produktion. Vorher in der Play Console → Nutzer und Berechtigungen → Dienstkonto →
  App-Berechtigungen → **Blasenblitz** hinzufügen (Releases verwalten).
- **Apple:** jeder Push auf `main` lädt zu TestFlight hoch und reicht ein, wenn `store/version.txt` eine neue
  Versionsnummer hat (z. B. 1.1).

## Bilder neu erzeugen

```bash
python3 -m http.server 8766 &
node store/werkzeug/bilder.js
cd app && npm run symbole
```
