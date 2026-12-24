# Bronzeling

Bronzeling is a free proportional pixel font by Mohamad Darvishi, in 3 styles, 20 pixels tall, based on Rooyin by Mohamad Darvishi. Besides Latin, it writes Arabic, with 508 glyphs in its largest style. Measured on its pixels, the Regular style has stems 1 pixel thick, a regular weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Mohamad Darvishi
- License: OFL-1.1 (credit line: Bronzeling by Mohamad Darvishi, based on Rooyin, SIL Open Font License 1.1), free for commercial use
- Height: 20 px; sharp at whole multiples (20, 40, 60, 80 px for Bronzeling)
- Writes: Latin and Arabic
- Web page: https://tristanulrich.github.io/hashfont-library/f/bronzeling/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/bronzeling

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 20 px | 508 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/bronzeling.ttf | https://tristanulrich.github.io/hashfont-library/files/bronzeling/bronzeling.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/bronzeling/bronzeling.txt |
| Dots | 20 px | 508 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/bronzeling-dots.ttf | https://tristanulrich.github.io/hashfont-library/files/bronzeling-dots/bronzeling-dots.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/bronzeling-dots/bronzeling-dots.txt |
| Bold | 20 px | 508 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/bronzeling-bold.ttf | https://tristanulrich.github.io/hashfont-library/files/bronzeling-bold/bronzeling-bold.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/bronzeling-bold/bronzeling-bold.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/bronzeling.zip

## Use it

On a website:

```css
@font-face { font-family: "Bronzeling"; src: url("bronzeling.woff2") format("woff2"); }
.pixel { font-family: "Bronzeling"; font-size: 40px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 20, 40 or 60.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
