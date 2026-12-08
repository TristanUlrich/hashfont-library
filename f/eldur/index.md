# Eldur

Eldur is a free monospace pixel font by Benjamin Pang, 13 pixels tall. Besides Latin, it writes Greek and Cyrillic, with 2,482 glyphs in its largest style. Measured on its pixels, it has stems 1 pixel thick, a regular weight and a condensed width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Benjamin Pang
- License: OFL-1.1 (credit line: Eldur by Benjamin Pang, SIL Open Font License 1.1), free for commercial use
- Height: 13 px; sharp at whole multiples (13, 26, 39, 52 px for Eldur)
- Writes: Latin, Latin Extended, Greek and Cyrillic
- Web page: https://tristanulrich.github.io/hashfont-library/f/eldur/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/eldur

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 13 px | 2482 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/eldur.ttf | https://tristanulrich.github.io/hashfont-library/files/eldur/eldur.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/eldur/eldur.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/eldur.zip

## Use it

On a website:

```css
@font-face { font-family: "Eldur"; src: url("eldur.woff2") format("woff2"); }
.pixel { font-family: "Eldur"; font-size: 26px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 13, 26 or 39.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
