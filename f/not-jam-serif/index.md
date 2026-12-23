# Not Jam Serif

Not Jam Serif is a free proportional pixel font by Not Jam, in 2 styles, from 11 to 12 pixels tall. It draws 125 glyphs. Measured on its pixels, the 12 style has stems 2 pixels thick, a bold weight and a normal width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Not Jam
- License: CC0-1.0 (credit line: Not Jam Serif 12 by Not Jam, CC0 1.0), free for commercial use
- Height: 11 to 12 px; sharp at whole multiples (12, 24, 36, 48 px for Not Jam Serif 12)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/not-jam-serif/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/not-jam-serif-12

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 11 | 11 px | 100 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/not-jam-serif-11.ttf | https://tristanulrich.github.io/hashfont-library/files/not-jam-serif-11/not-jam-serif-11.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/not-jam-serif-11/not-jam-serif-11.txt |
| 12 | 12 px | 125 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/not-jam-serif-12.ttf | https://tristanulrich.github.io/hashfont-library/files/not-jam-serif-12/not-jam-serif-12.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/not-jam-serif-12/not-jam-serif-12.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/not-jam-serif.zip

## Use it

On a website:

```css
@font-face { font-family: "Not Jam Serif"; src: url("not-jam-serif-12.woff2") format("woff2"); }
.pixel { font-family: "Not Jam Serif"; font-size: 24px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 12, 24 or 36.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
