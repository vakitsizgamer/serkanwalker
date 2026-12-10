#!/usr/bin/env bash
# concat the chunks in <chunkDir>/list.txt, mux <chunkDir>/episode.wav at -14 LUFS, print the stream info
set -euo pipefail
CD=$1; OUT=$2
ffmpeg -v error -y -f concat -safe 0 -i "$CD/list.txt" -c copy "$CD/video_only.mp4"
ffmpeg -v error -y -i "$CD/video_only.mp4" -i "$CD/episode.wav" -map 0:v -map 1:a -c:v copy \
  -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$OUT"
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames,duration -of compact "$OUT"
