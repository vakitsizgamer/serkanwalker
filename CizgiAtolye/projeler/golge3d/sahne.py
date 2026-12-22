import bpy,math,sys
from mathutils import Vector
def basla(w=1080,h=1920,spp=24,oran=100):
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';c=s.cycles;c.device='CPU';c.samples=spp;c.use_adaptive_sampling=True;c.adaptive_threshold=.06;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.max_bounces=4;c.diffuse_bounces=2;c.glossy_bounces=2;c.transparent_max_bounces=6;c.caustics_reflective=c.caustics_refractive=False
    s.render.resolution_x=w;s.render.resolution_y=h;s.render.resolution_percentage=oran;s.render.use_persistent_data=True;s.render.image_settings.file_format='JPEG';s.render.image_settings.quality=94
    for v in('Khronos PBR Neutral','AgX','Standard'):
        try:s.view_settings.view_transform=v;break
        except TypeError:pass
    print('görünüm',s.view_settings.view_transform)
    cam=bpy.data.cameras.new('k');co=bpy.data.objects.new('k',cam);s.collection.objects.link(co);s.camera=co;cam.sensor_fit='VERTICAL';cam.sensor_height=24;return s,co
def kamera(co,p,hedef,mm=28,f=0,odak=None):
    co.location=p;co.rotation_euler=(Vector(hedef)-Vector(p)).to_track_quat('-Z','Y').to_euler();co.data.lens=mm;co.data.dof.use_dof=bool(f)
    if f:co.data.dof.aperture_fstop=f;co.data.dof.focus_distance=(Vector(odak or hedef)-Vector(p)).length
