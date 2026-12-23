# MatrixType Display

MatrixType Display is a free monospace pixel font by GGBotNet, 9 pixels tall. Besides Latin, it writes Arabic, with 279 glyphs in its largest style. Measured on its pixels, it has stems 1 pixel thick, a regular weight and a normal width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: GGBotNet
- License: CC0-1.0 (credit line: MatrixType Display Bold by GGBotNet, CC0 1.0), free for commercial use
- Height: 9 px; sharp at whole multiples (9, 18, 27, 36 px for MatrixType Display Bold)
- Writes: Latin and Arabic
- Web page: https://tristanulrich.github.io/hashfont-library/f/matrixtype-display/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/matrixtype-display-bold

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Bold | 9 px | 279 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/matrixtype-display-bold.ttf | https://tristanulrich.github.io/hashfont-library/files/matrixtype-display-bold/matrixtype-display-bold.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/matrixtype-display-bold/matrixtype-display-bold.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/matrixtype-display.zip

## Use it

On a website:

```css
@font-face { font-family: "MatrixType Display"; src: url("matrixtype-display-bold.woff2") format("woff2"); }
.pixel { font-family: "MatrixType Display"; font-size: 18px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 9, 18 or 27.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
