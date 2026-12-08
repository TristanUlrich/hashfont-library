# PxPlus HP 100LX

PxPlus HP 100LX is a free monospace pixel font by VileR (int10h.org), in 4 styles, from 8 to 12 pixels tall. Besides Latin, it writes Greek, Cyrillic and Hebrew, with 746 glyphs in its largest style. Measured on its pixels, the 16x12 style has stems 2 pixels thick, a bold weight and a wide width. It is released under the CC-BY-SA-4.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font. It comes from Ultimate Oldschool PC Font Pack, by VileR, which recreates the text-mode fonts of old PCs from their ROMs.

- Author: VileR (int10h.org)
- License: CC-BY-SA-4.0 (credit line: PxPlus HP 100LX 16x12 by VileR (int10h.org), Creative Commons Attribution-ShareAlike 4.0, converted to the hashfont format), free for commercial use
- Height: 8 to 12 px; sharp at whole multiples (12, 24, 36, 48 px for PxPlus HP 100LX 16x12)
- Writes: Latin, Latin Extended, Greek, Cyrillic and Hebrew
- Web page: https://tristanulrich.github.io/hashfont-library/f/pxplus-hp-100lx/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/pxplus-hp-100lx-16x12

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 6x8 | 8 px | 746 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pxplus-hp-100lx-6x8.ttf | https://tristanulrich.github.io/hashfont-library/files/pxplus-hp-100lx-6x8/pxplus-hp-100lx-6x8.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pxplus-hp-100lx-6x8/pxplus-hp-100lx-6x8.txt |
| 8x8 | 8 px | 746 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pxplus-hp-100lx-8x8.ttf | https://tristanulrich.github.io/hashfont-library/files/pxplus-hp-100lx-8x8/pxplus-hp-100lx-8x8.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pxplus-hp-100lx-8x8/pxplus-hp-100lx-8x8.txt |
| 10x11 | 11 px | 746 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pxplus-hp-100lx-10x11.ttf | https://tristanulrich.github.io/hashfont-library/files/pxplus-hp-100lx-10x11/pxplus-hp-100lx-10x11.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pxplus-hp-100lx-10x11/pxplus-hp-100lx-10x11.txt |
| 16x12 | 12 px | 746 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pxplus-hp-100lx-16x12.ttf | https://tristanulrich.github.io/hashfont-library/files/pxplus-hp-100lx-16x12/pxplus-hp-100lx-16x12.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pxplus-hp-100lx-16x12/pxplus-hp-100lx-16x12.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pxplus-hp-100lx.zip

## Use it

On a website:

```css
@font-face { font-family: "PxPlus HP 100LX"; src: url("pxplus-hp-100lx-16x12.woff2") format("woff2"); }
.pixel { font-family: "PxPlus HP 100LX"; font-size: 24px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 12, 24 or 36.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
