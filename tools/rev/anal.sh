# vittorie, danni per tappa, morti e durata dei boss su N corse del bot: bash anal.sh N pianeti... (es. anal.sh 40 0); max 2 pianeti insieme
export REPO=/home/claude/dev UL=1 RV=telaio,rottame,brace; N=$1; shift; cd /home/claude/rev
i=0; for P in "$@"; do PL=$P timeout 900 python3 ptsim.py $N > /tmp/a$P.txt 2>&1 & while [ $(jobs -rp | wc -l) -ge 2 ]; do wait -n; done; done; wait
python3 - "$@" <<'PY'
import re,sys
from collections import defaultdict as D
for P in sys.argv[1:]:
  loss=D(list);die=D(int);W=n=0;dur=[];nb=[];T=[];it=[]
  for l in open(f'/tmp/a{P}.txt'):
    if l.startswith('PAGEERR') or 'BLOCCO' in l:print(l[:300])
    if '[' in l and 'pv' in l:
      S=re.findall(r'\[(\d+)pv (\d+)ogg\] > (\w+) (\d+)s(?: \(boss (\d+)s\))?',l);b=0
      for i,s in enumerate(S):
        k=s[2]
        if k=='boss':b+=1;k+=str(b);dur.append((k,int(s[4] or 0)))
        nxt=int(S[i+1][0]) if i+1<len(S) else None
        if nxt is None:last=k;li=int(s[1])
        else:loss[k].append(int(s[0])-nxt)
      n+=1
    m=re.search(r'RUN (OVER|WON) (\d+)',l)
    if m:
      T.append(int(m[2]))
      if m[1]=='WON':W+=1;it.append(li)
      else:die[last]+=1
  av=lambda x:round(sum(x)/len(x)) if x else '-'
  print('PL',P,'vinte',W,'/',n,'durata',av(T),'| perdita media',{k:av(v) for k,v in loss.items()},'| morti',dict(die),'| boss s',{k:av([d for q,d in dur if q==k]) for k in('boss1','boss2','boss3')},'ogg fine',av(it))
PY
