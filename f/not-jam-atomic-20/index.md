# Not Jam Atomic 20

Not Jam Atomic 20 is a free proportional pixel font by Not Jam, 20 pixels tall. It draws 125 glyphs. Measured on its pixels, it has stems 4 pixels thick, a bold weight and a normal width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Not Jam
- License: CC0-1.0 (credit line: Not Jam Atomic 20 by Not Jam, CC0 1.0), free for commercial use
- Height: 20 px; sharp at whole multiples (20, 40, 60, 80 px for Not Jam Atomic 20)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/not-jam-atomic-20/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/not-jam-atomic-20

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 20 px | 125 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/not-jam-atomic-20.ttf | https://tristanulrich.github.io/hashfont-library/files/not-jam-atomic-20/not-jam-atomic-20.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/not-jam-atomic-20/not-jam-atomic-20.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/not-jam-atomic-20.zip

## Use it

On a website:

```css
@font-face { font-family: "Not Jam Atomic 20"; src: url("not-jam-atomic-20.woff2") format("woff2"); }
.pixel { font-family: "Not Jam Atomic 20"; font-size: 40px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 20, 40 or 60.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
