# Not Jam Faithless 9

Not Jam Faithless 9 is a free proportional pixel font by Not Jam, 9 pixels tall. It draws 103 glyphs. Measured on its pixels, it has stems 2 pixels thick, a bold weight and a normal width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Not Jam
- License: CC0-1.0 (credit line: Not Jam Faithless 9 by Not Jam, CC0 1.0), free for commercial use
- Height: 9 px; sharp at whole multiples (9, 18, 27, 36 px for Not Jam Faithless 9)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/not-jam-faithless-9/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/not-jam-faithless-9

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 9 px | 103 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/not-jam-faithless-9.ttf | https://tristanulrich.github.io/hashfont-library/files/not-jam-faithless-9/not-jam-faithless-9.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/not-jam-faithless-9/not-jam-faithless-9.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/not-jam-faithless-9.zip

## Use it

On a website:

```css
@font-face { font-family: "Not Jam Faithless 9"; src: url("not-jam-faithless-9.woff2") format("woff2"); }
.pixel { font-family: "Not Jam Faithless 9"; font-size: 18px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 9, 18 or 27.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
