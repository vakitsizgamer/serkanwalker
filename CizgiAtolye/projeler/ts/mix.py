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
def rev_whoosh(v=.35,d=.6):x=whoosh(v);return x[::-1][:int(SR*d)] if len(x)>int(SR*d) else x[::-1]
def beep(v=.3):t=_t(.35);return np.sin(2*np.pi*1400*t)*(t<.15)*v+np.sin(2*np.pi*1900*t)*(t>=.18)*v
def zap(v=.35,d=.6):t=_t(d);f=1800*np.exp(-t*4)+200;return np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.5*np.exp(-t*3)*v
def tape(v=.25,d=1.2):t=_t(d);f=600-400*t/d+60*np.sin(2*np.pi*12*t);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.2)*v
CEIL0=E('T2')+.05;PIN0=S('P1')-.2;HIT=wt('P1','aaa')-.25;PRESS=E('B2')+.15;CH0=PRESS+.2;WHACK=wt('B3','vurur')-.05;NORM=WHACK+.35;ZAP=E('B3')+.35;CRAWL=wt('P3','neden')-.1
m=Mix(D)
m.music(0,CH0,'sneaky',104,.38,True);m.silence(PRESS-.4,PRESS+.1)
m.music(CH0,NORM,'party',132,.42,True);m.silence(NORM,NORM+.6)
m.music(NORM+.6,D,'happy',112,.4,True)
m.fx(tape(.3,.6),0);m.fx(rev_whoosh(.35),0.05);m.fx(pop(.3),.55);m.fx(thud(.25,.2),.62)
m.fx(step_patter(.12,6,.12),S('B1')-.4);m.fx(sparkle(.15),S('B1')+.2)
m.fx(step_patter(.15,8,.1),S('T2')+.2);m.fx(tape(.2,1.0),S('T2')+.4)
m.fx(boing(.35,200,600,.5),CEIL0);m.fx(bonk(.35),CEIL0+.38);m.fx(thud(.3,.2),CEIL0+.8)
m.fx(step_patter(.1,6,.14),PIN0);m.fx(thud(.35,.25),HIT);m.fx(splash(.3),HIT+.05);m.fx(rev_whoosh(.3,.5),HIT+.3)
m.fx(beep(.35),PRESS);m.fx(tape(.3,1.2),PRESS+.1)
m.fx(meow(.3),CH0+.3);m.fx(slide_up(.2,.8),CH0+.6);m.fx(meow(.25,700),CH0+2.6)
for i in range(6):m.fx(pop(.25),CH0+.15+i*.55)
m.fx(bark(.2),CH0+1.0);m.fx(bark(.18),CH0+2.2)
m.fx(whoosh(.25),WHACK-.45);m.fx(bonk(.5),WHACK);m.fx(sparkle(.25),NORM)
m.fx(zap(.4,.6),ZAP);m.fx(boing(.2,600,200,.4),ZAP+.3)
m.fx(tape(.2,2.5),CRAWL);m.fx(step_patter(.08,10,.25),CRAWL+.2)
m.voice('voice.wav',1.12);m.save('mix.wav');print('ok',D)
