#!/bin/sh
# Runs the tests of all games.
set -e
cd "$(dirname "$0")"
. bloodbit/tools/env.sh
blood test 'slipstream.*' 'picnic.*' 'turtle.*' 'beaver.*' --release
