#!/bin/bash
# ./sahnele.sh klasör : 193 repliğin ortasından 16'lık büyük sayfalar (paralel)
mkdir -p $1; for a in $(seq 1 12 193); do b=$((a+11)); [ $b -gt 193 ] && b=193; echo "$1/$(printf %03d $a).jpg $a-$b"; done | xargs -P4 -L1 python3 sheet.py >/dev/null
