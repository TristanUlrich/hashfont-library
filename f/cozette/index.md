# Cozette

Cozette is a free proportional pixel font by the-moonwitch, 13 pixels tall. Besides Latin, it writes Greek, Cyrillic and Japanese kana, with 4,048 glyphs in its largest style. Measured on its pixels, it has stems 1 pixel thick, a regular weight and a normal width. It is released under the MIT license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: the-moonwitch
- License: MIT (credit line: Cozette by the-moonwitch, MIT License), free for commercial use
- Height: 13 px; sharp at whole multiples (13, 26, 39, 52 px for Cozette)
- Writes: Latin, Latin Extended, Greek, Cyrillic and Japanese kana
- Web page: https://tristanulrich.github.io/hashfont-library/f/cozette/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/cozette

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 13 px | 4048 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/cozette.ttf | https://tristanulrich.github.io/hashfont-library/files/cozette/cozette.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/cozette/cozette.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/cozette.zip

## Use it

On a website:

```css
@font-face { font-family: "Cozette"; src: url("cozette.woff2") format("woff2"); }
.pixel { font-family: "Cozette"; font-size: 26px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 13, 26 or 39.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
