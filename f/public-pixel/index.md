# Public Pixel

Public Pixel is a free monospace pixel font by GGBotNet, 8 pixels tall. Besides Latin, it writes Greek, Cyrillic and Hebrew, with 1,284 glyphs in its largest style. Measured on its pixels, it has stems 2 pixels thick, a bold weight and a wide width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: GGBotNet
- License: CC0-1.0 (credit line: Public Pixel by GGBotNet, CC0 1.0), free for commercial use
- Height: 8 px; sharp at whole multiples (8, 16, 24, 32 px for Public Pixel)
- Writes: Latin, Latin Extended, Greek, Cyrillic and Hebrew
- Web page: https://tristanulrich.github.io/hashfont-library/f/public-pixel/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/public-pixel

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 8 px | 1284 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/public-pixel.ttf | https://tristanulrich.github.io/hashfont-library/files/public-pixel/public-pixel.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/public-pixel/public-pixel.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/public-pixel.zip

## Use it

On a website:

```css
@font-face { font-family: "Public Pixel"; src: url("public-pixel.woff2") format("woff2"); }
.pixel { font-family: "Public Pixel"; font-size: 16px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 8, 16 or 24.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
