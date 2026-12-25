/* Suona "a secco" ogni brano (niente audio) e segnala ogni strumento sopra al basso che cambia nota dentro lo stesso accordo: e' cosi' che nasce
   una melodia all'orecchio, anche senza una partitura solista. Chiamato da nolead.py. Uso: node nolead.js [audio.js] */
const fs=require('fs'),f=process.argv[2]||__dirname+'/../../audio.js';let t=fs.readFileSync(f,'utf8');
const i=t.lastIndexOf('const MIXO={}');if(i<0)throw Error('MIXO non trovato');t=t.slice(0,i)+'globalThis.__A={SONGS,HOME,SHOP,SHOPS,MI,UMI,M,HM};'+t.slice(i);
globalThis.window=globalThis;globalThis.performance=globalThis.performance||{now:()=>0};globalThis.document={addEventListener(){},hidden:false};globalThis.addEventListener=()=>{};
try{(0,eval)(t)}catch(e){if(!globalThis.__A)throw e}
const A=globalThis.__A,BASS=new Set(['sub','fbass','walk','reese','gtr','throat']),PERC=new Set(['tom','conga','log','bird','croak','skull']);let ev=[];
for(const[nm,O]of[['',A.MI],['u.',A.UMI]])for(const k in O)O[k]=(at,m)=>{if(BASS.has(k)||PERC.has(k)||m==null)return;if(Array.isArray(m))ev.push([nm+k,at,m.join(',')]);else if(m>=24&&m<=110&&Number.isInteger(m)&&!/kick|snare|clap|hat|ride|shaker|rim|crash|taiko|swell|tamb|anvil|brush|glitch|scrape|drum/.test(k))ev.push([nm+k,at,m])};
const bad=[];/* regole: 1) dentro un accordo, dopo il primo attacco, ogni strumento ripete sempre le stesse note; 2) chi suona una o due note sopra il do4 tiene la stessa nota per tutto il brano. Sotto il re3 (50) e' basso. */
const lo=x=>x.split(/[+,]/).every(m=>+m<=50);
function run(name,ch,bars,play){let seq={},all={};const chiudi=()=>{for(const k in seq){const v=seq[k],n=new Set(v.slice(v.length>2&&v[0].length>v[1].length?1:0).filter(x=>!lo(x)));for(const x of n)if(x.split(/[+,]/).length<3&&x.split(/[+,]/).some(m=>+m>60))(all[k]=all[k]||new Set()).add(x);if(n.size>1)bad.push(name+' '+k+': '+v.slice(0,8).join(' '))}seq={}};
 for(let b=0;b<bars;b++)for(let s=0;s<16;s++){const a=(b*16+s)%ch.length,c=ch[a];if(c.first)chiudi();ev=[];play(a,b,s);
  const g={};for(const[k,at,m]of ev)if(!(typeof m==='number'&&m<=50&&ev.some(e=>e[0]===k&&e[2]>50)))(g[k]=g[k]||[]).push(m);for(const k in g)(seq[k]=seq[k]||[]).push(g[k].join('+'))}chiudi();for(const k in all)if(all[k].size>1)bad.push(name+' '+k+': cambia nota tra un accordo e l altro '+[...all[k]].slice(0,8).join(' '))}
for(const cy of[0,8]){A.M.cycle=cy;for(const S of A.SONGS){run(S.name+' (corsa)',S.ch,32,(a,b,s)=>S.play(a,b,s,0,.1,false,false));run(S.name+' (boss)',S.bch,8,(a,b,s)=>S.play(a,b,s,0,.1,true,false))}}
for(const v of['hub','pl']){A.HM.v=v;run('Base '+v,A.HOME.ch,32,(a,b,s)=>A.HOME.play(a,b,s,0,.1,false,false))}
run('Zarko',A.SHOPS.ch,16,(a,b,s)=>A.SHOP.play(s,b,0,.1,0));
const u=[...new Set(bad)],m={};for(const x of u){const k=x.split(':')[0];m[k]=m[k]||x}
console.log(u.length?Object.values(m).join('\n'):'nessuna linea che si muove');process.exit(u.length?1:0);
