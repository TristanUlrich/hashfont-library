# Kiosk

Kiosk is a free proportional pixel font by scott0107000, in 3 styles, from 14 to 16 pixels tall, based on Boutique Bitmap 7x7 by scott0107000. Besides Latin, it writes Greek, Cyrillic, Japanese kana and Chinese characters, with 14,856 glyphs in its largest style. Measured on its pixels, the 7x7 style has stems 1 pixel thick, a regular weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: scott0107000
- License: OFL-1.1 (credit line: Kiosk 7x7 by scott0107000, based on Boutique Bitmap 7x7, SIL Open Font License 1.1), free for commercial use
- Height: 14 to 16 px; sharp at whole multiples (14, 28, 42, 56 px for Kiosk 7x7)
- Writes: Latin, Latin Extended, Greek, Cyrillic, Japanese kana and Chinese characters
- Web page: https://tristanulrich.github.io/hashfont-library/f/kiosk/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/kiosk-7x7

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 7x7 | 14 px | 14856 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/kiosk-7x7.ttf | https://tristanulrich.github.io/hashfont-library/files/kiosk-7x7/kiosk-7x7.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/kiosk-7x7/kiosk-7x7.txt |
| 9x9 | 16 px | 12499 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/kiosk-9x9.ttf | https://tristanulrich.github.io/hashfont-library/files/kiosk-9x9/kiosk-9x9.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/kiosk-9x9/kiosk-9x9.txt |
| 9x9 Bold | 16 px | 12499 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/kiosk-9x9-bold.ttf | https://tristanulrich.github.io/hashfont-library/files/kiosk-9x9-bold/kiosk-9x9-bold.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/kiosk-9x9-bold/kiosk-9x9-bold.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/kiosk.zip

## Use it

On a website:

```css
@font-face { font-family: "Kiosk"; src: url("kiosk-7x7.woff2") format("woff2"); }
.pixel { font-family: "Kiosk"; font-size: 28px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 14, 28 or 42.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
