# python3 mix.py <film> : kendi efektlerimiz + muzik -> <film>.wav
import sys,os
F_=sys.argv[1];src=open('../hamur/mix.py').read();exec(src.split("islik(0,1500")[0].replace("SURE=10.25","SURE=15.0"))
def her(ad,L,g=1):[k(ad,t,g) for t in L]
def hava(t0,d,v=.4,a=500,b=5000):
    t=_t(d);ko(noise(d,a,b)*np.minimum(1,np.minimum(t*20,(d-t)*8))*v,t0)
if F_=='pelus':
    islik(0,1500,500,.42,.12);k('pat',.45,.8);k('boing',.48,.7);k('pop',1.2,.4)
    for i in range(12):k('pop',2.5+i*.375,.35);islik(2.42+i*.375,500+45*i,900+60*i,.2,.07)
    k('uzgun',7.0,.6);k('cin',7.35,.4)
    for i,t in enumerate((9.0,9.45,9.9,10.35,10.8,11.25)):k('pof',t,.8);k('boing',t+.03,.35+.06*i);islik(t,300+60*i,520+80*i,.22,.1)
    k('sihir',11.4,.5);k('cin',12.4,.7);k('tak',12.45,.4);k('uzgun',13.4,.4);k('pop',14.23,.9);hava(14.25,.7,.6);islik(14.25,500,2600,.6,.2)
    M=[(0,'happy',120,62,.8,2.4),(2.4,'sneaky',126,62,.9,7.0),(8.6,'march',138,64,.9,12.3),(12.6,'sneaky',120,62,.7,14.2)]
if F_=='minik':
    for i in range(14):k('pop',.05+i*.19,.25)
    ko(rz(2.2,.6,60,500,4),0);k('tok',2.2,.9);k('boing',2.22,.8);islik(2.25,500,1500,.5);k('pat',3.05,1);k('sihir',3.5,.6)
    for t in(5.1,5.65,6.75):k('boing',t,.7)
    for t in(5.55,6.1,7.25):k('pat',t,.6)
    k('cin',7.3,.8);k('sihir',7.4,.5);k('gum',8.7,.7);ko(rz(1.2,.4,40,300,2),8.6);k('gizem',9.9,.6);her('tak',(10.8,),.5);k('miyav',11.3,.7);k('pat',11.95,.8);ko(rz(1.0,.6,120,1200,3),12.0);islik(12.3,1500,400,.6);k('boom',12.95,.9);islik(13.1,500,1700,.4);k('pat',13.65,.8);k('boing',13.67,.8);k('cin',13.8,.6);k('miyav',14.3,.6)
    M=[(0,'march',172,62,1,2.9),(3.5,'happy',126,64,.8,8.5),(9.2,'tense',100,58,.8,11.8),(13.7,'happy',138,64,1,15)]
if F_=='jole':
    for a in(-1.1,.55,2.1,6.45):
        for j in range(3):
            t=a+j*1.63
            if t>-.3 and t<11:hava(max(0,t),1.1,.16,300,2500);ko(vicik(.45,.25,420+60*j),t+1.27)
    for t,f in((3.79,420),(5.44,380),(6.99,300)):ko(vicik(1.1,.45,f),t);k('boing',t+.02,.9);k('pat',t,.5)
    k('uzgun',7.6,.5)
    for a,b in((8.7,9.5),(9.9,10.75)):ko(vicik(.4,.3,300),a);islik(a,250,620,b-a,.12);k('gicir',a+.2,.15);k('pat',b,.8);k('boing',b+.02,1);ko(vicik(1,.4,360),b)
    k('boom',11.35,.7);her('pop',(11.35,11.42,11.5),1);ko(vicik(1.2,.4,500),11.35);[k('pop',12.1+i*.055,.45) for i in range(18)];[k('boing',12.15+i*.13,.25) for i in range(6)];k('hav',12.7,.6);k('cin',13.4,.5)
    M=[(0,'happy',150,64,1,6.95),(7.6,'sneaky',120,62,.8,10.8),(12.0,'happy',150,66,1,15)]
if F_=='balon':
    for i,t in enumerate((.45,1.45,2.35,3.2,4.0,4.7,13.95,14.5)):hava(t-.12,.3,.55,300,3000);k('tok',t,.5);islik(t,260+50*i,420+80*i,.22,.13);k('boing',t+.02,.4);t>.6 and i<6 and k('gicir',t+.1,.08+.03*i)
    k('sihir',.5,.5);k('gizem',4.8,.5);islik(5.3,300,1300,1.4,.08);k('pop',5.7,.5);k('boing',6.15,.7);k('gicir',7.4,.3);k('ruzgar',7.0,.5);k('miyav',9.7,.6);k('pop',10.28,1)
    t=_t(2.4);ko(noise(2.4,250,3500)*(.5+.5*np.sign(np.sin(pi2*np.cumsum(70+45*np.sin(pi2*1.7*t))/SR)))*np.minimum(1,np.minimum(t*20,(2.4-t)*8))*.7,10.32)
    k('pat',12.75,1);k('pat',12.85,.8);k('pat',12.95,.8);k('boing',12.8,.8);k('uzgun',13.0,.4);k('cin',13.45,.5)
    M=[(0,'happy',126,62,.8,4.6),(5.6,'sleepy',96,64,.8,10.1),(10.35,'march',176,62,.8,12.7),(13.4,'happy',132,62,.8,15)]
if F_=='deniz':
    ko(rz(6.4,.35,120,1600,.35),0);ko(rz(6,.3,120,1600,.4),6.4);hava(.05,1.2,.8,200,5000);k('gum',.15,.6);k('gicir',.8,.2);k('gicir',2.6,.15)
    for i in range(12):
        t0=2.6+i*(.42-.022*i)
        if t0<5.95:ko(tok(.45,.35),t0)
    k('cin',2.5,.4);hava(5.8,.3,.4);k('boom',6.55,.5);hava(6.5,.7,.7);k('hav',6.75,.9);k('hav',7.3,.7);k('sihir',7.1,.5);ko(rz(2.0,.8,40,400,3),8.5);k('boom',9.6,.7);hava(9.6,.9,.6)
    d=1.5;t=_t(d);ko(np.sin(pi2*np.cumsum(150+90*np.sin(pi2*.55*t))/SR)*np.sin(np.pi*t/d)*.5,10.7);k('pop',10.62,.5);k('gizem',11.0,.5)
    hava(12.1,2.6,.7,300,7000);k('boom',12.1,.7);islik(12.1,400,2200,1.0,.12);k('sihir',13.5,.7);k('miyav',14.1,.6);k('cin',14.4,.5)
    M=[(0,'march',138,60,.9,2.4),(2.6,'tense',112,57,.9,6.0),(6.9,'happy',138,62,1,8.5),(9.0,'tense',104,57,.7,11.7),(12.15,'march',152,64,1.1,15)]
if F_=='kagit':
    ko(rz(.95,.4,800,5000,9),0);k('cin',.7,.6);k('pop',1.2,.4)
    for t in(2.2,4.0,5.6):k('gicir',t-.1,.25);k('tak',t,.7)
    islik(2.2,1500,400,.42);k('gum',2.62,.8);k('boing',2.66,.8);k('sihir',4.2,.6);[ko(tok(.18,2),4.6+i*.085) for i in range(11)];hava(5.65,.8,.45,200,3000);k('pop',6.3,.6);hava(7.15,.25,.4)
    k('kos',7.0,.5);k('tak',7.9,.9);[k(('boing','gicir','tak','pop','cin')[i%5],8.3+i*.16,.45) for i in range(10)];k('gicir',10.05,.4);k('gicir',10.4,.5);islik(10.6,900,250,.72,.18);k('boom',11.35,1);k('pat',11.35,1);hava(11.36,.5,.5,1500,8000)
    k('tak',12.3,.3);[ko(noise(.05,1500,7000)*np.exp(-_t(.05)*50)*.5,t) for t in(12.7,12.82,13.0,13.13)];k('hav',13.15,.6);ko(rz(.6,.4,800,5000,9),14.2);k('cin',14.75,.6)
    M=[(.2,'happy',126,62,.9,2.2),(2.9,'sneaky',126,62,.9,8.2),(8.3,'march',184,64,1.1,9.9),(13.3,'happy',138,62,.9,15)]
s=src[src.index("for a,m,bp,ky,g,b in M:"):].replace("'mix.wav'","F_+'_h.wav'");exec(s)
os.system(f'ffmpeg -v error -y -i {F_}_h.wav -af loudnorm=I=-14:TP=-1.5:LRA=9 -ar 48000 {F_}.wav && rm {F_}_h.wav')
