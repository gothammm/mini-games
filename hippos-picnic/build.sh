#!/bin/sh
# Builds the site into site/: static files that any web server can host.
set -eu
cd "$(dirname "$0")"
mkdir -p site
blood build picnic --release --target wasm32-unknown-unknown --emit cdylib -o site/game.wasm
cp web/* ../engine/web/* site/
# Names each build in its links, so that a browser never mixes files from two of them.
id=$(cat site/game.wasm web/* ../engine/web/* | shasum -a 256 | cut -c1-10)
sed "s/game\.wasm/game.wasm?v=$id/; s/sound\.js/sound.js?v=$id/" web/page.js > site/page.js
sed "s/page\.js/page.js?v=$id/" web/index.html > site/index.html
