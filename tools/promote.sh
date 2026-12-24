#!/bin/sh
# Publishes the tested staging copy to the live site: staging/index.html -> index.html.
# Run only when the owner says the staging version is ready for everyone.
set -e
cd "$(dirname "$0")/.."
git pull -q --rebase
cp staging/index.html index.html
cp staging/site-menu.js site-menu.js
cp staging/a11y.js a11y.js
cp staging/legal.js legal.js
mkdir -p legal && cp staging/legal/index.html legal/index.html
if grep -q 'data-todo>' legal/index.html; then echo "NOTE: legal/index.html still has details to fill in ([data-todo]). They are hidden on the live site: tell the owner."; fi
cp staging/sw.js sw.js
for f in logo.svg logo-192.png logo-512.png apple-touch-icon.png favicon.ico; do cp "staging/$f" "$f"; done
mkdir -p timer && cp staging/timer/index.html timer/index.html
cp staging/presentations/index.html presentations/index.html
node tools/build-legacy.js
echo "index.html now matches staging/index.html. Review git diff --stat, then commit and push."
