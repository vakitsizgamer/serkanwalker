# 12 KAT dikey fragman sesi: cümleler voice.wav'dan (hız değişmez), efekt ve müzik yeniden kurulur -> fragman.wav
# önce: python3 fragman.py liste | tail -1 > fragman_ses.json
_s=open('mix_onikikat.py').read().split('# geçişler')[0]
_i=_s.index("P=lambda r:r");_j=_s.index("def st(kind")
exec(_s[:_i]+_s[_j:])
S=json.load(open('fragman_ses.json'));D=S['D'];C=S['c'];N=int(round(D*SR));F=np.zeros(N+SR*9);U=np.zeros((N+SR*9,2))
T=lambda i:C[i][0]
def fx(x,t):
    if t<0:t=0
    i=int(t*SR);F[i:i+len(x)]+=x[:len(F)-i]
K=lambda i,t:C[i][0]+t-C[i][2]  # film zamanı -> fragman
def riser(d,v):t=_t(d);return (noise(d,500,7000)*(t/d)**2+.5*np.sin(2*np.pi*np.cumsum(180+900*(t/d)**2)/SR)*(t/d)**1.5)*v
def vurus(t,v=1):fx(boom(1.0*v),t);st('hit',t,.35*v)
for i in range(1,len(C)):fx(whoosh(.3,.34),T(i)-.15);fx(tik(.35),T(i))
# 0 düğme
for k in range(4):fx(bip(880 if k%2==0 else 660,.32,.16),.02+k*.36)
fx(riser(1.45,.35),.08);fx(gasp(.35),1.2);b=K(0,BAS1);fx(tik(1.6),b);fx(bip(520,.6,.3),b+.04);vurus(b+.05,.7);fx(ruzgar(.7,.4),K(0,KAC))
# 1 kapı
suru(T(1)-.2,T(2)-.2,.45,.4);fx(slide_down(.3,.5),K(1,TOP));fx(boom(1.1),K(1,TOP)+.58);fx(clank(1),K(1,TOP)+.58);kos(T(1)+1.75,T(2),.4)
# 2-3 telsiz + helikopter
telsiz(T(2));fx(tin(196,.5,1.4),T(2)+.02);vurus(T(2)+.85,.55);[fx(tik(.5,1.7),T(2)+.1+k*.5) for k in range(7)];fx(roket(1.75,.3),T(3))
# 4-5 hapşu
fx(gasp(.4),T(4)+.35);fx(gasp(.5),T(4)+.66);h=K(4,HAP);fx(pof(1.5),h);fx(noise(.4,700,8000)*np.exp(-_t(.4)*10)*1.3,h);st('hit',h+.1,.35);suru(T(5),T(6),.55,.35);kos(T(5)+.3,T(6),.45)
# 6-7 oyun salonu
[fx(bip(500+(k*137)%700,.12),T(6)+.1+k*.24) for k in range(6)];st('hit',T(6)+.05,.25);fx(sonme(.7),T(7)-.02);y=K(7,YAN);kos(T(7)+.08,y,.5);fx(inle(.5,.55,85),T(7)+.05);fx(tik(1),y);fx(yanma(.35),y);vurus(y+.03,.8);suru(y+.1,T(8),.45,.35)
# 8 ısırık
k=K(8,KOL);fx(noise(.25,2000,9000)*np.exp(-_t(.25)*16)*1.1,k-.04);fx(squeak(.4),k+.02);fx(clank(.4),k);vurus(T(8)+.75,.6)
# 9 yazı
fx(tin(147,.6,1.5),T(9)+.03);fx(riser(1.2,.3),T(9)+.1)
# 10 sır
[fx(boot(.9),T(10)+.1+q*.85) for q in range(4)];[fx(boot(.6),T(10)+.32+q*.85) for q in range(4)]
# 11 çöküş
fx(kirik(.5),T(11)+.02);q=K(11,KIR);fx(boom(1.5),q);fx(kirik(1.1),q);fx(slide_down(.4,.7),q+.05);fx(boom(1.1),K(11,YER));fx(thud(1),K(11,YER)+.05)
# 12-13 ses
fx(tin(131,.5,1.5),T(12)+.02);telsiz(T(13)-.04);fx(tin(123,.6,1.6),T(13)+.1);fx(riser(1.0,.45),T(14)-1.0)
# 14-15 dev
vurus(T(14)+.02,1.1);fx(kukre(1.0,.8),T(14)+.1);fx(boom(.9),T(14)+.55)
for i,v_ in enumerate(VRU):fx(tin(520+90*i,1.1,.9),K(15,v_));fx(clank(1),K(15,v_));fx(whoosh(.3,.25),K(15,v_)-.2)
# 16 gölge
vurus(T(16)+.02,.7);[fx(tik(.13,1.8),T(16)+k*.11) for k in range(9)];fx(inle(.8,.35,95),T(16)+.1)
# 17-18 dönüşüm
fx(tin(247,.4,1.5),T(17)+.05);[fx(boot(1.0),T(17)+.2+q*.7) for q in range(4)];[fx(boot(.7),T(17)+.4+q*.7) for q in range(4)];d=K(18,DNS);fx(riser(.6,.4),d-.55);fx(zap(.8,.35),d);fx(inle(1,.8,130),d+.45);vurus(T(18)+.95,1.0)
# 19 kapanış (başa bağlanır)
fx(pop(.6),T(19)+.03);fx(pop(.5),T(19)+.18);fx(boing(.15),T(19)+.35);[fx(tik(.3,1.7),T(19)+.2+k*.5) for k in range(5)];fx(slide_up(.18,.4),D-.45)
M=[(0,'tense',132,53,.9),(1,'march',158,55,1.15),(2,'tense',92,53,.9),(4,'sneaky',92,59,.8),(5,'march',164,57,1.2),(6,'tense',120,53,1),(8,'march',150,55,1),(9,'tense',84,50,.9),(10,'sleepy',72,57,.9),(11,'march',156,55,1.15),(12,'tense',88,53,.95),(14,'march',166,60,1.35),(16,'tense',96,50,1),(17,'sleepy',68,55,.95),(18,'tense',132,53,1.15),(19,'sneaky',108,57,.95)]
for j,(i,m,bp,ky,g) in enumerate(M):
    a=T(i);b=T(M[j+1][0]) if j+1<len(M) else D
    x=np.asarray(cue(m,0,max(b-a,1.2)+.2,bp,ky),float);x=np.repeat(x[:,None],2,1) if x.ndim==1 else x;n=int((b-a+.12)*SR);x=x[:n].copy();r=np.sqrt(np.mean(x[np.abs(x[:,0])>.003]**2)+1e-9);x*=.1/r*g;f=min(len(x),int(.14*SR));x[-f:]*=np.linspace(1,0,f)[:,None];z=int(a*SR);U[z:z+len(x)]+=x
def rd(p):w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
V0=rd('voice.wav');v=np.zeros(N);KON=[]
SONU={134.6:134.7,405.95:405.99,548.22:548.14,352.1:352.15,43.74:43.77}  # kelime gerçekten nerede bitiyorsa orada kes
Q=[]
for q in S['v']:
    q=dict(q);q['b']=SONU.get(q['b'],q['b'])
    if Q and abs(Q[-1]['b']-q['a'])<1e-6 and abs(Q[-1]['at']+Q[-1]['b']-Q[-1]['a']-q['at'])<.03:Q[-1]['b']=q['b']
    else:Q.append(q)
for q in Q:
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
F=F*duck(F,12,.1);U=U*g[:,None];U=U*duck(U.mean(1),15,.1)[:,None]
o=np.tanh((v[:,None]+F[:,None]+U)*.95);f=int(.03*SR);o[-f:]*=np.linspace(1,0,f)[:,None]
ea,eb=ev(v),ev(F+U.mean(1))
for a_,b_,i,b0,b1 in KON:
    a,b=int(a_*50),int(b_*50);q=ea[a:b]>.012;f_=20*np.log10(ea[a:b][q]/eb[a:b][q]);print('çekim',i,'%.2f-%.2f'%(a_,b_),'fark %.1f dB'%np.median(f_),'örtülen %%%d'%round(100*np.mean(f_<3)),'kenar %.3f %.3f'%(b0,b1))
w=wave.open('fragman.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());w.close();print('fragman.wav',N/SR)
