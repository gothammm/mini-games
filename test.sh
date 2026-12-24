#!/bin/sh
# Tests every game, or only the ones named: sh test.sh slipstream
set -eu
cd "$(dirname "$0")"
[ $# -gt 0 ] || set -- $(ls -d */workspace.blood | xargs -n1 dirname)
for game; do
    echo "$game"
    (cd "$game" && blood test --release)
done
