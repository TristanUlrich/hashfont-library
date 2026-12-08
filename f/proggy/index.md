# Proggy

Proggy is a free monospace pixel font by Tristan Grimmer, in 4 styles, from 10 to 14 pixels tall. It draws 190 glyphs, enough for French, German, Spanish and Portuguese. Measured on its pixels, the Clean style has stems 1 pixel thick, a regular weight and a normal width. It is released under the MIT license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Tristan Grimmer
- License: MIT (credit line: Proggy Clean by Tristan Grimmer, MIT License), free for commercial use
- Height: 10 to 14 px; sharp at whole multiples (14, 28, 42, 56 px for Proggy Clean)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/proggy/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/proggy-clean

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Small | 10 px | 190 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/proggy-small.ttf | https://tristanulrich.github.io/hashfont-library/files/proggy-small/proggy-small.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/proggy-small/proggy-small.txt |
| Tiny | 10 px | 190 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/proggy-tiny.ttf | https://tristanulrich.github.io/hashfont-library/files/proggy-tiny/proggy-tiny.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/proggy-tiny/proggy-tiny.txt |
| Square | 11 px | 190 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/proggy-square.ttf | https://tristanulrich.github.io/hashfont-library/files/proggy-square/proggy-square.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/proggy-square/proggy-square.txt |
| Clean | 14 px | 190 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/proggy-clean.ttf | https://tristanulrich.github.io/hashfont-library/files/proggy-clean/proggy-clean.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/proggy-clean/proggy-clean.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/proggy.zip

## Use it

On a website:

```css
@font-face { font-family: "Proggy"; src: url("proggy-clean.woff2") format("woff2"); }
.pixel { font-family: "Proggy"; font-size: 28px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 14, 28 or 42.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
