# Mini Games

Small pixel-art games written in [Blood](https://github.com/anomalyco/blood). They run in the browser on computers, phones and tablets, and send nothing anywhere. Beaver's Dam keeps how far you came, on your device only.

**[Play them](https://gothammm.github.io/mini-games/)**

| [Slipstream](slipstream/) | [Hippo's Picnic](hippos-picnic/) | [Turtle's Way Home](turtles-way-home/) | [Beaver's Dam](beavers-dam/) |
|---|---|---|---|
| [![The title screen of Slipstream](slipstream/docs/title.png)](https://gothammm.github.io/mini-games/slipstream/) | [![The title screen of Hippo's Picnic](hippos-picnic/docs/title.png)](https://gothammm.github.io/mini-games/hippos-picnic/) | [![The title screen of Turtle's Way Home](turtles-way-home/docs/title.png)](https://gothammm.github.io/mini-games/turtles-way-home/) | [![The title screen of Beaver's Dam](beavers-dam/docs/title.png)](https://gothammm.github.io/mini-games/beavers-dam/) |
| Grand Prix racing on three circuits, in the style of the late 80s | Feed the hippo the answers to little puzzles: patterns, memory, ruling out and first numbers, on islands that never run out | Turn the arrows on a board of hexagons, press go, and see whether the turtle gets home | Fill the gaps of a dam with logs of the right length, let the water come, and see whether it holds |

## Build

The games run on [bloodbit](https://github.com/anything-that-has-blood/bloodbit), an engine in Blood, which is a Git submodule here. You need Blood 0.0.25, CMake, Node 22, Rust and `wasm-ld` (`brew install lld`).

```sh
git clone --recurse-submodules https://github.com/gothammm/mini-games
cd mini-games
sh bloodbit/tools/setup.sh   # once
sh run.sh slipstream         # a game in a window: slipstream, picnic, turtle or beaver
sh test.sh
sh build.sh                  # the site, in site/
python3 -m http.server 8080 --bind 127.0.0.1 -d site
```

Then open http://127.0.0.1:8080. The browser needs WebGPU: Chrome or Edge, Safari 26, or a new Firefox. A first visit to a game loads about 2.4 MB.

Each push to `main` is tested, built and published to GitHub Pages by `.github/workflows/games.yml`. `sh deploy.sh` does the same from your computer.

## The engine

Each game is a `bloodbit.Game` in its `play.blood`, and uses two of the engine's optional packages:

| Package | What it gives a game |
|---|---|
| [`retro`](https://github.com/anything-that-has-blood/bloodbit/blob/main/docs/retro.md) | a 3D world in 256 colours, outlined characters drawn from shapes, waves, notes and tunes |
| [`pixel`](https://github.com/anything-that-has-blood/bloodbit/blob/main/docs/pixel.md) | the picture on the window, sharp at any size, and where the finger is on it |

To take a newer engine, run `git -C bloodbit pull origin main`, then all the tests, and commit the submodule.

## Add a game

1. Make a folder with a `game/` package, with tests, and name it in `workspace.blood`. Copy the `package.blood` of another game, and give the package its own name.
2. Put icons, `site.webmanifest` and `head.html` (the title and the like) into `game/web/`. They go onto its page.
3. Add its name and folder to `build.sh`, and its name to `test.sh` and `run.sh`.
4. Add `docs/title.png`, a wide picture of the title screen, and a `README.md`.
5. Link it from `front/index.html` and from the table above.

## License

[MIT](LICENSE)
