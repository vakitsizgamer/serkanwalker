# replik öncesi sessizlikler (sn): senaryodaki + eylem süreleri + elle ayarlanan esler → aralar.json
import json
G={};n=0;ek=0
for l in open('senaryo.txt'):
    l=l.strip()
    if not l or l[0]=='#':continue
    if l[0]=='+':ek=float(l[1:].split('|')[0]);continue
    n+=1;G[n]=ek+.35 if ek else .5;ek=0
json.dump(G,open('aralar.json','w'));json.dump(G,open('aralar_temel.json','w'))
print(n,round(sum(G.values()),1))
