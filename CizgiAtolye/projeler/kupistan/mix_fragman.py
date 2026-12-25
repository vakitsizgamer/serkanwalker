# dikey fragman sesi: voice.wav'dan cumleler (hizi degismez) + olay.json efektleri + yeni muzik -> fragman.wav
import sys
sys.argv=['x'];_s=open('mix_kupistan.py').read().split("bil=set()")[0];exec(_s)
from fragman import FR,SURE
def rd(p):w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
V0=rd('voice.wav');N=int(SURE*SR);v=np.zeros(N);F=np.zeros(N+SR*9);U=np.zeros((N+SR*9,2));KON=[]
def koy(ad,t,g=1,son=None):
    x=np.asarray(E[ad](),float);x=(x.mean(1) if x.ndim>1 else x)*g
    if t<0:x=x[int(-t*SR):];t=0
    if son is not None:
        m=int((son+.18-t)*SR)
        if m<=0:return
        if len(x)>m:x=x[:m].copy();q=min(m,int(.18*SR));x[-q:]*=np.linspace(1,0,q)
    x=x.copy();q=min(len(x),int(.012*SR));x[:q]*=np.linspace(0,1,q);i=int(t*SR);F[i:i+len(x)]+=x[:len(F)-i]
ATLA={'uzgun','esneme','kus','fanfar'}
for i,s in enumerate(FR):
    a,b,t0=s['a'],s['b'],s['t0']
    if s.get('w'):
        x=V0[int(a*SR):int(b*SR)].copy();q=int(.018*SR);x[:q]*=np.linspace(0,1,q);x[-q:]*=np.linspace(1,0,q);j=int(t0*SR);x=x[:N-j];v[j:j+len(x)]+=x
        z=np.where(np.abs(x)>.012)[0];KON.append((t0+z[0]/SR,t0+z[-1]/SR,s['w']))
        for t,ad,g in O[str(s['k'])]:
            if a-1.6<=t<b-.05 and ad not in ATLA:koy(ad,t0+t-a,g,s['t1'])
    if i:koy('vinn',t0-.16,.42)
T=lambda i:FR[i]['t0']
koy('ruzgar',0,1.0,T(1));koy('dusus',.05,.6);koy('hit',.2,.6);koy('sihir',T(1)+.1,.8);koy('isilti',T(2)+.1,.8);koy('kalp',T(12)+.1,1.0,T(13));koy('sonme',T(12)-.05,1.0)
koy('urperti',T(5)+1.2,.9);koy('gizem',T(7)+2.0,1.1);koy('dev',T(11)+1.15,.9);koy('boom',T(11)+1.15,.8);koy('boom',T(13)+.02,.8);koy('hit',T(13)+.12,1.0);koy('gizem',T(13)+.75,1.0);koy('pop',T(13)+.78,.7)
M=[(0,'march',138,62,.8),(T(2),'happy',112,60,.7),(T(3),'happy',118,62,.75),(T(5),'tense',88,55,.85),(T(8),'march',156,60,.95),(T(12),'sleepy',66,55,.5),(T(13),'tense',116,56,.95)]
for i,(a,m,bp,ky,g) in enumerate(M):
    b=M[i+1][0] if i+1<len(M) else SURE;x=np.asarray(cue(m,0,b-a+.3,bp,ky),float);x=np.stack([x,x],1) if x.ndim<2 else x;n=int((b-a+.3)*SR);x=x[:n].copy();r=np.sqrt(np.mean(x[np.abs(x[:,0])>.003]**2)+1e-9);x*=.1/r*g;f=min(len(x)//2,int(.3*SR));x[-f:]*=np.linspace(1,0,f)[:,None];j=int(a*SR);U[j:j+len(x)]+=x[:len(U)-j]
F=F[:N];U=U[:N];db=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9);ref=db(v[np.abs(v)>.01]);F*=10**((ref-2.5-db(F[np.abs(F)>.01]))/20);U*=10**((ref-2.5-db(U[np.abs(U[:,0])>.004]))/20);F=np.tanh(F*1.1)
g=np.ones(N)
for s_,e_,_ in KON:
    a=max(0,int((s_-.12)*SR));b=min(N,int((e_+.22)*SR));w=np.ones(b-a);k=int(.12*SR);w[:k]=np.linspace(0,1,k);k=int(.2*SR);w[-k:]*=np.linspace(1,0,k);g[a:b]=np.minimum(g[a:b],1-.55*w)
so=butter(3,[300,4000],'band',fs=SR,output='sos');h=int(SR*.02);nf=N//h+1
def ev(x):y=sosfiltfilt(so,x)**2;y=np.pad(y,(0,nf*h-len(y)));return np.sqrt(y.reshape(nf,h).mean(1))+1e-7
eV=maximum_filter1d(gaussian_filter1d(ev(v),3),9);act=np.zeros(nf)
for s_,e_,_ in KON:act[max(0,int(s_*50)-3):int(e_*50)+3]=1
eV=np.where(act>0,np.maximum(eV,.035),9)
def duck(x,d,fl):q=maximum_filter1d(ev(x),5);k=np.clip(eV*10**(-d/20)/q,fl,1);k=gaussian_filter1d(minimum_filter1d(k,7),3.2);return np.interp(np.arange(N),np.arange(nf)*h+h/2,k)
F=F*duck(F,17,.06);U=U*g[:,None];U=U*duck(U.mean(1),18,.08)[:,None]
o=np.tanh((v[:,None]+F[:,None]+U)*.95);f=int(.25*SR);o[-f:]*=np.linspace(1,.25,f)[:,None]
# ortulme: konusma aninda 300-4000 Hz'de ses-arkaplan farki 3 dB altinda kalan pay
ea,eb=ev(v),ev(F+U.mean(1))
for i,(s_,e_,w_) in enumerate(KON):
    a,b=int(s_*50),int(e_*50);q=ea[a:b]>.012;f_=20*np.log10(ea[a:b][q]/eb[a:b][q]);print(i,w_,'%.2f-%.2f'%(s_,e_),'fark %.1f dB'%np.median(f_),'ortulen %%%d'%round(100*np.mean(f_<3)))
w=wave.open('fragman.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());w.close();print('fragman.wav',round(N/SR,2))
