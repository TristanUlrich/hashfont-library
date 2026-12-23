# Delta Block

Delta Block is a free proportional pixel font by GGBotNet, 28 pixels tall. Besides Latin, it writes Cyrillic, with 526 glyphs in its largest style. Measured on its pixels, it has stems 4 pixels thick, a bold weight and a condensed width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: GGBotNet
- License: CC0-1.0 (credit line: Delta Block by GGBotNet, CC0 1.0), free for commercial use
- Height: 28 px; sharp at whole multiples (28, 56, 84, 112 px for Delta Block)
- Writes: Latin, Latin Extended and Cyrillic
- Web page: https://tristanulrich.github.io/hashfont-library/f/delta-block/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/delta-block

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 28 px | 526 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/delta-block.ttf | https://tristanulrich.github.io/hashfont-library/files/delta-block/delta-block.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/delta-block/delta-block.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/delta-block.zip

## Use it

On a website:

```css
@font-face { font-family: "Delta Block"; src: url("delta-block.woff2") format("woff2"); }
.pixel { font-family: "Delta Block"; font-size: 56px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 28, 56 or 84.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
