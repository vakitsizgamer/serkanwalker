# DÜNYANIN SON SAATİ dikey fragman sesi: cümleler voice_son.wav'dan (hız değişmez), efekt ve müzik yeniden kurulur -> fragman.wav
# önce: python3 fragman.py liste | tail -1 > fragman_ses.json
_s=open('mix_sonsaat.py').read()
_i=_s.index("O=json.load(open('olay.json'))");_j=_s.index("def st(kind");_k=_s.index('def saatler(')
exec(_s[:_i]+_s[_j:_k])
S=json.load(open('fragman_ses.json'));D=S['D'];C=S['c'];N=int(round(D*SR));F=np.zeros(N+SR*9);U=np.zeros((N+SR*9,2))
T=lambda i:C[i][0] if i<len(C) else D
def fx(x,t):
    if t<0:t=0
    i=int(t*SR);F[i:i+len(x)]+=x[:len(F)-i]
K=lambda i,t:C[i][0]+t-C[i][2]  # film zamanı -> fragman
def riser(d,v):t=_t(d);return (noise(d,500,7000)*(t/d)**2+.5*np.sin(2*np.pi*np.cumsum(180+900*(t/d)**2)/SR)*(t/d)**1.5)*v
def vurus(t,v=1):fx(boom(1.0*v),t);st('hit',t,.35*v)
for i in range(1,len(C)):fx(whoosh(.3,.32),T(i)-.15);fx(tik(.3),T(i))
TK=lambda i,u:T(i)+u
# sayaç: her kesmede rakamlar hızla akar, sonra saniye saniye tıklar
for i in range(2,20):[fx(bip(1500-60*k,.10,.03),T(i)+.02+k*.045) for k in range(6)]
for i in range(1,20):
    q=T(i)+.55
    while q<C[i][1]-.1:fx(tick(.32),q);q+=1.0 if i<16 else .5
def titrek(t,v):fx(boom(1.6*v),t);fx(gicir(.7,.25*v),t+.05);fx(roket(1.0,.3*v),t)
# 0 evlerin arkasında yükselen dev
fx(boom(1.9),0);fx(tin(65,1.0,2.6),0);fx(balina(2.0,.42,78),.02);fx(tin(98,.6,2),.03);st('hit',.02,.45);[fx(boot(1.0),q) for q in (.05,.75,1.45)];fx(gicir(.9,.2),.6);fx(riser(.7,.4),T(1)-.7)
# 1 gökte sayaç, büyükten göstergeye
fx(boom(1.7),T(1)+.02);fx(tin(1568,.45,1.4),T(1)+.03);[fx(tik(1.0,.8),TK(1,q)) for q in (.02,1.0)];fx(alarm(1.2,.05),T(1)+.2);fx(whoosh(.7,.42),T(1)+1.92);fx(pop(.4),T(1)+2.32)
# 2 gökyüzü çatlar, parçalar düşer
for q in (.02,.3,.62,.95,1.25):fx(kirik(.9),TK(2,q));fx(slide_down(.14,.5),TK(2,q+.05));fx(tin(1319+q*300,.25,.5),TK(2,q))
fx(boom(1.5),T(2)+.03);st('hit',T(2)+.45,.35)
# 3 dev konuşur
titrek(T(3),1.0);fx(balina(1.6,.35,72),T(3)+.02);vurus(T(3)+.75,.8)
# 4 adımızı biliyor
fx(zip_(.35),T(4));fx(gasp(.4),T(4));fx(tin(147,.5,1.2),T(4)+.02)
# 5 el uzanır
fx(boom(1.7),T(5)+.01);fx(balina(1.8,.35,85),T(5)+.03);fx(gicir(1.4,.3),T(5)+.15);fx(whoosh(.8,.9),T(5)+.3);[fx(boot(.9),TK(5,q)) for q in (.1,.8,1.5,2.2)];vurus(T(5)+1.5,1.0);fx(riser(.8,.45),T(6)-.8)
# 6 harita, taş
fx(noise(.45,1800,9000)*np.exp(-_t(.45)*7)*.5,T(6)+.02);fx(tin(880,.35,1.6),T(6)+.1);fx(tin(1319,.35,1.4),T(6)+.95);fx(zip_(.2),T(6)+.1)
# 7 tünel: elini tutan kim
fx(ruzgar(1.8,.3),T(7));fx(tin(82,.8,2),T(7)+.02);[fx(tin(1900,.16,.4),TK(7,q)) for q in (.3,.95)];fx(pop(.5),T(7)+.3);vurus(T(7)+.9,.9);fx(tin(110,.7,1.6),T(7)+.92)
# 8 köprü kopar
fx(gicir(1.0,.7),T(8));[fx(kirik(1.0),TK(8,q)) for q in (.05,.35,.6,.9)];fx(boom(1.5),T(8)+.02);st('hit',T(8)+.35,.4)
# 9 uçurumda
fx(ruzgar(1.9,.5),T(9));fx(whoosh(.6,.6),T(9));fx(gicir(1.2,.35),T(9)+.3);vurus(T(9)+1.0,.9)
# 10 aynalar
fx(don(.45),T(10));fx(tin(73,.8,2),T(10)+.03);fx(tin(1568,.3,1.4),T(10)+.8)
# 11 ona güvenmeyin
fx(tin(65,1.0,2.4),T(11)+.02);fx(balina(1.3,.22,170),T(11)+.05);vurus(T(11)+.75,1.0)
# 12 tapınağın sesi, tek kapı
fx(boom(1.9),T(12)+.01);fx(tin(98,.9,3),T(12)+.02);fx(tin(147,.5,2.6),T(12)+.05);vurus(T(12)+1.2,1.0);fx(riser(.8,.4),T(13)-.8)
# 13 tavan çöker
titrek(T(13),1.1);[fx(kirik(1.0),TK(13,q)) for q in (.05,.3,.55,.85)];fx(whoosh(.8,.8),T(13)+.4)
# 14 parlayan eller
fx(yanma(.6),T(14));fx(don(.6),T(14)+.02);fx(tada(.28),T(14)+.05);fx(sparkle(.4),T(14)+.3)
# 15 dokunma
fx(boom(1.6),T(15)+.01);fx(alarm(1.45,.12),T(15)+.02);fx(tin(110,.8,2),T(15)+.03);vurus(T(15)+.55,1.1);fx(riser(.9,.55),T(16)-.9)
# 16 sayaç hızlanır
fx(boom(2.0),T(16));st('hit',T(16)+.02,.5);[fx(bip(980,.14,.04),TK(16,.1+k*.09)) for k in range(20)];[fx(kirik(.7),TK(16,q)) for q in (.1,.9)];vurus(T(16)+.65,.8)
# 17 silinen dükkân
silinme(T(17),T(18)+.1,.62);fx(boom(1.6),T(17)+.01);fx(ruzgar(1.1,.35),T(17))
# 18 son on saniye
fx(alarm(1.3,.16),T(18)+.02);vurus(T(18)+.1,1.1);fx(ruzgar(1.4,.35),T(18))
# 19 kırık kalp
fx(kirik(.8),T(19)+.02);fx(tin(98,.8,2.2),T(19)+.03);[fx(tin(1319-190*k,.22,.6),TK(19,.1+.12*k)) for k in range(3)];vurus(T(19)+1.0,.7);fx(riser(1.0,.55),T(20)-1.0)
# kalp atışı: 12'den sona doğru hızlanır
t_=T(12)
while t_<T(21)-.1:
    fx(boot(.85),t_);fx(boot(.6),t_+.16);t_+=.95-.5*(t_-T(12))/(T(21)-T(12))
# 20 geri sayım: her sayıda vuruş, dev yine yükselir, başa bağlanır
[(fx(boom(1.1+.25*k),TK(20,q)),fx(tik(1.5,.8+.15*k),TK(20,q)),fx(tin(880*(1+.12*k),.35,.8),TK(20,q))) for k,q in enumerate((.1,.83,1.49,2.13))]
st('hit',T(20)+.01,.4);fx(pop(.4),T(20)+.16);fx(balina(1.6,.38,78),T(20)+1.1);fx(riser(1.3,.6),D-1.3)
M=[(0,'gizem',64,47,1.2),(1,'tense',120,52,.95),(2,'epik',140,55,1.15),(3,'gizem',60,46,1.25),(4,'tense',124,50,1.0),(5,'epik',148,53,1.2),(6,'kesif',108,59,1.05),(7,'gizem',64,49,1.15),(8,'epik',156,55,1.25),(9,'tense',132,52,1.1),(10,'gizem',60,48,1.15),(11,'gizem',56,45,1.25),(12,'tense',96,50,1.15),(13,'epik',160,56,1.3),(14,'kesif',128,62,1.2),(15,'tense',140,50,1.15),(16,'epik',164,57,1.3),(17,'tense',148,51,1.2),(18,'epik',168,58,1.3),(19,'huzun',72,55,1.05),(20,'epik',172,57,1.25)]
for j,(i,m,bp,ky,g) in enumerate(M):
    a=T(i);b=T(M[j+1][0]) if j+1<len(M) else D
    x=np.asarray(cue(m,0,max(b-a,1.2)+.2,bp,ky),float);x=np.repeat(x[:,None],2,1) if x.ndim==1 else x;n=int((b-a+.12)*SR);x=x[:n].copy();r=np.sqrt(np.mean(x[np.abs(x[:,0])>.003]**2)+1e-9);x*=.1/r*g;f=min(len(x),int(.14*SR));x[-f:]*=np.linspace(1,0,f)[:,None];z=int(a*SR);U[z:z+len(x)]+=x
def rd(p):w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
V0=rd('voice_son.wav');v=np.zeros(N);KON=[]
for q in S['v']:
    x=V0[int(q['a']*SR):int(q['b']*SR)].copy();f=int(.015*SR);x[:f]*=np.linspace(0,1,f);f2=int((.12 if q['who']=='K' else .015)*SR);x[-f2:]*=np.linspace(1,0,f2);z=int(q['at']*SR);x=x[:N-z];assert np.sqrt(np.mean(v[z:z+len(x)]**2))<.004,('üst üste konuşma',q);v[z:z+len(x)]+=x;p=np.where(np.abs(x)>.012)[0];KON.append((q['at']+p[0]/SR,q['at']+p[-1]/SR,q['i'],np.abs(x[:f*3]).max(),np.abs(x[-f*3:]).max()))
F=F[:N];U=U[:N];db=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9);ref=db(v[np.abs(v)>.01])
F*=10**((ref-2-db(F[np.abs(F)>.01]))/20);U*=10**((ref-2-db(U[np.abs(U[:,0])>.004]))/20);F=np.tanh(F*1.1)
from scipy.signal import butter,sosfiltfilt
from scipy.ndimage import maximum_filter1d,minimum_filter1d,gaussian_filter1d
g=np.ones(N)
for a_,b_,*_ in KON:
    a=max(0,int((a_-.12)*SR));b=min(N,int((b_+.18)*SR));w=np.ones(b-a);k=int(.12*SR);w[:k]=np.linspace(0,1,k);k=int(.18*SR);w[-k:]*=np.linspace(1,0,k);g[a:b]=np.minimum(g[a:b],1-.55*w)
so=butter(3,[300,4000],'band',fs=SR,output='sos');h=int(SR*.02);nf=N//h+1
def ev(x):y=sosfiltfilt(so,x)**2;y=np.pad(y,(0,nf*h-len(y)));return np.sqrt(y.reshape(nf,h).mean(1))+1e-7
eV=maximum_filter1d(gaussian_filter1d(ev(v),3),9);act=np.zeros(nf)
for a_,b_,*_ in KON:act[max(0,int(a_*50)-3):int(b_*50)+3]=1
eV=np.where(act>0,np.maximum(eV,.035),9)
def duck(x,d,fl):q=maximum_filter1d(ev(x),5);k=np.clip(eV*10**(-d/20)/q,fl,1);k=gaussian_filter1d(minimum_filter1d(k,7),3.2);return np.interp(np.arange(N),np.arange(nf)*h+h/2,k)
F=F*duck(F,16,.05);U=U*g[:,None];U=U*duck(U.mean(1),18,.07)[:,None]
o=np.tanh((v[:,None]+F[:,None]+U)*.95);f=int(.03*SR);o[-f:]*=np.linspace(1,0,f)[:,None]
ea,eb=ev(v),ev(F+U.mean(1))
for a_,b_,i,b0,b1 in KON:
    a,b=int(a_*50),int(b_*50);q=ea[a:b]>.012;f_=20*np.log10(ea[a:b][q]/eb[a:b][q]);print('çekim',i,'%.2f-%.2f'%(a_,b_),'fark %.1f dB'%np.median(f_),'örtülen %%%d'%round(100*np.mean(f_<3)),'kenar %.3f %.3f'%(b0,b1))
w=wave.open('fragman.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());w.close();print('fragman.wav',N/SR)
