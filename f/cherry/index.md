# Cherry

Cherry is a free monospace pixel font by turquoise-hexagon, in 4 styles, from 11 to 13 pixels tall. It draws 189 glyphs. Measured on its pixels, the 13 style has stems 1 pixel thick, a light weight and a normal width. It is released under the 0BSD license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: turquoise-hexagon
- License: 0BSD (credit line: Cherry 13 by turquoise-hexagon, Zero-Clause BSD License), free for commercial use
- Height: 11 to 13 px; sharp at whole multiples (13, 26, 39, 52 px for Cherry 13)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/cherry/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/cherry-13-r

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 11 | 11 px | 189 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/cherry-11-r.ttf | https://tristanulrich.github.io/hashfont-library/files/cherry-11-r/cherry-11-r.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/cherry-11-r/cherry-11-r.txt |
| 11 Bold | 11 px | 189 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/cherry-11-b.ttf | https://tristanulrich.github.io/hashfont-library/files/cherry-11-b/cherry-11-b.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/cherry-11-b/cherry-11-b.txt |
| 13 | 13 px | 189 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/cherry-13-r.ttf | https://tristanulrich.github.io/hashfont-library/files/cherry-13-r/cherry-13-r.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/cherry-13-r/cherry-13-r.txt |
| 13 Bold | 13 px | 189 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/cherry-13-b.ttf | https://tristanulrich.github.io/hashfont-library/files/cherry-13-b/cherry-13-b.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/cherry-13-b/cherry-13-b.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/cherry.zip

## Use it

On a website:

```css
@font-face { font-family: "Cherry"; src: url("cherry-13-r.woff2") format("woff2"); }
.pixel { font-family: "Cherry"; font-size: 26px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 13, 26 or 39.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
