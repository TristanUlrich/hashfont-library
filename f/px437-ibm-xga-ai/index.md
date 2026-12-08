# Px437 IBM XGA-AI

Px437 IBM XGA-AI is a free monospace pixel font by VileR (int10h.org), in 2 styles, from 15 to 23 pixels tall. It draws 254 glyphs. Measured on its pixels, the 7x15 style has stems 1 pixel thick, a light weight and a normal width. It is released under the CC-BY-SA-4.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font. It comes from Ultimate Oldschool PC Font Pack, by VileR, which recreates the text-mode fonts of old PCs from their ROMs.

- Author: VileR (int10h.org)
- License: CC-BY-SA-4.0 (credit line: Px437 IBM XGA-AI 7x15 by VileR (int10h.org), Creative Commons Attribution-ShareAlike 4.0, converted to the hashfont format), free for commercial use
- Height: 15 to 23 px; sharp at whole multiples (15, 30, 45, 60 px for Px437 IBM XGA-AI 7x15)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/px437-ibm-xga-ai/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/px437-ibm-xga-ai-7x15

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 7x15 | 15 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-ibm-xga-ai-7x15.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-ibm-xga-ai-7x15/px437-ibm-xga-ai-7x15.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-ibm-xga-ai-7x15/px437-ibm-xga-ai-7x15.txt |
| 12x23 | 23 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-ibm-xga-ai-12x23.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-ibm-xga-ai-12x23/px437-ibm-xga-ai-12x23.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-ibm-xga-ai-12x23/px437-ibm-xga-ai-12x23.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-ibm-xga-ai.zip

## Use it

On a website:

```css
@font-face { font-family: "Px437 IBM XGA-AI"; src: url("px437-ibm-xga-ai-7x15.woff2") format("woff2"); }
.pixel { font-family: "Px437 IBM XGA-AI"; font-size: 30px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 15, 30 or 45.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
