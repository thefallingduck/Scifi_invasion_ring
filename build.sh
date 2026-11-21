#!/bin/sh
# Builds the website into dist/. Used by GitHub Pages (see .github/workflows/pages.yml)
# and works unchanged on Cloudflare Pages: build command "sh build.sh", output folder "dist".
set -e
VERSION=$(tr -d ' \r\n' < VERSION)
SHA=$(git rev-parse --short HEAD 2>/dev/null || echo local)
DATE=$(date -u +%Y-%m-%d)
BUILD="v$VERSION ($SHA, $DATE)"
rm -rf dist && mkdir dist
sed "s|window.RINGBOARD_BUILD = \"dev (local file)\";|window.RINGBOARD_BUILD = \"$BUILD\";|" index.html > dist/index.html
grep -q "RINGBOARD_BUILD = \"$BUILD\"" dist/index.html || { echo "build stamp not found in index.html"; exit 1; }
cp CHANGELOG.md dist/
touch dist/.nojekyll
echo "Built $BUILD"
