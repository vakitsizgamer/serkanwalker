# yere basma denetimi: karakter/zombi bir eşyanın içinde mi, havada mı, derinlik sırası ters mi (0.2 sn adım)
from playwright.sync_api import sync_playwright
JS='''()=>{const R=[];const HB={PA:135,PH:170,T:120,D:60,N:70};const kay=(t,k)=>{const q=R.find(r=>r.k===k&&t-r.b<.5);if(q)q.b=t;else R.push({k,a:t,b:t})};
const ES=t=>t<t2?[['masa',-530,-38,250],...(t<TOP?[['dolap',DLX(t)-115,DLX(t)+115,236]]:[]),['saksi',1500,1650,130]]:t<t3?[-430,130,1130].map(x=>['masa',x-150,x+150,248]):t<t4?[['kepce',400,720,240],...[-480,-280,-80,120,1000,1200].map(x=>['makine',x-90,x+90,262])]:t<t5?[['saksi',805,895,250],['saksi',1415,1545,190]]:t<t6?[['kurabiye',870,1310,240]]:t<t7?[['havuz',-60,240,276]]:t<t8?[]:t<t9?[]:t<t10?[['koltuk',-1500,2600,240]]:t<t11?[['sehpa',1010,1230,248]]:t<t12?[['konsol',-150,780,258],['heli',820,1100,208]]:t<tR?[['ev',-650,-40,240],['heli',780,1240,215]]:t<tRs?[]:t<tF?[['ev',-650,-40,240],['heli',780,1240,215]]:[];
const ZM=BN.zm;let zl=[];BN.zm=(x,a,s,t,i,o)=>{zl.push([x,a,s]);return ZM(x,a,s,t,i,o)};
for(let t=0;t<D;t+=.2){const s=SHN(t),z=cam(t),hf=960/z.z,l=z.x-hf,r=z.x+hf,E=ES(t),ids=['PA','PH','T','D','N'].filter(i=>vis_(i,t));
 for(const i of ids){const w=track(i,t),g=GOL(i,t);if(w.x+HB[i]<l||w.x-HB[i]>r)continue;const d=g==='y'?w.y:g;if(g===null)continue;
  if(d>322)kay(t,i+' DUVARDA '+Math.round(d));if(w.y-d>25)kay(t,i+' HAVADA');
  for(const [n,a,b,c] of E){const o=Math.min(b,w.x+HB[i])-Math.max(a,w.x-HB[i]);if(d>c-20&&o>25)kay(t,i+' '+n+' İÇİNDE')}}
 zl=[];SCENE.room(t);for(const [x,a,k] of zl){if(k<.8||a<0||x+100<l||x-100>r)continue;if(a>322&&t>t2)kay(t,'ZOMBİ DUVARDA');for(const [n,p,q,c] of E){const o=Math.min(q,x+90*k)-Math.max(p,x-90*k);if(a>c-5&&o>25)kay(t,'ZOMBİ '+n+' İÇİNDE')}}
}
BN.zm=ZM;return R.filter(r=>r.b-r.a>=.2||/DUV|İÇ/.test(r.k)).map(r=>{let n=0;L.forEach((l,j)=>{if(l.s<=r.a)n=j+1});return r.k+' '+r.a.toFixed(1)+'-'+r.b.toFixed(1)+' (satır '+n+')'})}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1920,'height':1080});g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/onikikat/index.html');print('\n'.join(g.evaluate(JS)));b.close()
