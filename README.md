# Mini Games

Small pixel-art games written in [Blood](https://github.com/anomalyco/blood). They run in the browser on computers, phones and tablets, and store nothing.

**[Play them](https://gothammm.github.io/mini-games/)**

| [Slipstream](slipstream/) | [Hippo's Picnic](hippos-picnic/) | [Turtle's Way Home](turtles-way-home/) |
|---|---|---|
| [![The title screen of Slipstream](slipstream/docs/title.png)](https://gothammm.github.io/mini-games/slipstream/) | [![The title screen of Hippo's Picnic](hippos-picnic/docs/title.png)](https://gothammm.github.io/mini-games/hippos-picnic/) | [![The title screen of Turtle's Way Home](turtles-way-home/docs/title.png)](https://gothammm.github.io/mini-games/turtles-way-home/) |
| Grand Prix racing on three circuits, in the style of the late 80s | Feed the hippo the answers to little puzzles: patterns, memory, ruling out and first numbers, on islands that never run out | Turn the arrows on a board of hexagons, press go, and see whether the turtle gets home |

## Build

You need Blood 0.0.23 and `wasm-ld` (`brew install lld`).

```sh
blood test --release
sh build.sh
python3 -m http.server 8080 --bind 127.0.0.1 -d site
```

Then open http://127.0.0.1:8080. To build one game, run its own `build.sh`.

`sh deploy.sh` tests and builds everything, then publishes `site/` to GitHub Pages.

## The engine

`engine/` is a Blood package that the games share. A game pays only for what it uses, because the compiler leaves the rest out.

| Files | What they give a game |
|---|---|
| `screen`, `mesh`, `math`, `text` | a 3D world in 256 colours: camera, models, sprites, text |
| `canvas`, `letters` | shaded 2D shapes that become outlined characters, at any size and tilt, and thick hexagons for boards |
| `sound`, `music`, `band` | waves, noise, beeps, tunes, and many notes at once |
| `input`, `finger` | buttons, tap areas, and one finger that drags |
| `web/sound.js` | plays a game's samples in the page, and starts afresh after a trip to another app |
| `dice` | chance that can be repeated, and smooth movement |

A change to the engine reaches every game, so run all the tests after one.

## Add a game

1. Make a folder with a `game/` package that depends on `../../engine`, with tests, and name it in `workspace.blood`.
2. Add a `build.sh` that writes a static site to `site/` in that folder, with only relative links.
3. Add `docs/title.png`, a wide picture of the title screen, and a `README.md`.
4. Link it from `front/index.html` and from the table above.

## License

[MIT](LICENSE)
