# Kenney High

Kenney High is a free proportional pixel font by Kenney, in 2 styles, 14 pixels tall. It draws 208 glyphs, enough for French, German, Spanish and Portuguese. Measured on its pixels, the Regular style has stems 1 pixel thick, a light weight and a condensed width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Kenney
- License: CC0-1.0 (credit line: Kenney High by Kenney, CC0 1.0), free for commercial use
- Height: 14 px; sharp at whole multiples (14, 28, 42, 56 px for Kenney High)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/kenney-high/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/kenney-high

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 14 px | 208 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/kenney-high.ttf | https://tristanulrich.github.io/hashfont-library/files/kenney-high/kenney-high.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/kenney-high/kenney-high.txt |
| Square | 14 px | 208 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/kenney-high-square.ttf | https://tristanulrich.github.io/hashfont-library/files/kenney-high-square/kenney-high-square.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/kenney-high-square/kenney-high-square.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/kenney-high.zip

## Use it

On a website:

```css
@font-face { font-family: "Kenney High"; src: url("kenney-high.woff2") format("woff2"); }
.pixel { font-family: "Kenney High"; font-size: 28px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 14, 28 or 42.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
