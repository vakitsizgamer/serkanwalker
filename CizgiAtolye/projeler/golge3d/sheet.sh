# sheet.sh çıktı t1,t2,...  → etiketli kontrol sayfası (4 paralel süreç, düşük çözünürlük)
B=/tmp/claude-0/s/604283408182/scratchpad/bl/bin/python; rm -rf test/b; mkdir -p test/b
for w in 0 1 2 3; do T=$(echo $2 | tr , '\n' | awk "NR%4==$w" | paste -sd,); [ -n "$T" ] && $B film.py bak ${G:-300} 4 test/b $T > test/b$w.log 2>&1 & done; wait
grep -hE "Error|line [0-9]" test/b?.log | sort | uniq -c | head
python3 - "$1" <<'P'
import glob,sys;from PIL import Image,ImageDraw
f=sorted(glob.glob('test/b/*.jpg'));I=[Image.open(x) for x in f];w,h=I[0].size;c=8 if len(I)>8 else len(I);G=Image.new('RGB',(w*c,h*((len(I)+c-1)//c)))
for i,m in enumerate(I):ImageDraw.Draw(m).text((4,4),f[i][-10:-4],fill='red');G.paste(m,(i%c*w,i//c*h))
G.save(sys.argv[1],quality=88);print(len(I),G.size)
P
