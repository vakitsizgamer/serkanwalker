import re,collections
C={'P':(.26,.0621),'T':(.30,.0655),'B':(.29,.0657),'H':(.29,.0657),'K':(.29,.0657),'G':(.5,.09),'M':(.29,.0657),'Y':(.5,.08)}
AD={'P':'Pofi','T':'Pıtır','B':'Bıdık','H':'Hoppo Dayı','K':'Kübo','G':'Gecegöz (sesi hazır gelecek)','M':'Muhtar Demlik','Y':'Yankı (Pofi sesiyle)'}
L=[];sec=''
for l in open('senaryo.txt'):
    l=l.strip()
    if l.startswith('#'):sec=l[2:];continue
    if l:w,e,t=l.split('|');L.append((sec,w,e,t))
d=lambda w,t:C[w][0]+C[w][1]*len(t)
S=collections.Counter();n=collections.Counter();Q=collections.Counter()
for s,w,e,t in L:S[w]+=d(w,t);n[w]+=1;Q[s]+=d(w,t)
tot=sum(S.values());print(len(L),'satır',{k:(n[k],round(v)) for k,v in S.items()},'tahmin %d:%02d'%divmod(round(tot),60),'x.90 %d:%02d'%divmod(round(tot*.9),60),'x.93 %d:%02d'%divmod(round(tot*.93),60))
print({k:round(v) for k,v in Q.items()})
bad=re.compile(r'\b(son|plan|top|kart|can|level|boss|tren|spor|kral|prize)\b',re.I);print('yasak',[x[3] for x in L if bad.search(x[3])])
secs=list(dict.fromkeys(x[0] for x in L));N={'P':'pofi','T':'pıtır','B':'bıdık','H':'hoppo','K':'kübo','M':'muhtar'};out=[]
for w in 'PTBHKM':
    P=[secs] if w in 'HKM' else [secs[:6],secs[6:]]
    for i,ss in enumerate(P,1):
        b='\n\n'.join(f'[{e}] {t}' for s,q,e,t in L if ('P' if q=='Y' else q)==w and s in ss)
        nm=N[w]+('' if len(P)==1 else str(i))+'.mp3';print(nm,len(b),b.count('['));out.append(f'**{nm}**\n```\n{b}\n```')
open('bloklar.md','w').write('\n\n'.join(out))
o='# Küpistan: 100 Gün, Tek Can (konuşma sırası)\n';c=None
for k,(s,w,e,t) in enumerate(L,1):
    if s!=c:o+=f'\n## {s}\n';c=s
    o+=f'{k}. **{AD[w]}:** {t.replace("Maynkraft","Minecraft")}\n'
open('KONUSMA_SIRASI.md','w').write(o)
