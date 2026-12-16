# Fıstık / Mırmır / Dino rig'lerinden şeffaf PNG poz görselleri (Pip&Grim canvas motoru için)
import asyncio,os
from playwright.async_api import async_playwright
D=os.path.dirname(os.path.abspath(__file__));OUT=os.path.abspath(D+'/../../../cartoon-engine/episodes/limonata/sprites')
DOG={'dog_n':dict(eyes='open',mouth='w'),'dog_sq':dict(eyes='closed',mouth='O',earL=-35,earR=35),'dog_o':dict(eyes='open',mouth='O',earL=-35,earR=35),
     'dog_happy':dict(eyes='happy',mouth='open'),'dog_pant':dict(eyes='open',mouth='pant'),'dog_side':dict(eyes='open',mouth='w',yaw=.55)}
CAT={'cat_sleep':dict(eyes='closed',lid=0),'cat_open':dict(eyes='open',lid=.1),'cat_annoy':dict(eyes='open',lid=.5),'cat_meow':dict(eyes='open',lid=.3,mouth='meow'),'cat_paw':dict(eyes='open',lid=.55,paw=True),'cat_wide':dict(eyes='open',lid=0,mouth='open')}
DINO={'dino_n':dict(mouth='smile',eyes='open',arm=10),'dino_open':dict(mouth='open',eyes='open',arm=-90),'dino_happy':dict(mouth='open',eyes='happy',arm=-125),'dino_look':dict(mouth='smile',eyes='open',arm=10,look=[-8,0])}
for b in ['dog_n','dog_o','dog_pant']:
  for k,px in [('L',-11),('R',11)]: DOG[b+'_'+k]=dict(DOG[b],pup=[px,-4])
for b in ['cat_open','cat_annoy','cat_wide','cat_meow']:
  for k,lx in [('L',-22),('R',22)]: CAT[b+'_'+k]=dict(CAT[b],look=[lx,4])
DINO={}
async def main():
  async with async_playwright() as p:
    br=await p.chromium.launch(executable_path='/opt/pw-browsers/chromium');pg=await br.new_page(viewport={'width':1080,'height':1920})
    await pg.goto('file://'+D+'/index.html')
    await pg.evaluate("""()=>{render(1);document.body.style.background='transparent';document.documentElement.style.background='transparent';
     const st=document.getElementById('stage');[...st.children].forEach(e=>{if(e.tagName!=='defs'&&e.id!=='world')e.style.display='none'});
     const w=document.getElementById('world');w.setAttribute('transform','');[...w.children].forEach(e=>{if(e.id!=='stageChars')e.style.display='none'});
     ['bg','fxBack'].forEach(i=>document.getElementById(i).innerHTML='');}""")
    async def only(slot):
      await pg.evaluate("s=>{const sc=document.getElementById('stageChars');[...sc.children].forEach(e=>e.style.display=(e.id===s)?'':'none')}",slot)
    await only('slotD')
    for n,o in DOG.items():
      d=dict(S=1.3,px=540,py=900,rot=0,sy=1,yaw=0,tail=20,earL=0,earR=0,pup=[0,-4],ps=1);d.update(o);d['pup']=o.get('pup',[0,-4])
      await pg.evaluate("d=>{drawDog(d);document.getElementById('shD').style.display='none';document.querySelectorAll('#slotD .itm').forEach(e=>e.remove())}",d)
      await pg.locator('#dog').screenshot(path=f'{OUT}/{n}.png',omit_background=True)
    await only('slotC')
    for n,o in CAT.items():
      c=dict(x=540,y=1100,sc=2.2,pose='loaf',yaw=0,tilt=0,eyes='closed',look=[0,4],mouth='w',tail=10,crown=False,lid=0,sy=1,paw=False);c.update(o)
      await pg.evaluate("c=>{drawCat(1,c);const z=document.getElementById('zzz');if(z)z.style.display='none'}",c)
      await pg.locator('#cat').screenshot(path=f'{OUT}/{n}.png',omit_background=True)
    await only('slotN')
    for n,o in DINO.items():
      s=dict(look=[0,2],flash=False,tail=10,rot=0);s.update(o)
      await pg.evaluate("s=>{document.getElementById('slotN').innerHTML=`<g id='dn' transform='translate(540 1100) scale(2.4)'>${dinoSVG(s)}</g>`}",s)
      await pg.locator('#dn').screenshot(path=f'{OUT}/{n}.png',omit_background=True)
    await br.close()
asyncio.run(main())
