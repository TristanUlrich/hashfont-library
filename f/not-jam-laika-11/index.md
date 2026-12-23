# Not Jam Laika 11

Not Jam Laika 11 is a free proportional pixel font by Not Jam, 11 pixels tall. It draws 125 glyphs. Measured on its pixels, it has stems 3 pixels thick, a heavy weight and a normal width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Not Jam
- License: CC0-1.0 (credit line: Not Jam Laika 11 by Not Jam, CC0 1.0), free for commercial use
- Height: 11 px; sharp at whole multiples (11, 22, 33, 44 px for Not Jam Laika 11)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/not-jam-laika-11/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/not-jam-laika-11

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 11 px | 125 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/not-jam-laika-11.ttf | https://tristanulrich.github.io/hashfont-library/files/not-jam-laika-11/not-jam-laika-11.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/not-jam-laika-11/not-jam-laika-11.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/not-jam-laika-11.zip

## Use it

On a website:

```css
@font-face { font-family: "Not Jam Laika 11"; src: url("not-jam-laika-11.woff2") format("woff2"); }
.pixel { font-family: "Not Jam Laika 11"; font-size: 22px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 11, 22 or 33.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
