# Crestling

Crestling is a free monospace and proportional pixel font by Mushsooni, in 2 styles, 14 pixels tall, based on Mulmaru by Mushsooni. Besides Latin, it writes Greek, Cyrillic, Japanese kana and Korean, with 11,936 glyphs in its largest style. Measured on its pixels, the 12 style has stems 2 pixels thick, a bold weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Mushsooni
- License: OFL-1.1 (credit line: Crestling by Mushsooni, based on Mulmaru, SIL Open Font License 1.1), free for commercial use
- Height: 14 px; sharp at whole multiples (14, 28, 42, 56 px for Crestling)
- Writes: Latin, Greek, Cyrillic, Japanese kana and Korean
- Web page: https://tristanulrich.github.io/hashfont-library/f/crestling/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/crestling

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 12 | 14 px | 11936 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/crestling.ttf | https://tristanulrich.github.io/hashfont-library/files/crestling/crestling.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/crestling/crestling.txt |
| 12 Mono | 14 px | 11936 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/crestling-mono.ttf | https://tristanulrich.github.io/hashfont-library/files/crestling-mono/crestling-mono.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/crestling-mono/crestling-mono.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/crestling.zip

## Use it

On a website:

```css
@font-face { font-family: "Crestling"; src: url("crestling.woff2") format("woff2"); }
.pixel { font-family: "Crestling"; font-size: 28px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 14, 28 or 42.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
