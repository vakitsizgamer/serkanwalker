from kit import *
AD=('pelus',15,12)
def kur(cam):
    global P,T,H,D,C,N,yum,ip,pam,ip2,kar,isk
    gok('FFE9C9','FFF6E6',.8);isik('AREA',(-5,-9,11),(0,0,1.5),1500,'FFEBCB',size=5);isik('AREA',(7,-6,6),(0,0,2),560,'FFD5E2',size=5);isik('AREA',(0,1.5,10),(0,3,3),130,'FFF2D0',size=4)
    ah=mat('D79A5B','mat');kutu((16,7,.6),ah,None,(0,.6,-.3));kutu((16,3,.5),mat('C88847','mat'),None,(0,2.6,8.3));kutu((20,.3,20),mat('9ADCF7','mat'),None,(0,4.2,5),yu=0)
    r=random.Random(3)
    for i in range(60):x,z=-7+(i%9)*1.75+(i//9%2)*.87,.8+(i//9)*1.35;top((.16,.05,.16),mat(('FFFFFF','FFE27A','FF9EC4')[i%3],'mat'),None,(x,4.03,z),seg=12,ring=8)
    for x,z,b,c in((-3.1,.75,1.5,'FF7B6B'),(-2.9,2.1,1.2,'FFD23F'),(2.9,.8,1.6,'7C6BEF'),(3.1,2.25,1.3,'6FCF6A'),(1.2,.55,1.1,'FF9EC4')):kutu((b,)*3,mat(c),None,(x,2.6,z),(0,0,r.uniform(-.4,.4)),.12)
    for x,h,c in((-1.6,2.6,'5B8DEF'),(-1.1,3.0,'F08A3C'),(-.6,2.4,'E8453C'),(-.1,2.8,'3EC7B6')):kutu((.46,1.4,h),mat(c,'mat'),None,(x,3.1,h/2),yu=.08)
    for x,c in((-3,'E8453C'),(-1,'FFD23F'),(1.2,'3EC7B6'),(3.1,'FF8A3C')):top(.62,mat(c,'kumas'),None,(x,2.4,9.15),seg=24,ring=14)
    P,T,H,D,C,N=[kars(a,'pelus') for a in 'PTHDCN'];yum=bos('yum');k=mat('23A795','kumas')
    for i in range(16):
        a,b=r.uniform(0,3.1),r.uniform(0,3.1);q=[Vector((.62*math.cos(u),.62*math.sin(u),0)) for u in [2*math.pi*j/24 for j in range(25)]];fitil(q,.055,k,yum,rot=(a,b,i))
    ip=fitil([(0,0,0),(1,0,0)],.05,k);ip2=fitil([(0,0,0),(.25,-.1,.2),(.5,-.1,.1),(.7,-.1,.35)],.06,k);pam=[]
    for i in range(16):
        g=bos('pam')
        for j in range(5):top(r.uniform(.2,.3),mat('FFFFFF','kumas'),g,(r.uniform(-.2,.2),r.uniform(-.2,.2),r.uniform(-.2,.2)),seg=16,ring=10)
        tuy(g.children[0],700,.1);pam.append(g)
    kar=[]
    for i in range(26):kar.append((top(r.uniform(.1,.24),mat('FFFFFF','kumas'),seg=14,ring=8),r.uniform(-3,3),r.uniform(-3,1.5),r.uniform(.5,1.3)))
def poz(t,cam):
    n=int(t*12)
    # Pofi boyu: sokuluyor, sonra dolduruluyor
    cek=S(t,[(0,0)]+[(2.5+i*.375,i+1) for i in range(12)]);b=1-.052*cek if t<8.6 else K(t,[(8.6,.38)]+[q for i,(a,v) in enumerate(((9.0,.55),(9.45,.75),(9.9,1.0),(10.35,1.3),(10.8,1.65),(11.25,2.0))) for q in((a,v if 0 else (.38,.55,.75,1.0,1.3,1.65)[i]),(a+.12,v))])
    uc=t>=14.25;u=t-14.25;px=0+.1*math.sin(t*40)*(12.4<t<12.9);P.kok.scale=(b,)*3
    pz=0;pr=0
    if uc:pz=26*u*u+5*u;pr=9*u;px=1.2*math.sin(u*14);b2=max(.4,2-2.5*u);P.kok.scale=(b2,)*3
    et=K(t,[(9.0+.0,0)]) ;sq=sum(yayl(t,a+.1,.22,20,7) for a in(9.0,9.45,9.9,10.35,10.8,11.25))+(.10*(n%2) if 2.5<=t<7 else 0)+(.25 if 7<=t<8.6 else 0)
    w=2.4*max(0,b-1)
    P.poz((px,0,pz),sq=sq,rol=pr,gz=S(t,[(0,(.3,.9)),(.5,(.9,.1)),(2.3,(.9,-.2)),(4.6,(.9,.3)),(7.0,(0,.7)),(7.6,(.8,.8)),(8.5,(-.8,.6)),(11.4,(0,0)),(12.5,(.9,.1)),(13.4,(.9,-.3)),(14.25,(0,-.9))]),ag=S(t,[(0,'o'),(.8,'gul'),(2.5,'ac'),(4.4,'uz'),(5.4,'o'),(7,'duz'),(8.9,'o'),(11.4,'ac'),(12.4,'duz'),(13.3,'uz'),(14.25,'o')]),ky=S(t,[(0,.05),(4.4,.1),(7,.0),(8.9,.08)]),ka=S(t,[(0,0),(4.4,.3),(8.9,0),(13.3,.35)]),lid=kirp(t,1.6,7.3,11.8,13.0),kol=S(t,[(0,(din,din)),(2.5,(din,(1.1,.1,.3))),(4.6,(sal,(1.1,.2,.3))),(7,(din,din)),(9,(sal,sal)),(11.4,(din,din)),(13.3,(sal,sal))]))
    # Pitir
    f=max(0,6.5*(1-(t/.45)**2)) if t<.45 else zipla(t,.45,.85,.6);ic=.55*max(0,1-b);tx=1.9+w*.62-ic;cekis=2.4<t<7
    T.poz((tx,-.35,f),sq=yayl(t,.45,.45) if t<.85 else yayl(t,.85,.2),uz=.2*(t<.45),yaw=S(t,[(0,0),(1.2,-.5),(7.2,-.1),(7.9,-.4),(12.4,-.6)]),rol=(.16*(-1)**n if cekis else 0)+(.10 if 11<t<14.3 else 0),gz=S(t,[(0,(0,-.8)),(.6,(0,0)),(1.2,(-.9,-.1)),(7.2,(.0,0)),(7.8,(-.9,.3)),(11.2,(-.8,.8)),(12.5,(-.9,.1)),(14.3,(-.3,.95))]),ag=S(t,[(0,'ac'),(1.2,'o'),(1.9,'gul'),(2.5,'ac'),(7.2,'duz'),(7.8,'uz'),(9.4,'gul'),(11.2,'o'),(12.6,'gul'),(13.4,'ac'),(14.3,'o')]),ky=S(t,[(0,.05),(7.2,.1),(12.6,.02)]),lid=kirp(t,1.0,3.9,7.5,10.1),kol=(((.95,.05 if n%2 else -.25,.75),(1.0,-.2 if n%2 else .1,.7)) if cekis else S(t,[(0,(sal,sal)),(.6,(din,din)),(2.1,((1.25,.0,.5),din)),(7,(din,din)),(7.6,(kork,kork)),(9.4,(din,din)),(12.8,((1.3,.1,.5),din)),(13.4,(din,din)),(14.3,(sal,sal))])))
    for i,x in enumerate(T.anl):x.rotation_euler=(0,(-1,1)[i]*(.10*math.sin(t*9)+yayl(t,.45,.5)),0)
    # Hoppo
    at=any(a-.3<=t<a for a in(9.0,9.45,9.9,10.35,10.8,11.25));H.poz((-2.02-w*.62+ic,-.2,0),sq=yayl(t,7.35,.25)+.03*math.sin(t*2.5),yaw=S(t,[(0,.25),(7.35,.4),(12.4,.45)]),rol=-.10*(11<t<14.3),gz=S(t,[(0,(.4,0)),(.35,(.9,.2)),(1.6,(0,0)),(5,(.8,0)),(7.35,(.9,-.6)),(7.9,(.9,.0)),(8.5,(.9,-.3)),(11.2,(.7,.9)),(12.5,(.9,0)),(14.3,(.4,.95))]),ag=S(t,[(0,'gul'),(5,'duz'),(7.35,'o'),(8.5,'ac'),(11.3,'o'),(12.4,'gul'),(13.3,'o')]),ky=S(t,[(0,0),(7.35,.12),(8.5,.03),(11.3,.12)]),lid=(2<t<4.9) or kirp(t,8.2,10.5,12.2),kol=(din,(1.3,.55,.6)) if at else S(t,[(0,(din,din)),(7.35,(kork,kork)),(8.5,(din,(1.1,-.6,.6))),(11.3,(din,din)),(14.3,(sal,sal))]))
    for i,g in enumerate(pam):
        a=(9.0,9.45,9.9,10.35,10.8,11.25)[i%6]-.3+(i//6)*.05;q=(t-a)/.42;gor(g,0<=q<1)
        if 0<=q<1:g.location=(-2.6*(1-q)-w*.3,-1.0,1.6*(1-q)+.9*q+1.5*q*(1-q)*4*.5);g.rotation_euler=(q*4,q*3,i);g.scale=(1+.2*(i%2),)*3
    # ip
    if 2.3<=t<7:
        a=Vector((.88*b,-.35,.85*b));c=Vector((tx-.95,-.95,.95+(.12 if n%2 else -.12)));m=(a+c)/2+Vector((0,-.1,-.18 if n%2 else .06));V,F=boru(hm.bez(a,m,c,10),.05,8);hm.degis(ip,V,F);ip.hide_render=False
    else:ip.hide_render=True
    ip2.hide_render=not(t<2.3 or 12.4<=t<14.25);k2=1 if t<2.3 else 1.3+.1*(n%2);git(ip2,(.86,-.45,.85) if t<2.3 else (1.75,-.9,1.5),(0,0,.1*(n%2)),k2)
    gor(yum,t>=2.6);git(yum,(1.0,-2.7,.02+.62*(.25+.045*cek)),(n*.5 if cekis else 0,.3,0),(.25+.045*cek))
    ufk(D,(-.35+.9*0,2.15,0) if t<13.6 else (2.7,-1.6-.3*0,0) if 0 else (-.35,2.15,0),0,1.0,gz=(.2,.1),ag='gul',lid=kirp(t,2,6))
    D.kok.location=(2.9,2.4,2.95);ufk(D,(2.95,2.35,2.92),-.2,1,gz=S(t,[(0,(-.5,.3)),(1,(-.8,-.5)),(14.3,(-.5,.9))]),ag=S(t,[(0,'gul'),(7,'o'),(8.6,'gul'),(14.3,'ac')]),lid=kirp(t,2,6,9.7),sq=.08*max(0,math.sin(t*9))*(2.4<t<7))
    ufk(C,(-2.95,2.3,2.72),.2,1,gz=(.8,-.4),ag='gul',lid=not(7<t<8.6 or t>12.4));ufk(N,(1.2,2.0,1.1),0,.95,gz=S(t,[(0,(.2,.5)),(1,(-.2,-.6)),(11.2,(-.4,.7))]),ag=S(t,[(0,'gul'),(7,'o'),(8.6,'gul'),(14.3,'o')]),lid=kirp(t,3,8,12))
    for i,(o,x,y,v) in enumerate(kar):
        q=t-14.3;o.hide_render=q<0;o.location=(x+.3*math.sin(t*3+i),y,8.4-v*5*max(0,q)-(i%5)*.8)
    sr=.12*(1 if n%2 else -1)*(yayl(t,.45,1,0,7) if t<1.2 else 0)
    if t<2:kamera(cam,(0,-18.6,3.4),(0,0,3.0+sr),36,.05,(0,-.7,1))
    elif t<7:z=ss(2,6.5,t);kamera(cam,(0,-18.6+1.8*z,3.2),(0,0,3.0-.8*z),36,.05,(0,-.7,1))
    elif t<8.6:kamera(cam,(.0,-16.8,3.2),(0,0,2.2),36,.05,(0,-.7,1))
    else:z=ss(9,11.4,t);kamera(cam,(0,-16.8-8.8*z,3.2+.5*z),(0,0,2.2+1.0*z+2.2*ss(14.25,14.8,t)),36,.05,(0,-.7,1))
if __name__=='__main__':ana(AD,kur,poz)
