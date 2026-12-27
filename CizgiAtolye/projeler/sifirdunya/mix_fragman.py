# SIFIR DÜNYASI dikey fragman sesi: cümleler voice_son.wav'dan (hız değişmez), efekt ve müzik yeniden kurulur -> fragman.wav
# önce: python3 fragman.py liste | tail -1 > fragman_ses.json
_s=open('mix_sifir.py').read().split('# geçişler')[0]
_i=_s.index("M=[('happy'");_j=_s.index("def st(kind")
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
# 0 kapı açıldı
vurus(0,1.1);fx(zap(.6,.3),.02);fx(whoosh(.8,.55),.05);fx(roket(2.3,.3),0);fx(ruzgar(2.3,.5),0);[fx(tin(392*2**(k/12),.16,.5),.1+k*.09) for k in (0,3,7,10,12)]
# 1 ağaç sökülür
fx(gicir(.45,.8),T(1));fx(kirik(1.3),K(1,SOK));vurus(K(1,SOK),1.0);fx(slide_up(.35,.6),K(1,SOK)+.35);fx(ruzgar(1.4,.4),T(1))
# 2 düşüş
fx(ruzgar(1.6,.75),T(2));fx(slide_down(.45,1.3),T(2)+.1);fx(whoosh(.6,.6),T(2)+.8)
# 3 seviyeler
[(fx(pop(.6),T(3)+u),fx(tin(784*2**(k/12),.45,.6),T(3)+u)) for u,k in ((.1,0),(.35,4),(.8,7),(1.15,12))]
# 4 biri hariç
fx(tin(131,.8,1.3),T(4));fx(bip(196,.45,.35),T(4)+.02);fx(zap(.35,.3),T(4)+.05);st('hit',T(4)+.55,.35)
# 5 kural: can azalır
pencere(T(5),0);[fx(bip(988-60*k,.22,.07),T(5)+.35+k*.09) for k in range(9)];fx(zap(.35,.35),T(5)+1.18);vurus(T(5)+1.2,.85);fx(tin(98,.6,1.6),T(5)+1.2)
# 6 isim alınmış
pencere(T(6),1);fx(zap(.3,.3),T(6)+.05);fx(bip(196,.4,.3),T(6)+.1);vurus(T(6)+.95,.8);fx(bip(147,.5,.35),T(6)+.95)
# 7 pıtır kim
fx(tin(123,.7,1.8),T(7)+.02);fx(boing(.2),T(7)+.05);[fx(boot(.7),T(7)+.15+q*.6) for q in range(3)]
# 8 dünya siliniyor
vurus(T(8)+.02,1.0);silinme(T(8),T(9),.8);kos(T(8)+.05,T(9),.5);fx(alarm(1.3,.12),T(8)+.05)
# 9 ağaç ayağa kalkar
fx(gicir(1.2,1.0),T(9));fx(kirik(1.1),T(9)+.05);fx(boom(1.4),T(9)+.1);fx(kukre(1.2,.9),T(9)+.5);fx(boom(.9),T(9)+1.3)
# 10 darbe
v_=K(10,SAV);fx(kukre(.4,.6),T(10));fx(whoosh(1,.35),v_-.25);fx(boom(1.8),v_);fx(clank(1.1),v_);st('hit',v_,.45);fx(slide_up(.4,.65),v_+.04)
# 11 can sekiz
pencere(T(11),1);[fx(bip(622-70*k,.35,.08),T(11)+.05+k*.1) for k in range(5)];[fx(boot(.9),T(11)+.45+q*.5) for q in range(2)]
# 12 el siliniyor
[fx(zap(.28,.22),T(12)+q) for q in (.15,.75,1.35)];silinme(T(12),T(13),.45);[fx(tin(2100-160*k,.13,.2),T(12)+.1+k*.2) for k in range(10)];fx(riser(1.9,.35),T(12)+.2)
# 13 sensiz gitmem
[fx(boot(1.0),T(13)+.1+q*.75) for q in range(3)];[fx(boot(.7),T(13)+.3+q*.75) for q in range(3)]
# 14 dur!
fx(whoosh(.8,.4),T(14)-.25);fx(don(1),K(14,DUR)+.02);vurus(K(14,DUR)+.04,1.0);fx(kukre(.7,.5),T(14)+.55);[fx(zap(.25,.25),T(14)+q) for q in (.9,1.6)]
# 15 taşın gözü
fx(tin(220,.5,1.2),T(15)+.02);g_=K(15,GOA);fx(don(.8),g_);fx(boom(1.2),g_);fx(tin(110,.7,2.0),g_+.1);fx(roket(1.8,.2),g_)
# 16 dağ yükselir
fx(roket(2.4,.5),T(16));adim(T(16)+.3,.9);adim(T(16)+1.15,1.3);fx(gicir(1.0,.5),T(16)+.9);fx(kukre(1.1,.9),T(16)+1.3);fx(riser(1.1,.35),T(17)-1.1)
# 17 kapanış (başa bağlanır)
fx(boom(.8),T(17));fx(pop(.6),T(17)+.03);fx(pop(.5),T(17)+.18);fx(sparkle(.3),T(17)+.2);fx(boing(.3),T(17)+.35);fx(riser(.8,.35),D-.8)
M=[(0,'epik',150,57,1.2),(2,'tense',132,55,1),(3,'kesif',104,62,1.05),(4,'gizem',76,55,1),(6,'tense',96,53,.95),(7,'gizem',84,57,1.05),(8,'epik',158,55,1.35),(11,'tense',104,50,1),(12,'huzun',72,57,1.05),(14,'epik',150,53,1.3),(15,'gizem',76,55,1),(16,'epik',132,50,1.4),(17,'happy',120,62,.95)]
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
