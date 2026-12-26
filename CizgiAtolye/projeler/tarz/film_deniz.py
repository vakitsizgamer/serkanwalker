from kit import *
AD=('deniz',15,24);mix=lambda a,b,u:a+(b-a)*u
GX=np.linspace(-34,34,150);GY=np.concatenate([np.linspace(-27,10,140),np.linspace(10.6,70,40)]);XX,YY=np.meshgrid(GX,GY)
def dal(x,y,t):
    f=np.clip(1-(np.abs(y)-20)/40,.2,1)
    return (.42*np.sin(x*.42+t*1.5+y*.16)+.30*np.sin(y*.55-t*1.9+x*.2)+.12*np.sin(x*1.3-t*2.6+y*.7)+.07*np.sin(x*2.1+y*1.9+t*3.3))*f
def kabar(x,y,t):
    """balina kabarmasi + ilk buyuk dalga"""
    k=3.0*ss(8.4,10.2,t)*(1-ss(10.2,10.8,t));return k*np.exp(-((x)**2/26+(y-.5)**2/16))+2.3*np.exp(-((x+9-9*t*1.05)**2)/7)*(t<4)
def yuk(x,y,t):return float(dal(x,y,t)+kabar(x,y,t))
def kur(cam):
    global P,T,H,D,C,N,su,sal_,yel,yuzg,bal,gk,gp,fis,kop,sac1,sac2,bl,isl
    gok('FFE9C4','55B7F2',1.05,-.02,.32);isik('SUN',(-5,16,9),(0,0,0),2.2,'FFC78A',angle=.1);isik('SUN',(-5,-10,10),(0,0,0),2.6,'FFE9CF',angle=.3);isik('AREA',(6,-10,6),(0,0,2),420,'CFE9FF',size=6)
    V=np.stack([XX.ravel(),YY.ravel(),np.zeros(XX.size)],1);nx=len(GX);F=[(j*nx+i,j*nx+i+1,(j+1)*nx+i+1,(j+1)*nx+i) for j in range(len(GY)-1) for i in range(nx-1)];m=mat('1391B8',r=.09).copy();N_=m.node_tree.nodes;L=m.node_tree.links;b=N_['Principled BSDF'];ge=N_.new('ShaderNodeNewGeometry');sp=N_.new('ShaderNodeSeparateXYZ');mr=N_.new('ShaderNodeMapRange');mr.inputs['From Min'].default_value=-.7;mr.inputs['From Max'].default_value=1.1;mx=N_.new('ShaderNodeMix');mx.data_type='RGBA';mx.inputs[6].default_value=lin('0A6FA3');mx.inputs[7].default_value=lin('4FE0D0');L.new(ge.outputs['Position'],sp.inputs[0]);L.new(sp.outputs[2],mr.inputs['Value']);L.new(mr.outputs[0],mx.inputs[0]);L.new(mx.outputs[2],b.inputs['Base Color'])
    n1=N_.new('ShaderNodeTexNoise');n1.inputs['Scale'].default_value=2.2;n1.inputs['Detail'].default_value=3;L.new(ge.outputs['Position'],n1.inputs['Vector']);bp=N_.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.35;bp.inputs['Distance'].default_value=.12;L.new(n1.outputs[0],bp.inputs['Height']);L.new(bp.outputs[0],b.inputs['Normal'])
    me=ag('su',V,F);me.materials.append(m);su=ob('su',me)
    g=top((3.2,.5,3.2),mat('FFD25A','isik',2.2),None,(-6,66,6.0),seg=40,ring=20)
    bl=[bulut(x,58,z,b,mat('FFF3E2','mat')) for x,z,b in((-14,16,3),(9,19,3.4),(17,11,2.6),(-4,26,3.4),(6,33,3))]
    for x,y,s in((12,55,4),(16,58,6)):top((s,2,s*.8),mat('5BA06B','mat'),None,(x,y,-.6))
    # sal
    sal_=bos('sal');r=random.Random(3)
    for i in range(6):fitil([(-3.0+r.uniform(-.15,.15),-1.6+i*.62,0),(0,-1.6+i*.62,.03),(3.0+r.uniform(-.15,.15),-1.6+i*.62,0)],.32,mat(('B87A45','A66A38','C58A52')[i%3],'mat'),sal_)
    for x in(-2.1,2.1):fitil([(x,-1.95,.1),(x,-1.7,.36),(x,0,.36),(x,1.6,.36),(x,1.85,.1)],.09,mat('EFD9A8','mat'),sal_)
    fitil([(0,1.0,.2),(0,1.0,6.0)],.13,mat('8A5A30','mat'),sal_);yel=bos('yel',sal_,(0,1.0,0))
    q=[];nx=12
    for j in range(nx+1):
        for i in range(nx+1):u,v=i/nx,j/nx;w=1-.25*v;q.append(((-2.0+4.0*u)*w,-.7*math.sin(math.pi*u)*math.sin(math.pi*(.15+.8*v)),2.75+2.9*v))
    F=[(j*(nx+1)+i,j*(nx+1)+i+1,(j+1)*(nx+1)+i+1,(j+1)*(nx+1)+i) for j in range(nx) for i in range(nx)];me=ag('yelken',q,F);me.materials.append(mat('FFF6E3','mat'));me.materials.append(mat('FF7B5C','mat'))
    for i,p in enumerate(me.polygons):p.material_index=(i//nx//2)%2
    ob('yelken',me,None,yel)
    for z,w in((2.7,2.15),(5.7,1.65)):fitil([(-w,.02,z),(w,.02,z)],.08,mat('8A5A30','mat'),yel)
    P,T,H,D,C,N=[kars(a,'vinil') for a in 'PTHDCN']
    for c in(P,T,H):c.kok.scale=(.8,)*3
    yuzg=karton([(-.75,0),(-.5,.55),(-.05,1.05),(.38,1.25),(.32,.7),(.5,.0)],mat('6F7F95'),None,(0,0,0),.16);yuzg.modifiers.new('b','BEVEL').width=.05
    # balina (kendi tasarimimiz)
    bal=bos('bal');gv=mat('4C6FE0',r=.25);top((5.6,5.2,4.2),gv,bal,(0,1.5,-4.1),seg=72,ring=44);top((4.9,4.6,2.7),mat('FFF0DC',r=.3),bal,(0,.5,-6.2),seg=56,ring=30)
    gk=[];gp=[]
    for s in(-1,1):
        o=bos('goz',bal,(2.35*s,-2.98,-3.1));top((.72,.35,.8),mat('FBFAF5'),o,seg=28,ring=18);p=bos('pp',o,(0,-.3,0));top((.36,.12,.42),mat('1B1B1F'),p,seg=20,ring=12);top((.12,.06,.13),mat('FBFAF5'),p,(.12,-.1,.16),seg=12,ring=8);gp.append(p);k=top((.8,.44,.88),gv,o,(0,-.02,0),seg=28,ring=18);gk.append(k);fitil(yol3([(1.25*s,-3.35,-4.55),(.6*s,-3.62,-4.75),(0,-3.7,-4.8)]),.06,mat('1B1B1F'),bal) if 1 else 0;top((.45,.1,.28),mat('FF8FA3'),bal,(3.2*s,-2.75,-4.3),(0,0,.65*s),seg=18,ring=10);top((2.2,.9,.3),gv,bal,(5.8*s,-.2,-4.6),(0,.35*s,-.3*s),seg=24,ring=14)
    ms=mat('BDEFFF','jole');fis=bos('fis');R_=random.Random(9);kop=[]
    for i in range(120):kop.append((top(R_.uniform(.28,.62),mat(('FFFFFF','CFF4FF')[i%2],r=.2),fis,seg=14,ring=10),R_.uniform(0,6.28),R_.uniform(0,1),R_.uniform(.2,1)))
    sac1=sac(46,.15,(-1.5,-1.6,1.0),('FFFFFF','BFF3FF','6FE3E0'),hiz=(4,9),r=(.06,.2),seed=2,sure=1.4)+sac(30,6.6,(.2,-2.7,.4),('FFFFFF','BFF3FF','6FE3E0'),hiz=(3,7),seed=5,sure=1.2)+sac(30,9.6,(0,-3,2),('FFFFFF','BFF3FF'),hiz=(3,8),r=(.08,.25),seed=6,sure=1.4)
    isl=bulut(2.35,.4,19.8,1.15,mat('FFFFFF','mat'))
def poz(t,cam):
    co=np.empty(XX.size*3);co[0::3]=XX.ravel();co[1::3]=YY.ravel();co[2::3]=(dal(XX,YY,t)+kabar(XX,YY,t)).ravel();su.data.vertices.foreach_set('co',co);su.data.update()
    z=yuk(0,-.2,t);ex=math.atan((yuk(1.6,0,t)-yuk(-1.6,0,t))/3.2);ey=math.atan((yuk(0,1.2,t)-yuk(0,-1.2,t))/2.4)
    # balina yukselir
    by=-9.5+K(t,[(8.4,0),(10.2,13.2),(10.9,12.7),(11.9,13.0)]);bal.location=(0,1.0,by+.1*math.sin(t*2));gor(bal,t>8.3)
    if t>9.5:zb=by+.15;w=ss(9.5,10.2,t);z=mix(z,max(z,zb-.13),w);ex*=1-w;ey*=1-w;z=max(z,zb-.15)
    F_=12.1
    if t>F_:u=t-F_;zf=19.0*ss(0,1.55,u)+.0;z=z+zf-.25*math.sin(u*9)*(u>1.4)*.6;ex=.10*math.sin(t*7);ey=0
    git(sal_,(0,-.2,z+.12),(ey*.6,-ex,.0));yel.rotation_euler=(0,0,.12*math.sin(t*1.6));bpy.context.view_layer.update();Mx=sal_.matrix_world.copy();yer=lambda x,y,h=.36:tuple(Mx@Vector((x,y,h)))
    # yuzgec: cember, sonra sala dogru
    a=2.6;fx,fy=60,0;yd=0
    if 1.9<t<5.0:q=(t-1.9)/3.1;an=-2.7+q*7.6;fx,fy=5.0*math.cos(an)*1.0,-1.0+4.6*math.sin(an);yd=an+math.pi/2;fx*=.62 if fy<-2 else .9
    elif 5.0<=t<6.0:q=ss(5.0,6.0,t);fx,fy=mix(2.2,.15,q),mix(-5.2,-3.0,q);yd=2.3
    dal_=1.5*ss(5.75,6.05,t);yuzg.hide_render=not 1.9<t<6.05;git(yuzg,(fx,fy,yuk(fx,fy,t)-.1-dal_-1.2*(1-ss(1.9,2.3,t))),(0,0,yd if abs(math.cos(yd))>.35 else yd))
    kor=3.6<t<6.75;bak=(max(-.95,min(.95,fx/3.2)),-.45 if fy<0 else .2) if 2.3<t<5.9 else None;zp=t>F_;bln=t>10.2
    sar=-ex*1.0
    def G(x,L):
        if bak:d=fx-x;return (max(-.95,min(.95,d/2.2)),-.5 if fy<0 else .25)
        return S(t,L)
    sik=.45*ss(3.6,4.1,t)*(1-ss(6.9,7.3,t))
    P.poz(yer(0,-.75),sq=yayl(t,.5,.2)+yayl(t,6.7,.15)+(.12*ss(11.7,12.05,t)*(t<12.1)),uz=.16*(12.1<t<12.9),rol=sar+(.03*math.sin(t*50) if kor else 0),gz=G(0,[(0,(-.8,.4)),(.9,(.3,.2)),(5.9,(0,-.9)),(6.65,(0,-.5)),(8.5,(-.5,-.8)),(9.6,(0,-.9)),(10.7,(0,-.95)),(11.8,(-.7,0)),(12.1,(0,.9)),(13.6,(.8,.2)),(14.4,(0,0))]),ag=S(t,[(0,'o'),(.7,'gul'),(3.0,'o'),(3.8,'uz'),(6.65,'o'),(7.1,'ac'),(8.7,'duz'),(9.6,'o'),(10.9,'uz'),(11.8,'gul'),(12.1,'ac'),(13.7,'gul'),(14.4,'ac')]),ky=S(t,[(0,.08),(.8,.02),(3.0,.1),(7.1,.03),(9.6,.12),(11.8,.03)]),ka=S(t,[(0,0),(3.6,.35),(7.1,0),(9.6,.3),(11.8,0)]),pk=.65 if kor or 9.6<t<11.6 else 1,lid=kirp(t,1.4,4.7,7.8,11.2,13.9),kol=S(t,[(0,(sal,sal)),(.8,(din,din)),(3.6,(kork,kork)),(6.9,(sal,sal)),(7.8,(din,din)),(9.6,(kork,kork)),(12.1,(sal,sal)),(13.4,(din,din))]))
    T.poz(yer(1.75-sik,-.85),sq=yayl(t,.55,.2)+yayl(t,6.75,.15),uz=.16*(12.1<t<12.9),yaw=.5*(2.4<t<3.6),rol=sar+(.03*math.sin(t*50+1) if kor else 0),gz=G(1.6,[(0,(-.8,.3)),(.9,(.8,.2)),(5.9,(-.6,-.9)),(6.65,(-.7,-.4)),(8.5,(-.6,-.8)),(9.6,(0,-.9)),(11.0,(-.3,-.95)),(11.8,(-.9,0)),(12.1,(0,.9)),(13.6,(.6,.4)),(14.4,(0,0))]),ag=S(t,[(0,'ac'),(2.4,'o'),(3.8,'uz'),(6.65,'o'),(7.0,'ac'),(8.8,'o'),(11.8,'gul'),(12.1,'ac')]),ky=S(t,[(0,.05),(2.4,.1),(7.0,.03),(8.8,.1),(11.8,.04)]),lid=kirp(t,1.7,5.2,8.1,10.7,13.7),kol=S(t,[(0,(sal,sal)),(.8,(din,din)),(2.5,(din,(1.35,.15,.4))),(3.6,(kork,kork)),(6.9,(sal,sal)),(7.8,(din,din)),(9.6,(kork,kork)),(12.1,(sal,sal))]))
    for i,x in enumerate(T.anl):x.rotation_euler=(0,(-1,1)[i]*.12*math.sin(t*8),0)
    H.poz(yer(-1.85+sik,-.7),sq=yayl(t,.45,.2)+yayl(t,6.7,.12),uz=.14*(12.1<t<12.9),yaw=S(t,[(0,.3),(3.6,.1)]),rol=sar+(.03*math.sin(t*50+2) if kor else 0),gz=G(-1.8,[(0,(-.6,.4)),(.9,(.6,.3)),(5.9,(.6,-.9)),(6.65,(.8,-.4)),(8.5,(.3,-.9)),(9.6,(0,-.95)),(11.8,(.9,0)),(12.1,(0,.9)),(13.6,(.9,.2)),(14.4,(0,0))]),ag=S(t,[(0,'o'),(.8,'gul'),(3.3,'o'),(6.65,'duz'),(7.2,'ac'),(9.0,'o'),(11.8,'duz'),(12.1,'ac'),(13.6,'gul'),(14.4,'ac')]),ky=S(t,[(0,.1),(.8,.0),(3.3,.12),(7.2,.03),(9.0,.12),(11.8,.02)]),lid=kirp(t,2.0,4.3,8.0,11.5,14.1),kol=S(t,[(0,(sal,sal)),(.8,(din,din)),(3.6,(kork,kork)),(7.0,(din,din)),(9.6,(kork,kork)),(12.1,(sal,sal))]))
    # Fistik yuzgecle cikar
    if 6.5<t<F_+9:
        if t<9.1:dx,dy=.2,-3.0;dz=yuk(dx,dy,t)-.35-1.6*(1-ss(6.5,6.7,t))+zipla(t,6.5,7.05,1.5);w=0;p=(dx,dy,dz)
        if t>=8.8:w=ss(8.8,9.3,t);q=yer(.85,-1.75);p=tuple(mix(a,b,w) for a,b in zip((.2,-3.0,yuk(.2,-3.0,t)-.35),q));p=(p[0],p[1],p[2]+zipla(t,8.8,9.3,1.2))
    else:p=(0,0,-40)
    ufk(D,p,0,.95,gz=S(t,[(0,(0,0)),(7.2,(0,.6)),(8.7,(0,-.8)),(10,(0,-.9)),(12.1,(0,.9)),(13.8,(.6,.2))]),ag=S(t,[(0,'gul'),(6.5,'ac'),(8.7,'o'),(12.1,'ac')]),lid=kirp(t,7.4,8.3,11.0,14.2),sq=.07*max(0,math.sin(t*15))*(7<t<8.6))
    if 6.45<t:git(yuzg,(p[0],p[1]+.1,p[2]+.98),(0,0,.25+.15*math.sin(t*9)),.62);yuzg.hide_render=False
    # balina gozleri
    ka_=ss(10.55,10.8,t)*(1-1*(11.45<t<11.6))
    for k in gk:k.hide_render=ka_>.5
    for q in gp:q.location=(0,-.3,.28*ss(10.9,11.1,t))
    # fiskiye
    for i,(o,an,f,r_) in enumerate(kop):
        o.hide_render=t<F_
        if t>=F_:h=z-.3-(by-.1);v=(f+t*.9*(.6+.4*r_))%1;rr=.55*r_+1.9*v**6;o.location=(rr*math.cos(an+t),1.0+rr*math.sin(an+t)*.8-1.0,by-.1+max(.2,h-1.05)*v);o.scale=(.6+1.1*v,)*3
        if i<16:h=z-.62;o.location=((i%6-2.5)*.72+.1*math.sin(t*6+i),-1.2+.95*(i//6)+.08*math.cos(t*5+i),h+.12*math.sin(t*8+an)-.12*(i//6));o.scale=((.95+.3*r_)*ss(F_,F_+.35,t)+.01,)*3
    sacoyna(sac1,t)
    ufk(C,(3.02,-.95,23.35),-.3,1,gz=(-.8,.1),ag='gul',lid=t<13.9);ufk(N,(3.95,-.8,23.45),-.35,1,gz=(-.7,.0),ag=S(t,[(0,'gul'),(13.2,'o'),(14,'gul')]),lid=kirp(t,14.3),sq=.06*max(0,math.sin(t*12)))
    isl.location=(3.5,.3,23.0)
    if t<8.4:q=ss(.4,2.2,t);zz=ss(5.2,6.2,t)*(1-ss(7.8,8.4,t));kamera(cam,(0,-19+2.2*zz,3.3-.5*zz),(0,0,3.3+.25*z-.6*zz),36,.04,(0,-1,1))
    elif t<F_:q=ss(8.6,10.5,t);kamera(cam,(0,-19-9.5*q,3.3+1.4*q),(0,0,3.4+.4*q+.15*math.sin(t*45)*(9.2<t<10.1)),36,.03,(0,-1,1))
    else:q=ss(F_,F_+1.2,t);kamera(cam,(.85*q,-28.5+7*q,mix(4.7,z+2.0,q)),(.85*q,0,mix(3.8,z+2.2,q)),36,.0)
if __name__=='__main__':ana(AD,kur,poz)
