# SIFIR DÜNYASI 3 dikey fragman sesi: cümleler voice_son.wav'dan (hız değişmez), efekt ve müzik yeniden kurulur -> fragman.wav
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
# 0 karanlıktaki göz, fenerler yanar: ikinci Pıtır
fx(boom(1.5),0);fx(tin(82,.8,2.2),0);[fx(yanma(.4),K(0,LMB)+q) for q in (.0,.12,.24)];vurus(K(0,LMB)+.02,1.1);fx(tin(1568,.4,1.4),K(0,LMB)+.05);fx(tin(98,.6,2),T(0)+.9);fx(gasp(.3),T(0)+.1)
# 1 her şeyi biliyor
fx(tin(123,.6,2.2),T(1)+.03);fx(tin(185,.45,1.8),T(1)+.1);[fx(tick(.45),T(1)+q) for q in (.2,.7,1.2,1.7,2.2)];fx(riser(.5,.3),T(2)-.5)
# 2 bildi
vurus(T(2)+.95,1.1);fx(tin(1319,.45,1.2),T(2)+.95)
# 3 gölgesi yok
fx(ruzgar(1.5,.3),T(3));vurus(T(3)+.55,1.2);fx(tin(73,.9,2),T(3)+.56);fx(zip_(.35),T(3)+.48)
# 4 nesin sen: kılıç
fx(clank(1.1),T(4)+.02);fx(tin(1568,.5,1.4),T(4)+.03);st('hit',T(4)+.03,.45)
# 5 güneş çivili: dört çekiç
[(fx(clank(.75),T(5)+q),fx(tik(1.4,1.4),T(5)+q)) for q in (.06,.24,.42,.6)];fx(tin(1047,.35,1.2),T(5)+.62)
# 6 gölge göstergesi: 100 -> 80
fx(slide_down(.22,1.2),T(6)+.4);[fx(bip(900-26*k,.16,.05),T(6)+.42+k*.062) for k in range(19)];fx(boom(.8),T(6)+1.6);fx(sonme(.4),T(6)+1.55)
# 7 sıfır olursa
fx(tin(110,.7,2),T(7));fx(ruzgar(1.9,.25),T(7));vurus(T(7)+.35,.6)
# 8 saklıyor
fx(tin(98,.6,2),T(8));vurus(T(8)+.7,.9);fx(tin(147,.5,1.4),T(8)+.72)
# 9 sus, sistem
st('hit',T(9)+.03,.5);fx(boom(1.1),T(9)+.02);fx(zap(.3,.3),T(9)+.75)
# 10 bizi dinliyor
fx(zap(.7,.22),T(10)+.04);fx(tin(65,.9,2.4),T(10)+.03);[fx(tick(.5),T(10)+q) for q in (.5,1.0,1.5)];vurus(T(10)+.9,.9);fx(riser(.6,.35),T(11)-.6)
# 11 kapı kilitlendi
fx(boom(1.8),T(11)+.02);fx(clank(1.2),T(11)+.05);fx(tik(2,.7),T(11)+.1);st('hit',T(11)+.03,.45)
# 12 güneş düşer
q_=lambda t:T(12)+(t-C[12][2])/1.2
fx(slide_down(.4,.9),T(12)+.02);fx(roket(1.4,.3),T(12));[(vurus(q_(t),1.1),fx(boing(.3),q_(t))) for t in SEK if C[12][2]<t<C[12][3]]
fx(sonme(.7),T(13)-.35)
# 13 dev
fx(boom(2.1),T(13));fx(kukre(1.5,.5),T(13)+.02);st('hit',T(13)+.02,.5);fx(balina(1.4,.3,80),T(13)+.1)
# 14 pervane fırtınası
pervane(T(14),T(15)-.05,.4,21);fx(whoosh(1,.7),T(14));[(fx(clank(.8),T(14)+q),fx(boom(.8),T(14)+q)) for q in (.35,.62,.9,1.15)];st('hit',T(14)+.02,.35)
# 15 yüzde on
fx(alarm(1.9,.16),T(15)+.02);[fx(bip(620-40*k,.2,.06),T(15)+.1+k*.33) for k in range(5)];vurus(T(15)+1.45,1.1)
# 16 terliğin şakası yok
fx(boing(.3),T(16)+.05);fx(bark(.2),T(16)+.08)
# 17 anne terliği
fx(tada(.4),T(17)+.05);fx(tin(1568,.6,1.6),T(17)+.05);st('hit',T(17)+.04,.5);fx(riser(1.1,.35),T(17)+.12)
# 18 terlik uçar (ağır çekim)
fx(whoosh(1,1.0),T(18)-.05);fx(don(.6),T(18)+.05);[fx(whoosh(.45,.22),T(18)+q) for q in (.1,.34,.58,.82)];fx(riser(1.0,.55),T(19)-1.0)
# 19 dev ile yüz yüze
fx(boom(2.0),T(19)+.01);fx(tin(73,.9,2.2),T(19)+.02);fx(balina(1.2,.3,75),T(19)+.05);st('hit',T(19)+.02,.45)
# kalp atışı: 13'ten sona doğru hızlanır
t_=T(13)
while t_<T(20)-.1:
    fx(boot(.9),t_);fx(boot(.6),t_+.16);t_+=.92-.42*(t_-T(13))/(T(20)-T(13))
# 20 kapanış: arkada göz açılır, başa bağlanır
fx(boom(2.0),T(20));st('hit',T(20),.5);fx(tin(1568,.5,1.6),T(20)+.02);fx(pop(.5),T(20)+.18)
g_=T(20)+(GOZ-C[20][2])/.33;fx(tin(82,.9,2.2),g_);fx(boom(1.3),g_);fx(tin(123,.6,1.8),g_+.08);fx(ruzgar(2.4,.25),g_);fx(riser(.7,.35),D-.7)
M=[(0,'gizem',72,53,1.15),(1,'sneaky',84,53,.95),(2,'tense',112,52,.8),(3,'gizem',64,49,1.15),(4,'epik',140,55,1.15),(5,'kesif',112,62,1.0),(6,'tense',100,52,1.05),(7,'huzun',64,57,1.1),(8,'gizem',72,51,1.1),(10,'gizem',60,47,1.2),(11,'tense',120,52,1.15),(12,'epik',150,53,1.2),(13,'tense',108,48,1.2),(14,'epik',164,57,1.35),(15,'tense',132,51,1.15),(16,'sneaky',110,60,.95),(17,'epik',160,59,1.35),(18,'gizem',60,50,.8),(19,'tense',124,48,1.2),(20,'gizem',64,47,1.15)]
for j,(i,m,bp,ky,g) in enumerate(M):
    a=T(i);b=T(M[j+1][0]) if j+1<len(M) else D
    x=np.asarray(cue(m,0,max(b-a,1.2)+.2,bp,ky),float);x=np.repeat(x[:,None],2,1) if x.ndim==1 else x;n=int((b-a+.12)*SR);x=x[:n].copy();r=np.sqrt(np.mean(x[np.abs(x[:,0])>.003]**2)+1e-9);x*=.1/r*g;f=min(len(x),int(.14*SR));x[-f:]*=np.linspace(1,0,f)[:,None];z=int(a*SR);U[z:z+len(x)]+=x
def rd(p):w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
V0=rd('voice_son.wav');v=np.zeros(N);KON=[]
for q in S['v']:
    x=V0[int(q['a']*SR):int(q['b']*SR)].copy();f=int(.015*SR);x[:f]*=np.linspace(0,1,f);f2=int((.12 if q['who']=='G' else .015)*SR);x[-f2:]*=np.linspace(1,0,f2);z=int(q['at']*SR);x=x[:N-z];assert np.sqrt(np.mean(v[z:z+len(x)]**2))<.004,('üst üste konuşma',q);v[z:z+len(x)]+=x;p=np.where(np.abs(x)>.012)[0];KON.append((q['at']+p[0]/SR,q['at']+p[-1]/SR,q['i'],np.abs(x[:f*3]).max(),np.abs(x[-f*3:]).max()))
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
