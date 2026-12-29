# Beaver's Dam

**[Play it in your browser](https://gothammm.github.io/mini-games/beavers-dam/)**

![The title: a beaver on a log in a river](docs/title.png)

A gentle game about lengths and first sums. Fill the gaps of a dam with logs, let the water come, and see whether it holds. There are no words to read, no timer and no way to lose.

It is written in [Blood](https://github.com/anomalyco/blood) and runs in the browser on phones, tablets and computers, either way up. How many dams stand is kept on the device, and nowhere else. Nothing is sent anywhere.

| Too long: that much sticks out | Water runs through what is open |
|---|---|
| ![A log of five in a gap of three, with the part that sticks out marked](docs/long.png) | ![Water that falls through an open gap](docs/leak.png) |

| Two logs together | The dam holds, and a duck moves in |
|---|---|
| ![A gap with one log in it and more logs on the pile](docs/meadow.png) | ![The beaver cheers, and a duck swims behind the dam](docs/holds.png) |

| The saw cuts a log at one of its rings | Halves and quarters |
|---|---|
| ![Two logs whose rings light up red, and the saw button](docs/saw.png) | ![Gaps and logs with short notches for quarters](docs/quarters.png) |

![The map: six parts of a river, each with a bar that fills](docs/map.png)

## How it plays

- Drag a log into a gap, or tap it. A tap on a log in the dam sends it back to the pile.
- The rings on a log and the squares of a gap have the same width, so they can be counted against each other.
- A log that is too long shows for a moment how far it sticks out, and goes back.
- The green button lets the water come. What is still open leaks and is marked, and all logs stay where they are.
- After three leaks, or a long wait, a hand shows the next log. It also shows how the first dam works.
- In the Rapids and on the Lake there is a saw. Tap it, then tap a ring of a log to cut there. The dots on the button count the cuts that are left. After the last one it turns into an arrow that begins the dam anew.
- Longer logs sound lower.

| Part of the river | Dams | What is new |
|---|---|---|
| The Stream | 8 | one log for each gap, then two and three gaps at once |
| The Meadow | 10 | two or three logs together make a length, up to ten |
| The Forest | 12 | each log has to go where no other would do |
| The Rapids | 12 | logs that have to be sawn |
| The Old Mill | 12 | halves, and then quarters |
| The Great Lake | 10 | everything together, and after that new dams without end |

- The map shows how far each part has come. Any part can be chosen from the start. A finished one starts over with other dams, and the Lake goes on for ever.
- The game makes up every dam. It cuts the logs from the gaps first, so every dam can be built.

On an iPad or iPhone, use Share, then Add to Home Screen, for a full screen.

## Build

Set up the engine once, as the [README of all games](../README.md#build) says. Then, in the folder above this one:

```sh
sh run.sh beaver
```

## Layout

| Folder | What is in it |
|---|---|
| [`../bloodbit/`](https://github.com/anything-that-has-blood/bloodbit) | the engine. This game uses its canvas of outlined characters, from the package `retro` |
| `game/` | the dams and their rules, the beaver and its friends, tune and pictures |
| `game/web/` | the icons, and what the game adds to the page of the engine |

All the pictures and sounds are made by the code. There are no image or audio files in the game, apart from its icon.
