#!/usr/bin/env bash
# Re-render only the chunks that overlap [t0, t1] seconds after a fix, rebuild audio, re-assemble.
#   ./render/patch.sh episodes/<slug> out/<slug>.mp4 12.5 16
# Needs a previous render_all.sh run (same CHUNK size) in out/chunks/<slug>/.
set -euo pipefail
EP=$1; OUT=$2; T0=$3; T1=$4; JOBS=${JOBS:-4}; CHUNK=${CHUNK:-240}
cd "$(dirname "$0")/.."
SLUG=$(basename "$EP"); CD=out/chunks/$SLUG
[ -f "$CD/jobs.txt" ] || { echo "no previous render in $CD: run render_all.sh first"; exit 1; }
node render/render.js "$EP" cues "$CD/cues.json"
python3 audio/synth.py "$CD/cues.json" "$CD/episode.wav"
FPS=$(python3 -c "import json;print(json.load(open('$CD/cues.json'))['fps'])")
python3 - "$T0" "$T1" "$FPS" < "$CD/jobs.txt" > "$CD/patch_jobs.txt" <<'PY'
import sys
t0, t1, fps = float(sys.argv[1]), float(sys.argv[2]), float(sys.argv[3])
for l in sys.stdin:
    a, b, f = l.split(); 
    if int(b) / fps > t0 and int(a) / fps < t1: print(l.strip())
PY
echo "re-rendering: $(awk '{print $3}' "$CD/patch_jobs.txt" | tr '\n' ' ')"
xargs -P "$JOBS" -L 1 bash -c 'node render/render.js "'"$EP"'" video $0 $1 "'"$CD"'/$2.mp4" > "'"$CD"'/$2.log" 2>&1 || { echo "chunk $2 failed"; exit 255; }' < "$CD/patch_jobs.txt"
render/assemble.sh "$CD" "$OUT"
