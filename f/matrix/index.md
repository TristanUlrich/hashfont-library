# Matrix

Matrix is a free monospace and proportional pixel font by Trip5, in 10 styles, from 6 to 8 pixels tall. Besides Latin, it writes Greek and Cyrillic, with 726 glyphs in its largest style. Measured on its pixels, the Chunky 8 style has stems 1 pixel thick, a regular weight and a condensed width. It is released under the MIT license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Trip5
- License: MIT (credit line: Matrix Chunky 8 by Trip5, MIT License), free for commercial use
- Height: 6 to 8 px; sharp at whole multiples (8, 16, 24, 32 px for Matrix Chunky 8)
- Writes: Latin, Latin Extended, Greek and Cyrillic
- Web page: https://tristanulrich.github.io/hashfont-library/f/matrix/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/matrix-chunky-8

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Chunky 6 | 6 px | 436 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/matrix-chunky-6.ttf | https://tristanulrich.github.io/hashfont-library/files/matrix-chunky-6/matrix-chunky-6.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/matrix-chunky-6/matrix-chunky-6.txt |
| Chunky 6 X | 6 px | 436 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/matrix-chunky-6-x.ttf | https://tristanulrich.github.io/hashfont-library/files/matrix-chunky-6-x/matrix-chunky-6-x.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/matrix-chunky-6-x/matrix-chunky-6-x.txt |
| Light 6 | 6 px | 436 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/matrix-light-6.ttf | https://tristanulrich.github.io/hashfont-library/files/matrix-light-6/matrix-light-6.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/matrix-light-6/matrix-light-6.txt |
| Light 6 X | 6 px | 436 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/matrix-light-6-x.ttf | https://tristanulrich.github.io/hashfont-library/files/matrix-light-6-x/matrix-light-6-x.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/matrix-light-6-x/matrix-light-6-x.txt |
| Chunky 8 | 8 px | 726 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/matrix-chunky-8.ttf | https://tristanulrich.github.io/hashfont-library/files/matrix-chunky-8/matrix-chunky-8.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/matrix-chunky-8/matrix-chunky-8.txt |
| Chunky 8 X | 8 px | 726 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/matrix-chunky-8-x.ttf | https://tristanulrich.github.io/hashfont-library/files/matrix-chunky-8-x/matrix-chunky-8-x.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/matrix-chunky-8-x/matrix-chunky-8-x.txt |
| Chunky 8x6 | 8 px | 462 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/matrix-chunky-8x6.ttf | https://tristanulrich.github.io/hashfont-library/files/matrix-chunky-8x6/matrix-chunky-8x6.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/matrix-chunky-8x6/matrix-chunky-8x6.txt |
| Light 8 | 8 px | 726 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/matrix-light-8.ttf | https://tristanulrich.github.io/hashfont-library/files/matrix-light-8/matrix-light-8.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/matrix-light-8/matrix-light-8.txt |
| Light 8 X | 8 px | 726 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/matrix-light-8-x.ttf | https://tristanulrich.github.io/hashfont-library/files/matrix-light-8-x/matrix-light-8-x.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/matrix-light-8-x/matrix-light-8-x.txt |
| Light 8x6 | 8 px | 462 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/matrix-light-8x6.ttf | https://tristanulrich.github.io/hashfont-library/files/matrix-light-8x6/matrix-light-8x6.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/matrix-light-8x6/matrix-light-8x6.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/matrix.zip

## Use it

On a website:

```css
@font-face { font-family: "Matrix"; src: url("matrix-chunky-8.woff2") format("woff2"); }
.pixel { font-family: "Matrix"; font-size: 16px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 8, 16 or 24.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
