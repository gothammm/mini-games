#!/bin/sh
# Tests, builds and publishes the game: site/ becomes the whole of the gh-pages branch.
set -eu
cd "$(dirname "$0")"
blood test
sh build.sh
touch site/.nojekyll
tree=$(GIT_INDEX_FILE=.git/site-index; export GIT_INDEX_FILE; rm -f "$GIT_INDEX_FILE"; git --work-tree=site add -A -f . && git write-tree)
git push -f origin "$(git commit-tree "$tree" -m "Publish $(git rev-parse --short HEAD)"):refs/heads/gh-pages"
