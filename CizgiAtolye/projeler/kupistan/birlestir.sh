#!/bin/bash
# bolumleri + miksi tek dosyada birlestirir: ./birlestir.sh cikti.mp4 [crf]
cd "$(dirname "$0")"; rm -f bol/liste.txt; for i in $(seq -w 1 13); do echo "file 'k$i.mp4'" >> bol/liste.txt; done
nice -n 5 ffmpeg -v error -stats -y -f concat -safe 0 -i bol/liste.txt -i mix.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf ${2:-21} -maxrate 9M -bufsize 18M -pix_fmt yuv420p -r 30 -g 60 -af "loudnorm=I=-14:TP=-1.5:LRA=11" -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart "$1"
