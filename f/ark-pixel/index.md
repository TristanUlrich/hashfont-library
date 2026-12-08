# Ark Pixel

Ark Pixel is a free monospace and proportional pixel font by TakWolf, in 4 styles, from 10 to 16 pixels tall. Besides Latin, it writes Greek, Cyrillic, Japanese kana and Chinese characters, with 24,167 glyphs in its largest style. Measured on its pixels, the 10 px Proportional style has stems 1 pixel thick, a regular weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: TakWolf
- License: OFL-1.1 (credit line: Ark Pixel 10 Proportional by TakWolf, SIL Open Font License 1.1), free for commercial use
- Height: 10 to 16 px; sharp at whole multiples (14, 28, 42, 56 px for Ark Pixel 10 Proportional)
- Writes: Latin, Latin Extended, Greek, Cyrillic, Japanese kana and Chinese characters
- Web page: https://tristanulrich.github.io/hashfont-library/f/ark-pixel/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/ark-pixel-10-proportional

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 10 px | 10 px | 3643 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/ark-pixel-10.ttf | https://tristanulrich.github.io/hashfont-library/files/ark-pixel-10/ark-pixel-10.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/ark-pixel-10/ark-pixel-10.txt |
| 12 px | 12 px | 23893 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/ark-pixel-12.ttf | https://tristanulrich.github.io/hashfont-library/files/ark-pixel-12/ark-pixel-12.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/ark-pixel-12/ark-pixel-12.txt |
| 10 px Proportional | 14 px | 4167 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/ark-pixel-10-proportional.ttf | https://tristanulrich.github.io/hashfont-library/files/ark-pixel-10-proportional/ark-pixel-10-proportional.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/ark-pixel-10-proportional/ark-pixel-10-proportional.txt |
| 12 px Proportional | 16 px | 24167 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/ark-pixel-12-proportional.ttf | https://tristanulrich.github.io/hashfont-library/files/ark-pixel-12-proportional/ark-pixel-12-proportional.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/ark-pixel-12-proportional/ark-pixel-12-proportional.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/ark-pixel.zip

## Use it

On a website:

```css
@font-face { font-family: "Ark Pixel"; src: url("ark-pixel-10-proportional.woff2") format("woff2"); }
.pixel { font-family: "Ark Pixel"; font-size: 28px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 14, 28 or 42.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
