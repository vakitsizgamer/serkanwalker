#!/bin/bash
# verilen bolumleri yeniden ceker, sesi gunceller, filmi birlestirir: ./bitir.sh "4 7 11 12" film.mp4 [crf]
cd "$(dirname "$0")"; set -e
for k in $1; do python3 render.py cek $k 3 >> sira.log 2>&1; tail -1 sira.log; done
python3 olay.py | tail -13; python3 mix_kupistan.py | tail -3; python3 duyulur.py | tail -10
./birlestir.sh yeni.mp4 ${3:-21} 2>/dev/null; mv yeni.mp4 "$2"
ffprobe -v error -show_entries format=duration,size,bit_rate -of default=nw=1 "$2"; echo TAMAM
