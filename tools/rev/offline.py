# service worker su un server locale: prima visita, rete spenta, riavvio; le cache di altri siti sulla stessa origine restano. SRV=cartella del gioco
import asyncio,sys,os,shutil,tempfile,threading,http.server,functools
from playwright.async_api import async_playwright
SRC=os.environ.get('REPO',os.getcwd())
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
def serve(d,port=0):
  s=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(Q,directory=d));threading.Thread(target=s.serve_forever,daemon=True).start();return s
ok=[]
def chk(n,a,b):ok.append(a==b);print('OK ' if a==b else 'NO ',n,a,'' if a==b else 'atteso '+str(b),flush=True)
KEYS="()=>caches.keys().then(k=>k.sort())"
async def main():
  d=tempfile.mkdtemp();g=os.path.join(d,'rover-assault');os.mkdir(g)
  for f in os.listdir(SRC):
    if os.path.isfile(os.path.join(SRC,f)):shutil.copy(os.path.join(SRC,f),g)
  shutil.copytree(os.path.join(SRC,'suoni'),os.path.join(g,'suoni'))
  s=serve(d);port=s.server_address[1];U=f'http://127.0.0.1:{port}/rover-assault/'
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    cx=await b.new_context(viewport={'width':200,'height':356});pg=await cx.new_page();await pg.goto(U)
    await pg.evaluate("()=>caches.open('altro-sito').then(c=>c.put('/x',new Response('x'))).then(()=>caches.open('rover-assault-v2')).then(c=>c.put('/y',new Response('y')))")
    st=await pg.evaluate("()=>navigator.serviceWorker.register('sw.js').then(r=>new Promise(k=>{const w=r.installing||r.waiting||r.active;const f=()=>{if(w.state==='activated'||w.state==='redundant')k(w.state)};w.onstatechange=f;f();setTimeout(()=>k('tempo scaduto'),20000)}))")
    await pg.wait_for_timeout(500);K=await pg.evaluate(KEYS);chk('installazione',st,'activated');chk('cache di altri siti intatta','altro-sito' in K,True)
    chk('una cache del gioco piu quella dei suoni',[len([k for k in K if k.startswith('rover')]),'rover-assault-suoni' in K],[2,True]);print('   ',K)
    await pg.wait_for_timeout(2500);SK="()=>caches.open('rover-assault-suoni').then(c=>c.keys()).then(k=>k.map(r=>r.url.split('/').pop().split('.')[0]).sort())"
    chk('primi suoni salvati',await pg.evaluate(SK),['base','comune','luoghi','zarko'])
    chk('pianeta salvato al primo uso',await pg.evaluate("()=>{const u=SND._.SU.p.p0;return fetch(u).then(r=>r.arrayBuffer()).then(b=>b.byteLength>1e6)}"),True);await pg.wait_for_timeout(500)
    s.shutdown();s.server_close();er=[];pg2=await cx.new_page();pg2.on('pageerror',lambda e:er.append(str(e)[:200]))
    try:
      await pg2.goto(U);await pg2.wait_for_timeout(2500);r=await pg2.evaluate("()=>[!!window.__cg||!!window.SND,window.__cg?__cg.s:'',getComputedStyle(document.body).fontFamily.slice(0,30)]")
    except Exception as e:r=str(e).split('\n')[0]
    chk('avvio senza rete dopo una sola visita',isinstance(r,list) and r[1]=='menu',True);print('   ',r,er[:2])
    await pg2.mouse.click(100,300);await pg2.wait_for_timeout(4000)
    chk('musica senza rete',await pg2.evaluate("()=>[SND._.MU.want,!!SND._.MU.o]"),['base',True])
    chk('pianeta gia usato senza rete',await pg2.evaluate("()=>fetch(SND._.SU.p.p0).then(r=>r.ok,()=>false)"),True)
    chk('pianeta mai scaricato: nessun errore',[await pg2.evaluate("()=>{SND._.SC.pk=-1;SND.ambience('spark');SND.scene('strada',{planet:4,state:'play',hp:1});return new Promise(r=>setTimeout(()=>r(window.__sndErr||''),800))}"),er],['',[]]);await pg2.close()
    # nuova versione: la cache cambia nome e la vecchia sparisce
    f=os.path.join(g,'sw.js');t=open(f).read();import re;t2=re.sub(r"const V='\w+'","const V='nuova'",t)
    if t2!=t:
      open(f,'w').write(t2);s=serve(d,port);await pg.evaluate("()=>navigator.serviceWorker.getRegistration().then(r=>r.update())");await pg.wait_for_timeout(3000)
      chk('aggiornamento',await pg.evaluate(KEYS),['altro-sito','rover-assault-nuova','rover-assault-suoni']);chk('i suoni restano dopo l\'aggiornamento',await pg.evaluate(SK),['base','comune','luoghi','robigo','zarko']);s.shutdown()
    print(f'{sum(ok)} su {len(ok)}');await b.close()
asyncio.run(main())
