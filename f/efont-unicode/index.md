# Efont Unicode

Efont Unicode is a free monospace pixel font by The Electronic Font Open Laboratory (/efont/), in 3 styles, from 12 to 16 pixels tall. Besides Latin, it writes Greek, Cyrillic, Armenian, Georgian, Hebrew, Arabic, Devanagari, Thai, Japanese kana, Chinese characters and Korean, with 24,578 glyphs in its largest style. Measured on its pixels, the 14 px style has stems 1 pixel thick, a light weight and a normal width. It is released under the BSD-3-Clause license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: The Electronic Font Open Laboratory (/efont/)
- License: BSD-3-Clause (credit line: Efont Unicode 14 by The Electronic Font Open Laboratory (/efont/), BSD-3-Clause), free for commercial use
- Height: 12 to 16 px; sharp at whole multiples (14, 28, 42, 56 px for Efont Unicode 14)
- Writes: Latin, Latin Extended, Greek, Cyrillic, Armenian, Georgian, Hebrew, Arabic, Devanagari, Thai, Japanese kana, Chinese characters and Korean
- Web page: https://tristanulrich.github.io/hashfont-library/f/efont-unicode/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/efont-unicode-14

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 12 px | 12 px | 15116 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/efont-unicode-12.ttf | https://tristanulrich.github.io/hashfont-library/files/efont-unicode-12/efont-unicode-12.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/efont-unicode-12/efont-unicode-12.txt |
| 14 px | 14 px | 15430 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/efont-unicode-14.ttf | https://tristanulrich.github.io/hashfont-library/files/efont-unicode-14/efont-unicode-14.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/efont-unicode-14/efont-unicode-14.txt |
| 16 px | 16 px | 24578 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/efont-unicode-16.ttf | https://tristanulrich.github.io/hashfont-library/files/efont-unicode-16/efont-unicode-16.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/efont-unicode-16/efont-unicode-16.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/efont-unicode.zip

## Use it

On a website:

```css
@font-face { font-family: "Efont Unicode"; src: url("efont-unicode-14.woff2") format("woff2"); }
.pixel { font-family: "Efont Unicode"; font-size: 28px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 14, 28 or 42.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
