# ChangBanDianSong 16

ChangBanDianSong 16 is a free monospace pixel font by yzdnn and Keitarou Hiraki, 16 pixels tall. Besides Latin, it writes Greek, Cyrillic, Japanese kana and Chinese characters, with 15,046 glyphs in its largest style. Measured on its pixels, it has stems 2 pixels thick, a regular weight and a condensed width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: yzdnn and Keitarou Hiraki
- License: OFL-1.1 (credit line: ChangBanDianSong 16 by yzdnn and Keitarou Hiraki, SIL Open Font License 1.1), free for commercial use
- Height: 16 px; sharp at whole multiples (16, 32, 48, 64 px for ChangBanDianSong 16)
- Writes: Latin, Latin Extended, Greek, Cyrillic, Japanese kana and Chinese characters
- Web page: https://tristanulrich.github.io/hashfont-library/f/changbandiansong-16/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/changban-song-16

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 16 px | 15046 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/changban-song-16.ttf | https://tristanulrich.github.io/hashfont-library/files/changban-song-16/changban-song-16.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/changban-song-16/changban-song-16.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/changbandiansong-16.zip

## Use it

On a website:

```css
@font-face { font-family: "ChangBanDianSong 16"; src: url("changban-song-16.woff2") format("woff2"); }
.pixel { font-family: "ChangBanDianSong 16"; font-size: 32px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 16, 32 or 48.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
