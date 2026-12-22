import re,collections
C={'P':(.26,.0621),'T':(.30,.0655),'B':(.29,.0657)};L=[];sec=''
for l in open('senaryo.txt'):
    l=l.strip()
    if l.startswith('#'):sec=l[2:];continue
    if l:w,e,t=l.split('|');L.append((sec,w,e,t))
d=lambda w,t:C[w][0]+C[w][1]*len(t)
S=collections.Counter();n=collections.Counter()
for s,w,e,t in L:S[w]+=d(w,t);n[w]+=1
tot=sum(S.values());print(len(L),'satır',{k:(n[k],round(v)) for k,v in S.items()},'toplam %d:%02d'%divmod(round(tot),60),'kelime',sum(len(x[3].split()) for x in L))
for w in 'PTB':print(w,'karakter (etiketli)',sum(len(x[2])+len(x[3])+5 for x in L if x[1]==w))
bad=re.compile(r'\b(son|plan|top|kart|can|level|boss|tren|spor|kral|prize)\b',re.I);print([x[3] for x in L if bad.search(x[3])])
import json
for p in ('uzay','gunes'):
    J=json.load(open(f'../{p}/data.json'));a=sum(l['e']-l['s'] for l in J['L']);b=sum(d(l['who'],' '.join(c[2].replace('|',' ') for c in l['caps'])) for l in J['L']);print(p,'gerçek %.1f tahmin %.1f oran %.3f'%(a,b,a/b))
N={'P':'pofi','T':'pıtır','B':'bıdık'};secs=list(dict.fromkeys(x[0] for x in L));out=[]
for w in 'PTB':
    for i,ss in enumerate((secs[:5],secs[5:]),1):
        out.append(f'**{N[w]}{i}.mp3**\n```\n'+'\n\n'.join(f'[{e}] {t}' for s,q,e,t in L if q==w and s in ss)+'\n```')
open('bloklar.md','w').write('\n\n'.join(out))
AD={'P':'Pofi','T':'Pıtır','B':'Bıdık'};o='# Güneşin İçine Girdik! — konuşma sırası\n\nTahmini toplam konuşma: 9 dk 10 sn – 10 dk 10 sn (sessizlikler hariç)\n';k=0;c=None
for s,w,e,t in L:
    if s!=c:o+=f'\n## {s}\n';c=s
    k+=1;o+=f'{k}. **{AD[w]}:** {t}\n'
open('KONUSMA_SIRASI.md','w').write(o)
