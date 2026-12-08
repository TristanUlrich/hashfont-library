# Px437 Master 512-M7

Px437 Master 512-M7 is a free monospace pixel font by VileR (int10h.org), in 2 styles, 20 pixels tall. It draws 254 glyphs. Measured on its pixels, the Regular style has stems 2 pixels thick, a regular weight and a condensed width. It is released under the CC-BY-SA-4.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font. It comes from Ultimate Oldschool PC Font Pack, by VileR, which recreates the text-mode fonts of old PCs from their ROMs.

- Author: VileR (int10h.org)
- License: CC-BY-SA-4.0 (credit line: Px437 Master 512-M7 by VileR (int10h.org), Creative Commons Attribution-ShareAlike 4.0, converted to the hashfont format), free for commercial use
- Height: 20 px; sharp at whole multiples (20, 40, 60, 80 px for Px437 Master 512-M7)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/px437-master-512-m7/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/px437-master-512-m7

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 20 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-master-512-m7.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-master-512-m7/px437-master-512-m7.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-master-512-m7/px437-master-512-m7.txt |
| bold | 20 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-master-512-m7-bold.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-master-512-m7-bold/px437-master-512-m7-bold.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-master-512-m7-bold/px437-master-512-m7-bold.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-master-512-m7.zip

## Use it

On a website:

```css
@font-face { font-family: "Px437 Master 512-M7"; src: url("px437-master-512-m7.woff2") format("woff2"); }
.pixel { font-family: "Px437 Master 512-M7"; font-size: 40px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 20, 40 or 60.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
