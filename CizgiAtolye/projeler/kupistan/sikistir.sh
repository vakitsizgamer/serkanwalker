#!/bin/bash
# gonderim siniri 500 MB: bolumlerden iki gecisli 1080p kopya, ses film.mp4'ten   ./sikistir.sh cikti.mp4 [kbit]
cd "$(dirname "$0")"; set -e; B=${2:-4650}; P=$(mktemp -d)
ffmpeg -v error -y -f concat -safe 0 -i bol/liste.txt -c:v libx264 -preset medium -b:v ${B}k -maxrate 9M -bufsize 18M -r 30 -g 60 -pix_fmt yuv420p -pass 1 -passlogfile $P/p -an -f mp4 /dev/null
ffmpeg -v error -y -f concat -safe 0 -i bol/liste.txt -i film.mp4 -map 0:v -map 1:a -c:v libx264 -preset medium -b:v ${B}k -maxrate 9M -bufsize 18M -r 30 -g 60 -pix_fmt yuv420p -pass 2 -passlogfile $P/p -c:a copy -movflags +faststart "$1"
rm -rf $P; ffprobe -v error -show_entries format=duration,size,bit_rate -of default=nw=1 "$1"; echo TAMAM
