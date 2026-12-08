# Leggie

Leggie is a free monospace pixel font by Wiktor Kerr, in 12 styles, from 12 to 24 pixels tall. Besides Latin, it writes Greek, Cyrillic, Armenian, Georgian and Hebrew, with 1,705 glyphs in its largest style. Measured on its pixels, the 12 style has stems 1 pixel thick, a regular weight and a normal width. It is released under the CC-BY-4.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Wiktor Kerr
- License: CC-BY-4.0 (credit line: Leggie 12 by Wiktor Kerr, Creative Commons Attribution 4.0, converted to the hashfont format), free for commercial use
- Height: 12 to 24 px; sharp at whole multiples (12, 24, 36, 48 px for Leggie 12)
- Writes: Latin, Latin Extended, Greek, Cyrillic, Armenian, Georgian and Hebrew
- Web page: https://tristanulrich.github.io/hashfont-library/f/leggie/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/leggie-12

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 12 | 12 px | 1705 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/leggie-12.ttf | https://tristanulrich.github.io/hashfont-library/files/leggie-12/leggie-12.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/leggie-12/leggie-12.txt |
| 12 Italic | 12 px | 545 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/leggie-12i.ttf | https://tristanulrich.github.io/hashfont-library/files/leggie-12i/leggie-12i.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/leggie-12i/leggie-12i.txt |
| 12 Bold | 12 px | 545 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/leggie-12b.ttf | https://tristanulrich.github.io/hashfont-library/files/leggie-12b/leggie-12b.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/leggie-12b/leggie-12b.txt |
| 12 Bold Italic | 12 px | 545 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/leggie-12bi.ttf | https://tristanulrich.github.io/hashfont-library/files/leggie-12bi/leggie-12bi.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/leggie-12bi/leggie-12bi.txt |
| 18 | 18 px | 1705 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/leggie-18.ttf | https://tristanulrich.github.io/hashfont-library/files/leggie-18/leggie-18.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/leggie-18/leggie-18.txt |
| 18 Italic | 18 px | 545 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/leggie-18i.ttf | https://tristanulrich.github.io/hashfont-library/files/leggie-18i/leggie-18i.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/leggie-18i/leggie-18i.txt |
| 18 Bold | 18 px | 545 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/leggie-18b.ttf | https://tristanulrich.github.io/hashfont-library/files/leggie-18b/leggie-18b.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/leggie-18b/leggie-18b.txt |
| 18 Bold Italic | 18 px | 545 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/leggie-18bi.ttf | https://tristanulrich.github.io/hashfont-library/files/leggie-18bi/leggie-18bi.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/leggie-18bi/leggie-18bi.txt |
| 24 | 24 px | 1705 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/leggie-24.ttf | https://tristanulrich.github.io/hashfont-library/files/leggie-24/leggie-24.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/leggie-24/leggie-24.txt |
| 24 Italic | 24 px | 545 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/leggie-24i.ttf | https://tristanulrich.github.io/hashfont-library/files/leggie-24i/leggie-24i.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/leggie-24i/leggie-24i.txt |
| 24 Bold | 24 px | 545 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/leggie-24b.ttf | https://tristanulrich.github.io/hashfont-library/files/leggie-24b/leggie-24b.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/leggie-24b/leggie-24b.txt |
| 24 Bold Italic | 24 px | 545 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/leggie-24bi.ttf | https://tristanulrich.github.io/hashfont-library/files/leggie-24bi/leggie-24bi.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/leggie-24bi/leggie-24bi.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/leggie.zip

## Use it

On a website:

```css
@font-face { font-family: "Leggie"; src: url("leggie-12.woff2") format("woff2"); }
.pixel { font-family: "Leggie"; font-size: 24px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 12, 24 or 36.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
