# Carreau

Carreau is a free proportional pixel font by Tristan Ulrich, in 2 styles, 13 pixels tall. It draws 170 glyphs, enough for French, German, Spanish and Portuguese. Measured on its pixels, the Light style has stems 1 pixel thick, a regular weight and a condensed width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Tristan Ulrich
- License: OFL-1.1 (credit line: Carreau Light by Tristan Ulrich, SIL Open Font License 1.1), free for commercial use
- Height: 13 px; sharp at whole multiples (13, 26, 39, 52 px for Carreau Light)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/carreau/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/carreau-light

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Light | 13 px | 170 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/carreau-light.ttf | https://tristanulrich.github.io/hashfont-library/files/carreau-light/carreau-light.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/carreau-light/carreau-light.txt |
| Bold | 13 px | 170 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/carreau.ttf | https://tristanulrich.github.io/hashfont-library/files/carreau/carreau.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/carreau/carreau.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/carreau.zip

## Use it

On a website:

```css
@font-face { font-family: "Carreau"; src: url("carreau-light.woff2") format("woff2"); }
.pixel { font-family: "Carreau"; font-size: 26px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 13, 26 or 39.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
