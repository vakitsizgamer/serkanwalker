#!/bin/bash
# ./bak.sh cikti.jpg sutun t1 t2 ... : iki parca halinde onizleme
o=$1;c=$2;shift 2;rm -rf ${o}_k;T=("$@");n=${#T[@]};h=$(((n+1)/2))
/opt/bl/bin/python film.py bak $o "${T[@]:0:h}" >$o.a 2>&1 & 
[ $n -gt 1 ] && /opt/bl/bin/python film.py bak $o "${T[@]:h}" >$o.b 2>&1 & wait
grep -hE "Error|line " $o.a $o.b;ffmpeg -v error -y -pattern_type glob -i "${o}_k/*.jpg" -vf "tile=${c}x$(((n+c-1)/c))" -frames:v 1 $o
