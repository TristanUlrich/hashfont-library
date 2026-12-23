# Fivefold

Fivefold is a free monospace pixel font by GGBotNet, 6 pixels tall, based on QuinqueFive by GGBotNet. Besides Latin, it writes Greek, Cyrillic and Armenian, with 1,013 glyphs in its largest style. Measured on its pixels, it has stems 1 pixel thick, a bold weight and a wide width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: GGBotNet
- License: OFL-1.1 (credit line: Fivefold by GGBotNet, based on QuinqueFive, SIL Open Font License 1.1), free for commercial use
- Height: 6 px; sharp at whole multiples (6, 12, 18, 24 px for Fivefold)
- Writes: Latin, Latin Extended, Greek, Cyrillic and Armenian
- Web page: https://tristanulrich.github.io/hashfont-library/f/fivefold/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/fivefold

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 6 px | 1013 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/fivefold.ttf | https://tristanulrich.github.io/hashfont-library/files/fivefold/fivefold.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/fivefold/fivefold.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/fivefold.zip

## Use it

On a website:

```css
@font-face { font-family: "Fivefold"; src: url("fivefold.woff2") format("woff2"); }
.pixel { font-family: "Fivefold"; font-size: 12px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 6, 12 or 18.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
