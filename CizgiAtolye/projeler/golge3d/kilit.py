import bpy,time,sys,os
from sahne import *;import karakter as K,kasaba,golge as G
from mathutils import Vector
s,cam=basla(int(sys.argv[2]),int(sys.argv[2])*16//9,6);c=s.cycles;c.use_adaptive_sampling=False;c.max_bounces=3;c.diffuse_bounces=1;c.glossy_bounces=1;c.denoising_quality='BALANCED'
T=kasaba.kur();P=K.Kar('P');Q=K.Kar('T');A=G.Golge('gP');B=G.Golge('gT');A.yok();B.yok();C=[G.Golge('t%d'%i,(.16,.13,.16),.9) for i in(0,1)]
def temas():
    for q,g in zip((P,Q),C):
        x,y,_=q.root.location;g.koy(G.el(0,0,.62,.55),lambda u,v:(x+u,y+v,.008));q.shadow(False)
def ren(n):s.render.filepath=os.path.abspath(f'test/{n}.jpg');bpy.ops.render.render(write_still=True)
k=sys.argv[1]
if k=='k1':# gölgeler sahiplerini bırakıp yürüyor
    P.pose(-1.55,-1.2,yaw=.75,gaze=(.55,-.75),mouth='open',op=.35,brow=.8,browa=-.3,arms=[(-1.3,-.2,.75),(1.3,-.3,.8)]);Q.pose(1.0,-2.2,yaw=.5,gaze=(.6,-.7),mouth='open',op=.7,brow=.8,arms=[(-1.3,-.2,1.3),(1.3,-.2,1.3)])
    for q in(P,Q):q.shadow(False)
    A.koy(G.silo('P',[(-1.3,.9),(1.35,1.9)]),G.zemin(.6,.6));B.koy(G.silo('T',[(-1.35,1.8),(1.35,.7)],sway=.15),G.zemin(3.0,-.6));kamera(cam,(1.6,-14.6,6.6),(1.0,.8,1.9),25)
if k=='k2':# dev gölge
    T['sun'].data.energy=2.6;T['sun'].data.color=(1,.72,.5);bpy.context.scene.world.node_tree.nodes['Background'].inputs[1].default_value=.42
    P.pose(11.35,1.0,yaw=1.95,gaze=(.1,.9),mouth='open',op=.6,brow=1,browa=-.4,lean=-.1);Q.pose(14.75,.9,yaw=-1.8,gaze=(0,.9),mouth='open',op=.9,brow=1,lean=-.1,arms=[(-1.3,-.2,1.5),(1.3,-.2,1.5)])
    A.koy(G.dev(),G.duvar(13.05,.2,2.2));kamera(cam,(13.05,-9.4,1.1),(13.05,4,4.2),21)
if k=='k3':# duvarda canlı gölgeler
    P.pose(11.2,1.0,yaw=.45,gaze=(-.2,.1),mouth='flat',lid=.35,brow=.2);Q.pose(14.6,.9,yaw=-.35,gaze=(-.5,.6),mouth='grin',op=.8,brow=.8,arms=[(-1.3,-.2,1.75),(1.3,-.2,1.75)])
    A.koy(G.silo('P',[(-1.35,1.95),(1.35,1.0)],True,goz=(.5,-.3)),G.duvar(11.2,3.0,1.15,eg=.08));B.koy(G.silo('T',[(-1.35,1.75),(1.35,1.85)],True,goz=(-.5,-.4),sway=.12),G.duvar(14.75,3.3,1.15,eg=-.08));kamera(cam,(12.95,-10.4,2.4),(12.95,3,2.9),23)
temas();ren(k)
