"""il gioco vero servito da http: avvio, volumi a zero, pausa, pagina nascosta, telefonata, risparmio, errori, senza rete"""
import asyncio,http.server,threading,functools,sys
from playwright.async_api import async_playwright
class H(http.server.SimpleHTTPRequestHandler):
  def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory='/home/claude/dev'));threading.Thread(target=srv.serve_forever,daemon=True).start();P=srv.server_address[1]
TAP="""()=>{const i=SND._;if(!i.cx||window.__an)return;const a=i.cx.createAnalyser();a.fftSize=8192;i.N.lim.connect(a);window.__an=a;window.__rms=()=>{const b=new Float32Array(8192);a.getFloatTimeDomainData(b);let s=0;for(const v of b)s+=v*v;return +(10*Math.log10(s/8192+1e-12)).toFixed(1)}}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);cx=await b.new_context(viewport={'width':200,'height':356});pg=await cx.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:m.type=='error' and er.append(m.text[:200]))
    ev=pg.evaluate;await pg.goto(f'http://127.0.0.1:{P}/index.html');await pg.wait_for_timeout(2500)
    ST="()=>{const i=SND._;return JSON.stringify({ready:SND.ready,ctx:i.cx&&i.cx.state,brano:i.MU.want,suona:!!i.MU.o,B:i.MU.b,voci:i.voci.n,rms:window.__rms?__rms():null,err:window.__sndErr||'',pk:Object.keys(i.PK).filter(k=>i.PK[k].b)})}"
    print('prima del tocco',await ev(ST));await pg.mouse.click(100,300);await ev(TAP);await pg.wait_for_timeout(5000);print('dopo il tocco',await ev(ST))
    await ev("()=>{__cg.setPl(0);window.__god=1;__cg.rgStart()}");await pg.wait_for_timeout(1500);await ev("()=>__cg.rgPlayNow()");await pg.wait_for_timeout(9000);await ev(TAP);print('corsa',await ev(ST))
    await ev("()=>SND.setPrefs(0,1)");await pg.wait_for_timeout(2500);print('musica 0',await ev(ST))
    await ev("()=>SND.setPrefs(1,0)");await pg.wait_for_timeout(4000);print('effetti 0',await ev(ST),await ev("()=>SND._.N.sfx.gain.value"))
    await ev("()=>SND.setPrefs(0,0)");await pg.wait_for_timeout(1500);print('tutti e due 0',await ev(ST))
    await ev("()=>SND.setPrefs(.8,1)");await pg.wait_for_timeout(3000);print('ripresi',await ev(ST))
    await ev("()=>document.getElementById('pauseB').click()");await pg.wait_for_timeout(2500);print('pausa',await ev(ST),'filtro',await ev("()=>Math.round(SND._.N.muF.frequency.value)"))
    await ev("()=>SND.suspend()");await pg.wait_for_timeout(700);print('nascosta',await ev(ST));await ev("()=>document.dispatchEvent(new Event('visibilitychange'))");await pg.wait_for_timeout(1200);print('di nuovo visibile',await ev(ST))
    await ev("()=>document.getElementById('resB').click()");await pg.wait_for_timeout(300);await ev("()=>SND._.cx.suspend()");await pg.wait_for_timeout(600);x=await ev(ST);await pg.mouse.click(100,250);await pg.wait_for_timeout(1500);print('telefonata',x,'-> tocco',await ev(ST))
    print('evento sconosciuto',await ev("()=>{try{SND.ar('nonesiste',0);SND.shot('boh',1);SND.es('x');SND.scene('chissa',{planet:0});SND.st('x');SND.film('no');SND.mk('no');return 'ignorato'}catch(e){return 'ERRORE '+e}}"))
    await ev("()=>SND.setEco(true)");await pg.wait_for_timeout(1500);print('risparmio',await ev(ST))
    m=await ev("()=>{const i=SND._;let s=0,n=0;for(const k in i.FX)for(const b of i.FX[k].b)if(b){s+=b.length*b.numberOfChannels*4;n++}let m=0;for(const k in i.MU.seg){const o=i.MU.seg[k];for(const q of[o.a,o.b])if(q)m+=q.length*q.numberOfChannels*4}let z=0;for(const k in i.PK)if(i.PK[k].b)z+=i.PK[k].b.byteLength;return[n,(s/1e6).toFixed(1),(m/1e6).toFixed(1),(z/1e6).toFixed(1)]}");print('memoria: effetti pronti',m[0],'=',m[1],'MB, musica',m[2],'MB, mp3 compressi',m[3],'MB');print('errori',er)
    await b.close()
asyncio.run(main())
