# PxPlus Tandy1K-II

PxPlus Tandy1K-II is a free monospace pixel font by VileR (int10h.org), in 2 styles, from 8 to 9 pixels tall. Besides Latin, it writes Greek, Cyrillic and Hebrew, with 746 glyphs in its largest style. Measured on its pixels, the 225L style has stems 2 pixels thick, a bold weight and a wide width. It is released under the CC-BY-SA-4.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font. It comes from Ultimate Oldschool PC Font Pack, by VileR, which recreates the text-mode fonts of old PCs from their ROMs.

- Author: VileR (int10h.org)
- License: CC-BY-SA-4.0 (credit line: PxPlus Tandy1K-II 225L by VileR (int10h.org), Creative Commons Attribution-ShareAlike 4.0, converted to the hashfont format), free for commercial use
- Height: 8 to 9 px; sharp at whole multiples (9, 18, 27, 36 px for PxPlus Tandy1K-II 225L)
- Writes: Latin, Latin Extended, Greek, Cyrillic and Hebrew
- Web page: https://tristanulrich.github.io/hashfont-library/f/pxplus-tandy1k-ii/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/pxplus-tandy1k-ii-225l

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 200L | 8 px | 746 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pxplus-tandy1k-ii-200l.ttf | https://tristanulrich.github.io/hashfont-library/files/pxplus-tandy1k-ii-200l/pxplus-tandy1k-ii-200l.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pxplus-tandy1k-ii-200l/pxplus-tandy1k-ii-200l.txt |
| 225L | 9 px | 746 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pxplus-tandy1k-ii-225l.ttf | https://tristanulrich.github.io/hashfont-library/files/pxplus-tandy1k-ii-225l/pxplus-tandy1k-ii-225l.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pxplus-tandy1k-ii-225l/pxplus-tandy1k-ii-225l.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pxplus-tandy1k-ii.zip

## Use it

On a website:

```css
@font-face { font-family: "PxPlus Tandy1K-II"; src: url("pxplus-tandy1k-ii-225l.woff2") format("woff2"); }
.pixel { font-family: "PxPlus Tandy1K-II"; font-size: 18px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 9, 18 or 27.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
