# Scientifica

Scientifica is a free monospace and proportional pixel font by Akshay Oppiliappan, in 3 styles, 11 pixels tall. Besides Latin, it writes Greek, with 1,010 glyphs in its largest style. Measured on its pixels, the Regular style has stems 1 pixel thick, a bold weight and a wide width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Akshay Oppiliappan
- License: OFL-1.1 (credit line: Scientifica by Akshay Oppiliappan, SIL Open Font License 1.1), free for commercial use
- Height: 11 px; sharp at whole multiples (11, 22, 33, 44 px for Scientifica)
- Writes: Latin, Latin Extended and Greek
- Web page: https://tristanulrich.github.io/hashfont-library/f/scientifica/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/scientifica

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 11 px | 1010 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/scientifica.ttf | https://tristanulrich.github.io/hashfont-library/files/scientifica/scientifica.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/scientifica/scientifica.txt |
| Italic | 11 px | 1010 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/scientifica-italic.ttf | https://tristanulrich.github.io/hashfont-library/files/scientifica-italic/scientifica-italic.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/scientifica-italic/scientifica-italic.txt |
| Bold | 11 px | 923 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/scientifica-bold.ttf | https://tristanulrich.github.io/hashfont-library/files/scientifica-bold/scientifica-bold.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/scientifica-bold/scientifica-bold.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/scientifica.zip

## Use it

On a website:

```css
@font-face { font-family: "Scientifica"; src: url("scientifica.woff2") format("woff2"); }
.pixel { font-family: "Scientifica"; font-size: 22px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 11, 22 or 33.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
