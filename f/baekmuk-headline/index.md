# Baekmuk Headline

Baekmuk Headline is a free proportional pixel font by Kim Jeong-Hwan, in 2 styles, from 17 to 25 pixels tall. Besides Latin, it writes Greek, Cyrillic, Japanese kana, Chinese characters and Korean, with 8,224 glyphs in its largest style. Measured on its pixels, the 16 px style has stems 1 pixel thick, a light weight and a condensed width. It is released under the Baekmuk license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Kim Jeong-Hwan
- License: Baekmuk license (credit line: Baekmuk Headline 16 by Kim Jeong-Hwan, Baekmuk license), free for commercial use
- Height: 17 to 25 px; sharp at whole multiples (17, 34, 51, 68 px for Baekmuk Headline 16)
- Writes: Latin, Greek, Cyrillic, Japanese kana, Chinese characters and Korean
- Web page: https://tristanulrich.github.io/hashfont-library/f/baekmuk-headline/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/baekmuk-headline-16

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 16 px | 17 px | 8224 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/baekmuk-headline-16.ttf | https://tristanulrich.github.io/hashfont-library/files/baekmuk-headline-16/baekmuk-headline-16.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/baekmuk-headline-16/baekmuk-headline-16.txt |
| 24 px | 25 px | 8224 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/baekmuk-headline-24.ttf | https://tristanulrich.github.io/hashfont-library/files/baekmuk-headline-24/baekmuk-headline-24.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/baekmuk-headline-24/baekmuk-headline-24.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/baekmuk-headline.zip

## Use it

On a website:

```css
@font-face { font-family: "Baekmuk Headline"; src: url("baekmuk-headline-16.woff2") format("woff2"); }
.pixel { font-family: "Baekmuk Headline"; font-size: 34px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 17, 34 or 51.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
