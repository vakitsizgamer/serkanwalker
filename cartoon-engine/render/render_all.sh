#!/usr/bin/env bash
# Full pipeline: cues → audio → parallel video chunks (~4 s each) → concat → mux → verify
#   ./render/render_all.sh episodes/<slug> out/<slug>.mp4      (JOBS=4 parallel renderers, CHUNK=240 frames)
# Chunks stay in out/chunks/<slug>/ so render/patch.sh can re-render only what changed.
set -euo pipefail
EP=${1:-episodes/cupcake-heist}; OUT=${2:-out/final.mp4}; JOBS=${JOBS:-4}; CHUNK=${CHUNK:-240}
cd "$(dirname "$0")/.."
SLUG=$(basename "$EP"); CD=out/chunks/$SLUG; mkdir -p "$CD"
node render/render.js "$EP" cues "$CD/cues.json"
python3 audio/synth.py "$CD/cues.json" "$CD/episode.wav"
TOTAL=$(python3 -c "import json;d=json.load(open('$CD/cues.json'));print(round(d['duration']*d['fps']))")
N=$(( (TOTAL + CHUNK - 1) / CHUNK )); : > "$CD/list.txt"; : > "$CD/jobs.txt"
for i in $(seq 0 $((N-1))); do
  A=$((i*CHUNK)); B=$(( (i+1)*CHUNK < TOTAL ? (i+1)*CHUNK : TOTAL )); F=$(printf 'c%03d' $i)
  echo "$A $B $F" >> "$CD/jobs.txt"; echo "file '$F.mp4'" >> "$CD/list.txt"
done
echo "$TOTAL frames in $N chunks, $JOBS parallel"
xargs -P "$JOBS" -L 1 bash -c 'node render/render.js "'"$EP"'" video $0 $1 "'"$CD"'/$2.mp4" > "'"$CD"'/$2.log" 2>&1 || { echo "chunk $2 failed"; exit 255; }' < "$CD/jobs.txt"
render/assemble.sh "$CD" "$OUT"
