# NOEL BABA'NIN ÇIRAKLARI dikey fragman sesi: cümleler voice_son.wav'dan (hız değişmez), efekt ve müzik yeniden kurulur -> fragman.wav
# önce: python3 fragman.py liste | tail -1 > fragman_ses.json
_m=open('mix_cirak.py').read()
exec(_m[:_m.index('# ---------- müzik ----------')]+_m[_m.index('# ---------- bu filmin yeni sesleri'):_m.index('# ---------- geçişler')])
S=json.load(open('fragman_ses.json'));D=S['D'];C=S['c'];N=int(round(D*SR));F=np.zeros(N+SR*9);U=np.zeros((N+SR*9,2))
T=lambda i:C[i][0] if i<len(C) else D
def fx(x,t):
    if t<0:t=0
    i=int(t*SR);F[i:i+len(x)]+=x[:len(F)-i]
K=lambda i,t:C[i][0]+(t-C[i][2])*(C[i][1]-C[i][0])/(C[i][3]-C[i][2])  # film zamanı -> fragman
def riser(d,v):t=_t(d);return (noise(d,500,7000)*(t/d)**2+.5*np.sin(2*np.pi*np.cumsum(180+900*(t/d)**2)/SR)*(t/d)**1.5)*v
def vurus(t,v=1):fx(boom(1.0*v),t);st('hit',t,.35*v)
for i in range(1,len(C)):fx(whoosh(.3,.32),T(i)-.15);fx(tik(.3),T(i))
# 0 kızak düşer (son karedeki yükselişin devamı)
fx(slide_down(.4,.5),0);fx(ruzgar(.7,.6),0);zilk(.02,.4,4);yikim(K(0,CRP),1.05,1.4);karduf(K(0,CRP),1.1);fx(boom(1.9),K(0,CRP));st('hit',K(0,CRP),.45);zilk(K(0,CRP)+.05,.5,5);fx(slide_up(.25,.5),K(0,CRP)+.3);fx(pop(.6),K(0,KYM));fx(clank(.4),K(0,CRP)+1.1);fx(gasp(.35),.05)
# 1 kardan Noel Baba çıkar
fx(gicir(.3,.35),T(1));fx(pop(.9),K(1,CKT));karduf(K(1,CKT),.8);fx(boing(.5),K(1,CKT)+.05);zilk(K(1,CKT)+.1,.35);fx(tada(.35),K(1,CKT)+.3)
# 2 tek kural: kutu ve beş mühür
fx(boom(1.5),T(2)+.02);fx(tin(98,.7,2.6),T(2)+.03);[fx(tik(.9,.8+.1*k),T(2)+.06+.05*k) for k in range(5)];vurus(T(2)+.5,1.0);fx(balina(1.8,.25,160),T(2)+.7)
# 3 hatırlamıyor
yank(T(3)+.02,.4,82);fx(tin(131,.5,2.2),T(3)+.05);vurus(T(3)+.5,.7);fx(sonme(.4),T(3)+1.1)
# 4 kalkış
fx(riser(K(4,LNC)-T(4),.4),T(4));fx(boom(1.6),K(4,LNC));karduf(K(4,LNC),.9);turbo(K(4,LNC),T(5),.34);fx(slide_up(.3,.8),K(4,LNC));zilk(K(4,LNC),.45,5);zilk(K(4,LNC)+.45,.35,5);fx(bark(.3),K(4,LNC)+.3)
# 5 bacada iki kişi
fx(gicir(.6,.5),T(5)+.02);fx(pop(.6),T(5)+.15);fx(squeak(.35),T(5)+.4);fx(bonk(.35),T(5)+1.2);[fx(squeak(.25),T(5)+q) for q in (1.7,2.5)];fx(boing(.35),T(6)-.3)
# 6 mühür kendi kendine açılır
fx(tin(82,.6,2),T(6)+.02);muhur(T(6)+.34,.85);fx(boom(1.3),T(6)+.34);fx(gasp(.3),T(6)+.6);vurus(T(6)+.9,.9)
# 7 dev köpek uyanır
fx(boom(1.9),T(7)+.02);hav(T(7)+.05,.9,290);hav(T(7)+.85,.7,275);hav(T(7)+1.6,.7,290);st('hit',T(7)+.05,.4);fx(gasp(.3),T(7)+.3);fx(riser(.5,.35),T(8)-.5)
# 8 basılan düğme
muhur(T(8)+.1,.5);fx(bip(880,.35,.14),T(8)+.05);fx(bip(660,.3,.2),T(8)+.25);[fx(bip(740,.16,.09),T(8)+q) for q in (.7,1.0,1.25,1.45)];fx(tin(98,.5,2),T(9)-.35)
# 9 turbo ve takla
fx(boom(1.6),T(9));fx(roket(1.6,.5),T(9));turbo(T(9),T(10)-.05,.3);fx(slide_up(.35,1.2),T(9)+.1);fx(gicir(1.0,.4),T(9)+.3);vurus(T(9)+.5,.8);fx(boing(.45),T(9)+1.45);zilk(T(9)+1.45,.5,5)
# 10 uyuyan kedi düşen kutuda
fx(ruzgar(T(11)-T(10),.5),T(10));fx(slide_down(.3,1.3),T(10)+.1);fx(purr(.45,1.3),T(10)+.1);fx(tin(1175,.25,1.2),T(10)+.5);fx(meow(.2,.4),T(10)+1.35)
# 11 kutu konuşur
fisilti(T(11)-.02,.6,2);muhur(T(11)+.1,.55);fx(tin(73,.8,2.4),T(11)+.02);vurus(T(11)+.4,.9)
# 12 çanlar söner
for i,q in enumerate(SONI_):fx(tik(.2),max(T(12),K(12,q)));cansus(max(T(12)+.02,K(12,q)),(1319,1047,880,784,659,523)[i],.65)
fx(ruzgar(T(14)-T(12),.3),T(12));fx(boom(1.4),T(12)+.02);vurus(T(12)+.5,.9);simsek(T(12)+1.25,.55)
# 13 getiremiyorum
fx(tin(98,.7,2.4),T(13)+.02);[kalp(q,.6) for q in np.arange(T(13)+.05,T(14)-.1,.6)];fx(slide_down(.25,1.2),T(13)+.2)
# 14 kutu ağlıyor
muhur(T(14)+.1,.55);fx(balina(2.4,.45,330),T(14)+.25);fisilti(T(14)+.55,.35,2);fx(tin(330,.35,2.2),T(14)+1.5);vurus(T(14)+1.75,.9);fx(balina(1.2,.4,410),T(14)+1.85)
# 15 söz verdik
fx(tin(73,.7,2.2),T(15)+.02);[fx(tick(.5),T(15)+q) for q in (.1,.5,.9)];[kalp(T(15)+q,.6) for q in (.05,.65)]
# 16 açıyorum
st('drumroll',T(17)-1.4,.4);fx(boom(1.3),T(16)+.02);fx(alarm(1.0,.08),T(16)+.4);vurus(T(16)+.45,1.1);fx(riser(1.0,.5),T(17)-1.0);[kalp(T(16)+q,.6) for q in (.05,.5,.95)]
# 17 kapak yavaşça kalkar, altın ışık; kutunun fısıltısı; yükseliş başa bağlanır
fx(boom(1.9),T(17)+.01);st('hit',T(17)+.01,.5);fx(gicir(2.4,.6),T(17)+.15);[fx(tin(523*2**(k/12),.3,2.4),T(17)+.3+.28*i) for i,k in enumerate((0,4,7,11,12,16,19))];fx(sparkle(.45),T(17)+.5);fx(sparkle(.4),T(17)+2.0);fx(balina(1.3,.35,220),T(17)+1.9)
fisilti(T(17)+1.98,.75,2);[kalp(T(17)+q,.7) for q in (.1,.75,1.35,1.9,2.35,2.75)];fx(riser(1.25,.65),D-1.25)
M=[(0,'epik',150,55,1.2),(1,'happy',120,62,1.0),(2,'gizem',64,49,1.15),(4,'epik',156,57,1.25),(5,'sneaky',104,57,1.0),(6,'gizem',62,50,1.2),(7,'tense',140,52,1.15),(8,'sneaky',108,55,.95),(9,'epik',164,58,1.3),(10,'sleepy',84,64,1.1),(11,'gizem',56,47,1.25),(12,'tense',132,51,1.15),(13,'huzun',64,55,1.15),(14,'gizem',58,49,1.2),(15,'huzun',60,53,1.1),(16,'tense',152,54,1.25),(17,'epik',150,57,1.25)]
for j,(i,m,bp,ky,g) in enumerate(M):
    a=T(i);b=T(M[j+1][0]) if j+1<len(M) else D
    x=np.asarray(cue(m,0,max(b-a,1.2)+.2,bp,ky),float);x=np.repeat(x[:,None],2,1) if x.ndim==1 else x;n=int((b-a+.12)*SR);x=x[:n].copy();r=np.sqrt(np.mean(x[np.abs(x[:,0])>.003]**2)+1e-9);x*=.1/r*g;f=min(len(x),int(.14*SR));x[-f:]*=np.linspace(1,0,f)[:,None];z=int(a*SR);U[z:z+len(x)]+=x
def rd(p):w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
V0=rd('voice_son.wav');v=np.zeros(N);KON=[]
for q in S['v']:
    x=V0[int(q['a']*SR):int(q['b']*SR)].copy();f=int(.015*SR);x[:f]*=np.linspace(0,1,f);f2=int((.05)*SR);x[-f2:]*=np.linspace(1,0,f2);z=int(q['at']*SR);x=x[:N-z];assert np.sqrt(np.mean(v[z:z+len(x)]**2))<.004,('üst üste konuşma',q);v[z:z+len(x)]+=x;p=np.where(np.abs(x)>.012)[0];KON.append((q['at']+p[0]/SR,q['at']+p[-1]/SR,q['i'],np.abs(x[:f*3]).max(),np.abs(x[-f*3:]).max()))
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
