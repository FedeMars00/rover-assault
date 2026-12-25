"""Genera fonts.css (e fonts-OFL.txt) nella radice del repo: i due caratteri del gioco, ridotti ai simboli che servono
e inclusi come data: URI. Nessuna richiesta a Google: vale per il sito, per l'artifact e per l'app iOS.
Uso (dopo `npm i` in /home/claude/tools, serve fonttools + brotli):  python3 tools/fonts/mkfonts.py
Rilanciarlo se un testo nuovo usa un carattere fuori da BASE o SYM."""
import base64,glob,io,os,re
from fontTools import subset
from fontTools.ttLib import TTFont
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
N=os.environ.get('FSRC','/home/claude/tools/node_modules/@fontsource')
BASE=[*range(0x20,0x7f),*range(0xa0,0x100),0x2013,0x2014,0x2018,0x2019,0x201c,0x201d,0x2022,0x2026,0x2039,0x203a]
SYM=[0x2190,0x2191,0x2192,0x2193,0x2212,0x25b6,0x2713,0x2715]
def sub(path,cps):
    f=TTFont(path);have=set(f.getBestCmap());use=[c for c in cps if c in have]
    if not use:return None,[]
    o=subset.Options();o.flavor='woff2';o.layout_features=['kern','liga','mark','mkmk','ccmp','locl'];o.hinting=False;o.notdef_outline=True
    s=subset.Subsetter(o);s.populate(unicodes=use);s.subset(f);b=io.BytesIO();f.flavor='woff2';f.save(b);return b.getvalue(),use
def ran(cs):
    o=[];cs=sorted(cs)
    for c in cs:
        if o and c==o[-1][1]+1:o[-1][1]=c
        else:o.append([c,c])
    return','.join('U+%X'%a if a==b else'U+%X-%X'%(a,b) for a,b in o)
def face(fam,w,st,data,ur=None):
    r='unicode-range:'+ran(ur)+';' if ur else ''
    return "@font-face{font-family:'%s';font-weight:%s;font-style:%s;font-display:swap;%ssrc:url(data:font/woff2;base64,%s) format('woff2')}"%(fam,w,st,r,base64.b64encode(data).decode())
out=['/* generato da tools/fonts/mkfonts.py: Chakra Petch e M PLUS Rounded 1c, licenza SIL OFL 1.1 (fonts-OFL.txt) */']
miss=set(SYM)
for st in('normal','italic'):
    d,u=sub(f'{N}/chakra-petch/files/chakra-petch-latin-700-{st}.woff2',BASE+SYM)
    out.append(face('Chakra Petch',700,st,d,u))
for w in(500,700,800):
    d,u=sub(f'{N}/m-plus-rounded-1c/files/m-plus-rounded-1c-latin-{w}-normal.woff2',BASE)
    out.append(face('M PLUS Rounded 1c',w,'normal',d,u));left=set(SYM)|set(BASE)-set(u)
    for f in sorted(glob.glob(f'{N}/m-plus-rounded-1c/files/m-plus-rounded-1c-*-{w}-normal.woff2')):
        if '-latin-%d-'%w in f:continue
        d,u=sub(f,sorted(left))
        if d:out.append(face('M PLUS Rounded 1c',w,'normal',d,u));left-=set(u)
    miss&=left
open(f'{R}/fonts.css','w').write('\n'.join(out)+'\n')
lic=[open(f'{N}/{k}/LICENSE').read().strip() for k in('chakra-petch','m-plus-rounded-1c')]
i=lic[0].index('This Font Software');open(f'{R}/fonts-OFL.txt','w').write(lic[0][:i].strip()+'\n\n'+lic[1][:lic[1].index('This Font Software')].strip()+'\n\n'+lic[0][i:]+'\n')
print('fonts.css',os.path.getsize(f'{R}/fonts.css'),'byte,',len(out)-1,'file; non trovati:',''.join(map(chr,sorted(miss))) or 'nessuno')
