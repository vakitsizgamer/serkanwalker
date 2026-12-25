from kit import *
AD=('kagit',15,12);mix=lambda a,b,u:a+(b-a)*u
CEK=(2.2,4.0,5.6)
dai=lambda r,n=40,a=0,k=0:[((r+a*math.cos(k*2*math.pi*i/n))*math.cos(2*math.pi*i/n),(r+a*math.cos(k*2*math.pi*i/n))*math.sin(2*math.pi*i/n)) for i in range(n)]
def kur(cam):
    global cip,P,T,H,D,C,N,pr,gun,bul,kar,den,balik,fon,ipler,yir,sahne_,kapali
    gok('8A5A78','5A3F74',.75);isik('AREA',(-4,-9,9),(0,0,2),1500,'FFE6BE',size=3);isik('AREA',(5,-9,8),(0,0,2),900,'FFD6E2',size=3);isik('AREA',(0,6,8),(0,7,1),700,'FFE0A8',size=3)
    k=lambda c:mat(c,'kagit')
    for i in range(14):kutu((.98,9,.3),mat(('C98D55','BC7F48')[i%2],'mat'),None,(-6.5+i,1.5,-.15),yu=.03)
    kutu((16,.3,2.4),k('B4434F'),None,(0,-3.0,-1.36),yu=0)
    for i in range(9):karton(dai(.32),k('FFD86B'),None,(-4+i,-3.2,-.95),.06)
    # cerceve
    for s in(-1,1):karton([(0,-.3),(.75,-.3),(.75,11.5),(0,11.5)],k('E0A93F'),None,(s*3.55+(-.75 if s<0 else 0),-2.6,0),.15)
    P_=[(-4.6,9.6)]+[(-4.4+i*.4,9.6-(.55 if i%2 else .1)) for i in range(23)]+[(4.6,9.6),(4.6,13),(-4.6,13)];karton(P_,k('D5505C'),None,(0,-2.5,-.3),.12,kenar=0)
    # fon (devrilecek)
    fon=bos('fon',None,(0,1.6,0));karton([(-4.4,0),(4.4,0),(4.4,10.4),(-4.4,10.4)],k('9EDCF7'),fon,kal=.08)
    karton([(-4.4,0)]+[(-4.4+i*.4,2.6+.9*math.sin(i*.42)+.3*math.sin(i*1.1)) for i in range(23)]+[(4.4,0)],k('7CC96B'),fon,(0,-.15,0))
    karton([(-4.4,0)]+[(-4.4+i*.4,1.5+.6*math.sin(i*.6+2)) for i in range(23)]+[(4.4,0)],k('A5DE7A'),fon,(0,-.35,0))
    for x,z,c in((-2.9,2.2,'3FA35A'),(2.7,2.4,'F59A5A'),(-1.2,2.7,'F28FB4')):karton([(-.12,-1),(.12,-1),(.1,.3),(-.1,.3)],k('9A6338'),fon,(x,-.28,z));karton(dai(.75,40,.08,8),k(c),fon,(x,-.33,z+.8),kenar=.07)
    # asili parcalar
    gun=bos('gun');karton(dai(1.15,48,.22,12),k('FFB02E'),gun,(0,.05,0),kenar=.08);karton(dai(.82),k('FFD84A'),gun,(0,-.05,0));bul=[]
    for x,z in((-2.0,8.3),(.7,8.9),(2.2,7.9)):g=bos('b',None,(x,.9,z));karton([(1.05*math.cos(a)*(1+.13*abs(math.sin(3.5*a))),.55*math.sin(a)*(1+.13*abs(math.sin(3.5*a)))) for a in[2*math.pi*i/60 for i in range(60)]],k('FFFFFF'),g,kenar=0);bul.append((g,x,z))
    ip=lambda x:fitil([(0,0,0),(0,0,9)],.025,k('F5E3BC'));ipler=[ip(0) for _ in range(4)]
    r=random.Random(5);kar=[]
    for i in range(46):kar.append((karton(dai(.13+.05*(i%3),12,.05,6),k('FFFFFF'),None,(0,0,0),.02),r.uniform(-3.3,3.3),r.uniform(-1.8,.8),r.uniform(0,8),r.uniform(1.6,3)))
    den=[]
    for j,(y,c) in enumerate(((.6,'2F7FD0'),(-.75,'46A7E8'),(-1.9,'7CD0F5'))):den.append((karton([(-5.5,-2.2)]+[(-5.5+i*.1,.28*abs(math.sin(i*.1*2.6))) for i in range(111)]+[(5.5,-2.2)],k(c),None,(0,y,0),.05),y,j))
    balik=bos('balik');karton([(.62*math.cos(a),.36*math.sin(a)) for a in[2*math.pi*i/30 for i in range(30)]],k('FF8A3C'),balik,kenar=.05);karton([(.5,0),(1.0,.35),(1.0,-.35)],k('FF6B4A'),balik,(0,-.02,0));karton(dai(.08,16),k('1B1B1F'),balik,(-.3,-.06,.08));karton(dai(.13,16),k('FFFFFF'),balik,(-.3,-.04,.08))
    P,T,H,D,C,N=[kars(a,'kagit') for a in 'PTHDCN']
    # cubuk kuklalar
    for c in(P,T,H):fitil([(0,1.0,-c.R*.9),(0,1.0,-c.R-2.5)],.07,mat('E8C48A','mat'),c.ic)
    cip=bos('cip',None,(3.0,-1.15,0));fitil([(0,0,0),(0,0,9)],.045,k('FFD86B'),cip);karton(dai(.17,20),k('FF6B4A'),cip,(0,-.03,0));karton([(-.1,-.15),(.1,-.15),(.2,-.6),(-.2,-.6)],k('FF6B4A'),cip)
    # perde
    pr=[]
    for s in(-1,1):
        g=bos('perde',None,(s*3.9,-1.95 if 0 else -2.2,0));V=[];n=60
        for z in(-.1,10.2):
            for i in range(n+1):V.append((-s*4.0*i/n,.22*math.sin(i/n*math.pi*14),z))
        me=ag('pr',V,[(i,i+1,n+2+i,n+1+i) for i in range(n)]);me.materials.append(k('E0525F'));ob('pr',me,None,g);karton([(0,0),(-s*4.0,0),(-s*4.0,.35),(0,.35)],k('FFD86B'),g,(0,-.3,-.05),.04);pr.append(g)
    # kulis
    kutu((9,.2,11),mat('7A5A94','mat'),None,(0,6.6,5),yu=0);kutu((3.4,1.2,1.0),mat('B87A45','mat'),None,(0,4.6,.5))
    for x,z,b in((-3,.6,1.2),(3.1,.55,1.1),(-2.9,1.65,.8)):kutu((b,b,b),mat('C98D55','mat'),None,(x,5.0,z))
    top(.3,mat('FFE9A8','isik',5),None,(0,4.6,6.2));fitil([(0,4.6,6.4),(0,4.6,11)],.03,mat('2A2A30'))
    for i,x in enumerate((-.55,.6)):
        q=bos('mis',None,(x,3.75,1.0));sil(.22,.45,mat(('E8453C','FFFFFF')[i]),q,r2=.3,yu=.02)
        for j in range(9):top(.1,mat('FFF6D8','mat'),q,(.17*math.cos(j*2.4)*(j%3)/2,.17*math.sin(j*2.4)*(j%3)/2,.47+.05*(j%2)),seg=10,ring=7)
    yir=[]
    for i in range(3):g=karton(dai(1.25,26,.22,13),k('FFFFFF'),None,(0,0,-9),.04,rot=(math.pi/2,0,0));yir.append(g)
def poz(t,cam):
    n=int(t*12);cag=8.3<t<9.9;DV,DK=10.6,11.35;dev=(ss(DV,DK,t)**2.2)*math.pi/2;yk=t>=DK
    ac=ss(-.35,.95,t);kp=0
    if t>14.2:kp=ss(14.2,14.75,t)
    for g in pr:g.scale=(mix(1.0,.16,ac) if t<14.2 else mix(.16,1.02,kp),1,1)
    c1,c2,c3=[t-a for a in CEK]
    # gunes
    tel=ss(0,.5,c1)
    gz_=7.6 if c1<0 else mix(7.6,2.95,min(1,(c1/.42)**2)) if c1<.42 else 2.95+.5*abs(math.sin((c1-.42)*9))*math.exp(-(c1-.42)*4);gx=mix(1.7,0,min(1,max(0,c1/.42)))
    if t>3.9:w=ss(3.9,4.3,t);gz_,gx=mix(2.95,7.4,w),mix(0,1.7,w)
    if cag:gz_=4.6+2.6*math.sin(t*9);gx=1.6
    if t>9.9:gz_,gx=7.4,1.7
    git(gun,(gx,-1.25 if c1>0 and t<4.1 else .7,gz_),(0,.12*math.sin(t*5)+(t*3 if cag else 0),0));gor(gun,not yk)
    for i,(g,x,z) in enumerate(bul):
        zz=z-1.6*ss(0,.4,c2)*(1-ss(5.4,5.8,t))+(1.4*math.sin(t*10+i*2)-1.2 if cag else 0);git(g,(x+.12*math.sin(t*1.5+i),.9+i*.16 if c2<0 else -.4+i*.16,zz));gor(g,not yk)
    for i,o in enumerate(ipler):
        q=[(gx,gun.location.y+.1,gz_+1.0)]+[(g.location.x,g.location.y+.05,g.location.z+.5) for g,_,_ in bul];o.location=q[i];o.hide_render=yk
    kr=(4.1<t<5.8) or cag
    for o,x,y,f,v in kar:
        o.hide_render=not kr
        if kr:z=8-((t-4.0 if t<6 else t-8.0)*v+f*.55)%8 ;o.hide_render=t<6 and z>8-(t-4.0)*v*1.0 and 0;o.location=(x+.3*math.sin(t*2+f),y,z);o.rotation_euler=(0,t*2+f,0)
    dn=ss(0,.45,c3)*(1-ss(7.6,8.0,t)) if not cag else .75+.3*math.sin(t*11)
    if t>9.9:dn=1-ss(9.9,10.1,t)
    for o,y,j in den:o.location=(.35*math.sin(t*3.2+j*1.7),y,-.6+(1.0-.12*j+.12*math.sin(t*4+j*2))*dn*1.0-(1-dn)*1.2);o.hide_render=dn<.02
    bz=(t-6.3)/.9;balik.location=(1.6-3.3*bz,-1.3,.3+5.6*bz*(1-bz)*1.0);balik.rotation_euler=(0,-.9+1.8*bz,0);gor(balik,0<bz<1 or (cag and 0));
    # karakterler (cubuk kukla: hafif sallanir)
    sl=lambda a:.05*math.sin(t*3+a);YP=0 if t<DK else 0
    dn2=dn*(.5+.12*math.sin(t*5))
    us=(titr:=.05*(-1)**n*(4.5<t<5.6 or 10.0<t<DK))
    yz=yayl(t,DK,.35,16,5)
    H1=S(t,[(0,0)]);hx=K(t,[(0,-2.35),(7.0,-2.35),(7.9,-2.1)]);kis=lambda b:.12*(-1)**n if b else 0
    P.poz((0+titr,-.9,dn2),sq=yayl(t,2.62,.35)+yz+(.18*ss(1.1,1.4,t)*(1-ss(1.6,1.9,t))),rol=sl(0)+(.28*ss(1.1,1.4,t)*(1-ss(1.6,1.9,t)))+(.2*math.sin(t*6)*(dn>.3)),gz=S(t,[(0,(0,0)),(2.25,(.4,.95)),(2.7,(0,0)),(3.2,(.9,0)),(4.4,(0,.8)),(5.7,(0,-.9)),(6.4,(.6,.4)),(6.9,(-.6,.3)),(7.3,(.9,.1)),(8.4,(-.8,.6)),(9.1,(.8,.6)),(9.9,(0,0)),(10.7,(0,.95)),(DK,(0,0)),(12.0,(.9,.1)),(12.6,(-.9,.1)),(13.1,(0,.9)),(13.7,(0,0))]),ag=S(t,[(0,'gul'),(.8,'ac'),(2.25,'o'),(2.7,'duz'),(4.4,'uz'),(5.7,'o'),(7.2,'uz'),(8.3,'o'),(9.9,'gul'),(10.7,'o'),(DK,'duz'),(13.1,'o'),(13.7,'gul')]),ky=S(t,[(0,.03),(2.25,.1),(2.7,-.02),(5.7,.1),(9.9,.03),(10.7,.12),(DK,.0),(13.1,.1)]),lid=(1.35<t<1.7) or kirp(t,2.6,3.5,5.2,7.5,9.95,DK,12.4),kol=S(t,[(0,(din,din)),(.8,(sal,sal)),(1.2,((.7,-.5,.8),(1.2,-.1,.3))),(1.9,(din,din)),(4.4,(kork,kork)),(5.7,(sal,sal)),(7.4,(din,din)),(8.3,(sal,sal)),(9.9,(din,din)),(10.7,(sal,sal)),(DK,(din,din))]))
    ipk=any(0<=t-a+.35<.45 for a in CEK) or cag
    T.poz((2.25+titr,-1.0,dn2*.9),sq=yz+.08*ipk*(n%2),rol=sl(1)+(.15*(-1)**n if cag else 0),gz=S(t,[(0,(-.8,0)),(1.7,(.8,.9)),(2.3,(-.9,.3)),(3.5,(.8,.9)),(4.2,(-.6,.5)),(5.2,(.8,.9)),(5.8,(-.8,-.2)),(6.6,(-.8,.3)),(7.6,(-.9,.1)),(8.3,(.8,.9)),(9.9,(0,0)),(10.7,(0,.95)),(DK,(-.8,0)),(12.6,(0,0)),(13.1,(0,.9)),(13.7,(0,0))]),ag=S(t,[(0,'gul'),(2.3,'o'),(2.9,'ac'),(4.4,'o'),(4.9,'uz'),(5.8,'ac'),(8.3,'o'),(9.9,'duz'),(10.7,'o'),(DK,'uz'),(13.1,'o'),(13.7,'ac')]),ky=S(t,[(0,0),(2.3,.08),(8.3,.1),(DK,0),(13.1,.08)]),lid=kirp(t,1.5,3.3,4.7,7.0,DK,12.9),kol=(din,(.75,(.95 if n%2 else .55) if cag else 1.0-.55*ss(0,.3,min(abs(t-a)+(.0) for a in CEK)*-1+.3),.3)) if ipk else S(t,[(0,(din,din)),(1.75,(din,(.75,1.0,.3))),(2.35,(din,din)),(2.9,(sal,sal)),(3.6,(din,(.75,1.0,.3))),(4.5,(kork,kork)),(5.2,(din,(.75,1.0,.3))),(5.9,(sal,sal)),(7.4,(din,din)),(9.9,(kork,kork)),(DK,(din,din)),(13.7,(sal,din))]))
    H.poz((hx+titr,-.95,dn2*.8),sq=yz+.1*(7.95<t<8.3),rol=sl(2)+(.12*(-1)**n if cag else 0)+(.12*math.sin(t*14)*(7<t<7.9)),gz=S(t,[(0,(.7,0)),(2.4,(.9,.3)),(4.3,(0,.9)),(5.7,(0,-.9)),(6.9,(.9,.3)),(7.9,(-.8,.9)),(8.4,(.5,.9)),(9.9,(0,0)),(10.7,(0,.95)),(DK,(.8,0)),(12.6,(0,0)),(13.1,(0,.9)),(13.7,(0,0))]),ag=S(t,[(0,'gul'),(2.6,'o'),(3.3,'duz'),(4.4,'uz'),(5.7,'o'),(6.9,'uz'),(7.6,'ac'),(8.4,'o'),(9.9,'gul'),(10.7,'o'),(DK,'duz'),(13.1,'o'),(13.7,'ac')]),ky=S(t,[(0,0),(2.6,.1),(6.9,-.04),(8.4,.12),(9.9,.02),(10.7,.12),(DK,.02),(13.1,.1)]),ka=S(t,[(0,0),(6.9,-.25),(8.4,.25),(9.9,0)]),lid=kirp(t,1.2,3.9,6.2,DK,12.2),kol=((.75,.95 if n%2 else .5,.3),din) if cag else S(t,[(0,(din,din)),(4.4,(kork,kork)),(5.7,(sal,sal)),(6.9,(din,din)),(7.7,((.75,1.1,.3),din)),(9.9,(din,din)),(10.7,(sal,sal)),(DK,(din,din)),(13.7,(din,sal))]))
    for c in(P,T,H):c.kok.scale=(.95,.07,.95)
    for i,x in enumerate(T.anl):x.rotation_euler=(0,(-1,1)[i]*.1*math.sin(t*8),0)
    qi=max([(1-abs(t-a)/.35) for a in CEK]+[0]);cip.location=(3.0,-1.15,2.35-.8*qi+(.45*math.sin(t*22) if cag else 0));gor(cip,not yk)
    fon.rotation_euler=(dev+.05*yayl(t,DK,1,20,6)*0+(.03*math.sin(t*9)*(10.0<t<DV)),0,0);fon.location=(0,1.6,.06 if yk else 0)
    for g,c,s in zip(yir,(P,T,H),(1,.9,1.1)):
        q=c.kok.location;git(g,(q[0],q[1]-.02,.46 if yk else -9),None,s*.72);g.hide_render=not yk
    # kulis: ucu oturur
    donuk=DK<t<12.7
    ufk(D,(0,4.5,1.0),0,1,gz=S(t,[(0,(0,-.3)),(11.9,(0,0)),(13.7,(0,-.4))]),ag=S(t,[(0,'ac'),(11.6,'o'),(12.9,'gul')]),lid=kirp(t,12.6,13.9));ufk(C,(-1.25,4.5,1.0),.1,1,gz=S(t,[(0,(.6,-.4)),(11.9,(.3,0))]),ag=S(t,[(0,'gul'),(12.9,'o' if n%4<2 else 'gul')]),lid=kirp(t,12.8,14));ufk(N,(1.3,4.5,1.0),-.1,1,gz=S(t,[(0,(-.6,-.4)),(11.9,(-.3,0))]),ag=S(t,[(0,'gul'),(11.7,'o'),(13.2,'gul')]),lid=kirp(t,12.4,13.6))
    for c in(D,C,N):c.kok.scale=(1,.07,1)
    # kapanista perde
    sr=.14*(-1)**n*yayl(t,DK,1,0,6) if t>DK else 0
    z=ss(2.2,2.9,t)*(1-ss(3.7,4.2,t));z2=ss(12.0,12.9,t)*(1-ss(13.4,14.1,t));kamera(cam,(0,-20.5+2.5*z+4.5*z2,4.4-.6*z-.5*z2),(0,0,4.1-1.0*z-1.6*z2+sr),36,.05,(0,-1+4.5*z2*0,1.5))
if __name__=='__main__':ana(AD,kur,poz)
