from kit import *
AD=('balon',15,24);mix=lambda a,b,u:a+(b-a)*u
PM=(.45,1.45,2.35,3.2,4.0,4.7);BY=(.42,.85,1.1,1.4,1.75,2.1,2.5)
def kur(cam):
    global P,T,H,D,C,N,ipT,hort,kol_,pom,ucu,konf,bay,ruz,yil
    gok('FFE6CF','57B4F5',1.0,-.05,.55);isik('SUN',(-6,-9,12),(0,0,0),3.4,'FFF0D2',angle=.12);isik('AREA',(6,-9,6),(0,0,3),500,'FFC9E6',size=6);isik('AREA',(-7,-8,5),(0,0,3),300,'FFE27A',size=4)
    kutu((90,100,1),mat('8FDB6A','mat'),None,(0,20,-.5));r=random.Random(6)
    for x,y,s,k in((-9,17,5.5,'6CC45C'),(8,18,6.5,'5BB552'),(0,23,9,'8AD67B')):top((s,2,s*.8),mat(k,'mat'),None,(x,y,0))
    for x,y,b,k in((-5.2,7,1.2,'4DB04A'),(5.4,8,1.3,'FF9EC4'),(-7.5,11,1.4,'FFB02E'),(8,12,1.3,'4DB04A')):
        fitil([(x,y,0),(x+.1,y,2*b)],.22,mat('9A6338','mat'))
        for i in range(8):a=i*2.4;q=.7*b if i else 0;top(.75*b,mat(k,'mat'),None,(x+q*math.cos(a),y+q*math.sin(a)*.7,2.8*b+(.5 if i%3==0 else 0)),seg=22,ring=14)
    # masa, hediyeler, bayraklar
    kutu((4.2,1.5,.2),mat('FFFFFF'),None,(0,4.2,1.35));[kutu((.18,.18,1.3),mat('FFFFFF'),None,(x,4.2,.65)) for x in(-1.9,1.9)]
    for x,b,k,l in((-1.5,.8,'E8453C','FFD23F'),(1.5,.9,'7C6BEF','FF9EC4')):kutu((b,b,b),mat(k),None,(x,4.1,1.45+b/2));kutu((b*1.03,.16,b*1.03),mat(l),None,(x,4.1,1.45+b/2),yu=.02);kutu((.16,b*1.03,b*1.03),mat(l),None,(x,4.1,1.45+b/2),yu=.02)
    sil(.75,.55,mat('FFF1DC'),None,(0,4.1,1.45));sil(.5,.45,mat('FF9EC4'),None,(0,4.1,2.0));top(.13,mat('E8453C',r=.1),None,(0,4.1,2.55))
    for a,b,z in((-7,0,5.4),(0,7,5.4)):
        pts=[Vector((mix(a,b,q),5.0,z-1.1*4*q*(1-q))) for q in[i/16 for i in range(17)]];fitil(pts,.03,mat('FFFFFF'))
        for i in range(1,16,2):karton([(-.3,0),(.3,0),(0,-.6)],mat(('E8453C','FFD23F','3EC7B6','7C6BEF')[i//2%4],'mat'),None,pts[i])
    for i in range(16):
        x,y=r.uniform(-5,5),r.choice((r.uniform(2,6),r.uniform(-5.5,-3.6)));fitil([(x,y,0),(x+.05,y,.35)],.03,mat('3F9A35'));top((.13,.13,.05),mat(r.choice(('FF6FA3','FFFFFF','FFB02E')),'mat'),None,(x,y,.38),(1.0,0,0),seg=12,ring=8)
    for i in range(9):bulut(r.uniform(-7,7),r.uniform(15,22),9+i*4.2,r.uniform(.9,1.6),mat('FFFFFF','mat'))
    P,T,H=[kars(a,'folyo') for a in 'PTH'];D,C,N=[kars(a,'folyo') for a in 'DCN']
    pom=bos('pompa',None,(-1.05,-.7,0));kutu((.9,.5,.12),mat('5A5F73'),pom,(0,0,.06));sil(.17,1.15,mat('E8453C',r=.2),pom,(0,0,.1),yu=.03);kol_=bos('kol',pom);sil(.06,1.0,mat('D8DEE8',r=.2),kol_,(0,0,.4),yu=.01);fitil([(-.42,0,1.42),(.42,0,1.42)],.1,mat('2A2A30'),kol_)
    k=mat('2A2A30',r=.3);hort=fitil([(0,0,0),(1,0,0)],.07,k);ipT=fitil([(0,0,0),(0,0,1)],.035,mat('FFFFFF'));ucu=fitil([(0,0,0),(0,0,1)],.035,mat('FFFFFF'))
    konf=sac(40,.45,(1.3,-.3,.8),('FFD23F','E8453C','3EC7B6','7C6BEF'),'folyo',(3,8),(.04,.1),3)
    ruz=[];
    for i in range(14):ruz.append(top(.2,mat('FFFFFF','mat'),seg=14,ring=8))
def yolu(u):
    """sonme ucusu: u 0-1"""
    P_=[(0,17.5),(2.2,20),(-2.2,18),(2.0,14.5),(-2.1,12.5),(1.8,9.5),(-1.6,6.5),(.9,3.2),(.6,1.0)];x=u*(len(P_)-1);i=min(len(P_)-2,int(x));q=ss(0,1,x-i);a,b=P_[i],P_[i+1];s=math.sin(math.pi*(x-i))*.6;return a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q+s,math.atan2(b[0]-a[0],b[1]-a[1])
def poz(t,cam):
    n=sum(t>=a for a in PM);b=BY[n];
    if n:b=mix(BY[n-1],BY[n],min(1,(t-PM[n-1])/.16))*(1+yayl(t,PM[n-1]+.12,.10,20,6))
    kal=5.3;sonme=10.3;dus=12.75;hz=0
    if t>kal:q=t-kal;hz=1.2*q*q if q<1.5 else 2.7+3.6*(q-1.5)
    tx,ty,tz=1.25-.0,-.2,0;rl=.06*math.sin(t*4);yk=0
    if t<sonme:tx=mix(1.25,.35,ss(5.3,7.5,t));tz=hz
    elif t<dus:u=(t-sonme)/(dus-sonme);x,z,rl=yolu(u);tx,tz=x,z;b=mix(2.5,.5,u);yk=1
    else:tx,tz,b=1.55,0,.5
    H_=hz
    # derinlik: buyudukce geriye kayar, kimse kimsenin icinden gecmez
    if t<sonme:ty=mix(-.2+max(0,b-.85)*.8,-.2,ss(5.7,7.6,t))
    elif t<dus:ty=mix(-.2,1.1,ss(sonme,sonme+.3,t))-1.3*ss(dus-.6,dus-.1,t)
    if t>=dus:v=min(1,(t-dus)/.24);x0,z0,_=yolu(1);tx=mix(x0,1.55,v);tz=z0*(1-v*v)+.9*math.sin(math.pi*v)
    # Pitir
    T.kok.scale=(b,)*3;ezik=.45*(t<PM[0])+(.35 if t>=dus else 0)
    T.poz((tx,ty,tz),sq=ezik+(yayl(t,dus+.24,.3) if t>dus+.24 else 0),rol=rl,gz=S(t,[(0,(-.8,.1)),(.6,(0,0)),(1.4,(-.8,-.2)),(3.2,(0,-.3)),(4.7,(.0,.3)),(5.6,(0,-.9)),(8.2,(.7,-.4)),(sonme,(0,.9)),(dus,(-.6,.6)),(13.6,(-.8,.5))]),ag=S(t,[(0,'uz'),(.45,'ac'),(3.2,'gul'),(4.0,'duz'),(4.7,'o'),(6.5,'ac'),(9.2,'o'),(dus,'uz'),(13.7,'gul')]),ky=S(t,[(0,-.03),(.45,.06),(4.7,.11),(dus,0)]),lid=kirp(t,1.2,2.9,7.7,9.0,dus,dus+.3,14.2),kol=S(t,[(0,(din,din)),(.45,(sal,sal)),(1.0,(din,din)),(3.2,((1.2,.05,.2),)*2),(sonme,(sal,sal)),(dus,(din,din))]))
    for i,x in enumerate(T.anl):x.rotation_euler=(0,(-1,1)[i]*(.1*math.sin(t*9)+(.5 if yk else 0)),0)
    # Pofi: ipe asilir, sonra kalkar
    pk=max(0,hz-1.6) if t<sonme else 0;ip_z=1.6
    if t<5.0:px,pz=2.55 if 0 else mix(-0.0+2.75,2.9,ss(3,4,t)),0
    if t<4.9:px,pz=K(t,[(0,2.72),(3.2,2.72),(3.6,2.95)]),0
    elif t<sonme:px,pz=mix(2.95,tx+.05,ss(5.4,6.6,t)),max(0,hz-2.75)
    elif t<dus:q=max(0,(t-sonme)/(dus-sonme)-.035);px,pz,_=yolu(q);pz-=2.2*(1-q)
    else:v=min(1,(t-dus)/.22);x0,z0,_=yolu(.965);px,pz=mix(x0,.15,v),max(0,z0-.08)*(1-v*v)
    asi=t>6.9 and t<dus;kalk=5.6<=t<sonme
    kk=((.35,1.25,.7),(.35,1.25,.7)) if kalk or(t>=sonme and t<dus) else None
    ps=1
    if t>13.95:ps=1+.45*min(1,(t-13.95)/.14)*1+(.5*min(1,max(0,(t-14.5)/.14)))+.1*(yayl(t,14.08,1)+yayl(t,14.62,1))
    P.kok.scale=(ps*.9,)*3
    py=mix(-1.4,-.5,ss(7.8,9.2,t))-1.2*ss(sonme,sonme+.3,t)+1.4*ss(dus-.1,dus+.22,t)
    P.poz((px,py,pz),sq=yayl(t,dus+.22,.35) if t>dus+.22 else 0,uz=.14*asi,rol=(.25*math.sin(t*3.5) if asi and t<sonme else .5*math.sin(t*14) if t>=sonme and t<dus else 0),gz=S(t,[(0,(-.9,0)),(2.4,(-.7,.4)),(4.0,(-.6,.8)),(5.6,(-.2,.95)),(7.1,(0,-.9)),(8.3,(0,.9)),(9.2,(-.1,.95)),(sonme,(0,0)),(dus,(.8,-.1)),(13.6,(-.8,0)),(13.95,(0,0)),(14.5,(0,-.6))]),ag=S(t,[(0,'gul'),(1.45,'ac'),(2.4,'o'),(4.0,'uz'),(5.6,'dis' if 0 else 'o'),(7.1,'uz'),(sonme,'ac'),(dus,'duz'),(13.4,'gul'),(13.6,'duz'),(13.95,'o')]),ky=S(t,[(0,0),(2.4,.08),(7.1,.12),(13.1,.0),(13.95,.12)]),ka=S(t,[(0,0),(4,.3),(13,0),(13.95,.3)]),lid=kirp(t,1.9,3.7,8.1,dus,13.3),kol=kk or S(t,[(0,(din,din)),(3.2,(kork,kork)),(5.0,((.8,.8,.8),(1.0,.8,.6))),(dus,(din,din)),(13.95,(sal,sal))]))
    # Hoppo: pompalar, sonra Pofi'ye tutunur
    bas=0
    for a in PM+(13.95,14.5):
        if a-.35<=t<a:bas=-ss(a-.35,a-.22,t)*0+1-ss(a-.13,a,t)
        elif a<=t<a+.1:bas=0
        elif a-.6<=t<a-.35:bas=ss(a-.6,a-.35,t)
    pmp=t<5.1 or t>13.3
    if t<7.05:hx,hzz=K(t,[(5.1,-2.0),(5.9,-1.25)]),0
    elif t<sonme:hx,hzz=px-.05,max(0,hz-5.1)
    elif t<dus:q=max(0,(t-sonme)/(dus-sonme)-.075);hx,hzz,_=yolu(q);hzz-=4.3*(1-q)
    else:v=min(1,(t-dus)/.42);x0,z0,_=yolu(.925);hx,hzz=mix(x0,-2.0,v),max(0,z0-.32)*(1-v)+2.3*math.sin(math.pi*v)
    if 7.05<=t<7.6:hx=mix(-1.25,px-.05,ss(7.05,7.45,t))
    ha=7.47<t<sonme;hy=K(t,[(5.1,-.75),(5.5,-2.2),(7.05,-2.2),(7.45,-1.5),(7.8,-1.5),(9.2,-.6),(sonme,-.6),(sonme+.3,-3.1),(dus-.1,-3.1),(dus+.42,-.75)])
    H.kok.scale=(.88,)*3
    H.poz((hx,hy,hzz),sq=(.14*(1-bas) if pmp else 0)+(yayl(t,dus+.42,.3) if dus+.42<t<13.3 else 0),uz=.12*(ha),yaw=S(t,[(0,.35),(5.1,.2),(6.6,0),(13.3,.35)]),rol=(-.22*math.sin(t*3.5-.7) if ha else .5*math.sin(t*14-1) if sonme<=t<dus else .06*bas),gz=S(t,[(0,(.7,-.2)),(2.4,(.9,.2)),(4.8,(.8,.8)),(6.6,(.2,.95)),(7.6,(0,-.95)),(9.0,(.1,.9)),(sonme,(0,0)),(dus,(.9,0)),(13.3,(.8,-.1))]),ag=S(t,[(0,'gul'),(1.5,'ac'),(4.8,'o'),(5.6,'uz'),(7.6,'o'),(sonme,'ac'),(dus,'duz'),(13.3,'gul'),(13.95,'ac')]),ky=S(t,[(0,.0),(4.8,.12),(dus,0),(13.3,.03)]),lid=kirp(t,1.0,3.0,8.7,dus+.1,13.7),kol=(((.55,-.42+.6*bas,1.05),(.75,-.42+.6*bas,.95)) if pmp else ((.4,1.25,.7),)*2 if 6.95<t<dus else (sal,sal)))
    kol_.location=(0,0,.75*bas*.8)
    # hortum: Pitir (kalkana dek), sonda Pofi
    he=(1.15,ty-.4,.12) if t<kal else (.15,-.9,.18) if t>13.35 else (.2,-1.4,.08);V,F=boru(hm.bez((-.85,-.75,.18),(-.2,-1.5,.05),he,12),.07,8);hm.degis(hort,V,F)
    # ip
    if 4.95<t<dus:
        a=Vector((tx,ty,tz+.05));e=Vector((px,py-.25,pz+(1.95 if t>5.6 else 1.6)*.9));V,F=boru(hm.bez(a,(a+e)/2+Vector((.15*math.sin(t*3),0,0)),e,8),.035,6);hm.degis(ipT,V,F);ipT.hide_render=False
    else:ipT.hide_render=True
    ucu.hide_render=True
    for i,o in enumerate(ruz):
        q=t-sonme-i*.16-.05;o.hide_render=not 0<q<.7
        if 0<q<.7:x,z,_=yolu(min(1,(i*.16+.05)/(dus-sonme)));o.location=(x+.2*(i%3-1),.6,z-.2);o.scale=(1+3*q)*.8*(1-q/.7)+.01,(1+3*q)*.8*(1-q/.7)+.01,(1+3*q)*.8*(1-q/.7)+.01
    sacoyna(konf,t,.04)
    ufk(D,(-2.7,2.2,0),.3,1,gz=S(t,[(0,(.8,.2)),(5.4,(.5,.95)),(dus,(.6,-.3))]),ag=S(t,[(0,'gul'),(4.7,'o'),(dus,'gul')]),lid=kirp(t,2,4.4),sq=.08*max(0,math.sin(t*10)))
    ufk(N,(2.9,2.3,0),-.3,1,gz=S(t,[(0,(-.6,0)),(5.4,(-.4,.95)),(dus,(-.7,-.3))]),ag=S(t,[(0,'gul'),(4,'o'),(dus,'gul')]),lid=kirp(t,3,13.3))
    # Mirmir bulutun ustunde uyur, igne gibi kuyrukla dokunur
    C.kok.scale=(1,)*3;ufk(C,(-2.35,.3,17.3),.4,1,gz=(.8,.2),ag=S(t,[(0,'gul'),(10.2,'o')]),lid=t<9.6 or t>11.6);C.kuy.rotation_euler=(0,-.0,0)
    if 'cb' not in globals():
        global cb;cb=bulut(-2.35,.6,16.9,.75,mat('FFFFFF','mat'))
    # kamera
    if t<5.3:z=ss(2.5,4.8,t);kamera(cam,(.35,-20.2-.8*z,3.0),(.35,0,2.9+.5*z),36,.04,(0,-.5,1.5))
    elif t<sonme:zc=max(3.4,tz+.2);w=ss(5.3,7.5,t);kamera(cam,(.35*(1-w),-21,zc-.4),(.35*(1-w),0,zc),36,0)
    elif t<dus:x,z,_=yolu((t-sonme)/(dus-sonme));zc=max(3.4,z-1.2 if t>sonme+.3 else mix(17.5,z-1.2,(t-sonme)/.3));zc=mix(tz_son(),zc,ss(sonme,sonme+.4,t));kamera(cam,(0,-20.9,zc-.4),(0,0,zc),36,0)
    else:kamera(cam,(-.25,-20.2,3.0),(-.25,0,2.9+.1*math.sin(t*60)*(yayl(t,dus,1,0,7))),36,.04,(0,-.5,1.5))
def tz_son():q=10.3-5.3;return 2.7+3.6*(q-1.5)+.2
if __name__=='__main__':ana(AD,kur,poz)
