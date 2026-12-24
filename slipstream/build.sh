#!/bin/sh
# Builds the site into site/: static files that any web server can host.
set -eu
cd "$(dirname "$0")"
mkdir -p site
blood build slipstream --release --target wasm32-unknown-unknown --emit cdylib -o site/game.wasm
cp web/* ../engine/web/* site/
# Names each build in its links, so that a browser never mixes files from two of them.
id=$(cat site/game.wasm web/loader.js web/style.css ../engine/web/* | shasum -a 256 | cut -c1-10)
sed "s/game\.wasm/game.wasm?v=$id/; s/sound\.js/sound.js?v=$id/" web/loader.js > site/loader.js
sed "s/loader\.js/loader.js?v=$id/; s/style\.css/style.css?v=$id/" web/index.html > site/index.html
