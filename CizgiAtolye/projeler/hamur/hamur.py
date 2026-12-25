"""Oyun hamuru (stop-motion) kiti: malzeme, ag, yuz, karakterler. Olculer kupistan/src/karakter.js ile ayni.
Eksen: Blender Z yukari, on yuz -Y. js (x,y,z) -> (x,-z,y)."""
import bpy,math
import numpy as np
from mathutils import Vector,noise
VAR=3;BOIL=[];M={};OFS=[]
def lin(h):
    c=[int(h[i:i+2],16)/255 for i in (0,2,4)];return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)+(1,)
def kil(col,rough=.52,iz=1.0,olc=1.0,benek=.10):
    key=(col,rough,iz,olc)
    if key in M:return M[key]
    m=bpy.data.materials.new('kil_'+col);m.use_nodes=True;T=m.node_tree;N=T.nodes;L=T.links;b=N['Principled BSDF']
    b.inputs['Roughness'].default_value=rough;b.inputs['Specular IOR Level'].default_value=.42
    tc=N.new('ShaderNodeTexCoord');mp=N.new('ShaderNodeMapping');L.new(tc.outputs['Object'],mp.inputs['Vector']);OFS.append(mp.inputs['Location'])
    def ns(sc,det=2):
        n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=sc*olc;n.inputs['Detail'].default_value=det;L.new(mp.outputs[0],n.inputs['Vector']);return n.outputs[0]
    def mt(op,a,c):
        n=N.new('ShaderNodeMath');n.operation=op
        for i,v in enumerate((a,c)):
            if isinstance(v,(int,float)):n.inputs[i].default_value=v
            else:L.new(v,n.inputs[i])
        return n.outputs[0]
    # parmak izi: bukulmus halkalar, yalniz bazi bolgelerde
    vo=N.new('ShaderNodeTexVoronoi');vo.inputs['Scale'].default_value=2.1*olc;L.new(mp.outputs[0],vo.inputs['Vector'])
    hal=mt('SINE',mt('MULTIPLY',mt('ADD',vo.outputs['Distance'],mt('MULTIPLY',ns(3.2,1),.22)),96),0)
    mr=N.new('ShaderNodeMapRange');mr.interpolation_type='SMOOTHSTEP';mr.inputs['From Min'].default_value=.50;mr.inputs['From Max'].default_value=.62;L.new(ns(1.6,1),mr.inputs['Value'])
    h=mt('ADD',mt('ADD',mt('MULTIPLY',ns(3.4,2),1.0),mt('MULTIPLY',ns(17,2),.16)),mt('MULTIPLY',mt('MULTIPLY',hal,mr.outputs[0]),.055*iz))
    bp=N.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.7;bp.inputs['Distance'].default_value=.07/olc;L.new(h,bp.inputs['Height']);L.new(bp.outputs[0],b.inputs['Normal'])
    mx=N.new('ShaderNodeMix');mx.data_type='RGBA';c=lin(col);mx.inputs[6].default_value=tuple(v*(1-benek*2) for v in c[:3])+(1,);mx.inputs[7].default_value=tuple(min(1,v*(1+benek)) for v in c[:3])+(1,);L.new(ns(2.3,3),mx.inputs[0]);L.new(mx.outputs[2],b.inputs['Base Color'])
    M[key]=m;return m
def kaynat(p):
    """her pozda yuzey hafifce degisir (stop-motion titremesi)"""
    for o,ms in BOIL:o.data=ms[(p*5+len(o.name)*3)%VAR]
    d=((0,0,0),(.9,.3,.5),(.2,1.1,.8))[p%VAR]
    for i in OFS:i.default_value=d
def ob(n,me,ma=None,par=None,loc=(0,0,0),rot=(0,0,0),sc=(1,1,1)):
    o=bpy.data.objects.new(n,me);bpy.context.scene.collection.objects.link(o);o.parent=par;o.location=loc;o.rotation_euler=rot;o.scale=sc if hasattr(sc,'__len__') else (sc,)*3
    if ma and me is not None and not me.materials:me.materials.append(ma)
    return o
def bos(n,par=None,loc=(0,0,0)):return ob(n,None,None,par,loc)
def ag(n,V,F):
    me=bpy.data.meshes.new(n);me.from_pydata([tuple(map(float,v)) for v in V],[],F);me.polygons.foreach_set('use_smooth',[True]*len(F));me.update();return me
def kure(seg=36,ring=22,z0=0,z1=math.pi):
    V=[];F=[]
    for j in range(ring+1):
        a=z0+(z1-z0)*j/ring
        for i in range(seg):
            u=2*math.pi*i/seg;V.append((math.sin(a)*math.cos(u),math.sin(a)*math.sin(u),math.cos(a)))
    for j in range(ring):
        for i in range(seg):F.append((j*seg+i,(j+1)*seg+i,(j+1)*seg+(i+1)%seg,j*seg+(i+1)%seg))
    return np.array(V),F
def yamuk(V,amp,sc,seed,k):
    """parmakla sekillendirilmis yamukluk + varyanta gore kucuk fark"""
    out=np.array(V,float);l=np.linalg.norm(out,axis=1,keepdims=True);l[l==0]=1
    d=np.array([noise.noise(Vector(v)*sc+Vector((seed*7.3,seed*3.1,seed)))+.30*noise.noise(Vector(v)*sc*1.7+Vector((k*9.1+seed,k*5,3))) for v in V])
    return out+out/l*(d*amp)[:,None]
_s=[0]
def top(n,s,ma,par=None,loc=(0,0,0),rot=(0,0,0),amp=.058,seg=36,ring=22,z0=0,z1=math.pi,sc=1.5,boil=True,tohum=None):
    """hamur top (elipsoit). s: yaricap"""
    s=(s,)*3 if not hasattr(s,'__len__') else s;V,F=kure(seg,ring,z0,z1);_s[0]+=1;ms=[];sd=tohum or _s[0]
    for k in range(VAR if boil else 1):
        q=yamuk(V,amp,sc,sd,k)*np.array(s);me=ag(n,q,F);me.materials.append(ma);ms.append(me)
    o=ob(n,ms[0],None,par,loc,rot)
    if boil:BOIL.append((o,ms))
    return o
def boru(P,r,n=10,uc=True):
    """yuvarlak uclu fitil: V,F. r sayi ya da liste"""
    P=[Vector(p) for p in P];m=len(P);R=list(r) if hasattr(r,'__len__') else [r]*m
    if uc:
        a,b=(P[0]-P[1]).normalized(),(P[-1]-P[-2]).normalized();e=[(.55,.8),(.9,.45),(1,.02)]
        P=[P[0]+a*R[0]*x for x,_ in reversed(e)]+P+[P[-1]+b*R[-1]*x for x,_ in e];R=[R[0]*y for _,y in reversed(e)]+R+[R[-1]*y for _,y in e];m=len(P)
    V=[];F=[];t=(P[1]-P[0]).normalized();u=t.orthogonal().normalized()
    for i in range(m):
        t=(P[min(i+1,m-1)]-P[max(i-1,0)]).normalized();u=(u-t*u.dot(t)).normalized();w=t.cross(u)
        for j in range(n):
            a=2*math.pi*j/n;V.append(P[i]+(u*math.cos(a)+w*math.sin(a))*R[i])
    for i in range(m-1):
        for j in range(n):F.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
    F.append(tuple(range(n))[::-1]);F.append(tuple((m-1)*n+j for j in range(n)));return V,F
def degis(o,V,F):
    me=o.data;me.clear_geometry();me.from_pydata([tuple(map(float,v)) for v in V],[],F);me.polygons.foreach_set('use_smooth',[True]*len(F));me.update()
def fitil(ad,P,r,ma,par=None,**k):
    V,F=boru(P,r,k.get('n',10));me=ag(ad,V,F);me.materials.append(ma);return ob(ad,me,None,par,k.get('loc',(0,0,0)),k.get('rot',(0,0,0)))
bez=lambda a,b,c,n=10:[Vector(a)*(1-t)**2+Vector(b)*2*t*(1-t)+Vector(c)*t*t for t in [i/n for i in range(n+1)]]
# ---- kure yuzeyine yapistirilan parcalar (yuz) ----
def yz3(u,v,S,h=0):
    q=u*u+v*v
    if q>.985:u,v=u*math.sqrt(.985/q),v*math.sqrt(.985/q);q=.985
    w=math.sqrt(1-q);n=Vector((u/S[0],-w/S[2],v/S[1])).normalized();return Vector((u*S[0],-w*S[2],v*S[1]))+n*h
def pufV(B,c,S,k,h0=0,nr=7):
    """B: kapali sinir (u,v), c merkez: kabarik hamur yama"""
    V=[yz3(*c,S,h0+k)];F=[];n=len(B)
    for j in range(1,nr+1):
        r=(j/nr)**.8;h=h0+k*math.sqrt(max(0,1-r**4)) if j<nr else h0-.03
        for (x,y) in B:V.append(yz3(c[0]+(x-c[0])*r,c[1]+(y-c[1])*r,S,h))
    for i in range(n):F.append((0,1+i,1+(i+1)%n))
    for j in range(nr-1):
        for i in range(n):F.append((1+j*n+i,1+(j+1)*n+i,1+(j+1)*n+(i+1)%n,1+j*n+(i+1)%n))
    return V,F
elips=lambda x,y,rx,ry,n=26,a=0:[(x+rx*math.cos(t)*math.cos(a)-ry*math.sin(t)*math.sin(a),y+rx*math.cos(t)*math.sin(a)+ry*math.sin(t)*math.cos(a)) for t in [2*math.pi*i/n for i in range(n)]]
def yol(P,n=9):
    """catmull-rom (u,v)"""
    P=[P[0]]+list(P)+[P[-1]];o=[]
    for i in range(1,len(P)-2):
        a,b,c,d=[np.array(P[j],float) for j in (i-1,i,i+1,i+2)]
        for t in [j/n for j in range(n)]:o.append(tuple(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3)))
    o.append(tuple(P[-2]));return o
class Yuz:
    """e: gozler [(x,y,rx,ry)], pr, kapak rengi, ag:(x,y,w), dis, kas:(x,y,w,kalinlik) | None"""
    def __init__(s,ad,par,S,e,pr,kapak,ag_,kas=None,dis=False,iris=None,lw=.03):
        s.disgiz=0;s.sonky=0;s.S=S;s.e=e;s.pr=pr;s.ka=kas;s.iris=iris;f=min(S);s.f=f;ink=kil('1B1B1F',.4,.3);ak=kil('FBFAF5',.42,.35,benek=.02);s.goz=[];s.kapali=[];s.pup=[];s.kas=[];s.ag={};s.ad=ad
        P=lambda n,B,c,k,h0,ma:ob(n,(lambda m:(m.materials.append(ma),m)[1])(ag(n,*pufV(B,c,S,k,h0))),None,par)
        s.P=P
        for i,(x,y,rx,ry) in enumerate(e):
            s.goz+=[P('halka',elips(x,y,rx+lw,ry+lw),(x,y),.030*f+.008,0,ink),P('ak',elips(x,y,rx,ry),(x,y),.062*f+.012,0,ak)]
            s.kapali.append(P('kapak',elips(x,y,rx,ry),(x,y),.07*f+.012,0,kil(kapak)))
            a=[yz3(u,v,S,.07*f+.016) for u,v in yol([(x-rx*.82,y-ry*.05),(x-rx*.4,y-ry*.38),(x,y-ry*.47),(x+rx*.4,y-ry*.38),(x+rx*.82,y-ry*.05)],5)];s.kapali.append(fitil('cizgi',a,.028*f+.004,ink,par))
            q=[]
            if iris:q.append((ob('iris',bpy.data.meshes.new('i'),None,par),1.4,.0));q[-1][0].data.materials.append(kil(iris,.4,.2))
            for ma,kk,h in ((ink,1,.012),(ak,.36,.03)):
                o=ob('pup',bpy.data.meshes.new('p'),None,par);o.data.materials.append(ma);q.append((o,kk,h))
            s.pup.append(q)
        if kas:
            for i in (-1,1):o=ob('kas',bpy.data.meshes.new('k'),None,par);o.data.materials.append(ink);s.kas.append(o)
        x,y,w=ag_;ko=kil('7A1C2E',.45,.3);di=kil('FF6F91',.45,.4);T=lambda pts,r:fitil('ag',[yz3(u,v,S,.018) for u,v in yol(pts,6)],r*f+.004,ink,par)
        s.ag['gul']=[T([(x-w,y+.05),(x-w*.5,y-.045),(x,y-.08),(x+w*.5,y-.045),(x+w,y+.05)],.03)]
        s.ag['duz']=[T([(x-w*.7,y),(x,y+.012),(x+w*.7,y)],.03)]
        s.ag['uz']=[T([(x-w*.8,y-.08),(x-w*.4,y+.0),(x,y+.03),(x+w*.4,y+.0),(x+w*.8,y-.08)],.03)]
        s.ag['o']=[P('agh',elips(x,y-.03,w*.52+.03,w*.72+.03),(x,y-.03),.03*f+.008,0,ink),P('ago',elips(x,y-.03,w*.52,w*.72),(x,y-.03),.034*f+.012,0,ko)]
        def yar(g,h,u0,m=26):
            B=[]
            for i in range(m):
                t=2*math.pi*i/m;c,q=math.cos(t),math.sin(t);B.append((x+g*(abs(c)**.8)*(1 if c>0 else -1),u0+(.035*c*c if q>0 else -h*abs(q)**.85+.035*c*c*(1-abs(q)))))
            return B
        q=min(1,w/.2);c=(x,y-.09*q);s.ag['ac']=[P('agh',yar(w*1.12+.03,.27*q+.055,y+.075),c,.03*f+.008,0,ink),P('aga',yar(w*1.12,.29*q,y+.045),c,.034*f+.012,0,ko),P('dil',elips(x,y-.185*q,w*.55,.062*q),(x,y-.185*q),.03*f,.022*f+.012,di)]
        if dis:
            for m_ in ('gul','ac'):
                for d in (-.043,.043):s.ag[m_].append(P('dis',elips(x+d,y+(-.0 if m_=='ac' else -.115),.037,.05,14),(x+d,y+(-.0 if m_=='ac' else -.115)),.035*f,.026*f+.012 if m_=='ac' else .012,ak))
    def poz(s,gz=(0,0),lid=0,ag='gul',ky=0,ka=0,pk=1):
        s.sonky=ky
        for o in s.goz:o.hide_render=lid>.5
        for o in s.kapali:o.hide_render=lid<=.5
        gl=math.hypot(*gz);gz=(gz[0]*.86/gl,gz[1]*.86/gl) if gl>.86 else gz
        for (x,y,rx,ry),q in zip(s.e,s.pup):
            pr=s.pr*min(rx,ry)*pk;px,py=x+gz[0]*(rx-pr*1.05),y+gz[1]*(ry-pr*1.05)
            for o,k,h in q:
                o.hide_render=lid>.5;c=(px+pr*.36,py+pr*.38) if k<.5 else (px,py);degis(o,*pufV(elips(*c,pr*k,pr*k,20),c,s.S,.022*s.f+.006,.052*s.f+.006+h*s.f,5))
        if s.ka:
            x,y,w,kl=s.ka
            for o,i in zip(s.kas,(-1,1)):
                a=(.12+ka)*(-i)*1.0;pts=[(-w,-.03),(-w*.4,.02),(w*.4,.02),(w,-.03)];pts=[(i*x+p*math.cos(a)-r*math.sin(a),y+ky+p*math.sin(a)+r*math.cos(a)) for p,r in pts]
                degis(o,*boru([yz3(u,v,s.S,.03) for u,v in yol(pts,5)],kl*s.f))
        for k,l in s.ag.items():
            for o in l:o.hide_render=k!=ag or (s.disgiz and k=='gul' and o.name.startswith('dis'))
BIY=[(0,-.12),(.12,-.075),(.24,-.115),(.36,-.155),(.44,-.14),(.46,-.05),(.53,-.13),(.47,-.27),(.3,-.325),(.14,-.3),(0,-.235)]
def biyik(par,S,dy=0,bu=1):
    o=[]
    for i in (-1,1):
        B=yol([(i*u*bu,v*bu+dy) for u,v in BIY]+[(0,(-.12)*bu+dy)],3)[:-1];c=(i*.25*bu,-.215*bu+dy);me=ag('biyik',*pufV(B if i>0 else B[::-1],c,S,.095,.0,6));me.materials.append(kil('4A2C1A',.55,1.2));o.append(ob('biyik',me,None,par))
    return o
def kasket(par,loc,sc=1):
    g=bos('kasket',par,loc);g.scale=(sc,)*3;k=kil('96683C');top('kb',(.86,.86,.56),k,g,amp=.05,z1=math.pi*.62,loc=(0,0,.02));top('kv',(.74,.52,.075),kil('7A5230'),g,(0,-.60,.0),(.2,0,0),amp=.04);top('kd',.115,kil('7A5230'),g,(0,0,.6),amp=.06);return g
def antenler(par,R,a=1):
    g=bos('ant',par);o=[]
    for s in (-1,1):
        h=bos('an',g,(.24*s*a,0,R*.9));fitil('sap',[(0,0,-.08),(.05*s,0,.18),(.10*s,0,.3),(.14*s,0,.42)],.042,kil('2A2A30',.45,.4),h);top('uc',.13,kil('FF6FA3'),h,(.15*s,0,.49),amp=.06,seg=22,ring=14);o.append(h)
    g['u']=1;return g,o
def filiz(par,R):
    g=bos('filiz',par,(0,0,R-.03));fitil('f',yol3([(0,0,-.03),(.02,0,.14),(.13,0,.22),(.18,0,.12),(.08,0,.07)]),.048,kil('23907F'),g);return g
def yol3(P,n=5):
    P=[P[0]]+list(P)+[P[-1]];o=[]
    for i in range(1,len(P)-2):
        a,b,c,d=[np.array(P[j],float) for j in (i-1,i,i+1,i+2)]
        for t in [j/n for j in range(n)]:o.append(tuple(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3)))
    o.append(tuple(P[-2]));return o
class Kar:
    """kok (yer) > ic (olcek/egim, merkez) > parcalar"""
    def __init__(s,ad):
        s.ad=ad;s.kok=bos('kok'+ad);s.ic=bos('ic'+ad,s.kok);i=s.ic
        if ad=='P':
            s.R=R=.95;s.renk='3EC7B6';top('g',R,kil(s.renk),i,seg=64,ring=40);s.filiz=filiz(i,R);s.om=(.83,-.02,.12);s.er=.19;s.yuz=Yuz(ad,i,(R,)*3,[(-.27,.2,.22,.29),(.27,.2,.22,.29)],.46,'35B3A3',(0,-.33,.2),(.3,.62,.17,.045));s.yan('FF8FA3',.63,-.14,.11)
            s.kasket=kasket(i,(0,0,R*.79),.88)
        if ad=='T':
            s.R=R=.82;s.renk='FF9EC4';top('g',R,kil(s.renk),i,seg=64,ring=40);s.ant,s.anl=antenler(i,R);s.om=(.72,-.04,.12);s.er=.18;s.yuz=Yuz(ad,i,(R,)*3,[(0,.2,.38,.4)],.4,'F58AB4',(0,-.43,.22),(0,.76,.2,.045),dis=True);s.yuz.kas[1].hide_render=True;s.yan('FF6FA3',.62,-.2,.12)
            s.biyik=biyik(i,(R,)*3,-.10,.98);s.filiz=filiz(i,R)
        if ad=='H':
            s.R=R=1.1;s.renk='38A9C4';top('g',R,kil(s.renk),i,seg=64,ring=40,tohum=501);z=math.acos(-.46);top('kr',R*1.014,kil('F6DDB4'),i,seg=64,ring=16,z0=z,tohum=501)
            for v,c,r in ((-.455,'1B1B1F',.026),(-.575,'F2598C',.036)):
                q=R*1.02*math.sqrt(1-v*v);P=[(q*math.cos(a),q*math.sin(a),v*R*1.02) for a in [2*math.pi*k/40 for k in range(41)]];V,F=boru(P,r,8,uc=False);me=ag('se',V,F);me.materials.append(kil(c));ob('se',me,None,i)
            s.kasket=kasket(i,(0,0,R*.735));s.om=(.96,-.05,.12);s.er=.215;s.yuz=Yuz(ad,i,(R,)*3,[(-.26,.17,.2,.25),(.26,.17,.2,.25)],.46,'2F97B1',(0,-.375,.13),(.29,.475,.17,.055));s.yan('FF8FA3',.63,-.1,.1)
            s.biyik=biyik(i,(R,)*3);s.ant,s.anl=antenler(i,R)
        s.el=[top('el',s.er,kil(s.renk),i,seg=24,ring=16,amp=.06) for _ in (0,1)];s.kol=[ob('kol',bpy.data.meshes.new('kol'),None,i) for _ in (0,1)]
        for o in s.kol:o.data.materials.append(kil(s.renk))
    def yan(s,c,x,y,r):
        for i in (-1,1):s.yuz.P('yan',elips(i*x,y,r,r,20),(i*x,y),.03,0,kil(c))
    def poz(s,p,sq=0,yaw=0,rol=0,pit=0,uz=0,kol=((1.12,-.35,.35),(1.12,-.35,.35)),flat=0,**f):
        """p: taban noktasi; sq ezilme, uz uzama, flat 0-1 pankek"""
        R=s.R;q=(1-sq+uz)*(1-.80*flat);w=(1+sq*.55-uz*.32)*(1+.52*flat);s.kok.location=p;s.kok.rotation_euler=(0,0,yaw);s.ic.location=(0,0,R*(1 if (rol or pit) and not flat else q));s.ic.rotation_euler=(pit,rol,0);s.ic.scale=(w,w,q)
        for i,sg in enumerate((-1,1)):
            h=kol[i];H=Vector((sg*h[0]*R,-h[2]*R,h[1]*R));A=Vector((sg*s.om[0],-s.om[2],s.om[1]));Q=(A+H)/2+Vector((sg*.14,-.03,-.10));s.el[i].location=H;degis(s.kol[i],*boru(bez(A,Q,H,8),.082,10))
        s.yuz.poz(**f)
    def goster(s,l,v):
        for o in l:
            for c in [o]+list(o.children_recursive):c.hide_render=not v
class Ufak:
    """Fistik D, Mirmir C, Dino N: izleyiciler"""
    def __init__(s,ad,p,yaw=0,b=1):
        s.kok=bos('kok'+ad,None,p);s.kok.rotation_euler=(0,0,yaw);s.kok.scale=(b,)*3;s.ic=i=bos('ic',s.kok);s.ad=ad
        if ad=='D':
            y=kil('FFC24A');s.ic.location=(0,0,.56);top('g',.46,y,i,seg=40,ring=26);s.yuz=Yuz(ad,i,(.46,)*3,[(-.27,.2,.2,.24),(.27,.2,.2,.24)],.55,'EEB03C',(0,-.34,.15));s.yuz.P('bur',elips(0,-.2,.28,.2),(0,-.2),.03,0,kil('FFF1CF'));s.yuz.P('bn',elips(0,-.08,.1,.07),(0,-.08),.04,.03,kil('1B1B1F',.35,.2))
            for g in (-1,1):top('kulak',(.12,.15,.25),kil('F08A3C'),i,(.45*g,0,.04),(0,-.12*g,0),amp=.07,seg=22,ring=14)
            for x,z in ((-.2,.18),(.2,.18),(-.2,-.2),(.2,-.2)):top('ayak',.12,y,i,(x,-z,-.45),seg=18,ring=12,amp=.06)
            V,F=boru([(.44*math.cos(a),.44*math.sin(a),-.2-.05*math.sin(a)*-1) for a in [2*math.pi*k/32 for k in range(33)]],.045,8,uc=False);me=ag('tasma',V,F);me.materials.append(kil('E8453C'));ob('tasma',me,None,i);s.kuy=top('kuy',(.08,.08,.21),y,i,(0,.46,.16),(-.5,0,0),seg=18,ring=12)
        if ad=='C':
            y=kil('A9AFBC');ak=kil('EEF1F6');s.ic.location=(0,0,.66);top('g',(.4,.42,.36),y,i,(0,.06,-.3));top('gg',(.2,.1,.2),ak,i,(0,-.33,-.3),seg=20,ring=14);k=bos('kafa',i,(0,-.1,.2));top('kf',(.42,.38,.37),y,k,seg=40,ring=26);s.yuz=Yuz(ad,k,(.42,.37,.38),[(-.34,.13,.22,.24),(.34,.13,.22,.24)],.5,'989EAC',(0,-.32,.13),iris='79D06A');s.yuz.P('bn',elips(0,-.16,.08,.055),(0,-.16),.03,.01,kil('FF8FA3'))
            for g in (-1,1):top('kulak',(.14,.07,.2),kil('8B919F'),k,(.26*g,0,.37),(0,.28*g,0),amp=.07,seg=20,ring=14);top('ayak',(.11,.15,.09),ak,i,(.17*g,-.27,-.58),seg=18,ring=12)
            s.kuy=fitil('kuy',yol3([(.3,.25,-.5),(.5,.1,-.55),(.62,-.15,-.5),(.6,-.35,-.4)]),.085,kil('8B919F'),i)
        if ad=='N':
            y=kil('8EDB6B');s.ic.location=(0,0,.74);top('g',(.3,.28,.38),y,i,(0,0,-.34));top('gg',(.2,.1,.27),kil('D3F5AE'),i,(0,-.22,-.36),seg=20,ring=14);k=bos('kafa',i,(0,-.04,.2));top('kf',(.43,.4,.39),y,k,seg=40,ring=26);s.yuz=Yuz(ad,k,(.43,.39,.4),[(-.33,.22,.22,.25),(.33,.22,.22,.25)],.58,'7CC95B',(0,-.3,.18))
            for g in (-1,1):top('ayak',(.12,.17,.1),y,i,(.17*g,-.08,-.66),seg=18,ring=12);top('kol',(.07,.1,.07),y,i,(.27*g,-.18,-.28),seg=16,ring=10);s.yuz.P('bd',elips(.09*g,-.12,.03,.03,10),(.09*g,-.12),.02,.0,kil('1B1B1F',.4,.2))
            for q in range(3):top('dik',(.075,.075,.13),kil('4FA83F'),k,(0,-.06+q*.17,.41-.03*q*q),seg=14,ring=10,amp=.05)
            s.kuy=fitil('kuy',yol3([(0,.2,-.5),(.15,.42,-.52),(.28,.55,-.42)]),[.15]*3+[.11]*4+[.07]*4,y,i)
    def poz(s,sq=0,dz=0,**f):s.ic.scale=(1+sq*.5,1+sq*.5,1-sq);z=dict(D=.56,C=.66,N=.74)[s.ad];s.ic.location=(0,0,z*(1-sq)+dz);s.yuz.poz(**f)
