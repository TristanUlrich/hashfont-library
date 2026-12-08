# Silkscreen

Silkscreen is a free proportional pixel font by Jason Kottke, in 2 styles, 10 pixels tall. It draws 223 glyphs, enough for French, German, Spanish and Portuguese. Measured on its pixels, the Regular style has stems 1 pixel thick, a bold weight and a wide width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Jason Kottke
- License: OFL-1.1 (credit line: Silkscreen by Jason Kottke, SIL Open Font License 1.1), free for commercial use
- Height: 10 px; sharp at whole multiples (10, 20, 30, 40 px for Silkscreen)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/silkscreen/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/silkscreen

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 10 px | 223 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/silkscreen.ttf | https://tristanulrich.github.io/hashfont-library/files/silkscreen/silkscreen.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/silkscreen/silkscreen.txt |
| Bold | 10 px | 223 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/silkscreen-bold.ttf | https://tristanulrich.github.io/hashfont-library/files/silkscreen-bold/silkscreen-bold.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/silkscreen-bold/silkscreen-bold.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/silkscreen.zip

## Use it

On a website:

```css
@font-face { font-family: "Silkscreen"; src: url("silkscreen.woff2") format("woff2"); }
.pixel { font-family: "Silkscreen"; font-size: 20px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 10, 20 or 30.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
