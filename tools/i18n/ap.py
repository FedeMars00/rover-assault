import sys
def apply(path,pairs):
  s=open(path).read();bad=[]
  for p in pairs:
    o,n=p[0],p[1];cnt=p[2] if len(p)>2 else 1
    c=s.count(o)
    if c==0 or (cnt!=0 and c!=cnt):bad.append((c,o[:90]));continue
    s=s.replace(o,n)
  open(path,'w').write(s)
  for b in bad:print('NON APPLICATO',b)
  print(path,len(pairs)-len(bad),'/',len(pairs))
