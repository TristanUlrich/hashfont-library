# PICO-8

PICO-8 is a free monospace pixel font by Joseph White (zep), Lexaloffle Games, 5 pixels tall. It draws 95 glyphs. Measured on its pixels, it has stems 1 pixel thick, a bold weight and a normal width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Joseph White (zep), Lexaloffle Games
- License: CC0-1.0 (credit line: PICO-8 by Joseph White (zep), Lexaloffle Games, CC0 1.0), free for commercial use
- Height: 5 px; sharp at whole multiples (5, 10, 15, 20 px for PICO-8)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/pico-8/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/pico-8

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 5 px | 95 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pico-8.ttf | https://tristanulrich.github.io/hashfont-library/files/pico-8/pico-8.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pico-8/pico-8.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pico-8.zip

## Use it

On a website:

```css
@font-face { font-family: "PICO-8"; src: url("pico-8.woff2") format("woff2"); }
.pixel { font-family: "PICO-8"; font-size: 10px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 5, 10 or 15.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
