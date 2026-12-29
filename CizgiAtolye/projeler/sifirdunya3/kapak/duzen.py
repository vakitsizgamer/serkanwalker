# kompozisyon (kapak.py içinden exec edilir)
for n,w in (('pitir',350),('pitir2',270),('oteki',398),('pofi',430),('terlik',350)):kes(n,w)
kes('el',470);kes('sask',560);kes('agla',800)
ZM=lambda c1,c2:f'<path d="M-20 596 Q300 552 640 598 T1300 572 V740 H-20Z" fill="{c1}" stroke="#1B1B1F" stroke-width="9"/><path d="M-20 648 Q300 610 640 650 T1300 628 V740 H-20Z" fill="{c2}"/>'
def golge(n,x,y,dip,skx=38,sy=-.44,op=.62):# yere öne düşen gerçek gölge
    w,h,q=IM[n];return f'<img src="_{n}.png" style="left:{x-q}px;top:{y-q}px;width:{w}px;transform-origin:50% {dip}px;transform:skewX({skx}deg) scaleY({sy});filter:brightness(0) opacity({op})">'
DM=lambda x,y,s:f'<g transform="translate({x} {y}) scale({s})"><path d="M0 -46 Q40 12 0 38 Q-40 12 0 -46Z" fill="#6FD0FF" stroke="#1B1B1F" stroke-width="8"/><path d="M-12 8 Q-12 20 -2 24" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>'
YD=lambda x,y,r,c:'<path d="M'+' L'.join(f'{x+math.cos(i*math.pi/9-1.57)*(r if i%2==0 else r*.6):.0f} {y+math.sin(i*math.pi/9-1.57)*(r if i%2==0 else r*.6):.0f}' for i in range(18))+f'Z" fill="{c}" stroke="#1B1B1F" stroke-width="8" stroke-linejoin="round"/>'
F1=(566,556)
A=CSS+f'''<div style="inset:0;background:radial-gradient(circle at 50% 46%,#c9f6ff 0,#55c9f5 34%,#2b7fe0 68%,#23389c 100%)"></div>
<svg width="1280" height="720">{G}{isin(640,360,22,'#fff',.2)}<path d="M-10 470 H1290 V730 H-10Z" fill="#FFE3A6" stroke="#1B1B1F" stroke-width="9"/><g stroke="#EFC57C" stroke-width="7" fill="none"><path d="M-10 540 H1290 M-10 626 H1290 M150 470 L70 720 M420 470 L380 720 M700 470 V720 M980 470 L1020 720 M1210 470 L1300 720"/></g></svg>
{golge('pitir',120,196,366)}
<svg width="1280" height="720"><g transform="translate(952 536) skewX(38) scale(1 .42)"><path d="M-172 40 Q-196 176 -140 260 Q-84 330 6 330 Q104 328 152 256 Q204 170 172 40Z M-78 316 L-118 400 M64 322 L98 404" fill="#fff" fill-opacity=".5" stroke="#E0243F" stroke-width="15" stroke-dasharray="34 22" stroke-linecap="round"/></g></svg>
{koy('pitir',120,196,-3)}{koy('oteki',758,204,2)}
<svg width="1280" height="720">{G}<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M600 388 Q612 560 806 620" stroke="#1B1B1F" stroke-width="42"/><path d="M746 650 L816 622 L776 560" stroke="#1B1B1F" stroke-width="42"/><path d="M600 388 Q612 560 806 620" stroke="#fff" stroke-width="27"/><path d="M746 650 L816 622 L776 560" stroke="#fff" stroke-width="27"/><path d="M600 388 Q612 560 806 620" stroke="#FF3B52" stroke-width="17"/><path d="M746 650 L816 622 L776 560" stroke="#FF3B52" stroke-width="17"/></g>
{yazi('?',1030,668,108,'#fff',6,'',2)}{yazi('GÖLGESI YOK!',170,172,152,'url(#sari)',-2,'ti',2)}</svg>'''
B2=CSS+f'''<div style="inset:0;background:radial-gradient(circle at 72% 44%,#ff9bd0 0,#c44fb8 30%,#5a2aa0 62%,#1b0d4c 100%)"></div>
<svg width="1280" height="720">{G}{isin(930,320,22,'#fff',.12)}</svg>
{koy('agla',556,76,0)}
<svg width="1280" height="720">{ZM('#6A4CA6','#4C3388')}<g fill="#140a36" opacity=".45"><ellipse cx="326" cy="680" rx="128" ry="14"/></g>{DM(866,470,1.25)}{DM(1050,506,1.5)}{DM(852,612,.95)}</svg>
{koy('pitir2',196,380,-4)}
<svg width="1280" height="720">{G}{yazi('DEV',44,156,146,'#fff',-3,'',2)}{yazi('AĞLIYOR!',44,330,152,'url(#sari)',-3,'',2)}</svg>'''
C3=CSS+f'''<div style="inset:0;background:radial-gradient(circle at 44% 52%,#fff2a0 0,#ffc53a 26%,#ff7a2f 56%,#c42a4e 84%,#7a1a50 100%)"></div>
<svg width="1280" height="720">{G}{isin(560,370,22,'#fff',.2)}</svg>
{koy('sask',800,212,0)}
<svg width="1280" height="720">{ZM('#E8743A','#C9542C')}<g fill="#4a0f1c" opacity=".45"><ellipse cx="276" cy="670" rx="172" ry="17"/></g>{YD(802,356,132,'#fff')}{YD(802,356,92,'#FFE05A')}</svg>
{koy('terlik',430,246,-25)}{koy('pofi',80,300,-3)}
<svg width="1280" height="720">{G}<g transform="translate(930 610) rotate(-3)"><rect x="-256" y="-70" width="512" height="144" rx="24" fill="#fff"/><rect x="-242" y="-56" width="484" height="116" rx="16" fill="#1d1a52" stroke="#1B1B1F" stroke-width="7"/><text x="0" y="-12" font-family="LG" font-size="37" letter-spacing="2" text-anchor="middle" fill="#9BE8FF">NADİRLİK</text></g><g transform="translate(930 610) rotate(-3)">{yazi('EFSANEVI',0,46,62,'url(#sari)',0,'ti',2,'middle')}</g>{yazi('ANNE TERLIĞI!',150,168,138,'url(#sari)',-1,'ti',2)}</svg>'''
