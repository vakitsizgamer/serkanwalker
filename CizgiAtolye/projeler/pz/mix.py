from sfx import *
import numpy as np,json
SR=44100;E=json.load(open('events.json'));D=E['END']
_t=lambda d:np.arange(int(SR*d))/SR
def coin(v=.18):t=_t(.18);f=np.where(t<.06,988,1319);return np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*np.exp(-t*12)*v*.5
def jump8(v=.16):t=_t(.22);return np.sign(np.sin(2*np.pi*np.cumsum(300+t*1800)/SR))*np.exp(-t*8)*v*.4
def suck(v=.3,d=1.4):t=_t(d);return (noise(d,200,4000)*.6+np.sin(2*np.pi*np.cumsum(200+t*900)/SR)*.4)*np.minimum(1,t*3)*np.minimum(1,(d-t)*5)*v
def engine(v=.12,d=1.0,f0=70,f1=None):
    t=_t(d);f1=f1 or f0;f=f0+(f1-f0)*(t/d);ph=2*np.pi*np.cumsum(f)/SR
    x=np.sin(ph)+.45*np.sin(2*ph)+.2*np.sin(3*ph);x*=(.8+.2*np.sin(2*np.pi*18*t))
    return x*v*.35*np.minimum(1,t*4)*np.minimum(1,(d-t)*4)
def bell(v=.3,f=1320):t=_t(.9);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.5*t))*np.exp(-t*4)*v
def roar(v=.35,d=1.0):t=_t(d);return (np.sign(np.sin(2*np.pi*(60+25*np.sin(t*25))*t))*.5+noise(d,80,900)*.8)*np.minimum(1,t*15)*np.exp(-t*1.6)*v
def buzz(v=.3):t=_t(.4);return np.sign(np.sin(2*np.pi*110*t))*.5*(1-t/.4)*v
m=Mix(D)
m.fx(noise(D,40,260)*.008,0)
# oda
m.fx(suck(.25,3.3),0);m.music(E['T_TITLE10'][1],E['SUCK_T'][0],'happy',112,.22,True)
m.fx(whoosh(.3,.6),E['T_TITLE10'][0]);m.fx(tick(.3),E['T_TITLE10'][0]+.3)
m.fx(suck(.35,1.5),E['SUCK_T'][0]);m.fx(suck(.35,1.5),E['DIVE_T'][0])
# lobi
m.music(E['T_LOBBY'],E['CH'][0],'sky',100,.2,True);m.fx(thud(.3,.15),E['T_LOBBY']+.7);m.fx(thud(.3,.15),E['T_LOBBY']+.95);m.fx(sparkle(.25),E['T_LOBBY']+1)
for c in E['CH']:m.fx(whoosh(.3,.6),c);m.fx(tada(.25),c+.8)
# dünya 1
m.music(E['T_PLAT'],E['T_MAZE']-2.6,'party',140,.22,True)
for i in range(10):m.fx(coin(.15),E['T_PLAT']+10.4+i*.28)
for h in E['hops']:m.fx(jump8(.2),h)
m.fx(whoosh(.2,.4),E['bonk']-.5);m.fx(thud(.45,.18),E['bonk']);m.fx(coin(.2),E['bonk']+.05);m.fx(jump8(.2),E['bonk2']-.45);m.fx(thud(.3,.12),E['bonk2']);m.fx(coin(.22),E['bonk2']+.05)
m.fx(slide_up(.25,.6),E['flip']-.1);m.fx(slide_down(.25,.6),E['heart1']-.3);m.fx(buzz(.3),E['heart1']);m.fx(whoosh(.35,1.2),E['shadow']);m.fx(roar(.25,1.2),E['shadow']+.2)
# dünya 2
m.music(E['T_MAZE'],E['T_RACE']-2.6,'sneaky',110,.22,True)
m.fx(slide_down(.25,1.0),E['ghost']);m.fx(bark(.25),E['ghost']+.8);m.fx(sparkle(.35),E['eat']);m.fx(slide_up(.3,.8),E['eat']+.1)
for i in range(40):m.fx(tick(.06),E['T_MAZE']+12+i*.55)
# dünya 3
m.music(E['T_RACE'],E['T_ICE']-2.6,'party',150,.22,True);m.fx(engine(.10,E['gaz']-E['T_RACE'],60,64),E['T_RACE']);m.fx(engine(.16,1.2,60,150),E['gaz']);m.fx(engine(.12,E['curve']-E['gaz']-1.2,140,150),E['gaz']+1.2);m.fx(slide_down(.25,.9),E['curve']);m.fx(noise(1.0,1500,4000)*np.linspace(.06,0,int(1.0*SR)),E['curve']);m.fx(engine(.1,E['finish']-E['curve']-1,110,90),E['curve']+1);m.fx(tada(.35),E['finish']);m.fx(noise(3,200,2000)*.03,E['snow'])
# dünya 4
m.music(E['T_ICE'],E['T_BOSS']-2.6,'sky',96,.22,True);m.fx(noise(E['T_BOSS']-E['T_ICE'],300,3000)*.02,E['T_ICE'])
m.fx(whoosh(.3,.7),E['sledIn']);m.fx(thud(.35,.15),E['sledIn']+.7);m.fx(noise(E['jump']-E['ride'],2000,7000)*.04,E['ride']);m.fx(boing(.3,200,600,.5),E['jump']);m.fx(thud(.4,.2),E['jump']+1.0);m.fx(buzz(.3),E['heart2'])
# final
m.music(E['T_BOSS'],E['T_EXIT'],'suspense',96,.24,True);m.fx(roar(.35,1.4),E['T_BOSS']+.4)
for i in range(8):m.fx(thud(.35,.2),E['stomp0']+.1+i*.72)
for k in ('t1','t2','t3'):m.fx(bell(.4,1320 if k!='t3' else 1760),E[k])
m.fx(tada(.4),E['t3']+.1);m.fx(slide_down(.3,1.0),E['cry']-.3)
for w in E['b19']:m.fx(tick(.4),w)
m.fx(sparkle(.4),E['T_EXIT']-.4);m.fx(suck(.3,1.0),E['T_EXIT']-.3)
# dönüş
m.music(E['T_ROOM2'],E['T_STORYEND'],'happy',112,.2,True);m.fx(thud(.35,.15),E['T_ROOM2']+.6);m.fx(thud(.35,.15),E['T_ROOM2']+.75);m.fx(suck(.3,1.4),E['CATSUCK'][0]);m.fx(meow(.25,.5),E['CATSUCK'][0]);m.fx(pop(.4),E['sub'])
# bonus
m.fx(tada(.35),E['T_BONUS']+.2);m.music(E['T_BPLAY'],E['END'],'party',160,.24,True)
for j,ty in E['jumps']:m.fx(jump8(.16),j)
for j,ty in E['jumps']:
    if ty=='e':m.fx(thud(.25,.1),j+.73);m.fx(pop(.25),j+.75)
    if ty=='f':[m.fx(coin(.1),j+.25+i*.23) for i in range(5)]
    if ty=='h':m.fx(thud(.2,.1),j+.35);m.fx(coin(.15),j+.4)
m.fx(tada(.45),E['done']);[m.fx(pop(.2),E['done']+.3+i*.4) for i in range(8)]
m.voice('voice.wav',1.12);m.save('mix.wav');print('ok',D)
