# Not Jam Mono Casual 10

Not Jam Mono Casual 10 is a free monospace pixel font by Not Jam, 10 pixels tall. It draws 125 glyphs. Measured on its pixels, it has stems 1 pixel thick, a regular weight and a wide width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Not Jam
- License: CC0-1.0 (credit line: Not Jam Mono Casual 10 by Not Jam, CC0 1.0), free for commercial use
- Height: 10 px; sharp at whole multiples (10, 20, 30, 40 px for Not Jam Mono Casual 10)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/not-jam-mono-casual-10/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/not-jam-mono-casual-10

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 10 px | 125 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/not-jam-mono-casual-10.ttf | https://tristanulrich.github.io/hashfont-library/files/not-jam-mono-casual-10/not-jam-mono-casual-10.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/not-jam-mono-casual-10/not-jam-mono-casual-10.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/not-jam-mono-casual-10.zip

## Use it

On a website:

```css
@font-face { font-family: "Not Jam Mono Casual 10"; src: url("not-jam-mono-casual-10.woff2") format("woff2"); }
.pixel { font-family: "Not Jam Mono Casual 10"; font-size: 20px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 10, 20 or 30.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
