# modifiche sicure ai file (le righe sono lunghissime): ogni testo da cambiare deve comparire UNA volta sola, altrimenti si ferma senza scrivere
# uso: import sys;sys.path.insert(0,'tools');from ed import ed,cut
def ed(p,L):
    s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(p,s.count(a),a[:120]);s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
def cut(p,a,b,new):
    """sostituisce da a (compreso) a b (escluso)"""
    s=open(p,encoding='utf-8').read();assert s.count(a)==1,(a[:120],s.count(a));i=s.index(a);j=s.index(b,i);open(p,'w',encoding='utf-8').write(s[:i]+new+s[j:])
