"""Ses dosyalarını satırlara böl, sıraya diz, voice.wav + data.json (L, AMP, EV, D) üret."""
import wave,numpy as np,json,subprocess,os
from lines import LINES
SR=44100;TEMPO=1.04;F={'P':'pofi','T':'pitir','B':'bidik'}
SEG=json.load(open('segs.json'))
def load(path):
    w=wave.open(path);return np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
for k in F:
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'ses/{F[k]}.wav','-af',f'atempo={TEMPO}','-ar','44100','-ac','1',f'ses/{F[k]}_f.wav'],check=True)
AU={k:load(f'ses/{F[k]}_f.wav') for k in F}
def clip(k,i):
    a,b=SEG[k][i];a=max(0,a-.04)/TEMPO;b=(b+.06)/TEMPO
    x=AU[k][int(a*SR):int(b*SR)].copy();f=int(.01*SR);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);return x
# (etiket, karakter, satır no(1'den), önceki boşluk) ; ('TIMER',sn) ; ('EV',ad,ofset)
ORDER=[('EV','HOOK',0),('T1','T',1,2.6),('P1','P',1,.5),('T2','T',2,.45),('P2','P',2,.45),('T3','T',3,.45),('P3','P',3,.45),('B1','B',1,.4),('P4','P',4,.45),('B2','B',2,.45),('EV','PILOTGO',.3),('T4','T',4,1.2),('EV','FSTIN',-.6),('P5','P',5,.8),('T5','T',5,.45),('EV','PJUMP',.1),('P6','P',6,1.0),('T6','T',6,.45),('T7','T',7,.7),('EV','UNTIE',.2),('P7','P',7,.2),('T8','T',8,.3),('P8','P',8,.4),('EV','LIFT',.1),('T9','T',9,.4),('EV','PGRAB',.2),('P9','P',9,.3),('T10','T',10,.5),('P10','P',10,.4),('EV','BFLY',.3),('B3','B',3,.4),('EV','SKY',1.6),('T11','T',11,1.2),('P11','P',11,.45),('T12','T',12,.45),('P12','P',12,.4),('EV','PULLUP',.3),('P13','P',13,1.6),('T13','T',13,.6),('P14','P',14,.45),('T14','T',14,.6),('P15','P',15,.2),('EV','BURN',.1),('T15','T',15,1.4),('P16','P',16,.3),('T16','T',16,.3),('EV','DROP',.2),('P17','P',17,1.4),('T17','T',17,.5),('P18','P',18,.45),('T18','T',18,.5),('EV','DROP2',.3),('P19','P',19,1.3),('T19','T',19,.4),('P20','P',20,.4),('EV','CALM',.6),('T20','T',20,4.0),('P21','P',21,.6),('EV','PIGEON',.8),('T21','T',21,.6),('P22','P',22,.45),('T22','T',22,.6),('EV','TILT',.2),('P23','P',23,.4),('T23','T',23,.8),('EV','SNAG',.6),('P24','P',24,.8),('T24','T',24,.4),('P25','P',25,.4),('EV','FALL',.2),('P26','P',26,.2),('EV','HOLE',2.6),('B4','B',4,1.4),('EV','DINOSNIFF',.3),('B5','B',5,.8),('B6','B',6,.5),('EV','DINOJUMP',.3),('EV','UG',1.8),('T25','T',25,1.8),('P27','P',27,.6),('T26','T',26,.5),('P28','P',28,.4),('EV','STANDUP',.2),('T27','T',27,1.0),('P29','P',29,.6),('T28','T',28,.5),('P30','P',30,.5),('T29','T',29,.6),('EV','EYES',.4),('T30','T',30,.6),('P31','P',31,.4),('T31','T',31,.5),('P32','P',32,.5),('EV','BLINK1',.6),('T32','T',32,.2),('P33','P',33,.5),('EV','BLINK2',1.4),('T33','T',33,.2),('P34','P',34,.4),('EV','SLEEP',.8),('P35','P',35,.5),('T34','T',34,.4),('EV','LICK',.6),('P36','P',36,1.0),('EV','WALK',.3),('T35','T',35,2.6),('P37','P',37,.5),('T36','T',36,.8),('EV','ECHO1',.15),('T37','T',37,1.8),('P38','P',38,.5),('T38','T',38,.5),('EV','ECHO2',.15),('B7','B',7,1.4),('T39','T',39,.5),('P39','P',39,.5),('P40','P',40,.5),('EV','TUN',1.8),('B8','B',8,.8),('B9','B',9,.6),('EV','SNEEZE1',.4),('B10','B',10,1.0),('EV','UG2',1.6),('T40','T',40,.8),('P41','P',41,.5),('T41','T',41,.5),('EV','PUSH',.2),('P42','P',42,.2),('EV','ROLL',.4),('T42','T',42,.5),('P43','P',43,.3),('T43','T',43,.3),('P44','P',44,.3),('EV','SQUEEZE',.4),('T44','T',44,1.4),('P45','P',45,.4),('T45','T',45,.5),('P46','P',46,.6),('EV','SNIFF',.4),('T46','T',46,.6),('P47','P',47,.5),('EV','FOLLOW',.3),('T47','T',47,1.6),('P48','P',48,1.4),('EV','EXIT',.5),('EV','VIL',1.8),('T48','T',48,.6),('P49','P',49,.6),('EV','BPOP',1.4),('B11','B',11,.4),('T49','T',49,.5),('B12','B',12,.4),('P50','P',50,.6),('EV','WHEEL',.5),('T50','T',50,.5),('P51','P',51,.5),('T51','T',51,.5),('P52','P',52,.5),('EV','SPIN',.6),('EV','SPLAT',1.6),('P53','P',53,.8),('T52','T',52,.6),('EV','DJUMP',.6),('T53','T',53,.2),('EV','CLAY',.8),('T54','T',54,.6),('B13','B',13,.5),('EV','DSHAKE',.6),('P54','P',54,1.4),('T55','T',55,.8),('EV','DUSK',.8),('P55','P',55,.6),('P56','P',56,.5),('T56','T',56,.6),('P57','P',57,.5),('B14','B',14,.5),('P58','P',58,.4),('B15','B',15,.4),('EV','TRY1',.4),('B16','B',16,1.0),('P59','P',59,1.6),('B17','B',17,.5),('P60','P',60,.8),('EV','PATCH',.4),('T57','T',57,1.4),('EV','INFLATE',.8),('T58','T',58,1.4),('EV','LEAK',.8),('T59','T',59,.6),('P61','P',61,.5),('B18','B',18,.5),('EV','PEPPER',.8),('T60','T',60,1.2),('B19','B',19,.5),('P62','P',62,.6),('P63','P',63,.5),('T61','T',61,.5),('EV','BOARD',.3),('EV','SNIFF2',2.2),('T62','T',62,.2),('EV','ACHOO',1.4),('T63','T',63,.4),('EV','FLY',1.0),('P64','P',64,1.6),('B20','B',20,.5),('T64','T',64,.5),('P65','P',65,.4),('EV','STEER1',.2),('T65','T',65,.8),('P66','P',66,.3),('EV','STEER2',.2),('T66','T',66,1.0),('P67','P',67,.5),('EV','LAND',.8),('EV','FIN',2.2),('P68','P',68,.6),('T67','T',67,.5),('P69','P',69,.5),('T68','T',68,.5),('EV','HORSE',.6),('T69','T',69,.8),('P70','P',70,.3),('EV','GALLOP',.3),('P71','P',71,.6),('EV','END',2.6)]
t=0.0;L=[];EV={};placed=[];last_end=0
for o in ORDER:
    if o[0]=='EV':EV[o[1]]=round(last_end+o[2],3);continue
    if o[0]=='TIMER':EV[o[1]]=[round(last_end+.15,3),round(last_end+.15+o[2],3)];last_end+=o[2]+.15;continue
    lbl,k,i,g=o;x=clip(k,i-1);s=last_end+g;placed.append((k,x,s));e=s+len(x)/SR;last_end=e
    txt=LINES[k][i-1]
    # altyazı: cümle/virgülden ≤2 satırlık parçalar
    words=txt.split();chunks=[];cur=''
    for w in words:
        if cur and len(cur)+len(w)+1>40:chunks.append(cur);cur=w
        else:cur=(cur+' '+w).strip()
        if cur.endswith(('.','!','?','…',',')) and len(cur)>=12:chunks.append(cur);cur=''
    if cur:chunks.append(cur)
    def two(c):
        if len(c)<=24:return c
        ws=c.split();best=min(range(1,len(ws)),key=lambda j:max(len(' '.join(ws[:j])),len(' '.join(ws[j:]))));return ' '.join(ws[:best])+'|'+' '.join(ws[best:])
    tot=sum(len(c) for c in chunks);caps=[];cs=s
    for c in chunks:
        d=(e-s)*len(c)/tot;caps.append([round(cs,3),round(cs+d+(.25 if c==chunks[-1] else 0),3),two(c)]);cs+=d
    L.append({'lbl':lbl,'who':k,'s':round(s,3),'e':round(e,3),'caps':caps,'w':[]})
D=round(max(last_end,EV.get('END',0))+.1,2)
N=int(D*SR)+SR;tr={k:np.zeros(N) for k in F}
for k,x,s in placed:i=int(s*SR);tr[k][i:i+len(x)]+=x
voice=sum(tr.values())[:int(D*SR)]
def wr(p,x):
    w=wave.open(p,'w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes());w.close()
wr('voice.wav',voice)
for k in F:wr(f'ses/tr_{k}.wav',tr[k][:int(D*SR)])
AMP={}
for k in F:
    x=tr[k];n=int(D*30);a=[]
    for f in range(n):
        seg=x[int(f/30*SR):int((f+1)/30*SR)];a.append(float(np.sqrt(np.mean(seg**2))) if len(seg) else 0)
    a=np.array(a);a=np.clip(a/(np.percentile(a[a>0.005],90) if (a>0.005).any() else 1),0,1);AMP[k]=[round(float(v),2) for v in a]
json.dump({'L':L,'AMP':AMP,'D':D,'EV':EV},open('data.json','w'),ensure_ascii=False)
print('D=',D);print(json.dumps(EV))
for l in L:print(l['lbl'],l['s'],l['e'],[c[2] for c in l['caps']])
