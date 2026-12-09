import json,wave,numpy as np
sr=44100
W=json.load(open('words.json'));LN=json.load(open('lines.json'))
PI=[(0,6),(7,11),(12,17),(18,22),(23,29),(30,34),(35,42)]
TI=[(0,6),(7,10),(11,15),(16,23),(24,28),(29,33),(34,37)]
TXT={'P':["O yatak değil Pıtır, trambolin! Üstünde zıplanır.","Dur, çok yükseldin! Çatıyı geçtin!","Pıtır, yavaşla! Fıstık da zıplamaya başladı!","Pıtır, bulutun içinde kayboldun! Neredesin?","Tamam, hemen aşağı in! Akşam yemeği hazır!","Eyvah! Mırmır trambolinin ortasında uyuyor!","Mırmır kaçmadı… ama Pıtır kendi zıplayıp geri uçtu!"],
'T':["Pofi! Bahçeye kocaman yuvarlak bir yatak gelmiş!","Zıplıyorum! Bir… iki… üç!","Pofi, bir kuşla el sıkıştım!","Fıstık, hadi yarış yapalım! Bulutlara ilk kim değecek?","Buradayım! Bulutlar pamuk şeker tadında!","Geliyorum! Ama nasıl ineceğimi bilmiyorum!","Mırmır, kenara kaç! Geliyorum!"]}
def load(k):
    w=wave.open(f'{k}44.wav');return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
AU={'P':load('p'),'T':load('t')}
LEAD=1.2;GAP=.3
order=[]
for i in range(7):order+= [('T',i),('P',i)]
GAPX={('T',1):.5,('T',6):.6}
t=LEAD;L=[];voice={'P':np.zeros(int(sr*80)),'T':np.zeros(int(sr*80))}
for who,i in order:
    k=who.lower();s,e=LN[k][i];seg=AU[who][int(s*sr):int(e*sr)].copy()
    f=int(sr*.012);seg[:f]*=np.linspace(0,1,f);seg[-f:]*=np.linspace(1,0,f)
    i0=int(t*sr);voice[who][i0:i0+len(seg)]+=seg
    idx=(PI if who=='P' else TI)[i];ws=W[k][idx[0]:idx[1]+1]
    words=[[round(t+w[0]-s,3),round(t+w[1]-s,3),w[2].strip()] for w in ws]
    # caption chunks by sentence of script text
    txt=TXT[who][i];import re
    sents=[x.strip() for x in re.findall(r'[^!?.…]+[!?.…]*',txt) if x.strip()]
    # merge tiny sentences
    m=[]
    for x in sents:
        if m and (len(m[-1])<10 or len(x)<6) and len(m[-1])+len(x)<32: m[-1]+=' '+x
        else: m.append(x)
    n=[len(x.split()) for x in m];caps=[];wi=0;dur=len(seg)/sr
    for j,x in enumerate(m):
        a=words[min(wi,len(words)-1)][0] if j else t
        wi+=n[j]
        b=(words[min(wi,len(words))][0] if wi<len(words) else t+dur)
        if len(x)>26:
            ww=x.split();h=len(ww)//2
            # split to two lines near middle by length
            best=min(range(1,len(ww)),key=lambda q:abs(len(' '.join(ww[:q]))-len(' '.join(ww[q:]))))
            x=' '.join(ww[:best])+'|'+' '.join(ww[best:])
        caps.append([round(a,3),round(b,3),x])
    caps[-1][1]=round(max(caps[-1][1],t+dur+.15),3)
    L.append({'lbl':f'{who}{i+1}','who':who,'s':round(t,3),'e':round(t+dur,3),'caps':caps,'w':words})
    t+=dur+GAPX.get((who,i),GAP)
D=round(t+2.6,2);n=int(sr*D)
AMP={}
for who in 'PT':
    v=voice[who][:n];k=int(sr/30);fr=int(D*30)+1
    a=np.array([np.sqrt(np.mean(v[i*k:(i+1)*k]**2)) if i*k<len(v) else 0 for i in range(fr)])
    a=a/(np.percentile(a[a>0.005],95) if (a>0.005).any() else 1);a=np.clip(a,0,1)
    a=np.convolve(a,[.25,.5,.25],'same');AMP[who]=[round(float(x),3) for x in a]
mix=voice['P'][:n]+voice['T'][:n]
wo=wave.open('voice.wav','w');wo.setnchannels(1);wo.setsampwidth(2);wo.setframerate(sr);wo.writeframes((np.clip(mix,-1,1)*32767).astype(np.int16).tobytes());wo.close()
json.dump({'L':L,'AMP':AMP,'D':D},open('data.json','w'),ensure_ascii=False)
for l in L:print(l['lbl'],l['s'],l['e'],[c[2] for c in l['caps']])
print('D',D)
