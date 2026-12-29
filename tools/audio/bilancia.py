"""riporta ogni parte al peso che aveva nella versione con strumenti veri, approvata all'ascolto. python3 bilancia.py cartella_bil_vecchia cartella_bil_nuova -> bilancio.json (letto da song.py)"""
import json,sys,os,numpy as np
a,b=sys.argv[1:3];O={}
def med(x):
    x=[v for v in x.values() if v>-60];return 10*np.log10(np.mean([10**(v/10) for v in x])) if x else None
for f in sorted(os.listdir(b)):
    if not os.path.exists(f'{a}/{f}'):continue
    A,B=json.load(open(f'{a}/{f}')),json.load(open(f'{b}/{f}'));o={}
    for t in B:
        x,y=med(A.get(t,{})),med(B[t])
        if x is None or y is None:continue
        d=float(np.clip(x-y,-18,5))-(4 if t.startswith('chit') else 0)# le parti che erano chitarre stanno indietro (scelta utente, 8.4.0)
        if abs(d)>=.7:o[t]=round(d,1)
    O[f[:-5]]=o
json.dump(O,open('bilancio.json','w'),indent=0,ensure_ascii=False)
for k,v in O.items():print(k,v)
