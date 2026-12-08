# Tessera 11

Tessera 11 is a free proportional pixel font by ACh-K, 15 pixels tall, based on Cubic 11 by ACh-K. Besides Latin, it writes Greek, Cyrillic, Japanese kana and Chinese characters, with 10,194 glyphs in its largest style. Measured on its pixels, it has stems 1 pixel thick, a regular weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: ACh-K
- License: OFL-1.1 (credit line: Tessera 11 by ACh-K, based on Cubic 11, SIL Open Font License 1.1), free for commercial use
- Height: 15 px; sharp at whole multiples (15, 30, 45, 60 px for Tessera 11)
- Writes: Latin, Greek, Cyrillic, Japanese kana and Chinese characters
- Web page: https://tristanulrich.github.io/hashfont-library/f/tessera-11/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/tessera-11

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 15 px | 10194 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/tessera-11.ttf | https://tristanulrich.github.io/hashfont-library/files/tessera-11/tessera-11.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/tessera-11/tessera-11.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/tessera-11.zip

## Use it

On a website:

```css
@font-face { font-family: "Tessera 11"; src: url("tessera-11.woff2") format("woff2"); }
.pixel { font-family: "Tessera 11"; font-size: 30px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 15, 30 or 45.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
