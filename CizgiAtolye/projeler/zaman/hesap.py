import re,collections
K={'P':(.26,.0621),'T':(.30,.0655),'B':(.29,.0657),'H':(.30,.066),'Z':(.30,.070)}
s=collections.Counter();n=collections.Counter();c=collections.Counter()
for l in open(__file__.replace('hesap.py','senaryo.txt')):
    if '|' in l:
        k,_,x=l.strip().split('|');a,b=K[k];s[k]+=a+b*len(x);n[k]+=1;c[k]+=len(x)
        for w in re.findall(r'\w+',x.lower()):
            if w in 'son plan top kart can level boss tren spor kral prize'.split():print('!',w,x)
t=sum(s.values());print(dict(n),sum(n.values()),dict(c),{k:round(v) for k,v in s.items()});print('tahmin %d:%02d, gerçek ~%d:%02d'%(*divmod(int(t),60),*divmod(int(t*.92),60)))
