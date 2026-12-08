# Monocraft

Monocraft is a free monospace pixel font by Idrees Hassan, 12 pixels tall. Besides Latin, it writes Greek, Cyrillic, Armenian, Georgian and Hebrew, with 1,448 glyphs in its largest style. Measured on its pixels, it has stems 1 pixel thick, a regular weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Idrees Hassan
- License: OFL-1.1 (credit line: Monocraft by Idrees Hassan, SIL Open Font License 1.1), free for commercial use
- Height: 12 px; sharp at whole multiples (12, 24, 36, 48 px for Monocraft)
- Writes: Latin, Latin Extended, Greek, Cyrillic, Armenian, Georgian and Hebrew
- Web page: https://tristanulrich.github.io/hashfont-library/f/monocraft/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/monocraft

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 12 px | 1448 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/monocraft.ttf | https://tristanulrich.github.io/hashfont-library/files/monocraft/monocraft.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/monocraft/monocraft.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/monocraft.zip

## Use it

On a website:

```css
@font-face { font-family: "Monocraft"; src: url("monocraft.woff2") format("woff2"); }
.pixel { font-family: "Monocraft"; font-size: 24px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 12, 24 or 36.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
