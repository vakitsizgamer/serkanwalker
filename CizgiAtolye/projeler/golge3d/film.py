import bpy,math,sys,os,json,random,time
from math import sin,cos,pi
from mathutils import Vector
from sahne import *;import karakter as K,kasaba,golge as G
from shapely import affinity
from zaman import *
VIS=json.load(open('vis.json'));W=35.9
def cl(x,a=0,b=1):return max(a,min(b,x))
def ss(x):x=cl(x);return x*x*(3-2*x)
def go(t,a,b):return ss((t-a)/(b-a))
def back(x):x=cl(x);c=1.9;return 1+(c+1)*(x-1)**3+c*(x-1)**2
def lerp(a,b,k):return a+(b-a)*k if not isinstance(a,(tuple,list)) else tuple(p+(q-p)*k for p,q in zip(a,b))
def kf(t,*k):# yumuşak anahtarlar
    if t<=k[0][0]:return k[0][1]
    for (a,x),(b,y) in zip(k,k[1:]):
        if t<b:return lerp(x,y,ss((t-a)/(b-a)))
    return k[-1][1]
def imp(t,t0,d=.35,n=2.5):# sönümlü yaylanma
    u=t-t0;return 0 if u<0 else math.exp(-u/d*2.2)*cos(2*pi*u*n)
I0=((-1.27,-.12,.62),(1.27,-.12,.62))
OP={'A':0,'B':.14,'C':.4,'D':.75,'E':.45,'F':.2,'G':.12,'H':.35,'X':0};WD={'E':.78,'F':.55}
def agiz(kim,t):
    f=t*30;v=VIS[kim];o=w=n=0
    for d,q in((-1,.25),(0,.5),(1,.25)):
        c=v[int(cl(f+d+.5,0,len(v)-1))];o+=OP[c]*q;w+=WD.get(c,1)*q;n+=(c!='X')*q
    return o,w,n
KIRP={'P':[1.0,3.9,7.4,11.75,14.2,19.2,24.0,28.0,33.4,38.98,43.3,47.0,51.7],'T':[.8,6.5,10.4,13.6,17.2,21.4,25.0,31.0,36.0,41.6,46.4,53.6]}
# ------------------------------------------------ yer ve hareket
DUR=1.35
def yol(kim,t):
    """x,y, hız fazı"""
    x0,y0=(4.5,-1.2) if kim=='P' else (7.05,-2.2)
    if t<15.3:
        s=DUR+.35;u=min(t,s);v=2.3;d=v*(s-u) if u<DUR-.0 else v*(s-u)**2/.7;d=d if t<s else 0
        if u<DUR:d=v*(DUR-u)+v*.35/2
        return x0-d,y0,t<DUR+.2
    if t<22.0:
        if kim=='P':return (8.0 if t<17.75 else 7.6),-1.0,False
        return kf(t,(17.7,10.4),(18.6,12.2),(20.0,12.9)),kf(t,(17.7,-1.6),(18.6,1.0)),17.75<t<18.6
    if t<25.6:
        u=t-22.0;q=13.0+(7.2*u+.9 if kim=='T' else 7.1*u-1.5);q-=1.8*(1-ss(u/.9))
        return q,(-1.7 if kim=='P' else .0),True
    P,Q=(W-1.75,.7),(W+1.75,.7)
    if t<26.6:q=ss((t-25.6)/.75);return (W-6+4.25*q if kim=='P' else W-2.4+4.15*q),.6,q<.97
    if t<49.4:return (*(P if kim=='P' else Q),False)
    return (W-1.5 if kim=='P' else W+1.5),-.6,False
def hop(t,f,h):p=(t*f)%1;return h*4*p*(1-p),.13*math.exp(-p*14)+.13*math.exp(-(1-p)*14)-.05*sin(pi*p)
def bak(kr,yaw,x,y,h):# dünya noktasına bakış → gaze
    def f(p):
        v=Vector(p)-Vector((x,y,1.3+h));c,s_=cos(-yaw),sin(-yaw);vx,vy=v.x*c-v.y*s_,v.x*s_+v.y*c;return (cl(math.atan2(vx,-vy)/.85,-1,1),cl(math.atan2(v.z,math.hypot(vx,vy))/.6,-1,1))
    return f
def rol0(kim,t):
    """karakterin t anındaki tüm pozu"""
    P=kim=='P';x,y,koş=yol(kim,t);z=lean=tilt=sq=brow=ba=lid=sway=0;yaw=.25;m='smile';op=.5;arms=[*I0];hedef=None;gaz=None;f=0 if P else .5;sw=lambda a,fz=0:a*sin(t*2*pi*1.0+fz)
    nef=.012*sin(t*2.4+f*3);sq=nef
    if t<DUR+.6:# yürüyüş → duruş
        k=1-go(t,DUR,DUR+.2);z,q=hop(t+f*.27,1.85,.2*k);sq+=q*k;yaw=.95-.25*(1-k);tilt=.09*sin(2*pi*(t+f*.27)*.925)*k;a=sin(2*pi*(t+f*.27)*.925)*k
        arms=[(-1.25,-.45*a-.12,.68+.12*abs(a)),(1.25,.45*a-.12,.68+.12*abs(a))];lean=.05*k-.10*imp(t,DUR+.12);sq+=.06*imp(t,DUR+.12);gaz=(.35,.05);sway=.6*a+1.6*imp(t,DUR+.1)
        if t>DUR+.1:brow=go(t,DUR+.1,DUR+.35)*.7;m='flat';hedef=(x+3.2,y+2.4,0)
    elif t<8.3:
        yaw=.7 if P else .55;hedef=(5.9+1.6*cl(t-2) if t<5 else 9,1.6,0);brow=.75;ba=-.35 if P else -.1;m='flat' if P else 'open';op=.35;tilt=.05*imp(t,2.0)
        if P:arms=[(-1.27,-.2,.75),(1.27,-.3,.8)];lean=.06
        else:
            h=go(t,5.0,5.3);arms=[lerp(I0[0],(-1.3,-.2,1.35),h),lerp(I0[1],(1.35,-.55,1.25),h)];lean=.05
            if t>6.0:m='grin';op=.45
        if 3.6<t<4.9 and P:hedef=(x+3,y-1,1.5) # Pıtır'a bakar
        if 2.5<t<4.9 and not P:m='open';op=.3
        if t>7.85:hedef=(9.0,.8,0)
    elif t<15.3:
        if P:
            yaw=.45;h=go(t,8.45,8.8)-go(t,11.7,12.0);arms=[I0[0],lerp(I0[1],(1.32,-.2,1.95),h)];hedef=(6.9,.6,0);brow=.7;ba=-.3;m='flat';sq-=.05*imp(t,8.8);tilt=-.05*h
            if 10.2<t<11.8:brow=.9;hedef=(x+3+1.2*sin(t*7),y+2.3,0)
        else:
            yaw=.35+.15*sin(t*1.3);hedef=(9.6,-.4,0);m='grin';op=.6;brow=.6;k=go(t,11.9,12.2);z,q=hop(t,2.2,.10*k);talk=agiz('T',t)[2];z*=1-.8*talk;sq+=q*.5*k*(1-talk);arms=[lerp(I0[0],(-.98,-.72,.85),k*.0),lerp(I0[1],(1.35,-.5,1.15),k)]
    elif t<22.0:
        m='open';op=.4;brow=.9;ba=-.25
        if P:
            if t<17.75:yaw=1.15;hedef=(kf(t,(15.4,11),(17.6,13.2)),5,3.2);arms=[I0[0],lerp(I0[1],(1.28,-.55,1.45),go(t,15.7,16.0))];sq-=.08*imp(t,15.6);lean=-.05
            else:
                yaw=.25+.75*go(t,20.15,20.35);hedef=(x+1.5+2.2*cl((t-19.9)/1.4),1.5,0);a=go(t,20.2,20.4);arms=[lerp(I0[0],(-1.3,-.2,1.5),a),lerp(I0[1],(1.3,-.2,1.5),a)];sq-=.09*imp(t,20.25)
                if t>21.3:lean=.18*go(t,21.3,21.55);arms=[lerp((-1.3,-.2,1.5),(-1.25,.4,.8),go(t,21.3,21.6)),lerp((1.3,-.2,1.5),(1.25,-.55,.95),go(t,21.3,21.6))]
        else:
            yaw=1.25 if t<17.75 else kf(t,(17.75,1.25),(18.3,1.0),(18.7,.95),(19.6,.95),(20.0,1.3));hedef=(gT(t)[0],5,3.4);a=go(t,17.8,18.1);j,q=hop(t-18.7,2.0,.35);on=go(t,18.6,18.75)*(1-go(t,19.95,20.1))*(1-.0);z=j*on;sq+=q*on
            if koş:zz,qq=hop(t,3.6,.16);z=zz;sq+=qq;lean=.14
            arms=[lerp((-1.27,-.2,.8),(-1.25,-.3,1.8+.12*sin(t*9)),a),lerp((1.27,-.2,.8),(1.25,-.3,1.8+.12*sin(t*9+1)),a)]
    elif t<26.6:# kovalamaca
        k=go(t,22.0,22.25);yaw=1.12;z,q=hop(t+f*.13,3.5,.24);sq+=q*1.2;lean=(.20 if t<25.6 else .12)*k;a=sin(2*pi*1.75*(t+f*.13));arms=[(-1.25,-.7*a,.95+.2*abs(a)),(1.25,.7*a,.95+.2*abs(a))];gaz=(.45,.45);brow=.5;ba=.3 if P else -.1;m='open' if P else 'grin';op=.55;sway=-1.6;tilt=.06*a
        if t>25.6:
            yaw=lerp(1.4,2.25 if P else 2.6,go(t,25.6,26.3));b=go(t,26.2,26.4)
            if b>0:z*=1-b;sq=lerp(sq,.07*imp(t,26.3),b);arms=[lerp(arms[0],I0[0],b),lerp(arms[1],I0[1],b)];lean*=1-b
    elif t<35.9:# dev gölge
        dy=(1.95 if P else -1.8);yaw=dy;ter=26.6<=t<28.9 and not P or 32.2<=t<34.62 and not P or 30.15<=t<32.2 and P
        if ter:yaw=pi+(-.18 if P else .18)
        hedef=(W,5,6.6);brow=1;ba=-.6;m='open';op=.45;k=go(t,28.9,29.8);tit=.012*sin(t*70)*go(t,29,30);tilt=tit;lean=-.12*k;sq+=.09*k
        arms=[lerp(I0[0],(-1.2,-.45,1.35),k),lerp(I0[1],(1.2,-.45,1.35),k)]
        if 26.6<t<28.9:hedef=(W+3*cos((t-26.6)*1.6),5,4.0);brow=.8
        if P and ter:m='sad';lid=.12
        if not P and ter and t>32:m='sad';hedef=lerp((W,5,6.5),(W-3.4,1,1.6),go(t,33.4,33.6)-go(t,34.1,34.3))
        if t>34.6:sq+=.05;x+=(-.25 if P else .25)*go(t,34.6,35.6)
    elif t<49.4:# dans
        dn=go(t,35.9,36.2);b=(t-35.9)*2.1;hedef=(W,5,5);m='open';op=.3;brow=.8
        if P:
            if t<36.8:yaw=1.95
            elif t<39.05:yaw=pi-.15;brow=.3;ba=.35;m='flat';lid=.18;tilt=.10*go(t,37.9,38.2)
            elif t<41.45:yaw=.35;hedef=(W+1.8,0,1.4);m='flat';lid=.35;brow=-.1
            elif t<44.2:
                yaw=.08;lid=.42;m='flat';brow=-.25;ba=.5;gaz=(.15,0);g_=go(t,43.0,43.2);sq+=.035*g_*abs(sin(pi*b));tilt=.05*g_*sin(pi*b)
                if t>43.1:lid=.12;gaz=(.0,-.75);brow=.6;ba=-.2;arms=[I0[0],(1.27+.05*sin(b*pi*2),-.2,.62+.22*abs(sin(pi*b)))]
            elif t<45.6:yaw=.15;lid=.15;brow=.35;ba=-.45;m='smile';gaz=(-.55,-.35);tilt=.08*sin(pi*b)*go(t,45.3,45.5)
        if (not P and t>=39.05) or t>=45.6:
            yaw=0.12*(1 if P else -1)+.22*sin(pi*b/2);z,q=hop(b/2.0+(0 if P else .5),1.0*1,.32);talk=agiz(kim,t)[2] if t<42 else 0;z*=1-.75*talk;sq+=q*(1-.6*talk);tilt=.17*sin(pi*b)*(1-.5*talk);s_=sin(pi*b)
            arms=[(-1.28,-.25,1.25+.75*s_),(1.28,-.25,1.25-.75*s_)];m='grin';op=.75;brow=.7;ba=0;gaz=(.25*s_,.15);sway=2*s_;lid=0
            if t>47.4:yaw+=2*pi*ss((t-47.45-(0 if P else .25))/.75)
            if t<41.45:hedef=(W-1.9,0,1.3);gaz=None
        elif not P:yaw=-1.8;brow=1;op=.5;tilt=.07*sin(pi*b)*go(t,37,38)
    else:
        m='smile';brow=.3
        if P:
            yaw=.5;hedef=(x+3,y,1.3)
            if t>52.0:brow=.9;ba=-.7;m='flat';hedef=(W+3.2,5,kf(t,(52.2,2.5),(54.5,6)));yaw=.8;lean=-.05*go(t,53,53.4)
            if t>54.0:arms=[I0[0],lerp(I0[1],(1.3,-.45,1.5),go(t,53.7,54.0))]
        else:
            yaw=-.3;hedef=(x+1,y+2.2,0) if t<51.2 else (W-1.5,-.6,1.4);a=(go(t,49.7,49.95)-go(t,51.8,52.1));arms=[lerp(I0[0],(-1.3,-.3,1.5),a),lerp(I0[1],(1.35,-.4,1.1),a)];m='grin';op=.5
            if t>52:m='smile';hedef=(W-1.5,-.6,1.4)
            if t>54.6:brow=.95;ba=-.6;m='flat'
            if t>55.5:yaw=0;m='sad';gaz=(kf(t,(55.6,0),(55.8,-.1),(56.75,.85)),.05);sq+=.05
        if t>56.85:
            k=go(t,56.95,57.45);yaw=lerp(yaw,2.75 if P else -2.75,k);gaz=None;hedef=(W+.3,5,6);brow=1;ba=-.7;m='open';op=.7;h=go(t,57.5,57.75);arms=[lerp(I0[0],(-1.25,-.2,1.6),h),lerp(I0[1],(1.25,-.2,1.6),h)];sq+=-.10*imp(t,57.55)+.04*h;tilt=.014*sin(t*75)*h
    o,w,n=agiz(kim,t)
    if n>.2:
        if o>.07:m,op='grin' if (kim=='T' and m in('grin','smile')) else 'open',o*1.25
        else:m='flat' if m in('open','grin','flat') else m
        if m!='grin' and False:pass
    for b_ in KIRP[kim]:
        u=t-b_
        if 0<=u<.2:lid=max(lid,1-abs(u/.1-1)**1.5)
    if gaz is None:gaz=bak(None,yaw,x,y,z)(hedef or (x,-20,1.4))
    return dict(x=x,y=y,z=z,yaw=yaw,lean=lean,tilt=tilt,sq=sq,gaze=gaz,lid=lid,brow=brow,browa=ba*1.6,mouth=m,op=cl(op,.05,1),arms=arms,sway=sway,wide=w if n>.5 else 1)
KES=[0,2.5,4.95,8.3,11.8,15.3,17.75,20.2,22,25.6,26.6,28.9,30.15,32.2,34.62,36.8,39.05,41.45,44.2,45.6,49.4,52.1,55.62,56.85,99]
def rol(kim,t):# planın içinde kalan ±2 kareyle yumuşatma (poz sıçramasın)
    r=rol0(kim,t);j=max(i for i,c in enumerate(KES) if c<=t+1e-6);N=[(rol0(kim,t+d/30),w) for d,w in((-2,.5),(-1,.85),(1,.85),(2,.5)) if KES[j]-1e-6<=t+d/30<KES[j+1]-1e-6];S=1+sum(w for _,w in N)
    m=lambda a,L:tuple(m(x,[l[i] for l in L]) for i,x in enumerate(a)) if isinstance(a,(tuple,list)) else (a+sum(v*w for v,(_,w) in zip(L,N)))/S
    for k in('yaw','lean','tilt','brow','browa','arms','gaze','sway'):r[k]=m(r[k],[n[k] for n,_ in N])
    return r
# ------------------------------------------------ gölgeler
def gP(t):return kf(t,(20.4,9.0),(22.0,14.0))
def gT(t):return kf(t,(15.6,10.4),(17.6,13.4),(18.6,14.2),(19.4,12.4),(20.2,18.0)),0
def kos(kim,t,yuz=True):a=sin(2*pi*1.9*t);return G.silo(kim,[(-1.25,.95+.55*a),(1.25,.95-.55*a)],yuz,sway=-.12,goz=(-.7 if sin(t*2.1)>.4 else .7,.0),agiz=.8)
def don(g,a,k=1,kx=None,o=(0,0)):return affinity.scale(affinity.rotate(g,a,origin=o),kx or 1/math.sqrt(k),k,origin=o)
def golgeler(t,A,B,X):
    A.yok();B.yok();X.yok();p=rol('P',t);q=rol('T',t)
    if 1.15<t<2.5:u=go(t,1.2,1.65)-go(t,2.0,2.4);X.koy(G.ucuncu(0,0),G.duvar(9.1+1.0*u,.16-3.6*(1-u),.8))# gizli ipucu
    ka=lambda r:[(h[0],h[2]) for h in r['arms']]
    if t<15.3:
        y1=DUR
        for g,kim,r,hx,hy in((A,'P',p,6.6,.45),(B,'T',q,9.35,-.75)):
            if t<y1+.05:s_=don(G.silo(kim,ka(r),sway=r['sway']*.15),0,1-r['sq']);g.koy(s_,G.zemin(r['x'],r['y'])[0:3]);g.o.location.z=0;continue
            x0,y0=yol(kim,9)[:2];px,py=lerp((x0,y0),(hx,hy),1-(1-cl((t-y1)/2.3))**1.7);yur=1-go(t,3.9,4.3);h,qq=hop(t+(0 if kim=='P' else .14),1.85,.22*yur)
            a=sin(2*pi*.925*t)*yur;ar=[(-1.27,.68+.3*a),(1.27,.68-.3*a)];yz=t>7.0;k=1-qq*yur;rot=5*a
            gz=(-.6,-.1)
            if kim=='P' and t>8.3:
                w=go(t,9.0,9.3);d=go(t,10.2,10.4);ar=[lerp(ar[0],(-1.35-.2*sin(t*13)*w,1.95),w),lerp(ar[1],(1.35+.2*sin(t*13)*d,1.95),d)];k=1+.05*sin(t*13)*w;rot=6*sin(t*6.5)*w
            if kim=='T' and t>11.9:
                w=go(t,12.0,12.3);b=t*2*pi*2.2;ar=[lerp(ar[0],(-1.25,1.5+.5*sin(b)),w),lerp(ar[1],(1.25,1.5-.5*sin(b)),w)];k=1+.16*sin(b*2)*w;rot=11*sin(b)*w;h+=.12*abs(sin(b))*w
            s_=G.silo(kim,ar,yz,goz=gz,sway=.15*a,agiz=.8);s_=don(s_,rot,k);s_=affinity.translate(s_,0,h);g.koy(s_,G.zemin(px,py))
        return
    if t<22.0:
        if t<22:# Pıtır'ınki yerden sökülüp duvara çıkar
            u=go(t,15.35,16.1);x=gT(t)[0];s_=kos('T',t) if (15.35<t<17.4 or t>19.35) else don(G.silo('T',[(-1.3,1.7+.25*sin(t*12)),(1.3,1.7-.25*sin(t*12))],True,goz=(-.6,-.5),agiz=1),7*sin(t*8),1+.08*sin(t*16))
            h=.35*abs(sin(2*pi*1.9*t))*(1 if t<17.4 or t>19.3 else .4);z=kf(t,(15.35,.3),(16.2,2.7),(17.6,3.2));yk=back((t-15.4)/.6);s_=affinity.scale(s_,1.05,max(.12,yk),origin=(0,0))
            if x<17.6:B.koy(s_,G.duvar(x,z+h,1.12))
        if t<20.2:
            if t<17.8:A.koy(G.silo('P',ka(p)),G.zemin(p['x'],p['y']))
        else:# Pofi'ninki sessizce kaçar
            x=kf(t,(20.3,9.2),(20.9,10.2),(21.9,14.6));h,qq=hop(t,2.6,.2);A.koy(affinity.translate(don(kos('P',t),-6,1-qq),0,h),G.zemin(x,1.2-.0*t))
        return
    if t<26.6:
        u=t-22.0;xa=(p['x']+q['x'])/2;xT=xa+3.6+.5*sin(u*3);xP=xa+.9
        if t>25.6:xT=lerp(W+4.6,W+1.0,go(t,25.65,26.5));xP=lerp(W-4.6,W-1.0,go(t,25.65,26.5))
        for g,kim,x,f in((B,'T',xT,0),(A,'P',xP,.13)):
            h=.55*abs(sin(2*pi*1.9*(t+f)));s_=don(kos(kim,t+f),-7 if t<25.6 else 0,1+.06*sin(4*pi*1.9*(t+f)));g.koy(s_,G.duvar(x,(2.9 if t<25.6 else 2.6)+h,1.12))
        return
    if t<49.4:
        if t<28.9:# birleşme: dönen, titreşen top
            a=go(t,26.6,27.3);d=1.1*(1-go(t,26.6,27.6));r=(t-26.6)*2.6
            s_=G.unary_union([affinity.translate(don(kos('P',t),r*57,1),-d*cos(r),.9*sin(r)*(1-a*.5)),affinity.translate(don(kos('T',t),-r*57,1),d*cos(r),-.9*sin(r)*(1-a*.5))]);A.koy(s_.buffer(.12*a),G.duvar(W,2.9,1.2));return
        dn=go(t,35.8,36.0);b=(t-35.9)*2.1;sn=sin(pi*b)*dn;by=back((t-28.95)/.9);k=lerp(.6,2.5,by) if t<30 else 2.5+.25*go(t,34.5,35.7)-.55*go(t,35.8,36.1)
        ar=[(-1.75,2.35),(1.75,2.2)];ne=.02*sin(t*2.2);goz=(0,-.8) if t<35.8 else (.5*sin(pi*b/2),-.2);ac=.45+.1*sin(t*2.2) if t<34.6 else .8
        if t<34.6:s1=.22*sin(t*1.7);ar=[(-1.75,2.3+s1),(1.75,2.25-s1)]
        elif t<35.9:w=go(t,34.7,35.6);ar=[lerp((-1.75,2.35),(-1.5,2.85),w),lerp((1.75,2.2),(1.5,2.85),w)]
        else:# dans: iki kalıp, 8 vuruşta bir değişir
            if int(b//4)%2==0:ar=[(-1.75,1.9+.9*sn),(1.75,1.9-.9*sn)]
            else:ar=[(-1.55+.55*sn,2.5),(1.55+.55*sn,2.5)]
        s_=G.dev(t,ar,goz,ac);s_=affinity.skew(s_,xs=13*sn,origin=(0,0));s_=don(s_,4*sn,1+ne+.10*abs(sin(pi*b))*dn-.05*dn);s_=affinity.translate(s_,.28*sn,.0)
        if t>49.0:q_=1-go(t,49.0,49.4);s_=affinity.scale(s_,q_+.02,q_+.02,origin=(0,1))
        A.koy(s_,G.duvar(W,.16,k));return
    # gölgeler sahiplerine döndü
    for g,kim,r in((A,'P',p),(B,'T',q)):
        u=back((t-49.4)/.45) if t<50 else 1;g.koy(don(G.silo(kim,ka(r),sway=r['sway']*.1),0,max(.05,u)*(1-r['sq'])),G.zemin(r['x'],r['y']))
    if t>52.0:
        k=2.0*go(t,52.0,54.4);x=lerp(W+3.2,W+2.35,go(t,52,54.4));
        if t>55.6:x=W+.2;k=2.3
        s_=G.ucuncu(go(t,57.35,58.2) if t>56.8 else .0,go(t,57.75,57.95));s_=don(s_,1.2*sin(t*1.5),1+.012*sin(t*2.5));X.koy(s_,G.duvar(x,.16-(1-go(t,52,54.4))*1.0 if t<55 else .16,max(.05,k*.92)))
# ------------------------------------------------ kameralar: (süre bitişi, fonk) → konum, hedef, mm, f, odak
def kam(t):
    e=lambda a,b:ss((t-a)/(b-a));P=yol('P',t);T=yol('T',t)
    if t<2.5:x=kf(t,(0,1.4),(1.5,5.2),(2.5,5.9));x+=.55*e(1.4,2.4);return (x+.9,-14.8,5.6),(x+.6,.8,2.0),24,0,None
    if t<4.95:k=e(2.5,4.9);return (6.5,-12.6+.8*k,2.7),(5.8,0,1.5),24,4,(5.8,-2.6,1.2)
    if t<8.3:k=e(4.95,7.5);return (7.75+.1*k,-13.9,8.8-.6*k),(7.1+.05*k,-.2,1.1),22.5,0,None
    if t<11.8:k=e(8.3,11.5);return (6.6,-10.6+.5*k,6.4),(6.05,-.25,1.2),22.5,0,None
    if t<15.3:k=e(11.8,15.1);return (9.2,-11.6+.5*k,6.5),(8.75,-1.2,1.15),22.5,0,None
    if t<17.75:k=e(15.3,17.6);return (10.15,-12.5,2.6),(9.9+.15*k,3,2.75),20.5,0,None
    if t<20.2:k=e(17.75,20.1);k=kf(t,(17.75,0),(18.7,1));return (11.9+1.5*k,-10.2,1.5),(11.9+1.5*k,3,3.2),21.5,0,None
    if t<22.0:k=e(20.2,21.8);return (8.7+.15*k,-9.9,4.2),(8.4+.2*k,.2,1.45),22.5,0,None
    if t<25.6:x=(P[0]+T[0])/2;return (x+2.8,-12.4,2.5),(x+.75,2.5,3.0),20,0,None
    if t<26.6:return (W,-11.0,2.4),(W,3,3.6),21,0,None
    if t<28.9:k=e(26.6,28.9);return (W+1.2,4.55,1.9),(W+1.72,.6,1.42),15.5-.0*k,0,None
    if t<30.15:k=e(28.9,30.1);return (W,-9.2-.9*k,.9),(W,4,3.6+.9*k),20,0,None
    if t<32.2:k=e(30.15,32.2);return (W-1.2,4.6-.25*k,2.1),(W-1.72,.6,1.38),15.5,0,None
    if t<34.62:k=e(32.2,34.6);return (W+1.3,4.5-.3*k,2.6),(W+1.72,.6,1.36),15.5,0,None
    if t<36.8:k=e(34.62,35.8);return (W,-10.4+.9*k,1.0),(W,4,4.5),20,0,None
    if t<39.05:k=e(36.8,39);return (W-1.3,4.6-.2*k,1.7),(W-1.75,.6,1.42),15.5,0,None
    if t<41.45:k=e(39.05,41.4);return (W,-10.6+.5*k,1.9),(W,3,3.7),20,0,None
    if t<44.2:k=e(41.45,44);return (W-1.2,-6.2+.5*k,1.55),(W-1.45,1,1.62),21,0,None
    if t<45.6:return (W-1.75,-5.6,1.5),(W-1.72,.6,1.38),25,2.8,(W-1.75,-.4,1.3)
    if t<49.4:a=.30*sin((t-45.6)/3.8*pi*1.6);return (W+10.6*sin(a),1-11.6*cos(a),2.1),(W,2.6,3.6),20,0,None
    if t<52.1:k=e(49.4,52);return (W+.6,-12.2+.5*k,4.4),(W+.3,.4,1.85),22,0,None
    if t<55.62:k=e(52.1,55.4);return (W,-10.4+.7*k,1.9),(W+.05,3,2.6+.75*k),21,0,None
    if t<56.85:k=e(55.62,56.8);return (W+1.5,-6.6+.7*k,1.5),(W+1.5,-.6,1.5),25,2.0,(W+1.5,-1.6,1.2)
    k=e(56.85,58.4);return (W,-10.4+1.5*k,.8),(W,4,4.3),20,0,None
def isik(t,T,bg,dol):
    k=go(t,26.6,28.9)*(1-go(t,35.75,36.1));k=max(k,.95*go(t,52.0,54.2));s=T['sun'].data;s.energy=4.2-2.0*k;s.color=lerp((1,.88,.7),(1,.66,.46),k);bg.inputs[1].default_value=.75-.38*k
    ters=26.6<=t<28.9 or 30.15<=t<34.62 or 36.8<=t<39.05;dol.hide_render=not ters
class Film:
    def __init__(s,w=1080,spp=6):
        s.s,s.cam=basla(w,w*16//9,spp);c=s.s.cycles;c.use_adaptive_sampling=False;c.max_bounces=2;c.diffuse_bounces=1;c.glossy_bounces=1;c.denoising_quality='BALANCED';c.seed=7
        s.T=kasaba.kur();s.K={'P':K.Kar('P'),'T':K.Kar('T')};s.A,s.B,s.X=G.Golge('gP'),G.Golge('gT'),G.Golge('gX',(.13,.11,.22));s.C={k:G.Golge('t'+k,(.16,.13,.16),.9) for k in 'PT'};s.bg=s.s.world.node_tree.nodes['Background'];s.bul0=[b.location.x for b in s.T['bulut']]
        for k in s.K.values():k.shadow(False)
        l=bpy.data.lights.new('dolgu','AREA');l.energy=170;l.size=5;l.color=(1,.86,.72);s.dol=bpy.data.objects.new('dolgu',l);s.s.collection.objects.link(s.dol);s.dol.location=(W,4.7,4.2);s.dol.rotation_euler=(Vector((W,0,1))-s.dol.location).to_track_quat('-Z','Y').to_euler();s.dol.visible_camera=False;s.dol.visible_glossy=False
        R_=random.Random(5)
        for i in range(130):# yerde çiçek yaprakları
            c=['#FF8FB5','#FFE27A','#FFFFFF','#FF6F6F','#9ADB6E'][i%5];o=K.sph('yp',K.mat('yp%d'%(i%5),c,.7),None,(.11,.065,.012),(R_.uniform(0,43),R_.uniform(-10.5,3),.02),10,6);o.rotation_euler=(R_.uniform(-.2,.2),0,R_.uniform(0,6))
        s.konf=[]
        for i in range(70):
            c=['#FF5C7A','#FFD23F','#4AB8E8','#7ED06A','#B080F0'][i%5];o=kasaba.ob('kf',bpy.data.meshes.new('kf'),K.mat('konf%d'%(i%5),c,.5));K.setmesh(o,[(-.075,0,-.05),(.075,0,-.05),(.075,0,.05),(-.075,0,.05)],[(0,1,2,3)],False);o.visible_shadow=False;s.konf.append((o,R_.uniform(-4.3,4.3),R_.uniform(1.75,4.5),R_.uniform(0,8),R_.uniform(1.3,2.3),R_.uniform(0,6),R_.uniform(3,8)))
    def kur(s,t):
        for k,kr in s.K.items():
            r=rol(k,t);kr.pose(**r);x,y,h=r['x'],r['y'],r['z'];q=1/(1+h*2.2);s.C[k].koy(G.el(0,0,.62*(.75+.25*q),.55*(.75+.25*q)),lambda u,v,x=x,y=y:(x+u,y+v,.009))
        golgeler(t,s.A,s.B,s.X);p,h,mm,f,od=kam(t)
        sars=.05*imp(t,29.6,.35,9)+.04*imp(t,35.95,.3,9)+.05*imp(t,57.9,.3,9);kamera(s.cam,(p[0],p[1],p[2]),(h[0],h[1],h[2]+sars),mm,f,od);isik(t,s.T,s.bg,s.dol)
        kx,ky=[(kr.root.location.x,kr.root.location.y) for kr in s.K.values()][0];ters=kam(t)[0][1]>0;yan={'P':s.K['P'],'T':s.K['T']}
        solo='T' if (26.6<=t<28.9 or 32.2<=t<34.62 or 55.62<=t<56.85) else 'P' if (30.15<=t<32.2 or 36.8<=t<39.05 or 41.45<=t<45.6 or 8.3<=t<11.8) else None
        if 11.8<=t<15.3 or 17.75<=t<20.2:solo='T'
        if 20.2<=t<22:solo='P'
        for k,kr in s.K.items():
            gz=solo is not None and k!=solo;s.C[k].o.hide_render=gz
            for o in kr.root.children_recursive:pass
            if gz:kr.root.location.z=-60
        if 8.3<=t<11.8:s.B.yok()
        if 11.8<=t<15.3:s.A.yok()
        if 20.2<=t<22:s.B.yok()
        for o in s.T['karsi']:o.hide_render=not ters
        for b,x in zip(s.T['bulut'],s.bul0):b.location.x=x+.22*t
        on=36.0<t<49.6
        for o,x,y,f0,v,r,w_ in s.konf:
            u=(t-36.0)*v-f0;z=8.6-(u%8.6);o.hide_render=not on or u<0 or ters or (t>48.6 and z>8.6-(t-48.6)*3) or 41.45<=t<45.6 and y<1;o.location=(W+x+.25*sin(t*2+r),y,z);o.rotation_euler=(t*w_+r,r,t*w_*.6)
    def ciz(s,yol_):s.s.render.filepath=os.path.abspath(yol_);bpy.ops.render.render(write_still=True)
if __name__=='__main__':
    m=sys.argv[1]
    if m=='bak':# bak genişlik spp klasör t1,t2..
        F=Film(int(sys.argv[2]),int(sys.argv[3]));os.makedirs(sys.argv[4],exist_ok=True)
        for q in sys.argv[5].split(','):F.kur(float(q));F.ciz(f'{sys.argv[4]}/{float(q):06.2f}.jpg')
    else:# kare a b adım faz
        F=Film(1080,4);a,b=int(sys.argv[2]),int(sys.argv[3]);os.makedirs('fr',exist_ok=True)
        for i in range(a,b):
            f=f'fr/{i:05d}.jpg'
            if os.path.exists(f):continue
            t0=time.time();F.kur(i/30);F.ciz('fr/gecici.jpg');os.replace('fr/gecici.jpg',f);print('KARE',i,'%.1f'%(time.time()-t0),flush=True)
