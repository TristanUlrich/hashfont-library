# Kappa 20

Kappa 20 is a free monospace pixel font by KANOU Hiroki, in 2 styles, 20 pixels tall. Besides Latin, it writes Greek, Cyrillic, Japanese kana and Chinese characters, with 7,036 glyphs in its largest style. Measured on its pixels, the Mincho style has stems 1 pixel thick, a light weight and a condensed width. It is released under the Public domain license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: KANOU Hiroki
- License: Public domain (credit line: Kappa 20 by KANOU Hiroki, public domain), free for commercial use
- Height: 20 px; sharp at whole multiples (20, 40, 60, 80 px for Kappa 20)
- Writes: Latin, Greek, Cyrillic, Japanese kana and Chinese characters
- Web page: https://tristanulrich.github.io/hashfont-library/f/kappa-20/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/kappa-20

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Mincho | 20 px | 7036 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/kappa-20.ttf | https://tristanulrich.github.io/hashfont-library/files/kappa-20/kappa-20.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/kappa-20/kappa-20.txt |
| Mincho Bold | 20 px | 7036 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/kappa-20-bold.ttf | https://tristanulrich.github.io/hashfont-library/files/kappa-20-bold/kappa-20-bold.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/kappa-20-bold/kappa-20-bold.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/kappa-20.zip

## Use it

On a website:

```css
@font-face { font-family: "Kappa 20"; src: url("kappa-20.woff2") format("woff2"); }
.pixel { font-family: "Kappa 20"; font-size: 40px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 20, 40 or 60.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
