# NegaTape

NegaTape is a free proportional pixel font by hicc, 8 pixels tall. Besides Latin, it writes Japanese kana, with 434 glyphs in its largest style. Measured on its pixels, it has stems 1 pixel thick, a regular weight and a condensed width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: hicc
- License: OFL-1.1 (credit line: NegaTape by hicc, SIL Open Font License 1.1), free for commercial use
- Height: 8 px; sharp at whole multiples (8, 16, 24, 32 px for NegaTape)
- Writes: Latin and Japanese kana
- Web page: https://tristanulrich.github.io/hashfont-library/f/negatape/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/negatape

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 8 px | 8 px | 434 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/negatape.ttf | https://tristanulrich.github.io/hashfont-library/files/negatape/negatape.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/negatape/negatape.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/negatape.zip

## Use it

On a website:

```css
@font-face { font-family: "NegaTape"; src: url("negatape.woff2") format("woff2"); }
.pixel { font-family: "NegaTape"; font-size: 16px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 8, 16 or 24.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
