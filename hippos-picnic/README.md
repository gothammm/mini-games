# Hippo's Picnic

**[Play it in your browser](https://gothammm.github.io/hippos-picnic/)**

![The title: a purple hippo on a picnic blanket, with a big green button](docs/title.png)

A gentle learning game for children of about four. The hippo thinks of something, and the child feeds it. There is nothing to read, no timer and no way to lose.

It is written in [Blood](https://github.com/anomalyco/blood) and runs in the browser on phones, tablets and computers, either way up. Nothing is stored or sent anywhere.

| Matching and colours | Counting | A party after every picnic |
|---|---|---|
| ![The hippo opens its mouth for food](docs/feeding.png) | ![A badge shows how many it has eaten](docs/counting.png) | ![The hippo dances with its friends](docs/party.png) |

## How it plays

Drag food to the hippo's mouth, or just tap it.

| The hippo thinks of | What it teaches |
|---|---|
| a food | matching |
| a splash of paint | colours: any food of that colour will do |
| a food and some dots | counting from 2 up to 10, with the number and a higher note for each bite |

- A wrong food is handed back with a shake of the head. After two of them, or a long wait, the right one wiggles.
- Two easy answers in a row make that kind of question a little harder. A hard one makes it easier again.
- Six answers fill the hippo up. It burps, dances, and a new friend joins the picnic.
- Tickling the hippo works too. The note in the corner turns the music off.

On an iPad or iPhone, use Share, then Add to Home Screen, for a full screen.

## Build

You need Blood 0.0.19 and `wasm-ld` (`brew install lld`).

```sh
blood test --release
sh build.sh
python3 -m http.server 8080 --bind 127.0.0.1 -d site
```

Then open http://127.0.0.1:8080. `site/` is plain static files, so any web server can host it. `sh deploy.sh` tests, builds and publishes it to GitHub Pages.

## Layout

| Folder | What is in it |
|---|---|
| `crayon/` | the engine: shaded shapes that become outlined sprites, letters, a finger, notes and noises |
| `game/` | the hippo, foods, friends, meadow, questions, tune and rules |
| `web/` | the page, and the little JavaScript that connects it to the game |

All the pictures and sounds are made by the code. There are no image or audio files in the game, apart from its icon.
