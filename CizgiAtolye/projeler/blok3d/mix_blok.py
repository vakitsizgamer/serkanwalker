# ses: olay anlari src/film.js icindeki Z tablosundan okunur
import re,wave,numpy as np
from sfx import *
from sfx import _t
from score import cue,stinger,add
s=open('src/film.js').read();s=s[s.index('export const Z='):];s=s[:s.index(';')]
def g(k):
    m=re.search(r'\b%s:(\{[^}]*\}|\[[^\]]*\]|[\d.]+)'%k,s).group(1)
    return {a:float(b) for a,b in re.findall(r'(\w):([\d.]+)',m)} if m[0]=='{' else [float(x) for x in m[1:-1].split(',')] if m[0]=='[' else float(m)
INIS,VUR,POP,HOP,BIRAK,FIT,BUM,KON=map(g,('INIS','VUR','POP','HOP','BIRAK','FIT','BUM','KON'));D=15.;rng=np.random.default_rng(3)
tin=lambda f,v,d=.45:(np.sin(2*np.pi*f*_t(d))+.4*np.sin(2*np.pi*f*2.76*_t(d)))*np.exp(-_t(d)*10)*v
tak=lambda v,f=420:(np.sin(2*np.pi*np.cumsum(f*np.exp(-_t(.11)*26)+70)/SR)*np.exp(-_t(.11)*34)+.5*noise(.11,900,5200)*np.exp(-_t(.11)*70))*v   # blok sesi
kir=lambda v,d=.3:noise(d,500,7000)*np.exp(-_t(d)*13)*(rng.random(int(SR*d))>.45)*v
def patl(v):
    t=_t(2.2);return (np.tanh(3.2*np.sin(2*np.pi*np.cumsum(105*np.exp(-t*3.4)+30)/SR)*np.exp(-t*2.6))+1.25*noise(2.2,40,2600)*np.exp(-t*3.1)+.7*noise(2.2,1800,9000)*np.exp(-t*11))*v
def fis(d,v):
    t=_t(d);return noise(d,3200,10000)*(.6+.4*np.sin(2*np.pi*31*t))*np.minimum(1,t*12)*(.35+.65*t/d)*v
def portal(d,v):
    t=_t(d);return (np.sin(2*np.pi*np.cumsum(150+40*np.sin(2*np.pi*1.7*t))/SR)+.5*np.sin(2*np.pi*np.cumsum(302+70*np.sin(2*np.pi*2.3*t))/SR)+.35*noise(d,300,1800))*np.minimum(1,np.minimum(t*20,(d-t)*3))*v
def donus(v,k=1):   # yuvarlak->kup: siskin 'pop' + dijital merdiven
    t=_t(.34);f=(300*k)*2**(np.floor(t*22)/4.);return np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*np.exp(-t*7)*v*.35
m=Mix(D);mu=Mix(D);A=lambda x,t,q=1:m.fx(x*q,t)
add(mu,cue('march',0,2.25,140,60),0.05,.42);add(mu,cue('sneaky',2.4,3.3,120,57),2.4,.42);add(mu,cue('happy',4.35,9.9,120,60),4.35,.5);add(mu,cue('tense',FIT,BUM-.12,132,57),FIT,.5);add(mu,cue('sneaky',12.95,14.9,120,57),12.95,.5)
A(portal(2.5,.13),0);A(pop(.5),.03)
for i,k in enumerate('THPBDN'):
    b=INIS[k];big={'H':1.25,'P':1.,'T':.9,'B':.85}.get(k,.5);A(slide_down(.07,.5),b-.55) if k in'THPB' else None;A(whoosh(.2,.4),b-.62);A(thud(.62*big),b);A(boing(.2*big,{'T':300,'H':150,'P':200,'B':260}.get(k,380),{'T':620,'H':330,'P':430,'B':540}.get(k,760),.35),b+.02)
A(slide_down(.1,.35),2.36)
for i,v in enumerate(VUR):
    A(whoosh(.22,.2),v-.15);A(tak(.95,380+70*i),v);A(kir(.3+.12*i),v+.01);A(tin(1500+260*i,.12),v+.01)
A(kir(.7,.5),VUR[2]);A(sparkle(.3),VUR[2]+.05)
for i,k in enumerate('THBP'):
    t=POP[k];q=[1,.75,1.1,.95][i];A(whoosh(.16,.35),t-.33);A(pop(.8),t);A(donus(.55,q),t+.02);A(tin([1318,1568,1760,2093][i],.16),t+.03);A(tak(.6,300),t+.41);A(sparkle(.1),t+.05)
A(gasp(.22),4.12);A(squeak(.1),4.75)
# Hoppo gulusu
for i in range(5):
    t=_t(.13);f=165-9*i;A(sum(np.sin(2*np.pi*f*n*t)*a for n,a in [(1,.5),(2,.8),(3,.7),(4,.45),(5,.3)])*np.sin(np.pi*np.minimum(1,t/.13))**.7*.2,4.55+i*.175)
A(gasp(.2),5.8);A(squeak(.12),6.35)
for j,h in enumerate(HOP):
    for i,o in enumerate([0,.05,.09,.13]):A(boing(.07,260+60*i,430+90*i,.22),h+o);A(tak(.5,240+50*i),h+o+.36)
    A(thud(.5),h+.44)
for i in range(5):A(tak(.13,700),8.62+i*.17)
A(bark(.24),8.7);A(bark(.22,900),9.1);A(thud(.6),BIRAK+.16);A(tak(.6,200),BIRAK+.16);A(bark(.2,950),BIRAK+.3)
A(tin(2400,.2),FIT);A(fis(BUM-FIT,.42),FIT)
n=0;t=FIT+.12;st_=.27
while t<BUM-.05:A(tick(.55),t);A(tin(880+40*n,.07,.1),t);t+=st_;st_=max(.07,st_*.88);n+=1
A(slide_up(.12,.5),BUM-.52);m.fxb[int((BUM-.045)*SR):int(BUM*SR)]*=.05
A(patl(.62),BUM);A(kir(.4,.9),BUM+.05);A(whoosh(.4,.8),BUM+.1)
for i in range(16):A(tak(.12+.2*rng.random(),200+260*rng.random()),BUM+.75+1.15*rng.random())
for k in 'THPB':
    A(slide_down(.08,.55),KON[k]-.6);A(thud(.7),KON[k]);A(boing(.22,{'T':300,'H':150,'P':200,'B':260}[k],{'T':600,'H':320,'P':420,'B':530}[k],.4),KON[k]+.02)
A(squeak(.1),13.1);A(gasp(.26),13.5);A(tak(.7,260),13.58);A(tin(1046,.14),13.58);A(tak(.5,300),14.0);A(tin(740,.12),14.14);A(squeak(.08),14.3);A(meow(.6,.42),14.6)
lv=lambda x,db:x*10**((db-20*np.log10(np.sqrt(np.mean(x[np.abs(x)>.004]**2))))/20)
F=lv(np.tanh(m.fxb*1.5),-14.5);U=lv(mu.mus,-18.5);env=np.convolve(np.abs(F),np.ones(3000)/3000,'same');U=U*(1-np.clip(env*1.6,0,.4));o=np.tanh((F+U)*1.05);T=np.arange(len(o))/SR;o*=np.clip((D-T)/.12,0,1)
R=lambda x,a,b:20*np.log10(np.sqrt(np.mean(x[int(a*SR):int(b*SR)]**2))+1e-9)
for a,b in [(0,2.3),(2.4,3.4),(3.4,4.3),(4.4,5.5),(5.6,7),(7.3,8.6),(8.6,9.9),(9.95,11.3),(11.35,12.3),(12.4,13.5),(13.5,15)]:print(a,b,'fx %.1f muzik %.1f toplam %.1f'%(R(F,a,b),R(U,a,b),R(o,a,b)))
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.repeat(np.clip(o,-1,1)[:,None],2,1)*32700).astype(np.int16).tobytes());w.close()
