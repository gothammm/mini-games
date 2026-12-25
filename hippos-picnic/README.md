# Hippo's Picnic

**[Play it in your browser](https://gothammm.github.io/mini-games/hippos-picnic/)**

![The title: a purple hippo on a picnic blanket, with a big green button](docs/title.png)

A gentle puzzle game about patterns, memory and first numbers. The hippo thinks of a little puzzle, and you feed it the answer. There are no words to read, no timer and no way to lose. After every picnic a new friend joins, and when an island is full the hippo sails on to the next one. The islands never run out.

It is written in [Blood](https://github.com/anomalyco/blood) and runs in the browser on phones, tablets and computers, either way up. Nothing is stored or sent anywhere, so every visit starts afresh.

| What is missing? | Not these! |
|---|---|
| ![A row of foods that repeats, with a gap](docs/pattern.png) | ![Foods with a red cross, which are on every plate but one](docs/not.png) |

| This is to that as... | A party after every picnic |
|---|---|
| ![One food becomes three, so what does the other become?](docs/puzzle.png) | ![The hippo dances with its friends](docs/party.png) |

| Sail to another island | Far out, where nobody has been |
|---|---|
| ![The hippo in its boat among six islands](docs/map.png) | ![An island with odd colours and odd animals](docs/island.png) |

## How it plays

Drag food to the hippo's mouth, or just tap it.

Three buttons start a picnic, on the title and after every party:

- the puzzle piece: only puzzles
- the big arrow: puzzles and numbers
- 123: only counting and sums

A picnic has six questions. It opens with an easy one, and the rest come in a new order each time.

| The hippo thinks of | What it trains | Easiest | Hardest |
|---|---|---|---|
| a food, or a splash of paint | matching and colours | | |
| a food and a number | counting | 2 | 10 |
| a row that repeats, with a gap | patterns | two foods in turn | three foods, with a gap in the middle |
| foods with a red cross | ruling out: feed it what is left | one food | three foods |
| foods that then disappear | memory | one food | three, in the right order |
| 1 apple → 2 apples, 1 pear → ? | reasoning | 1 becomes 2 | 4 becomes 1, or 3 becomes 4 |
| a number, or a little sum | numbers | how many is 2? | sums to 10 |

- The game makes up every question as it goes, and never gives the same sum of a kind twice in a row.
- With the big arrow, adding joins in once "how many" goes well, and later taking away, number rows and missing numbers.
- Sums stay at five or less, with food to count, for a long time.
- After a sum the hippo counts up to the answer, one note for each number.
- A wrong answer is handed back with a shake of the head. After two of them, or a long wait, the right one wiggles.
- Each kind of question has 13 small steps. It gets a little harder after a right first try, and easier after two wrong ones. A single slip changes nothing.
- Six answers fill the hippo up. It burps, dances, and a new friend joins the picnic.
- Tickling the hippo works too. The note in the corner turns the music off.

## The journey

- Three friends live on each island, and three stars show how many have come. Then a boat button leads to the map.
- The map shows a sea of six islands. An arrow hops over the next one, but any of them can be chosen. The little boat in the corner opens the map at any time.
- After six islands comes a new sea, and there is always another one. The arrow in the corner of the map goes there at once.
- Nothing about an island is drawn beforehand. The game makes up its country, hills, colours, time of day, weather, blanket, tune and animals, and it makes up others at the next visit. Only the first meadow is always the same.
- There are ten kinds of country: meadow, beach, snow, jungle, savanna, moon, desert, sweets, mushrooms and garden.
- In the first sea live animals that everyone knows. Further out they come in any colour, with the ears of somebody else.
- The questions keep growing with the player from island to island.

On an iPad or iPhone, use Share, then Add to Home Screen, for a full screen.

## Build

You need Blood 0.0.23 and `wasm-ld` (`brew install lld`).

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
| `game/` | the hippo, foods, friends, islands, questions, tune and rules |
| `web/` | the page, and the little JavaScript that connects it to the game |

All the pictures and sounds are made by the code. There are no image or audio files in the game, apart from its icon.
