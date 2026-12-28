# kompozisyon (kapak.py içinden exec edilir)
for n,w in (('bidik',392),('bidik3',284),('pitir',430),('oteki',400),('anahtar',96)):
    if n=='oteki':# öteki Pıtır: yalnız pembeler mora döner, göz akı ve kontur kalır
        import colorsys
        i=Image.open(f'{D}/_h_oteki.png').convert('RGBA');a=np.array(i);h=np.array(i.convert('RGB').convert('HSV')).astype(float);m=(h[...,1]>30)&(h[...,2]>90)
        h[...,0][m]=194;h[...,1][m]=np.clip(h[...,1][m]*1.55,0,215);h[...,2][m]*=.74;a[...,:3]=np.array(Image.fromarray(h.astype(np.uint8),'HSV').convert('RGB'));Image.fromarray(a).save(f'{D}/_h_oteki2.png');n='oteki2'
    kes(n,w)
def kesG(n,w,ol=5):# koyu mor el/dev: beyaz kontur
    kes(n,w,ol)
kesG('el',560);kesG('dev',760)
ZM=lambda c1,c2:f'<path d="M-20 596 Q300 552 640 598 T1300 572 V740 H-20Z" fill="{c1}" stroke="#1B1B1F" stroke-width="9"/><path d="M-20 648 Q300 610 640 650 T1300 628 V740 H-20Z" fill="{c2}"/>'
W3,Y3=486,58;EL1=(380,590)
def elde(x,y,r=19):return f'<svg width="1280" height="720"><circle cx="{x}" cy="{y}" r="{r}" fill="#B68CF2" stroke="#1B1B1F" stroke-width="7"/></svg>'
A=CSS+f'''<div style="inset:0;background:radial-gradient(circle at 30% 60%,#ffe98a 0,#ffb03a 22%,#ff6f7a 46%,#7a2f9e 74%,#1f0d4a 100%)"></div>
<svg width="1280" height="720">{G}{isin(390,470,20,'#fff',.14)}</svg>
{koy('dev',640,214,0)}
<svg width="1280" height="720">{ZM('#6A4CA6','#4C3388')}<g fill="#140a36" opacity=".45"><ellipse cx="306" cy="692" rx="170" ry="15"/></g></svg>
{koy('el',742,-250,20)}
{koy('bidik',84,286,-4)}{koy('anahtar',424,282,33)}{elde(*EL1)}
<svg width="1280" height="720">{G}<g transform="translate(46 226) rotate(-3)"><rect x="-8" y="-8" width="{W3+16}" height="{Y3+16}" rx="24" fill="#fff"/><rect width="{W3}" height="{Y3}" rx="18" fill="#15112e"/><rect x="8" y="8" width="{W3-16}" height="{Y3-16}" rx="12" fill="#2FBF5B"/><rect x="18" y="13" width="{W3-36}" height="9" rx="4" fill="#fff" opacity=".5"/><text x="{W3/2}" y="43" font-family="LG" font-size="37" letter-spacing="2" text-anchor="middle" fill="#fff" stroke="#15112e" stroke-width="7" paint-order="stroke">CAN 9900/9900</text></g>
{yazi('SEVIYE 99!',44,184,146,'url(#sari)',-3,'ti',2)}</svg>'''
B2=CSS+f'''<div style="inset:0;background:radial-gradient(circle at 28% 58%,#ffe58a 0,#ff9e6b 34%,#e2507e 70%,#8a2b6e 100%)"></div>
<svg width="1280" height="720">{G}{isin(320,430,18,'#fff',.14)}<defs><radialGradient id="kr" cx="970" cy="430" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#7a35c8"/><stop offset=".55" stop-color="#33126e"/><stop offset="1" stop-color="#0d0630"/></radialGradient><clipPath id="sg"><path d="M690 -20 L610 170 L700 300 L600 470 L680 590 L620 740 H1300 V-20Z"/></clipPath></defs>
<path d="M690 -20 L610 170 L700 300 L600 470 L680 590 L620 740 H1300 V-20Z" fill="url(#kr)"/><g clip-path="url(#sg)">{isin(970,430,18,'#c79bff',.13)}</g></svg>
<svg width="1280" height="720"><g fill="#1a0a3a" opacity=".42"><ellipse cx="318" cy="676" rx="190" ry="17"/><ellipse cx="954" cy="676" rx="190" ry="17"/></g><path d="M690 -20 L610 170 L700 300 L600 470 L680 590 L620 740" fill="none" stroke="#1B1B1F" stroke-width="30" stroke-linejoin="round"/><path d="M690 -20 L610 170 L700 300 L600 470 L680 590 L620 740" fill="none" stroke="#fff" stroke-width="14" stroke-linejoin="round"/></svg>
{koy('pitir',100,290,-4)}{koy('oteki2',758,248,4,'filter:drop-shadow(0 0 24px rgba(199,120,255,.9));')}<svg width="1280" height="720"><circle cx="860" cy="484" r="34" fill="#A02BE0" stroke="#1B1B1F" stroke-width="6"/><circle cx="860" cy="486" r="17" fill="#12081f"/><circle cx="849" cy="473" r="8" fill="#fff"/></svg>
<svg width="1280" height="720">{G}{yazi('HANGI',46,176,140,'#fff',-3,'ti',2)}{yazi('PITIR?',738,176,150,'url(#sari)',3,'',2)}</svg>'''
def cz(x,y,k,n):# beşli çetele
    r=''
    for i in range(n):
        gx=x+(i%9)*k*1.32;gy=y+(i//9)*k*1.38
        r+=''.join(f'<path d="M{gx+j*k*.24:.0f} {gy:.0f} l{(j%2)*4-2} {k:.0f}"/>' for j in range(4))+f'<path d="M{gx-k*.14:.0f} {gy+k*.8:.0f} L{gx+k*.88:.0f} {gy+k*.2:.0f}"/>'
    return f'<g fill="none" stroke="#F2EBDD" stroke-width="8" stroke-linecap="round">{r}</g>'
C3=CSS+f'''<div style="inset:0;background:linear-gradient(#2a1868 0,#5a3aa6 60%,#7a4fc0 100%)"></div>
<svg width="1280" height="720">{G}<g transform="rotate(1.5 900 330)"><rect x="560" y="22" width="690" height="560" rx="16" fill="#B4703F" stroke="#1B1B1F" stroke-width="10"/><rect x="590" y="52" width="630" height="500" rx="8" fill="#2B2350" stroke="#1B1B1F" stroke-width="8"/>{cz(620,84,50,54)}</g>{ZM('#6A4CA6','#4C3388')}<circle cx="330" cy="560" r="330" fill="url(#isik)" opacity=".75"/><g fill="#140a36" opacity=".5"><ellipse cx="420" cy="692" rx="150" ry="15"/></g><rect width="1280" height="720" fill="url(#kar)"/></svg>
<svg width="1280" height="720"><g transform="translate(148 642)" stroke="#1B1B1F" stroke-width="7" stroke-linejoin="round"><path d="M-62 0 Q-78 -70 -30 -104 Q-28 -66 -8 -62 Q-22 -128 28 -164 Q22 -110 48 -86 Q58 -70 56 -92 Q90 -48 62 0Z" fill="#FF8A2E"/><path d="M-30 0 Q-34 -44 -4 -66 Q0 -34 18 -30 Q26 -46 24 -56 Q46 -28 34 0Z" fill="#FFE27A" stroke="none"/><path d="M-86 8 L76 -8 M-76 -10 L86 10" stroke-width="30" stroke-linecap="round"/><path d="M-86 8 L76 -8 M-76 -10 L86 10" stroke="#A8693C" stroke-width="17" stroke-linecap="round"/></g></svg>
{koy('bidik3',268,286,-3)}
<svg width="1280" height="720">{G}<g transform="translate(944 560) rotate(-4)"><rect x="-236" y="-84" width="472" height="172" rx="22" fill="#fff"/><rect x="-222" y="-70" width="444" height="144" rx="14" fill="#A3173A" stroke="#1B1B1F" stroke-width="7"/><text x="0" y="-18" font-family="LG" font-size="42" letter-spacing="2" text-anchor="middle" fill="#ffd0d8">GEÇ KALDI</text></g><g transform="translate(944 560) rotate(-4)">{yazi('5 DAKIKA',0,54,68,'#fff',0,'ti',2,'middle')}</g>{yazi('1000 GECE!',40,190,158,'url(#sari)',-3,'',2)}</svg>'''
