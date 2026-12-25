from kit import *
TT=['pelus','jole','folyo','kagit','vinil']
def kur(cam):
    global C;gok('FFF3DC','7CC4FF',.8);isik('SUN',(-6,-9,12),(0,0,0),3.2,'FFF0D2',angle=.2);kutu((30,30,1),mat('F2C98A','mat'),None,(0,0,-.5));C={k:[kars(a,k) for a in 'PTHD'] for k in TT}
def poz(t,cam):
    for i,k in enumerate(TT):
        P,T,H,D=C[k];o=0 if i==int(t) else 60
        P.poz((-1.9,o,0),gz=(0,0),ag='gul');T.poz((0,o-1.6,0),ag='ac');H.poz((1.9,o,0),ag='ac');D.kok.location=(-.1,o+1,1.2);D.poz(ag='gul')
    kamera(cam,(0,-14,3),(0,0,1.4),50,0)
    bpy.context.scene.cycles.max_bounces=8 if int(t)==1 else 3;bpy.context.scene.cycles.transmission_bounces=6
if __name__=='__main__':ana(('dene',5,12),kur,poz)
