"""Mette effetti e musica in suoni/*.mp3 (piccoli mp3 in fila) e scrive l'indice SU in audio.js. python3 impacchetta.py <cartella del gioco>"""
import sys,os,json,subprocess,hashlib,re,numpy as np,soundfile as sf
from concurrent.futures import ThreadPoolExecutor
from dsp import *
D=sys.argv[1] if len(sys.argv)>1 else '/home/claude/rover-assault';FR=32000;CA='/home/claude/aud/cache/mp3/';os.makedirs(CA,exist_ok=True)
NOMI={'c':'comune','z':'zarko','s':'storia','l':'luoghi','p0':'robigo','p1':'manes','p2':'persona','p3':'favilla','p4':'augura','base':'base'}
def mp3(x,kbps):
    """x a 44100 -> mp3 a 32000. La stessa onda si comprime una volta sola"""
    y=sg.resample_poly(x,320,441,axis=0).astype(np.float32);k=hashlib.sha1(y.tobytes()+str(kbps).encode()).hexdigest()[:20];p=CA+k+'.mp3'
    if not os.path.exists(p):
        ch=1 if y.ndim==1 else y.shape[1];a=['-abr','1','-b:a',f'{-kbps}k'] if kbps<0 else['-b:a',f'{kbps}k']
        q=subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(FR),'-ac',str(ch),'-i','-','-c:a','libmp3lame',*a,'-compression_level','0','-joint_stereo','1','-map_metadata','-1','-id3v2_version','0','-write_id3v1','0',p],input=y.tobytes(),capture_output=True)
        assert q.returncode==0,q.stderr.decode()
    return open(p,'rb').read(),len(y)/FR
G=json.load(open('fxout/indice.json'));P={};F={};M={};TP=ThreadPoolExecutor(2);tot={}
def add(p,b):
    B=P.setdefault(p,bytearray());o=len(B);B.extend(b);return[o,len(b)]
# segnale di prova per misurare il ritardo del decodificatore
c=np.zeros(int(.3*SR),np.float32);k=int(.1*SR);c[k:k+30]=np.hanning(30)*.9
b,_=mp3(c,64);CAL=add('c',b)+[round((k+14)/SR,4)]
J=[]
for n,g in G.items():
    for i in range(g['n']):J.append((n,i))
def enc(j):
    n,i=j;x=sf.read(f'fxout/{n}~{i}.wav',dtype='float32')[0];L=len(x)/SR
    if n.startswith('L_') or n.startswith('amb'):
        q=int(.12*SR);x=np.concatenate([x[-q:],x,x[:q]])
    return j,mp3(x,56 if x.ndim==1 else 88)[0],L,x.ndim
for j,b,L,nd in TP.map(enc,J):
    n,i=j;p=G[n]['p'];e=F.setdefault(n,[p,[]]);e[1].append(add(p,b));tot[p]=tot.get(p,0)+L*nd
    if n.startswith('L_') or n.startswith('amb'):
        if len(e)<3:e.append(round(L,4))
MC=json.load(open('musica.json'))
PRONTI={'ev_start','ev_charge','ev_boom','male','maleF','cuore','boomG','arena','livello'}
for n,e in F.items():
    d=max(sf.info(f'fxout/{n}~{i}.wav').duration*sf.info(f'fxout/{n}~{i}.wav').channels for i in range(G[n]['n']))
    if d>1.05 and len(e)<3 and n not in PRONTI:e.extend([0,1])
print('subito in memoria (s mono)',{p:round(sum(sf.info(f'fxout/{n}~{i}.wav').duration*sf.info(f'fxout/{n}~{i}.wav').channels for n,e in F.items() if e[0]==p and len(e)<4 for i in range(G[n]['n']))) for p in P})
for id_,m in MC.items():
    J=json.load(open(f'out/{m["f"]}.json'));S=[]
    for n,beats,d in J['sez']:
        if n in m.get('salta',()):continue# segmento scritto ma non usato nel gioco
        r=[];
        for q in'AB':
            f=f'out/{m["f"]}__{n}__{q}.wav'
            if os.path.exists(f):x=sf.read(f,dtype='float32')[0];r.append(add(m['p'],mp3(x,-(m.get('qa',72) if q=='A' else m.get('qb',60)))[0]))
            else:r.append(0)
        s=[n,round(d,5),r[0],r[1],m.get('sc')or[2,6,9]];S.append(s)
    o={'p':m['p'],'s':S}
    for k in('una','da','g','capo'):
        if k in m:o[k]=m[k]
    M[id_]=o
os.makedirs(D+'/suoni',exist_ok=True);U={}
for f in os.listdir(D+'/suoni'):
    if f.endswith('.mp3') and f[:-4] not in[NOMI.get(p,p) for p in P]:os.remove(D+'/suoni/'+f)
for p,b in P.items():
    f=NOMI.get(p,p);open(f'{D}/suoni/{f}.mp3','wb').write(b);U[p]=f'suoni/{f}.mp3?v='+hashlib.sha1(b).hexdigest()[:12]
SU={'vm':MC_VM if (MC_VM:=json.load(open('volumi.json'))['musica']) else .5,'vs':json.load(open('volumi.json'))['effetti'],'cal':CAL,'p':U,'f':F,'m':M}
s=open('audio.src.js',encoding='utf-8').read();a=s.index('/*SU*/')+6;z=s.index('/*SU_END*/');s=s[:a]+'\nconst SU='+json.dumps(SU,separators=(',',':'))+';\n'+s[z:]
open(D+'/audio.js','w',encoding='utf-8').write(s)
print({NOMI.get(p,p):f'{len(b)/1e6:.2f} MB' for p,b in P.items()},'totale',round(sum(map(len,P.values()))/1e6,2),'MB; audio.js',round(len(s)/1024),'KB');print('secondi decodificati (mono) per gruppo',{k:round(v) for k,v in tot.items()})
