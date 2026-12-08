# Micro 5

Micro 5 is a free proportional pixel font by Sarah Cadigan-Fried, 12 pixels tall. It draws 329 glyphs, enough for French, German, Spanish and Portuguese. Measured on its pixels, it has stems 1 pixel thick, a bold weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Sarah Cadigan-Fried
- License: OFL-1.1 (credit line: Micro 5 by Sarah Cadigan-Fried, SIL Open Font License 1.1), free for commercial use
- Height: 12 px; sharp at whole multiples (12, 24, 36, 48 px for Micro 5)
- Writes: Latin and Latin Extended
- Web page: https://tristanulrich.github.io/hashfont-library/f/micro-5/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/micro-5

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 12 px | 329 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/micro-5.ttf | https://tristanulrich.github.io/hashfont-library/files/micro-5/micro-5.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/micro-5/micro-5.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/micro-5.zip

## Use it

On a website:

```css
@font-face { font-family: "Micro 5"; src: url("micro-5.woff2") format("woff2"); }
.pixel { font-family: "Micro 5"; font-size: 24px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 12, 24 or 36.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
