# Bilgi Yarışması: ses kurgusu (konuşma hızlandırılmadı; müzik/efekt sentez)
from sfx import *
from sfx import _env,_sweep,_t
from score import cue,stinger,add
import numpy as np,wave,json
J=json.load(open('data.json'));D=J['D']
def pop(v): t=_t(.12);return np.sin(2*np.pi*np.cumsum(420+2600*t)/SR)*np.exp(-t*30)*v
def klik(v): t=_t(.12);return (noise(.12,900,5200)*np.exp(-t*60)+.8*np.sin(2*np.pi*210*t)*np.exp(-t*38))*v
def pof(v): t=_t(.6);return (noise(.6,120,1500)*np.exp(-t*8)+.9*np.sin(2*np.pi*np.cumsum(100-70*t)/SR)*np.exp(-t*8))*v
def ding(v): t=_t(1.5);return sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,a,k in [(1568,1,3),(3136,.45,5),(4704,.2,8),(2093,.3,4)])*v
def citir(v): t=_t(.13);return noise(.13,1200,7000)*np.exp(-t*30)*v
def lop(v):t=_t(.4);return (np.sin(2*np.pi*np.cumsum(260*np.exp(-t*9)+60)/SR)+.4*noise(.4,200,1800))*np.exp(-t*9)*v
def bum(v,d=.9):t=_t(d);return (1.5*np.sin(2*np.pi*np.cumsum(95*np.exp(-t*7)+34)/SR)*np.exp(-t*4)+.8*noise(d,60,1400)*np.exp(-t*7)+.4*noise(d,1500,7000)*np.exp(-t*20))*v
def cin(v):t=_t(1.3);return sum(np.sin(2*np.pi*f*t)*g for f,g in ((880,.6),(1320,.5),(2210,.35),(3170,.2)))*np.exp(-t*4)*v
def hum(d,v):t=_t(d);return (np.sin(2*np.pi*110*t)+.5*np.sin(2*np.pi*165.5*t))*(.8+.2*np.sin(2*np.pi*5*t))*np.minimum(1,np.minimum(t*6,(d-t)*6))*v
def yuksel(d,v,a=120,b=900):t=_t(d);return (np.sin(2*np.pi*np.cumsum(np.linspace(a,b,len(t)))/SR)+.4*noise(d,800,5000))*(t/d)**1.5*v
def hik(v):t=_t(.2);return np.sin(2*np.pi*np.cumsum(np.interp(t,[0,.07,.2],[380,980,700]))/SR)*np.minimum(1,np.minimum(t*90,(.2-t)*18))*v
def sak(v):t=_t(.25);return (noise(.25,1500,9000)*np.exp(-t*70)+.8*np.sin(2*np.pi*1150*t)*np.exp(-t*55))*v
def adim(v):t=_t(.22);return (np.sin(2*np.pi*np.cumsum(130*np.exp(-t*18)+48)/SR)*np.exp(-t*20)+.25*noise(.22,200,1500)*np.exp(-t*45))*v
def slap(v,b=1.):
    """jöleye düşüş: tok çarpma + ıslak şapırtı + titreyen lop lop"""
    t=_t(1.1);x=(1.3*np.sin(2*np.pi*np.cumsum(150*np.exp(-t*12)*b+46)/SR)*np.exp(-t*7)+.9*noise(1.1,300,3800)*np.exp(-t*11)*(.7+.3*np.sin(2*np.pi*23*t)))
    for q,g in ((.16,.8),(.33,.6),(.52,.42),(.72,.28)):
        l=lop(.7*g);j=int(q*SR);l=l[:len(x)-j];x[j:j+len(l)]+=l
    return x*v
def fis(v,d=.7):t=_t(d);return noise(d,700,5200)*np.exp(-t*5)*(.5+.5*np.abs(np.sin(2*np.pi*14*t)))*v
def alkis(d,v):
    r=np.random.default_rng(7);x=np.zeros(int(d*SR));c=noise(.03,900,5200)*np.exp(-_t(.03)*150)
    for _ in range(int(d*95)):
        j=int(r.uniform(0,d-.04)*SR);x[j:j+len(c)]+=c*r.uniform(.3,1)
    t=_t(d);return x[:len(t)]*np.minimum(1,np.minimum(t*7,(d-t)*2.6))*v
def cosku(d,v):
    """kalabalık 'heey': farklı perdelerde ince sesler"""
    r=np.random.default_rng(3);t=_t(d);x=np.zeros(len(t))
    for q in range(16):
        f=r.uniform(300,760);p=2*np.pi*np.cumsum(f*(1+.16*np.sin(np.pi*np.minimum(1,t/d))+.012*np.sin(2*np.pi*r.uniform(4,7)*t+q)))/SR;o=r.uniform(0,.12)
        x+=(np.sin(p)+.5*np.sin(2*p)+.28*np.sin(3*p))*np.clip((t-o)*9,0,1)
    return (x/9+.35*noise(d,500,3000))*np.minimum(1,(d-t)*2.4)*v
def ooo(d,v):
    r=np.random.default_rng(5);t=_t(d);x=np.zeros(len(t))
    for q in range(12):
        f=r.uniform(260,430);p=2*np.pi*np.cumsum(f*(1.1-.35*t/d))/SR;x+=np.sin(p)+.3*np.sin(2*p)
    return x/8*np.minimum(1,np.minimum(t*8,(d-t)*4))*v
def dit(f,v,d=.13):t=_t(d);return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t))*np.minimum(1,np.minimum(t*200,(d-t)*30))*v
def yanlis(v):t=_t(.62);f=np.where(t<.24,233,185);return (np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.45+.5*np.sin(2*np.pi*np.cumsum(f*2)/SR))*np.minimum(1,np.minimum(t*80,(.62-t)*14))*(np.abs(t-.25)>.012)*v
def dogru(v):
    x=np.zeros(int(1.5*SR))
    for i,f in enumerate((1047,1319,1568,2093)):
        t=_t(.9);q=(np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t))*np.exp(-t*6);j=int(i*.075*SR);x[j:j+len(q)]+=q
    return x*v
def mir(d,v):t=_t(d);return noise(d,60,420)*(.5+.5*(np.sin(2*np.pi*25*t)>0))*(.55+.45*np.sin(2*np.pi*.95*t))*np.minimum(1,np.minimum(t*4,(d-t)*4))*v
def motor(d,v):t=_t(d);return (np.sin(2*np.pi*np.cumsum(np.linspace(80,150,len(t)))/SR)+.5*np.sign(np.sin(2*np.pi*np.cumsum(np.linspace(40,75,len(t)))/SR))+.25*noise(d,300,2400))*np.minimum(1,np.minimum(t*5,(d-t)*4))*v
def ruzgar(d,v):t=_t(d);return noise(d,250,1500)*(.6+.4*np.sin(2*np.pi*.7*t))*np.minimum(1,np.minimum(t*3,(d-t)*3))*v
def geri(m,t0,ad):
    for i,f in enumerate((784,784,784)):m.fx(dit(f,.5),t0+i*ad);m.fx(tick(.34),t0+(i+.5)*ad)
def kapak(m,t):m.fx(klik(1.1),t-.06);m.fx(pof(.45),t);m.fx(slide_down(.17,.5),t+.05)
m=Mix(D);mu=Mix(D)
for mood,a,b,bpm,key,g in [('march',0,1.1,170,60,.32),('sneaky',1.3,3.2,120,57,.42),('happy',3.26,8.0,136,62,.44),('tense',8.04,9.68,150,57,.4),('happy',10.2,15.0,140,62,.44),('tense',15.0,16.6,154,58,.4),('happy',17.5,21.75,144,64,.44),('tense',21.78,23.4,158,59,.4),('sneaky',26.0,30.6,122,57,.46),('march',30.94,33.55,160,62,.42),('tense',34.1,39.2,132,55,.42),('sneaky',43.7,45.2,122,57,.44),('happy',45.25,48.0,150,65,.46),('sneaky',48.1,52.5,126,60,.46),('happy',52.6,54.4,140,62,.4),('happy',55.8,57.5,146,64,.44),('march',57.54,59.5,170,60,.34)]:
    add(mu,cue(mood,a,b,bpm,key),a,g)
# 1) açılış: yanlış, kapak, ŞLAP
m.fx(yanlis(.34),0);m.fx(klik(1),.40);kapak(m,.6);m.fx(slap(1.05),1.1);m.fx(fis(.35),1.12);m.fx(cosku(.5,.16),1.16)
m.fx(lop(.4),1.62);m.fx(bark(.12),2.75);m.fx(fis(.26,.42),1.62);m.fx(pop(.3),1.94)  # Fıstık silkelenir, burnundaki jöle fırlar
m.fx(tada(.24),3.28);m.fx(alkis(1.5,.42),3.3);m.fx(cosku(.9,.16),3.3)
# 2) ahtapot
m.fx(whoosh(.14,.3),5.24)
for i in range(4):m.fx(pop(.16),5.4+i*.31)
m.fx(pop(.3),6.95);m.fx(pop(.35),7.42);m.fx(whoosh(.12,.25),8.04);m.fx(pop(.4),8.08);m.fx(pop(.4),8.16);geri(m,8.06,.54)
m.fx(boing(.12,280,560,.3),9.6);m.fx(dogru(.3),10.24);m.fx(alkis(1.3,.4),10.3);m.fx(cosku(.8,.15),10.3)
for q in (10.55,10.72,10.88):m.fx(pop(.6),q)
m.fx(whoosh(.14,.25),11.8)
# 3) gezegenler
m.fx(sparkle(.12),12.05);m.fx(pop(.3),13.62);m.fx(lop(.28),14.3);m.fx(whoosh(.12,.25),15.0);m.fx(pop(.4),15.04);m.fx(pop(.4),15.12);geri(m,15.04,.54)
m.fx(boing(.12,320,640,.3),16.6);m.fx(dogru(.3),17.54);m.fx(alkis(1.3,.4),17.6);m.fx(cosku(.8,.15),17.6)
for i in range(24):m.fx(pop(.20+.10*(i%3==0)),17.86+i*.074)
m.fx(whoosh(.14,.25),20.42)
# 4) balina
m.fx(fis(.22,.6),20.7);m.fx(pop(.5),20.72);m.fx(whoosh(.12,.25),21.78);m.fx(pop(.4),21.82);m.fx(pop(.4),21.9);geri(m,21.82,.52)
m.fx(boing(.12,300,600,.3),23.36);m.fx(yanlis(.4),24.5);m.fx(ooo(.6,.16),24.9);m.fx(klik(1),25.1);kapak(m,25.26);m.fx(slap(1.0),25.74);m.fx(fis(.3),25.76)
m.fx(sparkle(.10),26.1);m.fx(pop(.5),26.35);m.fx(lop(.45),27.4);m.fx(hik(.3),28.66);m.fx(lop(.3),27.88);m.fx(bark(.12),28.7)
# 5) yükseliş
m.fx(gasp(.14),29.6);m.fx(klik(1),30.9);m.fx(motor(2.55,.20),30.95);m.fx(yuksel(2.2,.05),31.3);m.fx(gasp(.2),31.0);m.fx(klik(.8),33.45);m.fx(ruzgar(6.0,.10),33.5);m.fx(whoosh(.16,.35),33.55)
# 6) bilmece
m.fx(whoosh(.12,.25),34.1);m.fx(pop(.6),34.95);m.fx(pop(.6),35.66);m.fx(mir(1.7,.62),35.6);m.fx(mir(3.0,.75),37.7);m.fx(pop(.5),37.9);geri(m,37.66,.54)
m.fx(ding(.2),39.28);m.fx(boing(.12,320,660,.3),39.24);m.fx(sparkle(.12),39.4)
m.fx(yanlis(.42),40.78);m.fx(ooo(.6,.16),40.95);m.fx(klik(1),41.34);kapak(m,41.52);m.fx(slide_down(.2,.92),41.56);m.fx(whoosh(.2,.8),41.6);m.fx(slap(1.35,.8),42.46);m.fx(fis(.45,.9),42.48);m.fx(bum(.35),42.46)
m.fx(mir(.3,.5),42.92);m.fx(pop(.42),43.0);m.fx(whoosh(.10,.2),43.08);m.fx(slap(.35),43.2);
# Mırmır'ın küçük sesleri: uyku balonu (şişer, patlar), uykuda uzanan pati, pati tablada, taç
for z,v in ((16.7,.3),(25.3,.25),(31.36,.2),(39.32,.25),(41.37,.25),(45.2,.2),(54.63,.25)):m.fx(pop(v),z)
m.fx(whoosh(.07,.22),38.05);m.fx(adim(.35),38.95);m.fx(adim(.28),39.95);m.fx(adim(.24),40.34);m.fx(klik(.35),47.04);m.fx(ding(.10),47.04)
m.fx(dit(1245,.62,.32),43.2);m.fx(klik(1),43.2)
# 7) kazanan
m.fx(gasp(.12),43.68);m.fx(tada(.34),45.26);m.fx(dogru(.24),45.3);m.fx(alkis(2.6,.45),45.35);m.fx(cosku(1.2,.18),45.35);m.fx(pof(.6),45.3);m.fx(sparkle(.2),46.84);m.fx(cin(.10),46.9);m.fx(sparkle(.12),47.42);m.fx(hik(.10),47.38);m.fx(mir(.6,.4),47.5)
m.fx(lop(.4),48.12);m.fx(lop(.35),48.9)
# 8) Pıtır sorar, Hoppo düşer
m.fx(pop(.6),49.58);m.fx(sparkle(.12),49.7);m.fx(squeak(.06),51.4)
for i in range(9):m.fx(noise(.05,500,2600)*np.exp(-_t(.05)*50)*.35,52.62+i*.1)
m.fx(yanlis(.4),53.62);m.fx(klik(1),54.46);kapak(m,54.62);m.fx(gasp(.2),54.6);m.fx(slap(1.35,.72),55.2);m.fx(bum(.45),55.2);m.fx(fis(.4,.55),55.22);m.fx(cosku(.55,.2),55.22)
for i in range(9):m.fx(noise(.05,500,2600)*np.exp(-_t(.05)*50)*.4,55.84+i*.07)
m.fx(boing(.12,300,620,.3),55.84);m.fx(slide_down(.12,.3),56.45);m.fx(pof(.7),56.76);m.fx(slap(.5),56.94);m.fx(fis(.2,.5),57.0)
# 9) baş
m.fx(whoosh(.12,.25),57.54);m.fx(boing(.10,300,560,.3),57.6);m.fx(klik(.8),59.36);m.fx(yanlis(.42)[:int(.14*SR)],59.36)
def rd(p):
    w=wave.open(p);x=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,w.getnchannels()).astype(float)/32768;return (x if x.shape[1]==2 else np.repeat(x,2,1)),w.getframerate()
v,sv=rd('voice.wav');st=lambda x:np.repeat(np.asarray(x,float).reshape(-1,1),2,1)
f=st(m.fxb+m.mus);u=st(mu.mus)
ref=20*np.log10(np.sqrt(np.mean(v[np.abs(v[:,0])>.01]**2)))  # konuşma düzeyi
# çok hareketli bölümde bile konuşma önde
lv=lambda x,q:x*10**((ref+q-20*np.log10(np.sqrt(np.mean(x[np.abs(x[:,0])>.004]**2))+1e-9))/20)
f=lv(f,-5);u=lv(u,0.5)
n=int(D*sv);pad=lambda x:np.pad(x[:n],((0,max(0,n-len(x))),(0,0)))
v,f,u=map(pad,(v,f,u));T=np.arange(n)/sv;g=np.ones(n)
for l in J['L']:g=np.minimum(g,1-.80*np.clip(np.minimum((T-l['s']+.15)/.15,(l['e']+.25-T)/.25),0,1))
o=v*1.0+f*(.26+.74*g)[:,None]*.9+u*g[:,None]*.9;o=np.tanh(o*.95)
r=lambda x,a,b:20*np.log10(np.sqrt(np.mean(x[int(a*sv):int(b*sv)]**2))+1e-9)
for a,b in [(0,1.5),(1.5,5.24),(5.24,8),(8,10.2),(10.2,15),(15,17.5),(17.5,21.8),(21.8,24.5),(24.5,26),(26,30.7),(30.7,34),(34,37.6),(37.6,40.7),(40.7,43.6),(43.6,48.1),(48.1,53.6),(53.6,55.7),(55.7,57.5),(57.5,59.5)]:print(a,b,'ses %.1f fx %.1f müzik %.1f toplam %.1f'%(r(v,a,b),r(f*(.26+.74*g)[:,None],a,b),r(u*g[:,None],a,b),r(o,a,b)))
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sv);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());w.close()
