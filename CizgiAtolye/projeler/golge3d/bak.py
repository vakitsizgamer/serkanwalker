import bpy,time,sys,os
from sahne import *;import karakter as K,kasaba
o=int(sys.argv[1]);S=sys.argv[2:] or ['a','b','c'];s,cam=basla(oran=o,spp=24);t=time.time();T=kasaba.kur();P=K.Kar('P');Q=K.Kar('T');print('kurulum',time.time()-t);os.makedirs('test',exist_ok=True)
def ren(n):t=time.time();s.render.filepath=os.path.abspath(f'test/{n}.jpg');bpy.ops.render.render(write_still=True);print(n,'%.1f sn'%(time.time()-t))
if 'a' in S:
    P.pose(-1.3,0,yaw=.25,gaze=(.5,-.3),mouth='smile');Q.pose(1.35,-.2,yaw=-.15,gaze=(-.3,.1),mouth='smile');kamera(cam,(-.6,-9.5,2.0),(0,0,1.35),34,2.8,(0,-1,1));ren('a')
if 'b' in S:
    P.pose(-1.2,0,yaw=.9,gaze=(.4,-.5),mouth='flat',brow=.6,lean=.06);Q.pose(1.4,-.3,yaw=.8,gaze=(.3,-.6),mouth='open',op=.6,brow=.7);kamera(cam,(-7.5,-7.5,3.2),(2.2,1.2,2.4),24,5.6,(0,0,1));ren('b')
if 'c' in S:
    P.pose(-1.2,0,yaw=.1,gaze=(.8,-.2),lid=.42,mouth='flat');Q.pose(1.2,-.1,yaw=-.2,gaze=(0,.2),mouth='grin',op=.7,arms=[(-1.35,-.2,1.7),(1.35,-.2,1.7)],brow=.5);kamera(cam,(0,-7.2,1.5),(0,0,1.45),34,2.4,(0,-1,1.2));ren('c')
