# Grafik-Prompts für Gemini (Stil „Bonbon-Glanz“)

So geht's:
- **Ein Bild pro Prompt:** Jeden Block einzeln komplett kopieren und in Gemini einfügen. Der Stil steckt schon in jedem Prompt.
- **Format:** Steht in der Überschrift, z. B. 9:16. Hält Gemini es nicht ein, ist das egal, es wird später zugeschnitten.
- **Hintergrund:** Einzelteile bekommen absichtlich einen knallig magenta oder grünen Hintergrund. Der wird automatisch entfernt.
- **Logo prüfen:** Ist die Schrift falsch geschrieben, einfach nochmal erzeugen lassen.
- **Bild schicken:** Das fertige Bild in den Chat mit Claude schicken und die Nummer dazuschreiben, z. B. „4 Knopf gelb“.
- **Dateiname:** Die Datei, in der das Bild später im Spiel liegt, steht jeweils in Klammern.

## Stand
- **1–29 eingebaut** (Stand 07.12.2026).
- **Welt 2 (Eisgipfel):** oben und seitlich beschnitten, weil dort bunte Kugeln gemalt waren.
- Für ein Bild neu: Prompt nochmal in Gemini, Bild schicken, Nummer dazuschreiben.

## Teil 1 – Startbildschirm und Menü

### 1 · Start-Hintergrund (9:16, `grafik/start.jpg`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. Vertical 9:16 background for a mobile game title screen. Deep violet night sky fading to dark purple at the bottom, soft glowing pink and blue clouds, tiny sparkles and stars, a few out-of-focus shiny candy bubbles floating at the edges. The upper third and the lower half are calm and empty (space for a logo and buttons). No text, no buttons, no characters.
```

### 2 · Spiel-Hintergrund (9:16, `grafik/spiel.jpg`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. Vertical 9:16 background for the play field of a bubble shooter. Calm, darker violet night sky with subtle sparkles, soft vignette, very low contrast in the middle so colorful bubbles stay readable. Slight glow at the bottom center. No text, no objects in the middle.
```

### 3 · Logo (16:9, `grafik/logo.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. Game logo with the exact text "Blasenblitz" (one word, capital B). Big rounded bubbly 3D letters, glossy white-to-golden gradient, thick dark purple outline, soft drop shadow. A small bright yellow lightning bolt crosses the letters, three small shiny candy bubbles (red, blue, green) sit on the letters. Centered. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 4 · Knopf gelb (16:9, `grafik/knopf-gelb.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One empty wide pill-shaped game button, centered, about 4 times wider than tall. Glossy lemon yellow candy surface, lighter top edge with a white shine stripe, darker bottom edge for 3D depth, soft shadow below. No text, no icon. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 5 · Knopf türkis (16:9, `grafik/knopf-tuerkis.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One empty wide pill-shaped game button, centered, about 4 times wider than tall. Glossy sky blue and cyan candy surface, lighter top edge with a white shine stripe, darker bottom edge for 3D depth, soft shadow below. No text, no icon. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 6 · Knopf pink (16:9, `grafik/knopf-pink.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One empty wide pill-shaped game button, centered, about 4 times wider than tall. Glossy bubblegum pink candy surface, lighter top edge with a white shine stripe, darker bottom edge for 3D depth, soft shadow below. No text, no icon. Solid flat pure green (#00FF00) background, nothing else.
```

### 7 · Knopf dunkel (16:9, `grafik/knopf-dunkel.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One empty wide pill-shaped secondary game button, centered, about 4 times wider than tall. Dark translucent violet glass look with a thin glowing light-purple rim and a soft top shine. No text, no icon. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 8 · Runder Knopf (1:1, `grafik/knopf-rund.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One empty round secondary game button, perfect circle, centered. Dark translucent violet glass look with a thin glowing light-purple rim and a soft top shine. No text, no icon. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 9 · Fenster-Rahmen (3:4, `grafik/fenster.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One empty rounded rectangle game menu panel, centered, filling most of the image. Dark violet glass with a slightly lighter glossy border, rounded corners, subtle inner glow at the top edge, soft shadow. Empty inside, no text. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 10a · Symbol Abenteuer (1:1, `grafik/symbol-abenteuer.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One single game icon, centered, chunky glossy 3D candy style, thick soft outline: a rolled treasure map with a red pin. No text. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 10b · Symbol Endlos (1:1, `grafik/symbol-endlos.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One single game icon, centered, chunky glossy 3D candy style, thick soft outline: an infinity symbol made of shiny cyan candy. No text. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 10c · Symbol Täglich (1:1, `grafik/symbol-taeglich.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One single game icon, centered, chunky glossy 3D candy style, thick soft outline: a small calendar with a golden star. No text. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 10d · Symbol Duell (1:1, `grafik/symbol-duell.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One single game icon, centered, chunky glossy 3D candy style, thick soft outline: two candy bubbles bumping into each other with a lightning spark. No text. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 10e · Symbol Shop (1:1, `grafik/symbol-shop.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One single game icon, centered, chunky glossy 3D candy style, thick soft outline: a cute shopping bag. No text. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 10f · Symbol Aufgaben (1:1, `grafik/symbol-aufgaben.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One single game icon, centered, chunky glossy 3D candy style, thick soft outline: a gift box with a ribbon. No text. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 10g · Symbol Münze (1:1, `grafik/symbol-muenze.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One single game icon, centered, chunky glossy 3D candy style, thick soft outline: a shiny gold coin with a lightning bolt engraving. No text. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 10h · Symbol Stern (1:1, `grafik/symbol-stern.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One single game icon, centered, chunky glossy 3D candy style, thick soft outline: a shiny golden star. No text. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 10i · Symbol Ton (1:1, `grafik/symbol-ton.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One single game icon, centered, chunky glossy 3D candy style, thick soft outline: a speaker with sound waves. No text. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 10j · Symbol Hilfe (1:1, `grafik/symbol-hilfe.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One single game icon, centered, chunky glossy 3D candy style, thick soft outline: a question mark. No text. Solid flat pure magenta (#FF00FF) background, nothing else.
```

## Teil 2 – Spielfeld

### 11a · Kugel Rot (1:1, `grafik/kugel-0.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One single perfectly round glossy candy bubble, centered, filling 90% of the image, front view, strong white highlight top left, soft inner glow, colored rim, no face, no text. Color: cherry red. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 11b · Kugel Orange (1:1, `grafik/kugel-1.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One single perfectly round glossy candy bubble, centered, filling 90% of the image, front view, strong white highlight top left, soft inner glow, colored rim, no face, no text. Color: orange. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 11c · Kugel Gelb (1:1, `grafik/kugel-2.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One single perfectly round glossy candy bubble, centered, filling 90% of the image, front view, strong white highlight top left, soft inner glow, colored rim, no face, no text. Color: lemon yellow. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 11d · Kugel Grün (1:1, `grafik/kugel-3.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One single perfectly round glossy candy bubble, centered, filling 90% of the image, front view, strong white highlight top left, soft inner glow, colored rim, no face, no text. Color: mint green. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 11e · Kugel Blau (1:1, `grafik/kugel-4.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One single perfectly round glossy candy bubble, centered, filling 90% of the image, front view, strong white highlight top left, soft inner glow, colored rim, no face, no text. Color: sky blue. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 11f · Kugel Lila (1:1, `grafik/kugel-5.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One single perfectly round glossy candy bubble, centered, filling 90% of the image, front view, strong white highlight top left, soft inner glow, colored rim, no face, no text. Color: grape purple. Solid flat pure green (#00FF00) background, nothing else.
```

### 12 · Bombe (1:1, `grafik/bombe.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One round cartoon candy bomb, glossy dark purple-black, short fuse with a bright spark on top, centered, filling 85% of the image. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 13 · Blitzkugel (1:1, `grafik/blitz.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One round glossy deep blue candy bubble with a bright yellow lightning bolt inside, small electric sparks around it, centered. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 14 · Regenbogenkugel (1:1, `grafik/regenbogen.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One round glossy candy bubble swirled with all rainbow colors, shimmering, centered. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 15 · Steinkugel (1:1, `grafik/stein.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One round grey stone ball with cracks, slightly glossy, centered. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 16 · Kanone (1:1, `grafik/kanone.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. A cute chunky bubble cannon seen from the front, slightly from above, barrel pointing straight up, glossy silver and violet with golden rings, round base, centered. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 17 · App-Symbol (1:1, `grafik/app-symbol.png`)

```
App icon: a cluster of glossy candy bubbles with a bright yellow lightning bolt on a deep violet background, simple and bold, readable at small size. No text.
```

## Teil 3 – Neue Kugeln

### 18 · Farbbombe (1:1, `grafik/farbbombe.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One round glossy dark charcoal candy bubble with six small shiny dots in red, orange, yellow, green, blue and purple arranged in a ring on its surface, a tiny glowing paint splash in the middle, centered. Solid flat pure magenta (#FF00FF) background, nothing else.
```

### 19 · Kette (1:1, `grafik/kette.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. A closed ring made of chunky shiny silver chain links, seen straight from the front, perfect circle, the middle of the ring is completely empty, centered, filling most of the image. Solid flat pure green (#00FF00) background, also inside the ring, nothing else.
```

### 20 · Krone (16:9, `grafik/krone.png`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. One small cute chunky golden crown with three rounded points and a red candy gem in the middle, glossy, seen from the front, centered. Solid flat pure magenta (#FF00FF) background, nothing else.
```

## Teil 4 – Welt-Hintergründe (Abenteuer)

Welt 1 nutzt den Spiel-Hintergrund (Nr. 2). Bis ein Bild da ist, färbt das Spiel Nr. 2 in der Farbe der Welt ein.

### 21 · Welt 2 Eisgipfel (9:16, `grafik/welt-2.jpg`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. Vertical 9:16 background for the play field of a bubble shooter. Very low contrast and calm in the middle and the upper two thirds so colorful bubbles stay readable, details only at the outer edges and at the bottom, soft vignette. No text, no characters, no bubbles, no objects in the middle. Theme: frozen ice mountains at night, pale blue and icy turquoise tones, snow-covered peaks at the bottom edge, soft aurora in the sky, tiny ice crystals.
```

### 22 · Welt 3 Dschungel (9:16, `grafik/welt-3.jpg`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. Vertical 9:16 background for the play field of a bubble shooter. Very low contrast and calm in the middle and the upper two thirds so colorful bubbles stay readable, details only at the outer edges and at the bottom, soft vignette. No text, no characters, no bubbles, no objects in the middle. Theme: lush candy jungle at dusk, deep green and teal tones, big glossy leaves and vines only at the left and right edges, fireflies.
```

### 23 · Welt 4 Meerestiefe (9:16, `grafik/welt-4.jpg`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. Vertical 9:16 background for the play field of a bubble shooter. Very low contrast and calm in the middle and the upper two thirds so colorful bubbles stay readable, details only at the outer edges and at the bottom, soft vignette. No text, no characters, no bubbles, no objects in the middle. Theme: deep underwater ocean, dark blue to navy tones, light rays from above, soft coral and seaweed only at the bottom edge, small rising air bubbles at the sides.
```

### 24 · Welt 5 Wüste (9:16, `grafik/welt-5.jpg`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. Vertical 9:16 background for the play field of a bubble shooter. Very low contrast and calm in the middle and the upper two thirds so colorful bubbles stay readable, details only at the outer edges and at the bottom, soft vignette. No text, no characters, no bubbles, no objects in the middle. Theme: candy desert at sunset, warm orange and sand tones fading to dusky purple sky, smooth dunes at the bottom edge, a few soft stars.
```

### 25 · Welt 6 Vulkan (9:16, `grafik/welt-6.jpg`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. Vertical 9:16 background for the play field of a bubble shooter. Very low contrast and calm in the middle and the upper two thirds so colorful bubbles stay readable, details only at the outer edges and at the bottom, soft vignette. No text, no characters, no bubbles, no objects in the middle. Theme: volcano land at night, dark red and deep purple tones, glowing lava cracks only at the bottom edge, floating embers, dark smoky sky.
```

### 26 · Welt 7 Wolkenstadt (9:16, `grafik/welt-7.jpg`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. Vertical 9:16 background for the play field of a bubble shooter. Very low contrast and calm in the middle and the upper two thirds so colorful bubbles stay readable, details only at the outer edges and at the bottom, soft vignette. No text, no characters, no bubbles, no objects in the middle. Theme: dreamy city in the clouds, soft pink and lavender tones, fluffy clouds and tiny towers only at the bottom and side edges, gentle sunlight.
```

### 27 · Welt 8 Kristallhöhle (9:16, `grafik/welt-8.jpg`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. Vertical 9:16 background for the play field of a bubble shooter. Very low contrast and calm in the middle and the upper two thirds so colorful bubbles stay readable, details only at the outer edges and at the bottom, soft vignette. No text, no characters, no bubbles, no objects in the middle. Theme: magical crystal cave, deep violet and indigo tones, glowing purple and blue crystals only at the edges and bottom, soft sparkles.
```

### 28 · Welt 9 Weltall (9:16, `grafik/welt-9.jpg`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. Vertical 9:16 background for the play field of a bubble shooter. Very low contrast and calm in the middle and the upper two thirds so colorful bubbles stay readable, details only at the outer edges and at the bottom, soft vignette. No text, no characters, no bubbles, no objects in the middle. Theme: outer space, deep blue-black tones with a purple nebula, distant stars, a small ringed planet in one upper corner, calm center.
```

### 29 · Welt 10 Regenbogen-Schloss (9:16, `grafik/welt-10.jpg`)

```
Premium casual mobile game art, glossy candy style, juicy 3D look with soft studio lighting, strong white highlights, subtle reflections, rounded chunky shapes, vibrant saturated colors (cherry red #ff4d6d, orange #ff9f1c, lemon yellow #ffe14d, mint green #3ddc84, sky blue #3da5ff, grape purple #b065ff), deep violet accents, high detail, clean edges, no watermark, no signature. Vertical 9:16 background for the play field of a bubble shooter. Very low contrast and calm in the middle and the upper two thirds so colorful bubbles stay readable, details only at the outer edges and at the bottom, soft vignette. No text, no characters, no bubbles, no objects in the middle. Theme: fairy-tale rainbow castle at twilight, golden and rainbow pastel tones, castle towers only at the bottom edge, soft glowing rainbow arc high in the sky.
```
