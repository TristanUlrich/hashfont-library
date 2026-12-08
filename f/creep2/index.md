# creep2

creep2 is a free monospace pixel font by Romeo Van Snick and Raymond W. Ko, 11 pixels tall. Besides Latin, it writes Greek, with 452 glyphs in its largest style. Measured on its pixels, it has stems 1 pixel thick, a bold weight and a wide width. It is released under the MIT license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Romeo Van Snick and Raymond W. Ko
- License: MIT (credit line: creep2 by Romeo Van Snick and Raymond W. Ko, MIT License), free for commercial use
- Height: 11 px; sharp at whole multiples (11, 22, 33, 44 px for creep2)
- Writes: Latin and Greek
- Web page: https://tristanulrich.github.io/hashfont-library/f/creep2/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/creep2

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 11 px | 452 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/creep2.ttf | https://tristanulrich.github.io/hashfont-library/files/creep2/creep2.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/creep2/creep2.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/creep2.zip

## Use it

On a website:

```css
@font-face { font-family: "creep2"; src: url("creep2.woff2") format("woff2"); }
.pixel { font-family: "creep2"; font-size: 22px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 11, 22 or 33.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
