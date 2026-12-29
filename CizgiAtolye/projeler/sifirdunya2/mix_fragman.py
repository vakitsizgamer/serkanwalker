# SIFIR DÜNYASI 2 dikey fragman sesi: cümleler voice_son.wav'dan (hız değişmez), efekt ve müzik yeniden kurulur -> fragman.wav
# önce: python3 fragman.py liste | tail -1 > fragman_ses.json
_s=open('mix_sifir.py').read().split('# geçişler')[0]
_i=_s.index("\nM=[")+1;_j=_s.index("def st(kind")
exec(_s[:_i]+_s[_j:])
S=json.load(open('fragman_ses.json'));D=S['D'];C=S['c'];N=int(round(D*SR));F=np.zeros(N+SR*9);U=np.zeros((N+SR*9,2))
T=lambda i:C[i][0]
def fx(x,t):
    if t<0:t=0
    i=int(t*SR);F[i:i+len(x)]+=x[:len(F)-i]
K=lambda i,t:C[i][0]+t-C[i][2]  # film zamanı -> fragman
def riser(d,v):t=_t(d);return (noise(d,500,7000)*(t/d)**2+.5*np.sin(2*np.pi*np.cumsum(180+900*(t/d)**2)/SR)*(t/d)**1.5)*v
def vurus(t,v=1):fx(boom(1.0*v),t);st('hit',t,.35*v)
for i in range(1,len(C)):fx(whoosh(.3,.32),T(i)-.15);fx(tik(.3),T(i))
# 0 el kalkana iner
v_=K(0,VURS);fx(whoosh(1,.5),v_-.3);fx(boom(1.9),v_);fx(clank(1),v_);fx(zap(.5,.4),v_+.04);st('hit',v_,.45);fx(gicir(2.0,.45),v_+.15);[fx(kirik(.35),v_+q) for q in (.45,1.0,1.55,2.0)]
# 1 şimşek: el tek elle durur
fx(whoosh(.9,.5),T(1)-.1);fx(riser(.45,.4),T(1));v_=K(1,SIM);simsek(v_,1.2);st('hit',v_+.02,.5);fx(splash(.6),v_+.1);fx(gicir(1.4,.4),v_+.5);fx(tin(131,.5,2),v_+.3)
# 2 seviye sayacı
pencere(T(2),1);[fx(bip(330+34*k,.2,.05),T(2)+.12+k*.045) for k in range(14)];vurus(T(2)+.76,.9);fx(tin(1568,.4,1.2),T(2)+.76)
# 3 kukuleta açılır
fx(whoosh(.7,.4),K(3,KUKC)-.05);fx(tada(.36),K(3,KUKC)+.12);fx(bark(.25),T(3)+.02);[fx(tin(392*2**(k/12),.13,.12),T(3)+.35+k*.02) for k in range(8)]
# 4 halka içine çeker
fx(ruzgar(1.8,.6),T(4));fx(slide_down(.4,1.3),T(4)+.25);fx(tin(147,.6,1.8),T(4));fx(whoosh(.8,.7),K(4,H2C)-.1)
# 5 bin çizgi
[tebesir(T(5)+.08+k*.17,.2,.13) for k in range(9)];fx(boom(.8),T(5));fx(tin(196,.4,1.6),T(5)+.02)
# 6 taşın gözü
g_=K(6,GOZ);fx(don(.8),g_);fx(boom(1.2),g_);fx(tin(110,.7,1.8),g_+.08);fx(alarm(1.0,.14),g_+.28)
# 7 kılıç açılır
g_=K(7,KIL);fx(zip_(.45),g_-.08);fx(clank(1.1),g_);fx(tin(1568,.5,1.4),g_+.03);st('hit',g_,.4)
# 8 hangi pıtır
fx(tin(98,.7,2),T(8));fx(whoosh(.35,.6),T(8)+.6);vurus(T(8)+1.12,.7)
# 9 kapı çalar
fx(ruzgar(3.1,.25),T(9));[fx(tik(2.0,.6),T(9)+q) for q in (.44,.66,.88)];fx(tin(82,.6,2.4),T(9)+1.0);fx(gicir(.9,.4),T(9)+1.7);fx(tin(123,.6,1.8),T(9)+2.05)
# 10 ben değildim
fx(tin(294,.35,1.4),T(10))
# 11 uyuyor
horla(T(11)+.25,.18);fx(boom(.6),T(11));fx(kukre(1.1,.25),T(11)+.3)
# 12 seviye iki
fx(slide_down(.25,.5),T(12)+.95);fx(boing(.25),T(12)+1.05)
# 13 hıçkırık alevi
g_=K(13,HIK+.3);hickirik(T(13)+.02,.8);alev(g_,.95,1.2);v_=K(13,ERI);fx(boom(1.6),v_);fx(kukre(.7,.6),v_+.03);st('hit',v_,.4)
# 14 kırmızı düğme
fx(meow(.25),T(14)+.05);g_=K(14,BAS);fx(tik(2,1),g_);fx(squeak(.4),g_+.05);fx(alarm(.75,.2),g_+.1);fx(riser(.8,.3),T(15)-.8)
# 15 el Pıtır'ı kapar
fx(whoosh(1,.5),T(15)-.1);vurus(T(15)+.04,1.1);fx(kukre(1.1,.6),T(15)+.2);fx(slide_up(.25,.8),T(15)+.5);fx(ruzgar(1.7,.35),T(15))
# 16 sessizlik, pervane
pervane(T(16),T(17)-.05,.3,19);fx(tin(523,.5,1.4),T(16)+.02);st('hit',T(16)+.02,.25)
# 17 vurma
fx(tin(131,.6,2),T(17));[fx(tick(.45),T(17)+q) for q in (.1,.6,1.1,1.6)];vurus(T(17)+.5,.6);fx(roket(2.0,.22),T(17))
# 18 bu sefer geç kalmıyorum
fx(clank(.9),T(18)+.02);fx(tin(1568,.5,1.4),T(18)+.03);fx(riser(1.75,.4),T(18)+.05)
# 19 ağır çekim atılış
fx(whoosh(1,.8),T(19)-.05);fx(don(.7),T(19)+.1);fx(ruzgar(1.3,.5),T(19));[fx(boot(1.2),T(19)+q) for q in (.25,.62,.99)];fx(riser(1.2,.6),T(20)-1.22)
# 20 kapanış: camdaki göz, başa bağlanır
fx(boom(2.2),T(20));st('hit',T(20),.55);fx(tin(1568,.6,1.8),T(20));fx(pop(.5),T(20)+.18);fx(sonme(.6),T(20)+.3);fx(boom(1.5),T(20)+1.04);fx(tin(73,.9,1.6),T(20)+1.04);fx(balina(1.3,.3,90),T(20)+1.1);fx(riser(.6,.4),D-.6)
M=[(0,'epik',150,55,1.2),(2,'gizem',84,54,1),(3,'zafer',116,62,.95),(4,'epik',140,57,1.1),(5,'huzun',66,58,1.05),(6,'tense',112,52,1.1),(8,'gizem',72,53,1.05),(9,'sneaky',76,55,1.05),(10,'huzun',66,57,1),(11,'tense',116,52,1.1),(13,'epik',156,58,1.25),(14,'sneaky',104,60,.95),(15,'epik',150,53,1.25),(16,'gizem',60,57,.7),(17,'tense',120,53,1.15),(18,'epik',160,57,1.35),(19,'gizem',60,50,.8),(20,'gizem',64,48,1.15)]
for j,(i,m,bp,ky,g) in enumerate(M):
    a=T(i);b=T(M[j+1][0]) if j+1<len(M) else D
    x=np.asarray(cue(m,0,max(b-a,1.2)+.2,bp,ky),float);x=np.repeat(x[:,None],2,1) if x.ndim==1 else x;n=int((b-a+.12)*SR);x=x[:n].copy();r=np.sqrt(np.mean(x[np.abs(x[:,0])>.003]**2)+1e-9);x*=.1/r*g;f=min(len(x),int(.14*SR));x[-f:]*=np.linspace(1,0,f)[:,None];z=int(a*SR);U[z:z+len(x)]+=x
def rd(p):w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
V0=rd('voice_son.wav');v=np.zeros(N);KON=[]
for q in S['v']:
    x=V0[int(q['a']*SR):int(q['b']*SR)].copy();f=int(.015*SR);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);z=int(q['at']*SR);x=x[:N-z];assert np.sqrt(np.mean(v[z:z+len(x)]**2))<.004,('üst üste konuşma',q);v[z:z+len(x)]+=x;p=np.where(np.abs(x)>.012)[0];KON.append((q['at']+p[0]/SR,q['at']+p[-1]/SR,q['i'],np.abs(x[:f*3]).max(),np.abs(x[-f*3:]).max()))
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
