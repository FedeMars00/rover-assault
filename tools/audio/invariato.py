"""i brani senza melodia contengono soltanto il resto, identico? confronta la versione intera ricalcolata con quella approvata (8.0.0). python3 invariato.py cartella_v1 nome..."""
import sys,glob,os,numpy as np,soundfile as sf
from dsp import lufs
V=sys.argv[1]
for n in sys.argv[2:]:
    for f in sorted(glob.glob(f'intero/{n}__*.wav')):
        b=os.path.basename(f);i,_=sf.read(f,dtype='float32');v,_=sf.read(f'{V}/out/{b}',dtype='float32');s,_=sf.read(f'out/{b}',dtype='float32');k=min(len(i),len(v))
        print(f"{b:38s} differenza intera/8.0.0 {20*np.log10(np.abs(i[:k]-v[:k]).max()+1e-9):7.1f} dB   intero {lufs(i):6.1f}  senza melodia {lufs(s):6.1f}  tolto {lufs(i-s):6.1f}")
