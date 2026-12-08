# Gohufont

Gohufont is a free monospace pixel font by Hugo Chargois, in 4 styles, from 11 to 14 pixels tall. It draws 189 glyphs. Measured on its pixels, the 14 style has stems 1 pixel thick, a light weight and a normal width. It is released under the WTFPL license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Hugo Chargois
- License: WTFPL (credit line: Gohufont 14 by Hugo Chargois, WTFPL), free for commercial use
- Height: 11 to 14 px; sharp at whole multiples (14, 28, 42, 56 px for Gohufont 14)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/gohufont/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/gohufont-14

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 11 | 11 px | 189 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/gohufont-11.ttf | https://tristanulrich.github.io/hashfont-library/files/gohufont-11/gohufont-11.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/gohufont-11/gohufont-11.txt |
| 11 Bold | 11 px | 189 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/gohufont-11b.ttf | https://tristanulrich.github.io/hashfont-library/files/gohufont-11b/gohufont-11b.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/gohufont-11b/gohufont-11b.txt |
| 14 | 14 px | 189 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/gohufont-14.ttf | https://tristanulrich.github.io/hashfont-library/files/gohufont-14/gohufont-14.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/gohufont-14/gohufont-14.txt |
| 14 Bold | 14 px | 189 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/gohufont-14b.ttf | https://tristanulrich.github.io/hashfont-library/files/gohufont-14b/gohufont-14b.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/gohufont-14b/gohufont-14b.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/gohufont.zip

## Use it

On a website:

```css
@font-face { font-family: "Gohufont"; src: url("gohufont-14.woff2") format("woff2"); }
.pixel { font-family: "Gohufont"; font-size: 28px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 14, 28 or 42.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
