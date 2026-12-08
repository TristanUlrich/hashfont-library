# Unixel

Unixel is a free proportional pixel font by Mohammad Darvishi, 20 pixels tall. Besides Latin, it writes Arabic, with 385 glyphs in its largest style. Measured on its pixels, it has stems 1 pixel thick, a regular weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Mohammad Darvishi
- License: OFL-1.1 (credit line: Unixel by Mohammad Darvishi, SIL Open Font License 1.1), free for commercial use
- Height: 20 px; sharp at whole multiples (20, 40, 60, 80 px for Unixel)
- Writes: Latin and Arabic
- Web page: https://tristanulrich.github.io/hashfont-library/f/unixel/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/unixel

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 20 px | 385 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/unixel.ttf | https://tristanulrich.github.io/hashfont-library/files/unixel/unixel.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/unixel/unixel.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/unixel.zip

## Use it

On a website:

```css
@font-face { font-family: "Unixel"; src: url("unixel.woff2") format("woff2"); }
.pixel { font-family: "Unixel"; font-size: 40px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 20, 40 or 60.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
