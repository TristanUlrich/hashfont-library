# Thaleah Fat

Thaleah Fat is a free proportional pixel font by Rick Hoppmann, 15 pixels tall. It draws 104 glyphs. Measured on its pixels, it has stems 2 pixels thick, a bold weight and a wide width. It is released under the CC-BY-4.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Rick Hoppmann
- License: CC-BY-4.0 (credit line: Thaleah Fat by Rick Hoppmann, Creative Commons Attribution 4.0, converted to the hashfont format), free for commercial use
- Height: 15 px; sharp at whole multiples (15, 30, 45, 60 px for Thaleah Fat)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/thaleah-fat/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/thaleah-fat

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 15 px | 104 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/thaleah-fat.ttf | https://tristanulrich.github.io/hashfont-library/files/thaleah-fat/thaleah-fat.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/thaleah-fat/thaleah-fat.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/thaleah-fat.zip

## Use it

On a website:

```css
@font-face { font-family: "Thaleah Fat"; src: url("thaleah-fat.woff2") format("woff2"); }
.pixel { font-family: "Thaleah Fat"; font-size: 30px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 15, 30 or 45.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
