/* Rover Assault · audio (8.6.0). Specifica e direzione: docs/audio.md. Musica ed effetti stanno in suoni/*.mp3, generati da tools/audio.
   Qui c'e' solo la regia: chi suona, quando, quanto forte. Nessun suono viene calcolato durante la corsa.
   - ogni file e' una fila di piccoli mp3; SU dice dove comincia ognuno. Gli effetti si decodificano in anticipo, la musica un segmento alla volta (la memoria resta costante).
   - la musica ha due gruppi suonati insieme: A sempre, B quando si combatte.
   - un errore audio non ferma mai il gioco: ogni chiamata passa da ev(). */
(function(){
'use strict';
/*SU*/
/*SU_END*/
const W=window,AC=W.AudioContext||W.webkitAudioContext,OA=W.OfflineAudioContext||W.webkitOfflineAudioContext,FR=32000;
let cx=null,oc=null,ready=false,eco=false,hid=false,off=0,offOk=false,now=0;
const prefs={mv:1,sv:1},rnd=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>v<a?a:v>b?b:v;
const N={};/* nodi fissi */
/* ================= FILE ================= */
const PK={},CORSA=!!W.fetch&&!!W.location&&W.location.protocol!=='file:';/* aperto da disco il browser non fa leggere i file: il gioco resta muto senza errori */
function pack(k,dopo){const P=PK[k]||(PK[k]={b:null,go:0,err:0,cb:[]});if(P.b){dopo&&dopo();return}if(dopo)P.cb.push(dopo);
 if(P.go||!CORSA||!SU.p[k]||P.err&&performance.now()<P.err)return;P.go=1;
 fetch(SU.p[k]).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>{P.b=b;P.go=0;const c=P.cb;P.cb=[];for(const f of c)f()}).catch(()=>{P.go=0;P.cb=[];P.err=performance.now()+15000})}
function decode(k,o,n,f){const b=PK[k]&&PK[k].b;if(!b||!oc)return;const c=b.slice(o,o+n);try{const p=oc.decodeAudioData(c,f,()=>f(null));if(p&&p.catch)p.catch(()=>{})}catch(e){f(null)}}
/* alcuni browser lasciano un po' di silenzio in testa agli mp3: lo si misura una volta su un segnale di prova */
function misura(f){const c=SU.cal;decode('c',c[0],c[1],b=>{if(b){const d=b.getChannelData(0);let m=0,j=0;for(let i=0;i<d.length;i++){const v=Math.abs(d[i]);if(v>m){m=v;j=i}}off=cl(j/b.sampleRate-c[2],0,.12)}offOk=true;f()})}
/* effetti: nome -> buffer pronti. Coda con due decodifiche alla volta, cosi' non si sente e non si vede */
const FX={},Q=[];let qn=0;
function coda(){while(qn<2&&Q.length){const q=Q.shift(),v=q[0].i[q[1]];if(q[0].b[q[1]])continue;qn++;decode(q[0].p,v[0],v[1],b=>{qn--;if(b)q[0].b[q[1]]=b;coda()})}}
for(const n in SU.f){const d=SU.f[n];FX[n]={p:d[0],i:d[1],l:d[2]||0,z:d[3]||0,b:[],u:-1,t:0}}
/* i suoni lunghi e rari si decodificano quando servono; in memoria restano gli ultimi 26 */
const RAR=[];function subito(e,i,f){const v=e.i[i];if(!PK[e.p]||!PK[e.p].b){pack(e.p);return}decode(e.p,v[0],v[1],b=>{if(!b)return;e.b[i]=b;RAR.push([e,i]);if(RAR.length>26){const r=RAR.shift();r[0].b[r[1]]=null}if(f)f()})}
function carica(k){pack(k,()=>{const f=()=>{for(const n in FX){const e=FX[n];if(e.p===k&&!e.z)for(let i=0;i<e.i.length;i++)if(!e.b[i])Q.push([e,i])}coda()};offOk?f():pack('c',()=>misura(f))})}
function libera(k){for(const n in FX)if(FX[n].p===k)FX[n].b.length=0;for(let i=Q.length-1;i>=0;i--)if(Q[i][0].p===k)Q.splice(i,1);if(PK[k])PK[k].b=null}
/* ================= BANCO ================= */
function gn(v,to){const g=cx.createGain();g.gain.value=v;if(to)g.connect(to);return g}
function pannelli(to){const a=[];for(let i=0;i<7;i++){let p;if(cx.createStereoPanner){p=cx.createStereoPanner();p.pan.value=(i-3)*.25;p.connect(to)}else p=to;a.push(p)}return a}
function banco(){
 const lim=cx.createDynamicsCompressor();lim.threshold.value=-7;lim.knee.value=5;lim.ratio.value=14;lim.attack.value=.002;lim.release.value=.13;lim.connect(cx.destination);N.lim=lim;N.tot=gn(1,lim);
 N.mus=gn(0,N.tot);N.muF=cx.createBiquadFilter();N.muF.type='lowpass';N.muF.frequency.value=18000;N.muF.Q.value=.4;N.muF.connect(N.mus);N.muD=gn(1,N.muF);
 N.sfx=gn(0,N.tot);
 /* armi e colpi (tanti, si abbassano quando c'e' pericolo), azione, segnali importanti, menu */
 N.arm=gn(1,N.sfx);N.az=gn(1,N.sfx);N.su=gn(1,N.sfx);N.pArm=pannelli(N.arm);N.pAz=pannelli(N.az);N.pSu=pannelli(N.su);
 N.far=cx.createBiquadFilter();N.far.type='lowpass';N.far.frequency.value=2400;N.far.connect(N.az);
 N.amb=gn(0,N.sfx)}
const voci={n:0};function fine(){voci.n--;this.disconnect&&this.disconnect();this._g&&this._g.disconnect()}
/* g volume, x -5..5, z -60..0, r altezza (1 = originale), b gruppo, d ritardo, m attesa minima fra due uguali, k variante */
function play(n,g,x,z,r,b,d,m,k,k0){
 if(!ready||prefs.sv<=0||hid||cx.state!=='running')return null;const e=FX[n];if(!e)return null;const L=e.i.length,t=now+(d||0);
 if(t-e.t<(m||0))return null;const pr=b===N.pSu;if(voci.n>(eco?20:34)&&!pr||voci.n>46)return null;
 let i=k!=null?k%L:L>1?Math.floor(Math.random()*(L-1)):0;if(k==null&&L>1&&i>=e.u)i++;if(i>=L)i=0;let q=e.b[i]||e.b[0];if(!q){if(!PK[e.p]||!PK[e.p].b){const st=e.p==='s'&&!k0,T1=t;pack(e.p,st?()=>{now=cx.currentTime;if(now-T1<3)play(n,g,x,z,r,b,0,0,i,0)}:null)}else if(e.z&&!k0){const T0=t;e.u=i;e.t=t;subito(e,i,()=>{now=cx.currentTime;if(now-T0<.35){e.t=0;play(n,g,x,z,r,b,Math.max(0,T0-now),0,i,1)}})}return null}
 e.u=i;e.t=t;let v=g==null?1:g,o=b||N.pAz,to;const zz=z==null?0:-z;if(zz>4){v*=1/(1+(zz-4)*.045)}
 to=zz>24&&!pr?N.far:o===N.sfx?o:o[cl(Math.round((x||0)*.6),-3,3)+3];
 const s=cx.createBufferSource(),G=cx.createGain();s.buffer=q;s.playbackRate.value=(r||1)*((k==null||k0)&&!r?rnd(.965,1.035):1);G.gain.value=v;s.connect(G);G.connect(to);s._g=G;s.onended=fine;voci.n++;s.start(t,off);return s}
/* abbassa la musica (e le armi) per lasciare passare un suono importante */
let dk=0;function duck(k,s,arm){if(!ready)return;const p=N.muD.gain;if(k<dk&&now<N.dT)return;dk=k;N.dT=now+s;p.cancelScheduledValues(now);p.setTargetAtTime(1-k,now,.03);p.setTargetAtTime(1,now+s,.35);
 if(arm){const a=N.arm.gain;a.cancelScheduledValues(now);a.setTargetAtTime(1-arm,now,.02);a.setTargetAtTime(1,now+s*.7,.15)}}N.dT=0;
/* suoni continui */
const LP={};function loop(n,g,r,to){let o=LP[n];if(g<=.003){if(o&&o.s){if(!o.off){o.g.gain.setTargetAtTime(0,now,.09);o.off=now}else if(now-o.off>.8){try{o.s.stop()}catch(e){}o.s.disconnect();o.g.disconnect();o.s=null}}return}
 if(!ready||prefs.sv<=0)return;if(!o)o=LP[n]={s:null,g:null,t:0,v:0,r:0,off:0};
 if(!o.s){const e=FX[n],q=e&&e.b[0];if(!q){if(e&&PK[e.p]&&!PK[e.p].b)pack(e.p);return}const s=cx.createBufferSource();s.buffer=q;s.loop=true;s.loopStart=off+.12;s.loopEnd=off+.12+e.l;o.g=gn(0,to||N.az);s.connect(o.g);s.playbackRate.value=r||1;s.start(now,off+.12+Math.random()*e.l*.8);o.s=s;o.v=-1;o.off=0}
 if(o.off){o.off=0;o.v=-1}if(now-o.t<.06)return;
 if(Math.abs(o.v-g)>.012){o.v=g;o.t=now;o.g.gain.setTargetAtTime(g,now,.07)}if(r&&Math.abs(o.r-r)>.006){o.r=r;o.t=now;o.s.playbackRate.setTargetAtTime(r,now,.06)}}
/* ================= MUSICA ================= */
const MU={o:null,want:null,b:0,bT:-1,pos:{},seg:{},ord:[],ferma:0,f:0};
function segBuf(id,i,f){const S=SU.m[id],q=S.s[i],k=id+i;let o=MU.seg[k];if(!o){o=MU.seg[k]={a:null,b:null,n:q[3]?2:1,cb:[]};MU.ord.push(k);while(MU.ord.length>4){const w=MU.ord.shift();if(w!==k)delete MU.seg[w]}
  const ok=()=>{if(--o.n<=0){const c=o.cb;o.cb=null;for(const g of c)g(o)}},go=()=>{decode(S.p,q[2][0],q[2][1],b=>{o.a=b;ok()});if(q[3])decode(S.p,q[3][0],q[3][1],b=>{o.b=b;ok()})};
  pack(S.p,()=>offOk?go():pack('c',()=>misura(go)))}
 if(f){if(o.cb)o.cb.push(f);else f(o)}}
function prossimo(S,i){const n=S.s.length,s=S.da||0;if(S.una)return i+1<n?i+1:-1;let j=i+1;if(j>=n)j=s;if(MU.o&&MU.o.giri>n&&n-s>3&&Math.random()<.3){j++;if(j>=n)j=s}return j}
function suona(id,fade,rit){
 stopMus(fade==null?1.2:fade);if(!id||!ready||prefs.mv<=0){MU.o=null;return}
 const S=SU.m[id];if(!S)return;const g=gn(S.g||1,N.muD),o={id,S,g,A:gn(1,g),B:gn(MU.b,g),i:0,t:0,giri:0,ss:[],pr:0,late:rit||0};o.i=S.una?0:MU.pos[id]!=null&&!S.capo?MU.pos[id]:0;if(o.i>=S.s.length||o.i<0)o.i=S.da||0;MU.o=o;MU.bT=-1;pompa()}
function stopMus(f){const o=MU.o;if(!o)return;MU.o=null;const t=cx.currentTime;o.g.gain.cancelScheduledValues(t);o.g.gain.setValueAtTime(o.g.gain.value,t);o.g.gain.linearRampToValueAtTime(0,t+f);for(const s of o.ss)try{s.stop(t+f+.05)}catch(e){}setTimeout(()=>{try{o.g.disconnect()}catch(e){}},f*1000+400)}
function pompa(){const o=MU.o;if(!o||!ready||cx.state!=='running')return;const t=cx.currentTime;if(o.pr||o.i<0)return;if(o.t&&o.t-t>3.5)return;o.pr=1;const i=o.i;
 segBuf(o.id,i,b=>{if(MU.o!==o)return;o.pr=0;if(!b.a){delete MU.seg[o.id+i];o.i=prossimo(o.S,i);o.t=0;return}const q=o.S.s[i],n=cx.currentTime;if(!o.t)o.t=n+.06+o.late;let a=0;if(o.t<n){a=n+.03-o.t;if(a>q[1]){o.t=n+.05;a=0}}
  for(const k of['a','b']){if(!b[k])continue;const s=cx.createBufferSource();s.buffer=b[k];s.connect(k==='a'?o.A:o.B);s.start(o.t+a,off+a);s.onended=()=>{s.disconnect();const j=o.ss.indexOf(s);if(j>=0)o.ss.splice(j,1)};o.ss.push(s)}
  o.sc=q[4];o.giri++;MU.pos[o.id]=i;o.t+=q[1];o.i=prossimo(o.S,i);if(o.i>=0){MU.pos[o.id]=o.i;const nx=o.i;setTimeout(()=>{if(MU.o===o)segBuf(o.id,nx)},Math.max(0,(q[1]-7)*1000))}})}
/* nastro che si ferma: la morte del rover */
function nastro(){const o=MU.o;if(!o)return;const t=cx.currentTime;for(const s of o.ss)try{s.playbackRate.cancelScheduledValues(t);s.playbackRate.setValueAtTime(1,t);s.playbackRate.linearRampToValueAtTime(.35,t+1.3)}catch(e){}stopMus(1.35);MU.ferma=1}
/* note in accordo con quello che sta suonando: do = 0 */
const SCB=[2,6,9];let gi=0,giT=0;function tono(base,su){const o=MU.o,s=o&&o.sc||SCB;if(now-giT>1.1)gi=0;giT=now;const L=s.length,i=su?gi++:Math.floor(Math.random()*L*2);let m=60+s[i%L]+12*Math.min(2,Math.floor(i/L));while(m<base-5)m+=12;while(m>base+(su?14:9))m-=12;return Math.pow(2,(m-base)/12)}
/* ================= DOVE SIAMO ================= */
const SC={n:'',pl:-1,pk:-1,hold:0,cal:-1,low:0,x:0,win:0,ferve:0};
const CLI={dust:0,snow:1,spore:2,ember:3,spark:4};
function pianeta(p){if(SC.pk===p)return;const v=SC.pk;SC.pk=p;if(v>=0)libera('p'+v);carica('p'+p)}
function scena(n,c){
 const pl=c.planet;if(pl!==SC.pl){SC.pl=pl;SC.hold=0;SC.cambio=now}
 const inCorsa=n==='strada'||n==='arena'||n==='boss'||n==='mercante'||n==='decollo';if(n!=='base'&&n!=='casino'&&n!=='mercante')pianeta(pl);
 if(n!=='strada'&&n!=='arena'&&n!=='boss')SC.hold=0;if(c.state==='count'||c.state==='wait'||c.state==='intro')if(n!=='boss')SC.hold=0;
 if(!c.dying)MU.ferma=0;
 /* si scarica in anticipo cio' che serve fra poco */
 if(n!==SC.n){if(n==='boss'&&pl<4)pack('p'+(pl+1));if(n==='base')setTimeout(()=>pack('p'+SC.pl),2500);if(n==='strada')setTimeout(()=>{pack('l');pack('z')},6000)}
 let w=MU.want,b=0,cal=0,f=1.2;
 if(c.sto){w=c.sto===2?'finale':null;f=.8;pack('s')}
 else if(MU.ferma||SC.hold)w=null;
 else if(n==='base')w='base';
 else if(n==='strada'||n==='arena'){w='m'+pl;b=n==='arena'?1:.16+.5*SC.ferve;if(c.state==='count'||c.state==='wait'||c.state==='intro')b=0}
 else if(n==='boss'){if(c.cine||c.rientro<.55){w=null;f=.7}else{w='b'+pl;b=c.bossPhase>1?1:c.bossHp<.75?.35:.15}}
 else if(n==='mercante')w='zarko';else if(n==='casino')w='casino';
 else if(n==='santuario')w='l_sant';else if(n==='patto')w='l_patto';else if(n==='armeria')w='l_arm';
 else if(n==='volo'||n==='decollo'){w=MU.want==='volo'?'volo':null;f=1.6}
 else if(n==='fine'){w=c.hp>0?'vinta':'persa';f=.6}
 else if(n==='niente')w=MU.want;else{w='m'+pl;cal=.6}/* premi, rover caduto: la strada, piu' lontana */
 if(c.pause)cal=1;else if(c.state==='evo'){cal=.8;b=0}else if(c.fork){cal=.5;b=0}else if(inCorsa&&c.hp<.28&&!c.dying)cal=Math.max(cal,.25);
 if(w!==MU.want||w&&!MU.o&&prefs.mv>0){MU.want=w;suona(w,f,n==='boss'?0:.0)}
 if(Math.abs(b-MU.b)>.02&&MU.o&&now-MU.bT>.25){MU.b=b;MU.bT=now;MU.o.B.gain.setTargetAtTime(b,now,b>MU.o.lb?.35:1.3);MU.o.lb=b}
 if(cal!==SC.cal){SC.cal=cal;N.muF.frequency.setTargetAtTime(cal>=1?520:cal>=.8?900:cal>=.6?1500:cal>=.5?2200:cal>0?5200:18000,now,.12);const p=N.mus.gain;p.setTargetAtTime(volM()*(1-.35*cal),now,.15)}
 const am=inCorsa&&!c.pause&&!eco?(MU.want&&n!=='decollo'?.75:1.25):0;for(let i=0;i<5;i++)loop('amb'+i,i===pl?am:0,1,N.sfx);
 SC.n=n}
const curva=v=>v<=0?0:Math.pow(cl(v,0,1),1.7),volM=()=>curva(prefs.mv)*SU.vm,volS=()=>curva(prefs.sv)*SU.vs;
function volumi(){if(!cx)return;const t=cx.currentTime;N.mus.gain.cancelScheduledValues(t);N.sfx.gain.cancelScheduledValues(t);N.mus.gain.setTargetAtTime(volM(),t,.03);N.sfx.gain.setTargetAtTime(volS(),t,.03);SC.cal=-1;
 if(prefs.mv<=0){N.mus.gain.setValueAtTime(0,t+.15);if(MU.o)suona(null,.1);MU.want=null}if(prefs.sv<=0){N.sfx.gain.setValueAtTime(0,t+.15);for(const k in LP){const o=LP[k];if(o.s){try{o.s.stop()}catch(e){}o.s=null}}}
 if(prefs.mv<=0&&prefs.sv<=0)cx.suspend&&cx.suspend();else sveglia()}
function sveglia(){if(!cx||hid||prefs.mv<=0&&prefs.sv<=0)return;if(cx.state!=='running'&&cx.state!=='closed'){try{const p=cx.resume();p&&p.catch&&p.catch(()=>{})}catch(e){}}}
/* ================= EVENTI ================= */
const note=(k,a)=>{const L=W.__sndLog;if(L)L.push([k,Array.prototype.slice.call(a),Math.round(performance.now())])};
const A=(n,g,x,z,r,m)=>play(n,g,x,z,r,N.pArm,0,m),Z=(n,g,x,z,r,m)=>play(n,g,x,z,r,N.pAz,0,m),U=(n,g,x,z,r,m,d)=>play(n,g,x,z,r,N.pSu,d||0,m),I=(n,g,r,k,d)=>play(n,g,0,0,r,N.pSu,d||0,.02,k);
const POP=['pop','popG','popM','pop','popG'],HM=['hit_pietra','hit_ghiaccio','hit_legno','hit_basalto','hit_molle'],GR={corazzato:1,torretta:1,bombarda:1};
const pp=()=>cl(SC.pl,0,4);
/* armi: [effetto, volume, attesa minima] */
const SH={drone:['drone',1,.05],dmissile:['dmissile',1,.1],blasterC:['blasterC',1,.05],blasterH:['blasterH',1,.05],blasterR:['blasterR',1,.2],fulmine:['fulmine',1,.06],fulmineS:['fulmineS',1,.045],gatV:['gatV',1,.2],perforante:['perforante',1,.06],perfR:['perfR',1,.1],perfH:['perfH',1,.05],ventaglio:['ventaglio',1,.08],aculei:['aculei',1,.045],acuB:['acuB',1,.08],acuR:['acuR',1,.2],
 ricerca:['ricerca',1,.05],ricB:['ricB',1,.1],ricL:['ricL',1,.05],ricF:['ricF',1,.15],ricH:['ricH',1,.05],ricX:['ricX',1,.1],fiaB:['fiaB',1,.3],fiaC:['fiaC',1,.07],fiaX:['fiaX',1,.07],fiaW:['fiaW',1,.3],sonico:['sonico',1,.1],sonB:['sonB',1,.2],sonC:['sonC',1,.04],sonR:['sonR',1,.05],gelS:['gelS',1,.05],gelF:['gelF',1,.06],gelC:['gelC',1,.08],rugF:['rugF',1,.06],rugP:['rugP',1,.06]};
/* 0 = muto per scelta dell'utente (8.4.0): nessun suono avvisa di un colpo in arrivo, lo dicono i segni a terra */
const ES={bullone:'es_sasso',tracciante:'es_spine',lock:0,colata:'es_lob',zanna:'es_cristallo',split:'es_spezza',fiocco:'es_spezza',aurora:'es_aurora',bounce:'es_rimb',ricochet:'es_rimb',seme:'es_seme',aculeo:'es_spine',bolla:'es_bolla',masso:'es_sasso',lapillo:'es_magma',cenere:'es_lob',meteora:'es_magma',gravita:'es_vuoto',rifrazione:'es_riflesso',ombra:'es_vuoto',lamento:'es_lamento',ferraglia:'es_sasso',gemma:'es_cristallo',grandine:'es_cristallo',baccello:'es_seme',inchiostro:'es_bolla',sporamadre:'es_bolla',linfa:'es_bolla',grido:'es_lamento',frammento:'es_vuoto',fuocodrago:'es_lamento',nota:'es_riflesso',lacrima:'es_vuoto',abisso:'es_vuoto',pungiglione:'es_spine',
 h_metal:'h_pietra',h_zap:'h_zap',h_splash:'h_lava',h_ice:'h_ghiaccio',h_glare:'h_luce',h_spore:'h_spora',h_prick:'h_punta',h_acid:'h_acido',h_goo:'h_molle',h_lava:'h_lava',h_ash:'h_cenere',h_quake:'h_scossa',h_void:'h_vuoto',h_crystal:'h_ghiaccio',h_ghost:'h_fantasma',knock:'spinta',zone:'zona'};
const BX={crystalBreak:'bx_vetro',sporePuff:'bx_spora',spit:'bx_sputo',crack:'bx_crepa',mantisLand:'bx_tonfo',mantisJump:'bx_salto',erupt:'bx_emerge',burrow:'bx_scava',step:'bx_passo',phoenixCry:'bx_fenice',phoenixDive:'bx_picchiata',ghostOut:'bx_via',ghostIn:'bx_qui',eyeCharge:0,eyeBeam:'bx_raggio',eruption:'bx_eruz'};
const HOME={good:'h_buono',tick:'h_tac',close:'h_chiudi',armor:'corazza',toggle:'h_su',planet:'h_pianeta',deny:'no',whoosh:'titolo',weapon:'arma',dossier:'h_scheda',title:'h_soffio',hub:'h_soffio',boot:'h_boot',cp:'h_soffio',ar:'h_soffio',rotate:'h_tac',slider:'h_tac'};
const MK={huff:'z_sbuffo',show:'z_mostra',cash:'z_cassa',reroll:'z_merce',sold:'z_venduto',tap:'z_tocco',rage:'z_furia',slam:'z_pugno',hiss:'z_soffio',hop:'c_salto',tik:'c_tik',chip:'c_fiche',toss:'c_lancio',win:'c_vinto',lost:'c_perso',jack:'c_jack',card:'c_carta',cup:'c_tazza',dice:'c_dado',rat:'c_scuote',lever:'c_leva',stop:'c_ferma',spin:'c_gira',roll:'c_rulla',whis:'c_fischia'};
const ST={dot:'st_brucia',steer:'st_colla',jam:'st_scossa',eye:'st_buio'};
/* boss: [effetto, volume, quanto si abbassa la musica, per quanto] */
const AR={column:0,warn:0,bossAlarm:['b_allarme',1,.7,2.2],gxEntry:['gxEntry',1,.4,1],bossPhase:['b_furia',1,.75,1.4],bossCharge:0,bossShot:['b_sparo',1,0,0],bossClear:['b_vinto',1,.6,2],vsDie:['vsDie',1,.9,5],vsLull:['vsLull',1,.5,1.4],vsStars:['vsStars',1,.3,.8],vsClap:['vsClap',1,.3,.5],wfSurge:['surge',1,.3,.8],wfRoar:['b_ruggito0',1,.6,1.2],wfErupt:['erutta',1,.6,1],bhOpen:['bh_apre',1,0,0],bhCharge:['bh_carica',1,0,0],bhLock:['bh_chiude',1,.4,.5]};
/* evoluzione: start (0 s), charge (1,35), boom (2,45), done. part, pop e clank servono a trofei e nuclei */
const EVO={start:'ev_start',charge:'ev_charge',boom:'ev_boom',milestone:'ev_mile',done:'ev_done',clank:'ev_clank',part:'ev_part',pop:'ev_pop'};
const E={
 shot(id,x,L,k){if(id==='blaster'){A('blaster',1+.02*Math.min(L||1,10),x,0,0,.05);if(L>=5&&Math.random()<.12)A('blasterK',.45,x);return}if(id==='gatling'){A(k>.85?'gatlingH':'gatling',.8+.3*(k||0),x,0,rnd(.96,1.02)*(1+.12*(k||0)),.04);return}
  if(id==='perfH'){A('perfH',1,x,0,1+.06*Math.min(x||0,0),.05);return}const s=SH[id];if(s)A(s[0],s[1]*(id==='rugF'||id==='rugP'?cl(L||1,.35,1):1),x,0,0,s[2]);if(id==='ventaglio'||id==='sonB'||id==='ricX')duck(.18,.12)},
 charge(){},drone(i){Z('droneSu',1,0,0,0,.08)},droneBack(){Z('droneGiu',1,0,0,0,.1)},
 hit(x,z,b,w){if(w==='fiamma'&&Math.random()<.7)return;const f=voci.n>18?.6:.85;if(b)A('hit_grosso',f,x,z*.5,0,.06);else A(HM[pp()],f,x,z*.5,0,.055)},
 edie(t,x,z,sz){const p=pp(),g=GR[t]||sz>1.1;SC.ferve=Math.min(1,SC.ferve+.13);Z('e'+p+(g?'_g':'_p'),1,x,z*.6,0,g?.05:.045);const po=POP[p];play(po,g?1.1:.9,x,z*.4,tono(po==='popM'?62:po==='popG'?86:74,true),N.pAz,.02,.06)},
 boom(x,z,f,g){if(g)Z('boomG',cl(.7+.3*(f||1),.5,1.2),x,z*.5,0,.09);else Z('boom',cl(.55+.5*(f||.6),.5,1.1),x,z*.5,0,.05);if(g)duck(.25,.25)},
 crate(x,z,r){Z(r?'cassaR':'cassa',1,x,z*.5)},bossPlate(p,x,u){U('piastra',u?1.15:1,x);duck(.3,.3)},
 idle(t,x,z){if(String(t).lastIndexOf('boss',0)===0||String(t).lastIndexOf('mini',0)===0)return;if(Math.random()<.55)Z('v'+pp()+(GR[t]?'_g':'_p'),.9,x,z*.7,0,.35)},warp(x,z){Z('comparsa',1,x,(z||-20)*.5,0,.09)},eshot(x,z){Z('sparoN',1,x,z*.6,0,.07)},shell(x,z){Z('mortaio',1,x,z*.6,0,.07)},
 es(id,x,z){const n=ES[id];if(!n)return;const h=id.charCodeAt(0)===104&&id[1]==='_';(h?U:Z)(n,h?.9:1,x,(z||0)*.55,0,.06);},
 bx(id,x,z){const n=BX[id];if(n)Z(n,1,x,(z||0)*.5,0,.08)},
 fall(){},whizz(x,b){Z(b?'sibiloG':'sibilo',1,x,0,0,.08)},whoosh(x,t){Z(t==='sciame'?'passaggio':'passaggioG',t==='sciame'?1:.85,x,0,0,.12)},
 hurt(f){U(f?'maleF':'male',1);duck(f?.6:.4,f?.6:.35,.6)},heartbeat(){U('cuore',1);duck(.15,.3,.35)},alarm(){U('allarme',.8)},shield(){U('para',1,0,0,0,.06);duck(.25,.2,.4)},shieldUp(){Z('scudoSu',1,0,0,0,.2)},wardUp(){Z('veloSu',1,0,0,0,.2)},feed(){Z('vita',1,0,0,0,.25)},
 lastStand(){U('nonAncora',1);duck(.9,1.6,.8)},die(){U('muori',1);if(ready)nastro()},hop(){Z('salta',1,0,0,0,.1)},land(x,z){Z('atterra',x==null?1:.8,x,(z||0)*.5,0,.08)},tread(){Z('cingoli',.8,0,0,0,.1)},servo(){Z('servo',1,0,0,0,.09)},
 st(m){U(ST[m]||'blocco',1,0,0,0,.3);duck(.3,.35,.3)},
 intro(){Z('intro',1)},rev(){Z('riparte',1,0,0,0,.4)},count(n){I(n>0?'conta':'via',1,n>0?1-.0*n:1)},wave(){U('ondata',.9,0,0,0,.5);duck(.3,.6)},arena(){U('arena',1,0,0,0,.5);duck(.5,1.1)},arenaClear(){U('arenaOk',1,0,0,0,.5);duck(.45,1.2)},walls(u){Z(u?'muriSu':'muriGiu',1,0,0,0,.4)},gate(){Z('varco',1,0,0,0,.2)},branch(){Z('ramo',1,0,0,0,.2)},
 lvup(){U('livello',1,0,0,0,.2);duck(.3,.5)},thunder(){Z('tuono',.9,rnd(-4,4),0,0,1);duck(.2,.6)},ambience(c){if(CLI[c]!=null&&SC.n&&SC.n!=='base')pianeta(CLI[c])},firework(x){Z('fuochi',1,x)},
 bossPl(p){pianeta(p);segBuf('b'+p,0)},rage(){/* la voce della furia arriva con bossPhase */},
 ar(id,x,v,q){const p=pp();if(id==='bhTick'){play('bh_tac',.8+.3*(x===0?v||0:0),0,0,Math.pow(2,Math.round((v||0)*12)/12),N.pSu,0,.03);return}
  if(id==='bossRoar'){U('b_ruggito'+p,1,x*.4,0,0,.6);duck(.7,1.4,.4);return}if(id==='bossRise'){U('b_nasce'+p,1,x*.4,0,0,.5);duck(.5,1);return}if(id==='bossCall'){U('b_urlo'+p,.9,x*.4,0,0,.3);duck(.4,.6);return}
  if(id.lastIndexOf('bossSlam',0)===0){U('b_colpo'+p,1,x*.6,0,0,.07);duck(.35,.35);return}if(id==='bossDie'){if(SC.n==='boss'||MU.want==='b'+p){SC.hold=1;suona(null,.35);MU.want=null}U('b_morte'+p,1);return}
  if(id==='bossClear'){SC.hold=1;U('b_vinto',1);return}if(id.lastIndexOf('column',0)===0){Z('cade'+id[6],1,x,0,0,.08);return}
  if(id==='wfGrind'){Z('wfGrind',.25+.9*(v||.5),(x||0)*4,0,.85+.3*(v||.5),.07);return}if(id==='wfThud'){U('wfThud',.5+.6*(v||1),(x||0)*4,0,0,.08);return}
  if(id==='niShard'||id==='vrDrum'||id==='vsEye'){I(id,1,1,v);return}if(id==='vsBeat'){U('vsBeat',.4+.7*(v||.5),0,0,1+.12*(v||0));return}if(id==='dsBeat'){U('dsBeat',.7+.1*(v||0));return}
  const m=AR[id];if(m){U(m[0],m[1],(x||0)*.6,0,0,.08);if(m[2])duck(m[2],m[3])}else if(FX[id])U(id,1,cl(x||0,-1.3,1.3)*3,0,0,FX[id].z?.6:.05)},
 rg(id,x,z){if(id==='soul'){Z('anima',1,x||0,0,tono(74,true),.045);return}if(id==='note'){Z('rg_note',1,0,0,Math.pow(2,[0,2,4,7,9,12][cl((x||1)-1,0,5)]/12));return}const n='rg_'+id;if(!FX[n])return;const b=id==='take'||id==='bless'||id==='pact'||id==='bell';(b?U:Z)(n,1,typeof x==='number'&&id!=='note'?x:0,(z||0)*.5,0,.07);if(b)duck(.4,.9)},
 film(id,o){const n=id==='cade'?'cade':id==='ramo'?'ramo':'f_'+id;const s=FX[n]&&(id==='cade'?Z(n,(o&&o.v||.8)*.8,o&&o.x,-4,0,.12):U(n,o&&o.v||1,o&&o.x||0,0,0,.1));if(o&&o.tag)(TG[o.tag]=TG[o.tag]||[]).push(s);if(id==='fly1'){if(SU.m.volo&&prefs.mv>0){MU.want='volo';suona('volo',.2,.05)}}},
 filmStop(t,f){const L=TG[t];if(!L||!cx)return;for(const s of L)if(s&&s._g)try{s._g.gain.setTargetAtTime(0,cx.currentTime,f||.1)}catch(e){}TG[t]=null;if(MU.want==='volo'){MU.want=null;suona(null,.4)}},
 rocketAt(k){U(k==='ign'?'r_ign':'r_boost',1)},
 shipLand(){U('z_atterra',1)},shipLift(){U('z_decolla',1,0,0,0,.3)},shopBell(){U('z_campana',1,0,0,0,.5)},buy(){U('z_cassa',1,0,0,0,.1)},mercHappy(){U('z_felice',1,0,0,0,.4,.15)},mk(id){const n=MK[id];if(!n)return;U(n,1,0,0,0,.03);if(id==='whis')duck(.4,.6);if(id==='roll')duck(.5,1.4)},
 home(id,v){const n=HOME[id];if(n)I(n,1,1,id==='planet'?v|0:null)},ui(){I('ui',1)},tab(){I('tab',1)},deny(){play('no',1,0,0,1,N.pSu,0,.15)},blip(){play('blip',1,0,0,0,N.pSu,0,.05)},toast(t){play(t==='good'?'avv_buono':t==='bad'||t==='warn'?'avv_male':'avv',1,0,0,1,N.pSu,0,.2)},
 unlock(){U('sblocco',1,0,0,1,.4);duck(.35,.9)},select(){I('arma',1)},armor(){I('corazza',1)},pause(on){I(on?'pausaOn':'pausaOff',1)},over(){},record(){U('record',1,0,0,1,1,.9)},
 ax(id,x,z){Z('gelS',.9,x,(z||0)*.5,0,.06)}};
const TG={},GAS={v:0,g:0,s:0,t:0,on:false};
/* testo dell'ingresso di Numen: una lamella ogni poche lettere */
const ev=(k,f)=>function(){note(k,arguments);if(!ready)return;try{now=cx.currentTime;f.apply(null,arguments)}catch(e){W.__sndErr=k+': '+(e&&e.message)}};
let last=0;
const S={
 get ready(){return ready},
 init(){if(!AC)return false;if(!cx){try{cx=new AC({latencyHint:'interactive'})}catch(e){try{cx=new AC()}catch(q){return false}}
   try{oc=new OA(1,1,FR)}catch(e){try{oc=new OA(1,1,44100)}catch(q){oc=cx}}
   try{banco()}catch(e){return false}ready=true;now=cx.currentTime;carica('c');pack('base');
   setInterval(()=>{try{if(cx.state==='running'&&!hid)pompa()}catch(e){}},400);
   document.addEventListener('visibilitychange',()=>{hid=document.hidden;if(!hid)sveglia()});}
  hid=document.hidden;sveglia();return true},
 setPrefs(m,s){prefs.mv=+m||0;prefs.sv=+s||0;try{volumi()}catch(e){}},setEco(on){eco=!!on},suspend(){hid=true;try{cx&&cx.state==='running'&&cx.suspend()}catch(e){}},
 tick(dt){if(!ready)return;now=cx.currentTime;SC.ferve=Math.max(0,SC.ferve-dt*.16);if(now-last>.25){last=now;try{pompa()}catch(e){}}},
 scene(n,c){if(!ready)return;try{now=cx.currentTime;scena(n,c)}catch(e){W.__sndErr='scene: '+(e&&e.message)}},
 /* motore: ronzio di fondo + spinta. La spinta segue l'accelerazione vera (partenza, ripresa, corsa verso il bivio, dopo la scelta), quindi non servono eventi a parte */
 engine(v,su,on,lat){if(!ready)return;now=cx.currentTime;const k=cl(Math.abs(v)/16,0,1.5),dt=now-GAS.t;
  if(dt>.004){const v1=on?Math.abs(v):0,a=dt<.4?(v1-GAS.v)/dt:0;if(on&&!GAS.on)GAS.g=Math.max(GAS.g,.85);else if(a>1.2&&v1>1)GAS.g=Math.max(GAS.g,cl(a/9,0,1));
   GAS.g*=Math.exp(-dt/(on?.75:.12));GAS.s+=(GAS.g-GAS.s)*(1-Math.exp(-dt/.12));GAS.v=v1;GAS.on=on;GAS.t=now}
  loop('L_motore',on?(.08+.14*k+.16*(su||0)):0,.72+.42*k+.35*(su||0)+Math.min(.12,Math.abs(lat||0)*.012));loop('L_gas',on&&GAS.s>.03?GAS.s:0,.62+.6*cl(k,0,1.3)+.18*GAS.s)},
 rocket(l,a){if(!ready)return;now=cx.currentTime;loop('L_razzo',cl(l||0,0,1.2)*.6,.8+.35*(l||0))},thruster(l){if(!ready)return;loop('L_nave',cl(l||0,0,1),.85+.4*(l||0))},
 charge(k){if(!ready)return;loop('L_carica',k>0?.25+.75*k:0,.7+.8*(k||0))},spin(k){if(!ready)return;loop('L_canne',k>.05?k:0,.6+.8*(k||0))},flame(on,b){if(!ready)return;loop('L_fiamma',on?1:0,1+.25*(b||0),N.arm)},forge(k){},
 evo:{},
 /* prove: stato della regia */
 get _(){return{MU,SC,FX,PK,N,voci,off,cx,SU,play,suona}}
};
for(const k in EVO)S.evo[k]=ev('evo.'+k,k==='part'||k==='pop'||k==='clank'?i=>I(EVO[k],1,1,i|0):k==='boom'?()=>{/* chi salta l'animazione arriva qui prima: la carica si spegne */S.filmStop('evo',.02);U('ev_boom',1,0,0,1);duck(.7,1.2)}:k==='start'||k==='charge'?()=>{if(k==='start')TG.evo=null;(TG.evo=TG.evo||[]).push(U(EVO[k],1,0,0,1,.03))}:()=>U(EVO[k],1,0,0,1,.03));
for(const k in E)if(!S[k])S[k]=ev(k,E[k]);
W.SND=S;
})();
