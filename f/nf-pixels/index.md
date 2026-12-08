# NF Pixels

NF Pixels is a free proportional pixel font by Steve Gigou, 12 pixels tall. It draws 206 glyphs, enough for French, German, Spanish and Portuguese. Measured on its pixels, it has stems 1 pixel thick, a regular weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Steve Gigou
- License: OFL-1.1 (credit line: NF Pixels by Steve Gigou, SIL Open Font License 1.1), free for commercial use
- Height: 12 px; sharp at whole multiples (12, 24, 36, 48 px for NF Pixels)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/nf-pixels/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/nf-pixels

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 12 px | 206 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/nf-pixels.ttf | https://tristanulrich.github.io/hashfont-library/files/nf-pixels/nf-pixels.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/nf-pixels/nf-pixels.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/nf-pixels.zip

## Use it

On a website:

```css
@font-face { font-family: "NF Pixels"; src: url("nf-pixels.woff2") format("woff2"); }
.pixel { font-family: "NF Pixels"; font-size: 24px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 12, 24 or 36.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
