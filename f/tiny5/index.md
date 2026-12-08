# Tiny5

Tiny5 is a free proportional pixel font by Stefan Schmidt, 9 pixels tall. Besides Latin, it writes Greek, Cyrillic and Armenian, with 3,635 glyphs in its largest style. Measured on its pixels, it has stems 1 pixel thick, a bold weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Stefan Schmidt
- License: OFL-1.1 (credit line: Tiny5 by Stefan Schmidt, SIL Open Font License 1.1), free for commercial use
- Height: 9 px; sharp at whole multiples (9, 18, 27, 36 px for Tiny5)
- Writes: Latin, Latin Extended, Greek, Cyrillic and Armenian
- Web page: https://tristanulrich.github.io/hashfont-library/f/tiny5/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/tiny5

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 9 px | 3635 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/tiny5.ttf | https://tristanulrich.github.io/hashfont-library/files/tiny5/tiny5.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/tiny5/tiny5.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/tiny5.zip

## Use it

On a website:

```css
@font-face { font-family: "Tiny5"; src: url("tiny5.woff2") format("woff2"); }
.pixel { font-family: "Tiny5"; font-size: 18px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 9, 18 or 27.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
