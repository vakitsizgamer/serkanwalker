#!/bin/bash
# bakx.sh: derler, doğrular; "ad zamanlar" çiftlerini 4'er paralel çizer
cd "$(dirname "$0")"; X=/tmp/claude-0/s/604283408182/scratchpad
for f in src/*.js; do node --check $f || exit 1; done
bash yap.sh|tail -1; bash dogrula.sh
n=0; for k in "$@"; do set -- $k; (timeout 110 python3 yakin.py $X/$1.jpg "$2" ${3:-3} 2>&1 | cut -c1-380) & n=$((n+1)); [ $((n%4)) = 0 ] && wait; done; wait
