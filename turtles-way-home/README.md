# Turtle's Way Home

**[Play it in your browser](https://gothammm.github.io/mini-games/turtles-way-home/)**

![The title: a turtle with its little ones on a field of hexagons](docs/title.png)

A gentle planning game. Turn the arrows on the board, press go, and watch the turtle follow them. If it ends up in the water, change the plan and try again. There are no words to read, no timer and no way to lose.

It is written in [Blood](https://github.com/anomalyco/blood) and runs in the browser on phones, tablets and computers, either way up. Nothing is stored or sent anywhere, so every visit starts afresh.

| Arrows and berries | Path pieces |
|---|---|
| ![A board with arrows and strawberries](docs/berries.png) | ![A board with pieces of path to turn](docs/bends.png) |

| A log, a key and a gate | Two turtles, two homes |
|---|---|
| ![A board with a floating log and a locked gate](docs/keys.png) | ![Two turtles on one board, each with a house of its own colour](docs/two.png) |

## How it plays

- Everything that can be changed is orange, or floats. A tap turns it one step.
- On a plain tile the turtle walks straight on. On an arrow it goes where the arrow points.
- The green button sends it off. Nothing can be changed while it walks, so the plan comes first.
- After a splash or a bump the turtle is back at the start, the board stays as it was set, and footprints show where it went.
- After three wrong plans, or a long wait, a hand shows the next thing to turn.

The small tiles on the title go straight to a stage. The big button goes on with the current one.

| Stage | What is new |
|---|---|
| Arrows | one arrow with two ways to point, then more of both |
| Berries | the house opens only once all the strawberries are found, so the shortest way may be wrong |
| Bends | pieces of path that have to join up: first one straight piece, then one bend, then several |
| Logs | a tap floats the log to its other place, as a bridge |
| Keys | the key has to come before the gate |
| Two turtles | one plan for both, and each has a house of its own colour |

- The game makes up every board. It lays a way home first and then hides it, so every board can be solved and none is solved already.
- There are 23 small steps. Two boards that go well lead to the next step, and a board that goes badly leads back one, but never out of the stage.
- Five boards make a trip. After it there is a party, another little turtle joins, and the next trip is in another country with new colours: grass, sand, snow, sweets, clouds, mushrooms or the moon.

On an iPad or iPhone, use Share, then Add to Home Screen, for a full screen.

## Build

You need Blood 0.0.23 and `wasm-ld` (`brew install lld`).

```sh
blood test --release
cd turtles-way-home
sh build.sh
python3 -m http.server 8080 --bind 127.0.0.1 -d site
```

Then open http://127.0.0.1:8080. `site/` is plain static files, so any web server can host it.

## Layout

| Folder | What is in it |
|---|---|
| [`../engine/`](../engine/) | the engine all the games share. This one uses its canvas and its hexagons |
| `game/` | the board and its rules, turtles, countries, tune and pictures |
| `web/` | the page, and the little JavaScript that connects it to the game |

All the pictures and sounds are made by the code. There are no image or audio files in the game, apart from its icon.
