# compone ogni suono della bottega (KR in audio.js), lo salva in /tmp/snd e ne misura le bande
import asyncio,sys,os,base64,numpy as np
sys.path.insert(0,'/home/claude/tools');os.environ.setdefault('REPO','/home/claude/dev')
from h import *
import scipy.io.wavfile as wf
A=open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'../../audio.js')).read();SRC=A[A.index('const KSR=32000'):]
JS="""()=>{const rnd=(a,b)=>a+Math.random()*(b-a);%s;const o={};for(const n in KR){const L=KR[n],B=new Float32Array(L[0]*KSR|0);const t=performance.now();for(let i=0;i<4;i++){B.fill(0);L[2](B,1+rnd(-.045,.045))}kFin(B,L[1],KSH[n]);const u=new Uint8Array(B.buffer);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));o[n]=[btoa(s),(performance.now()-t)/4]}return o}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=await b.new_page()
    k=SRC[:SRC.index('const KV=4;')]
    r=await pg.evaluate(JS%k);os.makedirs('/tmp/snd',exist_ok=True)
    import scipy.signal as sg
    tot=0
    for n,(d,ms) in r.items():
      a=np.frombuffer(base64.b64decode(d),dtype=np.float32);wf.write(f'/tmp/snd/{n}.wav',32000,a);tot+=ms*4
      S=np.abs(np.fft.rfft(a))**2;f=np.fft.rfftfreq(len(a),1/32000);T=S.sum();bd=[S[(f>=l)&(f<h)].sum()/T for l,h in[(0,120),(120,500),(500,2000),(2000,6000),(6000,16000)]]
      e=np.cumsum(a**2);t90=np.searchsorted(e,.9*e[-1])/32
      print(f"{n:9s} ms{ms:5.1f} pk{abs(a).max():.2f} rms{np.sqrt((a**2).mean()):.3f} t90 {t90:4.0f}ms  "+' '.join(f'{x*100:3.0f}' for x in bd),'NaN' if np.isnan(a).any() else '')
    print('tot ms',tot);await b.close()
asyncio.run(main())
