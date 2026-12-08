# Curie

Curie is a free monospace pixel font by Akshay Oppiliappan, in 3 styles, 12 pixels tall. It draws 429 glyphs, enough for French, German, Spanish and Portuguese. Measured on its pixels, the Regular style has stems 1 pixel thick, a regular weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Akshay Oppiliappan
- License: OFL-1.1 (credit line: Curie by Akshay Oppiliappan, SIL Open Font License 1.1), free for commercial use
- Height: 12 px; sharp at whole multiples (12, 24, 36, 48 px for Curie)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/curie/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/curie

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 12 px | 429 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/curie.ttf | https://tristanulrich.github.io/hashfont-library/files/curie/curie.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/curie/curie.txt |
| Italic | 12 px | 417 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/curie-italic.ttf | https://tristanulrich.github.io/hashfont-library/files/curie-italic/curie-italic.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/curie-italic/curie-italic.txt |
| Bold | 12 px | 417 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/curie-bold.ttf | https://tristanulrich.github.io/hashfont-library/files/curie-bold/curie-bold.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/curie-bold/curie-bold.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/curie.zip

## Use it

On a website:

```css
@font-face { font-family: "Curie"; src: url("curie.woff2") format("woff2"); }
.pixel { font-family: "Curie"; font-size: 24px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 12, 24 or 36.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
