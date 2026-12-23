# Home Video

Home Video is a free monospace pixel font by GGBotNet, 18 pixels tall. Besides Latin, it writes Greek and Cyrillic, with 1,135 glyphs in its largest style. Measured on its pixels, it has stems 2 pixels thick, a regular weight and a normal width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: GGBotNet
- License: CC0-1.0 (credit line: Home Video by GGBotNet, CC0 1.0), free for commercial use
- Height: 18 px; sharp at whole multiples (18, 36, 54, 72 px for Home Video)
- Writes: Latin, Latin Extended, Greek and Cyrillic
- Web page: https://tristanulrich.github.io/hashfont-library/f/home-video/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/home-video

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 18 px | 1135 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/home-video.ttf | https://tristanulrich.github.io/hashfont-library/files/home-video/home-video.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/home-video/home-video.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/home-video.zip

## Use it

On a website:

```css
@font-face { font-family: "Home Video"; src: url("home-video.woff2") format("woff2"); }
.pixel { font-family: "Home Video"; font-size: 36px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 18, 36 or 54.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
