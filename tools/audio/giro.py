"""il gioco vero con l'audio vero su tutti i pianeti e i boss: errori, voci, memoria, brani giusti"""
import asyncio,http.server,threading,functools,sys
from playwright.async_api import async_playwright
class H(http.server.SimpleHTTPRequestHandler):
  def log_message(s,*a):pass
D=sys.argv[1] if len(sys.argv)>1 else '/home/claude/dev';srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=D));threading.Thread(target=srv.serve_forever,daemon=True).start();P=srv.server_address[1]
W=['blaster','ventaglio','perforante','sonico','fiamma','gatling','fulmine','ricerca','aculei','blaster']
MEM="()=>{const i=SND._;let s=0;for(const k in i.FX)for(const b of i.FX[k].b)if(b)s+=b.length*b.numberOfChannels*4;for(const k in i.MU.seg){const o=i.MU.seg[k];for(const q of[o.a,o.b])if(q)s+=q.length*q.numberOfChannels*4}for(const k in i.PK)if(i.PK[k].b)s+=i.PK[k].b.byteLength;return Math.round(s/1e6)}"
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=await b.new_page(viewport={'width':140,'height':250});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));ev=pg.evaluate
    await pg.goto(f'http://127.0.0.1:{P}/index.html');await pg.wait_for_timeout(1500);await ev("()=>{SND.init();window.__god=1;window.__noev=1}")
    for pl in range(5):
      await ev("([p,a,c])=>{__cg.setPl(p);__cg.rgStart();try{__cg.setLvl(a,10);__cg.setLvl(c,10)}catch(e){}__cg.rgPlayNow()}",[pl,W[pl*2],W[pl*2+1]]);v=0
      for k in range(14):await pg.wait_for_timeout(500);v=max(v,await ev("()=>SND._.voci.n"))
      a=await ev("()=>[SND._.MU.want,!!SND._.MU.o,window.__sndErr||'']");await ev("()=>{__cg.jump('arena')}")
      for k in range(24):
        await pg.wait_for_timeout(500);await ev("()=>window.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");v=max(v,await ev("()=>SND._.voci.n"))
      print(pl,a,'boss:',await ev("()=>[SND._.SC.n,SND._.MU.want,!!SND._.MU.o,window.__sndErr||'']"),'voci max',v,'memoria MB',await ev(MEM),flush=True)
    print('errori',er);await b.close()
asyncio.run(main())
