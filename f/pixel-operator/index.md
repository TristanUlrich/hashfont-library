# Pixel Operator

Pixel Operator is a free proportional pixel font by Jayvee Enaguas, in 9 styles, from 8 to 17 pixels tall. It draws 237 glyphs, enough for French, German, Spanish and Portuguese. Measured on its pixels, the 16 px style has stems 1 pixel thick, a light weight and a normal width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Jayvee Enaguas
- License: CC0-1.0 (credit line: Pixel Operator 16 px by Jayvee Enaguas, CC0 1.0), free for commercial use
- Height: 8 to 17 px; sharp at whole multiples (16, 32, 48, 64 px for Pixel Operator 16 px)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/pixel-operator/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/pixel-operator-16

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 8 px | 8 px | 237 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pixel-operator-8.ttf | https://tristanulrich.github.io/hashfont-library/files/pixel-operator-8/pixel-operator-8.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pixel-operator-8/pixel-operator-8.txt |
| HB 8 px | 8 px | 237 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pixel-operator-hb-8.ttf | https://tristanulrich.github.io/hashfont-library/files/pixel-operator-hb-8/pixel-operator-hb-8.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pixel-operator-hb-8/pixel-operator-hb-8.txt |
| 8 px Bold | 8 px | 237 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pixel-operator-8-bold.ttf | https://tristanulrich.github.io/hashfont-library/files/pixel-operator-8-bold/pixel-operator-8-bold.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pixel-operator-8-bold/pixel-operator-8-bold.txt |
| 16 px | 16 px | 237 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pixel-operator-16.ttf | https://tristanulrich.github.io/hashfont-library/files/pixel-operator-16/pixel-operator-16.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pixel-operator-16/pixel-operator-16.txt |
| HB SC 16 px | 16 px | 237 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pixel-operator-hb-sc-16.ttf | https://tristanulrich.github.io/hashfont-library/files/pixel-operator-hb-sc-16/pixel-operator-hb-sc-16.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pixel-operator-hb-sc-16/pixel-operator-hb-sc-16.txt |
| SC 16 px | 16 px | 237 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pixel-operator-sc-16.ttf | https://tristanulrich.github.io/hashfont-library/files/pixel-operator-sc-16/pixel-operator-sc-16.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pixel-operator-sc-16/pixel-operator-sc-16.txt |
| 16 px Bold | 16 px | 237 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pixel-operator-16-bold.ttf | https://tristanulrich.github.io/hashfont-library/files/pixel-operator-16-bold/pixel-operator-16-bold.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pixel-operator-16-bold/pixel-operator-16-bold.txt |
| SC 16 px Bold | 16 px | 237 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pixel-operator-sc-16-bold.ttf | https://tristanulrich.github.io/hashfont-library/files/pixel-operator-sc-16-bold/pixel-operator-sc-16-bold.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pixel-operator-sc-16-bold/pixel-operator-sc-16-bold.txt |
| HB 16 px | 17 px | 237 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pixel-operator-hb-16.ttf | https://tristanulrich.github.io/hashfont-library/files/pixel-operator-hb-16/pixel-operator-hb-16.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pixel-operator-hb-16/pixel-operator-hb-16.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pixel-operator.zip

## Use it

On a website:

```css
@font-face { font-family: "Pixel Operator"; src: url("pixel-operator-16.woff2") format("woff2"); }
.pixel { font-family: "Pixel Operator"; font-size: 32px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 16, 32 or 48.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
