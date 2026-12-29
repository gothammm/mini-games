#!/bin/sh
# Builds the whole site into site/: the front page, and every game in a folder of its own.
set -eu
cd "$(dirname "$0")"
bloodbit/tools/bit web slipstream picnic turtle beaver
rm -rf site
mkdir site
cp front/* site/
for pair in slipstream:slipstream picnic:hippos-picnic turtle:turtles-way-home beaver:beavers-dam; do
    game=${pair#*:}
    cp -R "dist/${pair%%:*}-web" "site/$game"
    cp "$game/docs/title.png" "site/$game/title.png"
    grep -q "href=\"$game/\"" front/index.html || { echo "front/index.html has no link to $game" >&2; exit 1; }
done
