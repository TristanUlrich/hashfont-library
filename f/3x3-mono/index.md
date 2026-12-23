# 3x3 Mono

3x3 Mono is a free monospace pixel font by GGBotNet, 4 pixels tall. Besides Latin, it writes Greek, with 276 glyphs in its largest style. Measured on its pixels, it has stems 1 pixel thick, a heavy weight and a wide width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: GGBotNet
- License: CC0-1.0 (credit line: 3x3 Mono by GGBotNet, CC0 1.0), free for commercial use
- Height: 4 px; sharp at whole multiples (4, 8, 12, 16 px for 3x3 Mono)
- Writes: Latin and Greek
- Web page: https://tristanulrich.github.io/hashfont-library/f/3x3-mono/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/3x3-mono

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 4 px | 276 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/3x3-mono.ttf | https://tristanulrich.github.io/hashfont-library/files/3x3-mono/3x3-mono.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/3x3-mono/3x3-mono.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/3x3-mono.zip

## Use it

On a website:

```css
@font-face { font-family: "3x3 Mono"; src: url("3x3-mono.woff2") format("woff2"); }
.pixel { font-family: "3x3 Mono"; font-size: 8px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 4, 8 or 12.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
