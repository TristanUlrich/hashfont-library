# PxPlus ToshibaSat

PxPlus ToshibaSat is a free monospace pixel font by VileR (int10h.org), in 6 styles, from 8 to 16 pixels tall. Besides Latin, it writes Greek, Cyrillic and Hebrew, with 747 glyphs in its largest style. Measured on its pixels, the 8x14 style has stems 2 pixels thick, a bold weight and a normal width. It is released under the CC-BY-SA-4.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font. It comes from Ultimate Oldschool PC Font Pack, by VileR, which recreates the text-mode fonts of old PCs from their ROMs.

- Author: VileR (int10h.org)
- License: CC-BY-SA-4.0 (credit line: PxPlus ToshibaSat 8x14 by VileR (int10h.org), Creative Commons Attribution-ShareAlike 4.0, converted to the hashfont format), free for commercial use
- Height: 8 to 16 px; sharp at whole multiples (14, 28, 42, 56 px for PxPlus ToshibaSat 8x14)
- Writes: Latin, Latin Extended, Greek, Cyrillic and Hebrew
- Web page: https://tristanulrich.github.io/hashfont-library/f/pxplus-toshibasat/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/pxplus-toshibasat-8x14

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 8x8 | 8 px | 746 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pxplus-toshibasat-8x8.ttf | https://tristanulrich.github.io/hashfont-library/files/pxplus-toshibasat-8x8/pxplus-toshibasat-8x8.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pxplus-toshibasat-8x8/pxplus-toshibasat-8x8.txt |
| 9x8 | 8 px | 747 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pxplus-toshibasat-9x8.ttf | https://tristanulrich.github.io/hashfont-library/files/pxplus-toshibasat-9x8/pxplus-toshibasat-9x8.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pxplus-toshibasat-9x8/pxplus-toshibasat-9x8.txt |
| 8x14 | 14 px | 746 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pxplus-toshibasat-8x14.ttf | https://tristanulrich.github.io/hashfont-library/files/pxplus-toshibasat-8x14/pxplus-toshibasat-8x14.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pxplus-toshibasat-8x14/pxplus-toshibasat-8x14.txt |
| 9x14 | 14 px | 746 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pxplus-toshibasat-9x14.ttf | https://tristanulrich.github.io/hashfont-library/files/pxplus-toshibasat-9x14/pxplus-toshibasat-9x14.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pxplus-toshibasat-9x14/pxplus-toshibasat-9x14.txt |
| 8x16 | 16 px | 746 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pxplus-toshibasat-8x16.ttf | https://tristanulrich.github.io/hashfont-library/files/pxplus-toshibasat-8x16/pxplus-toshibasat-8x16.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pxplus-toshibasat-8x16/pxplus-toshibasat-8x16.txt |
| 9x16 | 16 px | 746 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pxplus-toshibasat-9x16.ttf | https://tristanulrich.github.io/hashfont-library/files/pxplus-toshibasat-9x16/pxplus-toshibasat-9x16.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pxplus-toshibasat-9x16/pxplus-toshibasat-9x16.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pxplus-toshibasat.zip

## Use it

On a website:

```css
@font-face { font-family: "PxPlus ToshibaSat"; src: url("pxplus-toshibasat-8x14.woff2") format("woff2"); }
.pixel { font-family: "PxPlus ToshibaSat"; font-size: 28px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 14, 28 or 42.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
