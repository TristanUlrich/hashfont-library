# k8x12

k8x12 is a free monospace pixel font by Num Kadoma, in 3 styles, 12 pixels tall. Besides Latin, it writes Greek, Cyrillic, Japanese kana and Chinese characters, with 7,168 glyphs in its largest style. Measured on its pixels, the Regular style has stems 1 pixel thick, a light weight and a condensed width. It is released under the Kadoma license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Num Kadoma
- License: Kadoma license (credit line: k8x12 by Num Kadoma, Kadoma license), free for commercial use
- Height: 12 px; sharp at whole multiples (12, 24, 36, 48 px for k8x12)
- Writes: Latin, Greek, Cyrillic, Japanese kana and Chinese characters
- Web page: https://tristanulrich.github.io/hashfont-library/f/k8x12/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/k8x12

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 12 px | 7168 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/k8x12.ttf | https://tristanulrich.github.io/hashfont-library/files/k8x12/k8x12.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/k8x12/k8x12.txt |
| L | 12 px | 7168 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/k8x12l.ttf | https://tristanulrich.github.io/hashfont-library/files/k8x12l/k8x12l.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/k8x12l/k8x12l.txt |
| S | 12 px | 7168 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/k8x12s.ttf | https://tristanulrich.github.io/hashfont-library/files/k8x12s/k8x12s.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/k8x12s/k8x12s.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/k8x12.zip

## Use it

On a website:

```css
@font-face { font-family: "k8x12"; src: url("k8x12.woff2") format("woff2"); }
.pixel { font-family: "k8x12"; font-size: 24px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 12, 24 or 36.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
