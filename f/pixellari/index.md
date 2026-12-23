# Pixellari

Pixellari is a free proportional pixel font by Zacchary Dempsey-Plante, 16 pixels tall. It draws 317 glyphs, enough for French, German, Spanish and Portuguese. Measured on its pixels, it has stems 2 pixels thick, a regular weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Zacchary Dempsey-Plante
- License: OFL-1.1 (credit line: Pixellari by Zacchary Dempsey-Plante, SIL Open Font License 1.1), free for commercial use
- Height: 16 px; sharp at whole multiples (16, 32, 48, 64 px for Pixellari)
- Writes: Latin and Latin Extended
- Web page: https://tristanulrich.github.io/hashfont-library/f/pixellari/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/pixellari

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 16 px | 317 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pixellari.ttf | https://tristanulrich.github.io/hashfont-library/files/pixellari/pixellari.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pixellari/pixellari.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pixellari.zip

## Use it

On a website:

```css
@font-face { font-family: "Pixellari"; src: url("pixellari.woff2") format("woff2"); }
.pixel { font-family: "Pixellari"; font-size: 32px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 16, 32 or 48.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
