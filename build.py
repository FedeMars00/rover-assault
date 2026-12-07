import re,os
g=open('game.js').read()
def put(tag,content):
    global g
    a='/*%s*/'%tag;b='/*%s_END*/'%tag
    i=g.index(a)+len(a);j=g.index(b)
    g=g[:i]+'\n'+content.strip()+'\n'+g[j:]
for pre,fn in [('AX','src/src_arsenal.js'),('BX','src/src_bestiary.js'),('AR','src/src_arena.js'),('MK','src/src_merchant.js'),('LG','src/src_lang.js')]:
    if not os.path.exists(fn):continue
    s=open(fn).read();d,c=s.split('//@@CODE')
    put(pre+'_DATA',d.replace('//@@DATA',''));put(pre+'_CODE',c)
open('game.js','w').write(g)
print('built')
