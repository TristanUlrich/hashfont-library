# ClearlyU

ClearlyU is a free proportional pixel font by Mark Leisher, Computing Research Lab, NMSU, in 4 styles, from 15 to 29 pixels tall. Besides Latin, it writes Greek, Cyrillic, Armenian, Georgian, Hebrew, Arabic, Devanagari, Thai and Korean, with 8,053 glyphs in its largest style. Measured on its pixels, the 12 style has stems 1 pixel thick, a light weight and a normal width. It is released under the MIT license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Mark Leisher, Computing Research Lab, NMSU
- License: MIT (credit line: ClearlyU 12 by Mark Leisher, Computing Research Lab, NMSU, MIT License), free for commercial use
- Height: 15 to 29 px; sharp at whole multiples (29, 58, 87, 116 px for ClearlyU 12)
- Writes: Latin, Latin Extended, Greek, Cyrillic, Armenian, Georgian, Hebrew, Arabic, Devanagari, Thai and Korean
- Web page: https://tristanulrich.github.io/hashfont-library/f/clearlyu/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/clearlyu-12

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 12 Devanagari | 15 px | 1 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/clearlyu-12-devanagari.ttf | https://tristanulrich.github.io/hashfont-library/files/clearlyu-12-devanagari/clearlyu-12-devanagari.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/clearlyu-12-devanagari/clearlyu-12-devanagari.txt |
| 12 Alt | 18 px | 655 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/clearlyu-12-alt.ttf | https://tristanulrich.github.io/hashfont-library/files/clearlyu-12-alt/clearlyu-12-alt.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/clearlyu-12-alt/clearlyu-12-alt.txt |
| 12 Arabic | 26 px | 1 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/clearlyu-12-arabic.ttf | https://tristanulrich.github.io/hashfont-library/files/clearlyu-12-arabic/clearlyu-12-arabic.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/clearlyu-12-arabic/clearlyu-12-arabic.txt |
| 12 | 29 px | 8053 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/clearlyu-12.ttf | https://tristanulrich.github.io/hashfont-library/files/clearlyu-12/clearlyu-12.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/clearlyu-12/clearlyu-12.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/clearlyu.zip

## Use it

On a website:

```css
@font-face { font-family: "ClearlyU"; src: url("clearlyu-12.woff2") format("woff2"); }
.pixel { font-family: "ClearlyU"; font-size: 58px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 29, 58 or 87.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
