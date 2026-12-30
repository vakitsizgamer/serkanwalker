# build_audio.py uzun kelimeyi ortadan bölerse altyazıyı kelime sınırına taşır (build_audio'dan sonra çalıştır)
import json
d=json.load(open('data.json'));n=0
S=[l.strip().split('|')[2].split() for l in open('senaryo.txt') if l.strip() and l[0] not in '#+']
for l,W in zip(d['L'],S):
    c=l['caps'];t=' '.join(x[2].replace('|',' ') for x in c).split()
    if t==W: continue
    # her sayfayı kelime listesinden yeniden kur
    i=0;out=[]
    for k,x in enumerate(c):
        m=len(x[2].replace('|',' ').split())
        if k<len(c)-1 and x[2].replace('|',' ').split()[-1]!=W[i+m-1]: m-=1
        q=W[i:i+m] if k<len(c)-1 else W[i:]
        i+=len(q);x[2]=' '.join(q);n+=1
    print(W,[x[2] for x in c])
json.dump(d,open('data.json','w'),ensure_ascii=False);print('düzeltilen sayfa',n)
