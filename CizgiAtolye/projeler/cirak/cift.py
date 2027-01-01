# index.html içindeki üst düzey ad çakışmaları: node ile tek tek dener
import re,subprocess,sys
h=open('index.html',encoding='utf-8').read();S=re.findall(r'<script>(.*?)</script>',h,re.S);open('/tmp/_cift.js','w').write('\n'.join(S))
r=subprocess.run(['node','--check','/tmp/_cift.js'],capture_output=True,text=True).stderr
for l in r.split('\n'):
    if 'SyntaxError' in l:print(l)
