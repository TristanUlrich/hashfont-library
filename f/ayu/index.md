# Ayu

Ayu is a free monospace pixel font by Chisato Yamauchi, in 3 styles, from 18 to 20 pixels tall. Besides Latin, it writes Greek, Cyrillic, Japanese kana and Chinese characters, with 7,120 glyphs in its largest style. Measured on its pixels, the 18 Gothic style has stems 1 pixel thick, a light weight and a condensed width. It is released under the Public domain license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Chisato Yamauchi
- License: Public domain (credit line: Ayu 18 Gothic by Chisato Yamauchi, public domain), free for commercial use
- Height: 18 to 20 px; sharp at whole multiples (18, 36, 54, 72 px for Ayu 18 Gothic)
- Writes: Latin, Greek, Cyrillic, Japanese kana and Chinese characters
- Web page: https://tristanulrich.github.io/hashfont-library/f/ayu/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/ayu-18-gothic

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 18 Gothic | 18 px | 7120 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/ayu-18-gothic.ttf | https://tristanulrich.github.io/hashfont-library/files/ayu-18-gothic/ayu-18-gothic.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/ayu-18-gothic/ayu-18-gothic.txt |
| 18 Mincho | 18 px | 7120 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/ayu-18-mincho.ttf | https://tristanulrich.github.io/hashfont-library/files/ayu-18-mincho/ayu-18-mincho.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/ayu-18-mincho/ayu-18-mincho.txt |
| 20 Gothic | 20 px | 7120 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/ayu-20-gothic.ttf | https://tristanulrich.github.io/hashfont-library/files/ayu-20-gothic/ayu-20-gothic.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/ayu-20-gothic/ayu-20-gothic.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/ayu.zip

## Use it

On a website:

```css
@font-face { font-family: "Ayu"; src: url("ayu-18-gothic.woff2") format("woff2"); }
.pixel { font-family: "Ayu"; font-size: 36px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 18, 36 or 54.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
