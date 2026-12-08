# Misaki

Misaki is a free monospace pixel font by Num Kadoma, in 3 styles, 8 pixels tall. Besides Latin, it writes Greek, Cyrillic, Japanese kana and Chinese characters, with 7,169 glyphs in its largest style. Measured on its pixels, the Gothic style has stems 1 pixel thick, a regular weight and a condensed width. It is released under the LicenseRef-Misaki license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Num Kadoma
- License: LicenseRef-Misaki (credit line: Misaki Gothic by Num Kadoma, LicenseRef-Misaki), free for commercial use
- Height: 8 px; sharp at whole multiples (8, 16, 24, 32 px for Misaki Gothic)
- Writes: Latin, Greek, Cyrillic, Japanese kana and Chinese characters
- Web page: https://tristanulrich.github.io/hashfont-library/f/misaki/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/misaki-gothic

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Gothic | 8 px | 7169 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/misaki-gothic.ttf | https://tristanulrich.github.io/hashfont-library/files/misaki-gothic/misaki-gothic.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/misaki-gothic/misaki-gothic.txt |
| Gothic 2nd | 8 px | 7168 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/misaki-gothic-2nd.ttf | https://tristanulrich.github.io/hashfont-library/files/misaki-gothic-2nd/misaki-gothic-2nd.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/misaki-gothic-2nd/misaki-gothic-2nd.txt |
| Mincho | 8 px | 7169 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/misaki-mincho.ttf | https://tristanulrich.github.io/hashfont-library/files/misaki-mincho/misaki-mincho.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/misaki-mincho/misaki-mincho.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/misaki.zip

## Use it

On a website:

```css
@font-face { font-family: "Misaki"; src: url("misaki-gothic.woff2") format("woff2"); }
.pixel { font-family: "Misaki"; font-size: 16px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 8, 16 or 24.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
