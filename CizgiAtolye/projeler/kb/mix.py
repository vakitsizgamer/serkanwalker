from sfx import *
import numpy as np,json
SR=44100;Dd=json.load(open('data.json'));D=Dd['D'];E=json.load(open('events.json'))
_t=lambda d:np.arange(int(SR*d))/SR
def click(v=.4):t=_t(.03);return np.sin(2*np.pi*3200*t)*np.exp(-t*200)*v
def wood(e):v=min(.55,.12+e/2500);t=_t(.18);return (np.sin(2*np.pi*180*t)+.5*np.sin(2*np.pi*410*t))*np.exp(-t*25)*v+noise(.18,200,2000)*np.exp(-t*40)*v*.4
def glass(e):v=min(.5,.1+e/3000);t=_t(.5);return (np.sin(2*np.pi*1800*t)+.6*np.sin(2*np.pi*2710*t)+.3*np.sin(2*np.pi*4100*t))*np.exp(-t*9)*v
def clatter(e):v=min(.45,.1+e/2000);t=_t(.25);return np.sign(np.sin(2*np.pi*520*t))*np.exp(-t*20)*v*.5+noise(.25,800,5000)*np.exp(-t*18)*v*.5
def crunch(v=.2):x=noise(.12,1500,7000)*np.exp(-_t(.12)*30);return x*v
def servo(v=.12,d=1.6):t=_t(d);return np.sin(2*np.pi*(320+40*np.sin(t*6))*t)*.5*v*np.minimum(1,t*8)*np.minimum(1,(d-t)*8)
m=Mix(D)
m.music(0,12.6,'sneaky',112,.3,True);m.fx(noise(D,40,260)*.012,0);m.fx(sparkle(.25),.2);m.fx(whoosh(.25,.8),1.3)
m.fx(step_patter(.1,6,.11),5.6);m.fx(step_patter(.12,6,.1),6.9)
for s,dst in ((7.75,0),(8.85,0),(9.95,0)):
    m.fx(whoosh(.1,.3),s+.3);m.fx(wood(500),s+.95)
m.fx(boing(.25,220,600,.4),11.25);m.fx(wood(400),11.7)
for i in range(6):m.fx(squeak(.12),12.1+i*.14)
m.silence(12.6,12.95);m.fx(whoosh(.35,.5),12.95);m.fx(slide_down(.25,.6),12.95)
m.music(13.6,17.0,'suspense',90,.22,False)
m.fx(step_patter(.1,8,.11),17.35);m.fx(click(.3),18.6);m.fx(step_patter(.1,10,.12),19.1)
for p in (21.95,22.35,23.05,23.45,23.85):m.fx(wood(300),p);m.fx(glass(300),p+.02)
m.music(21.5,25.6,'suspense',100,.24,False)
m.fx(whoosh(.3,.4),25.75);m.fx(step_patter(.08,12,.12),25.6)
m.music(26.4,38.0,'happy',112,.28,True)
m.fx(servo(.14,2.0),29.6);m.fx(click(.45),31.7);m.fx(sparkle(.25),31.75);m.fx(servo(.12,1.9),32.9)
m.fx(click(.55),37.9);m.silence(37.5,38.0)
m.fx(boing(.45,180,700,.5),38.0);m.fx(whoosh(.35,.9),38.05);m.fx(gasp(.4),38.2)
m.music(38.4,43.0,'party',150,.3,True)
for x in E['imp']:
    if x['id'] in('bA','bB','bC'):m.fx(wood(x['e']),x['t'])
    elif x['id']=='brm':m.fx(clatter(x['e']),x['t'])
    elif x['id']=='jar':m.fx(glass(x['e']),x['t']);m.fx(thud(min(.4,x['e']/4000),.15),x['t'])
    elif x['id']=='ck':m.fx(tick(min(.4,.1+x['e']/300)),x['t'])
m.fx(pop(.45),E['j1']+.01);m.fx(step_patter(.12,8,.1),39.3)
m.silence(42.8,43.0);m.fx(whoosh(.35,.4),43.0);m.fx(pop(.5),43.35);m.fx(meow(.25,.5),44.2);m.fx(gasp(.3),43.4)
m.music(44.2,D,'sneaky',100,.26,True)
for i in range(10):m.fx(crunch(.22),45.0+i*.26)
m.fx(purr(.2,2.0),47.6);m.fx(pop(.35),50.0)
m.voice('voice.wav',1.12);m.save('mix.wav');print('ok',D)
