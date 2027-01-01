# Noel Baba'nın Çırakları: müzik + efekt + konuşma karışımı. Olay zamanları olay.json'dan (olay.py) gelir.
import re,os,subprocess
_S=open('mix_sonsaat.py').read().split('\n');_i=next(i for i,l in enumerate(_S) if l.startswith('O=json.load'))
_a=next(i for i,l in enumerate(_S) if l.startswith('def st('));_b=next(i for i,l in enumerate(_S) if l.startswith('# geçişler'))
exec('\n'.join(_S[:_i]))                       # başlık ve temel efektler
exec('\n'.join(_S[_a:_b]))                     # st, boom, zap, tin, dino, havai, alkis…
O=json.load(open('olay.json'));globals().update(O)
# ---------- müzik ----------
M=[('sneaky',s(2)-.1,s(3)-.25,104,57,.85),('happy',s(3)-.1,s(7)-.2,112,62,.8),('march',s(7)-.1,s(8)-.2,108,58,.8),('sneaky',s(8)-.1,s(9)-.2,96,57,.8),('huzun',s(9)-.1,s(10)-.2,76,60,1),('zafer',s(10)-.1,s(11)-.1,116,60,1),('happy',s(11),s(12)-.25,120,64,.85),
('gizem',s(12)-.1,s(14)-.1,70,57,1.05),('gizem',s(14)-.1,s(16)-.15,60,52,1.15),('sneaky',s(16)-.1,t2-.1,100,57,.8),('march',t2,s(20)-.1,124,60,.85),('sneaky',s(20),s(21)-.2,96,57,.75),('kesif',s(21)-.1,s(22)-.1,92,62,1.05),('gizem',s(22),s(23)-.15,64,53,1.1),('march',s(23)-.05,LNC-.1,132,62,.9),
('epik',LNC,t2c+1.1,148,57,1.1),('kesif',t2c+1.15,t3-.1,104,62,1.15),('march',t3,BAC-.1,104,60,.8),('sneaky',BAC+.35,s(28)-.2,92,57,.8),('march',s(28)-.1,BAC2-.15,128,58,.9),('sneaky',BAC2+.7,ISK-.1,96,56,.85),('tense',ISK,s(33)-.1,92,52,1),('sneaky',s(33),KRB-.1,100,57,.85),
('tense',KRB,DUS-.05,132,54,1.05),('sleepy',s(35)-.2,ELI-.1,72,60,.95),('tense',ELI,s(37)-.2,84,51,1),('sneaky',s(37)-.1,t3p-.15,98,57,.85),('kesif',t3p,s(41)-.1,88,60,1.1),('huzun',s(41),t4-.1,72,64,1.1),('gizem',t4,s(45)-.1,66,54,1.15),('happy',s(45),t5-.1,116,62,.8),
('sneaky',t5,t5b-.1,90,55,.9),('sneaky',t5b,HAP-.15,76,53,.9),('tense',KBU+.3,t5d-.05,112,51,1.05),('happy',t5d,s(55)-.15,112,64,.8),('huzun',s(55)-.05,s(57)-.15,66,60,1.15),('huzun',s(57)-.05,t5g-.1,72,62,1.1),('zafer',t5g,t5e-.1,104,60,.9),('gizem',t5e,s(60)-.1,74,57,1),('gizem',s(60),t6-.1,58,50,1.15),
('happy',t6,s(62)-.1,108,62,.8),('march',s(62),DGM-.1,116,60,.85),('sneaky',DGM+.3,TRB-.1,104,56,.85),('epik',TRB+.25,TRS-.05,160,57,1.15),('tense',TRS1,s(69)-.1,128,53,1.05),('happy',s(69),DKL-.1,132,62,.9),('tense',DKL+.2,DUZ-.05,138,52,1.1),('epik',DUZ,t6k-.05,144,55,1.05),('sleepy',t6k,t7-.1,84,64,1.15),
('march',t7,t7p-.05,132,58,.95),('epik',t7p,t7u-.05,152,57,1.1),('happy',t7u,s(77)-.1,138,62,.9),('tense',s(77),t7s-.05,126,53,1.1),('tense',t7s,t7d-.1,142,54,1.1),('epik',t7d,UCK[1]-.1,160,57,1.2),('zafer',UCK[1]+.05,t7e-.05,128,62,1.05),('march',t7e,s(83)-.25,124,60,.9),('huzun',s(83)-.15,s(84)-.1,70,60,1.15),('happy',s(84),t8-.1,104,62,.85),
('kesif',t8,s(86)-.1,84,62,1.1),('huzun',s(86),TRL[0]-.1,68,62,1.15),('kesif',TRL[0],s(88)-.1,92,64,1.15),('zafer',s(88),MHR[2]-.1,112,62,.95),('gizem',MHR[2]+.3,s(90)-.1,60,53,1.2),('gizem',s(90),s(91)-.1,52,49,1.25),('tense',s(91),t9-.1,80,52,.9),
('kesif',t9,s(94)-.3,88,58,1.15),('tense',s(94)-.2,s(95)-.1,112,51,1.05),('epik',s(95),SON0-.1,140,53,1.1),('tense',SON0+.1,s(97)-.1,96,48,1.1),('huzun',s(97),s(98)-.15,60,55,1.2),('epik',s(98)-.05,s(99)-.1,150,52,1.15),('huzun',s(99),s(100)-.1,60,57,1.2),('tense',s(100),s(101)-.1,120,50,1.1),('epik',s(101),YAK-.1,138,55,1.1),('epik',YAK,t9k-.05,160,58,1.2),
('tense',t9k,FNY-.05,150,57,1.1),('zafer',t10+.1,s(104)-.1,120,62,1.15),('sneaky',s(104),s(106)-.1,92,57,.75),('kesif',s(106),MHR[3]-.1,88,62,1.1),('gizem',MHR[3]+.3,s(108)-.15,60,53,1.15),('huzun',s(108),s(110)-.05,62,57,1.2),('huzun',s(110),s(111)-.15,54,55,1.2),('gizem',s(111),s(113)-.1,58,51,1.25),('tense',s(113),s(114)-.1,84,52,1),
('tense',s(114),KTA[0]-.1,100,53,1.05),('gizem',KTA[1]+.5,s(115)-.1,66,55,1.2),('sneaky',s(115),s(116)-.1,92,57,.8),('gizem',s(116),s(119)-.1,62,55,1.15),('huzun',s(119),t10m-.1,64,60,1.1),('sleepy',t10m,s(121)-.1,68,62,1.15),('huzun',s(121),t10n-.1,60,62,1.15),('huzun',t10n,s(123)-.1,68,64,1.15),('kesif',s(123),s(126)-.1,88,62,1.1),('zafer',s(126),YNI_[0]-.1,104,62,1),
('kesif',YNI_[0]-.05,YNS-.05,120,62,1.15),('zafer',YNS,s(128)-.1,128,62,1.2),('zafer',s(128),s(129)-.1,120,64,1.15),('march',s(129),t11-.05,140,62,1),('epik',t11,t11c-.02,148,60,1.1),('epik',t11c,t11u-.05,148,60,1.15),('kesif',t11u,t11b-.1,96,64,1.2),('march',t11b,ACL[0]-.05,132,62,.95),('happy',ACL[1]+.4,s(137)-.1,118,64,.9),
('kesif',s(137),s(138)-.1,92,62,1),('huzun',s(138),s(140)-.1,62,58,1.15),('kesif',s(140),s(141)-.1,80,64,1.15),('huzun',s(141),SRL-.1,64,64,1.2),('zafer',SRL,s(143)-.2,96,64,1),('march',s(143)-.1,s(144)-.1,132,58,.95),('zafer',SIF+.05,t12g-.1,136,62,1.25),('zafer',t12g,t12-.1,124,62,1.05),
('sleepy',t12,s(151)-.1,76,62,1),('sneaky',s(151),CHP-.8,84,56,.85),('gizem',s(152)-.05,s(154)-.15,60,51,1.25),('tense',s(154)-.05,KPI-.05,84,49,1.1),('zafer',tSON+.25,D-.1,132,62,1.1)]
for a,b in zip(M[:-1],M[1:]):
    if b[1]<a[2]-.02 or a[2]<=a[1]:print('MÜZİK ÇAKIŞMA',a[:3],b[:3])
for mood,a,b,bpm,key,g in M:
    b=max(b,a+1.2);x=np.asarray(cue(mood,a,b,bpm,key),float)
    if x.ndim==1:x=np.repeat(x[:,None],2,1)
    n=int((b-a+.35)*SR);x=x[:n].copy();r=np.sqrt(np.mean(x[np.abs(x[:,0])>.003]**2)+1e-9);x*=.1/r*g;f=min(len(x),int(.35*SR));x[-f:]*=np.linspace(1,0,f)[:,None];i=int(a*SR);U[i:i+len(x)]+=x[:max(0,len(U)-i)]
# ---------- bu filmin yeni sesleri ----------
def rd(p):
    w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
def zilk(t,v=.3,n=3):# kızak zili demeti
    for k in range(n):fx(tin(2349+(k*k%5)*331,v*(1-.2*k),.35),t+k*.07);fx(noise(.05,5000,12000)*np.exp(-_t(.05)*60)*v*.5,t+k*.07)
def cinla(a,b,v=.06,p=.32):# yolculukta kızak zilleri
    q=a;k=0
    while q<b-.1:fx(tin(2349+(k%4)*262,v*(1 if k%2==0 else .6),.22),q);fx(noise(.03,6000,13000)*np.exp(-_t(.03)*90)*v,q);q+=p*(1 if k%3 else .5);k+=1
def can(t,f=784,v=.5,d=2.4):# altın çan
    x=_t(d);fx(sum(np.sin(2*np.pi*f*h*x)*g*np.exp(-x*(1.6+q)) for h,g,q in ((1,1,0),(2,.55,1),(2.76,.35,2.2),(5.4,.18,5)))*v,t)
def cansus(t,f=784,v=.4):# sönen çan: alçalan, boğuk
    x=_t(1.1);fx(np.sin(2*np.pi*np.cumsum(f*(1-.35*x/1.1))/SR)*np.exp(-x*3.4)*v,t);fx(sonme(.3*v/.4),t+.05)
def horul(a,b,v=.25,p=2.3):# dev köpeğin horultusu
    q=a
    while q<b-1.5:fx(esne(1.2,v),q);fx(noise(.7,90,700)*np.sin(np.pi*_t(.7)/.7)*(.6+.4*np.sin(2*np.pi*23*_t(.7)))*v*1.6,q+.05);q+=p
def hav(t,v=.7,f=300):fx(bark(v,f),t);fx(bark(v*.5,f*.5),t);fx(thud(v*.6),t)# Karabaş'ın kalın havlaması
def inek(t,v=.35,d=1.5):x=_t(d);f=150+45*np.sin(np.pi*x/d)-20*x/d;ph=2*np.pi*np.cumsum(f)/SR;y=sum(np.sin(h*ph)*g for h,g in ((1,.7),(2,1),(3,.9),(4,.55),(5,.3)));fx(y/np.abs(y).max()*np.minimum(1,np.minimum(x*7,(d-x)*4))*v,t)
def turbo(a,b,v=.3):
    d=b-a;x=_t(d);f=90+220*np.minimum(1,x*1.6);fx((noise(d,90,1800)*(.8+.2*np.sin(2*np.pi*27*x))+.35*np.tanh(2*np.sin(2*np.pi*np.cumsum(f)/SR)))*np.minimum(1,np.minimum(x*8,(d-x)*3))*v,a)
def buz(t,v=.5):fx(noise(.5,3500,12000)*np.exp(-_t(.5)*7)*v,t);[fx(tin(2093+i*330,v*.35,.5),t+i*.06) for i in range(5)];fx(kirik(.4*v),t+.12)
def karbas(a,b,v=.14,p=.42):[fx(noise(.13,700,5200)*np.exp(-_t(.13)*20)*v*(1 if i%2 else .75),q) for i,q in enumerate(np.arange(a,b,p))]# karda ayak sesi
def karduf(t,v=.8):fx(noise(.7,120,3800)*np.exp(-_t(.7)*6)*v,t);fx(boom(.7*v),t)
def muhur(t,v=.6):# mühür açılır
    fx(tik(1.5*v,.6),t-.02);fx(clank(.7*v),t);fx(tin(659,.7*v,2.2),t+.05);fx(tin(988,.5*v,2.2),t+.16);fx(tin(1319,.4*v,2.4),t+.28);fx(sparkle(.5*v),t+.3);fx(balina(2,.3*v,170),t+.1)


def vokoder(x,lo=180,hi=9000,nb=26):# konuşmanın bantlarını gürültüye giydir: gerçek fısıltı
    from scipy.signal import butter,sosfilt,sosfiltfilt
    r=np.random.default_rng(3).standard_normal(len(x));E=np.geomspace(lo,hi,nb+1);o=np.zeros(len(x));lp=butter(2,28,'low',fs=SR,output='sos')
    for p,q in zip(E[:-1],E[1:]):
        so=butter(3,[p,min(q,SR/2-100)],'band',fs=SR,output='sos');e=np.maximum(0,sosfiltfilt(lp,np.abs(sosfilt(so,x))));o+=sosfilt(so,r)*e*(1.5 if q>1500 else .9)
    return o/(np.abs(o).max()+1e-9)
FIS=None
def fisilti(t,v=.5,ad=3):
    global FIS
    if FIS is None:
        w=next(q for q in L[89]['w'] if 'alnız' in q[2].lower()) if len(L[89]['w'][0])>2 else L[89]['w'][0];x=rd('voice_B.wav');y=x[int((w[0]-.03)*SR):int((w[1]+.06)*SR)];FIS=vokoder(y)
    for k in range(ad):fx(FIS*v*(1,.5,.28)[k],t+k*.62)
    fx(balina(1.9,.22*v,210),t)
def cuvalhap(t,v=.9):# çuvaldan gelen küçük hapşırık
    x=rd('voice_H.wav')[int((s(51)-.05)*SR):int((e(51)+.1)*SR)];w=wave.open('/tmp/hp0.wav','w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x/np.abs(x).max()*30000).astype(np.int16).tobytes());w.close()
    subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/hp0.wav','-af','rubberband=pitch=1.85:tempo=1.25,lowpass=f=3200','-ar',str(SR),'-ac','1','/tmp/hp1.wav'],check=True);y=rd('/tmp/hp1.wav');fx(y/np.abs(y).max()*v,t)
# ---------- geçişler ----------
for q in (t2,t3,t4,t5,t5e,t7,t8,t9,t11,t11u,t12g,t12):fx(whoosh(.3,.45),q-.24)
for q in (t2b,t3p,t5b,t5d,t5g,t6,t6b,t7p,t7n,t7u,t7z,t7s,t7e,t10b,t11a,t11c,t11b):fx(whoosh(.15,.28),q-.14)
# uçuş: rüzgâr ve kızak zilleri
for a,b,v in ((t2c,t3,.2),(t4,t5,.15),(t5e,t6b,.15),(t6b,TRB,.14),(t11u,t11b,.16)):fx(ruzgar(b-a,v),a);cinla(a+.3,b-.2,.05)
for a,b,v in ((TRB,DUZ1,.3),(DUZ1,t6k,.18),(t6k,t7,.4)):fx(ruzgar(max(.5,b-a),v),a)
# ---------- 1 BAHÇE ----------
fx(slide_down(.3,.95),.05);fx(ruzgar(1.1,.5),0);zilk(.25,.35,4);zilk(.62,.35,4)
yikim(CRP,1.05,1.5);karduf(CRP,1.1);zilk(CRP+.05,.5,5);fx(boom(1),CRP+.27);fx(slide_up(.25,.5),CRP+.3);fx(pop(.6),KYM);fx(squeak(.35),KYM+.05);fx(thud(.6),CRP+1.12);fx(clank(.4),CRP+1.12);fx(gasp(.3),s(1)-.25)
karbas(s(2)+.3,s(2)+1.5,.14,.3);fx(gicir(.5,.35),CKT-.4);fx(pop(.8),CKT);karduf(CKT,.7);fx(boing(.45),CKT+.05);zilk(CKT+.1,.3);fx(tada(.28),CKT+.25);fx(sparkle(.3),s(4)+.2)
for q in SAK:fx(slide_up(.18,.25),q);fx(boing(.3),q+.22);fx(squeak(.3),q+.25)
fx(bonk(.25),e(5)+.08);fx(squeak(.3),s(6)-.05);fx(tin(131,.3,2),s(8)+1.6);[fx(hk,q) for hk,q in ((gasp(.18),s(9)+2.2),(pop(.2),s(9)+2.5))];fx(tada(.25),e(10)-.3)
for i,q in enumerate((0,.2,.42,.6,.8,.95)):fx(pop(.7),SPK0+q);fx(tin(784*2**([0,2,4,7,9,12][i]/12),.3,.8),SPK0+q);zilk(SPK0+q+.04,.16,2)
fx(sparkle(.4),SPK0+1.1);fx(tin(1319,.35,2),s(12)-.1);fx(balina(1.8,.25,160),s(12)+.5);fx(tik(.8,1),s(12)+2.6);yank(s(13)-.1,.4,82);fx(tin(98,.35,2.4),e(15)-.2);fx(bonk(.25),e(16)+.05);fx(squeak(.3),s(17)+.1);fx(tin(196,.35,1.6),e(17)+.02)
# ---------- 2 KALKIŞ ----------
karbas(t2+.1,t2+1.1,.14);zilk(s(18)+.6,.25);fx(bark(.3),s(18)+2.4);fx(bark(.25,900),s(18)+2.65);fx(clank(.5),s(19)+.3);fx(zap(.3,.2),s(19)+1.2);fx(bip(660,.22),s(19)+2);fx(bonk(.25),e(20)+.04)
[can(s(21)+1.6+i*.3,(523,659,784,880,1047,1319)[i],.22,1.6) for i in range(6)];cansus(s(22)+.5,659,.22);fx(tin(98,.35,2.4),e(22)-.1);fx(gicir(.5,.35),s(23)+.6)
fx(boom(1.1),LNC);karduf(LNC,.9);turbo(LNC,t2c+1.3,.3);fx(slide_up(.3,.9),LNC);zilk(LNC,.4,5);zilk(LNC+.4,.35,5);st('rise',LNC-.6,.22);fx(sparkle(.45),t2c+.2);fx(bark(.25),t2c+.8);dino(s(24)+2.3,.2);kagit(s(25)-.2,.35);fx(tin(1047,.25,1.2),e(25)-.5)
# ---------- 3 ÇATI VE BACA ----------
fx(ruzgar(t3o-t3,.06),t3);karduf(t3+.05,.4);zilk(t3+.05,.25);karbas(t3+.3,t3+1.2,.12);fx(whoosh(.45,.4),BAC-.35);fx(slide_down(.25,.4),BAC-.3);fx(pop(.8),BAC);fx(gicir(.5,.6),BAC+.03);fx(boing(.35),BAC+.05);karduf(BAC,.4);[fx(squeak(.25),s(27)+d) for d in (-.3,1.4)];fx(bonk(.22),e(27)+.05)
karbas(s(28)+1.6,BAC2-.5,.13,.3);fx(whoosh(.5,.5),BAC2-.5);fx(slide_down(.28,.45),BAC2-.45);fx(boom(1),BAC2);fx(pop(.9),BAC2);fx(gicir(.7,.8),BAC2+.04);fx(kirik(.5),BAC2+.05);fx(squeak(.4),BAC2+.3);karduf(BAC2,.5);fx(gicir(.5,.35),e(30)-.2);fx(bonk(.25),e(31)+.05)
fx(tin(880,.45,1.8),ISK);fx(tik(.6,1.4),ISK);yank(ISK+.05,.35,82);fx(gasp(.25),ISK+.15);fx(pof(.4),s(33)+.2);kos(s(33)+1.4,s(33)+2.1,.1);fx(pop(.3),s(34)+.4);dino(s(34)+1.6,.25);fx(tin(1175,.2,.6),s(34)+2)
fx(tik(1.4,1),KRB);fx(kirik(.5),KRB);fx(tik(1,1.3),KRB+.3);fx(gicir(.8,.9),KRB+.1);fx(roket(1.5,.35),KAY-.2);fx(slide_down(.45,DUS-KAY+.35),KAY);fx(gasp(.3),KAY)
for i,q in enumerate((.45,.88,1.28,1.8)):fx(boom((1.3,.7,.9,1.1)[i]),DUS+q);fx(pof(.9),DUS+q);fx((boing(.35),squeak(.4),boing(.3),squeak(.35))[i],DUS+q+.05)
# ---------- 4 EV ----------
saatler(s(35)-.2,ELI,.045);kagit(161.95,.3,.3);fx(pop(.3),162.19);[fx(tin(1319*2**(k/12),.14,.8),wd(35,5)+.15+i*.16) for i,k in enumerate((0,2,4,7,9))];fx(pop(.3),163.98);fx(sparkle(.3),164);[fx(gicir(.35,.3),ELI+i*.42) for i in range(3)];fx(gasp(.3),ELI+.5);yank(ELI+.1,.35,82);fx(tik(.5,.8),s(37)-.15);fx(tin(1568,.15,.8),s(37)+1);fx(esne(.8,.12),s(37)-.6);[fx(tin(1760+220*i,.14,.5),s(38)+1.5+i*.12) for i in range(3)];fx(squeak(.3),s(39)+.05);fx(whoosh(.3,.4),t3p-.35)
kagit(t3p+.3,.45,.6);kagit(t3p+.8,.35);fx(pop(.5),wd(40,1)-.05);fx(sparkle(.45),wd(40,1));fx(tada(.22),wd(40,1)+.2);fx(tin(1047,.25,2),s(41)+1);fx(tin(1319,.2,2),s(41)+1.4)
muhur(MHR[0]);cansus(s(44)-.1,659,.3);fx(tin(98,.35,2.2),e(44)-.3);fx(bark(.22),e(45)-.2)
# ---------- 5 KARABAŞ ----------
karduf(t5+.05,.4);zilk(t5+.1,.25);fx(gicir(.3,.3),s(46)+.6);fx(tin(131,.3,1.8),e(46)-.1);[fx(tik(.25,1.8),s(47)+1.2+i*.5) for i in range(5)];horul(t5b+.2,HAP-.3,.16);karbas(t5b+.1,HAP-.5,.07,.5);fx(squeak(.14),e(48)+.1);fx(gasp(.3),s(49)+1);fx(gasp(.35),s(49)+1.9);fx(slide_up(.16,.9),s(50)+.3)
fx(boom(1.3),HAP+.1);karduf(HAP+.1,1);fx(whoosh(.7,.6),HAP+.05);zilk(HAP+.3,.4,5);[fx(kirik(.25),HAP+.35+i*.13) for i in range(3)];fx(noise(.4,100,900)*np.sin(np.pi*_t(.4)/.4)*.5,KBU);yank(KBU+.05,.45,73);fx(boom(1),KBU+.5)
fx(boom(1.2),t5c);hav(t5c+.28,.85,290);hav(t5c+.95,.85,270);hav(s(52)+1.5,.45,300);hav(s(52)+2.6,.4,280);fx(gasp(.3),t5c+.5);kos(t5c+.1,t5c+1,.2)
fx(pop(.5),TPV);fx(squeak(.5),TPV+.1);fx(boing(.35),TPV+.15);[fx(squeak(.18),TPV+.9+i*.5) for i in range(2)];fx(bark(.25),s(53)-.15);[fx(thud(.35),s(54)+.2+i*.22) for i in range(13)];hav(e(54)+.02,.35,340);kagit(s(55)+.3,.35);fx(tin(784,.25,1.6),e(55)-.3);fx(tin(330,.25,2.2),s(56)+2.4);fx(balina(1.1,.16,430),s(57)+.1);fx(sparkle(.25),s(57)+2.3)
[(fx(whoosh(.35,.3),q-.05),fx(tik(1.1,.9),q+.28)) for q in TBL];fx(tada(.22),TBL[1]+.5);hav(e(58)-.05,.4,340);fx(sparkle(.3),e(58)-.6)
muhur(MHR[1]);yank(s(60)-.1,.3,82);cansus(s(60)-.1,523,.3);cansus(s(60)+2.3,880,.2)
# ---------- 6 TURBO ----------
fx(pop(.3),s(61)+.3);fx(squeak(.25),s(61)+.2);fx(tik(.6,1),s(62)+1);zilk(s(62)+1.1,.25);fx(tada(.18),s(63)-.1);fx(tik(1.3,1.2),DGM);fx(bip(880,.35,.14),DGM+.02);fx(bip(660,.3,.2),DGM+.2);[fx(bip(740,.13,.09),s(64)+.3+i*.55) for i in range(5)];fx(squeak(.3),s(65)+.1);fx(tin(98,.4,2),e(65)-.3)
fx(boom(1.5),TRB);fx(roket(1.6,.38),TRB);turbo(TRB,DUZ1,.15);fx(slide_up(.25,.8),TRB);fx(gasp(.3),TRB+.1);fx(slide_up(.3,1.3),TRS);fx(gicir(1.1,.5),TRS);fx(boing(.3),TRS1);zilk(TRS1,.4,5);fx(clank(.5),s(67)+.2);[fx(clank(.2),s(68)+.5+i*.9) for i in range(3)]
fx(gicir(.5,.5),DKL-.4);fx(pop(.9),DKL);fx(slide_down(.35,1.4),DKL+.1);[fx(pop(.35),DKL+.12+i*.16) for i in range(7)];[fx(whoosh(.2,.35),DKL+.3+i*.3) for i in range(5)];fx(gicir(.4,.5),KTD-.1);fx(slide_down(.4,1.5),KTD);fx(tin(196,.4,1.8),KTD);fx(whoosh(.7,.9),DUZ);fx(slide_down(.3,.8),DUZ);zilk(DUZ1,.4,5);fx(thud(.6),DUZ1);fx(sonme(.5),DUZ1)
[fx(purr(.25,1.3),t6k+.2+i*1.5) for i in range(2)];horla(t6k+1.3,.07);fx(tin(1175,.15,1),t6k+1.1)
# ---------- 7 ŞEHİR KOVALAMACASI ----------
karduf(t7+.05,.6);zilk(t7+.05,.3);[fx(pop(.5),q) for q in (t7m,t7y)];fx(tin(880,.25,1),t7m);fx(tin(1047,.25,1),t7y);kos(e(73)-.3,t7p,.25)
fx(ruzgar(t7u-t7p,.28),t7p);teker(t7p+.2,t7n-.05,.14);teker(t7n,t7u-.1,.14);fx(slide_down(.25,1.6),s(74)+.5);fx(meow(.18,.5),e(74)-.4);[fx(squeak(.25),s(75)+1.9+i*.28) for i in range(5)];kos(e(75)-1,t7u,.3);fx(alarm(.5,.05),s(75)+2.2);fx(bark(.35),e(75)-.3)
pervane(t7u,t7s,.16,15);fx(slide_up(.3,.9),s(76)-.05);fx(pop(.5),s(76)+2);fx(whoosh(.4,.5),s(76)+2.3);saatler(t7z-.3,t7t,.3);fx(gasp(.3),s(77)+.3);fx(whoosh(.5,.6),YLK0);fx(clank(.8),t7s);fx(boing(.45),t7s+.05);fx(gicir(.6,.5),t7s+.3);fx(gicir(.5,.4),s(78)+2);yank(t7s+.6,.35,98);[fx(tin(392,.35,1.8),t7s+.2+i*1.2) for i in range(3)];fx(slide_down(.4,.9),t7t);fx(whoosh(.5,.6),t7t)
fx(ruzgar(t7e-t7d,.25),t7d);teker(t7d,RMP,.16);fx(boing(.7),RMP);fx(slide_up(.5,.9),UCK[0]-.05);fx(whoosh(.9,1),UCK[0]);st('drumroll',UCK[1]-2.2,.28);fx(slide_down(.3,1),UCK[1]-1.1);fx(boom(1.1),UCK[1]);fx(pop(.8),UCK[1]);fx(tada(.45),UCK[1]+.05);fx(sparkle(.5),UCK[1]+.2);zilk(UCK[1],.4);horla(s(80)+1.4,.1);fx(purr(.2,1.4),s(80)+2.2)
fx(pop(.35),s(81)+.2);fx(splash(.3),s(81)+2);fx(pop(.35),s(82)+.2);fx(tin(523,.3,.7),s(82)+1.9);fx(tin(262,.3,2.2),s(83)-.1);fx(pop(.55),NIN[0]);inek(NIN[0]+.45,.4);fx(gicir(.5,.35),NIN[0]+1.3);fx(pop(.4),NIN[1]-.15);fx(boing(.25),e(84)-.2)
# ---------- 8 FIRIN ----------
ates(t8,t9,.05);zilk(t8+.1,.14,2);fx(tin(784,.25,2),t8+.2);fx(roket(.5,.1),t8);kagit(s(86)+1,.35);fx(tin(523,.25,2.4),s(87)+.2);fx(sparkle(.45),TRL[0]);fx(tin(659,.3,2.4),TRL[0]);kagit(TRL[0]-.3,.4);fx(pof(.4),TRL[1]);[fx(thud(.28),TRL[1]+.05+i*.507) for i in range(9)];fx(tada(.3),TRL[1]+.05);[fx(boing(.14),TRL[1]+.3+i*1.014) for i in range(4)]
muhur(MHR[2]);fx(tin(98,.3,2.6),MHR[2]+1);fisilti(FSL[0],.55);fx(gasp(.25),e(89)+.02);fisilti(FSL[1],.5);yank(s(91)-.1,.35,73);fx(gicir(.4,.25),s(91)+1.6)
# ---------- 9 FIRTINA ----------
fx(ruzgar(s(94)-t9,.18),t9);cinla(t9+.2,s(94)-.4,.04);dalga(t9,s(94),.1);kagit(s(92)+.1,.35);fx(tin(392,.3,2.4),s(93)+1.5)
fx(ruzgar(t9k-s(94)+.3,.28),s(94)-.1);dalga(s(94),t9k,.16);simsek(s(94)+1.1,.5);simsek(s(98)-.4,.55);simsek(s(100)+1.9,.4);simsek(s(102)-.15,.45);[fx(gicir(.7,.22),q) for q in (s(94)+2.4,s(97)+2.9,s(99)+1,s(101)+2.9)]
buz(wd(95,2),.55);fx(sonme(.9),wd(95,2)+.1);fx(slide_down(.25,1),wd(95,2)+.5)
for i,q in enumerate(SONI_):cansus(q,(1319,1047,880,784,659,523)[i],.55)
fx(tin(73,.35,3),SONI_[5]+.3);fx(boom(.55),SONI_[5]+.25);fx(tin(262,.35,2.6),s(97)-.1);fx(slide_down(.35,2.2),s(98)+.1);[kalp(q,.45) for q in np.arange(s(99)+.1,s(100)-.2,1)];fx(tin(98,.4,2.4),s(100)+.4)
fx(sparkle(.5),KRP);fx(tin(784,.45,2),KRP);[fx(tin(1047*2**(k/12),.22,.5),KRP+.9+i*.35) for i,k in enumerate((0,4,7,12,7,4,0))];kagit(KRP-.2,.3);fx(tin(1175,.3,1.4),s(102)+.3);fx(whoosh(.6,.6),YAK-.6);fx(slide_up(.3,.6),YAK-.6);fx(pop(.7),YAK);fx(bark(.55),YAK+.15);fx(bark(.45,900),YAK+.45);kos(YAK+.6,t9k,.35)
# ---------- 10 ADA ----------
fx(ruzgar(FNY-t9k,.4),t9k);dalga(t9k,t10+1,.25);fx(boom(1),t9k+.5);fx(splash(.7),t9k+.5);kos(t9k+.5,t9k+2,.4);fx(bark(.4),t9k+1.3);fx(tik(1.6,.7),FNY);fx(roket(.7,.3),FNY);st('fanfare',FNY+.02,.42);fx(tin(523,.6,3),FNY);fx(tin(784,.45,3),FNY+.06);fx(sparkle(.6),FNY+.15)
fx(slide_down(.35,1.3),KYS[0]);fx(whoosh(.7,.8),KYS[0]);karduf(KYS[0]+.62,1);fx(roket(1.1,.45),KYS[0]+.5);fx(gicir(.9,.5),KYS[0]+.6);zilk(KYS[1]-.2,.4,5);fx(thud(.9),KYS[1]);fx(pof(.7),KYS[1])
dalga(t10+.8,t10m,.07);dalga(t10n,t11,.06);horla(s(105)+2.4,.09);fx(pop(.4),s(105)+.2);fx(tin(1047,.25,1.6),s(106)+.4);muhur(MHR[3],.62);cansus(s(107)+1.2,523,.22);fx(tin(196,.3,2.4),e(108)-.2);fx(tin(262,.35,3),s(110)-.15);fisilti(FSL[2],.55);fx(tin(98,.3,2.4),s(113)+.4);[fx(tick(.3),s(113)+1.2+i*.5) for i in range(5)]
yank(s(114)+1.1,.35,82);st('drumroll',KTA[0]-1,.28);fx(gicir(KTA[1]-KTA[0]+.1,.7),KTA[0]-.05);fx(clank(.8),KTA[1]-.05);fx(boom(1),KTA[1]-.05);fx(tada(.3),KTA[1]);fx(sparkle(.6),KTA[1]);fx(balina(2,.3,220),KTA[1]);fx(slide_up(.12,1.2),KGT[0]);[fx(tin(1568-131*i,.18,1),KGT[0]+.2+i*.2) for i in range(6)];kagit(KGA-.1,.4,.5);fx(bonk(.22),e(115)+.04);kagit(s(116)+.1,.35);fx(tin(196,.35,2.6),e(117)-.3);fx(tin(523,.3,2.4),s(119)-.05)
fx(don(.25),t10m-.05);[fx(tin(1047*2**(k/12),.16,1.2),t10m+.3+i*.55) for i,k in enumerate((0,4,7,12,11,7,9,5,7,4,2,0))];fx(tin(1319,.28,2.6),s(121)+1.2);fx(don(.2),t10n-.05);fx(tin(659,.3,2.2),s(122)-.1);[(fx(pop(.25),q),fx(tin(784*2**(k/12),.25,1.2),q)) for q,k in ((s(123)+.1,0),(s(123)+1,2),(s(124)+.1,4),(s(125)+.2,7))];fx(sparkle(.4),s(126)+.6);fx(tada(.25),e(126)-.3)
for i,q in enumerate(YNI_):can(q,(523,587,659,784,880,1047)[i],.6);fx(sparkle(.22),q+.03)
st('fanfare',YNS,.4);[can(YNS+.02*i,f,.35,3) for i,f in enumerate((523,784,1047))];fx(boom(.9),YNS);alkis(YNS+.1,s(128)-.4,.12);muhur(MHR[4],.5) if MHR[4]<YNI_[0]-.1 else None;[can(s(128)+1.9+i*.25,(784,988,1175,1568)[i],.18,1.5) for i in range(4)];fx(tin(131,.35,2),s(129)-.05);saatler(s(129),s(130),.25);fx(tin(1047,.35,2),s(131)+.1);fx(gicir(.4,.4),s(132)+.8);zilk(s(132)+1.2,.35,5)
# ---------- 11 DÖNÜŞ ----------
turbo(s(132)+2.1,t11u,.16);fx(whoosh(.6,.7),t11-.45);fx(tik(.5,1.4),t11+.2);fx(tin(1319,.25,1.2),t11+.3);[hav(t11a+q,.5,310) for q in (.12,.5,.95,1.35)];alkis(t11c,t11u+.2,.18);cingir(t11c,t11u,.05);zilk(t11c+.6,.3,5);[fx(pop(.18),s(134)+.5+i*.6) for i in range(6)];fx(tin(784,.22,2.4),s(134)+2.5)
karduf(t11b+.62,.9);fx(whoosh(.5,.7),t11b);fx(gicir(.6,.4),t11b+.6);zilk(t11b+1,.45,6);fx(thud(.7),t11b+1.12);fx(tada(.22),s(135)+.1);[kagit(ACL[0]-.1+i*.2,.5,.3) for i in range(4)];fx(pop(.9),ACL[1]);fx(tada(.42),ACL[1]);fx(sparkle(.55),ACL[1]+.1);zilk(s(136)+1.2,.25)
[fx(tin(784*2**(k/12),.22,1),s(137)+.2+i*1.05) for i,k in enumerate((0,2,4,5,7))];fx(tin(262,.35,2.6),s(138)-.1);fx(tin(523,.25,1.8),s(139)+1.2);fx(sparkle(.5),s(140)+.5);fx(tin(1047,.35,2.4),s(140)+.5);fx(tin(659,.25,2.6),s(141)+2.8);kos(SRL-.5,SRL,.25);fx(pof(.5),SRL);fx(squeak(.35),SRL+.05);fx(sparkle(.4),SRL+.15);fx(tin(784,.3,2.4),SRL+.1)
[(fx(boom(1.1),s(n)),fx(tin(523*2**((n-144)/6),.55,1.1),s(n)),fx(pop(.4),s(n))) for n in (144,145,146)];fx(tin(1319,.3,1),s(143)+.1);saatler(s(143)+.5,s(144),.3)
st('fanfare',SIF,.45);fx(boom(1.5),SIF);fx(tada(.35),SIF+.1);alkis(SIF+.1,t12g+.4,.25);cingir(SIF+.1,t12g,.06);fx(bark(.35),SIF+.55);dino(SIF+.9,.3);fx(bark(.3,900),SIF+1.4)
for r in range(4):
    for i,h in enumerate(HVFL):
        q=SIF+h[0]-.35+r*4.7
        if q<t12+2.6:havai(q,(.8 if q<t12g else .4 if q<t12-1 else .12),i+r*9)
karbas(t12g+.1,t12g+1,.1);zilk(s(148)+1.6,.3,4);fx(pop(.25),s(148)+3);karduf(GID+.25,.8);turbo(GID,GID+2.2,.22);fx(whoosh(.9,1.2),GID+.1);fx(slide_up(.25,1.2),GID+.2);[zilk(GID+.3+i*.4,.4-.07*i,5) for i in range(5)];fx(sparkle(.4),GID+1);fx(squeak(.25),s(149)+.1)
# ---------- 12 SON ----------
fx(ruzgar(tSON-t12,.05),t12);horla(t12+1.2,.07);fx(purr(.12,1.3),t12+2.6);fx(tin(392,.2,1.8),s(151)-.1);kagit(s(151)+1.4,.12,.5);[fx(squeak(.12),CHP-.8+i*.2) for i in range(3)];cuvalhap(CHP-.12,.95);karduf(CHP+.2,.6);fx(boing(.3),CHP+.3);zilk(CHP+.35,.3,4);fx(gasp(.25),CHP+.75)
yank(s(153)-.1,.35,82);horla(s(153)+1.3,.09);fx(tin(98,.45,3),e(153)+.02);[kalp(q,.45) for q in np.arange(s(154)-.3,KPI-.2,.72)];fx(gicir(.5,.4),KPI-.2);fx(pop(.7),KPI);fx(balina(1.7,.3,190),KPI+.05);[fx(tin(1568,.35,1),KPI+.35+i*.14) for i in range(2)];fx(squeak(.35),KPI+.6);st('drumroll',tSON-1.1,.3)
st('hit',tSON,.5);fx(boom(1.6),tSON);zilk(tSON+.1,.45,6);zilk(tSON+.9,.3,5);fx(sparkle(.4),tSON+.2)
# ---------- konuşma ----------
from scipy.signal import butter,sosfilt,fftconvolve,sosfiltfilt
from scipy.ndimage import maximum_filter1d,minimum_filter1d,gaussian_filter1d
_t0='\n'.join(_S);exec(_t0[_t0.index('def bnd('):_t0.index('def perde(')]);exec(_t0[_t0.index('def maske('):_t0.index('# KORVAN')])
vS=sum(kat_(k) for k in 'PTHBN')
_vb=sosfilt(butter(4,[300,4000],'band',fs=SR,output='sos'),vS);_lv={};_g=np.ones(len(vS))# fısıltıyla okunan replikleri aynı kişinin ortancasına yaklaştır (en çok +4 dB)
for l in L:_x=_vb[int(l['s']*SR):int(l['e']*SR)];_q=np.abs(_x)>.006;l['lv']=20*np.log10(np.sqrt((_x[_q]**2).mean())+1e-9) if _q.sum()>500 else -99;_lv.setdefault(l['who'],[]).append(l['lv'])
for n,l in enumerate(L):
    k=min(4,np.median(_lv[l['who']])-.8-l['lv'])
    if 0<k and l['lv']>-90:_g[int((l['s']-.03)*SR):int((l['e']+.06)*SR)]=10**(k/20);print('replik',n+1,'+%.1f dB'%k)
vS=vS*gaussian_filter1d(_g,.012*SR)
mO=maske([(t3o,t3p),(t8,t9)],.1);y=esit(oda(vS,.5,.10,300,5000),vS);v=vS*(1-mO)+y*mO            # ev ve fırın: hafif oda
mA=maske([(t10m,t10n)],.15);y=esit(oda(vS,1.5,.22,300,5000),vS);v=v*(1-mA)+y*mA                 # eski anı: uzak yankı
mF=maske([(BAC2+.5,KAY)],.05);y=esit(oda(vS,.35,.14,250,3800),vS);v=v*(1-mF)+y*mF               # baca içi
w=wave.open('voice_son.wav','w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(v,-1,1)*32767).astype(np.int16).tobytes());w.close()
_k=_t0[_t0.index('F=F[:N];U=U[:N]'):_t0.index('BB=[0,t2')];exec(_k)
BB=[0,t2,t2c,t3,t3o,t4,t5,t5c,t5e,t6b,TRB,t6k,t7,t7s,t7e,t8,t9,s(94),t9k,t10,s(107),KTA[0],t10m,t10n,YNI_[0],t11,t11b,s(137),SIF,t12g,t12,tSON,D];B=list(zip(BB[:-1],BB[1:]))
for a,b in B:i,j=int(a*SR),int(b*SR);print('%6.1f-%6.1f ses %.1f fx %.1f müzik %.1f toplam %.1f'%(a,b,db(v[i:j]),db(F[i:j]),db((U*g[:,None])[i:j]),db(o[i:j])))
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());w.close()
