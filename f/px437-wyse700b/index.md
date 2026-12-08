# Px437 Wyse700b

Px437 Wyse700b is a free monospace pixel font by VileR (int10h.org), 16 pixels tall. It draws 254 glyphs. Measured on its pixels, it has stems 3 pixels thick, a bold weight and a wide width. It is released under the CC-BY-SA-4.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font. It comes from Ultimate Oldschool PC Font Pack, by VileR, which recreates the text-mode fonts of old PCs from their ROMs.

- Author: VileR (int10h.org)
- License: CC-BY-SA-4.0 (credit line: Px437 Wyse700b by VileR (int10h.org), Creative Commons Attribution-ShareAlike 4.0, converted to the hashfont format), free for commercial use
- Height: 16 px; sharp at whole multiples (16, 32, 48, 64 px for Px437 Wyse700b)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/px437-wyse700b/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/px437-wyse700b

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 16 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-wyse700b.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-wyse700b/px437-wyse700b.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-wyse700b/px437-wyse700b.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-wyse700b.zip

## Use it

On a website:

```css
@font-face { font-family: "Px437 Wyse700b"; src: url("px437-wyse700b.woff2") format("woff2"); }
.pixel { font-family: "Px437 Wyse700b"; font-size: 32px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 16, 32 or 48.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
