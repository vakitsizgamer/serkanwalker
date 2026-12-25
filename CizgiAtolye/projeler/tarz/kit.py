"""Ortak kit: hamur karakterlerini baska malzemeyle kurar. python film_x.py bak out.jpg sutun t.. | cek w spp
Film modulu: AD, SURE, FPS, kur(cam), poz(t,cam)."""
import sys,os,math,time,random,subprocess
B=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,B+'/../hamur')
import bpy,numpy as np
from mathutils import Vector
import hamur as hm
from hamur import ob,bos,ag,boru,yol3,lin,pufV,elips,yz3
from sahne import kamera
hm.VAR=1;hm.yamuk=lambda V,amp,sc,seed,k:np.array(V,float)
ss=lambda a,b,t:(lambda u:u*u*(3-2*u))(min(1,max(0,(t-a)/(b-a))))
from film import K,S
kirp=lambda t,*z:any(0<=t-a<.14 for a in z)
din,sal=(1.12,-.35,.35),(1.08,.72,.3);kork=(.62,-.12,1.0)
yayl=lambda t,t0,g=.35,w=17,s=4.5:g*math.exp(-(t-t0)*s)*math.cos((t-t0)*w) if t>=t0 else 0
TIP='vinil';_M={};OPAK={'1B1B1F','FBFAF5','7A1C2E','FF6F91','4A2C1A','FFFFFF'}
def mat(col,tip='vinil',r=None):
    k=(col,tip,r)
    if k in _M:return _M[k]
    m=bpy.data.materials.new(tip+col);m.use_nodes=True;N=m.node_tree.nodes;L=m.node_tree.links;b=N['Principled BSDF'];I=b.inputs;I['Base Color'].default_value=lin(col);I['Roughness'].default_value=.42
    def bump(sc,st,ds,det=2,kind='ShaderNodeTexNoise'):
        tc=N.new('ShaderNodeTexCoord');n=N.new(kind);n.inputs['Scale'].default_value=sc
        if 'Detail' in n.inputs:n.inputs['Detail'].default_value=det
        L.new(tc.outputs['Object'],n.inputs['Vector']);p=N.new('ShaderNodeBump');p.inputs['Strength'].default_value=st;p.inputs['Distance'].default_value=ds;L.new(n.outputs[0],p.inputs['Height']);L.new(p.outputs[0],I['Normal'])
    if tip=='vinil':I['Coat Weight'].default_value=.25;I['Coat Roughness'].default_value=.25
    if tip=='mat':I['Roughness'].default_value=.85
    if tip=='jole':I['Transmission Weight'].default_value=.80;I['IOR'].default_value=1.33;I['Roughness'].default_value=.06;I['Coat Weight'].default_value=.6;I['Emission Color'].default_value=lin(col);I['Emission Strength'].default_value=.10
    if tip=='folyo':I['Metallic'].default_value=.92;I['Roughness'].default_value=.17;bump(3.2,.35,.09,1)
    if tip=='kagit':I['Roughness'].default_value=.95;bump(26,.25,.02,3)
    if tip=='kumas':I['Roughness'].default_value=1;I['Sheen Weight'].default_value=.5;bump(60,.4,.02,1)
    if tip=='isik':I['Emission Color'].default_value=lin(col);I['Emission Strength'].default_value=r or 1
    if r is not None and tip!='isik':I['Roughness'].default_value=r
    _M[k]=m;return m
hm.kil=lambda col,*a,**k:mat(col,TIP if col not in OPAK or TIP=='kagit' else 'vinil')
def tuy(o,n,l,seed=1):
    o.modifiers.new('t','PARTICLE_SYSTEM');s=o.particle_systems[0].settings;s.type='HAIR';s.count=n;s.use_advanced_hair=True;s.hair_length=l;s.hair_step=2;s.brownian_factor=l*.28;s.root_radius=1;s.tip_radius=.25;s.radius_scale=.009;s.render_step=2;s.display_step=1
def kars(ad,tip):
    """Kar ya da Ufak kur"""
    global TIP;TIP=tip;y0=hm.yz3
    if tip=='pelus':TIP='kumas';hm.yz3=lambda u,v,S,h=0:y0(u,v,S,h+.03)
    c=hm.Kar(ad) if ad in 'PTH' else hm.Ufak(ad,(0,0,0))
    if ad in 'PTH':
        c.duz=lambda l,v,c=c:c.goster(l,v)
        if ad=='P':c.goster([c.kasket],0)
        if ad=='T':c.goster(c.biyik+[c.filiz],0)
        if ad=='H':c.goster([c.ant],0)
    if tip=='pelus':
        for o in [c.kok]+list(c.kok.children_recursive):
            n=o.name.split('.')[0]
            if n in('g','kr','el','kf','kulak','uc','kb','gg'):tuy(o,{'g':9000,'kr':5000,'kf':4000,'kb':5000}.get(n,900),.055 if n!='uc' else .04)
        yp=c.yuz.poz
        def yp2(*a,**k):
            hm.yz3=lambda u,v,S,h=0:y0(u,v,S,h+.03)
            try:yp(*a,**k)
            finally:hm.yz3=y0
        c.yuz.poz=yp2
    if tip=='folyo' and ad in 'PTH':
        R=c.R*1.0;V,F=boru([(R*1.03*math.cos(a),0,R*1.03*math.sin(a)) for a in [2*math.pi*i/60 for i in range(61)]],.05,8,uc=False);V=[(v[0],v[1]*.4,v[2]) for v in V];me=ag('dikis',V,F);me.materials.append(mat(c.renk,'folyo'));ob('dikis',me,None,c.ic)
    if tip=='kagit':
        c.kok.scale=(1,.07,1)
        if ad in 'PTH':me=ag('kenar',[(c.R*1.09*math.cos(a),c.R*1.5,c.R*1.09*math.sin(a)) for a in [2*math.pi*i/48 for i in range(48)]],[tuple(range(48))]);me.materials.append(mat('FFFFFF','kagit'));ob('kenar',me,None,c.ic)
    TIP='vinil';hm.yz3=y0;return c
def basla(w,h,spp):
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';c=s.cycles;c.device='CPU';c.samples=spp;c.use_adaptive_sampling=False;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.max_bounces=3;c.diffuse_bounces=2;c.glossy_bounces=2;c.transparent_max_bounces=4;c.caustics_reflective=c.caustics_refractive=False;c.sample_clamp_indirect=4
    r=s.render;r.resolution_x=w;r.resolution_y=h;r.use_persistent_data=True;r.image_settings.file_format='JPEG';r.image_settings.quality=95;s.view_settings.view_transform='Khronos PBR Neutral';s.view_settings.exposure=.12
    k=bpy.data.cameras.new('k');co=bpy.data.objects.new('k',k);s.collection.objects.link(co);s.camera=co;k.sensor_fit='VERTICAL';k.sensor_height=24;return s,co
def isik(t,p,hd,e,c,**k):
    L=bpy.data.lights.new(t,t);L.energy=e;L.color=lin(c)[:3]
    for a,v in k.items():setattr(L,a,v)
    o=bpy.data.objects.new(t,L);bpy.context.scene.collection.objects.link(o);o.location=p;o.rotation_euler=(Vector(hd)-Vector(p)).to_track_quat('-Z','Y').to_euler();return o
def gok(alt,ust,g=.8,z0=-.15,z1=.6):
    """degrade gokyuzu (dunya)"""
    w=bpy.data.worlds.new('w');bpy.context.scene.world=w;w.use_nodes=True;N=w.node_tree.nodes;L=w.node_tree.links;b=N['Background'];tc=N.new('ShaderNodeTexCoord');sp=N.new('ShaderNodeSeparateXYZ');mr=N.new('ShaderNodeMapRange');mr.inputs['From Min'].default_value=z0;mr.inputs['From Max'].default_value=z1;mx=N.new('ShaderNodeMix');mx.data_type='RGBA';mx.inputs[6].default_value=lin(alt);mx.inputs[7].default_value=lin(ust);L.new(tc.outputs['Generated'],sp.inputs[0]);L.new(sp.outputs[2],mr.inputs['Value']);L.new(mr.outputs[0],mx.inputs[0]);L.new(mx.outputs[2],b.inputs[0]);b.inputs[1].default_value=g;return b
def top(s,m,par=None,loc=(0,0,0),rot=(0,0,0),seg=32,ring=20,ad='t',**k):
    s=(s,)*3 if not hasattr(s,'__len__') else s;V,F=hm.kure(seg,ring,k.get('z0',0),k.get('z1',math.pi));me=ag(ad,V*np.array(s),F);me.materials.append(m);return ob(ad,me,None,par,loc,rot)
def kutu(s,m,par=None,loc=(0,0,0),rot=(0,0,0),yu=.06,ad='k'):
    """koseleri yumusak kutu, s: tam boy"""
    x,y,z=[a/2 for a in s];V=[(a*x,b*y,c*z) for a in(-1,1) for b in(-1,1) for c in(-1,1)];me=bpy.data.meshes.new(ad);me.from_pydata(V,[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]);me.materials.append(m);o=ob(ad,me,None,par,loc,rot)
    if yu:b=o.modifiers.new('b','BEVEL');b.width=yu;b.segments=3;me.polygons.foreach_set('use_smooth',[True]*6);o.modifiers.new('n','WEIGHTED_NORMAL')
    return o
def sil(r,h,m,par=None,loc=(0,0,0),rot=(0,0,0),n=40,r2=None,yu=.04,ad='s'):
    """silindir (taban z=0)"""
    r2=r if r2 is None else r2;P=[(0,0),(r-yu,0),(r,yu),(r2,h-yu),(r2-yu,h),(0,h)];V=[(p*math.cos(a),p*math.sin(a),z) for p,z in P for a in [2*math.pi*i/n for i in range(n)]];F=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(5) for i in range(n)];me=ag(ad,V,F);me.materials.append(m);o=ob(ad,me,None,par,loc,rot);o.modifiers.new('n','WEIGHTED_NORMAL');return o
def fitil(P,r,m,par=None,loc=(0,0,0),rot=(0,0,0),n=10):
    V,F=boru(P,r,n);me=ag('f',V,F);me.materials.append(m);return ob('f',me,None,par,loc,rot)
def karton(P,m,par=None,loc=(0,0,0),kal=.05,rot=(0,0,0),kenar=0):
    """xz duzleminde kesilmis karton"""
    n=len(P);V=[(x,y,z) for y in(-kal/2,kal/2) for x,z in P];F=[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)];me=bpy.data.meshes.new('kr');me.from_pydata(V,[],F);me.materials.append(m);o=ob('kr',me,None,par,loc,rot)
    if kenar:
        c=np.mean(P,axis=0);q=np.array(P);d=q-c;d/=np.linalg.norm(d,axis=1)[:,None]+1e-6;karton([tuple(a) for a in q+d*kenar],mat('FFFFFF','kagit'),o,(0,kal*.8,0),kal*.5)
    return o
def bulut(x,y,z,b,m,par=None):
    g=bos('bulut',par,(x,y,z));g.scale=(b,)*3
    for dx,dz,r in((-1.1,0,.55),(-.45,.32,.75),(.4,.28,.85),(1.1,0,.6),(0,-.1,.7)):top((r,r*.7,r*.85),m,g,(dx,0,dz),seg=24,ring=14)
    return g
def ufk(c,p,yaw=0,b=1,**f):
    c.kok.location=p;c.kok.rotation_euler=(0,0,yaw);c.kok.scale=(b,)*3;c.poz(**f)
def yama(ad,me):return me
def zipla(t,a,b,h):
    u=(t-a)/(b-a);return 4*h*u*(1-u) if 0<u<1 else 0
def sac(n,t0,p,renk,tip='vinil',hiz=(3,7),r=(.05,.12),seed=1,g=9,sure=1.3):
    R=random.Random(seed);o=[]
    for i in range(n):
        a=R.uniform(0,math.pi);v=R.uniform(*hiz);o.append((top(R.uniform(*r),mat(R.choice(renk),tip),seg=12,ring=8),t0,p,(v*math.cos(a),R.uniform(-1.5,1.5),v*abs(math.sin(a))+1),g,sure))
    return o
def sacoyna(L,t,z0=None):
    for o,t0,p,v,g,sr in L:
        u=t-t0;o.hide_render=not 0<u<sr
        if 0<u<sr:z=p[2]+v[2]*u-g*u*u;o.location=(p[0]+v[0]*u,p[1]+v[1]*u,z if z0 is None else max(z0,z))
def git(o,p=None,r=None,s=None):
    if p is not None:o.location=p
    if r is not None:o.rotation_euler=r
    if s is not None:o.scale=s if hasattr(s,'__len__') else (s,)*3
def gor(o,v):
    for c in [o]+list(o.children_recursive):c.hide_render=not v
def ana(M,kur,poz):
    AD,SURE,FPS=M;a=sys.argv;N=round(SURE*FPS)
    if a[1]=='bak':
        T=a[4:];n=len(T);out=a[2];d=out+'_k'
        if os.environ.get('P') is None:
            subprocess.run(['rm','-rf',d]);os.makedirs(d);h=(n+1)//2;ps=[subprocess.Popen([sys.executable,a[0],'bak',out,str(i*h)]+T[i*h:(i+1)*h],env={**os.environ,'P':'1'},stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True) for i in(0,1) if T[i*h:(i+1)*h]]
            for p in ps:
                o=p.communicate()[0]
                if p.returncode or 'Error' in o:print(o[-1500:])
            c=int(a[3]);subprocess.run(['ffmpeg','-v','error','-y','-framerate','1','-i',d+'/%03d.jpg','-vf',f'tile={c}x{(n+c-1)//c}','-frames:v','1',out]);return
        w=int(os.environ.get('W',300));s,cam=basla(w,w*16//9//2*2,int(os.environ.get('SP',4)));kur(cam)
        for i,x in enumerate(T):poz(float(x),cam);s.render.filepath=f'{d}/{int(a[3])+i:03d}.jpg';bpy.ops.render.render(write_still=True)
    else:
        w,sp=int(a[2]),int(a[3]);s,cam=basla(w,w*16//9//2*2,sp);kur(cam);D=f'{B}/po_{AD}';os.makedirs(D,exist_ok=True)
        for n in range(N):
            f=f'{D}/{n:03d}.jpg'
            if os.path.exists(f):continue
            t=time.time();poz(n/FPS+1e-4,cam);s.render.filepath=D+'/g.jpg';bpy.ops.render.render(write_still=True);os.replace(D+'/g.jpg',f);print('POZ',n,round(time.time()-t,1),flush=True)
