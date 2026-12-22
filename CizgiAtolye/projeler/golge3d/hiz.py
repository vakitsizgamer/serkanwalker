import bpy,time,sys,os
from sahne import *;import karakter as K,kasaba
s,cam=basla(720,1280);kasaba.kur();P=K.Kar('P');Q=K.Kar('T');P.pose(-1.25,0,yaw=.55,gaze=(.5,-.5),mouth='flat',brow=.6);Q.pose(1.45,-.3,yaw=.5,gaze=(.4,-.6),mouth='open',op=.6,brow=.7);kamera(cam,(4.6,-9.5,4.0),(.9,1.2,1.7),24);c=s.cycles
def R(n):
    ts=[]
    for i in range(2):P.root.rotation_euler[2]+=.02;t=time.time();s.render.filepath=os.path.abspath(f'test/h_{n}.jpg');bpy.ops.render.render(write_still=True);ts.append(round(time.time()-t,1))
    print('HIZ',n,ts,flush=True)
if sys.argv[1]=='c':
    for spp,b in((8,2),(4,2)):c.samples=spp;c.use_adaptive_sampling=False;c.max_bounces=b;c.diffuse_bounces=1;c.glossy_bounces=1;c.denoising_prefilter='FAST';c.denoising_quality='FAST';R(f'c{spp}')
else:
    s.render.engine='BLENDER_EEVEE';s.eevee.taa_render_samples=8;R('eevee')
