# Arabixel

Arabixel is a free proportional pixel font by ArabianDev, in 3 styles, from 17 to 27 pixels tall. Besides Latin, it writes Arabic, with 240 glyphs in its largest style. Measured on its pixels, the Basic style has stems 1 pixel thick, a light weight and a condensed width. It is released under the CC-BY-4.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: ArabianDev
- License: CC-BY-4.0 (credit line: Arabixel Basic by ArabianDev, Creative Commons Attribution 4.0, converted to the hashfont format), free for commercial use
- Height: 17 to 27 px; sharp at whole multiples (17, 34, 51, 68 px for Arabixel Basic)
- Writes: Latin and Arabic
- Web page: https://tristanulrich.github.io/hashfont-library/f/arabixel/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/arabixel-basic

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Basic | 17 px | 240 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/arabixel-basic.ttf | https://tristanulrich.github.io/hashfont-library/files/arabixel-basic/arabixel-basic.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/arabixel-basic/arabixel-basic.txt |
| Antique | 20 px | 226 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/arabixel-antique.ttf | https://tristanulrich.github.io/hashfont-library/files/arabixel-antique/arabixel-antique.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/arabixel-antique/arabixel-antique.txt |
| Adventure | 27 px | 225 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/arabixel-adventure.ttf | https://tristanulrich.github.io/hashfont-library/files/arabixel-adventure/arabixel-adventure.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/arabixel-adventure/arabixel-adventure.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/arabixel.zip

## Use it

On a website:

```css
@font-face { font-family: "Arabixel"; src: url("arabixel-basic.woff2") format("woff2"); }
.pixel { font-family: "Arabixel"; font-size: 34px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 17, 34 or 51.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
