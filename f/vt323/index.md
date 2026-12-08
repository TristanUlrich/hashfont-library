# VT323

VT323 is a free monospace pixel font by Peter Hull, 32 pixels tall. It draws 564 glyphs, enough for French, German, Spanish and Portuguese. Measured on its pixels, it has stems 2 pixels thick, a regular weight and a condensed width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Peter Hull
- License: OFL-1.1 (credit line: VT323 by Peter Hull, SIL Open Font License 1.1), free for commercial use
- Height: 32 px; sharp at whole multiples (32, 64, 96, 128 px for VT323)
- Writes: Latin and Latin Extended
- Web page: https://tristanulrich.github.io/hashfont-library/f/vt323/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/vt323

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 32 px | 564 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/vt323.ttf | https://tristanulrich.github.io/hashfont-library/files/vt323/vt323.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/vt323/vt323.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/vt323.zip

## Use it

On a website:

```css
@font-face { font-family: "VT323"; src: url("vt323.woff2") format("woff2"); }
.pixel { font-family: "VT323"; font-size: 64px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 32, 64 or 96.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
