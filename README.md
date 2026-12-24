# Slipstream

[![The title screen: Slipstream, Grand Prix racing, with a race running behind the Start Game button](docs/title.png)](https://gothammm.github.io/slipstream/)

A pixel-art Grand Prix racing game for the browser, in the style of the late 80s. It is written in [Blood](https://github.com/anomalyco/blood).

Three circuits, seven bots with three levels, first and third person views, collisions, penalties and lap times. Nothing is stored: the race lives in the page's memory.

**[Play it in your browser](https://gothammm.github.io/slipstream/)**, on a computer or a phone held sideways.

| First person, Costa Verde | Third person, Neon Bay |
|---|---|
| ![The cockpit, with dials, mirrors and a gearbox, behind a line of cars](docs/first-person.png) | ![A red car seen from behind, racing through a city at night](docs/third-person.png) |

## Play

| Key | What it does |
|---|---|
| W | accelerate |
| A, D | steer |
| Space | brake |
| S | brake, then reverse |
| Shift | boost, which braking refills |
| C | first or third person |
| Esc | pause |

The arrow keys work too. Phones get buttons for both thumbs, and menus answer to taps. On an iPhone, full screen needs Share, then Add to Home Screen.

Moving before the lights go out, running into the car ahead, and every third trip off the track each add five seconds to your time.

## Build

You need Blood 0.0.19 and `wasm-ld` (`brew install lld`).

```sh
blood test --release
sh build.sh
python3 -m http.server 8080 --bind 127.0.0.1 -d site
```

Then open http://127.0.0.1:8080. `site/` is plain static files, so any web server can host it.

## Coverage

[Bloodwork](https://github.com/gothammm/bloodwork) measures which lines the tests run: 93.8% of them. It takes a few minutes, and needs a larger stack than usual because it cannot measure optimized code:

```sh
ulimit -s hard
bloodwork
```

## Layout

| Folder | Contents |
|---|---|
| `engine/` | a small pixel-art 3D engine: screen, camera, models, sprites, text, sound, music, input |
| `game/` | circuits, cars, bots, race rules, menus and pictures |
| `web/` | the page, and the loader that passes keys and touches to the game, and its pixels and sound samples back |

Blood makes everything, down to the colour of each pixel and every sample of sound. WebAssembly cannot reach the browser by itself, so `web/loader.js` starts it, passes input in and shows what comes out. It also handles the phone's buttons, turning and full screen.

## Publish

`sh deploy.sh` runs the tests, builds, and pushes `site/` to the `gh-pages` branch, which GitHub Pages serves.

## License

[MIT](LICENSE)
