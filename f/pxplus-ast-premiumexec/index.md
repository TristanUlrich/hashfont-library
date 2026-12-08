# PxPlus AST PremiumExec

PxPlus AST PremiumExec is a free monospace pixel font by VileR (int10h.org), 19 pixels tall. Besides Latin, it writes Greek, Cyrillic and Hebrew, with 746 glyphs in its largest style. Measured on its pixels, it has stems 2 pixels thick, a regular weight and a condensed width. It is released under the CC-BY-SA-4.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font. It comes from Ultimate Oldschool PC Font Pack, by VileR, which recreates the text-mode fonts of old PCs from their ROMs.

- Author: VileR (int10h.org)
- License: CC-BY-SA-4.0 (credit line: PxPlus AST PremiumExec by VileR (int10h.org), Creative Commons Attribution-ShareAlike 4.0, converted to the hashfont format), free for commercial use
- Height: 19 px; sharp at whole multiples (19, 38, 57, 76 px for PxPlus AST PremiumExec)
- Writes: Latin, Latin Extended, Greek, Cyrillic and Hebrew
- Web page: https://tristanulrich.github.io/hashfont-library/f/pxplus-ast-premiumexec/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/pxplus-ast-premiumexec

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 19 px | 746 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pxplus-ast-premiumexec.ttf | https://tristanulrich.github.io/hashfont-library/files/pxplus-ast-premiumexec/pxplus-ast-premiumexec.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pxplus-ast-premiumexec/pxplus-ast-premiumexec.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pxplus-ast-premiumexec.zip

## Use it

On a website:

```css
@font-face { font-family: "PxPlus AST PremiumExec"; src: url("pxplus-ast-premiumexec.woff2") format("woff2"); }
.pixel { font-family: "PxPlus AST PremiumExec"; font-size: 38px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 19, 38 or 57.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
