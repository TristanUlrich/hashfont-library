# Shinonome

Shinonome is a free monospace pixel font by The Electronic Font Open Laboratory (/efont/), in 9 styles, from 12 to 16 pixels tall. Besides Latin, it writes Greek, Cyrillic, Japanese kana and Chinese characters, with 7,119 glyphs in its largest style. Measured on its pixels, the 14 style has stems 1 pixel thick, a light weight and a condensed width. It is released under the Public domain license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: The Electronic Font Open Laboratory (/efont/)
- License: Public domain (credit line: Shinonome 14 by The Electronic Font Open Laboratory (/efont/), public domain), free for commercial use
- Height: 12 to 16 px; sharp at whole multiples (14, 28, 42, 56 px for Shinonome 14)
- Writes: Latin, Greek, Cyrillic, Japanese kana and Chinese characters
- Web page: https://tristanulrich.github.io/hashfont-library/f/shinonome/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/shinonome-14

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 12 | 12 px | 7119 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/shinonome-12.ttf | https://tristanulrich.github.io/hashfont-library/files/shinonome-12/shinonome-12.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/shinonome-12/shinonome-12.txt |
| Maru 12 | 12 px | 7119 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/shinonome-maru-12.ttf | https://tristanulrich.github.io/hashfont-library/files/shinonome-maru-12/shinonome-maru-12.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/shinonome-maru-12/shinonome-maru-12.txt |
| Mincho 12 | 12 px | 7119 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/shinonome-mincho-12.ttf | https://tristanulrich.github.io/hashfont-library/files/shinonome-mincho-12/shinonome-mincho-12.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/shinonome-mincho-12/shinonome-mincho-12.txt |
| 12 Bold | 12 px | 7119 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/shinonome-12-bold.ttf | https://tristanulrich.github.io/hashfont-library/files/shinonome-12-bold/shinonome-12-bold.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/shinonome-12-bold/shinonome-12-bold.txt |
| 14 | 14 px | 7119 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/shinonome-14.ttf | https://tristanulrich.github.io/hashfont-library/files/shinonome-14/shinonome-14.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/shinonome-14/shinonome-14.txt |
| Mincho 14 | 14 px | 7119 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/shinonome-mincho-14.ttf | https://tristanulrich.github.io/hashfont-library/files/shinonome-mincho-14/shinonome-mincho-14.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/shinonome-mincho-14/shinonome-mincho-14.txt |
| 14 Bold | 14 px | 7119 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/shinonome-14-bold.ttf | https://tristanulrich.github.io/hashfont-library/files/shinonome-14-bold/shinonome-14-bold.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/shinonome-14-bold/shinonome-14-bold.txt |
| 16 | 16 px | 7119 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/shinonome-16.ttf | https://tristanulrich.github.io/hashfont-library/files/shinonome-16/shinonome-16.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/shinonome-16/shinonome-16.txt |
| 16 Bold | 16 px | 7119 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/shinonome-16-bold.ttf | https://tristanulrich.github.io/hashfont-library/files/shinonome-16-bold/shinonome-16-bold.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/shinonome-16-bold/shinonome-16-bold.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/shinonome.zip

## Use it

On a website:

```css
@font-face { font-family: "Shinonome"; src: url("shinonome-14.woff2") format("woff2"); }
.pixel { font-family: "Shinonome"; font-size: 28px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 14, 28 or 42.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
