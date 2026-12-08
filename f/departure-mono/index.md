# Departure Mono

Departure Mono is a free monospace pixel font by Helena Zhang, 14 pixels tall. Besides Latin, it writes Greek and Cyrillic, with 1,067 glyphs in its largest style. Measured on its pixels, it has stems 1 pixel thick, a regular weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Helena Zhang
- License: OFL-1.1 (credit line: Departure Mono by Helena Zhang, SIL Open Font License 1.1), free for commercial use
- Height: 14 px; sharp at whole multiples (14, 28, 42, 56 px for Departure Mono)
- Writes: Latin, Latin Extended, Greek and Cyrillic
- Web page: https://tristanulrich.github.io/hashfont-library/f/departure-mono/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/departure-mono

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 14 px | 1067 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/departure-mono.ttf | https://tristanulrich.github.io/hashfont-library/files/departure-mono/departure-mono.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/departure-mono/departure-mono.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/departure-mono.zip

## Use it

On a website:

```css
@font-face { font-family: "Departure Mono"; src: url("departure-mono.woff2") format("woff2"); }
.pixel { font-family: "Departure Mono"; font-size: 28px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 14, 28 or 42.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
