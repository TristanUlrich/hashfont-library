# Retro Pixel

Retro Pixel is a free monospace and proportional pixel font by TakWolf, in 6 styles, from 9 to 20 pixels tall. It draws 115 glyphs. Measured on its pixels, the Cute Mono style has stems 1 pixel thick, a regular weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: TakWolf
- License: OFL-1.1 (credit line: Retro Pixel Cute Mono by TakWolf, SIL Open Font License 1.1), free for commercial use
- Height: 9 to 20 px; sharp at whole multiples (15, 30, 45, 60 px for Retro Pixel Cute Mono)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/retro-pixel/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/retro-pixel-cute-mono

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Petty 5H | 9 px | 95 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/retro-pixel-petty-5h.ttf | https://tristanulrich.github.io/hashfont-library/files/retro-pixel-petty-5h/retro-pixel-petty-5h.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/retro-pixel-petty-5h/retro-pixel-petty-5h.txt |
| Petty 5x5 | 9 px | 95 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/retro-pixel-petty-5x5.ttf | https://tristanulrich.github.io/hashfont-library/files/retro-pixel-petty-5x5/retro-pixel-petty-5x5.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/retro-pixel-petty-5x5/retro-pixel-petty-5x5.txt |
| Arcade | 12 px | 115 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/retro-pixel-arcade.ttf | https://tristanulrich.github.io/hashfont-library/files/retro-pixel-arcade/retro-pixel-arcade.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/retro-pixel-arcade/retro-pixel-arcade.txt |
| Cute Mono | 15 px | 111 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/retro-pixel-cute-mono.ttf | https://tristanulrich.github.io/hashfont-library/files/retro-pixel-cute-mono/retro-pixel-cute-mono.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/retro-pixel-cute-mono/retro-pixel-cute-mono.txt |
| Cute Prop | 15 px | 111 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/retro-pixel-cute-prop.ttf | https://tristanulrich.github.io/hashfont-library/files/retro-pixel-cute-prop/retro-pixel-cute-prop.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/retro-pixel-cute-prop/retro-pixel-cute-prop.txt |
| Thick | 20 px | 110 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/retro-pixel-thick.ttf | https://tristanulrich.github.io/hashfont-library/files/retro-pixel-thick/retro-pixel-thick.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/retro-pixel-thick/retro-pixel-thick.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/retro-pixel.zip

## Use it

On a website:

```css
@font-face { font-family: "Retro Pixel"; src: url("retro-pixel-cute-mono.woff2") format("woff2"); }
.pixel { font-family: "Retro Pixel"; font-size: 30px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 15, 30 or 45.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
