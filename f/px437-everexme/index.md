# Px437 EverexME

Px437 EverexME is a free monospace pixel font by VileR (int10h.org), in 3 styles, from 8 to 16 pixels tall. It draws 254 glyphs. Measured on its pixels, the 8x16 style has stems 2 pixels thick, a bold weight and a normal width. It is released under the CC-BY-SA-4.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font. It comes from Ultimate Oldschool PC Font Pack, by VileR, which recreates the text-mode fonts of old PCs from their ROMs.

- Author: VileR (int10h.org)
- License: CC-BY-SA-4.0 (credit line: Px437 EverexME 8x16 by VileR (int10h.org), Creative Commons Attribution-ShareAlike 4.0, converted to the hashfont format), free for commercial use
- Height: 8 to 16 px; sharp at whole multiples (16, 32, 48, 64 px for Px437 EverexME 8x16)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/px437-everexme/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/px437-everexme-8x16

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 5x8 | 8 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-everexme-5x8.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-everexme-5x8/px437-everexme-5x8.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-everexme-5x8/px437-everexme-5x8.txt |
| 7x8 | 8 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-everexme-7x8.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-everexme-7x8/px437-everexme-7x8.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-everexme-7x8/px437-everexme-7x8.txt |
| 8x16 | 16 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-everexme-8x16.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-everexme-8x16/px437-everexme-8x16.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-everexme-8x16/px437-everexme-8x16.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-everexme.zip

## Use it

On a website:

```css
@font-face { font-family: "Px437 EverexME"; src: url("px437-everexme-8x16.woff2") format("woff2"); }
.pixel { font-family: "Px437 EverexME"; font-size: 32px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 16, 32 or 48.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
