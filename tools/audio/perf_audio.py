"""costo dell'audio nel filo principale, stessa corsa del bot: python3 perf_audio.py cartella_gioco"""
import asyncio,http.server,threading,functools,sys
from playwright.async_api import async_playwright
class H(http.server.SimpleHTTPRequestHandler):
  def log_message(s,*a):pass
D=sys.argv[1];srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=D));threading.Thread(target=srv.serve_forever,daemon=True).start();P=srv.server_address[1]
JS="""async([a,sec])=>{let s=1;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647};SND.init();window.__god=1;window.__noev=1;__cg.setPl(3);__cg.rgStart();__cg.setLvl('gatling',10);__cg.rgPlayNow();await new Promise(r=>setTimeout(r,9000));
 let acc=0,mx=0,n=0,dep=0,fr=0;const w=(o,k)=>{const f=o[k];if(typeof f!=='function')return;o[k]=function(...q){if(dep)return f.apply(o,q);dep=1;const t=performance.now();try{return f.apply(o,q)}finally{const d=performance.now()-t;dep=0;acc+=d;fr+=d;n++}}};for(const k of Object.keys(SND))if(k!=='_'&&k!=='ready'&&k!=='evo')w(SND,k);
 const T=[],SN=[];const t0=performance.now();let last=t0,g=0;while(g<sec*60){const st=__cg.s;fr=0;const t=performance.now();for(let i=0;i<2;i++){if(st==='play')__cg.rgStep(1/60,.9);else if(st==='evo')__cg.rgEvo();else if(st==='pick')__cg.rgAuto(0);else if(st==='shop')document.getElementById('leaveB').click();else __cg.rgPlayNow();g++}SND.tick(1/30);T.push(performance.now()-t);SN.push(fr);await new Promise(r=>setTimeout(r,16))}
 T.sort((a,b)=>a-b);SN.sort((a,b)=>a-b);const q=(A,p)=>+A[Math.floor(A.length*p)].toFixed(2);return{chiamate:n,ms_audio_per_secondo_di_gioco:+(acc/sec).toFixed(2),audio_per_fotogramma:[q(SN,.5),q(SN,.95),q(SN,.999)],logica_per_fotogramma:[q(T,.5),q(T,.95),q(T,.999)]}}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=await b.new_page(viewport={'width':120,'height':213});await pg.goto(f'http://127.0.0.1:{P}/index.html');await pg.wait_for_timeout(2500);print(D,await pg.evaluate(JS,[0,40]));await b.close()
asyncio.run(main())
