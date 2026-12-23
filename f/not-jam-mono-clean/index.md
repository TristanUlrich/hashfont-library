# Not Jam Mono Clean

Not Jam Mono Clean is a free monospace pixel font by Not Jam, in 2 styles, from 8 to 13 pixels tall. It draws 214 glyphs. Measured on its pixels, the 13 style has stems 2 pixels thick, a bold weight and a normal width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Not Jam
- License: CC0-1.0 (credit line: Not Jam Mono Clean 13 by Not Jam, CC0 1.0), free for commercial use
- Height: 8 to 13 px; sharp at whole multiples (13, 26, 39, 52 px for Not Jam Mono Clean 13)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/not-jam-mono-clean/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/not-jam-mono-clean-13

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 8 | 8 px | 214 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/not-jam-mono-clean-8.ttf | https://tristanulrich.github.io/hashfont-library/files/not-jam-mono-clean-8/not-jam-mono-clean-8.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/not-jam-mono-clean-8/not-jam-mono-clean-8.txt |
| 13 | 13 px | 125 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/not-jam-mono-clean-13.ttf | https://tristanulrich.github.io/hashfont-library/files/not-jam-mono-clean-13/not-jam-mono-clean-13.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/not-jam-mono-clean-13/not-jam-mono-clean-13.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/not-jam-mono-clean.zip

## Use it

On a website:

```css
@font-face { font-family: "Not Jam Mono Clean"; src: url("not-jam-mono-clean-13.woff2") format("woff2"); }
.pixel { font-family: "Not Jam Mono Clean"; font-size: 26px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 13, 26 or 39.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
