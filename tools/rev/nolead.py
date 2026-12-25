# Regola dell'utente: nessuna melodia principale. Fallisce se in audio.js torna una partitura solista, un suo esecutore o un interruttore.
import re,sys,os
r=os.environ.get('SRC','/home/claude/rover-assault');bad=[]
for f in ['audio.js','game.js','index.html']:
    t=open(f'{r}/{f}',encoding='utf-8').read()
    for k in [r'\bb?lead\s*[:=]',r'\bMEL\(',r'\bPM\(',r'NOLEAD',r'\._?lab\(',r'\bMOT\b',r'\b(?:MI|UMI)\.(?:lead|synlead|wail|ocar|flute|clar|whistle|marimba|voice|theremin)\(']:
        for m in re.finditer(k,t):bad.append((f,t.count('\n',0,m.start())+1,m.group()))
print('nolead','ok' if not bad else bad);sys.exit(bool(bad))
