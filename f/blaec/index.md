# Blaec

Blaec is a free proportional pixel font by GGBotNet, 16 pixels tall. Besides Latin, it writes Greek and Cyrillic, with 828 glyphs in its largest style. Measured on its pixels, it has stems 6 pixels thick, a heavy weight and a wide width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: GGBotNet
- License: CC0-1.0 (credit line: Blaec by GGBotNet, CC0 1.0), free for commercial use
- Height: 16 px; sharp at whole multiples (16, 32, 48, 64 px for Blaec)
- Writes: Latin, Latin Extended, Greek and Cyrillic
- Web page: https://tristanulrich.github.io/hashfont-library/f/blaec/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/blaec

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 16 px | 828 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/blaec.ttf | https://tristanulrich.github.io/hashfont-library/files/blaec/blaec.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/blaec/blaec.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/blaec.zip

## Use it

On a website:

```css
@font-face { font-family: "Blaec"; src: url("blaec.woff2") format("woff2"); }
.pixel { font-family: "Blaec"; font-size: 32px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 16, 32 or 48.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
