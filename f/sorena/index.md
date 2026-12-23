# Sorena

Sorena is a free proportional pixel font by Mohammad Darvishi, 38 pixels tall. Besides Latin, it writes Arabic, with 458 glyphs in its largest style. Measured on its pixels, it has stems 2 pixels thick, a bold weight and a wide width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Mohammad Darvishi
- License: OFL-1.1 (credit line: Sorena by Mohammad Darvishi, SIL Open Font License 1.1), free for commercial use
- Height: 38 px; sharp at whole multiples (38, 76, 114, 152 px for Sorena)
- Writes: Latin and Arabic
- Web page: https://tristanulrich.github.io/hashfont-library/f/sorena/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/sorena

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 38 px | 458 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/sorena.ttf | https://tristanulrich.github.io/hashfont-library/files/sorena/sorena.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/sorena/sorena.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/sorena.zip

## Use it

On a website:

```css
@font-face { font-family: "Sorena"; src: url("sorena.woff2") format("woff2"); }
.pixel { font-family: "Sorena"; font-size: 76px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 38, 76 or 114.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
