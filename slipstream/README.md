# Slipstream

[![The title screen: Slipstream, Grand Prix racing, with a race running behind the Start Game button](docs/title.png)](https://gothammm.github.io/mini-games/slipstream/)

A pixel-art Grand Prix racing game for the browser, in the style of the late 80s. It is written in [Blood](https://github.com/anomalyco/blood).

Three circuits, seven bots with three levels, first and third person views, collisions, penalties and lap times. Nothing is stored: the race lives in the page's memory.

**[Play it in your browser](https://gothammm.github.io/mini-games/slipstream/)**, on a computer or a phone held sideways.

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

The arrow keys work too. A gamepad works, and phones get buttons for both thumbs. Menus answer to taps. On an iPhone, full screen needs Share, then Add to Home Screen.

Moving before the lights go out, running into the car ahead, and every third trip off the track each add five seconds to your time.

## Build

Set up the engine once, as the [README of all games](../README.md#build) says. Then, in the folder above this one:

```sh
sh run.sh slipstream
```

## Layout

| Folder | Contents |
|---|---|
| [`../bloodbit/`](https://github.com/anything-that-has-blood/bloodbit) | the engine. This game uses its 3D screen in 256 colours, from the package `retro` |
| `game/` | circuits, cars, bots, race rules, menus and pictures |
| `game/web/` | the icons, and what the game adds to the page of the engine |

Blood makes everything, down to the colour of each pixel and every sample of sound.

## License

[MIT](../LICENSE)
