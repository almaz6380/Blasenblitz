-- Rangliste für Blasenblitz (Cloudflare D1). Pro Gerät (id), Modus und Zeitraum ein Eintrag mit dem besten Wert.
CREATE TABLE IF NOT EXISTS punkte (
  id TEXT NOT NULL,          -- zufällige Geräte-ID (keine persönlichen Daten)
  modus TEXT NOT NULL,       -- endlos | taeglich | sterne
  zeitraum TEXT NOT NULL,    -- endlos: "alle" oder Woche "2026-W49"; taeglich: Tag "2026-12-07"; sterne: "alle"
  name TEXT NOT NULL,
  wert INTEGER NOT NULL,
  zeit INTEGER NOT NULL,     -- letzte Änderung (ms)
  PRIMARY KEY (id, modus, zeitraum)
);
CREATE INDEX IF NOT EXISTS punkte_liste ON punkte (modus, zeitraum, wert DESC);
