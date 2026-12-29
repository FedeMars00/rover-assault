"""Rifa' suonare un registro degli eventi con audio.js vero, in Chrome, e salva quello che esce dal limitatore. python3 riproduci.py log.json uscita.wav [da a] ; MUS EFF ECO LOOKUP"""
import asyncio,sys,os,json,base64,numpy as np,soundfile as sf,http.server,threading,functools
from playwright.async_api import async_playwright
D=os.environ.get('REPO','/home/claude/dev');log,out=sys.argv[1],sys.argv[2];A=float(sys.argv[3]) if len(sys.argv)>3 else 0;B=float(sys.argv[4]) if len(sys.argv)>4 else 1e9
class H(http.server.SimpleHTTPRequestHandler):
  def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=D));threading.Thread(target=srv.serve_forever,daemon=True).start();P=srv.server_address[1]
open(D+'/_prova.html','w').write('<!doctype html><meta charset=utf-8><script>const _A=AudioContext;let _dst;window.__rec=[];window.AudioContext=function(o){const c=new _A({sampleRate:44100});return c};</script><script src="audio.js"></script>')
L=[e for e in json.load(open(log)) if A*1000<=e[0]<=B*1000];t0=A*1000
if A:# lo stato della scena all'istante di partenza
  s=[e for e in json.load(open(log)) if e[1]=='scene' and e[0]<A*1000]
  if s:L.insert(0,[t0]+s[-1][1:])
JS="""async([L,t0,mus,eff,eco,solo])=>{const S=SND;S.init();S.setPrefs(mus,eff);if(eco)S.setEco(true);const i=S._,cx=i.cx;await cx.audioWorklet.addModule(URL.createObjectURL(new Blob([`registerProcessor('reg',class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(8192);this.n=0}process(I){const a=I[0],l=a[0],r=a[1]||l;for(let k=0;k<128;k++){this.b[this.n]=l?l[k]:0;this.b[4096+this.n]=r?r[k]:0;if(++this.n===4096){this.port.postMessage(this.b.slice());this.n=0}}return true}})`],{type:'text/javascript'})));
 const sp=new AudioWorkletNode(cx,'reg',{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[2],channelCount:2,channelCountMode:'explicit'});i.N.lim.connect(sp);sp.connect(cx.destination);const R=[];let REG=0;sp.port.onmessage=e=>{if(REG)R.push(e.data.slice(0,4096),e.data.slice(4096))};
 const F=(n,a)=>{const o=n.split('.');o.length>1?S[o[0]][o[1]](...a):S[n](...a)};
 // attende che i pacchetti siano pronti
 const pl=(L.find(e=>e[1]==='scene'&&e[2][1].planet!=null)||[0,0,[0,{planet:0}]])[2][1].planet;S.ambience(['dust','snow','spore','ember','spark'][pl]);S.scene(L.find(e=>e[1]==='scene')[2][0],L.find(e=>e[1]==='scene')[2][1]);
 for(let k=0;k<200;k++){await new Promise(r=>setTimeout(r,50));const f=i.FX;let m=0;for(const n in f)if((f[n].p==='c'||f[n].p==='p'+pl)&&!f[n].z&&!f[n].b[f[n].i.length-1])m++;if(!m&&k>10)break}
 REG=1;
 const s0=cx.currentTime;let j=0,last=0,sc=null,mx=0,mv=0;const st={};
 await new Promise(done=>{const f=()=>{const t=(cx.currentTime-s0)*1000+t0;const dt=(t-(last||t))/1000;last=t;S.tick(dt);while(j<L.length&&L[j][0]<=t){const e=L[j++];if(e[1]==='scene')sc=e[2];else if(!solo||solo.includes(e[1]))F(e[1],e[2])}if(sc)S.scene(sc[0],sc[1]);mv=Math.max(mv,i.voci.n);if(j>=L.length&&t>L[L.length-1][0]+600)done();else setTimeout(f,12)};f()});
 const n=R.length/2*4096,o=new Int16Array(n*2);for(let a=0;a<R.length/2;a++)for(let k=0;k<4096;k++){o[(a*4096+k)*2]=Math.max(-1,Math.min(1,R[a*2][k]))*32767;o[(a*4096+k)*2+1]=Math.max(-1,Math.min(1,R[a*2+1][k]))*32767}
 let s='';const u=new Uint8Array(o.buffer);for(let k=0;k<u.length;k+=32768)s+=String.fromCharCode.apply(null,u.subarray(k,k+32768));return{b:btoa(s),err:window.__sndErr||'',mv,off:i.off,red:i.N.lim.reduction}}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--autoplay-policy=no-user-gesture-required']);pg=await b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('response',lambda r:r.status>399 and 'favicon' not in r.url and er.append(r.url[-60:]))
    await pg.goto(f'http://127.0.0.1:{P}/_prova.html');e=os.environ.get;solo=e('SOLO','');r=await pg.evaluate(JS,[L,t0,float(e('MUS','.8')),float(e('EFF','1')),e('ECO')=='1',solo.split(',') if solo else None]);x=np.frombuffer(base64.b64decode(r['b']),np.int16).reshape(-1,2);sf.write(out,x,44100);x=x/32768.
    sys.path.insert(0,'/home/claude/aud');from dsp import lufs,bands
    print(out,f"{len(x)/44100:.1f}s  {lufs(x):.1f} LUFS  picco {np.abs(x).max():.2f}  voci max {r['mv']}  ritardo mp3 {r['off']:.4f}  err {r['err']} {er[:3]}");print('   bande',bands(x.astype(np.float32)));await b.close()
asyncio.run(main())
