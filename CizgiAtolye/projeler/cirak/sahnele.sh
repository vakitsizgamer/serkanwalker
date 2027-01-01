#!/bin/bash
# ./sahnele.sh klasör : 167 repliğin ortasından 12'lik büyük sayfalar (paralel)
mkdir -p $1; for a in $(seq 1 12 167); do b=$((a+11)); [ $b -gt 167 ] && b=167; echo "$1/$(printf %03d $a).jpg $a-$b"; done | xargs -P4 -L1 python3 sheet.py >/dev/null
