#!/bin/sh
# Builds the site into site/: static files that any web server can host.
set -eu
cd "$(dirname "$0")"
mkdir -p site
blood build slipstream --release --target wasm32-unknown-unknown --emit cdylib -o site/game.wasm
cp web/* site/
