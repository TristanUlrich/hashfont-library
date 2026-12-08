# Pixel Code

Pixel Code is a free monospace pixel font by Qwerasd, 12 pixels tall. Besides Latin, it writes Greek, Cyrillic and Hebrew, with 1,573 glyphs in its largest style. Measured on its pixels, it has stems 1 pixel thick, a regular weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Qwerasd
- License: OFL-1.1 (credit line: Pixel Code by Qwerasd, SIL Open Font License 1.1), free for commercial use
- Height: 12 px; sharp at whole multiples (12, 24, 36, 48 px for Pixel Code)
- Writes: Latin, Latin Extended, Greek, Cyrillic and Hebrew
- Web page: https://tristanulrich.github.io/hashfont-library/f/pixel-code/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/pixel-code

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 12 px | 1573 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pixel-code.ttf | https://tristanulrich.github.io/hashfont-library/files/pixel-code/pixel-code.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pixel-code/pixel-code.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pixel-code.zip

## Use it

On a website:

```css
@font-face { font-family: "Pixel Code"; src: url("pixel-code.woff2") format("woff2"); }
.pixel { font-family: "Pixel Code"; font-size: 24px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 12, 24 or 36.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
