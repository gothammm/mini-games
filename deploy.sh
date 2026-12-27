#!/bin/sh
# Tests, builds and publishes every game: site/ becomes the whole of the gh-pages branch.
# `sh deploy.sh built` only publishes what is in site/. GitHub does that for each push to main.
set -eu
cd "$(dirname "$0")"
if [ "${1:-}" != built ]; then
    sh test.sh
    sh build.sh
fi
touch site/.nojekyll
# A second index, so that nothing you have staged is touched. In a worktree the two folders of Git differ.
GIT_DIR=$(git rev-parse --absolute-git-dir)
GIT_INDEX_FILE="$GIT_DIR/site-index"
export GIT_DIR GIT_INDEX_FILE
rm -f "$GIT_INDEX_FILE"
git --work-tree="$PWD/site" add -A -f "$PWD/site"
tree=$(git write-tree)
git push -f origin "$(git commit-tree "$tree" -m "Publish $(git rev-parse --short HEAD)"):refs/heads/gh-pages"
