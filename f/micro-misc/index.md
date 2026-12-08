# Micro Misc

Micro Misc is a free monospace pixel font by X Consortium contributors, 5 pixels tall. It draws 95 glyphs. Measured on its pixels, it has stems 1 pixel thick, a bold weight and a normal width. It is released under the Public domain license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: X Consortium contributors
- License: Public domain (credit line: Micro Misc by X Consortium contributors, public domain), free for commercial use
- Height: 5 px; sharp at whole multiples (5, 10, 15, 20 px for Micro Misc)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/micro-misc/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/micro-misc

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 5 px | 5 px | 95 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/micro-misc.ttf | https://tristanulrich.github.io/hashfont-library/files/micro-misc/micro-misc.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/micro-misc/micro-misc.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/micro-misc.zip

## Use it

On a website:

```css
@font-face { font-family: "Micro Misc"; src: url("micro-misc.woff2") format("woff2"); }
.pixel { font-family: "Micro Misc"; font-size: 10px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 5, 10 or 15.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
