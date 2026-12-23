# BESCII

BESCII is a free monospace pixel font by Damian Vila, 8 pixels tall. Besides Latin, it writes Greek, Cyrillic, Hebrew and Japanese kana, with 751 glyphs in its largest style. Measured on its pixels, it has stems 2 pixels thick, a bold weight and a wide width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Damian Vila
- License: CC0-1.0 (credit line: BESCII by Damian Vila, CC0 1.0), free for commercial use
- Height: 8 px; sharp at whole multiples (8, 16, 24, 32 px for BESCII)
- Writes: Latin, Greek, Cyrillic, Hebrew and Japanese kana
- Web page: https://tristanulrich.github.io/hashfont-library/f/bescii/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/bescii

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 8 px | 751 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/bescii.ttf | https://tristanulrich.github.io/hashfont-library/files/bescii/bescii.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/bescii/bescii.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/bescii.zip

## Use it

On a website:

```css
@font-face { font-family: "BESCII"; src: url("bescii.woff2") format("woff2"); }
.pixel { font-family: "BESCII"; font-size: 16px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 8, 16 or 24.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
