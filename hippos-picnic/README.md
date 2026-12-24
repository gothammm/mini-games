# Hippo's Picnic

**[Play it in your browser](https://gothammm.github.io/mini-games/hippos-picnic/)**

![The title: a purple hippo on a picnic blanket, with a big green button](docs/title.png)

A gentle puzzle game about patterns, memory and first numbers. The hippo thinks of a little puzzle, and you feed it the answer. There are no words to read, no timer and no way to lose.

It is written in [Blood](https://github.com/anomalyco/blood) and runs in the browser on phones, tablets and computers, either way up. Nothing is stored or sent anywhere, so every visit starts afresh.

| What is missing? | Which is the odd one out? |
|---|---|
| ![A row of foods that repeats, with a gap](docs/pattern.png) | ![Four plates, of which one has a different number of foods](docs/odd.png) |

| This is to that as... | A party after every picnic |
|---|---|
| ![One food becomes three, so what does the other become?](docs/puzzle.png) | ![The hippo dances with its friends](docs/party.png) |

## How it plays

Drag food to the hippo's mouth, or just tap it.

A picnic has six questions. It opens with an easy one, and the rest come in a new order each time.

| The hippo thinks of | What it trains | Easiest | Hardest |
|---|---|---|---|
| a food, or a splash of paint | matching and colours | | |
| a food and a number | counting | 2 | 10 |
| a row that repeats, with a gap | patterns | two foods in turn | three foods, with a gap in the middle |
| three dots and a star | the odd one out | a different food | a different number, or a vegetable among fruit |
| foods that then disappear | memory | one food | three, in the right order |
| 1 apple → 2 apples, 1 pear → ? | reasoning | 1 becomes 2 | 4 becomes 1, or 3 becomes 4 |
| a number, or a little sum | numbers | how many is 2? | sums to 10 |

- The game makes up every question as it goes, and never gives the same sum of a kind twice in a row.
- Adding joins in once "how many" goes well, and later taking away, number rows and missing numbers.
- Sums stay at five or less, with food to count, for a long time.
- After a sum the hippo counts up to the answer, one note for each number.
- A wrong answer is handed back with a shake of the head. After two of them, or a long wait, the right one wiggles.
- Each kind of question has 13 small steps. It gets a little harder after a right first try, and easier after two wrong ones. A single slip changes nothing.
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
