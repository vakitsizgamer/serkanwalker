# kompozisyon (kapak.py içinden exec edilir)
for n,w in (('noel',455),('pitir',350),('pitir3',286),('pofi3',330)):kes(n,w)
kes('cuval',430,6)
def ham_(n,w):# kontursuz (ışıklı) figür
    i=Image.open(f'{D}/_h_{n}.png').convert('RGBA');i=i.crop(i.getbbox());i=i.resize((w*2,round(i.height*w*2/i.width)),Image.LANCZOS);i.save(f'{D}/_{n}.png');IM[n]=(i.width/2,i.height/2,0)
ham_('kutu',640)
VIN='<div style="inset:0;background:radial-gradient(circle at 50% 60%,rgba(20,8,60,0) 46%,rgba(20,8,60,.62) 100%)"></div>'
def fon(n,ex=''):return f'<img src="{n}.png" style="left:-26px;top:-14px;width:1332px;filter:blur(3.5px) saturate(1.1) brightness(.9);{ex}">'
GL='<linearGradient id="hz" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFF0A0" stop-opacity=".95"/><stop offset="1" stop-color="#FFD34A" stop-opacity="0"/></linearGradient><radialGradient id="gl"><stop offset="0" stop-color="#FFF6B8" stop-opacity=".95"/><stop offset=".45" stop-color="#FFD34A" stop-opacity=".5"/><stop offset="1" stop-color="#FFB020" stop-opacity="0"/></radialGradient>'
A=CSS+f'''{fon('_bg1')}{VIN}
<svg width="1280" height="720">{G}{GL}<g fill="#1a1040" opacity=".38"><ellipse cx="250" cy="696" rx="190" ry="18"/><ellipse cx="650" cy="640" rx="240" ry="20"/><ellipse cx="1070" cy="656" rx="150" ry="16"/></g>{isin(640,420,22,'#FFE27A',.16)}<ellipse cx="640" cy="470" rx="470" ry="330" fill="url(#gl)"/></svg>
{koy('kutu',318,206,0)}
<svg width="1280" height="720" style="mix-blend-mode:screen">{GL}<path d="M500 424 L392 150 H900 L806 424Z" fill="url(#hz)" opacity=".8"/><ellipse cx="650" cy="408" rx="230" ry="96" fill="url(#gl)"/><ellipse cx="650" cy="414" rx="150" ry="34" fill="url(#gl)"/></svg>
{koy('noel',14,212,-3)}{koy('pitir',900,318,5)}
<svg width="1280" height="720">{G}{yazi('SAKIN AÇMA!',640,178,176,'url(#sari)',-2,'',3,'middle')}</svg>'''
B2=CSS+f'''<img src="_kizak.png" style="left:0;top:0;width:1280px">
<svg width="1280" height="720">{G}{yazi('FREN',1030,124,118,'#fff',3,'',2,'middle')}{yazi('NEREDE?',1012,236,118,'url(#sari)',3,'',2,'middle')}</svg>'''
C3=CSS+f'''{fon('_bg3','filter:blur(3px) brightness(.6) saturate(1.5) hue-rotate(-22deg);')}{VIN}
<svg width="1280" height="720">{G}{GL}<g fill="#120a36" opacity=".45"><ellipse cx="206" cy="690" rx="140" ry="14"/><ellipse cx="520" cy="694" rx="120" ry="13"/><ellipse cx="936" cy="698" rx="230" ry="18"/></g>{isin(935,300,20,'#FFE27A',.14)}<ellipse cx="905" cy="310" rx="330" ry="250" fill="url(#gl)" opacity=".6"/></svg>
{koy('cuval',724,176,4)}
{koy('pitir3',372,378,4)}{koy('pofi3',28,300,-3)}
<svg width="1280" height="720">{G}{yazi('ÇUVALDA',50,150,136,'#fff',-3,'',2)}{yazi('NE VAR?',50,282,136,'url(#sari)',-3,'',2)}</svg>'''
