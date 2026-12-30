# kompozisyon (kapak.py içinden exec edilir)
for n,w in (('pofi',330),('pitir',300),('pitir2',300),('pofi3',470),('pitir3',290),('parca',150),('parca2',150),('bidik',250)):kes(n,w)
kes('dev',980,6);kes('dev2',560)
def ham_(n,w):# kontursuz (ışıklı) figür
    i=Image.open(f'{D}/_h_{n}.png').convert('RGBA');i=i.crop(i.getbbox());i=i.resize((w*2,round(i.height*w*2/i.width)),Image.LANCZOS);i.save(f'{D}/_{n}.png');IM[n]=(i.width/2,i.height/2,0)
ham_('kalp',620)
KAR=lambda c1='#FFFFFF',c2='#D8E6FA':f'<path d="M-20 612 Q300 566 640 610 T1300 588 V740 H-20Z" fill="{c1}" stroke="#1B1B1F" stroke-width="9"/><path d="M-20 664 Q300 628 640 664 T1300 644 V740 H-20Z" fill="{c2}"/>'
def ev(x,w,h,c,c2,y=612):# karlı ev silueti
    return f'<g stroke="#1B1B1F" stroke-width="7" stroke-linejoin="round"><path d="M{x} {y+20} V{y-h} H{x+w} V{y+20}Z" fill="{c}"/><path d="M{x-14} {y-h} L{x+w/2} {y-h-w*.42:.0f} L{x+w+14} {y-h}Z" fill="{c2}"/></g><path d="M{x-4} {y-h-10} L{x+w/2} {y-h-w*.42+6:.0f} L{x+w+4} {y-h-10}" fill="none" stroke="#fff" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/>'+''.join(f'<rect x="{x+w*f-13:.0f}" y="{y-h+22}" width="26" height="36" rx="12" fill="#FFE27A" stroke="#1B1B1F" stroke-width="5"/>' for f in (.28,.72))
def sayac(x,y,fs,t='00:59:59',rot=0):# kırmızı-altın sayaç
    W=[fs*.36 if c==':' else fs*.72 for c in t];T=sum(W);q=x-T/2;h='';g=''
    for c,w in zip(t,W):
        a=f'x="{q+w/2:.0f}" y="{y}" font-family="LG" font-size="{fs}" text-anchor="middle"';g+=f'<text {a} dy="8" fill="#4A0A1C" stroke="#4A0A1C" stroke-width="{fs*.3:.0f}" stroke-linejoin="round">{c}</text>';h+=f'<text {a} fill="url(#sari)" class="on">{c}</text>';q+=w
    return f'<g transform="rotate({rot} {x} {y})"><g stroke="#fff" stroke-width="{fs*.08:.0f}">{g}</g>{g}{h}</g>'
VIN='<div style="inset:0;background:radial-gradient(circle at 50% 50%,rgba(8,10,46,0) 52%,rgba(8,10,46,.55) 100%)"></div>'
A=CSS+f'''<div style="inset:0;background:linear-gradient(#1f7fe6 0,#49b4fb 55%,#c9ecff 100%)"></div><img src="_gok1.png" style="left:0;top:0;width:1280px">
<svg width="1280" height="720">{G}<ellipse cx="640" cy="196" rx="620" ry="210" fill="url(#isik)" opacity=".85"/>{isin(640,190,20,'#fff',.14)}{ev(36,150,170,'#F29AB4','#7C4FC0')}{ev(196,130,120,'#8FD0C0','#C9434F')}{ev(958,130,120,'#F2B27A','#4F63C4')}{ev(1098,150,176,'#A7D98B','#C9434F')}{KAR()}<g fill="#1a2a6a" opacity=".3"><ellipse cx="452" cy="682" rx="130" ry="13"/><ellipse cx="838" cy="686" rx="140" ry="14"/></g></svg>
{koy('parca2',70,300,-24)}{koy('parca',1068,262,22)}
{koy('pitir',300,396,-3)}{koy('pofi',676,358,3)}
<svg width="1280" height="720">{G}{sayac(640,206,196)}{yazi('SON 1 SAAT!',640,338,104,'#fff',-2,'',3,'middle')}</svg>'''
B2=CSS+f'''<div style="inset:0;background:radial-gradient(circle at 70% 40%,#ffd9a0 0,#ff8f8f 22%,#a44fc8 52%,#2c1a78 84%,#140a46 100%)"></div>
<svg width="1280" height="720">{G}{isin(890,250,22,'#fff',.13)}</svg>
{koy('dev',300,-20,0)}
<svg width="1280" height="720">{ev(14,150,150,'#F29AB4','#7C4FC0',640)}{ev(1130,150,150,'#8FD0C0','#C9434F',640)}{KAR()}<g fill="#1a2a6a" opacity=".32"><ellipse cx="292" cy="694" rx="134" ry="13"/></g></svg>
{koy('pitir2',140,430,-4)}
<svg width="1280" height="720">{G}{yazi('KIM',44,176,144,'#fff',-3,'ti',2)}{yazi('BU DEV?',44,326,134,'url(#sari)',-3,'ti',2)}</svg>'''
C3=CSS+f'''<div style="inset:0;background:radial-gradient(circle at 66% 52%,#4fd2d8 0,#23879e 30%,#174a78 62%,#0e1c4c 100%)"></div><img src="_gok3.png" style="left:0;top:0;width:1280px;opacity:.9">
<svg width="1280" height="720">{G}{isin(872,400,20,'#FFE27A',.24)}<path d="M-20 610 H1300 V740 H-20Z" fill="#3E7F95" stroke="#1B1B1F" stroke-width="9"/><path d="M-20 666 H1300 M150 610 L110 666 M430 610 L410 666 M720 610 V666 M1010 610 L1030 666 M1230 610 L1270 666" stroke="#1E4C66" stroke-width="7" fill="none"/>
<g stroke="#1B1B1F" stroke-width="9" stroke-linejoin="round"><path d="M794 700 L812 560 H932 L950 700Z" fill="#5E9FB2"/><rect x="776" y="528" width="192" height="42" rx="10" fill="#FFC83A"/></g><g fill="#06142e" opacity=".4"><ellipse cx="462" cy="660" rx="160" ry="15"/><ellipse cx="1112" cy="688" rx="104" ry="13"/></g></svg>
{koy('kalp',562,116,0)}
{koy('pofi3',262,272,0)}
{koy('pitir3',962,398,4,'transform:scaleX(-1) rotate(-4deg);')}
<svg width="1280" height="720">{G}{yazi('SAKIN DOKUNMA!',640,176,150,'url(#sari)',-2,'',2,'middle')}</svg>'''
