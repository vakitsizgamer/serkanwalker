from sfx import *
import numpy as np,json,re
SR=44100
Dd=json.load(open('data.json'));D=Dd['D'];LB={l['lbl']:l for l in Dd['L']}
S=lambda k:LB[k]['s'];E=lambda k:LB[k]['e']
def wt(k,p):
    for x in LB[k]['w']:
        if re.sub('[^a-zçğıöşü]','',x[2].lower()).startswith(p):return x[0]
    return S(k)
_t=lambda d:np.arange(int(SR*d))/SR
def chip(d,v=.12):t=_t(d);f=np.where((t*8)%1<.5,440,660);return np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.4*v
def zap(v=.45,d=1.0):x=np.random.default_rng(5).uniform(-1,1,int(SR*d));t=_t(d);return (x*(np.sin(2*np.pi*60*t)>0)*.7+np.sign(np.sin(2*np.pi*120*t))*.3)*np.exp(-t*2)*v
def tvoff(v=.3):t=_t(.4);return np.sin(2*np.pi*np.cumsum(np.geomspace(2000,80,len(t)))/SR)*np.exp(-t*6)*v
def klak(v=.5):return np.concatenate([tick(v),np.zeros(int(SR*.04)),thud(v*.7,.2)])
def tape(v=.3):x=np.random.default_rng(2).uniform(-1,1,int(SR*.35));t=_t(.35);return x*(1-t/.35)*v
UNPLUG=E('T1')+.25;TAPED=S('P3')-.3;FUSED=E('T3')+.4;FUSEON=S('P4')-.4;W0=LB['T4']['w'][0][0];HEH=W0+2.06;ZAP=W0+2.91
WIN=wt('P5','kazan');CATSTEP=wt('P6','kaydet')+.05;POWERBACK=S('T6')-.5;GIVE=wt('B1','teknik')-.1
m=Mix(D)
m.fx(chip(UNPLUG,.06),0)
m.music(0,UNPLUG,'sneaky',104,.3,True);m.fx(tvoff(.35),UNPLUG+.02);m.fx(pop(.45),UNPLUG)
m.music(UNPLUG+.4,FUSED,'sneaky',104,.38,True);m.fx(step_patter(.08,8,.22),S('T1')+.1)
m.fx(tape(.35),TAPED-.2);m.fx(tape(.3),TAPED);m.fx(chip(FUSED-TAPED,.05),TAPED+.1)
m.fx(step_patter(.08,6,.2),S('T3')+.4);m.fx(boing(.2,200,500,.3),FUSED-.35);m.fx(klak(.5),FUSED);m.fx(tvoff(.3),FUSED+.02)
m.fx(klak(.4),FUSEON);m.fx(sparkle(.2),FUSEON+.1)
m.music(FUSEON+.2,ZAP-.3,'happy',112,.38,True)
m.fx(whoosh(.25),S('B1')-.7);m.fx(pop(.3),GIVE);m.fx(chip(ZAP-GIVE,.05),GIVE+.2)
for i in range(4):m.fx(tick(.3),HEH+i*.2)
m.silence(ZAP-.35,ZAP);m.fx(zap(.5,1.0),ZAP);m.fx(thud(.4,.3),ZAP+.45)
m.fx(chip(WIN-ZAP-.5,.05),ZAP+.5);m.fx(tada(.35),WIN)
m.music(WIN+.3,CATSTEP-.6,'happy',112,.32,False)
m.fx(meow(.25),CATSTEP-.9);m.fx(tick(.45),CATSTEP);m.fx(tvoff(.3),CATSTEP+.05)
m.fx(klak(.35),POWERBACK);m.music(POWERBACK+.3,D,'happy',112,.38,True)
m.fx(bark(.2),S('T2')+1.2)
m.fx(noise(D,40,260)*.012,0);m.fx(whoosh(.3,.9),0.05)
m.voice('voice.wav',1.12);m.save('mix.wav');print('ok',D)
