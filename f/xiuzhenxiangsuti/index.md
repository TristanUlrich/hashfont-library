# XiuZhenXiangSuTi

XiuZhenXiangSuTi is a free monospace pixel font by yzdnn and Num Kadoma, 8 pixels tall. Besides Latin, it writes Greek, Cyrillic, Japanese kana and Chinese characters, with 12,981 glyphs in its largest style. Measured on its pixels, it has stems 1 pixel thick, a bold weight and a condensed width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: yzdnn and Num Kadoma
- License: OFL-1.1 (credit line: XiuZhenXiangSuTi by yzdnn and Num Kadoma, SIL Open Font License 1.1), free for commercial use
- Height: 8 px; sharp at whole multiples (8, 16, 24, 32 px for XiuZhenXiangSuTi)
- Writes: Latin, Greek, Cyrillic, Japanese kana and Chinese characters
- Web page: https://tristanulrich.github.io/hashfont-library/f/xiuzhenxiangsuti/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/xiuzhen-pixel

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 8 px | 12981 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/xiuzhen-pixel.ttf | https://tristanulrich.github.io/hashfont-library/files/xiuzhen-pixel/xiuzhen-pixel.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/xiuzhen-pixel/xiuzhen-pixel.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/xiuzhenxiangsuti.zip

## Use it

On a website:

```css
@font-face { font-family: "XiuZhenXiangSuTi"; src: url("xiuzhen-pixel.woff2") format("woff2"); }
.pixel { font-family: "XiuZhenXiangSuTi"; font-size: 16px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 8, 16 or 24.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
