# Not Jam Mono Crooked 8

Not Jam Mono Crooked 8 is a free monospace pixel font by Not Jam, 8 pixels tall. Besides Latin, it writes Cyrillic, with 736 glyphs in its largest style. Measured on its pixels, it has stems 2 pixels thick, a bold weight and a wide width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Not Jam
- License: CC0-1.0 (credit line: Not Jam Mono Crooked 8 by Not Jam, CC0 1.0), free for commercial use
- Height: 8 px; sharp at whole multiples (8, 16, 24, 32 px for Not Jam Mono Crooked 8)
- Writes: Latin, Latin Extended and Cyrillic
- Web page: https://tristanulrich.github.io/hashfont-library/f/not-jam-mono-crooked-8/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/not-jam-mono-crooked-8

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 8 px | 736 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/not-jam-mono-crooked-8.ttf | https://tristanulrich.github.io/hashfont-library/files/not-jam-mono-crooked-8/not-jam-mono-crooked-8.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/not-jam-mono-crooked-8/not-jam-mono-crooked-8.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/not-jam-mono-crooked-8.zip

## Use it

On a website:

```css
@font-face { font-family: "Not Jam Mono Crooked 8"; src: url("not-jam-mono-crooked-8.woff2") format("woff2"); }
.pixel { font-family: "Not Jam Mono Crooked 8"; font-size: 16px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 8, 16 or 24.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
