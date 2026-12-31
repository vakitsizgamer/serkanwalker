import sys,json,os
SRC=os.path.join(os.path.dirname(os.path.abspath(__file__)),'src');sys.path.insert(0,SRC)
PROJ=os.path.abspath(sys.argv[1]);SCN=[a for a in sys.argv[2:] if a[0]!='+'];POST=[a[1:] for a in sys.argv[2:] if a[0]=='+']  # +dosya: dir.js'den sonra

from dog import defs as ddefs,rig as drig
def R(f):
    for p in (os.path.join(PROJ,'src',f),os.path.join(SRC,f),os.path.join(PROJ,f)):
        if os.path.exists(p):return open(p).read()
    raise FileNotFoundError(f)
# KALICI: sahne USTA verisi yazıyorsa fizik + usta katmanı otomatik (eski projeler etkilenmez)
if any('const USTA=' in R(f) for f in SCN):POST=[f for f in ('matter.js','usta.js') if f not in POST]+POST
# KALICI KADRO (31 Aralık 2026, kullanıcı: "karakteri unutup siliyorsun"): Hoppo Dayı, yeni Dino, Mırmır 2 ve Fıstık 2 her YENİ projeye
# kendiliğinden girer; b.sh içinde yazmak gerekmez. eski_projeler.txt içindekiler ilk çizildikleri hâlle kalır.
KADRO=['hoppo.js','dino.js','kedi.js','fistik.js'];_M=os.path.dirname(os.path.abspath(__file__))
if os.path.basename(PROJ) not in open(os.path.join(_M,'eski_projeler.txt')).read().split():
    _ilk=[f for f in POST if f in('matter.js','usta.js')];POST=_ilk+KADRO+[f for f in POST if f not in _ilk+KADRO]
try:  # onaylı karakter dosyası değişmiş/silinmişse her derlemede uyar
    sys.path.insert(0,os.path.dirname(_M));import karakter_muhur;karakter_muhur.derleme_uyari(PROJ)
except Exception as e:print('UYARI: karakter mührü okunamadı:',e,file=sys.stderr)
DEFS='''<defs>
<clipPath id="Pbclip"><path d="M400 200 C 540 195, 620 300, 615 430 C 610 570, 520 640, 400 640 C 270 640, 185 565, 188 430 C 190 300, 270 205, 400 200 Z"/></clipPath>
<clipPath id="PceL"><ellipse cx="340" cy="360" rx="43" ry="55"/></clipPath>
<clipPath id="PceR"><ellipse cx="460" cy="352" rx="47" ry="61"/></clipPath>
<clipPath id="Tbclip"><path d="M400 250 C 535 250, 612 340, 612 450 C 612 570, 520 640, 400 640 C 280 640, 188 570, 188 450 C 188 340, 265 250, 400 250 Z"/></clipPath>
<clipPath id="TceC"><ellipse cx="400" cy="395" rx="72" ry="80"/></clipPath>
<clipPath id="TmC"><ellipse id="TmClipE" cx="400" cy="540" rx="40" ry="20"/></clipPath>
<clipPath id="catHeadClip"><circle cx="0" cy="0" r="80"/></clipPath>
<clipPath id="binC"><rect x="-76" y="80" width="152" height="50" rx="14"/></clipPath>
<radialGradient id="catG" cx=".4" cy=".3" r=".75"><stop offset="0" stop-color="#D3D8E2"/><stop offset=".7" stop-color="#AEB5C4"/><stop offset="1" stop-color="#959CAE"/></radialGradient>
<linearGradient id="goldG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE58A"/><stop offset="1" stop-color="#E0A31E"/></linearGradient>
<radialGradient id="shadowG"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<pattern id="wallStripe" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill="#FFF1DC"/><rect width="60" height="120" fill="#FFE6C8"/><circle cx="90" cy="30" r="6" fill="#FFD3A6"/><circle cx="90" cy="90" r="6" fill="#FFD3A6"/></pattern>
<linearGradient id="wallShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9A27A" stop-opacity=".35"/><stop offset=".55" stop-color="#C9A27A" stop-opacity="0"/><stop offset="1" stop-color="#8A5A35" stop-opacity=".18"/></linearGradient>
<linearGradient id="floorG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9A066"/><stop offset=".4" stop-color="#C98C52"/><stop offset="1" stop-color="#A86E3C"/></linearGradient>
<linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B2C8C"/><stop offset=".45" stop-color="#3D8FF0"/><stop offset=".85" stop-color="#8FD3FF"/><stop offset="1" stop-color="#D6F1FF"/></linearGradient><linearGradient id="grassG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CCF6B"/><stop offset="1" stop-color="#4FAF4A"/></linearGradient><linearGradient id="seaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E8BD0"/><stop offset="1" stop-color="#5FD0E0"/></linearGradient><linearGradient id="sandG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F9E3A8"/><stop offset="1" stop-color="#E9C27C"/></linearGradient><linearGradient id="waveG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A9BE0"/><stop offset="1" stop-color="#0D4E96"/></linearGradient>
<linearGradient id="rbTopG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#DCE2EA"/></linearGradient>
<linearGradient id="rbWallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A6070"/><stop offset="1" stop-color="#2E323C"/></linearGradient>
<radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1a0d00" stop-opacity=".35"/></radialGradient>
'''+ddefs()+'''<linearGradient id="holeG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC46B"/><stop offset="1" stop-color="#7A4A20"/></linearGradient><filter id="blurM" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="28"/></filter><filter id="glowF" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><clipPath id="clP"><rect id="clPr" x="-3000" y="-3000" width="8000" height="5000"/></clipPath><clipPath id="clT"><rect id="clTr" x="-3000" y="-3000" width="8000" height="5000"/></clipPath><clipPath id="clB"><rect id="clBr" x="-3000" y="-3000" width="8000" height="5000"/></clipPath><clipPath id="clD"><rect id="clDr" x="-3000" y="-3000" width="8000" height="5000"/></clipPath></defs>'''
HANDSP='<g id="PhF"><circle id="PhandL" r="26" fill="#3EC7B6" stroke="#1B1B1F" stroke-width="9"/><circle id="PhandR" r="26" fill="#3EC7B6" stroke="#1B1B1F" stroke-width="9"/></g>'
HANDST='<g id="ThF"><circle id="ThandL" r="21" fill="#FF9EC4" stroke="#1B1B1F" stroke-width="8"/><circle id="ThandR" r="21" fill="#FF9EC4" stroke="#1B1B1F" stroke-width="8"/></g>'
DEFX="""<linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1C2240"/><stop offset=".6" stop-color="#3B4570"/><stop offset="1" stop-color="#5A5F86"/></linearGradient>
<linearGradient id="winG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3C4" stop-opacity=".7"/><stop offset="1" stop-color="#FF9A3D" stop-opacity=".2"/></linearGradient>
<radialGradient id="shopG" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#FFF6D6" stop-opacity=".9"/><stop offset="1" stop-color="#FFB052" stop-opacity=".1"/></radialGradient>
<linearGradient id="coneG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".85"/><stop offset="1" stop-color="#FFC76B" stop-opacity="0"/></linearGradient>
<radialGradient id="haloG"><stop offset="0" stop-color="#FFE7A0" stop-opacity=".9"/><stop offset=".4" stop-color="#FFC76B" stop-opacity=".35"/><stop offset="1" stop-color="#FFC76B" stop-opacity="0"/></radialGradient>
<linearGradient id="spillG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD98A" stop-opacity=".7"/><stop offset="1" stop-color="#FFB052" stop-opacity="0"/></linearGradient>
<linearGradient id="pudG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8FA4D6" stop-opacity="0"/><stop offset=".5" stop-color="#FFE7A0" stop-opacity=".55"/><stop offset="1" stop-color="#8FA4D6" stop-opacity="0"/></linearGradient>
<radialGradient id="vigG" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#05060F" stop-opacity=".65"/></radialGradient>
<filter id="rimF" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow id="rimW" dx="7" dy="-5" stdDeviation="3" flood-color="#FFD98A" flood-opacity=".3"/><feDropShadow dx="-6" dy="6" stdDeviation="5" flood-color="#141A33" flood-opacity=".45"/></filter>
<linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E3656"/><stop offset="1" stop-color="#4C5A80"/></linearGradient><linearGradient id="floorG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A5A3C"/><stop offset="1" stop-color="#4A2E20"/></linearGradient><linearGradient id="nightG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A2148"/><stop offset="1" stop-color="#3B4A86"/></linearGradient><linearGradient id="moonG" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FC4FF" stop-opacity=".7"/><stop offset="1" stop-color="#9FC4FF" stop-opacity="0"/></linearGradient><linearGradient id="wallDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9C8"/><stop offset="1" stop-color="#FFDDB0"/></linearGradient><linearGradient id="daySky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5BB8F5"/><stop offset="1" stop-color="#BFE9FF"/></linearGradient><linearGradient id="sunG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6C8" stop-opacity=".9"/><stop offset="1" stop-color="#FFF6C8" stop-opacity="0"/></linearGradient><clipPath id="winClip"><rect id="winClipR" x="600" y="470" width="360" height="490"/></clipPath><clipPath id="scrClip"><rect x="70" y="330" width="940" height="700"/></clipPath><linearGradient id="copG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4F7FC"/><stop offset="1" stop-color="#AEB9CF"/></linearGradient><clipPath id="cClip"><rect id="cClipR" x="-3000" y="-2000" width="8000" height="4000"/></clipPath><filter id="softB"><feGaussianBlur stdDeviation="6"/></filter>"""
body=f"""<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>{os.path.basename(PROJ)}</title>
<style>html,body{{margin:0;background:#000}}svg{{display:block}}text{{font-family:'DejaVu Sans',sans-serif;font-weight:bold}}</style></head><body>
<svg id="stage" width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">
{DEFS.replace('</defs>',DEFX+'</defs>')}
<g id="L2"></g><g id="LT"></g>
<g id="LS" style="mix-blend-mode:screen" filter="url(#softB)"></g>
<g id="world"><g id="stageChars">
<g id="slotC">{R('cat.svg')}</g><g id="slotN"></g><g id="slotB"></g>
<g id="slotD"><ellipse id="shD" cx="0" cy="0" rx="90" ry="14" fill="#0A0C18" opacity=".45"/>{drig()}</g>
<g id="slotT"><ellipse id="shT" cx="0" cy="0" rx="140" ry="20" fill="#0A0C18" opacity=".45"/><g id="ThB"></g>
{R('pitir.svg')}
{HANDST}</g>
<g id="slotP"><ellipse id="shP" cx="0" cy="0" rx="170" ry="22" fill="#0A0C18" opacity=".45"/><g id="PhB"></g>
{R('pofi.svg')}
{HANDSP}<path id="mound" fill="none"/></g>
</g><g id="PR"></g><g id="fx"></g><g id="stageFront"></g></g>
<g id="FG"></g><g id="SCRV"></g>
<rect width="1080" height="1920" fill="url(#vigG)" opacity=".35"/>
<g id="ttl"></g><g id="cap"><rect id="capBox" rx="30" fill="#14121E" fill-opacity=".8"/><rect id="capPill" rx="18" height="40"/><text id="capName" font-size="26" fill="#1B1B1F" text-anchor="middle"></text><text id="capA" x="540" font-size="50" fill="#FFFFFF" text-anchor="middle"></text><text id="capB" x="540" font-size="50" fill="#FFFFFF" text-anchor="middle"></text></g>
<rect id="fade" width="1080" height="1920" fill="#000" opacity="0"/>
</svg>
<script>
const DATA={open(os.path.join(PROJ,'data.json')).read()};
{R('turn.js')}
{R('generic.js')}
{R('motion.js')}
{R('handguard.js')}
{R('lib3d.js')}
{R('visemes.js')}
{''.join(R(x)+chr(10) for x in SCN)}
{R('dir.js')}
{''.join(R(x)+chr(10) for x in POST)}
setupPofiTurn();setupPitirTurn();setupDog();setupCat();render(0);
</script></body></html>"""
if any('const YATAY' in R(f) for f in SCN):   # uzun video: 1920x1080
    body=body.replace('width="1080" height="1920" viewBox="0 0 1080 1920"','width="1920" height="1080" viewBox="-420 840 1920 1080"').replace('<rect width="1080" height="1920" fill="url(#vigG)" opacity=".35"/>','<rect x="-420" y="840" width="1920" height="1080" fill="url(#vigG)" opacity=".22"/>').replace('<rect id="fade" width="1080" height="1920"','<rect id="fade" x="-420" y="840" width="1920" height="1080"')
open(os.path.join(PROJ,'index.html'),'w').write(body)
