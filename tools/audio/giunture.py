"""giunture fra segmenti (come li mette in fila il gioco) e resa sull'altoparlante del telefono. python3 giunture.py"""
import json,re,subprocess,numpy as np,sys
from dsp import lufs,bands,SR as S0
from scipy.signal import butter,sosfilt
R='/home/claude/rover-assault/';SU=json.JSONDecoder().raw_decode(re.search(r'const SU=(\{.*)',open(R+'audio.js').read())[1])[0]
D={}
def dec(k,o,n):
    f=R+SU['p'][k].split('?')[0]
    if k not in D:D[k]=open(f,'rb').read()
    p=subprocess.run(['ffmpeg','-v','error','-i','-','-f','f32le','-ac','2','-ar','32000','-'],input=D[k][o:o+n],capture_output=True);return np.frombuffer(p.stdout,np.float32).reshape(-1,2)
sos=butter(4,450,'hp',fs=32000,output='sos');lp=butter(2,9000,'lp',fs=32000,output='sos')
print('brano      segm  secondi  LUFS  telefono  giunture (dB del transitorio rispetto ai battiti normali)')
for id,S in SU['m'].items():
    seg=S['s'];tot=sum(q[1] for q in seg);Y=np.zeros((int((tot+12)*32000),2),np.float32);t=0;J=[]
    for q in seg:
        for z in(q[2],q[3] if len(q)>3 else 0):
            if z:
                x=dec(S['p'],*z);i=int(round(t*32000));x=x[:len(Y)-i];Y[i:i+len(x)]+=x
        t+=q[1];J.append(t)
    m=Y.mean(1);d=np.abs(np.diff(m,2));B=320;n=len(d)//B;e=d[:n*B].reshape(n,B).max(1);ref=np.percentile(e[:int(tot*100)],97)
    g=[20*np.log10(e[max(0,int(j*100)-2):int(j*100)+3].max()/ref) for j in J[:-1]] or [0]
    ph=sosfilt(lp,sosfilt(sos,Y,axis=0),axis=0).mean(1);ph=np.stack([ph,ph],1)
    a=float(lufs(Y[:int(tot*32000)]));b=float(lufs(ph[:int(tot*32000)].astype(np.float32)))
    print(f"{id:9s} {len(seg):4d} {tot:7.1f} {a:7.1f} {b:7.1f} ({b-a:+.1f})  max {max(g):+.1f}")
print('attacchi e code dei segmenti: ampiezza del primo e dell ultimo millisecondo (un clic avrebbe valori alti)')
for id,S in SU['m'].items():
    o=[]
    for q in S['s']:
        for z in(q[2],q[3] if len(q)>3 else 0):
            if z:x=dec(S['p'],*z);o.append((float(np.abs(x[:32]).max()),float(np.abs(x[-1200:]).max()),len(x)/32000-q[1]))
    print(f"{id:9s} testa {max(a for a,_,_ in o):.3f}  coda {max(b for _,b,_ in o):.3f}  code lunghe {min(c for *_,c in o):.2f}-{max(c for *_,c in o):.2f} s")
