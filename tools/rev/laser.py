# dopo suoni.py: la nota dei colpi laser deve precipitare e farsi sentire sopra il corpo basso. python3 laser.py
import scipy.io.wavfile as w,numpy as np
from scipy.signal import stft
for n in "blaster gatling perforante perfH ventaglio aculei acuH acuB ricerca ricB ricH blasterC blasterH gatV".split():
  sr,x=w.read(f'/tmp/snd/{n}.wav');x=x.astype(float);x/=abs(x).max()+1e-9
  f,t,Z=stft(x,sr,nperseg=512,noverlap=448);A=abs(Z);e=A.sum(0);hi=f>280
  out=[]
  for q in(.01,.03,.06,.1,.16,.25):
    k=np.argmin(abs(t-q))
    if q<len(x)/sr and e[k]>e.max()*.03: out.append(int(f[hi][A[hi][:,k].argmax()]))
  P=(A**2).sum(1);print(f"{n:11} nota {out}  sopra 280 Hz {100*P[hi].sum()/P.sum():.0f}%")
