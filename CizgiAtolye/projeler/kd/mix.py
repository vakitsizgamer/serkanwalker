from sfx import *
from score import cue,stinger,add
import numpy as np,json,wave
SR=44100;DT=json.load(open('data.json'));D=DT['D'];EV=DT['EV'];LB={l['lbl']:l for l in DT['L']}
S=lambda k:LB[k]['s'];E=lambda k:LB[k]['e']
_t=lambda d:np.arange(int(SR*d))/SR
def burner(v=.35,d=.9):t=_t(d);return noise(d,150,3500)*np.minimum(1,t*20)*np.minimum(1,(d-t)*5)*v
def wind(v=.03,d=10):return noise(d,80,900)*(0.6+.4*np.sin(_t(d)*.7))*v
def sneeze(v=.45,big=1):d=.9*big;t=_t(d);a=np.where(t<.35*big,np.sin(2*np.pi*np.cumsum(300+500*t)/SR)*t/(.35*big)*.3,0);b=np.where(t>=.35*big,noise(d,300,6000)*np.exp(-(t-.35*big)*6/big),0);return (a+b)*v
def dino(v=.2,f=700):t=_t(.3);fr=f+300*np.sin(t*30);return np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t*6)*v
def flutter(v=.15,d=.8):t=_t(d);return noise(d,400,3000)*(np.sin(2*np.pi*14*t)>0)*np.exp(-t*2)*v
def rumble(v=.35,d=1.5):t=_t(d);return (noise(d,30,300)+.4*np.sin(2*np.pi*45*t))*np.minimum(1,t*4)*np.minimum(1,(d-t)*3)*v
def hiss(v=.3,d=1.5):t=_t(d);return noise(d,2500,9000)*np.exp(-t*1.2)*v
def drip(v=.12):t=_t(.15);return np.sin(2*np.pi*np.cumsum(1400-800*t/.15)/SR)*np.exp(-t*30)*v
def splat(v=.4):t=_t(.3);return noise(.3,100,2500)*np.exp(-t*14)*v
m=Mix(D);m.voice('voice.wav',1.0)
# yankı (T36, T38, B7): sesin gecikmeli kopyaları
w=wave.open('voice.wav');vx=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
if w.getnchannels()==2:vx=vx.reshape(-1,2).mean(1)
if w.getframerate()!=SR:vx=np.interp(np.arange(0,len(vx),w.getframerate()/SR),np.arange(len(vx)),vx)
for k in ['T36','T38','B7']:
    seg=vx[int(S(k)*SR):int(E(k)*SR)]
    for i,(dl,g) in enumerate([(.28,.38),(.56,.22),(.84,.12),(1.12,.06)]):m.fx(seg*g,S(k)+dl)
# ---- müzik ----
add(m,cue('happy',0,EV['LIFT'],118,60),0,.42)
add(m,stinger('rise',62),EV['LIFT']-.6,.35,False)
add(m,cue('march',EV['LIFT']+.4,EV['SKY'],132,62),EV['LIFT']+.4,.45)
add(m,cue('happy',EV['SKY'],EV['BURN'],112,65),EV['SKY'],.4)
add(m,cue('tense',EV['BURN'],EV['CALM'],132,60),EV['BURN'],.42)
add(m,cue('happy',EV['CALM'],EV['SNAG'],104,65),EV['CALM'],.38)
add(m,cue('tense',EV['SNAG'],EV['HOLE'],140,58),EV['SNAG'],.45)
add(m,stinger('fall',60),EV['FALL'],.4,False)
add(m,cue('sneaky',EV['HOLE'],EV['UG'],100,57),EV['HOLE'],.38)
add(m,cue('sneaky',EV['UG']+1.2,EV['BLINK1'],92,55),EV['UG']+1.2,.3)
add(m,cue('sleepy',EV['LICK']+.5,EV['TUN'],90,60),EV['LICK']+.5,.32)
add(m,cue('sneaky',EV['TUN'],EV['UG2'],104,57),EV['TUN'],.36)
add(m,cue('sneaky',EV['UG2'],EV['PUSH'],100,55),EV['UG2'],.3)
add(m,cue('march',EV['ROLL'],EV['SQUEEZE']+.2,150,55),EV['ROLL'],.5)
add(m,stinger('hit',45),EV['SQUEEZE']+.3,.4,False)
add(m,cue('sleepy',EV['SQUEEZE']+1.5,EV['VIL'],90,60),EV['SQUEEZE']+1.5,.3)
add(m,stinger('fanfare',62),EV['VIL']+.1,.35,False)
add(m,cue('happy',EV['VIL']+1.6,EV['SPIN'],116,62),EV['VIL']+1.6,.4)
add(m,cue('tense',EV['SPIN'],EV['SPLAT'],150,60),EV['SPIN'],.45)
add(m,cue('sneaky',EV['SPLAT']+.8,EV['DUSK'],108,57),EV['SPLAT']+.8,.38)
add(m,cue('happy',EV['DUSK']+.3,EV['INFLATE'],100,60),EV['DUSK']+.3,.36)
add(m,stinger('rise',62),EV['INFLATE']+.4,.35,False)
add(m,stinger('sadtrombone',58),EV['LEAK']+.3,.38,False)
add(m,cue('sneaky',EV['LEAK']+2.2,EV['BOARD'],104,57),EV['LEAK']+2.2,.35)
add(m,stinger('drumroll',60),EV['SNIFF2']-.6,.38,False)
add(m,stinger('fanfare',64),EV['ACHOO']+.2,.4,False)
add(m,cue('happy',EV['FLY'],EV['LAND'],120,64),EV['FLY'],.45)
add(m,cue('happy',EV['FIN']+.6,EV['GALLOP'],108,60),EV['FIN']+.6,.36)
add(m,cue('march',EV['GALLOP'],D,150,60,end_hit=True),EV['GALLOP'],.5)
# ---- efektler ----
for a in [.12,12,24,40]:m.fx(burner(.3,.9),a)
m.fx(burner(.45,1.6),EV['LIFT']-.3);m.fx(burner(.5,1.4),EV['BURN'])
m.fx(boing(.3,200,600,.35),EV['PJUMP']);m.fx(thud(.3),EV['PJUMP']+.6)
m.fx(zip_(.3,.3),EV['UNTIE']);m.fx(pop(.3),EV['PGRAB']);m.fx(gasp(.25),EV['PGRAB']+.1)
m.fx(meow(.18,.4),EV['FSTIN']+.4);m.fx(bark(.25),EV['FSTIN'])
m.fx(wind(.03,EV['HOLE']-EV['SKY']),EV['SKY'])
m.fx(whoosh(.35,.5),EV['PULLUP']);m.fx(thud(.3),EV['PULLUP']+.5)
for a in ['DROP','DROP2']:m.fx(bonk(.5),EV[a]);m.fx(thud(.35),EV[a]+.05)
m.fx(flutter(.25,1.2),EV['PIGEON']+.2)
m.fx(squeak(.2),EV['TILT']);m.fx(slide_down(.2,.5),EV['TILT'])
m.fx(noise(.45,800,6000)*np.exp(-_t(.45)*6)*.45,EV['SNAG']);m.fx(hiss(.25,1.4),EV['SNAG']+.2)
m.fx(slide_down(.4,1.4),EV['FALL']);m.fx(whoosh(.4,.8),EV['FALL']+.4)
m.fx(whoosh(.3,.5),EV['HOLE']+.1);m.fx(dino(.2),EV['DINOSNIFF']);m.fx(dino(.22,900),EV['DINOJUMP']);m.fx(slide_down(.25,.8),EV['DINOJUMP']+.4)
m.fx(thud(.55,.3),EV['UG']+.2);m.fx(bonk(.35),EV['UG']+.25)
for i in range(30):m.fx(drip(.08),EV['UG']+2+i*3.1+(i%3)*.7)
m.fx(pop(.3),EV['STANDUP']);m.fx(meow(.15,.5),EV['EYES']+.2)
m.fx(purr(.14,EV['LICK']-EV['SLEEP']),EV['SLEEP']);m.fx(bark(.2,950),EV['LICK']);m.fx(squeak(.2),EV['LICK']+.1)
m.fx(step_patter(.1,14,.16),EV['WALK'])
m.fx(sneeze(.45,1),EV['SNEEZE1']-.35);m.fx(whoosh(.3,.6),EV['SNEEZE1']+.1);m.fx(squeak(.15),EV['SNEEZE1']+.5)
m.fx(rumble(.3,EV['ROLL']-EV['PUSH']),EV['PUSH']);m.fx(rumble(.45,EV['SQUEEZE']-EV['ROLL']+.3),EV['ROLL'])
m.fx(step_patter(.14,24,.12),EV['ROLL']+.2);m.fx(bonk(.55),EV['SQUEEZE']+.3);m.fx(thud(.5,.3),EV['SQUEEZE']+.3)
m.fx(dino(.2,800),EV['SNIFF']+.2);m.fx(bark(.2),EV['FOLLOW'])
m.fx(whoosh(.3,.5),EV['BPOP']);m.fx(dino(.2,750),EV['BPOP']+1)
m.fx(noise(EV['DUSK']-EV['VIL'],2000,7000)*.004,EV['VIL'])
for i in range(12):m.fx(_t(0) if False else (np.sin(2*np.pi*np.cumsum(2400+600*np.sin(_t(.18)*60))/SR)*np.exp(-_t(.18)*12)*.05),EV['VIL']+2+i*3.3)
m.fx(slide_up(.2,1.0),EV['SPIN']);m.fx(splat(.5),EV['SPLAT']);m.fx(gasp(.25),EV['SPLAT']+.15)
m.fx(boing(.25,200,500,.3),EV['DJUMP']);m.fx(splat(.55),EV['DJUMP']+.5);m.fx(sparkle(.2),EV['CLAY'])
m.fx(noise(.6,200,3000)*(np.sin(2*np.pi*12*_t(.6))>0)*.3,EV['DSHAKE']);for_=[m.fx(splat(.18),EV['DSHAKE']+.3+i*.12) for i in range(4)]
m.fx(meow(.18,.5),S('T55')+.6)
m.fx(zip_(.25,.3),S('B14')+.4);m.fx(noise(S('P59')-EV['TRY1'],300,2500)*(np.sin(2*np.pi*40*_t(S('P59')-EV['TRY1']))*.5+.5)*.12,EV['TRY1'])
m.fx(slide_down(.25,1.2),S('B17'));m.fx(splat(.3),EV['PATCH']);m.fx(squeak(.2),EV['PATCH']+.4)
m.fx(rumble(.25,2.5),EV['INFLATE']);m.fx(hiss(.4,2.0),EV['LEAK']);m.fx(thud(.55,.3),EV['LEAK']+1.1);m.fx(bonk(.3),EV['LEAK']+1.1)
m.fx(dino(.2,650),EV['PEPPER']-1);m.fx(sneeze(.45,1),EV['PEPPER']-.35)
m.fx(step_patter(.12,8,.1),EV['BOARD']);m.fx(dino(.2,700),EV['SNIFF2']+.2)
m.fx(sneeze(.6,1.6),EV['ACHOO']-.55);m.fx(rumble(.5,1.2),EV['ACHOO']);m.fx(whoosh(.5,1.0),EV['ACHOO']+.2)
m.fx(wind(.03,EV['LAND']-EV['FLY']),EV['FLY'])
for a in ['STEER1','STEER2']:m.fx(sneeze(.35,.8),EV[a]-.3);m.fx(whoosh(.2,.4),EV[a]+.1)
m.fx(thud(.55,.3),EV['FIN']+.05);m.fx(bonk(.3),EV['FIN']+.05)
for i in range(16):m.fx(thud(.18,.12),EV['HORSE']+i*.14)
for i in range(30):m.fx(thud(.22,.1),EV['GALLOP']+i*.13)
m.fx(meow(.2,1.0),EV['END']-.3)
m.save('mix.wav');print('ok',D)
