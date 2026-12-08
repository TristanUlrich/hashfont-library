# Px437 Philips YES

Px437 Philips YES is a free monospace pixel font by VileR (int10h.org), in 2 styles, 10 pixels tall. It draws 254 glyphs. Measured on its pixels, the G style has stems 1 pixel thick, a regular weight and a wide width. It is released under the CC-BY-SA-4.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font. It comes from Ultimate Oldschool PC Font Pack, by VileR, which recreates the text-mode fonts of old PCs from their ROMs.

- Author: VileR (int10h.org)
- License: CC-BY-SA-4.0 (credit line: Px437 Philips YES G by VileR (int10h.org), Creative Commons Attribution-ShareAlike 4.0, converted to the hashfont format), free for commercial use
- Height: 10 px; sharp at whole multiples (10, 20, 30, 40 px for Px437 Philips YES G)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/px437-philips-yes/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/px437-philips-yes-g

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| G | 10 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-philips-yes-g.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-philips-yes-g/px437-philips-yes-g.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-philips-yes-g/px437-philips-yes-g.txt |
| T | 10 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-philips-yes-t.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-philips-yes-t/px437-philips-yes-t.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-philips-yes-t/px437-philips-yes-t.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-philips-yes.zip

## Use it

On a website:

```css
@font-face { font-family: "Px437 Philips YES"; src: url("px437-philips-yes-g.woff2") format("woff2"); }
.pixel { font-family: "Px437 Philips YES"; font-size: 20px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 10, 20 or 30.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
