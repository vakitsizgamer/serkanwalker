# Pofi / Pıtır orijinal rig'inden 2.5D dönüş katmanları: P_body/T_body (yüzsüz gövde), <ifade>_f (yalnız yüz), T_back (arka).
# Motor (cartoon-engine/engine/pofi.js) yüzü dönüş açısına göre küre üzerinde kaydırır. Rig koordinatı = piksel (clip 0..800 x -80..720)
import asyncio,os,json
from playwright.async_api import async_playwright
D=os.path.dirname(os.path.abspath(__file__));OUT=os.path.abspath(D+'/../../../cartoon-engine/episodes/komsu/sprites')
# eyes, lid, brow, tilt, mouth('flat','smile','open',('open',ap)), wide, sweat
P={'neutral':('open',.12,0,0,'flat',0,0),'shock':('open',0,-22,0,('o',1),1,0),'determined':('open',.38,14,-12,'flat',0,0),
   'confused':('open',.15,-6,14,'flat',0,0),'bored':('open',.52,6,0,'flat',0,0),'happy':('open',0,-8,0,'smile',0,0),
   'scared':('open',0,-18,8,('o',.45),1,1),'strain':('closed',0,10,-10,'flat',0,1),'bite':('open',0,-14,0,'flat',1,0),
   'sad':('open',.42,-4,16,'flat',0,0),'laugh':('open',0,-12,0,('o',.8),0,0),'excited':('open',0,-14,0,('o',.6),0,0)}
T={'excited':('open',0,-14,('o',.7),0),'determined':('open',.35,14,'flat',0),'happy':('open',0,-8,'smile',0),'scared':('open',0,-16,('o',.5),1),
   'shock':('open',0,-20,('o',1),1),'confused':('open',.18,6,'flat',0),'laugh':('open',0,-12,('o',.85),0),'neutral':('open',.1,0,'flat',0)}
LV=[('o0','flat'),('o1',('o',.3)),('o2',('o',.6)),('o3',('o',1))]
for n in ['neutral','happy','scared','determined','strain']:
  for k,m in LV: e=list(P[n]); e[4]=m; P[f'{n}_{k}']=tuple(e)
for n in ['excited','determined','shock','happy','scared','confused']:
  for k,m in LV: e=list(T[n]); e[3]=m; T[f'{n}_{k}']=tuple(e)
HIDE_JS="a=>{document.getElementById(a[0]).setAttribute('transform','translate(140 80)');a[1].forEach(q=>document.querySelectorAll(q).forEach(e=>e.style.display='none'))}"
SHOW_JS="a=>a.forEach(q=>document.querySelectorAll(q).forEach(e=>e.style.display=''))"
BACK_JS="b=>{document.getElementById('Tfront').style.display=b?'none':'';document.getElementById('Tback').style.display=b?'':'none'}"
async def main():
  async with async_playwright() as p:
    br=await p.chromium.launch(executable_path='/opt/pw-browsers/chromium');pg=await br.new_page(viewport={'width':1080,'height':1920})
    await pg.goto('file://'+D+'/index.html')
    await pg.evaluate("""()=>{render(1);document.body.style.background='transparent';document.documentElement.style.background='transparent';
     const st=document.getElementById('stage');[...st.children].forEach(e=>{if(e.tagName!=='defs'&&e.id!=='world')e.style.display='none'});
     const w=document.getElementById('world');w.setAttribute('transform','');[...w.children].forEach(e=>{if(e.id!=='stageChars')e.style.display='none'});
     ['bg','fxBack'].forEach(i=>{const e=document.getElementById(i);if(e)e.innerHTML=''});
     window.$$=id=>document.getElementById(id);window.sh=(id,v)=>{const e=$$(id);if(e)e.style.display=v?'':'none'};
     ['Pcoat','Psteth','Pmirror','shP','shT','ParmLo','ParmLi','ParmRo','ParmRi','PhandL','PhandR','PpupL','PpupR','TarmLo','TarmLi','TarmRo','TarmRi','ThandL','ThandR','Tpup'].forEach(i=>sh(i,0));
     document.querySelectorAll('#slotP .itm,#slotT .itm').forEach(e=>e.remove());}""")
    async def only(slot):
      await pg.evaluate("s=>{const sc=document.getElementById('stageChars');[...sc.children].forEach(e=>e.style.display=(e.id===s)?'':'none')}",slot)
    await only('slotP')
    PB=['#Ppofi > g[clip-path]:not(#PfaceClip)','#Ppofi > ellipse','#Ppofi > path:not([id])','#Phair']
    PF=['#PeyesOpen','#PeyesClosed','#PeyesHappy','#PbrowL','#PbrowR','#PmOpen','#PmSmile','#PmFlat','#Pdrool','#Psweat','#PfaceClip circle[fill="#FF8FA3"]']
    await pg.evaluate(HIDE_JS,["Ppofi",PF])
    await pg.screenshot(path=f'{OUT}/P_body.png',clip={'x':140,'y':0,'width':800,'height':800},omit_background=True)
    await pg.evaluate(SHOW_JS,PF)
    await pg.evaluate(HIDE_JS,["Ppofi",PB])
    for n,(eyes,lid,brow,tilt,m,wide,sw) in P.items():
      await pg.evaluate("""a=>{const [eyes,lid,brow,tilt,m,wide,sw]=a;$$('Ppofi').setAttribute('transform','translate(140 80)');
       sh('PeyesOpen',eyes==='open');sh('PeyesClosed',eyes==='closed');sh('PeyesHappy',0);
       const es=wide?1.12:1;$$('PeyeL').setAttribute('transform',`translate(340 360) scale(${es}) translate(-340 -360)`);$$('PeyeR').setAttribute('transform',`translate(460 352) scale(${es}) translate(-460 -352)`);
       const lh=(id,v,top,full)=>{const h=v*full;$$(id).setAttribute('height',h);$$(id+'l').setAttribute('y1',top+h);$$(id+'l').setAttribute('y2',top+h);$$(id+'l').style.display=v>.02?'':'none'};
       lh('PlidL',lid,294,130);lh('PlidR',lid,280,144);
       $$('PbrowL').setAttribute('transform',`translate(0 ${brow}) rotate(${tilt} 332 268)`);$$('PbrowR').setAttribute('transform',`translate(0 ${brow}) rotate(${-tilt} 466 246)`);
       const o=Array.isArray(m);sh('PmOpen',o);sh('PmSmile',!o&&m==='smile');sh('PmFlat',!o&&m==='flat');
       if(o){const ap=m[1],ry=8+44*ap,rx=34+12*ap;$$('PmoE').setAttribute('rx',rx);$$('PmoE').setAttribute('ry',ry);$$('PmoE').setAttribute('cy',500+ry*.25);$$('PmoT').setAttribute('rx',rx*.55);$$('PmoT').setAttribute('ry',Math.max(3,ry*.35));$$('PmoT').setAttribute('cy',500+ry*.8)}
       sh('Psweat',sw);sh('Pdrool',0);}""",[eyes,lid,brow,tilt,m,wide,sw])
      await pg.screenshot(path=f'{OUT}/P_{n}_f.png',clip={'x':140,'y':0,'width':800,'height':800},omit_background=True)
    await only('slotT')
    TB=['#Tfront > g[clip-path]:not(#TfaceClip)','#Tfront > ellipse','#Tfront > path:not([id])','#TantL','#TantR']
    TF=['#TeyeO','#TeyeC','#TeyeH','#TbrowL','#TbrowR','#TmOpen','#TmSmile','#TmFlat','#TmSad','#Ttear','#Tshades','#Tcrumb','#TfaceClip circle[fill="#FF5F8F"]','#TantL','#TantR']
    await pg.evaluate(HIDE_JS,["pitir",TF])
    await pg.screenshot(path=f'{OUT}/T_body.png',clip={'x':140,'y':0,'width':800,'height':800},omit_background=True)
    await pg.evaluate(BACK_JS,True)
    await pg.screenshot(path=f'{OUT}/T_back.png',clip={'x':140,'y':0,'width':800,'height':800},omit_background=True)
    await pg.evaluate(BACK_JS,False)
    await pg.evaluate(SHOW_JS,TF)
    await pg.evaluate(HIDE_JS,["pitir",TB])
    for n,(eyes,lid,brow,m,wide) in T.items():
      await pg.evaluate("""a=>{const [eyes,lid,brow,m,wide]=a;$$('pitir').setAttribute('transform','translate(140 80)');sh('Tfront',1);sh('Tback',0);
       sh('TeyeO',1);sh('TeyeC',0);sh('TeyeH',0);$$('TeyeS').setAttribute('transform',wide?'translate(400 395) scale(1.1) translate(-400 -395)':'');
       {const h=lid*176;$$('Tlid').setAttribute('height',h);$$('Tlidl').setAttribute('y1',306+h);$$('Tlidl').setAttribute('y2',306+h);$$('Tlidl').style.display=lid>.02?'':'none'}
       $$('TbrowL').setAttribute('transform',`translate(0 ${brow*.6}) rotate(${brow<0?12:(brow>0?-10:0)} 353 290)`);$$('TbrowR').setAttribute('transform',`translate(0 ${brow*.6}) rotate(${brow<0?-12:(brow>0?10:0)} 447 288)`);
       const o=Array.isArray(m);sh('TmOpen',o);sh('TmSmile',!o&&m==='smile');sh('TmFlat',!o&&m==='flat');sh('TmSad',0);
       if(o){const ao=m[1],ry=8+38*ao,rx=30+10*ao,cy=540+ry*.2;$$('TmE').setAttribute('rx',rx);$$('TmE').setAttribute('ry',ry);$$('TmE').setAttribute('cy',cy);$$('TmClipE').setAttribute('rx',rx-4);$$('TmClipE').setAttribute('ry',ry-4);$$('TmClipE').setAttribute('cy',cy);$$('TmT').setAttribute('cy',cy+ry*.7);$$('TmT').setAttribute('rx',rx*.55);$$('TmT').setAttribute('ry',Math.max(3,ry*.35));$$('Tteeth').setAttribute('y',cy-ry)}
       sh('Ttear',0);sh('Tcrumb',0);$$('TantL').setAttribute('transform','rotate(-4 345 268)');$$('TantR').setAttribute('transform','rotate(4 455 268)');}""",[eyes,lid,brow,m,wide])
      await pg.screenshot(path=f'{OUT}/T_{n}_f.png',clip={'x':140,'y':0,'width':800,'height':800},omit_background=True)
    await br.close()
asyncio.run(main())
