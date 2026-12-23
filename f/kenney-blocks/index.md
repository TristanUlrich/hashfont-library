# Kenney Blocks

Kenney Blocks is a free proportional pixel font by Kenney, 12 pixels tall. It draws 208 glyphs, enough for French, German, Spanish and Portuguese. Measured on its pixels, it has stems 1 pixel thick, a regular weight and a normal width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Kenney
- License: CC0-1.0 (credit line: Kenney Blocks by Kenney, CC0 1.0), free for commercial use
- Height: 12 px; sharp at whole multiples (12, 24, 36, 48 px for Kenney Blocks)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/kenney-blocks/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/kenney-blocks

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 12 px | 208 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/kenney-blocks.ttf | https://tristanulrich.github.io/hashfont-library/files/kenney-blocks/kenney-blocks.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/kenney-blocks/kenney-blocks.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/kenney-blocks.zip

## Use it

On a website:

```css
@font-face { font-family: "Kenney Blocks"; src: url("kenney-blocks.woff2") format("woff2"); }
.pixel { font-family: "Kenney Blocks"; font-size: 24px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 12, 24 or 36.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
