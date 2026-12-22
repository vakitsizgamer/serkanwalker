"""Canlanan gölgeler: 2B silüet (shapely birleşimi, çift koyulaşma yok) → zemine güneş yönünde izdüşüm ya da duvara. Yüz = gölgedeki ışık delikleri."""
import bpy,math
from shapely.geometry import Point,Polygon,LineString,MultiPolygon
from shapely.ops import unary_union
from shapely import affinity,constrained_delaunay_triangles
from karakter import ob,setmesh,bez
GY=(.79,.61);GU=1.64 # güneşe göre gölge yönü, boy oranı
def el(cx,cy,a,b,rot=0):return affinity.rotate(affinity.scale(Point(cx,cy).buffer(1,32),a,b),rot)
def kol(p,q,m,r=.09,el_=.17):
    P=[((1-t)**2*p[0]+2*(1-t)*t*m[0]+t*t*q[0],(1-t)**2*p[1]+2*(1-t)*t*m[1]+t*t*q[1]) for t in [i/12 for i in range(13)]];return [LineString(P).buffer(r),Point(q).buffer(el_)]
def yay(pts,r):return LineString(pts).buffer(r)
def sac():
    c=bez((395,210),(380,150),(440,140),(430,175))+bez((430,175),(425,195),(400,190),(410,170))[1:];return yay([((x-400)/200,(640-y)/200) for x,y in c],.034)
def anten(sw=0):return [yay([(-.27,1.8),(-.55+sw,2.42)],.05),Point(-.55+sw,2.44).buffer(.14),yay([(.27,1.8),(.55+sw,2.42)],.05),Point(.55+sw,2.44).buffer(.14)]
def silo(kim,arms=None,yuz=False,sway=0,goz=(0,0),agiz=.5):
    """karakter silüeti (birim: karakter boyu ölçüsü)"""
    arms=arms or [(-1.27,.62),(1.27,.62)];z=1.1 if kim=='P' else .975;S=[el(0,z,1.07,1.1 if kim=='P' else .975)]
    S+=[sac()] if kim=='P' else anten(sway)
    for i,h in enumerate(arms):sg=-1 if i==0 else 1;S+=kol((sg*.93,z-.12),h,((sg*.93+h[0])/2+sg*.14,(z-.12+h[1])/2+(-.1 if h[1]>z else .06)))
    g=unary_union(S)
    if yuz:
        E=[(-.3,1.4,.22,.28),(.3,1.44,.24,.31)] if kim=='P' else [(0,1.2,.38,.42)]
        for x,y,a,b in E:g=g.difference(el(x,y,a,b).difference(Point(x+goz[0]*a*.5,y+goz[1]*b*.5).buffer(a*.45)))
        y=.68 if kim=='P' else .48;g=g.difference(yay([(-.32,y+.06),(-.16,y-.06*agiz*2),(0,y-.1*agiz*2),(.16,y-.06*agiz*2),(.32,y+.06)],.045))
    return g
def dev(t=0,arms=None,goz=(0,-.6),ac=.6,buk=0):
    """iki gölgenin birleşimi: üç göz, bir kıvrık saç, iki anten, kocaman eller, iki diş"""
    arms=arms or [(-1.75,2.35),(1.75,2.2)];S=[el(0,1.15,1.15,1.2),el(-.42,1.95,.62,.62),el(.45,1.9,.62,.58),affinity.translate(affinity.scale(sac(),1.1,1.1,origin=(0,2.1)),-.42,.38)]
    for s_ in(-1,1):S+=[yay([(.45+s_*.18,2.35),(.45+s_*.36,2.86)],.05),Point(.45+s_*.36,2.9).buffer(.13)]
    for i,h in enumerate(arms):
        sg=-1 if i==0 else 1;S+=kol((sg*.95,1.35),h,((sg*.95+h[0])/2+sg*.3,(1.35+h[1])/2-.25),.14,.27)
        for k in(-1,0,1):a=math.pi/2+k*.6-sg*.15;S.append(yay([h,(h[0]+.45*math.cos(a),h[1]+.45*math.sin(a))],.085))
    g=unary_union(S)
    for x,y,a,b in[(-.62,1.95,.2,.25),(-.2,1.97,.2,.25),(.47,1.92,.3,.33)]:g=g.difference(el(x,y,a,b).difference(Point(x+goz[0]*a*.45,y+goz[1]*b*.45).buffer(a*.42)))
    m=el(0,1.05,.72,.5*ac+.05).intersection(Polygon([(-1,1.12),(1,1.12),(1,0),(-1,0)]));d=unary_union([Polygon([(x,1.2),(x+.2,1.2),(x+.19,1.12-.26*min(1,ac*1.6)),(x+.01,1.12-.26*min(1,ac*1.6))]) for x in(-.21,.02)]);return g.difference(m.difference(d))
class Golge:
    def __init__(s,n,koyu=(.2,.2,.34),kenar=.035):
        s.k=kenar;m=bpy.data.materials.new(n);m.use_nodes=True;N=m.node_tree.nodes;L=m.node_tree.links;N.clear();o=N.new('ShaderNodeOutputMaterial');t=N.new('ShaderNodeBsdfTransparent');a=N.new('ShaderNodeAttribute');a.attribute_name='k';mx=N.new('ShaderNodeMix');mx.data_type='RGBA';mx.inputs[6].default_value=(1,1,1,1);mx.inputs[7].default_value=(*koyu,1)
        L.new(a.outputs['Fac'],mx.inputs[0]);L.new(mx.outputs[2],t.inputs[0]);L.new(t.outputs[0],o.inputs[0]);s.o=ob(n,bpy.data.meshes.new(n),m);s.o.visible_shadow=False;s.o.visible_diffuse=False;s.o.visible_glossy=False;s.mx=mx
    def koy(s,g,f):
        """g silüet, f:(u,v)->(x,y,z). Kenar yumuşak: iç gövde 1, dış halka 1→0."""
        ic=g.buffer(-s.k/2).simplify(.004);dis=g.buffer(s.k/2).simplify(.004);V=[];F=[];K_=[];ix={}
        def v(p,k):
            q=(round(p[0],5),round(p[1],5),k)
            if q not in ix:ix[q]=len(V);V.append(f(p[0],p[1]));K_.append(k)
            return ix[q]
        for T in constrained_delaunay_triangles(ic).geoms:F.append([v(p,1.) for p in list(T.exterior.coords)[:3]])
        ib=ic.boundary.buffer(1e-6)
        for T in constrained_delaunay_triangles(dis.difference(ic)).geoms:F.append([v(p,1. if ib.contains(Point(p)) else 0.) for p in list(T.exterior.coords)[:3]])
        setmesh(s.o,V,F,False);me=s.o.data;a=me.attributes.get('k') or me.attributes.new('k','FLOAT','POINT');a.data.foreach_set('value',K_);s.o.hide_render=False
    def yok(s):s.o.hide_render=True
def zemin(x,y,olc=1,boy=GU,yon=GY,z=.014):
    def f(u,v):
        X=x+yon[1]*u*olc+yon[0]*v*boy*olc;Y=y-yon[0]*u*olc+yon[1]*v*boy*olc;return (X,Y,.146 if Y>3.62 else z)
    return f
def duvar(x,z,olc=1,y=5.15,eg=0):return lambda u,v:(x+u*olc+eg*v*olc,y,z+v*olc)
