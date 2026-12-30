#!/bin/bash
# çekim sürerken biten her parçayı denetler: bash sonra.sh <çıktı klasörü> [parçalar]
o=$1; shift; mkdir -p $o; K=${@:-0 1 2 3 4 5 6 7}
for k in $K; do
 until [ -s parca/$k.mp4 ] && [ parca/$k.mp4 -nt index.html ] && ! pgrep -ax ffmpeg | grep -q "parca/$k.mp4"; do sleep 5; done; sleep 2
 ( nice bash pq.sh $k $o/s$k.jpg; nice python3 tekkare.py $k 8; nice python3 kesme.py $k $o/k$k.jpg; nice python3 ani.py $k $o/a$k.jpg ) > $o/p$k.txt 2>&1
done; echo bitti
