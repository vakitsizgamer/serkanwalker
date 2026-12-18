from sfx import *
from score import cue,stinger,add
import json
D=json.load(open('data.json'))['D'];m=Mix(D)
add(m,cue('sneaky',0,3.6,100,57),0,.4);m.fx(whoosh(.3,.3),1.6);add(m,stinger('hit'),1.85,.5);m.fx(boing(.3,250,700,.4),1.85)
add(m,cue('tense',3.6,D,110,57),3.6,.35);m.fx(thud(.3,.12),5.2)
m.voice('voice.wav',1.12);m.save('mix.wav');print('ok')
