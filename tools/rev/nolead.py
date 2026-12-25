# Regola dell'utente: nessuna melodia principale. Fallisce se in audio.js torna una partitura solista, un suo esecutore o un interruttore.
import re,sys,os
r=os.environ.get('SRC','/home/claude/rover-assault');bad=[]
for f in ['audio.js','game.js','index.html']:
    t=open(f'{r}/{f}',encoding='utf-8').read()
    for k in [r'\bb?lead\s*[:=]',r'\bMEL\(',r'\bPM\(',r'NOLEAD',r'\._?lab\(',r'\bMOT\b',r'\b(?:MI|UMI)\.(?:lead|synlead|wail|ocar|flute|clar|whistle|marimba|voice|theremin)\(']:
        for m in re.finditer(k,t):bad.append((f,t.count('\n',0,m.start())+1,m.group()))
# e, dalla 3.14.2, nessuno strumento sopra al basso che cambia nota: arpeggi e campanelle si sentono come una melodia (nolead.js)
import subprocess
p=subprocess.run(['node',os.path.join(os.path.dirname(os.path.abspath(__file__)),'nolead.js'),f'{r}/audio.js'],capture_output=True,text=True)
if p.returncode:bad.append(p.stdout+p.stderr[-600:])
print('nolead','ok' if not bad else '\n'.join(map(str,bad)));sys.exit(bool(bad))
