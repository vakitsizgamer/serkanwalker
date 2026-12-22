from sfx import *
from sfx import _t
from score import cue,stinger,add
from zaman import *
import numpy as np,wave
N=int(D*SR);F=np.zeros(N+SR*8);U=np.zeros((N+SR*8,2))
def fx(x,t,g=1):
    if t<0:return
    i=int(t*SR);x=np.asarray(x,float)[:len(F)-i];F[i:i+len(x)]+=x*g
def adim(v,f=1):t=_t(.11);return (np.sin(2*np.pi*np.cumsum(170*f*np.exp(-t*16)+60)/SR)*np.exp(-t*32)+.35*noise(.11,500,3500)*np.exp(-t*55))*v
def fisil(d,v,f=1):# gölge fısıltısı: süzülen hava + ters ton
    t=_t(d);e=np.sin(np.pi*t/d)**1.4;return (noise(d,500*f,2600*f)*(.6+.4*np.sin(2*np.pi*7*t))+.5*np.sin(2*np.pi*np.cumsum(210*f+90*f*np.sin(2*np.pi*3.2*t))/SR))*e*v
def ruzgar(d,v):t=_t(d);return noise(d,200,1500)*(.55+.45*np.sin(2*np.pi*.45*t+1))*np.minimum(1,np.minimum(t*1.5,(d-t)*1.5))*v
def ugultu(d,v,f0=48,f1=70):t=_t(d);f=f0+(f1-f0)*t/d;p=np.cumsum(f)/SR;return (np.sin(2*np.pi*p)+.5*np.sin(4*np.pi*p+1)+.35*np.sin(2*np.pi*p*1.5)+.25*noise(d,60,300))*np.minimum(1,np.minimum(t*1.5,(d-t)*2.5))*v*.42
def boot(v,f=1):t=_t(.7);return np.sin(2*np.pi*np.cumsum(95*f*np.exp(-t*5)+34)/SR)*np.exp(-t*5.5)*v
def yirt(v):t=_t(.5);return noise(.5,1200,7000)*np.exp(-((t-.25)/.16)**2)*(.5+.5*np.sign(np.sin(2*np.pi*46*t)))*v
def plak(v):t=_t(.42);f=900+700*np.sin(2*np.pi*3.4*t);return (np.sin(2*np.pi*np.cumsum(f)/SR)*.6+noise(.42,900,5000)*.6)*np.exp(-t*4)*v
def kalp(v):x=np.zeros(int(.5*SR));b=boot(1,.8)[:int(.2*SR)];x[:len(b)]+=b;j=int(.2*SR);x[j:j+len(b)]+=b*.7;return x*v
def tin(f,v,d=.6):t=_t(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.76*t))*np.exp(-t*8)*v
def alkis(v):t=_t(.09);return noise(.09,900,4200)*np.exp(-t*45)*v
def st(k,t,g):x=np.asarray(stinger(k),float);x=x.mean(1) if x.ndim>1 else x;fx(x/(np.abs(x).max()+1e-9)*g,t)
M=[('happy',0,1.45,126,62,1.1),('sneaky',2.5,8.2,96,57,.8),('happy',8.3,11.7,112,60,.75),('sneaky',11.8,15.3,124,60,.9),('tense',15.4,17.7,120,57,.8),('sneaky',17.8,20.2,132,57,.85),('march',21.2,25.65,168,62,1.3),
('tense',25.8,29.0,104,53,.9),('tense',29.9,35.7,84,50,.75),('happy',36.0,41.5,126,62,1.25),('sneaky',43.0,45.4,126,62,.9),('happy',45.55,49.4,126,62,1.6),('happy',49.6,52.0,104,60,.75),('tense',52.6,56.9,80,50,.7)]
for mood,a,b,bpm,key,g in M:
    x=np.asarray(cue(mood,a,b,bpm,key),float);x=np.repeat(x[:,None],2,1) if x.ndim==1 else x;x=x[:int((b-a+.3)*SR)].copy();r=np.sqrt(np.mean(x[np.abs(x[:,0])>.003]**2)+1e-9);x*=.1/r*g;f=min(len(x),int(.3*SR));x[-f:]*=np.linspace(1,0,f)[:,None];i=int(a*SR);U[i:i+len(x)]+=x
fx(ruzgar(15,.12),0);fx(ruzgar(14,.10),49)
for k,f0,p in((1.85,0,1),(1.85,.135,1.25)):# yürüyüş: karakter + gölge (gölgeninki sürer!)
    for n in range(0,8):
        t=n/k-f0
        if 0<=t<1.4:fx(adim(.5,p),t)
for n in range(3,8):fx(adim(.26,.7),n/1.85+.02);fx(fisil(.3,.16),n/1.85)
fx(fisil(.7,.35,.7),1.25);fx(squeak(.16),1.5);fx(boing(.2,300,460,.3),1.72);fx(fisil(.8,.4,1.2),6.9);fx(pop(.25) if 0 else tin(900,.12,.3),7.0)
fx(slide_up(.16,.3),8.5);fx(whoosh(.3,.35),9.05)
for i in range(4):fx(fisil(.24,.28,1.5),9.3+i*.24)
fx(boing(.28,260,520,.3),10.25)
for i in range(7):fx(boing(.17,220+40*(i%2),420+60*(i%2),.22),12.1+i*.454)
fx(yirt(.55),15.35);fx(slide_up(.28,.6),15.45);fx(boing(.25,300,700,.3),16.05);fx(gasp(.22),15.72)
for i in range(4):fx(adim(.45,1.3),17.8+i*.14)
for i in range(3):fx(boing(.2,280,560,.25),18.72+i*.5);fx(adim(.5,1.2),19.18+i*.5)
fx(whoosh(.35,.5),19.6);fx(fisil(.9,.42,1.1),20.35);fx(gasp(.3),20.22);fx(whoosh(.4,.4),21.3)
for i in range(16):fx(adim(.55),22.0+i/3.5);fx(adim(.42,1.35),22.14+i/3.5)
for i in range(4):fx(fisil(.45,.3,1.2),22.2+i*.85)
fx(squeak(.3),26.2);fx(squeak(.25),26.35);fx(fisil(2.2,.55,.6),26.6);fx(ugultu(2.4,.35,45,95),26.6)
st('rise',28.0,.35);st('hit',28.98,.6);fx(boot(1.3),28.98);fx(boot(1.1,.8),29.55);fx(ugultu(6.6,.28),29.2)
fx(boot(1.2,.75),32.0);fx(boot(1.2,.75),33.3);fx(boot(1.3,.75),34.62);fx(boot(1.4,.75),35.2);fx(plak(.5),35.72);fx(boing(.35,200,620,.4),35.95)
bt=1/2.1
for i in range(int((41.4-35.95)/bt)):fx(boot(.45,1.3),35.95+i*bt);(i%2 and fx(alkis(.35),35.95+i*bt))
fx(plak(.32),41.42);fx(squeak(.12),43.15);fx(squeak(.12),43.62)
for i in range(3):fx(adim(.35,1.6),43.1+i*bt)
for i in range(int(3.7/bt)):t=45.6+i*bt;fx(boot(.55,1.3),t);(i%2 and fx(alkis(.5),t));fx(adim(.35,1.2),t+bt/2)
fx(sparkle(.35),45.65);fx(whoosh(.35,.5),47.5);fx(whoosh(.3,.45),47.75);fx(sparkle(.3),48.2)
fx(slide_down(.25,.45),49.0);fx(sparkle(.4),49.42);fx(tin(1320,.2,.9),49.5)
fx(ugultu(5.2,.3,38,60),52.0);fx(fisil(1.6,.4,.5),52.1)
for t in(53.0,53.9,54.8,55.65,56.3,56.85):fx(kalp(.75),t)
fx(whoosh(.35,.5),56.98);st('rise',57.15,.45);fx(gasp(.35),57.5);fx(ugultu(1.2,.55,50,120),57.25);st('hit',58.42,.9);fx(boot(1.6,.8),58.43);fx(fisil(.8,.3,.5),58.5)
import subprocess;subprocess.run(f'ffmpeg -y -v error -i voice.wav -ar {SR} voice_mix.wav',shell=True,check=True);w=wave.open('voice_mix.wav');assert w.getframerate()==SR;v=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768;v=np.pad(v[:N],(0,max(0,N-len(v))));F=F[:N];U=U[:N]
db=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9);ref=db(v[np.abs(v)>.01]);F*=10**((ref-2.5-db(F[np.abs(F)>.01]))/20);U*=10**((ref-2.5-db(U[np.abs(U[:,0])>.004]))/20)
g=np.ones(N)
for k,a,b,t,_ in R:
    i,j=int((t-.18)*SR),min(N,int((t+b-a+.3)*SR));q=np.ones(j-i);k_=int(.18*SR);q[:k_]=np.linspace(0,1,k_);k_=int(.3*SR);q[-k_:]=np.linspace(1,0,k_);g[i:j]=np.minimum(g[i:j],1-.58*q)
F=np.tanh(F*1.05)*(.5+.5*g);o=np.tanh((v[:,None]+F[:,None]+U*g[:,None])*.95);f=int(.35*SR);o[-f:]*=np.linspace(1,0,f)[:,None]
for a,b in[(0,2.5),(2.5,8.3),(8.3,15.3),(15.3,22),(22,26.6),(26.6,35.8),(35.8,45.6),(45.6,49.4),(49.4,56.9),(56.9,59.4)]:i,j=int(a*SR),int(b*SR);print('%5.1f-%5.1f ses %.0f fx %.0f müzik %.0f toplam %.1f'%(a,b,db(v[i:j]),db(F[i:j]),db((U*g[:,None])[i:j]),db(o[i:j])))
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(o,-1,1)*32767).astype('<i2').tobytes());w.close();print(SR)
