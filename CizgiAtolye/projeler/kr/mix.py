from sfx import *
import numpy as np,json
SR=44100
Dd=json.load(open('data.json'));D=Dd['D'];LB={l['lbl']:l for l in Dd['L']}
S=lambda k:LB[k]['s'];E=lambda k:LB[k]['e']
def wt(k,w):
    for x in LB[k]['w']:
        if x[2].lower().startswith(w):return x[0]
    return S(k)
_t=lambda d:np.arange(int(SR*d))/SR
def nz(d,lo,hi):
    x=np.random.default_rng(int(d*1000)).uniform(-1,1,int(SR*d));X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);X[(f<lo)|(f>hi)]=0;x=np.fft.irfft(X,len(x));return x/(np.abs(x).max()+1e-9)
def drone(d,v=.12):t=_t(d);return (np.sin(2*np.pi*55*t)+.6*np.sin(2*np.pi*58.3*t)+.3*np.sin(2*np.pi*110.5*t))*v*np.minimum(1,t/2)*np.minimum(1,(d-t)/1.5)
def creak(v=.3,d=1.0):t=_t(d);f=180+120*np.sin(2*np.pi*.8*t)+40*np.sin(2*np.pi*23*t);x=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.5+np.sin(2*np.pi*np.cumsum(f*2)/SR)*.5;return x*np.sin(np.pi*t/d)*v*(1+.5*np.sin(2*np.pi*31*t))
def knock(v=.4):t=_t(.12);return nz(.12,200,1800)*np.exp(-t*45)*v
def sting(v=.35,d=1.6):t=_t(d);x=sum(np.sin(2*np.pi*f*t+np.sin(2*np.pi*6*t)*2) for f in [311,330,349,466]);return x/4*np.exp(-t*1.6)*np.minimum(1,t/.02)*v
def boom(v=.6):t=_t(.9);return (np.sin(2*np.pi*np.cumsum(70*np.exp(-t*3)+35)/SR)*np.exp(-t*4)+nz(.9,60,900)*np.exp(-t*9)*.6)*v
def heart(v=.35,n=6,gap=.75):
    o=np.zeros(int(SR*(n*gap+.3)));
    for i in range(n):
        for dd in (0,.18):
            t=_t(.15);s=np.sin(2*np.pi*np.cumsum(60*np.exp(-t*20)+40)/SR)*np.exp(-t*25)*v*(1 if dd==0 else .7);j=int(SR*(i*gap+dd));o[j:j+len(s)]+=s
    return o
def flick(v=.25):return np.concatenate([tick(v),np.zeros(int(SR*.06)),tick(v*.8),np.zeros(int(SR*.09)),tick(v)])
def giggle(v=.25):
    o=[]
    for i in range(5):t=_t(.09);f=900+i*40;o.append(np.sin(2*np.pi*f*t)*np.sin(np.pi*t/.09)*v);o.append(np.zeros(int(SR*.05)))
    return np.concatenate(o)
PUP=S('P1')+.15;CLIMB1=E('P1')+1.0;SHADOW=S('B2')-.55;RUN0=S('T2')+.25;REVEAL=E('P3')+.15;LIGHTON=E('B3')+.15;SLAM=E('T3')+.45;EYES2=SLAM+1.1
m=Mix(D)
m.fx(drone(LIGHTON,.10),0)
for i,tt in enumerate([.3,.75,1.1,3.2,3.6,4.9]):m.fx(knock(.25),tt)
m.fx(creak(.18,1.3),.2)
m.fx(step_patter(.08,4,.2),CLIMB1-.9);m.fx(creak(.12,.6),CLIMB1-.6)
m.fx(step_patter(.06,8,.28),CLIMB1+.2)
m.fx(heart(.3,5,.7),SHADOW);m.fx(sting(.32),SHADOW+.05);m.fx(purr(.12,1.6),SHADOW+.3)
m.fx(sting(.4,1.2),wt('B2','iki'))
m.fx(step_patter(.22,8,.08),RUN0);m.fx(whoosh(.3),RUN0+.1)
m.fx(purr(.22,2.2),S('P3')-.6)
m.fx(giggle(.3),REVEAL+.35);m.fx(pop(.3),REVEAL+.3);m.fx(meow(.22),REVEAL+.95)
m.fx(flick(.3),LIGHTON);m.fx(sparkle(.15),LIGHTON+.5)
m.music(LIGHTON+.6,SLAM-.1,'happy',112,.5,False)
m.fx(boom(.55),SLAM);m.fx(flick(.3),SLAM+.15)
m.fx(drone(D-SLAM,.12),SLAM+.2);m.fx(heart(.32,12,.75),EYES2)
m.fx(sting(.3,2.0),EYES2);m.fx(creak(.1,1.5),E('T4')+.3)
m.voice('voice.wav',1.15);m.save('mix.wav');print('ok',D)
