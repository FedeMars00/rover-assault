/* Cache per giocare offline. La riga V/CORE la riscrive build.py: V cambia a ogni versione, CORE sono i file che servono per avviare il gioco, con la stessa firma ?v= di index.html.
   La cache si riempie tutta insieme all'installazione (se manca un file l'installazione fallisce e si riprova alla visita dopo), cosi' pagina e script sono sempre della stessa versione.
   Pagina: prima la rete, senza rete la copia. Script e immagini: prima la copia. Si cancellano solo le cache di questo gioco: l'origine e' condivisa con altri siti.
   Suoni (AUD, riga di build.py): cache a parte che resta fra una versione e l'altra, cosi' si riscarica solo cio' che e' cambiato. I primi SUB si salvano subito dopo l'installazione, quelli dei pianeti la prima volta che si usano. */
const V='a040a1487c9b',CORE=["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./three.min.js?v=9399cddfdfeb", "./audio.js?v=b53662851209", "./game.js?v=2579dd27af23", "./fonts.css?v=2c0c632936a9", "./icone.png?v=5d25aa92c1"];
const AUD=["./suoni/comune.mp3?v=79d74ae9d7d9", "./suoni/base.mp3?v=e55d11c91233", "./suoni/luoghi.mp3?v=9361bb8cdf4f", "./suoni/zarko.mp3?v=7f5963ea9fed", "./suoni/robigo.mp3?v=4bb06ead4c4e", "./suoni/manes.mp3?v=b0312bddf98d", "./suoni/persona.mp3?v=7b62179b692d", "./suoni/favilla.mp3?v=abd1babed358", "./suoni/augura.mp3?v=21ae21e0c62c", "./suoni/storia.mp3?v=428fa0029402"],SUB=4;
const P='rover-assault-',C=P+V,S=P+'suoni',own=u=>caches.open(C).then(c=>c.match(u)),ab=u=>new URL(u,self.registration.scope).href;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>/\?v=/.test(u)?u:new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==C&&x!==S).map(x=>caches.delete(x)))).then(()=>caches.open(S)).then(c=>c.keys().then(k=>{const ok=AUD.map(ab);return Promise.all(k.filter(r=>!ok.includes(r.url)).map(r=>c.delete(r)))}).then(()=>self.clients.claim()).then(()=>AUD.slice(0,SUB).reduce((p,u)=>p.then(()=>c.match(u)).then(m=>m||c.add(u)),Promise.resolve())).catch(()=>{})))});
const suono=r=>caches.open(S).then(c=>c.match(r).then(m=>m||fetch(r).then(q=>{if(q.ok)c.put(r,q.clone()).catch(()=>{});return q})));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(/\/suoni\/\w+\.mp3$/.test(u.pathname)){e.respondWith(suono(r));return}
 const put=res=>{if(res.ok){const cp=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,cp)))}return res},home=u.pathname.endsWith('/')||u.pathname.endsWith('/index.html');
 if(r.mode==='navigate'||home||u.pathname.endsWith('.html')){e.respondWith(fetch(r).then(res=>home?res:put(res)).catch(()=>own(r).then(m=>m||own('./index.html')).then(m=>m||Response.error())));return}
 e.respondWith(own(r).then(m=>m||fetch(r).then(put)))});
