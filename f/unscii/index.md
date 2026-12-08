# Unscii

Unscii is a free monospace pixel font by viznut, in 7 styles, from 8 to 16 pixels tall. Besides Latin, it writes Greek, Cyrillic and Hebrew, with 2,137 glyphs in its largest style. Measured on its pixels, the 16 style has stems 2 pixels thick, a regular weight and a condensed width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: viznut
- License: CC0-1.0 (credit line: Unscii 16 by viznut, CC0 1.0), free for commercial use
- Height: 8 to 16 px; sharp at whole multiples (16, 32, 48, 64 px for Unscii 16)
- Writes: Latin, Latin Extended, Greek, Cyrillic and Hebrew
- Web page: https://tristanulrich.github.io/hashfont-library/f/unscii/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/unscii-16

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 8 | 8 px | 2114 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/unscii-8.ttf | https://tristanulrich.github.io/hashfont-library/files/unscii-8/unscii-8.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/unscii-8/unscii-8.txt |
| 8 Alt | 8 px | 2114 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/unscii-8-alt.ttf | https://tristanulrich.github.io/hashfont-library/files/unscii-8-alt/unscii-8-alt.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/unscii-8-alt/unscii-8-alt.txt |
| 8 Fantasy | 8 px | 2114 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/unscii-8-fantasy.ttf | https://tristanulrich.github.io/hashfont-library/files/unscii-8-fantasy/unscii-8-fantasy.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/unscii-8-fantasy/unscii-8-fantasy.txt |
| 8 MCR | 8 px | 2114 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/unscii-8-mcr.ttf | https://tristanulrich.github.io/hashfont-library/files/unscii-8-mcr/unscii-8-mcr.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/unscii-8-mcr/unscii-8-mcr.txt |
| 8 Thin | 8 px | 2114 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/unscii-8-thin.ttf | https://tristanulrich.github.io/hashfont-library/files/unscii-8-thin/unscii-8-thin.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/unscii-8-thin/unscii-8-thin.txt |
| 16 | 16 px | 2137 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/unscii-16.ttf | https://tristanulrich.github.io/hashfont-library/files/unscii-16/unscii-16.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/unscii-16/unscii-16.txt |
| 8 Tall | 16 px | 2114 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/unscii-8-tall.ttf | https://tristanulrich.github.io/hashfont-library/files/unscii-8-tall/unscii-8-tall.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/unscii-8-tall/unscii-8-tall.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/unscii.zip

## Use it

On a website:

```css
@font-face { font-family: "Unscii"; src: url("unscii-16.woff2") format("woff2"); }
.pixel { font-family: "Unscii"; font-size: 32px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 16, 32 or 48.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
