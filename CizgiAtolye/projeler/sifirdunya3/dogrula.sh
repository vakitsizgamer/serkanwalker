#!/bin/bash
# derlenmiş sayfadaki betiği tek parça olarak sözdizimi denetiminden geçirir (çift tanım vb.)
python3 - <<'P'
import re;s=open('index.html').read();open('/tmp/_b.js','w').write('\n'.join(re.findall(r'<script[^>]*>([\s\S]*?)</script>',s)))
P
node --check /tmp/_b.js 2>&1 | cut -c1-300 | head -12
