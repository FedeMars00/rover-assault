# registra il motore (fermo, accelera, marcia, di lato, frena) e i razzi (R=1) da soli e misura volume e bande per fase: python3 motore.py [audio.js] ; OUTF wav
import asyncio,sys,os,base64,numpy as np,scipy.io.wavfile as wf
from playwright.async_api import async_playwright
A=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../audio.js');O=os.environ.get('OUTF','/tmp/motore.wav');RK=os.environ.get('R')
INIT="""(()=>{const C=AudioNode.prototype.connect;window.__rec=[];AudioNode.prototype.connect=function(d,...a){if(d===this.context.destination&&!this.__r){const c=this.context,p=c.createScriptProcessor(2048,1,1);this.__r=1;p.onaudioprocess=e=>{if(window.__on)window.__rec.push(new Float32Array(e.inputBuffer.getChannelData(0)))};C.call(this,p);C.call(p,d)}return C.call(this,d,...a)}})()"""
PH=[('fermo',0,3),('accelera',3,5),('marcia',5,8.5),('di lato',8.5,11.5),('frena',11.5,13)] if not RK else [('accensione',0,1.1),('spinta',1.1,2.6),('salita',2.6,3.4),('spazio',3.4,6),('ingresso',6,8),('arrivo',8,9.2)]
JS="""(RK)=>new Promise(r=>{window.__on=1;const t0=performance.now();let lt=-1,s=0;const st=new Set(),once=(k,f)=>{if(!st.has(k)){st.add(k);f()}};const f=()=>{const t=(performance.now()-t0)/1000;if(t>(RK?9.2:13)){window.__on=0;r(1);return}
 if(RK){if(t>.0)once('i',()=>SND.rocketAt('ign'));if(t>1.1)once('b',()=>SND.rocketAt('boost'));if(t>6)once('e',()=>SND.rocketAt('entry'));if(t>8)once('l',()=>{SND.rocket(0);SND.intro()});if(t<8)SND.rocket(t<.35?0:t<1.1?.5:t<3.4?1.15:t<6?.7:.8,t<2.6?1:t<3.4?1-(t-2.6)/.8:t<6?0:Math.min(1,(t-6)/.7))}
 else{s=t<3?0:t<5?8*(1-Math.exp(-(t-3)*2.2)):t<11.5?8:8*Math.exp(-(t-11.5)*3);const l=t>8.5&&t<11.5?9*Math.sin((t-8.5)*Math.PI*2/1.0)*Math.max(0,Math.sin((t-8.5)*Math.PI/1.0*1)**2):0;SND.engine(s,0,true,l)}
 setTimeout(f,16)};f()})"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--autoplay-policy=no-user-gesture-required']);pg=await b.new_page();await pg.add_init_script(INIT);pg.on('pageerror',lambda e:print('ERR',e));await pg.goto('about:blank')
    await pg.add_script_tag(content=open(A).read());await pg.evaluate("()=>{SND.init();SND.surface&&SND.surface('dust')}");await pg.wait_for_timeout(5000);await pg.evaluate(JS,RK)
    sr=await pg.evaluate("()=>SND._ctx?0:0");d=await pg.evaluate("()=>{const r=window.__rec,n=r.reduce((a,b)=>a+b.length,0),o=new Float32Array(n);let i=0;for(const x of r){o.set(x,i);i+=x.length}const u=new Uint8Array(o.buffer);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)}")
    a=np.frombuffer(base64.b64decode(d),dtype=np.float32);T=PH[-1][2];sr=round(len(a)/T/100)*100;wf.write(O,44100,a);print('campioni',len(a),'picco %.3f'%abs(a).max())
    for n,x,y in PH:
      q=a[int(x*sr):int(y*sr)];S=np.abs(np.fft.rfft(q))**2;f=np.fft.rfftfreq(len(q),1/sr);bd=[S[(f>=l)&(f<h)].sum()/S.sum() for l,h in[(0,120),(120,400),(400,1200),(1200,3500),(3500,20000)]];env=np.array([np.sqrt((q[i:i+sr//40]**2).mean()) for i in range(0,len(q)-sr//40,sr//40)])
      hi=S[f>400].sum()/S.sum();print(f'{n:10s} rms {np.sqrt((q**2).mean()):.4f} udibile-telefono {np.sqrt((q**2).mean()*hi):.4f} pulsazione {env.std()/env.mean():.2f} bande',' '.join(f'{v*100:3.0f}' for v in bd))
    await b.close()
asyncio.run(main())
