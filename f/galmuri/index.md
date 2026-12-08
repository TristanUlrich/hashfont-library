# Galmuri

Galmuri is a free monospace and proportional pixel font by Lee Minseo, in 9 styles, from 9 to 21 pixels tall. Besides Latin, it writes Greek, Cyrillic, Japanese kana, Chinese characters and Korean, with 20,751 glyphs in its largest style. Measured on its pixels, the 9 style has stems 1 pixel thick, a light weight and a condensed width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Lee Minseo
- License: OFL-1.1 (credit line: Galmuri 9 by Lee Minseo, SIL Open Font License 1.1), free for commercial use
- Height: 9 to 21 px; sharp at whole multiples (12, 24, 36, 48 px for Galmuri 9)
- Writes: Latin, Latin Extended, Greek, Cyrillic, Japanese kana, Chinese characters and Korean
- Web page: https://tristanulrich.github.io/hashfont-library/f/galmuri/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/galmuri-9

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Mono 7 | 9 px | 19454 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/galmuri-mono-7.ttf | https://tristanulrich.github.io/hashfont-library/files/galmuri-mono-7/galmuri-mono-7.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/galmuri-mono-7/galmuri-mono-7.txt |
| 7 | 10 px | 20051 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/galmuri-7.ttf | https://tristanulrich.github.io/hashfont-library/files/galmuri-7/galmuri-7.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/galmuri-7/galmuri-7.txt |
| 9 | 12 px | 20500 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/galmuri-9.ttf | https://tristanulrich.github.io/hashfont-library/files/galmuri-9/galmuri-9.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/galmuri-9/galmuri-9.txt |
| Mono 9 | 12 px | 19634 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/galmuri-mono-9.ttf | https://tristanulrich.github.io/hashfont-library/files/galmuri-mono-9/galmuri-mono-9.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/galmuri-mono-9/galmuri-mono-9.txt |
| 11 | 16 px | 20751 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/galmuri-11.ttf | https://tristanulrich.github.io/hashfont-library/files/galmuri-11/galmuri-11.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/galmuri-11/galmuri-11.txt |
| 11 Condensed | 16 px | 12954 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/galmuri-11-condensed.ttf | https://tristanulrich.github.io/hashfont-library/files/galmuri-11-condensed/galmuri-11-condensed.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/galmuri-11-condensed/galmuri-11-condensed.txt |
| Mono 11 | 16 px | 20101 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/galmuri-mono-11.ttf | https://tristanulrich.github.io/hashfont-library/files/galmuri-mono-11/galmuri-mono-11.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/galmuri-mono-11/galmuri-mono-11.txt |
| 11 Bold | 16 px | 12506 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/galmuri-11-bold.ttf | https://tristanulrich.github.io/hashfont-library/files/galmuri-11-bold/galmuri-11-bold.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/galmuri-11-bold/galmuri-11-bold.txt |
| 14 | 21 px | 19034 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/galmuri-14.ttf | https://tristanulrich.github.io/hashfont-library/files/galmuri-14/galmuri-14.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/galmuri-14/galmuri-14.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/galmuri.zip

## Use it

On a website:

```css
@font-face { font-family: "Galmuri"; src: url("galmuri-9.woff2") format("woff2"); }
.pixel { font-family: "Galmuri"; font-size: 24px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 12, 24 or 36.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
