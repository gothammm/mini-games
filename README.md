# Mini Games

Small pixel-art games written in [Blood](https://github.com/anomalyco/blood). They run in the browser on computers, phones and tablets, and store nothing.

**[Play them](https://gothammm.github.io/mini-games/)**

| [Slipstream](slipstream/) | [Hippo's Picnic](hippos-picnic/) |
|---|---|
| [![The title screen of Slipstream](slipstream/docs/title.png)](https://gothammm.github.io/mini-games/slipstream/) | [![The title screen of Hippo's Picnic](hippos-picnic/docs/title.png)](https://gothammm.github.io/mini-games/hippos-picnic/) |
| Grand Prix racing on three circuits, in the style of the late 80s | A gentle learning game for children of about four: matching, colours and counting |

## Build

You need Blood 0.0.19 and `wasm-ld` (`brew install lld`).

```sh
sh test.sh
sh build.sh
python3 -m http.server 8080 --bind 127.0.0.1 -d site
```

Then open http://127.0.0.1:8080. To work on one game, run the same commands inside its folder, with `blood test --release` for the tests.

`sh deploy.sh` tests and builds everything, then publishes `site/` to GitHub Pages.

## Add a game

Each game is a folder with its own Blood workspace and engine, so a change to one cannot break another. A new one needs:

1. `workspace.blood`, and packages with tests
2. `build.sh`, which writes a static site to `site/` in the game's folder and uses only relative links
3. `docs/title.png`, a wide picture of its title screen
4. a link in `front/index.html` and in the table above

## License

[MIT](LICENSE)
