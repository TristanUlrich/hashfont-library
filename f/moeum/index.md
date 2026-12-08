# Moeum

Moeum is a free monospace pixel font by Eunbin Jeong (Dalgona), in 2 styles, 16 pixels tall, based on Neo Dunggeunmo by Eunbin Jeong (Dalgona). Besides Latin, it writes Korean, with 12,480 glyphs in its largest style. Measured on its pixels, the Regular style has stems 2 pixels thick, a bold weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Eunbin Jeong (Dalgona)
- License: OFL-1.1 (credit line: Moeum by Eunbin Jeong (Dalgona), based on Neo Dunggeunmo, SIL Open Font License 1.1), free for commercial use
- Height: 16 px; sharp at whole multiples (16, 32, 48, 64 px for Moeum)
- Writes: Latin and Korean
- Web page: https://tristanulrich.github.io/hashfont-library/f/moeum/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/moeum

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 16 px | 12480 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/moeum.ttf | https://tristanulrich.github.io/hashfont-library/files/moeum/moeum.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/moeum/moeum.txt |
| Code | 16 px | 12480 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/moeum-code.ttf | https://tristanulrich.github.io/hashfont-library/files/moeum-code/moeum-code.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/moeum-code/moeum-code.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/moeum.zip

## Use it

On a website:

```css
@font-face { font-family: "Moeum"; src: url("moeum.woff2") format("woff2"); }
.pixel { font-family: "Moeum"; font-size: 32px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 16, 32 or 48.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
