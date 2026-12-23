# Pixel AE

Pixel AE is a free proportional pixel font by Essssam, in 2 styles, 17 pixels tall. Besides Latin, it writes Arabic, with 227 glyphs in its largest style. Measured on its pixels, the Regular style has stems 1 pixel thick, a regular weight and a condensed width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Essssam
- License: CC0-1.0 (credit line: Pixel AE by Essssam, CC0 1.0), free for commercial use
- Height: 17 px; sharp at whole multiples (17, 34, 51, 68 px for Pixel AE)
- Writes: Latin and Arabic
- Web page: https://tristanulrich.github.io/hashfont-library/f/pixel-ae/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/pixel-ae

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 17 px | 227 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pixel-ae.ttf | https://tristanulrich.github.io/hashfont-library/files/pixel-ae/pixel-ae.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pixel-ae/pixel-ae.txt |
| Bold | 17 px | 227 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pixel-ae-bold.ttf | https://tristanulrich.github.io/hashfont-library/files/pixel-ae-bold/pixel-ae-bold.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pixel-ae-bold/pixel-ae-bold.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pixel-ae.zip

## Use it

On a website:

```css
@font-face { font-family: "Pixel AE"; src: url("pixel-ae.woff2") format("woff2"); }
.pixel { font-family: "Pixel AE"; font-size: 34px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 17, 34 or 51.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
