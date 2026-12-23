# Pixelzone

Pixelzone is a free proportional pixel font by GGBotNet, 15 pixels tall. Besides Latin, it writes Greek, Cyrillic, Armenian, Georgian and Hebrew, with 1,354 glyphs in its largest style. Measured on its pixels, it has stems 1 pixel thick, a light weight and a condensed width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: GGBotNet
- License: CC0-1.0 (credit line: Pixelzone by GGBotNet, CC0 1.0), free for commercial use
- Height: 15 px; sharp at whole multiples (15, 30, 45, 60 px for Pixelzone)
- Writes: Latin, Latin Extended, Greek, Cyrillic, Armenian, Georgian and Hebrew
- Web page: https://tristanulrich.github.io/hashfont-library/f/pixelzone/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/pixelzone

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 15 px | 1354 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pixelzone.ttf | https://tristanulrich.github.io/hashfont-library/files/pixelzone/pixelzone.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pixelzone/pixelzone.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pixelzone.zip

## Use it

On a website:

```css
@font-face { font-family: "Pixelzone"; src: url("pixelzone.woff2") format("woff2"); }
.pixel { font-family: "Pixelzone"; font-size: 30px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 15, 30 or 45.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
