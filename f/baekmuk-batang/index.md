# Baekmuk Batang

Baekmuk Batang is a free proportional pixel font by Kim Jeong-Hwan, in 3 styles, from 14 to 24 pixels tall. Besides Latin, it writes Greek, Cyrillic, Japanese kana, Chinese characters and Korean, with 8,224 glyphs in its largest style. Measured on its pixels, the 12 px style has stems 1 pixel thick, a regular weight and a condensed width. It is released under the Baekmuk license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Kim Jeong-Hwan
- License: Baekmuk license (credit line: Baekmuk Batang 12 by Kim Jeong-Hwan, Baekmuk license), free for commercial use
- Height: 14 to 24 px; sharp at whole multiples (14, 28, 42, 56 px for Baekmuk Batang 12)
- Writes: Latin, Greek, Cyrillic, Japanese kana, Chinese characters and Korean
- Web page: https://tristanulrich.github.io/hashfont-library/f/baekmuk-batang/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/baekmuk-batang-12

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 12 px | 14 px | 8224 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/baekmuk-batang-12.ttf | https://tristanulrich.github.io/hashfont-library/files/baekmuk-batang-12/baekmuk-batang-12.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/baekmuk-batang-12/baekmuk-batang-12.txt |
| 16 px | 18 px | 8224 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/baekmuk-batang-16.ttf | https://tristanulrich.github.io/hashfont-library/files/baekmuk-batang-16/baekmuk-batang-16.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/baekmuk-batang-16/baekmuk-batang-16.txt |
| 24 px | 24 px | 8224 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/baekmuk-batang-24.ttf | https://tristanulrich.github.io/hashfont-library/files/baekmuk-batang-24/baekmuk-batang-24.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/baekmuk-batang-24/baekmuk-batang-24.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/baekmuk-batang.zip

## Use it

On a website:

```css
@font-face { font-family: "Baekmuk Batang"; src: url("baekmuk-batang-12.woff2") format("woff2"); }
.pixel { font-family: "Baekmuk Batang"; font-size: 28px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 14, 28 or 42.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
