# Jacquard

Jacquard is a free proportional pixel font by Sarah Cadigan-Fried, in 2 styles, from 21 to 43 pixels tall. It draws 329 glyphs, enough for French, German, Spanish and Portuguese. Measured on its pixels, the 12 style has stems 2 pixels thick, a regular weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Sarah Cadigan-Fried
- License: OFL-1.1 (credit line: Jacquard 12 by Sarah Cadigan-Fried, SIL Open Font License 1.1), free for commercial use
- Height: 21 to 43 px; sharp at whole multiples (21, 42, 63, 84 px for Jacquard 12)
- Writes: Latin and Latin Extended
- Web page: https://tristanulrich.github.io/hashfont-library/f/jacquard/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/jacquard-12

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 12 | 21 px | 329 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/jacquard-12.ttf | https://tristanulrich.github.io/hashfont-library/files/jacquard-12/jacquard-12.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/jacquard-12/jacquard-12.txt |
| 24 | 43 px | 329 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/jacquard-24.ttf | https://tristanulrich.github.io/hashfont-library/files/jacquard-24/jacquard-24.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/jacquard-24/jacquard-24.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/jacquard.zip

## Use it

On a website:

```css
@font-face { font-family: "Jacquard"; src: url("jacquard-12.woff2") format("woff2"); }
.pixel { font-family: "Jacquard"; font-size: 42px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 21, 42 or 63.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
