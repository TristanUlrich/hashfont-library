# Jersey

Jersey is a free proportional pixel font by Sarah Cadigan-Fried, in 4 styles, from 20 to 43 pixels tall. It draws 330 glyphs, enough for French, German, Spanish and Portuguese. Measured on its pixels, the 10 style has stems 2 pixels thick, a bold weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Sarah Cadigan-Fried
- License: OFL-1.1 (credit line: Jersey 10 by Sarah Cadigan-Fried, SIL Open Font License 1.1), free for commercial use
- Height: 20 to 43 px; sharp at whole multiples (20, 40, 60, 80 px for Jersey 10)
- Writes: Latin and Latin Extended
- Web page: https://tristanulrich.github.io/hashfont-library/f/jersey/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/jersey-10

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 10 | 20 px | 330 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/jersey-10.ttf | https://tristanulrich.github.io/hashfont-library/files/jersey-10/jersey-10.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/jersey-10/jersey-10.txt |
| 15 | 27 px | 330 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/jersey-15.ttf | https://tristanulrich.github.io/hashfont-library/files/jersey-15/jersey-15.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/jersey-15/jersey-15.txt |
| 20 | 34 px | 330 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/jersey-20.ttf | https://tristanulrich.github.io/hashfont-library/files/jersey-20/jersey-20.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/jersey-20/jersey-20.txt |
| 25 | 43 px | 330 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/jersey-25.ttf | https://tristanulrich.github.io/hashfont-library/files/jersey-25/jersey-25.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/jersey-25/jersey-25.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/jersey.zip

## Use it

On a website:

```css
@font-face { font-family: "Jersey"; src: url("jersey-10.woff2") format("woff2"); }
.pixel { font-family: "Jersey"; font-size: 40px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 20, 40 or 60.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
