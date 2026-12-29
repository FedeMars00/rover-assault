"""immagine: spettro (scala di altezza), volume nel tempo, eventi. python3 vedi.py out.png file.wav [a b] [log.json]"""
import sys,json,numpy as np,soundfile as sf,scipy.signal as sg,matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
o,f=sys.argv[1:3];x,sr=sf.read(f,always_2d=True);a=float(sys.argv[3]) if len(sys.argv)>3 else 0;b=float(sys.argv[4]) if len(sys.argv)>4 else len(x)/sr
m=x.mean(1)[int(a*sr):int(b*sr)];F,T,S=sg.stft(m,sr,nperseg=4096,noverlap=3072);S=20*np.log10(np.abs(S)+1e-7);fr=np.geomspace(45,14000,360);S2=np.stack([S[np.argmin(np.abs(F-q))] for q in fr])
fig,ax=plt.subplots(2,1,figsize=(17,8),height_ratios=[4,1],sharex=True);ax[0].imshow(S2,aspect='auto',origin='lower',extent=[a,b,0,360],cmap='magma',vmin=-95,vmax=-25);tk=[60,125,250,500,1000,2000,4000,8000];ax[0].set_yticks([np.argmin(np.abs(fr-q)) for q in tk],tk)
if len(sys.argv)>5:
  l=0
  for t,k,q in json.load(open(sys.argv[5])):
    t/=1000
    if a<=t<=b and k not in('scene','engine','charge','rocket','thruster','hit','tread'):ax[0].text(t,350-(l%9)*11,(k+(':'+str(q[0]) if q and isinstance(q[0],str) else ''))[:14],color='w',fontsize=6);l+=1
k=int(.4*sr);e=np.sqrt(np.convolve(m**2,np.ones(k)/k,'same'))[::sr//20];ax[1].plot(a+np.arange(len(e))/20,20*np.log10(e+1e-5));ax[1].set_ylim(-45,-5);ax[1].grid();plt.tight_layout();plt.savefig(o,dpi=70)
