#!/usr/bin/env bash
# Full pipeline: cues → audio → parallel video chunks → concat → mux → verify
set -euo pipefail
EP=${1:-episodes/cupcake-heist}; OUT=${2:-out/final.mp4}; JOBS=${JOBS:-4}
cd "$(dirname "$0")/.."
mkdir -p out/chunks
node render/render.js "$EP" cues out/cues.json
python3 audio/synth.py out/cues.json out/episode.wav
TOTAL=$(python3 -c "import json;d=json.load(open('out/cues.json'));print(round(d['duration']*d['fps']))")
STEP=$(( (TOTAL + JOBS - 1) / JOBS )); : > out/chunks/list.txt; pids=()
for i in $(seq 0 $((JOBS-1))); do
  A=$((i*STEP)); B=$(( (i+1)*STEP < TOTAL ? (i+1)*STEP : TOTAL ))
  node render/render.js "$EP" video $A $B out/chunks/c$i.mp4 > out/chunks/c$i.log 2>&1 & pids+=($!)
  echo "file 'c$i.mp4'" >> out/chunks/list.txt
done
for p in "${pids[@]}"; do wait $p; done
ffmpeg -v error -y -f concat -safe 0 -i out/chunks/list.txt -c copy out/video_only.mp4
ffmpeg -v error -y -i out/video_only.mp4 -i out/episode.wav -map 0:v -map 1:a -c:v copy \
  -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$OUT"
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames,duration -of compact "$OUT"
