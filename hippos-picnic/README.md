# Hippo's Picnic

**[Play it in your browser](https://gothammm.github.io/mini-games/hippos-picnic/)**

![The title: a purple hippo on a picnic blanket, with a big green button](docs/title.png)

A gentle maths game for children of about four and five. The hippo thinks of something to work out, and the child feeds it the answer. There are no words to read, no timer and no way to lose.

It is written in [Blood](https://github.com/anomalyco/blood) and runs in the browser on phones, tablets and computers, either way up. Progress is kept on the device, and nothing is sent anywhere.

| Adding | Taking away |
|---|---|
| ![Two groups of food with a plus between them, and plates with different piles](docs/adding.png) | ![Some foods are crossed out](docs/taking.png) |

| A missing number | A party after every picnic |
|---|---|
| ![A sum with a gap, and cookies with numbers on](docs/missing.png) | ![The hippo dances with its friends](docs/party.png) |

## How it plays

Drag food to the hippo's mouth, or just tap it.

| The hippo thinks of | What it teaches | Hardest |
|---|---|---|
| a food and a number | counting, with a higher note for each bite | 10 |
| a number, or some dots | how many a number is | 10 |
| a row that repeats, with a gap | patterns | three foods |
| two groups with a plus | adding | sums to 20 |
| a group with some crossed out | taking away | from 20 |
| 3 + ? = 5 | the missing number | sums to 20 |
| 2, 4, 6, ? | counting on, back, and in twos, threes and fives | 20 |

The first picnic opens with a food or a splash of paint to match, to learn how to feed it.

- Sums begin as food to count. Later they are written in numbers, and the answers are cookies with numbers on.
- After a right answer the hippo counts up to it, one note for each number.
- A wrong answer is handed back with a shake of the head. After two of them, or a long wait, the right one wiggles.
- Each kind of question has 13 small steps. It gets harder after two right first tries, and easier after two wrong answers to one question. A single slip costs nothing.
- Taking away joins in once adding begins to go well, and the missing number later.
- It remembers how hard each kind of question has become, the friends, and the music. To start afresh, clear the site's data in the browser.
- Six answers fill the hippo up. It burps, dances, and a new friend joins the picnic.
- Tickling the hippo works too. The note in the corner turns the music off.

On an iPad or iPhone, use Share, then Add to Home Screen, for a full screen.

## Build

You need Blood 0.0.19 and `wasm-ld` (`brew install lld`).

```sh
blood test --release
cd hippos-picnic
sh build.sh
python3 -m http.server 8080 --bind 127.0.0.1 -d site
```

Then open http://127.0.0.1:8080. `site/` is plain static files, so any web server can host it.

## Layout

| Folder | What is in it |
|---|---|
| [`../engine/`](../engine/) | the engine all the games share. This one uses its canvas of outlined characters |
| `game/` | the hippo, foods, friends, meadow, questions, tune and rules |
| `web/` | the page, and the little JavaScript that connects it to the game |

All the pictures and sounds are made by the code. There are no image or audio files in the game, apart from its icon.
