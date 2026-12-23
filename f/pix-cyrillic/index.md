# Pix Cyrillic

Pix Cyrillic is a free proportional pixel font by Zacchary Dempsey-Plante and lotva, 19 pixels tall. Besides Latin, it writes Cyrillic, with 401 glyphs in its largest style. Measured on its pixels, it has stems 2 pixels thick, a regular weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Zacchary Dempsey-Plante and lotva
- License: OFL-1.1 (credit line: Pix Cyrillic by Zacchary Dempsey-Plante and lotva, SIL Open Font License 1.1), free for commercial use
- Height: 19 px; sharp at whole multiples (19, 38, 57, 76 px for Pix Cyrillic)
- Writes: Latin, Latin Extended and Cyrillic
- Web page: https://tristanulrich.github.io/hashfont-library/f/pix-cyrillic/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/pix-cyrillic

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 19 px | 401 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pix-cyrillic.ttf | https://tristanulrich.github.io/hashfont-library/files/pix-cyrillic/pix-cyrillic.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pix-cyrillic/pix-cyrillic.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pix-cyrillic.zip

## Use it

On a website:

```css
@font-face { font-family: "Pix Cyrillic"; src: url("pix-cyrillic.woff2") format("woff2"); }
.pixel { font-family: "Pix Cyrillic"; font-size: 38px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 19, 38 or 57.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
