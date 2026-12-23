# Pixelated Elegance

Pixelated Elegance is a free proportional pixel font by GGBotNet, 8 pixels tall. Besides Latin, it writes Hebrew, with 267 glyphs in its largest style. Measured on its pixels, it has stems 1 pixel thick, a regular weight and a wide width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: GGBotNet
- License: CC0-1.0 (credit line: Pixelated Elegance by GGBotNet, CC0 1.0), free for commercial use
- Height: 8 px; sharp at whole multiples (8, 16, 24, 32 px for Pixelated Elegance)
- Writes: Latin and Hebrew
- Web page: https://tristanulrich.github.io/hashfont-library/f/pixelated-elegance/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/pixelated-elegance

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 8 px | 267 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pixelated-elegance.ttf | https://tristanulrich.github.io/hashfont-library/files/pixelated-elegance/pixelated-elegance.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/pixelated-elegance/pixelated-elegance.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/pixelated-elegance.zip

## Use it

On a website:

```css
@font-face { font-family: "Pixelated Elegance"; src: url("pixelated-elegance.woff2") format("woff2"); }
.pixel { font-family: "Pixelated Elegance"; font-size: 16px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 8, 16 or 24.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
