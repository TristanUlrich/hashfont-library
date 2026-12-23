# Kenney Pixel

Kenney Pixel is a free proportional pixel font by Kenney, in 2 styles, 12 pixels tall. It draws 208 glyphs, enough for French, German, Spanish and Portuguese. Measured on its pixels, the Regular style has stems 1 pixel thick, a regular weight and a normal width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Kenney
- License: CC0-1.0 (credit line: Kenney Pixel by Kenney, CC0 1.0), free for commercial use
- Height: 12 px; sharp at whole multiples (12, 24, 36, 48 px for Kenney Pixel)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/kenney-pixel/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/kenney-pixel

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 12 px | 208 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/kenney-pixel.ttf | https://tristanulrich.github.io/hashfont-library/files/kenney-pixel/kenney-pixel.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/kenney-pixel/kenney-pixel.txt |
| Square | 12 px | 208 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/kenney-pixel-square.ttf | https://tristanulrich.github.io/hashfont-library/files/kenney-pixel-square/kenney-pixel-square.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/kenney-pixel-square/kenney-pixel-square.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/kenney-pixel.zip

## Use it

On a website:

```css
@font-face { font-family: "Kenney Pixel"; src: url("kenney-pixel.woff2") format("woff2"); }
.pixel { font-family: "Kenney Pixel"; font-size: 24px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 12, 24 or 36.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
