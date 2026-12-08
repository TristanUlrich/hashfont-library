# Unifont

Unifont is a free monospace pixel font by Roman Czyborra, Paul Hardy and contributors, in 2 styles, 16 pixels tall. Besides Latin, it writes Greek, Cyrillic, Armenian, Georgian, Hebrew, Arabic, Devanagari, Thai, Japanese kana, Chinese characters and Korean, with 55,530 glyphs in its largest style. Measured on its pixels, the Regular style has stems 1 pixel thick, a light weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Roman Czyborra, Paul Hardy and contributors
- License: OFL-1.1 (credit line: Unifont by Roman Czyborra, Paul Hardy and contributors, SIL Open Font License 1.1), free for commercial use
- Height: 16 px; sharp at whole multiples (16, 32, 48, 64 px for Unifont)
- Writes: Latin, Latin Extended, Greek, Cyrillic, Armenian, Georgian, Hebrew, Arabic, Devanagari, Thai, Japanese kana, Chinese characters and Korean
- Web page: https://tristanulrich.github.io/hashfont-library/f/unifont/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/unifont

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 16 px | 55530 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/unifont.ttf | https://tristanulrich.github.io/hashfont-library/files/unifont/unifont.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/unifont/unifont.txt |
| JP | 16 px | 55530 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/unifont-jp.ttf | https://tristanulrich.github.io/hashfont-library/files/unifont-jp/unifont-jp.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/unifont-jp/unifont-jp.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/unifont.zip

## Use it

On a website:

```css
@font-face { font-family: "Unifont"; src: url("unifont.woff2") format("woff2"); }
.pixel { font-family: "Unifont"; font-size: 32px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 16, 32 or 48.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
