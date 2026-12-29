#!/bin/sh
# Builds a game and opens it in a window: `sh run.sh slipstream`, `picnic`, `turtle` or `beaver`.
set -e
cd "$(dirname "$0")"
. bloodbit/tools/env.sh
[ $# -gt 0 ] || { echo "Give a name: slipstream, picnic, turtle or beaver." >&2; exit 1; }
mkdir -p dist
blood build "$1.main" --release -o "dist/$1"
[ "$(uname)" != Darwin ] || cp bloodbit/packages/gpu/vendor/moltenvk/libMoltenVK.dylib dist/
exec "dist/$1"
