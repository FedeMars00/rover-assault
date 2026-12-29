"""i segnali importanti bucano la mischia? registra la stessa partita con e senza i segnali e confronta, anche con l'altoparlante del telefono"""
import json,sys,subprocess,os,numpy as np,soundfile as sf
from dsp import *
KEY=('danger','hurt','ar','es','heartbeat','shield','die','st')
log=sys.argv[1];L=json.load(open(log));T=float(sys.argv[2]) if len(sys.argv)>2 else 100
# segnali finti a istanti noti, dentro la mischia vera
ts=np.arange(12,T-3,5.);seg=[('danger',[0]),('hurt',[False]),('hurt',[True]),('ar',['warn',0]),('ar',['bossCharge',0,1]),('heartbeat',[]),('shield',[]),('es',['lock',0,-6])]
M=[e for e in L if e[1] not in('danger','hurt')];P=[];
for i,t in enumerate(ts):P.append([t*1000,*seg[i%len(seg)]])
json.dump(M,open('/tmp/u0.json','w'));json.dump(sorted(M+P,key=lambda e:e[0]),open('/tmp/u1.json','w'))
E_=lambda **k:dict(os.environ,**k)
if '-r' not in sys.argv:subprocess.run(['python3','riproduci.py','/tmp/u0.json','/tmp/u0.wav','0',str(T)],capture_output=True)
S=[[0,'scene',L[[e[1] for e in L].index('scene')][2]]]+P+[[T*1000,'scene',[e for e in L if e[1]=='scene'][-1][2]]];json.dump(S,open('/tmp/u2.json','w'))
if '-r' not in sys.argv:subprocess.run(['python3','riproduci.py','/tmp/u2.json','/tmp/u2.wav','0',str(T)],capture_output=True,env=E_(MUS='0'))
a=mono(sf.read('/tmp/u0.wav',dtype='float32')[0]);b=mono(sf.read('/tmp/u2.wav',dtype='float32')[0]);F=np.geomspace(300,8000,16);R={}
for t,k,q in P:
    n=k+(':'+str(q[0]) if q else '');i=int((t/1000-.05)*SR);w=int(.6*SR);x,y=b[max(0,i-int(1.6*SR)):i+w],a[max(0,i-w*3):i+w]
    if len(x)<w:continue
    def fr(z):
        h=int(.06*SR);return np.array([[ (lambda S,f:S[(f>=F[j])&(f<F[j+1])].sum())(np.abs(np.fft.rfft(z[c:c+h]*np.hanning(h)))**2,np.fft.rfftfreq(h,1/SR)) for j in range(15)] for c in range(0,len(z)-h,h//2)])+1e-9
    r=10*np.log10(fr(x).max(0)/np.percentile(fr(y),75,axis=0));R.setdefault(n,[]).append(np.sort(r)[-2:].mean())
print(log);[print(f'   {k:18s} sopra la mischia di {np.median(v):+5.1f} dB (minimo {min(v):+.1f})') for k,v in R.items()]
