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

| Tunnels and springs | A plan that goes round in a circle |
|---|---|
| ![A large board with the two ends of a tunnel and two springs](docs/springs.png) | ![A turtle that went in a circle, with the circle and its arrows marked in red](docs/circle.png) |

## How it plays

- Everything that can be changed is orange, or floats. A tap turns it one step.
- On a plain tile the turtle walks straight on. On an arrow it goes where the arrow points.
- The green button sends it off. Nothing can be changed while it walks, so the plan comes first. The button is red then, and stops the walk.
- When it goes wrong the turtle is back at the start, the board stays as it was set, and footprints show where it went. A tap ends the pause.
- Red rings show where it went wrong and what was missing, until something on the board changes.
- The turtle thinks of what it needed: the key for a gate, the strawberries it left behind, or its own house when it knocked at the wrong one.
- A turtle that comes the same way a second time would go round for ever, so it gets dizzy at once. The circle and every arrow in it turn red: one of those has to change.
- After three wrong plans, or a long wait, a hand shows the next thing to turn.

The small tiles on the title go straight to a stage. The big button goes on with the current one.

| Stage | What is new |
|---|---|
| Arrows | one arrow with two ways to point, then more of both |
| Berries | the house opens only once all the strawberries are found, so the shortest way may be wrong |
| Bends | pieces of path that have to join up: first one straight piece, then one bend, then several |
| Logs | a tap floats the log to its other place, as a bridge |
| Keys | the key has to come before the gate |
| Tunnels | who goes into one hole comes out of the other and walks on the same way |
| Springs | a spring throws the turtle over the next tile, whatever is there |
| Two turtles | one plan for both, and each has a house of its own colour |

- The game makes up every board. It lays a way home first and then hides it, so every board can be solved and none is solved already.
- There are 41 small steps, up to boards of six by five tiles with nearly everything at once. Two boards that go well lead to the next step, and a board that goes badly leads back one, but never out of the stage.
- Five boards make a trip. After it there is a party, another little turtle joins, and the next trip is in another country with new colours: grass, sand, snow, sweets, clouds, mushrooms or the moon.

On an iPad or iPhone, use Share, then Add to Home Screen, for a full screen.

## Build

Set up the engine once, as the [README of all games](../README.md#build) says. Then, in the folder above this one:

```sh
sh run.sh turtle
```

## Layout

| Folder | What is in it |
|---|---|
| [`../bloodbit/`](https://github.com/anything-that-has-blood/bloodbit) | the engine. This game uses its canvas and its hexagons, from the package `retro` |
| `game/` | the board and its rules, turtles, countries, tune and pictures |
| `game/web/` | the icons, and what the game adds to the page of the engine |

All the pictures and sounds are made by the code. There are no image or audio files in the game, apart from its icon.
