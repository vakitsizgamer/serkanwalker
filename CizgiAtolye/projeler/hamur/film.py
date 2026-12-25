"""Hamur testi: saniyede 12 poz. bak out.jpg t.. | cek [genislik ornek] -> po/%03d.jpg | sure"""
import sys,os,math,time,random
SURE=10.25;PZ=12;N=round(SURE*PZ);D=os.path.dirname(os.path.abspath(__file__))
ss=lambda a,b,t:(lambda u:u*u*(3-2*u))(min(1,max(0,(t-a)/(b-a))))
def K(t,L):
    """anahtar kareler [(t,v)..] yumusak gecis; v sayi ya da demet"""
    if t<=L[0][0]:return L[0][1]
    for (a,x),(b,y) in zip(L,L[1:]):
        if t<b:
            u=ss(a,b,t);return tuple(p+(q-p)*u for p,q in zip(x,y)) if isinstance(x,tuple) else x+(y-x)*u
    return L[-1][1]
def S(t,L):
    """basamakli deger"""
    r=L[0][1]
    for a,v in L:
        if t>=a-1e-6:r=v
    return r
goz_kirp=lambda t,*z:any(0<=t-a<.16 for a in z)
T1,TJ,TS,TP,TQ,TC=.42,3.75,4.92,6.50,6.67,7.75      # Pitir duser, Hoppo ziplar, carpar, Pofi duser, Pitir duser, kesme
din,sal=(1.12,-.35,.35),(1.08,.72,.3)
def ez(t,t0,g=.45,s=.55):
    """carpma ezilmesi: pozda ani ezil, sonra yaylan"""
    u=t-t0;return 0 if u<0 else g*math.exp(-u*5.2)*math.cos(u*17*.55/s)
def kur_film():
    global A
    from sahne import kur,bos,top,kil,fitil
    from hamur import Kar,Ufak,kasket
    A=kur();A['P'],A['T'],A['H']=Kar('P'),Kar('T'),Kar('H');h=A['h']
    top('kutuk',(.62,.55,.36),kil('A9713F',.6,1.4),None,(-.02,2.7,.28),amp=.05);top('kutust',(.5,.44,.06),kil('E9C48E'),None,(-.02,2.66,.62),amp=.03)
    A['D']=Ufak('D',(-.02,2.6,.64),0);A['C']=Ufak('C',(3.05,3.0,h(3,3)),-.3);A['N']=Ufak('N',(-3.0,3.0,h(-3,3)),.3)
    A['kas']=kasket(None,(0,0,60),.92);r=random.Random(8);A['par']=[]
    for t0,p,c,n in ((T1,(1.65,-.6,2.3),('3EC7B6','FF9EC4'),8),(TS,(-1.6,-.3,.7),('5B8DEF','FFA93B','7CCB4E'),16),(TP,(-1.6,-.6,1.5),('3EC7B6','38A9C4'),10),(TQ,(-1.6,-.6,1.5),('FF9EC4','96683C','3EC7B6'),12)):
        for i in range(n):a=r.uniform(-.2,3.34);v=r.uniform(3,7.5);A['par'].append((top('par',r.uniform(.05,.12),kil(r.choice(c)),amp=.12,seg=12,ring=8,boil=False),t0,p,(v*math.cos(a),r.uniform(0,2.2),v*abs(math.sin(a))+2)))
def koltuk(s,a):return (1.62*s*math.cos(a)+.2*math.sin(a),0,.80-1.62*s*math.sin(a)+.2*math.cos(a))
def kur_poz(n,cam):
    from hamur import kaynat,Vector
    from sahne import kamera
    t=n/PZ+1e-4;P,Q,H,h=A['P'],A['T'],A['H'],A['h'];kaynat(n)
    a=.27+(-.06*math.exp(-(t-T1)*7)*math.sin((t-T1)*20) if t>T1 else 0) if t<TS else -.27+.07*math.exp(-(t-TS)*5)*math.cos((t-TS)*21)
    A['tah'].rotation_euler=(0,a,0);R1,L1=koltuk(1,a),koltuk(-1,a);son=t>=TC
    P.goster([A['kas']],TQ+.1<t<TC);P.goster([P.kasket],son);P.goster([P.filiz],not son);Q.goster(Q.biyik+[Q.filiz],son);Q.goster([Q.ant],not son);H.goster([H.ant],son);H.goster(H.biyik+[H.kasket],not son)
    if not son:
        # ---- Pofi ----
        if t<TS:
            sp=ez(t,T1,.42);PQ=1-sp;gz=S(t,[(0,(.0,.95)),(T1,(0,0)),(.85,(-.8,.0)),(1.2,(-.9,.05)),(1.6,(-.9,-.1)),(TJ+.05,(-.8,.6)),(TJ+.25,(-.5,.95)),(4.75,(-.6,.7))])
            ag=S(t,[(0,'o'),(T1,'duz'),(.75,'gul'),(1.0,'ac'),(1.75,'gul'),(3.4,'gul'),(TJ+.08,'o'),(4.55,'uz')]);el=S(t,[(0,(sal,sal)),(T1,(din,din))]);w=(1.05,.62+.22*math.sin(t*19),.35)
            if .95<t<1.75:el=(w,din)
            if t>4.5:el=((.72,-.12,1.0),)*2
            P.poz((R1[0],-.05,R1[2]),sq=sp,rol=a*.35,yaw=S(t,[(0,0),(.85,-.35),(TJ+.2,-.15)]),kol=el,gz=gz,ag=ag,ky=S(t,[(0,.06),(T1,-.03),(.85,.05),(4.0,.10)]),ka=S(t,[(0,0),(4.0,.25)]),lid=goz_kirp(t,T1,2.1,4.35));PH=1.9*PQ+R1[2]-.10
        elif t<5.7:u=t-TS+.04;P.poz((R1[0]+.5*u,0,1.0+21*u),uz=.42*math.exp(-u*2),rol=2.2*u,gz=(0,-.9),ag='o',ky=.12,ka=.25,kol=((1.1,-.75,.2),)*2)
        # ---- Pitir ----
        if t<T1:Q.poz((R1[0]-.05,-.1,R1[2]+1.85+8.6*(T1-t)+5*(T1-t)**2),uz=.22,gz=(0,-.7),ag='ac',ky=.05,kol=(sal,sal))
        elif t<TS:
            sq=ez(t,T1+.03,.5);gz=S(t,[(0,(0,0)),(.85,(-.8,-.1)),(TJ+.05,(-.8,.6)),(TJ+.25,(-.5,.95)),(4.75,(-.6,.7))]);el=(din,din)
            if 1.05<t<1.8:el=(din,(1.05,.62+.22*math.sin(t*19+1.5),.35))
            if t>4.5:el=((.8,-.1,1.05),)*2
            Q.poz((R1[0]-.05,-.1,PH),sq=sq,yaw=S(t,[(0,0),(.85,-.35),(TJ+.2,-.15)]),rol=.05*math.sin(t*3),kol=el,gz=gz,ag=S(t,[(0,'duz'),(.75,'ac'),(2.0,'gul'),(3.4,'ac'),(TJ+.08,'o'),(4.55,'uz')]),ky=S(t,[(0,0),(.85,.05),(4,.08)]),lid=goz_kirp(t,T1,1.95,4.42))
        elif t<5.7:u=t-TS+.04;Q.poz((R1[0]+.2-.5*u,-.1,2.9+27*u),uz=.45*math.exp(-u*2),rol=-3.0*u,gz=(0,-.9),ag='ac',ky=.08,kol=((1.1,-.75,.2),)*2)
        for i,x in enumerate(Q.anl):x.rotation_euler=(0,(-1,1)[i]*(.10*math.sin(t*9)+(.45*math.exp(-(t-T1)*4) if t>T1 else -.35)+(-.5 if t>TS else 0)),0)
        # ---- Hoppo Dayi ----
        y=-1.75;g=h(-1.62,y)
        if t<2.5:
            u=ss(1.30,2.42,t);f=u*4;hp=abs(math.sin(f*math.pi));H.poz((-5.0+3.62*u,y,g+.42*hp),sq=.16*(1-hp)*(0<u<1),uz=.08*hp,yaw=.45,rol=.10*math.sin(f*math.pi*2)*(u<1),gz=(.8,.1),ag='gul',ky=.04,kol=((1.1,-.1+.3*math.sin(f*6.28),.4),(1.1,-.1-.3*math.sin(f*6.28),.4)))
        elif t<3.35:H.poz((-1.38,y,g),sq=.05*math.sin((t-2.5)*14)*math.exp(-(t-2.5)*2),yaw=S(t,[(0,.4),(2.84,.05)]),gz=S(t,[(0,(.8,.5)),(2.84,(0,0))]),ag=S(t,[(0,'gul'),(2.92,'ac')]),ky=S(t,[(0,.02),(2.66,.10),(2.84,.03),(2.92,.12),(3.0,.03),(3.09,.12),(3.17,.05)]),lid=goz_kirp(t,2.76),kol=S(t,[(0,(din,din)),(2.92,(din,(.55,-.42,1.12)))]))
        elif t<TS:
            if t<TJ:H.poz((-1.38,y,g),sq=K(t,[(3.35,0),(3.55,.30),(TJ,.37)]),yaw=.15,gz=(.3,.8),ag='gul',ky=-.02,ka=-.2,kol=K(t,[(3.35,din),(3.55,(1.1,-.72,-.1))]) and ((1.12,-.68,-.05),)*2)
            elif t<4.4:u=t-TJ+.05;H.poz((-1.38-.24*ss(0,.4,u),y+1.7*ss(0,.5,u),g+24*u),uz=.38,gz=(0,.9),ag='ac',ky=.1,kol=(sal,sal))
            else:u=TS-t;H.poz((L1[0],-.05,L1[2]+30*u+(0 if u>.03 else 0)),uz=.25,gz=(.2,-.9),ag='ac',ky=.1,kol=(sal,sal))
        elif t<TP:
            H.poz((L1[0],-.05,L1[2]),sq=ez(t,TS,.52),rol=a*.35,yaw=S(t,[(0,0),(5.70,.35),(6.05,0)]),gz=S(t,[(0,(0,0)),(5.70,(.9,-.1)),(6.05,(.1,.95))]),ag=S(t,[(0,'duz'),(5.1,'ac'),(5.70,'duz'),(6.05,'o')]),ky=S(t,[(0,-.03),(5.1,.06),(5.70,.02),(6.05,.13)]),ka=S(t,[(0,0),(6.05,.3)]),pk=S(t,[(0,1),(6.13,.62)]),lid=goz_kirp(t,TS,5.86),kol=S(t,[(0,(din,din)),(5.1,(sal,sal)),(5.45,((1.1,.55,.3),(1.1,.55,.3))),(5.62,(din,din)),(6.13,((.72,-.05,1.05),)*2)]))
        if t>=6.2:
            x,z=L1[0]+.05,L1[2];e=lambda t0:.70*min(1,(t-t0+.09)/.17) if t>=t0 else 0;fh=e(TP);fp=e(TP+.0) if t>=TQ-.01 else .35*(t>=TP);ft=e(TQ);hh=lambda R,f:2*R*(1-.80*f);r=-.09;tit=.03*math.sin((t-TP)*26)*math.exp(-(t-TP)*3) if t>TP else 0;lp=((1.10,.05,.30),(1.10,.05,.30))
            if t>=TP:H.poz((x,-.05,z),flat=fh+tit,rol=r,gz=(-.3,0),ag='uz',ky=-.04,kol=lp,lid=t<7.0 or goz_kirp(t,7.3))
            zp=z+hh(1.1,fh)-.05;zt=zp+hh(.95,fp)-.05
            P.poz((x+.12,-.10,zp if t>=TP else z+2.1+19*(TP-t)),flat=fp+tit if t>=TP else 0,uz=.25*(t<TP),rol=r*1.5*(t>=TP),gz=(.4,0),ag='uz' if t>=TP else 'o',kol=lp if t>=TP else (sal,sal),lid=TP<=t<7.17 or goz_kirp(t,7.5))
            Q.poz((x-.06,-.14,zt if t>=TQ else z+2.4+19*(TQ-t)),flat=ft+tit if t>=TQ else 0,uz=.25*(t<TQ),rol=-.05*(t>=TQ),gz=(0,-.3),ag='uz' if t>=TQ else 'ac',kol=lp if t>=TQ else (sal,sal),lid=TQ<=t<7.34)
            if t>=TP:H.goster([H.kasket],0)
            tk=7.17;ust=zt+hh(.82,ft)-.03;kz=ust+(11*(tk-t) if t<tk else .30*abs(math.sin((t-tk)*13))*math.exp(-(t-tk)*6));A['kas'].location=(x-.10,-.12,kz);A['kas'].rotation_euler=(0,-.12+(2.0*(tk-t) if t<tk else .15*math.sin((t-tk)*20)*math.exp(-(t-tk)*5)),0)
            for i,xx in enumerate(Q.anl):xx.rotation_euler=(0,(-1,1)[i]*(.9 if t>TQ else -.4),0)
        elif t>=5.7:
            for c in (P,Q):c.kok.location=(0,0,60)
        if t<1.3:H.kok.location=(0,0,-60)
        H.kasket.location=(0,0,1.1*(.735+max(0,H.yuz.sonky)))
    else:
        Q.yuz.disgiz=1;u=t-TC;fl=K(u,[(0,.9),(.09,.5),(.18,0)]);yay=lambda d:(.30*math.exp(-(u-d)*5)*math.sin((u-d)*20) if u>d else 0);b=lambda d:dict(flat=fl) if u<.17 else dict(uz=max(0,yay(d)),sq=max(0,-yay(d)))
        P.poz((-1.72,-.7,h(-1.72,-.7)),yaw=S(t,[(0,.05),(8.6,.4),(9.5,.1)]),gz=S(t,[(0,(0,0)),(8.6,(.9,-.35)),(9.5,(0,0))]),ag=S(t,[(0,'gul'),(8.85,'o'),(9.5,'ac')]),ky=-.09,lid=goz_kirp(t,8.35),kol=S(t,[(0,(din,din)),(9.5,(din,(.98,.78,.35)))]),**b(.15))
        P.kasket.rotation_euler=(0,S(t,[(0,.05),(9.5,.18),(9.67,.10),(9.84,.2),(10.0,.12)]),0)
        Q.poz((-.08,-3.7,h(0,-3.7)),gz=S(t,[(0,(0,0)),(8.77,(0,-.95)),(9.35,(0,0))]),ag=S(t,[(0,'gul'),(9.35,'ac')]),ky=S(t,[(0,0),(8.77,.06)]),lid=goz_kirp(t,8.45,9.27),rol=S(t,[(0,0),(9.35,.05),(9.52,-.05),(9.69,.05),(9.86,-.05),(10.02,.05)]),kol=S(t,[(0,(din,din)),(9.35,((1.16,.12,.3),(1.16,.12,.3)))]),**b(.17))
        w=S(t,[(0,0),(8.93,.10),(9.01,-.08),(9.10,.10),(9.18,-.08),(9.27,0),(9.52,.08),(9.69,-.06),(9.86,.08)])
        for i,o in enumerate(Q.biyik):o.rotation_euler=(0,(-1,1)[1-i]*w,0)
        H.poz((1.62,-.7,h(1.62,-.7)),yaw=S(t,[(0,-.05),(8.6,-.45),(9.2,-.1),(9.6,-.2)]),gz=S(t,[(0,(0,0)),(8.6,(-.9,-.35)),(9.2,(0,0)),(9.6,(-.5,-.4))]),ag=S(t,[(0,'gul'),(8.85,'o'),(9.6,'uz')]),ky=S(t,[(0,0),(8.85,.10)]),ka=S(t,[(0,0),(8.85,.3)]),pk=S(t,[(0,1),(8.85,.65),(9.6,1)]),lid=goz_kirp(t,8.4,9.45),kol=S(t,[(0,(din,din)),(8.93,((.50,-.12,1.12),(.50,-.12,1.12)))]),**b(.2))
        for i,x in enumerate(H.anl):x.rotation_euler=(0,(-1,1)[i]*(K(t,[(9.2,0),(9.6,.75)])+yay(.2)),0)
    # ---- izleyiciler ----
    dik=S(t,[(0,(.35,.55)),(T1,(.5,.1)),(1.4,(-.6,0)),(TJ+.1,(-.2,.95)),(TS,(-.6,-.1)),(TS+.12,(.2,.95)),(6.55,(-.7,.1)),(TC,(0,-.4))])
    A['D'].poz(sq=.10*max(0,math.sin(t*12)) if t>TC else ez(t,TS,.2),dz=.0,gz=dik,ag=S(t,[(0,'gul'),(TJ+.1,'o'),(TS+.4,'gul'),(TP,'o'),(TC,'gul')]),lid=goz_kirp(t,1.1,3.0,5.9,9.0))
    A['C'].poz(sq=.03*math.sin(t*3)+ez(t,TS,.25),dz=.35*max(0,math.sin((t-TS)*9)) if TS<t<TS+.34 else 0,gz=(-.8,.1),ag='o' if TS<t<5.7 else 'gul',lid=not(TS-.01<t<5.9 or 6.6<t<7.4 or t>8.9))
    A['N'].poz(sq=ez(t,TS,.15),gz=(-dik[0] if t<1.3 else (.3 if t<TS else .6),dik[1]),ag=S(t,[(0,'gul'),(TJ+.1,'o'),(TS+.4,'gul'),(TP,'o'),(TC,'gul')]),lid=goz_kirp(t,.7,2.7,5.5,8.7))
    for o,t0,p,v in A['par']:
        u=t-t0;o.hide_render=not(0<u<1.15) or (son and t0<TC)
        if u>0:z=p[2]+v[2]*u-9*u*u;o.location=(p[0]+v[0]*u,p[1]+v[1]*u,max(.08,z))
    for g,kn,p in A['kel']:
        g.location=p+Vector((.12*math.sin(t*1.3+p.x),0,.10*math.sin(t*2.1+p.x)))
        for i,w in enumerate(kn):w.rotation_euler=(0,0,(-1,1)[i]*(.95 if n%2 else .25))
    for i,g in enumerate(A['bulut']):
        g['x0']=g.get('x0',g.location.x);g.location.x=g['x0']+.10*t*(1+.3*i)
    sr=sum(.16*math.exp(-(t-q)*9)*(1 if n%2 else -1) for q in (TS,TP,TQ) if 0<=t-q<.5)
    if t<2.5:kamera(cam,(0,-17+.12*t,3.1),(0,0,3.35),36,.05,(0,-.6,2))
    elif t<3.35:kamera(cam,(-.6,-10.4+.4*(t-2.5),1.9),(-1.22,-1.7,1.55),36,.06,(-1.38,-2.8,1.4))
    elif t<5.35:kamera(cam,(0+sr,-17,3.1+sr),(0+sr,0,3.35+sr),36,.05,(0,-.6,2))
    elif t<TC:z=.45*ss(6.85,7.1,t);kamera(cam,(-1.0+sr,-12.2+2.6*z,2.9-.5*z+sr),(-1.35-.15*z+sr,0,2.35-.75*z+sr),36,.055,(-1.6,-1,1.7))
    else:kamera(cam,(0,-17.2+.35*(t-TC),6.6),(0,-1.6,1.75),36,.055,(0,-2.8,1.4))
def main():
    a=sys.argv
    if a[1]=='sure':print(N);return
    import bpy;from sahne import basla
    if a[1]=='bak':
        s,cam=basla(int(os.environ.get('W',360)),int(os.environ.get('W',360))*16//9,int(os.environ.get('SP',4)));kur_film();d=a[2]+'_k';os.makedirs(d,exist_ok=True)
        for x in a[3:]:n=round(float(x)*PZ);kur_poz(n,cam);s.render.filepath=f'{d}/{n:03d}.jpg';bpy.ops.render.render(write_still=True)
    else:
        w,sp=int(a[2]),int(a[3]);s,cam=basla(w,w*16//9,sp);kur_film();os.makedirs(D+'/po',exist_ok=True);L=[int(x) for x in a[4:]] or range(N)
        for n in L:
            f=f'{D}/po/{n:03d}.jpg'
            if os.path.exists(f) and not a[4:]:continue
            t=time.time();kur_poz(n,cam);s.render.filepath=D+'/po/gecici.jpg';bpy.ops.render.render(write_still=True);os.replace(D+'/po/gecici.jpg',f);print('POZ',n,round(time.time()-t,1),flush=True)
if __name__=='__main__':main()
