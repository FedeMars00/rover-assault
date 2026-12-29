import re,os,hashlib
g=open('game.js').read()
def put(tag,content):
    global g
    a='/*%s*/'%tag;b='/*%s_END*/'%tag
    i=g.index(a)+len(a);j=g.index(b)
    g=g[:i]+'\n'+content.strip()+'\n'+g[j:]
for pre,fn in [('IC','src/src_icons.js'),('PN','src/src_planets.js'),('SK','src/src_sky.js'),('FR','src/src_full.js'),('AX','src/src_arsenal.js'),('BX','src/src_bestiary.js'),('AR','src/src_arena.js'),('MK','src/src_merchant.js'),('MD','src/src_models.js'),('FL','src/src_feel.js'),('GN','src/src_guns.js'),('VX','src/src_shots.js'),('RD','src/src_read.js'),('NM','src/src_numen.js'),('RM','src/src_rover_m.js'),('RB','src/src_rover.js'),('CS','src/src_casino.js'),('IT','src/src_itemod.js'),('CP','src/src_goal.js'),('ED','src/src_edge.js'),('RU','src/src_rust.js'),('ZR','src/src_zmod.js'),('WM','src/src_worlds.js'),('ST','src/src_story.js'),('DP','src/src_depart.js'),('LG','src/src_lang.js'),('RG','src/src_rogue.js'),('RX','src/src_items.js'),('BK','src/src_base.js'),('TF','src/src_forms.js'),('PI','src/src_relics.js'),('SY','src/src_style.js'),('PT','src/src_path.js'),('TM','src/src_storm.js'),('FO','src/src_foes.js'),('GU','src/src_guard.js'),('SB','src/src_sign.js'),('FM','src/src_fame.js'),('FE','src/src_ferrox.js'),('CD','src/src_caldera.js'),('DL','src/src_dilago.js'),('CN','src/src_candore.js'),('NV','src/src_nivalis.js'),('VR','src/src_viridia.js'),('PY','src/src_pyros.js'),('UM','src/src_umbra.js')]:
    if not os.path.exists(fn):continue
    s=open(fn).read();d,c=s.split('//@@CODE')
    put(pre+'_DATA',d.replace('//@@DATA',''));put(pre+'_CODE',c)
open('game.js','w').write(g)
print('built')

# spagnolo: es.js (testi + battute di Zarko), caricato solo da chi sceglie quella lingua
import json
es=json.load(open('src/es.json',encoding='utf-8'));zk=open('src/es_zarko.js',encoding='utf-8').read();zk=zk[zk.index('*/')+2:].strip()
open('es.js','w',encoding='utf-8').write('/* generato da build.py: src/es.json e src/es_zarko.js */\nwindow.RA_ES={s:'+json.dumps(es,ensure_ascii=False,separators=(',',':'))+',zk:'+zk+'};\n')
# Cache bust: same version in preload and script tags, based on Git blob content.
# The origin and localStorage keys remain unchanged.
h=open('index.html',encoding='utf-8').read()
for fn in ('game.js','audio.js','three.min.js','fonts.css'):
    data=open(fn,'rb').read()
    v=hashlib.sha1(b'blob '+str(len(data)).encode()+b'\0'+data).hexdigest()[:12]
    h,n=re.subn(r'((?:src|href)=")'+re.escape(fn)+r'(?:\?v=[^"]*)?(")',lambda m:m[1]+fn+'?v='+v+m[2],h)
    if n!=2:raise RuntimeError('Expected preload and script for '+fn)
data=open('es.js','rb').read()
h,n=re.subn(r'RA_ESU="es\.js\?v=[^"]*"',lambda m:'RA_ESU="es.js?v='+hashlib.sha1(data).hexdigest()[:12]+'"',h)
if n!=1:raise RuntimeError('RA_ESU')
open('index.html','w',encoding='utf-8').write(h)
# service worker: file per l'avvio senza rete (firme di index.html) e nome della cache, diverso a ogni versione. es.js si salva al primo uso
core=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./apple-touch-icon.png']+['./'+re.search(re.escape(fn)+r'\?v=\w+',h)[0] for fn in ('three.min.js','audio.js','game.js','fonts.css')]+['./icone.png?v='+re.search(r"PXV='(\w+)'",g)[1]]
v=hashlib.sha1(b''.join(open(fn,'rb').read() for fn in ('index.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png','icone.png'))).hexdigest()[:12]
w,n=re.subn(r"const V='[^']*',CORE=\[[^\]]*\];",lambda m:"const V='"+v+"',CORE="+json.dumps(core)+';',open('sw.js',encoding='utf-8').read())
if n!=1:raise RuntimeError('sw.js')
# suoni: gli indirizzi con la firma stanno in audio.js (li scrive tools/audio/impacchetta.py). Qui si controlla che i file siano quelli e si aggiorna l'elenco di sw.js
aud=json.loads(re.search(r'"p":(\{"[^{}]*\.mp3[^{}]*\})',open('audio.js',encoding='utf-8').read())[1])
for u in aud.values():
    fn,v=u.split('?v=')
    if hashlib.sha1(open(fn,'rb').read()).hexdigest()[:12]!=v:raise RuntimeError('suoni diversi dall\'indice: rifare tools/audio/impacchetta.py '+fn)
sub=[k for k in ('c','base','l','z') if k in aud];aud=['./'+aud[k] for k in sub+[k for k in aud if k not in sub]]
w,n=re.subn(r"const AUD=\[[^\]]*\],SUB=\d+;",lambda m:'const AUD='+json.dumps(aud)+',SUB='+str(len(sub))+';',w)
if n!=1:raise RuntimeError('sw.js AUD')
open('sw.js','w',encoding='utf-8').write(w)
print('asset versions updated')
