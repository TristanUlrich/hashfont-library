# Seven Fifteen

Seven Fifteen is a free monospace pixel font by Douglas Vautour, 29 pixels tall. Besides Latin, it writes Greek, Cyrillic, Armenian, Georgian, Hebrew, Arabic, Devanagari, Thai, Japanese kana, Chinese characters and Korean, with 25,482 glyphs in its largest style. Measured on its pixels, it has stems 1 pixel thick, a light weight and a condensed width. It is released under the CC-BY-4.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Douglas Vautour
- License: CC-BY-4.0 (credit line: Seven Fifteen by Douglas Vautour, Creative Commons Attribution 4.0, converted to the hashfont format), free for commercial use
- Height: 29 px; sharp at whole multiples (29, 58, 87, 116 px for Seven Fifteen)
- Writes: Latin, Latin Extended, Greek, Cyrillic, Armenian, Georgian, Hebrew, Arabic, Devanagari, Thai, Japanese kana, Chinese characters and Korean
- Web page: https://tristanulrich.github.io/hashfont-library/f/seven-fifteen/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/seven-fifteen

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 29 px | 25482 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/seven-fifteen.ttf | https://tristanulrich.github.io/hashfont-library/files/seven-fifteen/seven-fifteen.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/seven-fifteen/seven-fifteen.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/seven-fifteen.zip

## Use it

On a website:

```css
@font-face { font-family: "Seven Fifteen"; src: url("seven-fifteen.woff2") format("woff2"); }
.pixel { font-family: "Seven Fifteen"; font-size: 58px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 29, 58 or 87.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
