import bpy,math,random
from mathutils import Vector
from hamur import *
def basla(w=1080,h=1920,spp=16):
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';c=s.cycles;c.device='CPU';c.samples=spp;c.use_adaptive_sampling=False;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.max_bounces=3;c.diffuse_bounces=2;c.glossy_bounces=1;c.caustics_reflective=c.caustics_refractive=False
    r=s.render;r.resolution_x=w;r.resolution_y=h;r.use_persistent_data=True;r.image_settings.file_format='JPEG';r.image_settings.quality=95
    s.view_settings.view_transform='Khronos PBR Neutral';s.view_settings.exposure=.12
    k=bpy.data.cameras.new('k');co=bpy.data.objects.new('k',k);s.collection.objects.link(co);s.camera=co;k.sensor_fit='VERTICAL';k.sensor_height=24;return s,co
def kamera(co,p,hd,mm=36,bul=.05,od=None):
    co.location=p;co.rotation_euler=(Vector(hd)-Vector(p)).to_track_quat('-Z','Y').to_euler();co.data.lens=mm;d=co.data.dof;d.use_dof=bul>0
    if bul:d.aperture_fstop=mm/1000/(2*bul);d.focus_distance=(Vector(od or hd)-Vector(p)).length
def isik():
    s=bpy.context.scene;w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;b=w.node_tree.nodes['Background'];b.inputs[0].default_value=lin('CFE6FF');b.inputs[1].default_value=.72
    def l(t,p,hd,e,c,**k):
        L=bpy.data.lights.new(t,t);L.energy=e;L.color=lin(c)[:3]
        for a,v in k.items():setattr(L,a,v)
        o=bpy.data.objects.new(t,L);s.collection.objects.link(o);o.location=p;o.rotation_euler=(Vector(hd)-Vector(p)).to_track_quat('-Z','Y').to_euler()
    l('SUN',(-7,-9,13),(0,0,0),3.6,'FFF0D2',angle=.16);l('AREA',(7,-8,5),(0,0,2),260,'FFD9C2',size=6)
def cim(rng):
    """ortak otlar/cicekler: ayni agin kopyalari"""
    ot=[]
    for k in range(4):
        V=[];F=[]
        for j in range(5):
            a=rng.uniform(0,6.28);l=rng.uniform(.16,.34);d=.10*l/.25;p=(rng.uniform(-.05,.05),rng.uniform(-.05,.05),-.02);v,f=boru([p,(p[0]+d*.4*math.cos(a),p[1]+d*.4*math.sin(a),l*.6),(p[0]+d*1.3*math.cos(a),p[1]+d*1.3*math.sin(a),l)],[.03,.024,.008],6);n=len(V);V+=v;F+=[tuple(q+n for q in x) for x in f]
        me=ag('ot',V,F);me.materials.append(kil(('5DB83F','4FA83A','74C94C','3F9A35')[k]));ot.append(me)
    return ot
def kur():
    rng=random.Random(4);isik()
    # kagit gokyuzu
    me=bpy.data.meshes.new('gok');me.from_pydata([(-26,15,-4),(26,15,-4),(26,15,34),(-26,15,34)],[],[(0,1,2,3)]);m=bpy.data.materials.new('gok');m.use_nodes=True;T=m.node_tree;N=T.nodes;L=T.links;em=N.new('ShaderNodeEmission');tc=N.new('ShaderNodeTexCoord');sp=N.new('ShaderNodeSeparateXYZ');mr=N.new('ShaderNodeMapRange');mr.inputs['From Min'].default_value=1;mr.inputs['From Max'].default_value=17;L.new(tc.outputs['Object'],sp.inputs[0]);L.new(sp.outputs[2],mr.inputs['Value']);mx=N.new('ShaderNodeMix');mx.data_type='RGBA';mx.inputs[6].default_value=lin('C9EEFF');mx.inputs[7].default_value=lin('58B4F2');L.new(mr.outputs[0],mx.inputs[0]);L.new(mx.outputs[2],em.inputs[0]);em.inputs[1].default_value=.95;L.new(em.outputs[0],N['Material Output'].inputs[0]);me.materials.append(m);ob('gok',me)
    # zemin
    nx,ny=90,90;V=[];F=[];h=lambda x,y:.10*noise.noise(Vector((x*.55,y*.55,2)))+.045*noise.noise(Vector((x*1.9,y*1.9,5)))+max(0,y-4)**2*.018
    for j in range(ny+1):
        for i in range(nx+1):x,y=-13+26*i/nx,-9+22*j/ny;V.append((x,y,h(x,y)))
    for j in range(ny):
        for i in range(nx):a=j*(nx+1)+i;F.append((a,a+1,a+nx+2,a+nx+1))
    z=ag('zemin',V,F);z.materials.append(kil('7CCB4E',.6,1.3,.8));ob('zemin',z)
    sab=dict(boil=False)
    # yol (yapistirilmis cakillar)
    for i in range(46):
        a=i/45;x=-6+12*a+rng.uniform(-.3,.3);y=-3.9-.5*math.sin(a*5)+rng.uniform(-.45,.45);top('cak',(rng.uniform(.14,.3),rng.uniform(.12,.24),.07),kil(rng.choice(['F2D9A8','E8C48A','F7E6C4','DDB57C'])),None,(x,y,h(x,y)+.01),seg=16,ring=10,amp=.09,**sab)
    # tepeler
    for x,y,rx,rz,c in ((-7,11,6.5,3.6,'63B955'),(6.5,12,7.5,4.6,'57AC50'),(0,13.5,7,5.6,'83CB74'),(-11,13,6,6.2,'74C06A')):top('tepe',(rx,2.2,rz),kil(c,.6,1.2,.45),None,(x,y,-.4),amp=.05,seg=56,ring=30,**sab)
    # agaclar
    for x,y,b,c in ((-4.4,5.2,1.25,'3FA34D'),(4.5,5.6,1.4,'2F9350'),(-6.6,7.4,1.5,'55B04A'),(6.9,7.8,1.3,'48A84F'),(2.0,8.6,1.15,'F08FB4'),(-2.2,8.9,1.05,'F5A54A')):
        g=bos('agac',None,(x,y,h(x,y)-.05));g.scale=(b,)*3;fitil('gov',[(0,0,0),(.05,0,.7),(-.03,0,1.4),(.02,0,1.9)],[.24,.19,.17,.15],kil('9A6338',.6,1.4),g);k=kil(c,.58,1.2)
        for q in range(9):a=q*2.4;r=.62 if q else 0;top('yap',rng.uniform(.52,.7),k,g,(r*math.cos(a),r*math.sin(a)*.8,2.3+(.55 if q%3==0 else 0)+(.35 if q==0 else rng.uniform(-.1,.2))),amp=.10,seg=24,ring=16,sc=2.2,**sab)
        for q in range(6):a=rng.uniform(3.4,6.0);top('mey',.10,kil('E8453C' if c[0]!='F' else 'FFF3D6'),g,(1.05*math.cos(a),1.0*math.sin(a),2.2+rng.uniform(-.2,.8)),seg=14,ring=10,**sab)
    # gunes + bulutlar (telle asili)
    g=bos('gunes',None,(3.3,13.6,11.6));top('gn',(1.35,.5,1.35),kil('FFD23F',.5,1.2,.6),g,**sab);[fitil('isin',[(1.65*math.cos(a),0,1.65*math.sin(a)),((2.35 if q%2 else 2.1)*math.cos(a+.08),0,(2.35 if q%2 else 2.1)*math.sin(a+.08))],[.2,.09],kil('FFB02E'),g) for q,a in enumerate([2*math.pi*q/12 for q in range(12)])];bl=[]
    for x,z,b in ((-3.6,11.2,1.15),(-1.0,14.2,.8),(4.6,8.3,.85),(-5.6,7.9,.9)):
        g=bos('bulut',None,(x,12.6,z));g.scale=(b,)*3;bl.append(g)
        for dx,dz,r in ((-1.1,0,.55),(-.45,.32,.75),(.4,.28,.85),(1.1,0,.6),(0,-.1,.7)):top('b',(r,r*.7,r*.85),kil('FFFFFF',.6,1,.7,.03),g,(dx,0,dz),amp=.08,seg=26,ring=16,**sab)
    # cit
    for i in range(15):
        x=-7+i;y=4.1+.12*math.sin(i*1.7);top('cit',(.17,.09,.62),kil('FFF3E0',.55),None,(x,y,.55+h(x,y)),(0,rng.uniform(-.06,.06),0),amp=.05,seg=18,ring=14,**sab)
    for z in (.45,.85):fitil('kiris',[(-8+i*2,4.2,z+.03*math.sin(i*2)) for i in range(9)],.07,kil('F6E2C4'))
    # cimen + cicek + mantar
    ot=cim(rng)
    for i in range(330):
        x=rng.uniform(-7,7);y=rng.uniform(-6.2,4.6)
        if abs(x)<3.1 and -2.9<y<.9 and rng.random()<.72 or -4.7<y<-3.1:continue
        ob('ot',rng.choice(ot),None,None,(x,y,h(x,y)),(0,0,rng.uniform(0,6.3)),rng.uniform(.8,1.5))
    for i in range(44):
        x=rng.uniform(-6,6);y=rng.choice([rng.uniform(-6.3,-4.8),rng.uniform(1.4,4.2)])
        if y<0 and abs(x)<2.2 and rng.random()<.5:continue
        g=bos('cic',None,(x,y,h(x,y)));b=rng.uniform(.8,1.35);g.scale=(b,)*3;hh=rng.uniform(.3,.55);fitil('sap',[(0,0,-.05),(.03,0,hh*.5),(0,0,hh)],.028,kil('3F9A35'),g);k=kil(rng.choice(['FF6FA3','FFFFFF','FF8A3C','B07BFF','FF5A5A']));t=bos('bas',g,(0,-.03,hh));t.rotation_euler=(rng.uniform(-1.1,-.5),0,rng.uniform(-.4,.4))
        for q in range(6):a=q*math.pi/3;top('yp',(.085,.06,.03),k,t,(.105*math.cos(a),.105*math.sin(a),0),(0,0,a),seg=12,ring=8,amp=.08,**sab)
        top('or',(.06,.06,.045),kil('FFD23F'),t,(0,0,.02),seg=12,ring=8,**sab)
    for x,y,b in ((-3.3,1.9,1.0),(-2.8,2.3,.7),(3.5,1.5,.9),(4.1,-2.4,.7),(-4.2,-1.8,.8)):
        g=bos('man',None,(x,y,h(x,y)));g.scale=(b,)*3;top('ms',(.13,.13,.26),kil('FFF0DC'),g,(0,0,.2),seg=18,ring=12,**sab);top('mk',(.34,.34,.24),kil('E8453C'),g,(0,0,.42),z1=math.pi*.6,seg=26,ring=14,**sab)
        for q in range(7):a=q*.9;top('mb',(.05,.05,.025),kil('FFFFFF',benek=.02),g,(.24*math.cos(a),.24*math.sin(a),.56),(0,.7,a),seg=10,ring=8,**sab)
    # telli kelebekler
    kel=[]
    for x,y,z,c in ((-2.6,1.4,3.5,'FF8A3C'),(2.15,2.4,4.6,'B07BFF')):
        g=bos('kel',None,(x,y,z));top('kg',(.045,.045,.14),kil('2A2A30'),g,seg=12,ring=8,**sab);kn=[]
        for s in (-1,1):w=bos('kn',g);top('k1',(.17,.03,.14),kil(c),w,(.17*s,0,.07),(0,-.4*s,0),seg=16,ring=10,**sab);top('k2',(.12,.03,.10),kil('FFD23F'),w,(.13*s,0,-.1),(0,.4*s,0),seg=16,ring=10,**sab);kn.append(w)
        t=bpy.data.materials.get('tel') or bpy.data.materials.new('tel');t.use_nodes=True;t.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value=.9;t.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value=.3;fitil('tel',[(0,.05,-.1),(.05,.2,-z*.5),(0,.1,-z)],.010,t,g,n=6);kel.append((g,kn,Vector((x,y,z))))
    # tahterevalli
    ay=bos('ayak',None,(0,0,0));k=kil('E8453C');top('ay',(.52,.42,.62),k,ay,(0,0,.18),amp=.05);tah=bos('tahta',None,(0,0,.80))
    V,F=boru([(-2.45,0,0),(-1.2,0,.02),(0,0,0),(1.2,0,.02),(2.45,0,0)],.26,16);me=ag('kalas',[(v[0],v[1]*1.75,v[2]*.42) for v in V],F);me.materials.append(kil('FFA93B',.52,1.4));ob('kalas',me,None,tah)
    for s in (-1,1):
        top('oturak',(.62,.5,.10),kil('5B8DEF'),tah,(1.62*s,0,.10),amp=.04);fitil('tut',yol3([(.78*s,-.3,.05),(.76*s,-.3,.42),(.76*s,0,.5),(.76*s,.3,.42),(.78*s,.3,.05)]),.055,kil('B07BFF'),tah)
    top('civ',(.12,.5,.12),kil('FFD23F'),tah,(0,0,.03),seg=20,ring=12)
    return dict(tah=tah,bulut=bl,kel=kel,h=h)
