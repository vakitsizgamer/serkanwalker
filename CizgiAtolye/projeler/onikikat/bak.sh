# kısa yol: ./bak.sh ad "t/t/t/t/t/t" ["…"]  → denetle, derle, önizleme al (ad1.jpg, ad2.jpg…)
for f in ../../motor2d/src/set_bina*.js src/*.js; do node --check $f || exit 1; done; ./yap.sh | tail -1; n=$1; shift; i=1; for q in "$@"; do python3 yakin.py ${n}$i.jpg "$q" 2>&1 | tail -3 & i=$((i+1)); done; wait
