#!/bin/sh
# Builds the whole site into site/: the front page, and every game in a folder of its own.
set -eu
cd "$(dirname "$0")"
rm -rf site
mkdir site
cp front/* site/
for script in */build.sh; do
    game=$(dirname "$script")
    sh "$script"
    cp -R "$game/site" "site/$game"
    cp "$game/docs/title.png" "site/$game/title.png"
    grep -q "href=\"$game/\"" front/index.html || { echo "front/index.html has no link to $game" >&2; exit 1; }
done
