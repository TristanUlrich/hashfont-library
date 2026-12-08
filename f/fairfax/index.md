# Fairfax

Fairfax is a free monospace pixel font by Rebecca Bettencourt (Kreative Software), in 8 styles, from 15 to 16 pixels tall. Besides Latin, it writes Greek, Cyrillic, Armenian, Hebrew, Thai and Japanese kana, with 6,351 glyphs in its largest style. Measured on its pixels, the Hax style has stems 1 pixel thick, a regular weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Rebecca Bettencourt (Kreative Software)
- License: OFL-1.1 (credit line: Fairfax Hax by Rebecca Bettencourt (Kreative Software), SIL Open Font License 1.1), free for commercial use
- Height: 15 to 16 px; sharp at whole multiples (16, 32, 48, 64 px for Fairfax Hax)
- Writes: Latin, Latin Extended, Greek, Cyrillic, Armenian, Hebrew, Thai and Japanese kana
- Web page: https://tristanulrich.github.io/hashfont-library/f/fairfax/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/fairfax-hax

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| SM Italic | 15 px | 5468 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/fairfax-sm-italic.ttf | https://tristanulrich.github.io/hashfont-library/files/fairfax-sm-italic/fairfax-sm-italic.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/fairfax-sm-italic/fairfax-sm-italic.txt |
| Hax | 16 px | 6351 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/fairfax-hax.ttf | https://tristanulrich.github.io/hashfont-library/files/fairfax-hax/fairfax-hax.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/fairfax-hax/fairfax-hax.txt |
| Italic | 16 px | 6351 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/fairfax-italic.ttf | https://tristanulrich.github.io/hashfont-library/files/fairfax-italic/fairfax-italic.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/fairfax-italic/fairfax-italic.txt |
| Regular | 16 px | 6351 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/fairfax-regular.ttf | https://tristanulrich.github.io/hashfont-library/files/fairfax-regular/fairfax-regular.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/fairfax-regular/fairfax-regular.txt |
| Serif | 16 px | 6351 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/fairfax-serif.ttf | https://tristanulrich.github.io/hashfont-library/files/fairfax-serif/fairfax-serif.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/fairfax-serif/fairfax-serif.txt |
| SM | 16 px | 5468 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/fairfax-sm.ttf | https://tristanulrich.github.io/hashfont-library/files/fairfax-sm/fairfax-sm.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/fairfax-sm/fairfax-sm.txt |
| Bold | 16 px | 6351 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/fairfax-bold.ttf | https://tristanulrich.github.io/hashfont-library/files/fairfax-bold/fairfax-bold.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/fairfax-bold/fairfax-bold.txt |
| SM Bold | 16 px | 5468 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/fairfax-sm-bold.ttf | https://tristanulrich.github.io/hashfont-library/files/fairfax-sm-bold/fairfax-sm-bold.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/fairfax-sm-bold/fairfax-sm-bold.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/fairfax.zip

## Use it

On a website:

```css
@font-face { font-family: "Fairfax"; src: url("fairfax-hax.woff2") format("woff2"); }
.pixel { font-family: "Fairfax"; font-size: 32px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 16, 32 or 48.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
