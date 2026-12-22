"""Pofi & Pıtır 3B (Blender). Ölçüler motor/src/pofi.svg ve pitir.svg'den: X=(x-400)/200, Z=(640-y)/200."""
import bpy,math
from mathutils import Vector,Matrix
def lin(h):
    h=h.lstrip('#');c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)+(1,)
M={}
def mat(n,col,rough=.45,coat=0,sss=0,metal=0,emit=0,bump=0,bscale=8):
    if n in M:return M[n]
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];L=m.node_tree.links
    b.inputs['Base Color'].default_value=lin(col);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.12
    if sss:b.inputs['Subsurface Weight'].default_value=sss;b.inputs['Subsurface Radius'].default_value=(.25,.15,.12);b.inputs['Subsurface Scale'].default_value=.25
    if emit:b.inputs['Emission Color'].default_value=lin(col);b.inputs['Emission Strength'].default_value=emit
    if bump:
        N=m.node_tree.nodes;nz=N.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=bscale;nz.inputs['Detail'].default_value=4
        tc=N.new('ShaderNodeTexCoord');L.new(tc.outputs['Object'],nz.inputs['Vector']);bp=N.new('ShaderNodeBump');bp.inputs['Strength'].default_value=bump;bp.inputs['Distance'].default_value=.05
        L.new(nz.outputs[0],bp.inputs['Height']);L.new(bp.outputs[0],b.inputs['Normal'])
    M[n]=m;return m
def bodymat(n,col,cheek,pts,r,amt):
    m=mat(n,col,.38,.25,.12);T=m.node_tree;N=T.nodes;L=T.links;b=N['Principled BSDF'];tc=N.new('ShaderNodeTexCoord');cur=None
    for p in pts:
        d=N.new('ShaderNodeVectorMath');d.operation='DISTANCE';d.inputs[1].default_value=p;L.new(tc.outputs['Object'],d.inputs[0])
        r_=N.new('ShaderNodeMapRange');r_.interpolation_type='SMOOTHSTEP';r_.inputs['From Min'].default_value=r*.78;r_.inputs['From Max'].default_value=r*1.12;r_.inputs['To Min'].default_value=amt;r_.inputs['To Max'].default_value=0
        L.new(d.outputs['Value'],r_.inputs['Value'])
        if cur is None:cur=r_.outputs['Result']
        else:
            a=N.new('ShaderNodeMath');a.operation='ADD';L.new(cur,a.inputs[0]);L.new(r_.outputs['Result'],a.inputs[1]);cur=a.outputs[0]
    mx=N.new('ShaderNodeMix');mx.data_type='RGBA';mx.inputs[6].default_value=lin(col);mx.inputs[7].default_value=lin(cheek);L.new(cur,mx.inputs[0]);L.new(mx.outputs[2],b.inputs['Base Color'])
    return m
def ob(n,me,ma,par=None):
    o=bpy.data.objects.new(n,me);bpy.context.scene.collection.objects.link(o);o.parent=par
    if ma:me.materials.append(ma)
    return o
def setmesh(o,V,F,smooth=True):
    me=o.data;me.clear_geometry();me.from_pydata([tuple(v) for v in V],[],F)
    if smooth:me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    me.update()
def sph(n,ma,par,s=(1,1,1),loc=(0,0,0),seg=48,ring=32):
    V=[(0,0,1)];F=[]
    for i in range(1,ring):
        a=math.pi*i/ring
        for j in range(seg):b=2*math.pi*j/seg;V.append((math.sin(a)*math.cos(b),math.sin(a)*math.sin(b),math.cos(a)))
    V.append((0,0,-1));k=len(V)-1
    for j in range(seg):
        F.append((0,1+j,1+(j+1)%seg));q=1+(ring-2)*seg;F.append((k,q+(j+1)%seg,q+j))
        for i in range(ring-2):a=1+i*seg;F.append((a+j,a+seg+j,a+seg+(j+1)%seg,a+(j+1)%seg))
    V=[(x*s[0],y*s[1],z*s[2]) for x,y,z in V];o=ob(n,bpy.data.meshes.new(n),ma,par);setmesh(o,V,F);o.location=loc;return o
def tubegeo(P,r,k=12,taper=None):
    P=[Vector(p) for p in P];V=[];F=[];n=len(P);up=None
    for i,p in enumerate(P):
        t=(P[min(i+1,n-1)]-P[max(i-1,0)]).normalized()
        if up is None:up=t.orthogonal().normalized()
        up=(up-t*up.dot(t)).normalized();w=t.cross(up);rr=r*(taper(i/(n-1)) if taper else 1)
        for j in range(k):a=2*math.pi*j/k;V.append(p+(up*math.cos(a)+w*math.sin(a))*rr)
    for i in range(n-1):
        for j in range(k):F.append((i*k+j,i*k+(j+1)%k,(i+1)*k+(j+1)%k,(i+1)*k+j))
    for e,s in ((0,-1),(n-1,1)):# yuvarlak uç
        t=((P[1]-P[0]) if e==0 else (P[-1]-P[-2])).normalized()*s;rr=r*(taper(e/(n-1)) if taper else 1);base=e*k
        for h in (.5,.86):
            q=len(V)
            for j in range(k):V.append(P[e]+(V[e*k+j]-P[e])*math.sqrt(1-h*h)+t*rr*h)
            for j in range(k):F.append((base+j,q+j,q+(j+1)%k,base+(j+1)%k) if s<0 else (base+j,base+(j+1)%k,q+(j+1)%k,q+j))
            base=q
        V.append(P[e]+t*rr);c=len(V)-1
        for j in range(k):F.append((base+j,c,base+(j+1)%k) if s<0 else (base+j,base+(j+1)%k,c))
    return V,F
def bez(p0,p1,p2,p3,n=12):return [tuple((1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*d for a,b,c,d in zip(p0,p1,p2,p3)) for t in [i/n for i in range(n+1)]]
def quad(p0,p1,p2,n=14):return [tuple((1-t)**2*a+2*(1-t)*t*b+t*t*c for a,b,c in zip(p0,p1,p2)) for t in [i/n for i in range(n+1)]]
def sv(x,y):return ((x-400)/200,(640-y)/200)
INKC='#1B1B1F'
class Kar:
    def __init__(s,kim):
        s.kim=kim;P=kim=='P';s.col='#3EC7B6' if P else '#FF9EC4'
        s.r=(1.07,1.0,1.1) if P else (1.06,1.0,.975);s.zc=1.1 if P else .975
        s.root=bpy.data.objects.new(kim+'root',None);bpy.context.scene.collection.objects.link(s.root)
        s.b=bpy.data.objects.new(kim+'body',None);bpy.context.scene.collection.objects.link(s.b);s.b.parent=s.root
        ch=[(268,470),(548,455)] if P else [(270,500),(530,500)]
        pts=[]
        for c in ch:x,z=sv(*c);v=s.surf(x,z);pts.append((v.x,v.y,v.z-s.zc))
        s.bm=bodymat(kim+'deri',s.col,'#FF8FA3' if P else '#FF5F8F',pts,.135 if P else .145,.85 if P else .62)
        s.skin=mat(kim+'kol',s.col,.38,.25,.12);s.ink=mat('ink',INKC,.35,.3);s.wh=mat('goz','#FFFFFF',.12,1);s.hl=mat('parlak','#FFFFFF',.2,0,0,0,1.2)
        s.red=mat('agiz','#6B1A2A',.5);s.ton=mat('dil','#FF6F91',.35,.4);s.body=sph(kim+'govde',s.bm,s.b,s.r,(0,0,s.zc),64,48)
        s.eyes=[];BD=lambda u,w:(u*u+w*w)*.42;s.BD=BD
        E=[(340,360,48,60,21,6),(460,352,52,66,23,7)] if P else [(400,395,80,88,36,11)]
        for i,(cx,cy,a,b,pr,hr) in enumerate(E):
            x,z=sv(cx,cy);a/=200;b/=200;n=s.nrm(x,z);p=s.surf(x,z)
            e=bpy.data.objects.new(f'{kim}e{i}',None);bpy.context.scene.collection.objects.link(e);e.parent=s.b
            yv=-n;xv=Vector((0,0,1)).cross(yv)*-1;xv=(yv.cross(Vector((0,0,1)))).normalized();zv=xv.cross(yv).normalized()
            e.matrix_local=Matrix.Translation(p-n*.02)@Matrix((xv,yv,zv)).transposed().to_4x4();d=.13 if P else .17
            ak=sph(f'{kim}ak{i}',s.wh,e,(a,d,b),(0,0,0))
            for v in ak.data.vertices:v.co.y+=BD(v.co.x,v.co.z)
            rim=[(math.cos(t)*a*1.02,.0+BD(math.cos(t)*a,math.sin(t)*b),math.sin(t)*b*1.02) for t in [2*math.pi*k/48 for k in range(49)]]
            ro=ob(f'{kim}rim{i}',bpy.data.meshes.new('rim'),s.ink,e);setmesh(ro,*tubegeo(rim,.03));
            pu=ob(f'{kim}pu{i}',bpy.data.meshes.new('pu'),s.ink,e);h=ob(f'{kim}hl{i}',bpy.data.meshes.new('hl'),s.hl,e)
            lid=ob(f'{kim}lid{i}',bpy.data.meshes.new('lid'),s.skin,e);ll=ob(f'{kim}ll{i}',bpy.data.meshes.new('ll'),s.ink,e)
            s.eyes.append(dict(e=e,a=a,b=b,d=d,pr=pr/200*1.08,hr=hr/200*1.15,pu=pu,hl=h,lid=lid,ll=ll,x=x,z=z))
        N=lambda n,m:ob(kim+n,bpy.data.meshes.new(n),m,s.b)
        s.brow=[N('kasL',s.ink),N('kasR',s.ink)];s.mrim=N('mrim',s.ink);s.min=N('min',s.red);s.mt=N('mt',s.ton)
        s.teeth=[N('dis0',mat('dis','#FFFFFF',.2,.6)),N('dis1',mat('dis','#FFFFFF',.2,.6))] if not P else []
        s.arm=[N('kol0',s.skin),N('kol1',s.skin)];s.hand=[sph(f'{kim}el{i}',s.skin,s.b,(.16,.15,.16)) for i in (0,1)]
        s.ant=[];s.tip=[]
        if P:s.ant=[N('sac',s.ink)]
        else:
            s.ant=[N('an0',s.ink),N('an1',s.ink)];s.tip=[sph(f'Tuc{i}',mat('uc','#FF6FA3',.25,.6),s.b,(.135,)*3) for i in (0,1)]
        s.pose()
    def surf(s,x,z,off=0):
        rx,ry,rz=s.r;q=max(.0,1-(x/rx)**2-((z-s.zc)/rz)**2);p=Vector((x,-ry*math.sqrt(q),z));return p+s.nrm(x,z)*off
    def nrm(s,x,z):
        rx,ry,rz=s.r;q=max(.0,1-(x/rx)**2-((z-s.zc)/rz)**2);return Vector((x/rx**2,-math.sqrt(q)/ry,(z-s.zc)/rz**2)).normalized()
    def ln(s,pts,off=.015):return [s.surf(*sv(*p),off) for p in pts]
    def patch(s,o,pts,off):# merkezden halkalı, yüzeye yapışan dolgu
        c=(sum(p[0] for p in pts)/len(pts),sum(p[1] for p in pts)/len(pts));V=[s.surf(*sv(*c),off)];F=[];n=len(pts);R=5
        for r in range(1,R+1):V+=[s.surf(*sv(c[0]+(p[0]-c[0])*r/R,c[1]+(p[1]-c[1])*r/R),off) for p in pts]
        for j in range(n):
            F.append((0,1+(j+1)%n,1+j))
            for r in range(R-1):a=1+r*n;F.append((a+j,a+(j+1)%n,a+n+(j+1)%n,a+n+j))
        setmesh(o,V,F)
    def pose(s,x=0,y=0,z=0,yaw=0,lean=0,tilt=0,sq=0,gaze=(0,0),lid=.0,brow=0,browa=0,mouth='smile',op=.5,arms=None,sway=0,wide=1):
        """yaw=0 kameraya (−Y). sq>0 ezik, <0 uzun. gaze −1..1. lid 0 açık..1 kapalı. brow kalkış, browa öfke(+)/korku(−)."""
        P=s.kim=='P';s.root.location=(x,y,z);s.root.rotation_euler=(0,0,yaw);s.b.rotation_euler=(lean,tilt,0);k=1-sq;s.b.scale=(1/math.sqrt(k),1/math.sqrt(k),k)
        for i,e in enumerate(s.eyes):
            a,b,d=e['a'],e['b'],e['d'];pr=e['pr'];gx=gaze[0]*(a-pr)*.86;gz=gaze[1]*(b-pr)*.8
            on=lambda u,w,o=0:Vector((u,-(d+o)*math.sqrt(max(0,1-(u/a)**2-(w/b)**2))+s.BD(u,w),w))
            def disc(ob_,cx,cz,r,o):
                V=[on(cx,cz,o)];F=[]
                for q in (1,2,3,4):V+=[on(cx+math.cos(t)*r*q/4,cz+math.sin(t)*r*q/4,o) for t in [2*math.pi*j/32 for j in range(32)]]
                for j in range(32):
                    F.append((0,1+j,1+(j+1)%32))
                    for q in range(3):A=1+q*32;F.append((A+j,A+32+j,A+32+(j+1)%32,A+(j+1)%32))
                setmesh(ob_,V,F)
            disc(e['pu'],gx,gz,pr,.008);disc(e['hl'],gx+pr*.33,gz+pr*.38,e['hr'],.016)
            L=min(1,max(0,lid));zl=b*(1.0-2.0*L);e['lid'].hide_render=e['ll'].hide_render=L<.03
            if L>=.03:
                A,B,DD=a*1.05,b*1.05,d*1.13;zl=min(zl,b*.97);V=[];F=[];nu,nw=28,12
                for w in range(nw+1):
                    zz=zl+(B-zl)*w/nw*.999;hw=A*math.sqrt(max(0,1-(zz/B)**2))
                    for u in range(nu+1):uu=-math.cos(math.pi*u/nu)*hw;V.append((uu,-DD*math.sqrt(max(0,1-(uu/A)**2-(zz/B)**2))+s.BD(uu,zz),zz))
                for w in range(nw):
                    for u in range(nu):q=w*(nu+1)+u;F.append((q,q+1,q+nu+2,q+nu+1))
                setmesh(e['lid'],V,F);setmesh(e['ll'],*tubegeo(V[:nu+1],.024))
        dy=-34*brow
        if P:B=[quad((290,280),(330,248),(375,274)),quad((420,254),(465,224),(512,258))]
        else:B=[quad((318,296),(353,274),(388,284)),quad((412,284),(447,274),(482,296))]
        for i,(o,q) in enumerate(zip(s.brow,B)):
            cx=sum(p[0] for p in q)/len(q);sg=1 if i==0 else -1
            setmesh(o,*tubegeo(s.ln([(p[0],p[1]+dy*(1 if P else .75)+browa*.35*(p[0]-cx)*sg) for p in q],.03),.034,12,lambda u:.55+.45*math.sin(math.pi*u)))
        cx,cy=(405,505) if P else (400,540);shut=mouth in('smile','flat','sad');s.min.hide_render=s.mt.hide_render=shut;s.mrim.hide_render=False
        if mouth=='smile':q=quad((330,480),(405,545),(480,472)) if P else quad((345,526),(400,572),(455,526))
        elif mouth=='flat':q=quad((345,505),(405,516),(468,500)) if P else quad((355,540),(400,548),(445,538))
        elif mouth=='sad':q=quad((345,522),(405,478),(465,518)) if P else quad((352,555),(400,518),(448,553))
        if shut:setmesh(s.mrim,*tubegeo(s.ln(q),.032))
        else:
            wd=(36+22*(mouth=='grin'))*wide;ht=8+46*op;grin=mouth=='grin';pts=[]
            for j in range(40):
                t=2*math.pi*j/40;u=math.cos(t);w=math.sin(t)
                if grin and w<0:w*=.28
                pts.append((cx+wd*u,cy+(ht*w-(8*(u*u)*1.2 if grin else 0))))
            s.patch(s.min,pts,.008);V,F=tubegeo(s.ln(pts+pts[:1],.012),.027);setmesh(s.mrim,V,F)
            s.patch(s.mt,[(cx+wd*.62*math.cos(t),cy+ht*.62+ht*.27*math.sin(t)) for t in [2*math.pi*j/24 for j in range(24)]],.016)
        for i,o in enumerate(s.teeth):# iki ön diş
            x0=400-17+17.5*i;yt={'smile':547,'flat':543,'sad':536}.get(mouth,cy-(8+46*op)*(.28 if mouth=='grin' else 1)+1);h_=20 if shut else min(20,8+30*op);V=[];F=[];n=6
            for f,off in ((0,.045),(1,.0)):
                for a in range(n+1):
                    for b_ in range(n+1):
                        u=a/n;w=b_/n;rn=.0 if w<.75 else 2.6*((w-.75)/.25)**2;V.append(s.surf(*sv(x0+rn+(16.5-2*rn)*u,yt+h_*w),off))
            m_=n+1
            for a in range(n):
                for b_ in range(n):q=a*m_+b_;F.append((q,q+1,q+m_+1,q+m_));q+=m_*m_;F.append((q,q+m_,q+m_+1,q+1))
            edge=[b_ for b_ in range(m_)]+[a*m_+n for a in range(1,m_)]+[n*m_+b_ for b_ in range(n-1,-1,-1)]+[a*m_ for a in range(n-1,0,-1)]
            for j in range(len(edge)):a,b_=edge[j],edge[(j+1)%len(edge)];F.append((a,a+m_*m_,b_+m_*m_,b_))
            setmesh(o,V,F,False)
        arms=arms or [(-1.27,-.12,.62),(1.27,-.12,.62)]
        for i,h in enumerate(arms):
            sg=-1 if i==0 else 1;sh=Vector((sg*.93,-.1,s.zc-.12));h=Vector(h);mid=(sh+h)/2+Vector((sg*.14,0,-.1 if h.z>s.zc else .06))
            setmesh(s.arm[i],*tubegeo(quad(sh,mid,h,12),.088));s.hand[i].location=h
        if P:
            c=bez((395,210),(380,150),(440,140),(430,175))+bez((430,175),(425,195),(400,190),(410,170))[1:]
            setmesh(s.ant[0],*tubegeo([(sv(*p)[0]+sway*max(0,(205-p[1])/60)*.15,-.05-.0*i,sv(*p)[1]-.02) for i,p in enumerate(c)],.04))
        else:
            for i,(a,b_) in enumerate([((345,272),(290,152)),((455,272),(510,152))]):
                x0,z0=sv(*a);x1,z1=sv(*b_);x1+=sway*.16;q=quad((x0,-.05,z0),((x0+x1)/2,-.05,(z0+z1)/2+.03),(x1,-.05,z1),10)
                setmesh(s.ant[i],*tubegeo(q,.034));s.tip[i].location=(x1,-.05,z1)
    def shadow(s,on):
        for o in s.root.children_recursive:o.visible_shadow=on
