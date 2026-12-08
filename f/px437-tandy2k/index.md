# Px437 Tandy2K

Px437 Tandy2K is a free monospace pixel font by VileR (int10h.org), in 2 styles, 16 pixels tall. It draws 254 glyphs. Measured on its pixels, the Regular style has stems 1 pixel thick, a light weight and a normal width. It is released under the CC-BY-SA-4.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font. It comes from Ultimate Oldschool PC Font Pack, by VileR, which recreates the text-mode fonts of old PCs from their ROMs.

- Author: VileR (int10h.org)
- License: CC-BY-SA-4.0 (credit line: Px437 Tandy2K by VileR (int10h.org), Creative Commons Attribution-ShareAlike 4.0, converted to the hashfont format), free for commercial use
- Height: 16 px; sharp at whole multiples (16, 32, 48, 64 px for Px437 Tandy2K)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/px437-tandy2k/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/px437-tandy2k

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 16 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-tandy2k.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-tandy2k/px437-tandy2k.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-tandy2k/px437-tandy2k.txt |
| G | 16 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-tandy2k-g.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-tandy2k-g/px437-tandy2k-g.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-tandy2k-g/px437-tandy2k-g.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-tandy2k.zip

## Use it

On a website:

```css
@font-face { font-family: "Px437 Tandy2K"; src: url("px437-tandy2k.woff2") format("woff2"); }
.pixel { font-family: "Px437 Tandy2K"; font-size: 32px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 16, 32 or 48.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
