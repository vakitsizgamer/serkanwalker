# senaryo.txt -> bloklar.md (ElevenLabs), KONUSMA_SIRASI.md, sure tahmini
import re
AD=dict(P='pofi',T='pıtır',H='hoppo',Z='telsiz');TAM=dict(P='Pofi',T='Pıtır',H='Hoppo Dayı',Z='Telsizdeki ses');BOL=dict(P=3,T=2,H=1,Z=1)
def oku(yol):
    L=[];k=''
    for s in open(yol):
        s=s.strip()
        if s.startswith('#'):k=s[2:]
        elif s:
            m=re.match(r'(\w) (\[.*?\]) (.*)',s);L.append((k,)+m.groups())
    return L
if __name__=='__main__':
    L=oku('senaryo.txt');kel=lambda x:len(x[3].split());hrf=sum(len(x[3]) for x in L)
    print(len(L),'replik',sum(map(kel,L)),'kelime',hrf,'harf')
    katlar=list(dict.fromkeys(x[0] for x in L));o=''
    for c in 'PTHZ':
        X=[x for x in L if x[1]==c];n=BOL[c];B=[[] for _ in range(n)];T=sum(len(x[3]) for x in X);t=0
        for kt in katlar:
            g=[x for x in X if x[0]==kt];w=sum(len(x[3]) for x in g);B[min(n-1,int((t+w/2)*n/T))]+=g;t+=w
        for i,b in enumerate(B):o+=f"**{AD[c]}{i+1 if n>1 else ''}.mp3**\n```\n"+'\n\n'.join(f'{x[2]} {x[3]}' for x in b)+'\n```\n\n';print(AD[c],i+1,len(b),'replik',sum(len(x[2])+len(x[3])+3 for x in b),'karakter')
    open('bloklar.md','w').write(o);s='# 12 KAT: konuşma sırası\n';k=''
    for x in L:
        if x[0]!=k:k=x[0];s+=f'\n## {k}\n'
        s+=f'**{TAM[x[1]]}:** {x[3]}  \n'
    open('KONUSMA_SIRASI.md','w').write(s)
