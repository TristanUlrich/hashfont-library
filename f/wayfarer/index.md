# Wayfarer

Wayfarer is a free proportional pixel font by GGBotNet, 14 pixels tall, based on Ithaca by GGBotNet. Besides Latin, it writes Greek and Cyrillic, with 997 glyphs in its largest style. Measured on its pixels, it has stems 2 pixels thick, a bold weight and a condensed width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: GGBotNet
- License: OFL-1.1 (credit line: Wayfarer by GGBotNet, based on Ithaca, SIL Open Font License 1.1), free for commercial use
- Height: 14 px; sharp at whole multiples (14, 28, 42, 56 px for Wayfarer)
- Writes: Latin, Latin Extended, Greek and Cyrillic
- Web page: https://tristanulrich.github.io/hashfont-library/f/wayfarer/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/wayfarer

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 14 px | 997 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/wayfarer.ttf | https://tristanulrich.github.io/hashfont-library/files/wayfarer/wayfarer.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/wayfarer/wayfarer.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/wayfarer.zip

## Use it

On a website:

```css
@font-face { font-family: "Wayfarer"; src: url("wayfarer.woff2") format("woff2"); }
.pixel { font-family: "Wayfarer"; font-size: 28px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 14, 28 or 42.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
