# colour-independent: where are the tile edges? best horizontal shift between mapped rows (0 = floor is locked)
# use when floor_check.py flags rows under a glow, flash or light rays: python3 render/floor_edges.py floor.json out/<slug>.mp4 t0 t1
import json,sys,subprocess,numpy as np
J,V,t0,t1=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4])
D=json.load(open(J))['frames']; a0=int(t0*60)-32; n=int((t1-t0)*60)+34; a0=max(0,a0)
p=subprocess.run(['ffmpeg','-v','error','-i',V,'-vf',f"select='between(n,{a0},{a0+n})',crop=1080:520:0:1400",'-fps_mode','passthrough','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
F=np.frombuffer(p,np.uint8).reshape(-1,520,1080,3).astype(np.float32)
def sig(k,y): 
    r=F[k-a0,y-1400]; g=r[:,1]; w=4; d=np.zeros(1080); d[w:-w]=np.abs(g[2*w:]-g[:-2*w]); return np.clip(d,0,40)
out=[]
for x in D:
    k0,l=x['k'],x['lag'];k1=k0+l
    if x['cut'] or not(t0<=k1/60<=t1) or k0<a0 or k1-a0>=len(F): continue
    for sy,sy2,a,b in x['rows']:
        y0,y1=round(sy),round(sy2)
        if not(1402<=y0<1918 and 1402<=y1<1918): continue
        g0,g1=sig(k0,y0),sig(k1,y1); m0=np.ones(1080);m1=np.ones(1080)
        for m,r,y in((x['m0'],m0,y0),(x['m1'],m1,y1)):
            for q in m:
                if q[1]<=y<=q[3]: r[max(0,q[0]):max(0,min(1080,q[2]))]=0
        xs=np.arange(1080); best=[]
        for sh in range(-60,61):
            xm=np.round(a*xs+b+sh).astype(int); ok=(xm>=0)&(xm<1080); ok[ok]&=(m0[xs[ok]]>0)&(m1[np.clip(np.round(a*xs[ok]+b).astype(int),0,1079)]>0)
            if ok.sum()<200: best=[];break
            u,v=g0[xs[ok]],g1[xm[ok]]; c=(u*v).sum()/np.sqrt((u*u).sum()*(v*v).sum()+1e-6); best.append(c)
        if len(best)<121 or max(best)<.5: continue
        out.append((int(np.argmax(best))-60,max(best),k1/60,y0,l))
sh=np.array([o[0] for o in out]); print(f'{t0}-{t1}s rows {len(sh)}  |shift|<=3px: {(abs(sh)<=3).mean():.1%}  max {abs(sh).max() if len(sh) else None}', [ (o[0],round(o[1],2),round(o[2],2),o[3],o[4]) for o in out if abs(o[0])>3][:5])
