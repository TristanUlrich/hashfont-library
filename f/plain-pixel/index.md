# Plain Pixel

Plain Pixel is a free monospace pixel font by Douglas Vautour, 28 pixels tall. Besides Latin, it writes Greek, Cyrillic, Armenian, Georgian, Hebrew, Arabic, Devanagari, Thai, Japanese kana, Chinese characters and Korean, with 20,439 glyphs in its largest style. Measured on its pixels, it has stems 1 pixel thick, a light weight and a condensed width. It is released under the CC-BY-4.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Douglas Vautour
- License: CC-BY-4.0 (credit line: Plain Pixel by Douglas Vautour, Creative Commons Attribution 4.0, converted to the hashfont format), free for commercial use
- Height: 28 px; sharp at whole multiples (28, 56, 84, 112 px for Plain Pixel)
- Writes: Latin, Latin Extended, Greek, Cyrillic, Armenian, Georgian, Hebrew, Arabic, Devanagari, Thai, Japanese kana, Chinese characters and Korean
- Web page: https://tristanulrich.github.io/hashfont-library/f/plain-pixel/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/plain-pixel

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 28 px | 20439 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/plain-pixel.ttf | https://tristanulrich.github.io/hashfont-library/files/plain-pixel/plain-pixel.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/plain-pixel/plain-pixel.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/plain-pixel.zip

## Use it

On a website:

```css
@font-face { font-family: "Plain Pixel"; src: url("plain-pixel.woff2") format("woff2"); }
.pixel { font-family: "Plain Pixel"; font-size: 56px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 28, 56 or 84.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
