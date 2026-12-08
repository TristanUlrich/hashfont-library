# GB Song

GB Song is a free proportional pixel font by Institute of Software, Academia Sinica, in 2 styles, from 16 to 24 pixels tall. Besides Latin, it writes Greek, Cyrillic, Japanese kana and Chinese characters, with 7,445 glyphs in its largest style. Measured on its pixels, the 16 px style has stems 1 pixel thick, a light weight and a condensed width. It is released under the ISAS license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Institute of Software, Academia Sinica
- License: ISAS license (credit line: GB Song 16 by Institute of Software, Academia Sinica, ISAS license), free for commercial use
- Height: 16 to 24 px; sharp at whole multiples (16, 32, 48, 64 px for GB Song 16)
- Writes: Latin, Greek, Cyrillic, Japanese kana and Chinese characters
- Web page: https://tristanulrich.github.io/hashfont-library/f/gb-song/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/gb-song-16

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| 16 px | 16 px | 7445 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/gb-song-16.ttf | https://tristanulrich.github.io/hashfont-library/files/gb-song-16/gb-song-16.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/gb-song-16/gb-song-16.txt |
| 24 px | 24 px | 7445 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/gb-song-24.ttf | https://tristanulrich.github.io/hashfont-library/files/gb-song-24/gb-song-24.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/gb-song-24/gb-song-24.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/gb-song.zip

## Use it

On a website:

```css
@font-face { font-family: "GB Song"; src: url("gb-song-16.woff2") format("woff2"); }
.pixel { font-family: "GB Song"; font-size: 32px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 16, 32 or 48.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
