# Elevenfold

Elevenfold is a free monospace pixel font by Astro_2539, 12 pixels tall, based on ZLabs Pixel 12px by Astro_2539. Besides Latin, it writes Greek, Cyrillic, Japanese kana and Chinese characters, with 14,989 glyphs in its largest style. Measured on its pixels, it has stems 1 pixel thick, a regular weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Astro_2539
- License: OFL-1.1 (credit line: Elevenfold by Astro_2539, based on ZLabs Pixel 12px, SIL Open Font License 1.1), free for commercial use
- Height: 12 px; sharp at whole multiples (12, 24, 36, 48 px for Elevenfold)
- Writes: Latin, Latin Extended, Greek, Cyrillic, Japanese kana and Chinese characters
- Web page: https://tristanulrich.github.io/hashfont-library/f/elevenfold/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/elevenfold

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 12 px | 14989 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/elevenfold.ttf | https://tristanulrich.github.io/hashfont-library/files/elevenfold/elevenfold.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/elevenfold/elevenfold.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/elevenfold.zip

## Use it

On a website:

```css
@font-face { font-family: "Elevenfold"; src: url("elevenfold.woff2") format("woff2"); }
.pixel { font-family: "Elevenfold"; font-size: 24px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 12, 24 or 36.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
