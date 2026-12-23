# Pellet

Pellet is a free monospace and proportional pixel font by GGBotNet, in 3 styles, 11 pixels tall, based on Pixeloid Mono by GGBotNet. Besides Latin, it writes Greek and Cyrillic, with 1,111 glyphs in its largest style. Measured on its pixels, the Mono style has stems 1 pixel thick, a regular weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: GGBotNet
- License: OFL-1.1 (credit line: Pellet Mono by GGBotNet, based on Pixeloid Mono, SIL Open Font License 1.1), free for commercial use
- Height: 11 px; sharp at whole multiples (11, 22, 33, 44 px for Pellet Mono)
- Writes: Latin, Latin Extended, Greek and Cyrillic
- Web page: https://tristanulrich.github.io/hashfont-library/f/pellet/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/pellet-mono

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Mono | 11 px | 1111 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pellet-mono.ttf | https://tristanulrich.github.io/hashfont-library/files/pellet-mono/pellet-mono.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pellet-mono/pellet-mono.txt |
| Regular | 11 px | 1111 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pellet-sans.ttf | https://tristanulrich.github.io/hashfont-library/files/pellet-sans/pellet-sans.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pellet-sans/pellet-sans.txt |
| Bold | 11 px | 1111 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pellet-sans-bold.ttf | https://tristanulrich.github.io/hashfont-library/files/pellet-sans-bold/pellet-sans-bold.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pellet-sans-bold/pellet-sans-bold.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pellet.zip

## Use it

On a website:

```css
@font-face { font-family: "Pellet"; src: url("pellet-mono.woff2") format("woff2"); }
.pixel { font-family: "Pellet"; font-size: 22px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 11, 22 or 33.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
