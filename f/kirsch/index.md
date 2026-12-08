# Kirsch

Kirsch is a free monospace pixel font by molarmanful, in 2 styles, 16 pixels tall. Besides Latin, it writes Greek and Cyrillic, with 4,316 glyphs in its largest style. Measured on its pixels, the Regular style has stems 1 pixel thick, a light weight and a condensed width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: molarmanful
- License: OFL-1.1 (credit line: Kirsch by molarmanful, SIL Open Font License 1.1), free for commercial use
- Height: 16 px; sharp at whole multiples (16, 32, 48, 64 px for Kirsch)
- Writes: Latin, Latin Extended, Greek and Cyrillic
- Web page: https://tristanulrich.github.io/hashfont-library/f/kirsch/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/kirsch

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 16 px | 4316 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/kirsch.ttf | https://tristanulrich.github.io/hashfont-library/files/kirsch/kirsch.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/kirsch/kirsch.txt |
| Propo | 16 px | 4316 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/kirsch-propo.ttf | https://tristanulrich.github.io/hashfont-library/files/kirsch-propo/kirsch-propo.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/kirsch-propo/kirsch-propo.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/kirsch.zip

## Use it

On a website:

```css
@font-face { font-family: "Kirsch"; src: url("kirsch.woff2") format("woff2"); }
.pixel { font-family: "Kirsch"; font-size: 32px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 16, 32 or 48.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
