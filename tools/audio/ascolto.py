"""monta le registrazioni da ascoltare: solo dissolvenze fra una scena e l'altra, nessun ritocco al volume"""
import soundfile as sf,numpy as np,subprocess,os
SR=44100;W='ascolto/w/';M=[('01 Base',['base']),('02 Robigo e Fameterna',['r0','b0']),('03 Zarko e casino',['z','c']),('04 Manes e Candore',['r1','b1']),('05 Persona e Dilago',['r2','b2']),('06 Favilla e Deriva',['r3','b3']),('07 Augura e Numen',['r4','b4']),('08 Morte del rover',['morte']),('09 Volo e finale',['volo','fin'])]
for n,P in M:
    y=np.zeros((0,2),np.float32)
    for q in P:
        x,_=sf.read(W+q+'.wav',dtype='float32',always_2d=True);a=int(.25*SR);b=int(1.4*SR);x=x.copy();x[:a]*=np.linspace(0,1,a)[:,None];x[-b:]*=np.linspace(1,0,b)[:,None]
        y=np.concatenate([y,np.zeros((int(.35*SR) if len(y) else 0,2),np.float32),x])
    sf.write('/tmp/a.wav',y,SR);f=f'ascolto/{n}.mp3';subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/a.wav','-c:a','libmp3lame','-b:a','192k','-metadata','title='+n[3:],'-metadata','album=Rover Assault 8.1.0',f])
    m=y.mean(1);k=2205;e=np.array([np.sqrt((m[i:i+k]**2).mean()) for i in range(0,len(m)-k,k)]);s=0;mx=0
    for v in e:s=s+1 if v<.002 else 0;mx=max(mx,s)
    d=np.abs(np.diff(m));print(n,round(len(y)/SR),'s',round(os.path.getsize(f)/1e6,2),'MB  silenzio piu lungo',round(mx*.05,2),'s  campioni a fondo scala',int((np.abs(y)>=.999).sum()),' picco',round(float(np.abs(y).max()),2))
