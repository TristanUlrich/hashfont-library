# Sergamon

Sergamon is a free monospace pixel font by Sergamon Contributors, 16 pixels tall. Besides Latin, it writes Greek, Cyrillic, Armenian, Georgian, Hebrew, Arabic, Devanagari and Thai, with 3,800 glyphs in its largest style. Measured on its pixels, it has stems 2 pixels thick, a bold weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Sergamon Contributors
- License: OFL-1.1 (credit line: Sergamon by Sergamon Contributors, SIL Open Font License 1.1), free for commercial use
- Height: 16 px; sharp at whole multiples (16, 32, 48, 64 px for Sergamon)
- Writes: Latin, Latin Extended, Greek, Cyrillic, Armenian, Georgian, Hebrew, Arabic, Devanagari and Thai
- Web page: https://tristanulrich.github.io/hashfont-library/f/sergamon/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/sergamon

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 16 px | 3800 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/sergamon.ttf | https://tristanulrich.github.io/hashfont-library/files/sergamon/sergamon.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/sergamon/sergamon.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/sergamon.zip

## Use it

On a website:

```css
@font-face { font-family: "Sergamon"; src: url("sergamon.woff2") format("woff2"); }
.pixel { font-family: "Sergamon"; font-size: 32px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 16, 32 or 48.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
