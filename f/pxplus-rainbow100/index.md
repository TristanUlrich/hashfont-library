# PxPlus Rainbow100

PxPlus Rainbow100 is a free monospace pixel font by VileR (int10h.org), in 4 styles, from 10 to 20 pixels tall. Besides Latin, it writes Greek, Cyrillic and Hebrew, with 746 glyphs in its largest style. Measured on its pixels, the re 40 style has stems 2 pixels thick, a bold weight and a wide width. It is released under the CC-BY-SA-4.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font. It comes from Ultimate Oldschool PC Font Pack, by VileR, which recreates the text-mode fonts of old PCs from their ROMs.

- Author: VileR (int10h.org)
- License: CC-BY-SA-4.0 (credit line: PxPlus Rainbow100 re 40 by VileR (int10h.org), Creative Commons Attribution-ShareAlike 4.0, converted to the hashfont format), free for commercial use
- Height: 10 to 20 px; sharp at whole multiples (10, 20, 30, 40 px for PxPlus Rainbow100 re 40)
- Writes: Latin, Latin Extended, Greek, Cyrillic and Hebrew
- Web page: https://tristanulrich.github.io/hashfont-library/f/pxplus-rainbow100/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/pxplus-rainbow100-re-40

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| re 40 | 10 px | 746 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pxplus-rainbow100-re-40.ttf | https://tristanulrich.github.io/hashfont-library/files/pxplus-rainbow100-re-40/pxplus-rainbow100-re-40.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pxplus-rainbow100-re-40/pxplus-rainbow100-re-40.txt |
| re 66 | 10 px | 746 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pxplus-rainbow100-re-66.ttf | https://tristanulrich.github.io/hashfont-library/files/pxplus-rainbow100-re-66/pxplus-rainbow100-re-66.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pxplus-rainbow100-re-66/pxplus-rainbow100-re-66.txt |
| re 132 | 20 px | 746 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pxplus-rainbow100-re-132.ttf | https://tristanulrich.github.io/hashfont-library/files/pxplus-rainbow100-re-132/pxplus-rainbow100-re-132.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pxplus-rainbow100-re-132/pxplus-rainbow100-re-132.txt |
| re 80 | 20 px | 746 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pxplus-rainbow100-re-80.ttf | https://tristanulrich.github.io/hashfont-library/files/pxplus-rainbow100-re-80/pxplus-rainbow100-re-80.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pxplus-rainbow100-re-80/pxplus-rainbow100-re-80.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pxplus-rainbow100.zip

## Use it

On a website:

```css
@font-face { font-family: "PxPlus Rainbow100"; src: url("pxplus-rainbow100-re-40.woff2") format("woff2"); }
.pixel { font-family: "PxPlus Rainbow100"; font-size: 20px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 10, 20 or 30.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
