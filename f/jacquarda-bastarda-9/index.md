# Jacquarda Bastarda 9

Jacquarda Bastarda 9 is a free proportional pixel font by Sarah Cadigan-Fried, 17 pixels tall. It draws 329 glyphs, enough for French, German, Spanish and Portuguese. Measured on its pixels, it has stems 1 pixel thick, a light weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Sarah Cadigan-Fried
- License: OFL-1.1 (credit line: Jacquarda Bastarda 9 by Sarah Cadigan-Fried, SIL Open Font License 1.1), free for commercial use
- Height: 17 px; sharp at whole multiples (17, 34, 51, 68 px for Jacquarda Bastarda 9)
- Writes: Latin and Latin Extended
- Web page: https://tristanulrich.github.io/hashfont-library/f/jacquarda-bastarda-9/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/jacquarda-bastarda-9

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 17 px | 329 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/jacquarda-bastarda-9.ttf | https://tristanulrich.github.io/hashfont-library/files/jacquarda-bastarda-9/jacquarda-bastarda-9.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/jacquarda-bastarda-9/jacquarda-bastarda-9.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/jacquarda-bastarda-9.zip

## Use it

On a website:

```css
@font-face { font-family: "Jacquarda Bastarda 9"; src: url("jacquarda-bastarda-9.woff2") format("woff2"); }
.pixel { font-family: "Jacquarda Bastarda 9"; font-size: 34px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 17, 34 or 51.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
