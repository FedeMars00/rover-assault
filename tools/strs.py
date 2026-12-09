import re,sys
# estrae i letterali stringa che sembrano testo per l'utente
def lits(src):
  out=[];i=0;n=len(src)
  while i<n:
    c=src[i]
    if c=='/' and i+1<n and src[i+1]=='*':
      j=src.find('*/',i+2);i=j+2 if j>0 else n;continue
    if c=='/' and i+1<n and src[i+1]=='/' and (i==0 or src[i-1] in '\n \t;{}'):
      j=src.find('\n',i);i=j if j>0 else n;continue
    if c in "'\"`":
      q=c;j=i+1;depth=0
      while j<n:
        if src[j]=='\\':j+=2;continue
        if q=='`' and src[j]=='$' and src[j+1]=='{':depth+=1;j+=2;continue
        if q=='`' and depth and src[j]=='}':depth-=1;j+=1;continue
        if src[j]==q and not depth:break
        j+=1
      out.append((src.count('\n',0,i)+1,src[i:j+1]));i=j+1;continue
    i+=1
  return out
src=open(sys.argv[1]).read()
it=re.compile(r"[a-zàèéìòù]{3,}\s+[a-zàèéìòù]{2,}|[A-ZÀÈÉÌÒÙ]{4,}",re.I)
n=0
for ln,s in lits(src):
  body=s[1:-1]
  if len(body)<3:continue
  t=re.sub(r'<[^>]+>','',body)
  if not re.search(r'[A-Za-zàèéìòù]{2,}',t):continue
  if re.search(r'(uniform|varying|#include|gl_|vec[234]|rgba\(|scaleX|translate\(|px |querySelector|data-|^\.|^#|=>|\bvar\(|calc\()',t):continue
  if re.match(r'^[\w\-\.]+$',t) and not (t[0].isupper() and len(t)>2 and not re.search(r'[A-Z].*[A-Z][a-z]',t[1:])) and not re.search('[àèéìòù]',t):continue
  if re.match(r'^[a-z]+( [a-z]+)*$',t) and len(t.split())>1 and all(len(w)<12 for w in t.split()) and re.search(r'\b(click|pointerdown|keydown|touch|on|off|hidden|in|go)\b',t):continue
  n+=1
  if len(sys.argv)>2:print(ln,t[:140].replace('\n',' '))
print('totale',n)
