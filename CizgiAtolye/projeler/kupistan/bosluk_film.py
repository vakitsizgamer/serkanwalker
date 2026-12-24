# filmdeki gercek kameralardan + rastgele yakin acilardan bosluk testi: python3 bosluk_film.py 6,7,8 [adim sn] ; gercek delik 0 olmali
import sys,json,random,math,time
from playwright.sync_api import sync_playwright
import functools,threading,os
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
D=os.path.dirname(os.path.abspath(__file__))
class Q(SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
sv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=D));threading.Thread(target=sv.serve_forever,daemon=True).start()
JS='''async()=>{const {T}=await import('/src/ortak.js'),{R}=await import('/src/motor.js');let kam=null;const o=R.render.bind(R);R.render=(s,c)=>{if(c.isPerspectiveCamera)kam=c;if(!window.SUS)o(s,c)};
const mor=new T.MeshBasicMaterial({color:0xff00ff,side:T.BackSide,fog:false,toneMapped:false}),on=new T.MeshBasicMaterial({color:0x003300,side:T.FrontSide,fog:false,toneMapped:false});
window.DEL=(t,dev,w,h)=>{window.SUS=1;const s=sec(t);s.ciz(t);window.SUS=0;const c=kam.clone();c.position.copy(kam.position);c.quaternion.copy(kam.quaternion);if(dev){c.rotateY(dev[0]);c.rotateX(dev[1]);c.position.y+=dev[2]}c.updateMatrixWorld(true);R.setSize(w,h,false);
const Y=new T.Scene();Y.background=new T.Color(0);let n=0;s.S.updateMatrixWorld(true);s.S.traverse(m=>{if(m.isMesh&&m.userData.blok){let v=true,p=m;while(p){if(!p.visible)v=false;p=p.parent}if(!v)return;for(const M of [mor,on]){const q=new T.Mesh(m.geometry,M);q.matrixAutoUpdate=false;q.matrix.copy(m.matrixWorld);Y.add(q)}n++}});const a=R.shadowMap.enabled,tm=R.toneMapping;R.shadowMap.enabled=false;R.toneMapping=0;R.setRenderTarget(null);o(Y,c);R.shadowMap.enabled=a;R.toneMapping=tm;
const gl=R.getContext(),W=gl.drawingBufferWidth,H=gl.drawingBufferHeight,b=new Uint8Array(W*H*4);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,b);let k=0,d=0,x=0,y=0;for(let i=0;i<b.length;i+=4){if(b[i]>200&&b[i+2]>200){k++;x+=(i/4)%W;y+=(i/4/W)|0}else if(b[i+1]>8)d++}return [k,d/(W*H),n,k?[+(x/k/W).toFixed(2),+(1-y/k/H).toFixed(2)]:0]};window.KIR=t=>{const s=sec(t);let n=0;s.S.traverse(m=>{if(m.isMesh&&m.userData.blok&&!m.userData.kr){m.userData.kr=1;const I=m.geometry.index;for(let i=0;i<I.count;i+=6)if((i/6)%30===0){for(let k=0;k<6;k++)I.array[i+k]=0;n++}I.needsUpdate=true}});return n};return 1}'''
kir=len(sys.argv)>3
adim=float(sys.argv[2]) if len(sys.argv)>2 else 1.5;r=random.Random(3)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for k in map(int,sys.argv[1].split(',')):
        g=b.new_page(viewport={'width':640,'height':360});g.on('pageerror',lambda e:print('HATA',str(e)[:300]));g.goto(f'http://127.0.0.1:{sv.server_port}/film.html?k={k}&w=640&h=360');g.wait_for_function('window.hazir===true',timeout=90000);g.evaluate(JS);S=g.evaluate('SINIR');t=S[k-1]+.2;say=isa=ger=0;dol=0;T0=time.time()
        while t<S[k]-.05:
            if kir:g.evaluate('t=>KIR(t)',t)
            for dev in (None,[r.uniform(-1.6,1.6),r.uniform(-.5,.3),r.choice([0,2,5])]):
                n,d,m,y=g.evaluate('([t,d])=>DEL(t,d,480,270)',[t,dev]);say+=1;dol=max(dol,m)
                if n:
                    isa+=1;n2,_,_,y=g.evaluate('([t,d])=>DEL(t,d,1920,1080)',[t,dev]);x=n2>=n*8 and n2>60;ger+=x
                    if x or n>40:print(f'  k{k} t={t:.1f} {"film" if not dev else "rastgele "+str([round(v,2) for v in dev])} {n}->{n2} px yer {y}','DELIK' if x else 'kenar',flush=True)
            t+=adim
        print(f'bolum {k}: {say} aci, isaretli {isa}, gercek delik {ger}, blok parcasi {dol}, {time.time()-T0:.0f} sn',flush=True);g.close()
    b.close()
