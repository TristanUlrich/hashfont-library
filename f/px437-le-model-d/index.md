# Px437 LE Model D

Px437 LE Model D is a free monospace pixel font by VileR (int10h.org), in 2 styles, from 8 to 14 pixels tall. It draws 254 glyphs. Measured on its pixels, the Mono style has stems 2 pixels thick, a bold weight and a normal width. It is released under the CC-BY-SA-4.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font. It comes from Ultimate Oldschool PC Font Pack, by VileR, which recreates the text-mode fonts of old PCs from their ROMs.

- Author: VileR (int10h.org)
- License: CC-BY-SA-4.0 (credit line: Px437 LE Model D Mono by VileR (int10h.org), Creative Commons Attribution-ShareAlike 4.0, converted to the hashfont format), free for commercial use
- Height: 8 to 14 px; sharp at whole multiples (14, 28, 42, 56 px for Px437 LE Model D Mono)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/px437-le-model-d/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/px437-le-model-d-mono

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| CGA | 8 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-le-model-d-cga.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-le-model-d-cga/px437-le-model-d-cga.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-le-model-d-cga/px437-le-model-d-cga.txt |
| Mono | 14 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-le-model-d-mono.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-le-model-d-mono/px437-le-model-d-mono.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-le-model-d-mono/px437-le-model-d-mono.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-le-model-d.zip

## Use it

On a website:

```css
@font-face { font-family: "Px437 LE Model D"; src: url("px437-le-model-d-mono.woff2") format("woff2"); }
.pixel { font-family: "Px437 LE Model D"; font-size: 28px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 14, 28 or 42.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
