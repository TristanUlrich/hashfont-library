# Px437 EagleSpCGA

Px437 EagleSpCGA is a free monospace pixel font by VileR (int10h.org), in 3 styles, 8 pixels tall. It draws 254 glyphs. Measured on its pixels, the Alt1 style has stems 2 pixels thick, a bold weight and a wide width. It is released under the CC-BY-SA-4.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font. It comes from Ultimate Oldschool PC Font Pack, by VileR, which recreates the text-mode fonts of old PCs from their ROMs.

- Author: VileR (int10h.org)
- License: CC-BY-SA-4.0 (credit line: Px437 EagleSpCGA Alt1 by VileR (int10h.org), Creative Commons Attribution-ShareAlike 4.0, converted to the hashfont format), free for commercial use
- Height: 8 px; sharp at whole multiples (8, 16, 24, 32 px for Px437 EagleSpCGA Alt1)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/px437-eaglespcga/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/px437-eaglespcga-alt1

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Alt1 | 8 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-eaglespcga-alt1.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-eaglespcga-alt1/px437-eaglespcga-alt1.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-eaglespcga-alt1/px437-eaglespcga-alt1.txt |
| Alt2 | 8 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-eaglespcga-alt2.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-eaglespcga-alt2/px437-eaglespcga-alt2.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-eaglespcga-alt2/px437-eaglespcga-alt2.txt |
| Alt3 | 8 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-eaglespcga-alt3.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-eaglespcga-alt3/px437-eaglespcga-alt3.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-eaglespcga-alt3/px437-eaglespcga-alt3.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-eaglespcga.zip

## Use it

On a website:

```css
@font-face { font-family: "Px437 EagleSpCGA"; src: url("px437-eaglespcga-alt1.woff2") format("woff2"); }
.pixel { font-family: "Px437 EagleSpCGA"; font-size: 16px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 8, 16 or 24.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
