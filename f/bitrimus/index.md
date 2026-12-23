# Bitrimus

Bitrimus is a free proportional pixel font by GGBotNet, 13 pixels tall. It draws 328 glyphs, enough for French, German, Spanish and Portuguese. Measured on its pixels, it has stems 2 pixels thick, a bold weight and a normal width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: GGBotNet
- License: CC0-1.0 (credit line: Bitrimus by GGBotNet, CC0 1.0), free for commercial use
- Height: 13 px; sharp at whole multiples (13, 26, 39, 52 px for Bitrimus)
- Writes: Latin and Latin Extended
- Web page: https://tristanulrich.github.io/hashfont-library/f/bitrimus/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/bitrimus

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 13 px | 328 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/bitrimus.ttf | https://tristanulrich.github.io/hashfont-library/files/bitrimus/bitrimus.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/bitrimus/bitrimus.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/bitrimus.zip

## Use it

On a website:

```css
@font-face { font-family: "Bitrimus"; src: url("bitrimus.woff2") format("woff2"); }
.pixel { font-family: "Bitrimus"; font-size: 26px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 13, 26 or 39.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
