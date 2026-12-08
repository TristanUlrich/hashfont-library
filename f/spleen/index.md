# Spleen

Spleen is a free monospace pixel font by Frederic Cambus, in 6 styles, from 8 to 64 pixels tall. Besides Latin, it writes Greek and Cyrillic, with 1,012 glyphs in its largest style. Measured on its pixels, the 6x12 style has stems 1 pixel thick, a regular weight and a normal width. It is released under the BSD-2-Clause license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Frederic Cambus
- License: BSD-2-Clause (credit line: Spleen 6x12 by Frederic Cambus, BSD 2-Clause License), free for commercial use
- Height: 8 to 64 px; sharp at whole multiples (12, 24, 36, 48 px for Spleen 6x12)
- Writes: Latin, Latin Extended, Greek and Cyrillic
- Web page: https://tristanulrich.github.io/hashfont-library/f/spleen/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/spleen-6x12

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 5x8 | 8 px | 464 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/spleen-5x8.ttf | https://tristanulrich.github.io/hashfont-library/files/spleen-5x8/spleen-5x8.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/spleen-5x8/spleen-5x8.txt |
| 6x12 | 12 px | 540 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/spleen-6x12.ttf | https://tristanulrich.github.io/hashfont-library/files/spleen-6x12/spleen-6x12.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/spleen-6x12/spleen-6x12.txt |
| 8x16 | 16 px | 1012 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/spleen-8x16.ttf | https://tristanulrich.github.io/hashfont-library/files/spleen-8x16/spleen-8x16.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/spleen-8x16/spleen-8x16.txt |
| 12x24 | 24 px | 1012 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/spleen-12x24.ttf | https://tristanulrich.github.io/hashfont-library/files/spleen-12x24/spleen-12x24.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/spleen-12x24/spleen-12x24.txt |
| 16x32 | 32 px | 1012 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/spleen-16x32.ttf | https://tristanulrich.github.io/hashfont-library/files/spleen-16x32/spleen-16x32.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/spleen-16x32/spleen-16x32.txt |
| 32x64 | 64 px | 1012 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/spleen-32x64.ttf | https://tristanulrich.github.io/hashfont-library/files/spleen-32x64/spleen-32x64.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/spleen-32x64/spleen-32x64.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/spleen.zip

## Use it

On a website:

```css
@font-face { font-family: "Spleen"; src: url("spleen-6x12.woff2") format("woff2"); }
.pixel { font-family: "Spleen"; font-size: 24px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 12, 24 or 36.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
