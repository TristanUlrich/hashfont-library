# Marumoji

Marumoji is a free monospace pixel font by K. Odajima and K. Shirakami, 14 pixels tall. Besides Latin, it writes Greek, Cyrillic, Japanese kana and Chinese characters, with 7,036 glyphs in its largest style. Measured on its pixels, it has stems 1 pixel thick, a light weight and a condensed width. It is released under the HPND license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: K. Odajima and K. Shirakami
- License: HPND (credit line: Marumoji 14 by K. Odajima and K. Shirakami, HPND), free for commercial use
- Height: 14 px; sharp at whole multiples (14, 28, 42, 56 px for Marumoji 14)
- Writes: Latin, Greek, Cyrillic, Japanese kana and Chinese characters
- Web page: https://tristanulrich.github.io/hashfont-library/f/marumoji/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/marumoji-14

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 14 | 14 px | 7036 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/marumoji-14.ttf | https://tristanulrich.github.io/hashfont-library/files/marumoji-14/marumoji-14.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/marumoji-14/marumoji-14.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/marumoji.zip

## Use it

On a website:

```css
@font-face { font-family: "Marumoji"; src: url("marumoji-14.woff2") format("woff2"); }
.pixel { font-family: "Marumoji"; font-size: 28px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 14, 28 or 42.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
