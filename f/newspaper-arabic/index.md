# Newspaper Arabic

Newspaper Arabic is a free proportional pixel font by Computing Research Labs, New Mexico State University, 35 pixels tall. Besides Latin, it writes Arabic, with 428 glyphs in its largest style. Measured on its pixels, it has stems 1 pixel thick, a light weight and a condensed width. It is released under the MIT license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Computing Research Labs, New Mexico State University
- License: MIT (credit line: Newspaper Arabic 24 by Computing Research Labs, New Mexico State University, MIT License), free for commercial use
- Height: 35 px; sharp at whole multiples (35, 70, 105, 140 px for Newspaper Arabic 24)
- Writes: Latin and Arabic
- Web page: https://tristanulrich.github.io/hashfont-library/f/newspaper-arabic/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/newspaper-arabic-24

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 24 px | 35 px | 428 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/newspaper-arabic-24.ttf | https://tristanulrich.github.io/hashfont-library/files/newspaper-arabic-24/newspaper-arabic-24.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/newspaper-arabic-24/newspaper-arabic-24.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/newspaper-arabic.zip

## Use it

On a website:

```css
@font-face { font-family: "Newspaper Arabic"; src: url("newspaper-arabic-24.woff2") format("woff2"); }
.pixel { font-family: "Newspaper Arabic"; font-size: 70px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 35, 70 or 105.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
