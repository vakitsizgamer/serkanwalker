from kit import *
AD=('jole',15,24);mix=lambda a,b,u:a+(b-a)*u
RA=[((-3.0,10.6),(1.35,8.9)),((3.0,7.4),(-1.35,5.7)),((-3.0,4.4),(-.45,3.35))]
def yer(u,R):
    """u saniye: kaydirakta top merkezi; (x,z,egim,vardi)"""
    L=1.25;d=.38
    for i,((a,b),(c,e)) in enumerate(RA):
        t0=i*(L+d)
        if u<t0+L:q=max(0,(u-t0)/L);q=q*(.55+.45*q);dx,dz=c-a,e-b;l=math.hypot(dx,dz);sg=1 if dx>0 else -1;return a+dx*q-dz/l*R*sg*0+sg*R*.34,b+dz*q+R*1.0+.1,sg*.35,0
        if u<t0+L+d:
            q=(u-t0-L)/d;sg=1 if c>a else -1
            if i<2:(n,m)=RA[i+1][0];x1,z1=n-sg*R*.34,m+R+.1
            else:x1,z1=LX,R
            x0,z0=c+sg*R*.34,e+R+.1;return mix(x0,x1,q),mix(z0,z1,q*q)+.8*q*(1-q),sg*.35*(1-q),0
    return LX,R,0,1
LX=.95
def mini(k,i):
    g=bos('mini');R={'P':'3EC7B6','T':'FF9EC4','H':'38A9C4'}[k];top(.36,mat(R,'jole'),g,(0,0,.36),seg=24,ring=16);ak=mat('FBFAF5');ink=mat('1B1B1F')
    for x in((0,) if k=='T' else(-.12,.12)):top((.13 if k=='T' else .10,.05,.14),ak,g,(x,-.32,.44),seg=14,ring=10);top(.055,ink,g,(x,-.36,.44),seg=10,ring=8)
    fitil([(-.07,-.36,.27),(0,-.38,.24),(.07,-.36,.27)],.018,ink,g)
    if k=='H':[top((.12,.05,.05),mat('4A2C1A'),g,(s*.09,-.37,.31),(0,s*.3,0),seg=12,ring=8) for s in(-1,1)]
    if k=='T':[(fitil([(s*.08,0,.68),(s*.15,0,.88)],.02,ink,g),top(.06,mat('FF6FA3','jole'),g,(s*.16,0,.92),seg=10,ring=8)) for s in(-1,1)]
    return g
def kur(cam):
    global P,T,H,D,C,N,mn,dm,bl
    c=bpy.context.scene.cycles;c.max_bounces=7;c.transmission_bounces=6;c.glossy_bounces=3
    gok('FFE3F1','7CCBFF',.95);isik('SUN',(-6,-9,12),(0,0,0),3.4,'FFF2DA',angle=.15);isik('AREA',(6,-7,9),(0,0,5),500,'FFD9EE',size=6)
    kutu((60,40,1),mat('FFF1C9','mat'),None,(0,10,-.5));r=random.Random(2)
    for (a,b),(cx,e) in RA:
        dx,dz=cx-a,e-b;an=-math.atan2(dz,dx) if dx>0 else -math.atan2(-dz,-dx);l=math.hypot(dx,dz);o=bos('ray',None,((a+cx)/2,.2,(b+e)/2));o.rotation_euler=(0,an,0);k=('FF7FA8','FFC93C','7C8CFF')[RA.index(((a,b),(cx,e)))];kutu((l+.5,2.4,.26),mat(k,r=.12),o,(0,0,-.05),yu=.12);fitil([(-l/2-.2,1.15,.35),(l/2+.2,1.15,.35)],.16,mat('FFFFFF',r=.15),o);fitil([(-l/2-.2,-1.15,.06),(l/2+.2,-1.15,.06)],.13,mat('FFFFFF',r=.15),o)
    for x in(-3.2,3.2):
        sil(.2,12.6,mat('FFFFFF',r=.2),None,(x,1.6,0));top(.42,mat('FFC93C',r=.15),None,(x,1.6,12.7))
        for i in range(10):sil(.215,.55,mat('FF7FA8',r=.2),None,(x,1.6,.3+i*1.25),yu=.01)
    for x,y,s,k in((-8,14,4.2,'B7E88C'),(7,15,5,'9ADB8A'),(0,19,7,'A9E3C4')):top((s,2,s),mat(k,'mat'),None,(x,y,0))
    for x,y,h_,k in((-4.4,6,3.2,'FF9EC4'),(4.6,6.5,3.8,'8EC8FF'),(-2.2,8,2.6,'FFD86B'),(2.2,8.5,2.4,'C6A3FF')):
        fitil([(x,y,0),(x,y,h_)],.13,mat('FFFFFF',r=.2));top((1.0,.4,1.0),mat(k,r=.12),None,(x,y,h_+.8));q=[Vector(((.15+.75*j/40)*math.cos(j*.42),-.38+.1*(j/40),(.15+.75*j/40)*math.sin(j*.42))) for j in range(41)];fitil(q,.06,mat('FFFFFF'),None,(x,y,h_+.8))
    bl=[bulut(x,16,z,b,mat('FFFFFF','mat')) for x,z,b in((-4,12,1.3),(4.5,14,1.1),(0,17,1.4),(5,8.5,1))]
    P,T,H=[kars(a,'jole') for a in 'PTH'];D,C,N=[kars(a,'vinil') for a in 'DCN'];mn=[mini('PTH'[i%3],i) for i in range(18)];dm=sac(36,11.35,(.95,-.3,1.4),('3EC7B6','FF9EC4','38A9C4'),'jole',(3,9),(.06,.16),7,sure=1.2)
def poz(t,cam):
    t0={'T':-1.1,'P':.55,'H':2.1};B={'T':P,'P':P};s_=lambda k:t-t0[k]
    for k,c in(('T',T),('P',P),('H',H)):gor(c.kok,t<11.35)
    for c in(T,):c.goster(c.biyik+[c.filiz],0)
    P.goster([P.kasket],0);H.goster([H.ant],0)
    tv={k:v+3*1.63 for k,v in t0.items()};bir=tv['H']   # inis anlari 3.79 5.44 6.99
    # birlesik topak yerlesimi
    ge=0
    for a,b,g in((8.7,9.5,.75),(9.9,10.75,1.15)):
        if a<t<b:ge=g*ss(a,b-.12,t)
        elif b<=t<b+.8:ge=g*yayl(t,b,1,22,6)
    ti=.05*math.sin(t*50)*(8.9<t<9.5 or 10.1<t<10.75);sl=yayl(t,bir,.35,15,3.5)+.02*math.sin(t*5)
    for k,c,o in(('T',T,(-.74,-.25,0)),('P',P,(.78,-.05,.0)),('H',H,(.0,.1,1.02))):
        u=s_(k);R=c.R;x,z,e,v=yer(u,R);sq=0
        if u<0:x,z=-6,14
        if v:
            y=0;q=ss(tv[k],tv[k]+.25,t) ;w=ss(bir,bir+.3,t);n1=.9 if k!='H' else 1
            if k=='T':x=LX+mix(0,-1.05,w) if t<bir+.3 else LX-1.05
            if k=='T' and t<bir:x=LX-.75*ss(tv['P'],tv['P']+.2,t)
            if k=='P':x=LX+.75*ss(tv['P'],tv['P']+.25,t)
            tx,ty,tz=LX+o[0]*(1+ge)+ti,o[1],o[2]*(1+ge*.35)
            if t>=bir:x,y,zz=mix(x,tx,w),ty,tz if k=='H' else 0
            else:zz=0
            sq=yayl(t,tv[k],.45,15,4)+(sl if t>=bir else 0)+(yayl(t,tv['P'],.3,15,4) if k=='T' else 0);z0=zz*(1-sl*.8)
        else:y,z0=0,z-R;sq=.10*math.sin(t*16+ord(k))+(.0)
        ara=dict(T=S(t,[(0,(.7,-.3)),(tv['T'],(0,0)),(4.4,(0,.95)),(tv['P'],(.9,0)),(bir,(0,.9)),(7.6,(.9,.4)),(8.7,(-.9,0)),(9.5,(.8,0)),(9.9,(-.9,0)),(10.8,(0,.9))]),P=S(t,[(0,(.6,-.4)),(2,(-.6,-.4)),(tv['P'],(-.9,0)),(6.2,(0,.95)),(bir,(-.5,.8)),(7.6,(-.9,.2)),(8.7,(.9,0)),(9.5,(-.8,.2)),(9.9,(.9,0)),(10.8,(0,.9))]),H=S(t,[(0,(.6,-.4)),(3.6,(-.6,-.4)),(5.2,(.6,-.4)),(bir,(0,0)),(7.4,(-.8,-.8)),(8.0,(.8,-.8)),(8.7,(0,.8)),(9.5,(0,-.8)),(9.9,(0,.9)),(10.8,(0,.95))]))[k]
        c.poz((x,y,z0),sq=sq,uz=.0+(.18 if 0<u<4.9 and not v and abs(e)<.3 else 0),rol=e+(ti if t>bir else 0),gz=ara,ag=S(t,[(0,'ac'),(tv[k],'duz'),(tv[k]+.5,'gul'),(bir,'o'),(7.6,'duz'),(8.7,'uz'),(9.55,'o'),(9.9,'uz'),(10.8,'o')]),ky=S(t,[(0,.06),(bir,.1),(8.7,-.05),(10.8,.12)]),ka=S(t,[(0,0),(8.7,-.25),(10.8,.3)]),lid=kirp(t,tv[k],7.2+.1*ord(k)%.4,9.55),kol=(sal,sal) if u<4.9 else S(t,[(0,(din,din)),(8.7,((1.2,.0,.3),)*2),(10.8,(sal,sal))]))
    for i,x in enumerate(T.anl):x.rotation_euler=(0,(-1,1)[i]*(.25*math.sin(t*11)),0)
    # Fistik da kayar
    u=t-6.45;x,z,e,v=yer(u,.56);
    if u<0:x,z=-2.6,11.35
    if v:x,z=LX,.56
    if t>=11.35:
        for c in(P,T,H):c.kok.location=(0,60,-60)
    ufk(D,(x,-.2,z-.5),0,1,gz=S(t,[(0,(.6,-.5)),(11.5,(0,0)),(12.4,(-.8,-.2)),(13,(.8,-.2))]),ag=S(t,[(0,'gul'),(6.5,'ac'),(11.6,'duz'),(12.6,'gul')]),lid=kirp(t,2,5,11.9,13.8),sq=yayl(t,11.35,.3)+.05*max(0,math.sin(t*14))*(t>12.6));D.ic.rotation_euler=(0,e,0)
    ufk(C,(-1.75,.3,0),.35,1,gz=S(t,[(0,(.4,.95)),(3.8,(.9,.1))]),ag=S(t,[(0,'gul'),(11.35,'o')]),lid=t<3.6 or kirp(t,6,9) or 4.8<t<6.8 or t>13.6);ufk(N,(3.05 if t<11.4 else 2.75,.6,0),-.35,1,gz=S(t,[(0,(-.4,.95)),(3.8,(-.9,.1)),(4.6,(-.3,.95)),(7,(-.9,.2)),(10.8,(-.4,.95)),(11.4,(-.8,0))]),ag=S(t,[(0,'gul'),(7,'o'),(8.2,'gul'),(11.35,'o'),(12.8,'gul')]),lid=kirp(t,2.4,5.5,8.9,12.2))
    for i,g in enumerate(mn):
        q=t-11.35;gor(g,q>0)
        if q<=0:continue
        r=random.Random(i);X=-2.35+(i%6)*.98+r.uniform(-.1,.1);Y=-1.5-(i//6)*.95;f=.75+r.uniform(0,.35);a=min(1,q/f);x=mix(LX,X,a);y=mix(-.2,Y,a);z=(1.0*(1-a)+zipla(q,0,f,2.6+r.uniform(0,2.2)));q2=q-f
        if q2>0:z=abs(math.sin(q2*8))*1.0*math.exp(-q2*2.2) if q2<1.6 else .28*max(0,math.sin((t+i*.13)*10))*(t>13.4)
        qz=yayl(q,f,.4,16,4);git(g,(x,y,z),(0,0,r.uniform(-.25,.25)),(1+qz*.5,1+qz*.5,1-qz))
    sacoyna(dm,t,.08)
    if t<1.63*1:kamera(cam,(0,-18.6,9.4),(0,0,9.0),36,.0)
    elif t<7:hd=dict(T=T,P=P);z=K(t,[(1.63,9.0),(3.0,6.4),(4.2,4.6),(4.9,5.3),(6.0,5.0),(6.9,3.4)]);kamera(cam,(0,-18.6,z+.4),(0,0,z),36,0)
    elif t<8.5:kamera(cam,(.75,-14.5,2.6),(.75,0,2.25),36,0)
    elif t<11.35:z=ss(10.6,11.2,t);kamera(cam,(.75,-15-1.5*z,2.7),(.75,0,2.4+1.0*z),36,0)
    else:kamera(cam,(.1,-17.5,5.2),(.1,-.6,2.3),36,0)
if __name__=='__main__':ana(AD,kur,poz)
