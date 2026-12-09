#!/usr/bin/env bash
# Start a new episode from the template:  ./render/new_episode.sh <slug> "<Title>"
#   e.g. ./render/new_episode.sh pizza-panic "Grim Hid the Last Slice"
set -euo pipefail
cd "$(dirname "$0")/.."
SLUG=${1:?usage: new_episode.sh <slug> "<Title>"}; TITLE=${2:?usage: new_episode.sh <slug> "<Title>"}
DIR=episodes/$SLUG
[ -e "$DIR" ] && { echo "$DIR already exists" >&2; exit 1; }
mkdir -p "$DIR"
sed "s|EPISODE_TITLE|$TITLE|" episodes/_template/index.html > "$DIR/index.html"
cp episodes/_template/story.js "$DIR/story.js"
cat > "$DIR/youtube.md" <<EOF
# $TITLE

## Title options
-

## Description
\`\`\`
\`\`\`

## Tags
\`\`\`
pip and grim, pip & grim, cartoon shorts, funny cartoon, animated shorts, slapstick, cartoon for kids, funny animation, 2d animation, no dialogue cartoon, shorts
\`\`\`
EOF
echo "created $DIR (index.html, story.js, youtube.md)"
echo "stills: node render/render.js $DIR stills out/$SLUG 0.5 3 10 25 40"
echo "render: ./render/render_all.sh $DIR out/$SLUG.mp4"
