# Not Jam Play 19

Not Jam Play 19 is a free proportional pixel font by Not Jam, 19 pixels tall. It draws 124 glyphs. Measured on its pixels, it has stems 3 pixels thick, a regular weight and a normal width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Not Jam
- License: CC0-1.0 (credit line: Not Jam Play 19 by Not Jam, CC0 1.0), free for commercial use
- Height: 19 px; sharp at whole multiples (19, 38, 57, 76 px for Not Jam Play 19)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/not-jam-play-19/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/not-jam-play-19

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 19 px | 124 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/not-jam-play-19.ttf | https://tristanulrich.github.io/hashfont-library/files/not-jam-play-19/not-jam-play-19.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/not-jam-play-19/not-jam-play-19.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/not-jam-play-19.zip

## Use it

On a website:

```css
@font-face { font-family: "Not Jam Play 19"; src: url("not-jam-play-19.woff2") format("woff2"); }
.pixel { font-family: "Not Jam Play 19"; font-size: 38px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 19, 38 or 57.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
