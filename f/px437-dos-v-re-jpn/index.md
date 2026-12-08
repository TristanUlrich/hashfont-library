# Px437 DOS-V re JPN

Px437 DOS-V re JPN is a free monospace pixel font by VileR (int10h.org), in 5 styles, from 12 to 30 pixels tall. It draws 254 glyphs. Measured on its pixels, the 12 style has stems 1 pixel thick, a light weight and a condensed width. It is released under the CC-BY-SA-4.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font. It comes from Ultimate Oldschool PC Font Pack, by VileR, which recreates the text-mode fonts of old PCs from their ROMs.

- Author: VileR (int10h.org)
- License: CC-BY-SA-4.0 (credit line: Px437 DOS-V re JPN12 by VileR (int10h.org), Creative Commons Attribution-ShareAlike 4.0, converted to the hashfont format), free for commercial use
- Height: 12 to 30 px; sharp at whole multiples (12, 24, 36, 48 px for Px437 DOS-V re JPN12)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/px437-dos-v-re-jpn/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/px437-dos-v-re-jpn12

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 12 | 12 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-dos-v-re-jpn12.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-dos-v-re-jpn12/px437-dos-v-re-jpn12.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-dos-v-re-jpn12/px437-dos-v-re-jpn12.txt |
| 16 | 16 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-dos-v-re-jpn16.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-dos-v-re-jpn16/px437-dos-v-re-jpn16.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-dos-v-re-jpn16/px437-dos-v-re-jpn16.txt |
| 19 | 19 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-dos-v-re-jpn19.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-dos-v-re-jpn19/px437-dos-v-re-jpn19.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-dos-v-re-jpn19/px437-dos-v-re-jpn19.txt |
| 24 | 24 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-dos-v-re-jpn24.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-dos-v-re-jpn24/px437-dos-v-re-jpn24.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-dos-v-re-jpn24/px437-dos-v-re-jpn24.txt |
| 30 | 30 px | 254 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-dos-v-re-jpn30.ttf | https://tristanulrich.github.io/hashfont-library/files/px437-dos-v-re-jpn30/px437-dos-v-re-jpn30.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/px437-dos-v-re-jpn30/px437-dos-v-re-jpn30.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/px437-dos-v-re-jpn.zip

## Use it

On a website:

```css
@font-face { font-family: "Px437 DOS-V re JPN"; src: url("px437-dos-v-re-jpn12.woff2") format("woff2"); }
.pixel { font-family: "Px437 DOS-V re JPN"; font-size: 24px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 12, 24 or 36.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
