/* Cache per giocare offline. La riga V/CORE la riscrive build.py: V cambia a ogni versione, CORE sono i file che servono per avviare il gioco, con la stessa firma ?v= di index.html.
   La cache si riempie tutta insieme all'installazione (se manca un file l'installazione fallisce e si riprova alla visita dopo), cosi' pagina e script sono sempre della stessa versione.
   Pagina: prima la rete, senza rete la copia. Script e immagini: prima la copia. Si cancellano solo le cache di questo gioco: l'origine e' condivisa con altri siti. */
const V='3d4c5a174a73',CORE=["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./three.min.js?v=f488a0a7bd3f", "./audio.js?v=8bf4c8843b57", "./game.js?v=a687330cfda8", "./fonts.css?v=2c0c632936a9", "./icone.png?v=5d25aa92c1"];
const P='rover-assault-',C=P+V,own=u=>caches.open(C).then(c=>c.match(u));
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>/\?v=/.test(u)?u:new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const put=res=>{if(res.ok){const cp=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,cp)))}return res},home=u.pathname.endsWith('/')||u.pathname.endsWith('/index.html');
 if(r.mode==='navigate'||home||u.pathname.endsWith('.html')){e.respondWith(fetch(r).then(res=>home?res:put(res)).catch(()=>own(r).then(m=>m||own('./index.html')).then(m=>m||Response.error())));return}
 e.respondWith(own(r).then(m=>m||fetch(r).then(put)))});
