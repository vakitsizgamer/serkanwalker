#!/bin/bash
# ./pq.sh k sayfa.jpg : bir parçanın kontrolü + 2,4 sn'de bir kare
nice python3 parcaqa.py $1; nice ffmpeg -v error -y -i parca/$1.mp4 -vf "fps=1/2.4,scale=480:-1,tile=5x8" -frames:v 1 $2
