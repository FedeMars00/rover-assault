import sys,re
sys.path.insert(0,'/home/claude/tools')
# uso: ctx.py file da a [larghezza]  -> per ogni testo candidato, il codice intorno
src=open(sys.argv[1]).read();a,b=int(sys.argv[2]),int(sys.argv[3]);W=int(sys.argv[4]) if len(sys.argv)>4 else 110
exec(open('/home/claude/tools/strs.py').read().split('src=open')[0])
lines=src.split('\n');starts=[0]
for l in lines:starts.append(starts[-1]+len(l)+1)
it=None
def cand(t):
  if not re.search(r'[A-Za-zàèéìòù]{2,}',t):return False
  if re.search(r'(uniform|varying|#include|gl_|vec[234]|rgba\(|scaleX|translate\(|px |querySelector|data-|^\.|^#|=>|\bvar\(|calc\(|cubic-bezier|\$t\()',t):return False
  if re.match(r'^[\w\-\.]+$',t) and not (t[0].isupper() and len(t)>2) and not re.search('[àèéìòù]',t):return False
  return True
i=0;n=len(src);seen=set()
for ln,s in lits(src):
  if ln<a or ln>b:continue
  t=re.sub(r'<[^>]+>','',s[1:-1])
  if not cand(t):continue
  pos=src.find(s,starts[ln-1])
  print(f'{ln}: …'+src[max(starts[ln-1],pos-W):pos+len(s)+40].replace('\n',' ')[:W+len(s)+40])
