# k12x8

k12x8 is a free monospace pixel font by Num Kadoma, 8 pixels tall. Besides Latin, it writes Greek, Cyrillic, Japanese kana and Chinese characters, with 3,779 glyphs in its largest style. Measured on its pixels, it has stems 1 pixel thick, a regular weight and a normal width. It is released under the Kadoma license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Num Kadoma
- License: Kadoma license (credit line: k12x8 by Num Kadoma, Kadoma license), free for commercial use
- Height: 8 px; sharp at whole multiples (8, 16, 24, 32 px for k12x8)
- Writes: Latin, Greek, Cyrillic, Japanese kana and Chinese characters
- Web page: https://tristanulrich.github.io/hashfont-library/f/k12x8/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/k12x8

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 8 px | 3779 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/k12x8.ttf | https://tristanulrich.github.io/hashfont-library/files/k12x8/k12x8.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/k12x8/k12x8.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/k12x8.zip

## Use it

On a website:

```css
@font-face { font-family: "k12x8"; src: url("k12x8.woff2") format("woff2"); }
.pixel { font-family: "k12x8"; font-size: 16px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 8, 16 or 24.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
