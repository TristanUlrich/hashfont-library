# Not Jam Giant UI 22

Not Jam Giant UI 22 is a free monospace pixel font by Not Jam, 22 pixels tall. It draws 125 glyphs. Measured on its pixels, it has stems 4 pixels thick, a bold weight and a normal width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Not Jam
- License: CC0-1.0 (credit line: Not Jam Giant UI 22 by Not Jam, CC0 1.0), free for commercial use
- Height: 22 px; sharp at whole multiples (22, 44, 66, 88 px for Not Jam Giant UI 22)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/not-jam-giant-ui-22/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/not-jam-giant-ui-22

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 22 px | 125 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/not-jam-giant-ui-22.ttf | https://tristanulrich.github.io/hashfont-library/files/not-jam-giant-ui-22/not-jam-giant-ui-22.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/not-jam-giant-ui-22/not-jam-giant-ui-22.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/not-jam-giant-ui-22.zip

## Use it

On a website:

```css
@font-face { font-family: "Not Jam Giant UI 22"; src: url("not-jam-giant-ui-22.woff2") format("woff2"); }
.pixel { font-family: "Not Jam Giant UI 22"; font-size: 44px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 22, 44 or 66.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
