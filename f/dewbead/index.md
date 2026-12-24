# Dewbead

Dewbead is a free monospace pixel font by Astro_2539, in 2 styles, from 12 to 16 pixels tall, based on ZLabs RoundPix 12px by Astro_2539. Besides Latin, it writes Greek, Cyrillic, Japanese kana and Chinese characters, with 12,966 glyphs in its largest style. Measured on its pixels, the 12 style has stems 1 pixel thick, a light weight and a condensed width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Astro_2539
- License: OFL-1.1 (credit line: Dewbead 12 by Astro_2539, based on ZLabs RoundPix 12px, SIL Open Font License 1.1), free for commercial use
- Height: 12 to 16 px; sharp at whole multiples (12, 24, 36, 48 px for Dewbead 12)
- Writes: Latin, Greek, Cyrillic, Japanese kana and Chinese characters
- Web page: https://tristanulrich.github.io/hashfont-library/f/dewbead/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/dewbead-12

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 12 | 12 px | 12966 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/dewbead-12.ttf | https://tristanulrich.github.io/hashfont-library/files/dewbead-12/dewbead-12.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/dewbead-12/dewbead-12.txt |
| 16 | 16 px | 7834 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/dewbead-16.ttf | https://tristanulrich.github.io/hashfont-library/files/dewbead-16/dewbead-16.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/dewbead-16/dewbead-16.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/dewbead.zip

## Use it

On a website:

```css
@font-face { font-family: "Dewbead"; src: url("dewbead-12.woff2") format("woff2"); }
.pixel { font-family: "Dewbead"; font-size: 24px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 12, 24 or 36.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
