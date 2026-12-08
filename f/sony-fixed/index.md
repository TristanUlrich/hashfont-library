# Sony Fixed

Sony Fixed is a free monospace pixel font by Sony Corporation, in 4 styles, from 16 to 24 pixels tall. It draws 189 glyphs. Measured on its pixels, the 8x16 style has stems 1 pixel thick, a light weight and a condensed width. It is released under the HPND license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Sony Corporation
- License: HPND (credit line: Sony Fixed 8x16 by Sony Corporation, HPND), free for commercial use
- Height: 16 to 24 px; sharp at whole multiples (16, 32, 48, 64 px for Sony Fixed 8x16)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/sony-fixed/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/sony-fixed-8x16

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 8x16 | 16 px | 189 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/sony-fixed-8x16.ttf | https://tristanulrich.github.io/hashfont-library/files/sony-fixed-8x16/sony-fixed-8x16.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/sony-fixed-8x16/sony-fixed-8x16.txt |
| 8x16 Kana | 16 px | 157 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/sony-fixed-8x16-kana.ttf | https://tristanulrich.github.io/hashfont-library/files/sony-fixed-8x16-kana/sony-fixed-8x16-kana.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/sony-fixed-8x16-kana/sony-fixed-8x16-kana.txt |
| 12x24 | 24 px | 189 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/sony-fixed-12x24.ttf | https://tristanulrich.github.io/hashfont-library/files/sony-fixed-12x24/sony-fixed-12x24.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/sony-fixed-12x24/sony-fixed-12x24.txt |
| 12x24 Kana | 24 px | 157 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/sony-fixed-12x24-kana.ttf | https://tristanulrich.github.io/hashfont-library/files/sony-fixed-12x24-kana/sony-fixed-12x24-kana.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/sony-fixed-12x24-kana/sony-fixed-12x24-kana.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/sony-fixed.zip

## Use it

On a website:

```css
@font-face { font-family: "Sony Fixed"; src: url("sony-fixed-8x16.woff2") format("woff2"); }
.pixel { font-family: "Sony Fixed"; font-size: 32px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 16, 32 or 48.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
