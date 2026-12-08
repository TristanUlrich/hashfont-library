# Px437 MBytePC230

Px437 MBytePC230 is a free monospace pixel font by VileR (int10h.org), in 4 styles, from 8 to 17 pixels tall. It draws 254 glyphs. Measured on its pixels, the EGA style has stems 1 pixel thick, a light weight and a normal width. It is released under the CC-BY-SA-4.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font. It comes from Ultimate Oldschool PC Font Pack, by VileR, which recreates the text-mode fonts of old PCs from their ROMs.

- Author: VileR (int10h.org)
- License: CC-BY-SA-4.0 (credit line: Px437 MBytePC230 EGA by VileR (int10h.org), Creative Commons Attribution-ShareAlike 4.0, converted to the hashfont format), free for commercial use
- Height: 8 to 17 px; sharp at whole multiples (14, 28, 42, 56 px for Px437 MBytePC230 EGA)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/px437-mbytepc230/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/px437-mbytepc230-ega

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| CGA | 8 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-mbytepc230-cga.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-mbytepc230-cga/px437-mbytepc230-cga.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-mbytepc230-cga/px437-mbytepc230-cga.txt |
| EGA | 14 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-mbytepc230-ega.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-mbytepc230-ega/px437-mbytepc230-ega.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-mbytepc230-ega/px437-mbytepc230-ega.txt |
| Mono | 14 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-mbytepc230-mono.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-mbytepc230-mono/px437-mbytepc230-mono.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-mbytepc230-mono/px437-mbytepc230-mono.txt |
| 8x16 | 17 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-mbytepc230-8x16.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-mbytepc230-8x16/px437-mbytepc230-8x16.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-mbytepc230-8x16/px437-mbytepc230-8x16.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-mbytepc230.zip

## Use it

On a website:

```css
@font-face { font-family: "Px437 MBytePC230"; src: url("px437-mbytepc230-ega.woff2") format("woff2"); }
.pixel { font-family: "Px437 MBytePC230"; font-size: 28px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 14, 28 or 42.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
