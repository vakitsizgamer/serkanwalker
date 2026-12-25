from kit import *
AD=('minik',15,24);m_=.70
def kur(cam):
    global P,T,H,D,C,N,dom,kur_,kir,pat,gun,parca,sek
    gok('EAF6FF','FFF7E8',.62);gun=isik('SUN',(-6,-8,12),(0,0,0),3.3,'FFE9C2',angle=.12);isik('AREA',(8,-6,8),(0,0,3),500,'BFE3FF',size=6)
    kutu((60,16,1),mat('C98B55'),None,(0,2,-.5),yu=.15)
    for i in range(-8,9):kutu((.05,16,.02),mat('A66C3B'),None,(i*3.1,1.9,.0),yu=0)
    for i in range(-7,8):
        for j in range(8):kutu((2.85,.3,2.85),mat(('F4FBFF','CDEBF7','F4FBFF')[(i+j)%2],r=.18),None,(i*3+(0),9.6,1.6+j*3),yu=.12)
    # tabak + kurabiye + sut
    sil(3.4,.35,mat('FFFFFF',r=.15),None,(2.6,2.1,0),r2=4.0,n=60);sut=bos('sut',None,(4.6,5.2,.3));sil(1.55,6.6,mat('FDFDFB',r=.1),sut,n=48,yu=.3);sil(.95,1.6,mat('FDFDFB',r=.1),sut,(0,0,6.5),n=40,r2=.8);sil(1.0,.7,mat('E8453C'),sut,(0,0,8),n=40,yu=.15)
    kur_=bos('kur',None,(2.6,1.7,.35));r=random.Random(5);g=bos('kg',kur_,(0,0,2.75));g.rotation_euler=(-.16,0,0);V,F=hm.kure(56,26);V=[(v[0]*2.75*(1+.02*math.sin(7*math.atan2(v[2],v[0]))),v[1]*.62,v[2]*2.75*(1+.02*math.sin(7*math.atan2(v[2],v[0])))) for v in V];me=ag('kr',V,F);me.materials.append(mat('DD9C4F','kumas'));ob('kr',me,None,g)
    for i in range(24):
        a,q=i*2.4,2.35*math.sqrt((i+.5)/24);y=-.62*math.sqrt(max(0,1-(q/2.75)**2));top((.3,.2,.27),mat('5A2F1B',r=.3),g,(q*math.cos(a),y,q*math.sin(a)),(0,a,0),seg=16,ring=10)
    parca=bos('parca');top((.75,.3,.7),mat('DD9C4F','kumas'),parca,seg=20,ring=12);top(.2,mat('5A2F1B',r=.3),parca,(.2,-.28,.1),seg=14,ring=8);top(.17,mat('5A2F1B',r=.3),parca,(-.3,-.25,-.15),seg=14,ring=8)
    dom=bos('dom');top((1.55,1.55,1.4),mat('E8392E',r=.12),dom,seg=48,ring=28)
    for i in range(6):a=i*1.047;fitil([(0,0,1.36),(.35*math.cos(a),.35*math.sin(a),1.5),(.8*math.cos(a),.8*math.sin(a),1.3)],[.09,.1,.02],mat('3F9A35'),dom)
    fitil([(0,0,1.3),(.05,0,1.75)],.08,mat('3F9A35'),dom);sek=kutu((.9,.9,.9),mat('FFFFFF','kumas'),None,(-3.3,-.6,.45),(0,0,.3),.08)
    # diger mutfak esyasi
    for x,c in((-7,'5B8DEF'),(-10.2,'FFD23F')):q=bos('bardak',None,(x,3.6,0));sil(1.25,2.9,mat(c,r=.15),q,r2=1.45);fitil(yol3([(1.35,0,.7),(2.2,0,.9),(2.2,0,2.0),(1.45,0,2.2)]),.2,mat(c,r=.15),q)
    q=bos('tuz',None,(-3.6,3.2,0));sil(.85,2.6,mat('FF9EC4',r=.15),q,r2=.75);sil(.8,.6,mat('D8DEE8',r=.2),q,(0,0,2.55),yu=.15)
    for x,y,c in((-1.8,4.8,'FFB02E'),(-13,3.5,'6FCF6A')):top((1.3,1.3,1.35),mat(c,r=.3),None,(x,y,1.3))
    for i in range(26):top(r.uniform(.05,.14),mat('DD9C4F','kumas'),None,(r.uniform(-3,6),r.uniform(-3.5,-.8),.05),seg=10,ring=6)
    P,T,H,D,N=[kars(a,'vinil') for a in 'PTHDN'];C=kars('C','vinil')
    for c in(P,T,H):c.kok.scale=(m_,)*3
    pat=bos('pati');top((1.15,1.5,.95),mat('A9AFBC','kumas'),pat);fitil([(0,.8,.2),(1.0,4,1.0),(2,8,1.5)],.85,mat('A9AFBC','kumas'),pat)
    for i in(-1,0,1):top((.36,.5,.36),mat('EEF1F6','kumas'),pat,(i*.62,-1.15,-.25),seg=18,ring=12)
    kir=sac(34,12.95,(5.6,-.5,.5),('DD9C4F','5A2F1B','F0BE7A'),hiz=(3,9),r=(.08,.25),seed=4,sure=1.6)
def poz(t,cam):
    R=dict(P=.95*m_,T=.82*m_,H=1.1*m_)
    u=ss(-.8,3.0,t)*1.0;kx=lambda o:-12.5+11.6*min(1,max(0,t/2.75))+o;kos=t<2.75
    hop=lambda f:abs(math.sin(t*11+f))*.35 if kos else 0
    # domates
    if t<2.2:dx=kx(-3.1)+.25*t;git(dom,(dx,-1.0,1.42+.12*abs(math.sin(t*9))),(0,(dx+15)/1.45,0))
    else:q=t-2.2;x0=kx(0) if 0 else (-12.5+11.6*2.2/2.75-3.1+.55);git(dom,(x0+6.5*q,-1.0-5.0*q,1.42+9.5*q-7.5*q*q),(0,(x0+15)/1.45+7*q,0))
    gor(dom,t<3.6);git(sek,None,(0,yayl(t,2.2,.5),.3))
    kule=t>=5.0;zH=0;zP=0
    HX,PX,TX=(-.95,-.95,-.95)
    # Hoppo
    hx=kx(0) if kos else -.9+K(t,[(4.8,0),(5.1,.0)]);bakK=(.75,.75);kedi=8.7
    H.poz((hx,-1.6,hop(0)),sq=(yayl(t,5.55,.25)+yayl(t,6.1,.25)+.06*math.sin(t*20)*(6.1<t<6.7)) if not kos else 0,yaw=.55 if kos else S(t,[(0,.3),(8.6,.15)]),rol=.12 if kos else 0,gz=S(t,[(0,(-.8,.3)),(1.2,(.9,0)),(2.9,(0,0)),(3.3,bakK),(5.2,(.1,.9)),(7.0,(.6,.8)),(8.7,(.35,.95)),(11.6,(.9,.6)),(13,(.9,0)),(13.7,(.1,.9))]),ag=S(t,[(0,'o'),(1.2,'ac'),(2.9,'duz'),(3.4,'o'),(4.4,'ac'),(5.5,'duz'),(6.8,'ac'),(8.7,'o'),(13.7,'ac')]),ky=S(t,[(0,.08),(5.5,-.02),(6.8,.05),(8.7,.12)]),ka=S(t,[(0,.2),(4.4,0),(8.7,.3),(13.7,0)]),pk=S(t,[(0,1),(8.7,.6),(13.7,1)]),lid=kirp(t,3.1,4.9,7.9,10.6,13.4),kol=S(t,[(0,((1.1,.1+.3*math.sin(t*22),.4),(1.1,.1-.3*math.sin(t*22),.4))),(2.75,(din,din)),(5.2,((1.05,.55,.2),)*2),(6.8,(sal,sal)),(8.2,(din,din)),(8.8,(kork,kork)),(13.7,(sal,sal))]))
    # Pofi: Hoppo'nun ustune ziplar
    tepeH=2*1.1*m_+.05
    if t<5.1:px,py,pz=(kx(1.55) if kos else .75),-1.9,hop(1.5)
    else:v=ss(5.1,5.55,t);px,py,pz=mix(.75,-.9,v),-1.9+.3*v,tepeH*v+zipla(t,5.1,5.55,.9)
    P.poz((px,py,pz),sq=yayl(t,5.55,.28)+yayl(t,6.1,.22),uz=.12*(5.1<t<5.5),yaw=.55 if kos else .25,rol=.12 if kos else .05*math.sin(t*6)*(t>5.5),gz=S(t,[(0,(-.8,.3)),(1.0,(.9,0)),(2.9,(0,.2)),(3.3,bakK),(7,(.7,.8)),(8.7,(.4,.95)),(11.6,(.9,.4)),(13,(.9,-.2)),(13.65,(0,.95))]),ag=S(t,[(0,'ac'),(2.9,'duz'),(3.4,'ac'),(5.1,'gul'),(6.8,'ac'),(8.7,'o'),(13.65,'gul')]),ky=S(t,[(0,.1),(5,.04),(8.7,.12),(13.65,.03)]),ka=S(t,[(0,.2),(3,0),(8.7,.3),(13.65,0)]),pk=S(t,[(0,1),(8.7,.6),(13.65,1)]),lid=kirp(t,3.2,6.4,8.1,10.4,14.4),kol=S(t,[(0,((1.1,.1-.3*math.sin(t*22),.4),(1.1,.1+.3*math.sin(t*22),.4))),(2.75,(din,din)),(5.1,(sal,sal)),(5.6,((1.05,.55,.2),)*2),(6.8,(sal,sal)),(8.2,(din,din)),(8.8,(kork,kork)),(13.65,(din,din))]))
    # kedi patisi kurabiyeyi iter
    it=ss(11.9,12.25,t)*.5+max(0,t-12.15)**2*9 if t>11.9 else 0;kur_.location=(2.6+it,1.7,.35-max(0,it-4.5)*1.4);kur_.rotation_euler=(0,.06*yayl(t,11.95,1)+.12*min(4,it),0);gor(kur_,t<13.0)
    kt=(2.6+it,1.25,.35+5.45)
    tepeP=tepeH+2*.95*m_
    if t<5.65:tx,ty,tz=(kx(2.95) if kos else 2.25),-2.2,hop(3)
    elif t<6.75:v=ss(5.65,6.1,t);tx,ty,tz=mix(2.25,-.9,v),-2.2+.6*v,tepeP*v+zipla(t,5.65,6.1,1.0)
    elif t<12.95:v=ss(6.75,7.25,t);tx,ty,tz=mix(-.9,kt[0],v),mix(-1.6,kt[1],v),mix(tepeP,kt[2],v)+zipla(t,6.75,7.25,1.1)
    elif t<13.1:tx,ty,tz=40,0,0
    else:v=min(1,(t-13.1)/.55);tx,ty,tz=mix(5.4,-.9,v),-1.6,mix(1,tepeP,v)+zipla(t,13.1,13.65,3.5)
    T.poz((tx,ty,tz),sq=yayl(t,6.1,.25)+yayl(t,7.25,.3)+yayl(t,13.65,.35)+(.25*ss(6.45,6.7,t)*(t<6.75)),uz=.18*(6.75<t<7.2 or 13.1<t<13.6),yaw=.55 if kos else 0,rol=(6.28*(t-13.1)/.55 if 13.1<t<13.65 else .12*kos),gz=S(t,[(0,(-.7,.3)),(.9,(.8,0)),(2.9,(0,0)),(3.3,bakK),(5.6,(-.6,.3)),(6.2,(.9,.7)),(7.3,(0,0)),(8.4,(-.3,-.8)),(9.2,(0,.0)),(9.9,(0,.95)),(11.6,(.9,.2)),(13.1,(0,0))]),ag=S(t,[(0,'ac'),(3.4,'o'),(4.2,'ac'),(8.4,'gul'),(9.2,'duz'),(9.9,'o'),(12,'ac'),(13.65,'ac')]),ky=S(t,[(0,.05),(9.2,.09),(13.65,.04)]),pk=S(t,[(0,1),(9.9,.6),(13.1,1)]),lid=kirp(t,3.0,5.3,8.3,9.6,11.2,14.2),kol=S(t,[(0,((1.1,.3*math.sin(t*22),.4),(1.1,-.3*math.sin(t*22),.4))),(2.75,(din,din)),(4.2,(din,(1.1,.6,.4))),(5.6,(sal,sal)),(6.2,(din,din)),(6.75,(sal,sal)),(7.3,((1.05,.6+.2*math.sin(t*15),.3),(1.05,.6-.2*math.sin(t*15),.3))),(8.4,(din,din)),(9.9,(kork,kork)),(11.95,(sal,sal)),(13.65,(sal,sal))]))
    for i,x in enumerate(T.anl):x.rotation_euler=(0,(-1,1)[i]*(.1*math.sin(t*9)+yayl(t,7.25,.4)+yayl(t,13.65,.4)),0)
    gor(parca,t>=13.1);git(parca,(tx,ty-.05,tz+2*.82*m_+.42),(0,.1*math.sin(t*9),0),.85)
    # dev Mirmir
    gor(C.kok,t>8.5);k=ss(8.6,9.7,t);cz=-9.0+9.0*k;ufk(C,(.2,7.0,cz-1.0),0,6.2,gz=S(t,[(0,(.1,-.4)),(10.2,(.35,-.15)),(11.4,(.8,-.2)),(13.1,(.4,-.7)),(13.7,(-.2,-.8))]),ag=S(t,[(0,'gul'),(13.2,'o'),(13.6,'gul')]),lid=kirp(t,10.8) or t>14.3,ky=0)
    q=ss(11.2,11.75,t);git(pat,(mix(-7,-1.35,q)+it*(t<12.6)-.0-K(t,[(12.6,0),(13.2,9)]) if 0 else mix(-6,-.75,q)+min(it,2.2)-K(t,[(12.5,0),(13.1,8)]),mix(3.2,2.2,q),2.6+1.4*(1-q)),(0,0,-.55));gor(pat,11.2<t<13.1)
    ufk(D,(-1.8,4.6,2.55),.1,1.0,gz=S(t,[(0,(-.8,-.3)),(3,(.7,-.4)),(8.9,(.3,.95)),(12,(.9,-.2))]),ag=S(t,[(0,'o'),(3,'gul'),(8.9,'o'),(13.7,'gul')]),lid=kirp(t,3.5,8))
    ufk(N,(4.6,5.2,8.95),-.2,1.0,gz=S(t,[(0,(-.8,-.3)),(3,(.8,-.3)),(8.9,(.5,.95)),(12,(.9,-.2))]),ag=S(t,[(0,'o'),(3,'gul'),(8.9,'o'),(13.7,'gul')]),lid=kirp(t,4.1,7.7))
    sacoyna(kir,t,.05);gun.data.energy=3.3-1.7*ss(8.6,9.2,t)+1.0*ss(9.5,10.2,t)
    sr=.12*math.sin(t*60)*(yayl(t,2.2,1,0,6)+yayl(t,12.95,1.2,0,5) if t>2.2 else 0)
    if t<3:cx=min(kx(.55),-.6);kamera(cam,(cx,-19,2.2),(cx,0,3.1+sr),36,.05,(cx,-1.7,1))
    elif t<8.5:z=ss(3.0,4.3,t);kamera(cam,(mix(-.6,1.65,z),-19-2*z,2.2),(mix(-.6,1.65,z),0,mix(3.1,4.2,z)),36,.06,(0,-1.6,2))
    else:z=ss(8.7,10,t);kamera(cam,(1.65,-21-.8*z,2.2),(1.65,0,4.2+.6*z+sr),36,.05,(0,-1.2,2))
mix=lambda a,b,u:a+(b-a)*u
if __name__=='__main__':ana(AD,kur,poz)
