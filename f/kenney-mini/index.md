# Kenney Mini

Kenney Mini is a free monospace and proportional pixel font by Kenney, in 3 styles, 10 pixels tall. It draws 208 glyphs, enough for French, German, Spanish and Portuguese. Measured on its pixels, the Regular style has stems 1 pixel thick, a bold weight and a normal width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Kenney
- License: CC0-1.0 (credit line: Kenney Mini by Kenney, CC0 1.0), free for commercial use
- Height: 10 px; sharp at whole multiples (10, 20, 30, 40 px for Kenney Mini)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/kenney-mini/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/kenney-mini

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 10 px | 208 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/kenney-mini.ttf | https://tristanulrich.github.io/hashfont-library/files/kenney-mini/kenney-mini.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/kenney-mini/kenney-mini.txt |
| Square | 10 px | 208 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/kenney-mini-square.ttf | https://tristanulrich.github.io/hashfont-library/files/kenney-mini-square/kenney-mini-square.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/kenney-mini-square/kenney-mini-square.txt |
| Square Mono | 10 px | 208 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/kenney-mini-square-mono.ttf | https://tristanulrich.github.io/hashfont-library/files/kenney-mini-square-mono/kenney-mini-square-mono.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/kenney-mini-square-mono/kenney-mini-square-mono.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/kenney-mini.zip

## Use it

On a website:

```css
@font-face { font-family: "Kenney Mini"; src: url("kenney-mini.woff2") format("woff2"); }
.pixel { font-family: "Kenney Mini"; font-size: 20px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 10, 20 or 30.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
