# Raster Forge

Raster Forge is a free proportional pixel font by GGBotNet, 7 pixels tall. It draws 255 glyphs. Measured on its pixels, it has stems 2 pixels thick, a heavy weight and a wide width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: GGBotNet
- License: CC0-1.0 (credit line: Raster Forge by GGBotNet, CC0 1.0), free for commercial use
- Height: 7 px; sharp at whole multiples (7, 14, 21, 28 px for Raster Forge)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/raster-forge/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/raster-forge

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 7 px | 255 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/raster-forge.ttf | https://tristanulrich.github.io/hashfont-library/files/raster-forge/raster-forge.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/raster-forge/raster-forge.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/raster-forge.zip

## Use it

On a website:

```css
@font-face { font-family: "Raster Forge"; src: url("raster-forge.woff2") format("woff2"); }
.pixel { font-family: "Raster Forge"; font-size: 14px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 7, 14 or 21.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
