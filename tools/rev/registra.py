# registra l'audio vero di 14 s di gioco e lo misura; PL, K=strada|boss, W; VOLO=1 = dalla schermata di vittoria al pianeta dopo (SEC=22)
import asyncio,sys,os,base64,numpy as np
sys.path.insert(0,'/home/claude/tools')
from h import *
import scipy.io.wavfile as wf
os.environ.setdefault('XARGS','--autoplay-policy=no-user-gesture-required')
PL=int(os.environ.get('PL','0'));K=os.environ.get('K','strada');W=os.environ.get('W','blaster');SEC=int(os.environ.get('SEC','14'));O=os.environ.get('OUTF','/tmp/au.wav')
INIT="""(()=>{const C=AudioNode.prototype.connect;window.__rec=[];AudioNode.prototype.connect=function(d,...a){if(d===this.context.destination&&!this.__r&&this.context.constructor.name==='AudioContext'){const c=this.context,p=c.createScriptProcessor(4096,1,1);this.__r=1;p.onaudioprocess=e=>{if(window.__on)window.__rec.push(new Float32Array(e.inputBuffer.getChannelData(0)))};C.call(this,p);C.call(p,d);window.__ac=c}return C.call(this,d,...a)}})()"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'])
    pg=await b.new_page(viewport={'width':200,'height':356});await pg.add_init_script(INIT);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:400]))
    R=os.environ['REPO'];await pg.goto('file://'+R+'/index.html');await pg.wait_for_timeout(1500);await pg.mouse.click(100,200);await pg.wait_for_timeout(2500)
    await pg.evaluate("([pl,k,w])=>{__cg.lang('it');window.__god=1;window.__noev=1;__cg.setPl(pl);__cg.rgStart();__cg.rgPlayNow();__cg.ptSet([{k,z:0,n:1},{k:'strada',z:1,n:2},{k:'boss',z:3,n:8}],0);__cg.rgPlayNow();__cg.setLvl(w,5)}",[PL,K,W])
    if K=='boss':
      await pg.evaluate("()=>{for(let i=0;i<900;i++){__cg.vsSkip();__cg.sim(1/60)}}")
    if os.environ.get('VOLO'):
      await pg.evaluate("()=>{for(let i=0;i<60;i++)__cg.sim(1/60);__cg.win()}");await pg.wait_for_timeout(4000);await pg.evaluate("()=>{window.__on=1;window.__lg=[];const t0=performance.now();setInterval(()=>window.__lg.push([+((performance.now()-t0)/1000).toFixed(1),__cg.s,__cg.dp.t,__cg.dp.w]),500);document.getElementById('revB').click()}")
    else:
      await pg.mouse.move(100,280);await pg.mouse.down();await pg.wait_for_timeout(500);await pg.evaluate("()=>{window.__on=1}")
    await pg.wait_for_timeout(SEC*500)
    if K=='boss':await pg.evaluate("()=>__cg.bossHp(.4)")
    await pg.wait_for_timeout(SEC*500)
    k=await pg.evaluate("()=>JSON.stringify([SND._kit?SND._kit():0,window.__ac&&window.__ac.state,window.__ac&&window.__ac.sampleRate,__cg.ph])")
    d=await pg.evaluate("()=>{window.__on=0;const r=window.__rec,n=r.reduce((a,b)=>a+b.length,0),o=new Float32Array(n);let i=0;for(const x of r){o.set(x,i);i+=x.length}const u=new Uint8Array(o.buffer);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)}")
    a=np.frombuffer(base64.b64decode(d),dtype=np.float32);print(k,await pg.evaluate('()=>JSON.stringify(window.__lg||0)'));print(er[:3],len(a))
    if len(a):
      wf.write(O,48000,a);r=np.sqrt((a**2).mean());S=np.abs(np.fft.rfft(a))**2;f=np.fft.rfftfreq(len(a),1/48000);T=S.sum()
      print('picco %.2f rms %.3f sopra .99: %d'%(abs(a).max(),r,(abs(a)>.99).sum()),' '.join('%d%%'%(100*S[(f>=l)&(f<h)].sum()/T) for l,h in[(0,120),(120,500),(500,2000),(2000,6000),(6000,20000)]))
      w=48000//2;print('rms ogni .5s',[round(float(np.sqrt((a[i:i+w]**2).mean())),3) for i in range(0,len(a)-w,w)])
    await b.close()
asyncio.run(main())
