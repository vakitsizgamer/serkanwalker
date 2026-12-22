"""Güneşli kasaba: +X yönünde sokak, evler y=+D duvarında; güneş kameranın sol arkasında, gölgeler sağa-duvara uzar."""
import bpy,math,random
from mathutils import Vector
from karakter import mat,ob,setmesh,sph,tubegeo,lin,M
D=5.2
def box(n,m,c,s,bev=.05,rot=0):
    me=bpy.data.meshes.new(n);o=ob(n,me,m);x,y,z=[v/2 for v in s];V=[(a*x,b*y,c_*z) for a in(-1,1) for b in(-1,1) for c_ in(-1,1)]
    setmesh(o,V,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],False);o.location=c;o.rotation_euler[2]=rot
    if bev:b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=3
    return o
def prism(n,m,pts,y0,y1,loc=(0,0,0),bev=.05):
    k=len(pts);V=[(x,y0,z) for x,z in pts]+[(x,y1,z) for x,z in pts];F=[tuple(range(k)),tuple(range(2*k-1,k-1,-1))]+[(i,i+k,(i+1)%k+k,(i+1)%k) for i in range(k)]
    o=ob(n,bpy.data.meshes.new(n),m);setmesh(o,V,F,False);o.location=loc
    if bev:b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=3
    return o
def tex(n,a,b,mort,sx,sy,w,rough=.8,off=.5,bump=.5):
    if n in M:return M[n]
    m=mat(n,a,rough);T=m.node_tree;N=T.nodes;L=T.links;P=N['Principled BSDF'];tc=N.new('ShaderNodeTexCoord');br=N.new('ShaderNodeTexBrick')
    br.inputs['Color1'].default_value=lin(a);br.inputs['Color2'].default_value=lin(b);br.inputs['Mortar'].default_value=lin(mort);br.inputs['Scale'].default_value=1;br.inputs['Brick Width'].default_value=sx;br.inputs['Row Height'].default_value=sy;br.inputs['Mortar Size'].default_value=w;br.inputs['Mortar Smooth'].default_value=.6;br.offset=off
    L.new(tc.outputs['Object'],br.inputs['Vector']);L.new(br.outputs['Color'],P.inputs['Base Color']);bp=N.new('ShaderNodeBump');bp.inputs['Strength'].default_value=bump;bp.inputs['Distance'].default_value=.04;bp.invert=True;L.new(br.outputs['Fac'],bp.inputs['Height']);L.new(bp.outputs[0],P.inputs['Normal']);return m
def arc(w,h,r,n=14):return [(-w/2,0),(w/2,0)]+[(w/2*math.cos(t),h-r+r*math.sin(t)) for t in [math.pi*i/n for i in range(n+1)]]
def pencere(x,z,w,h,y,rk,sh,flower):
    tr=mat('soveW','#FFF6E6',.5,.1);gl=mat('cam','#6FB7DE',.06,1);prism('sove',tr,[(a*1.0,b) for a,b in arc(w+.28,h+.2,w*.4)],-.12,.05,(x,y,z-.1),.03);prism('cam',gl,arc(w,h,w*.36),-.15,.0,(x,y,z),.0)
    box('cita',tr,(x,y-.16,z+h*.5),(.07,.06,h*.98),.015);box('cita2',tr,(x,y-.16,z+h*.5),(w,.06,.07),.015)
    s=mat('kepenk'+sh,sh,.55,.15)
    for g in(-1,1):
        box('kep',s,(x+g*(w/2+.36),y-.08,z+h*.46),(.42,.1,h*.98),.03)
        for q in range(5):box('lam',s,(x+g*(w/2+.36),y-.15,z+h*(.12+.17*q)),(.32,.05,.07),.015)
    if flower:
        box('saksi',mat('ahsap','#A8663C',.7,0,0,0,0,.3),(x,y-.28,z-.2),(w+.3,.34,.26),.04);R=random.Random(int(x*31+z*7))
        for q in range(9):
            fx=x-w/2+w*q/8;sph('yap',mat('yap','#4FA84A',.6),None,(.12,.12,.12),(fx,y-.3,z-.02+R.random()*.06),10,7);sph('cic',mat('cic'+str(q%3),['#FF5C8A','#FFD23F','#FFFFFF'][q%3],.5),None,(.07,.07,.07),(fx+R.random()*.08,y-.4,z+.06+R.random()*.1),8,6)
def ev(x,w,h,col,roof,sh,awn=None,blank=False,y=D):
    wm=mat('siva'+col,col,.85,0,0,0,0,.25,5);box('ev',wm,(x,y+2,h/2),(w-.06,4,h),.08);box('etek',mat('tas','#CDBFAE',.9,0,0,0,0,.5,6),(x,y-.02,.3),(w,.16,.6),.05)
    cat=tex('kiremit'+roof,roof,roof,'#5A2A2A',.42,.34,.03);o=prism('cati',cat,[(-w/2-.3,h-.05),(w/2+.3,h-.05),(w/2-.1,h+.45),(0,h+2.3),(-w/2+.1,h+.45)],-.35,4.2,(x,y,0),.07);prism('alin',mat('alin'+roof,roof,.8,0,0,0,0,.35,6),[(-w/2-.32,h-.05),(w/2+.32,h-.05),(w/2-.09,h+.47),(0,h+2.34),(-w/2+.09,h+.47)],-.42,-.34,(x,y,0),.03);sph('tepecam',mat('cam','#6FB7DE',.06,1),None,(.34,.06,.34),(x,y-.42,h+.95),24,16);sph('tepesove',mat('soveW','#FFF6E6',.5,.1),None,(.44,.04,.44),(x,y-.42,h+.95),24,16);box('sacak',mat('soveW','#FFF6E6',.5,.1),(x,y-.2,h-.05),(w+.5,.5,.2),.05)
    if blank:return
    n=2 if w>4.2 else 1
    for k in range(1,int(h//3)+ (1 if h%3>2.2 else 0)):
        for i in range(n):pencere(x+(i-(n-1)/2)*w*.46,.95+k*2.75,1.05,1.45,y,col,sh,(k+i)%2==1)
    dx=x-w*.22;dc=mat('kapi'+sh,sh,.45,.3);prism('ksove',mat('soveW','#FFF6E6',.5,.1),arc(1.55,2.65,.75),-.14,.05,(dx,y,0),.03);prism('kapi',dc,arc(1.25,2.45,.62),-.19,0,(dx,y,.02),.02)
    for q in(.55,1.35):box('pano',dc,(dx,y-.2,q+.1),(.8,.06,.55),.03)
    sph('tok',mat('pirinc','#E8B23A',.25,0,0,1),None,(.07,.07,.07),(dx+.45,y-.27,1.15),12,8);box('esik',mat('tas','#CDBFAE',.9),(dx,y-.35,.08),(1.7,.7,.16),.04)
    if awn:
        vx=x+w*.24;prism('vit',mat('soveW','#FFF6E6',.5,.1),[(-.95,.55),(.95,.55),(.95,2.25),(-.95,2.25)],-.12,.05,(vx,y,0),.03);prism('vitc',mat('cam2','#8FD0E8',.06,1),[(-.82,.68),(.82,.68),(.82,2.12),(-.82,2.12)],-.15,0,(vx,y,0),0)
        for q in range(8):
            m=mat('tente'+(awn if q%2 else 'w'),awn if q%2 else '#FFF8EC',.7);xx=vx-1.05+q*.3;prism('ten',m,[(-.15,0),(.15,0),(.15,.02),(-.15,.02)],0,.01,(0,0,-9),0)
            o=ob('tn',bpy.data.meshes.new('tn'),m);V=[];F=[];a0,a1=xx-.15,xx+.15
            for t in range(7):u=t/6;yy=y-.1-1.05*u;zz=2.85-.55*u-.12*math.sin(math.pi*u);V+=[(a0,yy,zz),(a1,yy,zz)]
            V+=[(a0+.04,y-1.16,2.12),(a1-.04,y-1.16,2.12)];F=[(2*t,2*t+1,2*t+3,2*t+2) for t in range(7)];setmesh(o,V,F,False);o.modifiers.new('s','SOLIDIFY').thickness=.04
def agac(x,y,s=1,c='#5DB74C'):
    g=mat('govde','#8A5A3A',.9,0,0,0,0,.6,10);o=ob('gv',bpy.data.meshes.new('gv'),g);setmesh(o,*tubegeo([(x,y,0),(x+.05,y,.9*s),(x-.03,y,2.2*s)],.17*s,12,lambda u:1.35-.6*u));R=random.Random(int(x*13+y))
    for i in range(11):
        a=i*2.4;r=.95*s*math.sqrt(i/11);q=sph('tac',mat('yaprak'+c+str(i%2),c if i%2 else '#7CCB55',.7,0,0,0,0,.9,7),None,((.75-.02*i)*s,)*3,(x+math.cos(a)*r,y+math.sin(a)*r,(3.1+.75*math.cos(i*1.7))*s),24,16)
    for q in range(16):a=2*math.pi*q/16;box('cev',mat('tas','#CDBFAE',.9),(x+.62*math.cos(a),y+.62*math.sin(a),.07),(.26,.16,.16),.04,a+math.pi/2)
def lamba(x,y):
    d=mat('demir','#2F4A5A',.4,.4,0,.3);o=ob('dr',bpy.data.meshes.new('dr'),d);setmesh(o,*tubegeo([(x,y,0),(x,y,1.5),(x,y,3.6)],.075,12,lambda u:1.5-.6*u));sph('tb',d,None,(.2,.2,.14),(x,y,.1),16,10);sph('fn',mat('fener','#FFF0B8',.3,.5,0,0,.5),None,(.27,.27,.32),(x,y,3.9),24,16);sph('kp',d,None,(.32,.32,.13),(x,y,4.18),20,10);sph('tp',d,None,(.07,.07,.1),(x,y,4.34),10,8)
def flama(p,q,n=13):
    p,q=Vector(p),Vector(q);P=[p.lerp(q,i/n)-Vector((0,0,1.1*math.sin(math.pi*i/n))) for i in range(n+1)];o=ob('ip',bpy.data.meshes.new('ip'),mat('ip','#FFFFFF',.8));setmesh(o,*tubegeo(P,.018,6))
    for i in range(n):
        a=P[i];d=(P[i+1]-a);o=ob('fl',bpy.data.meshes.new('fl'),mat('fl%d'%(i%4),['#FF5C7A','#FFD23F','#4AB8E8','#7ED06A'][i%4],.7));setmesh(o,[a+d*.12,a+d*.88,a+d*.5-Vector((0,.05,.52))],[(0,1,2)],False)
def bulut(x,y,z,s):
    m=mat('bulut','#FFFFFF',.9,0,0,0,.35);r=bpy.data.objects.new('bulut',None);bpy.context.scene.collection.objects.link(r);r.location=(x,y,z)
    for dx,dz,q in[(-1.5,0,.8),(-.6,.35,1.15),(.55,.25,1.05),(1.5,0,.75),(0,-.1,1)]:sph('bl',m,r,(q*s,q*s*.7,q*s*.85),(dx*s,0,dz*s),24,16)
    return r
def kur():
    W=bpy.context.scene.world or bpy.data.worlds.new('w');bpy.context.scene.world=W;W.use_nodes=True;N=W.node_tree.nodes;L=W.node_tree.links;bg=N['Background'];tc=N.new('ShaderNodeTexCoord');sp=N.new('ShaderNodeSeparateXYZ');cr=N.new('ShaderNodeValToRGB');L.new(tc.outputs['Generated'],sp.inputs[0]);L.new(sp.outputs[2],cr.inputs[0]);L.new(cr.outputs[0],bg.inputs[0])
    e=cr.color_ramp.elements;e[0].position=0;e[0].color=lin('#FFE9C4');e[1].position=.55;e[1].color=lin('#4FB2F0');k=e.new(.16);k.color=lin('#A9E1FA');bg.inputs[1].default_value=.75
    su=bpy.data.lights.new('gunes','SUN');su.energy=4.2;su.color=(1,.88,.7);su.angle=.012;so=bpy.data.objects.new('gunes',su);bpy.context.scene.collection.objects.link(so);so.rotation_euler=Vector((.80,.62,-.62)).to_track_quat('-Z','Y').to_euler()
    yol=tex('parke','#E3C7A0','#D3AF86','#A98A68',.62,.42,.035,.85);o=ob('yol',bpy.data.meshes.new('yol'),yol);setmesh(o,[(-40,-40,0),(70,-40,0),(70,D-1.5,0),(-40,D-1.5,0)],[(0,1,2,3)],False)
    kal=tex('kaldirim','#F1E6D4','#E4D5C0','#B9A98F',.9,.9,.03,.85);box('kaldirim',kal,(15,D+.2,.06),(110,3.4,.14),.04);box('bordur',mat('bordur','#D9CDBB',.9),(15,D-1.52,.07),(110,.16,.2),.05)
    x=-14;C=[(4.6,8.6,'#FFC36B','#E0583F','#2F8F8A','#E8505B'),(3.8,7.2,'#8FD3C7','#C8503C','#FF8A5C',None),(4.8,9.2,'#FF9C8A','#8A4FA0','#3E6FA8','#3FA7D6'),(4.0,7.6,'#FFE08A','#D9603A','#4FA35A',None),(4.6,8.8,'#A9C7F2','#E0583F','#F2B632','#F2B632')]
    i=0
    while x<46:
        w,h,c,r,sh,aw=C[i%5]
        if i==5:# dev gölge için geniş boş duvar
            ev(x+5,10,10.5,'#FFE9CF','#D9603A','#4FA35A',blank=True);x+=10.1;i+=1;continue
        if i==9:ev(x+5,10,11,'#FFDDBE','#8A4FA0','#4FA35A',blank=True);x+=10.1;i+=1;continue
        ev(x+w/2,w,h,c,r,sh,aw);x+=w+.05;i+=1
    for k,(a,b) in enumerate([(-10,3.7),(-3.6,3.9),(1.2,3.8),(20.5,3.8),(27.5,3.8)]):agac(a,b,.95+.1*(k%2))
    for a in(-6.8,-.9,7.0,18.5,25):lamba(a,D-1.2)
    for a in(-8,-1.5,18.4,24.6):flama((a,D-.1,6.6),(a+6,D-.1,6.4))
    bn=mat('bank','#C9743C',.6,.2)
    for bx in(3.6,23.6):
        for q in range(3):box('bk',bn,(bx,D-1.05+q*.17,.55),(1.7,.14,.07),.02);box('bk2',bn,(bx,D-.55,.8+q*.19),(1.7,.07,.15),.02)
        for g in(-.7,.7):box('by',mat('demir','#2F4A5A'),(bx+g,D-.85,.3),(.08,.5,.5),.02)
    # karşı sıra (ters açı planları için): 180° dönük, gölge düşürmez
    onceki=set(bpy.data.objects);X=[0,4.7,8.6,13.5,17.6,22.3,26.2,31.1,35.2,39.9,43.8]
    for j in range(10):
        w,h,c,r_,sh,aw=C[(j+2)%5];w=X[j+1]-X[j]-.05;ev((X[j]+X[j+1])/2,w,h,c,r_,sh,aw)
    for a in(3,11,19.5,27.5,34,41):agac(a,3.6,.95)
    for a in(7,15.5,23.5,31,38):lamba(a,3.9)
    from mathutils import Matrix
    R_=Matrix.Translation((56,-11.5,0))@Matrix.Rotation(math.pi,4,'Z');bpy.context.view_layer.update();KARSI=[]
    for o in set(bpy.data.objects)-onceki:o.matrix_world=R_@o.matrix_world;o.visible_shadow=False;KARSI.append(o)
    # sokağın sonu: saat kulesi + tepeler
    kx=52;box('kule',mat('kule','#FFD9A0',.85,0,0,0,0,.3),(kx,-1,7),(4,4,14),.1);prism('kc',tex('kiremit#8A4FA0','#8A4FA0','#8A4FA0','#5A2A2A',.42,.34,.03),[(-2.5,14),(2.5,14),(0,18.5)],-2.5,2.5,(kx,-1,0),.05)
    for k,(a,b,r,c) in enumerate([(60,14,16,'#8CCB6B'),(75,-8,20,'#74BE7A'),(66,-26,17,'#9BD675'),(20,40,26,'#8CCB6B'),(-10,42,24,'#74BE7A'),(48,40,24,'#9BD675')]):sph('tepe',mat('tepe'+c,c,.95,0,0,0,0,.5,.6),None,(r,r,r*.55),(a,b,-2),48,24)
    return dict(sun=so,karsi=KARSI,bulut=[bulut(18,26,17,2.2),bulut(34,20,15,1.8),bulut(3,28,19,2),bulut(50,4,20,2.4),bulut(-9,26,16,1.7)])
