# kesme dışı kareler arası sıçrama ölçümü (render gerektirmez)
import film as F
KES=[2.5,4.95,8.3,11.8,15.3,17.75,20.2,22,25.6,26.6,28.9,30.15,32.2,34.62,36.8,39.05,41.45,44.2,45.6,49.4,52.1,55.62,56.85]
for k in 'PT':
    a=None;son={}
    for i in range(int(58.4*30)):
        t=i/30;r=F.rol(k,t);v=dict(x=r['x'],y=r['y'],z=r['z'],yaw=r['yaw']/2,tilt=r['tilt']*2,lean=r['lean']*2,sq=r['sq']*2,elL=r['arms'][0],elR=r['arms'][1],kas=r['brow']*.3,ofke=r['browa']*.3)
        if a and not any(t-1/30<c<=t+1e-6 for c in KES):
            for q in v:
                d=max(abs(m-n) for m,n in zip(v[q],a[q])) if isinstance(v[q],tuple) else abs(v[q]-a[q])
                if d>(.28 if q in('x','yaw') else .2) and t-son.get(q,-9)>.3:print(k,'%.2f'%t,q,'%.2f'%d);son[q]=t
        a=v
