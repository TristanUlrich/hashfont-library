# Monogram

Monogram is a free monospace pixel font by Vinícius Menézio, 13 pixels tall. It draws 105 glyphs. Measured on its pixels, it has stems 1 pixel thick, a regular weight and a normal width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Vinícius Menézio
- License: CC0-1.0 (credit line: Monogram by Vinícius Menézio, CC0 1.0), free for commercial use
- Height: 13 px; sharp at whole multiples (13, 26, 39, 52 px for Monogram)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/monogram/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/monogram

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 13 px | 105 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/monogram.ttf | https://tristanulrich.github.io/hashfont-library/files/monogram/monogram.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/monogram/monogram.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/monogram.zip

## Use it

On a website:

```css
@font-face { font-family: "Monogram"; src: url("monogram.woff2") format("woff2"); }
.pixel { font-family: "Monogram"; font-size: 26px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 13, 26 or 39.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
