# quante combinazioni e trasformazioni si vedono in una corsa (estrazioni simulate): python3 odds.py [peso RGCW]
import re,random,sys
R='/home/claude/rover-assault/src/'
s=open(R+'src_rogue.js').read()+open(R+'src_items.js').read();f=open(R+'src_forms.js').read()
C=re.findall(r"\{a:'(\w+)',b:'(\w+)',n",s)
W={m[0]:float(m[2]) for m in re.findall(r"^ (\w+):\{(a:\d+,)?f:'\w'(?:,mh:[\d.]+)?,col:\w+,w:([\d.]+)",s,re.M)}
AC=set(re.findall(r"^ (\w+):\{a:\d+",s,re.M))
FA={i:m[0] for m in re.findall(r"^ (\w+):\{c:.*?L:\[(.*?)\]",f,re.M|re.S) for i in re.findall(r"'(\w+)'",m[1])}
def run(n,k,smart,actcombo):
  h=[];ac=None
  def aff(x):
    H=h+([ac] if actcombo and ac else [])
    return k if any(x==a and b in H or x==b and a in H for a,b in C) else 1
  for _ in range(n):
    pool=[i for i in W if W[i]>0 and i not in h and i!=ac];o=[]
    for _ in range(3):
      w=[W[i]*aff(i) for i in pool];c=random.choices(pool,w)[0];o.append(c);pool.remove(c)
    p=next((i for i in o if smart and aff(i)>1),o[0])
    if p in AC:ac=p
    else:h.append(p)
  H=set(h+([ac] if actcombo and ac else []));fam={}
  for i in H:fam[FA[i]]=fam.get(FA[i],0)+1
  return sum(a in H and b in H for a,b in C),any(v>=3 for v in fam.values())
for k in map(float,sys.argv[1:] or ['1.35']):
  for n in(5,7,9):
    for sm in(0,1):
      r=[run(n,k,sm,1) for _ in range(3000)]
      print(f"peso {k} oggetti {n} {'sceglie le combo' if sm else 'a caso':17} combo medie {sum(a for a,_ in r)/3000:.2f}, corse con almeno una {sum(a>0 for a,_ in r)/30:.0f}%, trasformazione {sum(b for _,b in r)/30:.0f}%")
