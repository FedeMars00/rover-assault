//@@DATA
/* STILI (3.15.0, richiesta utente: oggetti che cambiano il modo di giocare, non i numeri). Tre di movimento (scatto, scia, sfioro) e tre di sparo (carica, ancora, sangue).
   Possono cambiare i comandi (scatto = doppio tocco, carica = si spara lasciando il dito). sfioro e sangue costano un quarto della vita massima: stanno nel patto oscuro.
   h = istruzione mostrata quando si prende l'oggetto, al posto della frase. */
const RSI={
 scatto:{g:'macchine',f:'r',col:0x37e0ff,w:1.5,p:190,n:['Scatto','Dash'],d:['Doppio tocco a sinistra o a destra: scatti di due corsie e tagli ciò che attraversi.','Double-tap left or right: dash two lanes and slice whatever you cross.'],q:['Freni venduti a parte.','Brakes sold separately.'],h:['doppio tocco a sinistra o a destra per scattare','double-tap left or right to dash'],
  ic:'<path d="M3 7h7M2 12h9M3 17h7"/><path d="M12 5l8 7-8 7M16 5l6 7-6 7"/>'},
 scia:{g:'tempesta',f:'r',col:0xff8a3d,w:1.5,p:190,n:['Scia rovente','Scorching Trail'],d:['Muovendoti lanci in avanti una scia di fuoco. Se resti fermo, la tua arma è più debole.','Moving sends a trail of fire forward. Stand still and your weapon weakens.'],q:['Chi si ferma si raffredda.','Stand still and you go cold.'],h:['continua a muoverti per bruciare la strada','keep moving to burn the road'],
  ic:'<path d="M3 19c5 0 4-6 9-6s4-7 9-7"/><path d="M7 13c-2-2-1-4 1-6 0 2 3 3 2 5M15 21c-2-2-1-4 1-6 0 2 3 3 2 5"/>'},
 sfioro:{g:'ombra',f:'p',mh:.25,col:0xc78aff,w:0,p:0,n:['Sfioro','Near Miss'],d:['Ogni colpo o nemico che eviti per un pelo ti carica. Al quinto scoppia una vampata.','Every shot or enemy you barely dodge charges you. The fifth sets off a blast.'],q:['Più vicino. Ancora un po’.','Closer. A little closer.'],h:['passa vicino a colpi e nemici senza farti toccare','pass close to shots and enemies without being touched'],
  ic:'<path d="M12 3v18"/><path d="M8 5c-3 4-3 10 0 14M16 5c3 4 3 10 0 14" stroke-dasharray="3 2"/><circle cx="12" cy="12" r="2.500"/>'},
 carica:{g:'macchine',f:'r',col:0xffe23a,w:1.5,p:200,n:['Colpo carico','Charged Shot'],d:['Tenere premuto non spara più: carica. Quando alzi il dito parte tutto insieme.','Holding no longer fires: it charges. Lift your finger and it all goes at once.'],q:['Trattieni il fiato. E poi no.','Hold your breath. Then don’t.'],h:['tieni premuto per caricare, alza il dito per sparare','hold to charge, lift your finger to fire'],
  ic:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>'},
 ancora:{g:'macchine',f:'r',col:0x8ab8ff,w:1.5,p:190,n:['Ancora','Anchor'],d:['Più resti nella stessa corsia, più la tua arma fa male: fino al doppio. Se ti sposti si azzera.','The longer you hold a lane, the harder your weapon hits: up to double. Moving resets it.'],q:['Pesa quanto una promessa.','Heavy as a promise.'],h:['resta nella stessa corsia per colpire più forte','hold your lane to hit harder'],
  ic:'<circle cx="12" cy="5" r="2"/><path d="M12 7v14M8 11h8M4 14c0 4 4 7 8 7s8-3 8-7M4 14l-1 3M4 14l3 1M20 14l1 3M20 14l-3 1"/>'},
 sangue:{g:'ombra',f:'p',mh:.25,col:0xff6ec7,w:0,p:0,n:['Sangue in canna','Blood in the Barrel'],d:['La tua arma colpisce quasi il doppio, ma sparare consuma vita. Distruggendo nemici la riprendi.','Your weapon hits almost twice as hard, but firing drains health. Kills give it back.'],q:['Ha sete anche lui.','It’s thirsty too.'],h:['sparare consuma vita, distruggere la restituisce','firing drains health, kills restore it'],
  ic:'<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/><path d="M9 14h6M12 11v6"/>'},
};
Object.assign(RGI,RSI);for(const k in RSI)RGF[RSI[k].g].L.push(k);
RGC.push(
 {a:'scatto',b:'sterzata',n:['Taglio siderale','Sidereal Slash'],d:['lo scatto lancia un’onda da ogni corsia attraversata','the dash sends a wave from every lane crossed']},
 {a:'scia',b:'nocciolo',n:['Miccia','Fuse'],d:['le braci della scia esplodono quando si spengono','the trail’s embers explode as they die out']},
 {a:'sfioro',b:'specchio',n:['Riflesso','Reflection'],d:['ogni colpo sfiorato torna al mittente','every shot you barely dodge returns to sender']},
 {a:'carica',b:'prisma',n:['Tridente','Trident'],d:['il colpo carico parte in tre direzioni','the charged shot fires in three directions']},
 {a:'ancora',b:'lumaca',n:['Radici','Roots'],d:['l’ancora si carica al doppio della velocità','the anchor builds twice as fast']},
 {a:'sangue',b:'cuorenero',n:['Trasfusione','Transfusion'],d:['a vita piena il sangue in più diventa scudo','at full health the extra blood becomes a shield']},
);
/* coppie che si annullano a vicenda: non si propongono insieme */
const RSNO=[['scia','ancora'],['scia','lumaca']];
//@@CODE
/* ================= GESTI (3.16.0, richiesta utente: niente oggetti che scattano da soli a tempo) =================
 Un solo posto che legge cosa fa il giocatore; gli oggetti lo consultano. Valgono per un passo: tn (cambio di corsia finito; from = corsia lasciata), big (due corsie in un colpo,
 col segno), cross (strada attraversata da bordo a bordo in meno di 2,5 s), rel (dito alzato: vale i secondi in cui e' stato giu'), near (colpo o nemico evitato per un pelo).
 Durano: hold (secondi nella stessa corsia), lift (secondi col dito alzato), ctr (appena tornati al centro da un bordo), bolt (fulmine carico), dk e ok (nemici distrutti per dado e ombrello). */
const GS={x0:0,from:0,tn:0,tc:0,big:0,bd:0,ox:0,side:0,st:9,cs:0,cross:0,ctr:0,hx:0,hold:0,lift:0,dn:0,rel:0,near:0,nc:0,bolt:0,dk:0,ok:10};
function gsReset(){const x=R.x;GS.x0=GS.ox=GS.hx=GS.from=x;GS.tn=GS.tc=GS.big=GS.bd=GS.side=GS.cs=GS.cross=GS.ctr=GS.hold=GS.lift=GS.dn=GS.rel=GS.near=GS.nc=GS.bolt=GS.dk=0;GS.st=9;GS.ok=10}
function gsTick(dt,live){const x=R.x,v=Math.abs(R.vx),dn=touching||!!keys[' '];GS.tn=GS.big=GS.cross=GS.rel=GS.near=0;if(GS.tc>0)GS.tc-=dt;if(GS.nc>0)GS.nc-=dt;if(GS.ctr>0)GS.ctr-=dt;
 if(dn){GS.dn+=dt;GS.lift=0}else{if(GS.dn>.5&&live)GS.rel=GS.dn;GS.dn=0;GS.lift+=dt}
 if(!live||dying)return;
 if(Math.abs(x-GS.hx)>.7){GS.hx=x;GS.hold=0}else GS.hold+=dt;
 if(Math.abs(x-GS.x0)>1.4&&GS.tc<=0){GS.tn=1;GS.tc=.4;GS.from=GS.x0;GS.x0=x;if(!GS.bolt){GS.bolt=1;if(rgHas('tuono'))fx.spark(x,1,-.6,0xbfeaff,SV.fx?8:4,5)}}else if(v<.5)GS.x0=x;
 if(v<.5){GS.ox=x;GS.bd=0}else if(!GS.bd&&Math.abs(x-GS.ox)>2.6){GS.bd=1;GS.big=Math.sign(x-GS.ox)}
 GS.st+=dt;const s=x<-2.5?-1:x>2.5?1:0;if(s){if(GS.side===-s&&GS.st<2.5)GS.cross=1;GS.side=s;GS.st=0;GS.cs=1}else if(GS.cs&&Math.abs(x)<.8&&v<4){GS.cs=0;if(GS.st<1.5)GS.ctr=2}
 const sf=rgHas('sfioro'),sp=rgHas('specchio');if(!(sf||sp||rgHas('orologio')))return;
 for(let i=eshots.length-1;i>=0;i--){const q=eshots[i];if(q.gz||q.lob||q.z<-.9||q.z>1.1)continue;const d=Math.abs(q.x-x);if(d<=.55||d>=1.9)continue;q.gz=1;GS.near=1;const qx=q.x,qy=q.y,qz=q.z;
  if(sp&&(sf||GS.nc<=0)){GS.nc=.5;put(q.k,q.m);eshots.splice(i,1);rxBack(qx,qz);SND.rg('ward',x)}if(sf){rsGraze(qx,qy,qz);if(RS.gz===0)break}}
 for(const e of enemies)if(e.passed&&!e.gz&&!e.dead&&!e.d.crate&&!e.d.boss&&!e.ram){e.gz=1;if(Math.abs(e.x-x)<2.2+e.d.r*.5){GS.near=1;if(sf){rsGraze(e.x,.7,e.z);if(RS.gz===0)break}}}}
function gsKill(){GS.dk++;if(GS.ok<10&&++GS.ok===10&&rgHas('ombrello')){fx.ring(R.x,1.6,0,0xff7ac0,1.8,.35);SND.rg('ready')}}
/* il nemico piu' robusto nella corsia del rover */
function gsAhead(){let b=null,v=0;for(const e of enemies)if(rxOk(e)&&e.z<-3&&e.z>-34&&Math.abs(e.x-R.x)<.8+e.d.r*.5&&e.hp>v){v=e.hp;b=e}return b}
/* ================= STILI: effetti =================
 Agganci: rsFire (al posto dello sparo con carica), rsDmg (hitE, solo armi), rsPlay (rxPlay), rsKill (rxKill), rsTap/rsUp (tocchi), rsStage/rsPass/rsPlace (luoghi).
 RG.st = 1 se la corsa ha almeno uno stile: senza, il costo e' un confronto. */
const RS={dn:-1e9,up:-1e9,ds:0,cd:0,still:0,sx:0,sc:0,gz:0,c:0,q:0,qt:0,cm:1,iv:.25,full:0,an:0,ax:0,af:0,sg:0,kl:0,ps:0,hT:0};
const rsHas=k=>rgHas(k)||k==='scatto'&&passive('brina');/* Boreale scatta gia' di suo */
const rsFit=id=>!(id==='scatto'&&rsHas(id))&&!RSNO.some(([a,b])=>a===id&&rsHas(b)||b===id&&rsHas(a));
function rsReset(){RS.ds=RS.cd=RS.still=RS.sc=RS.gz=RS.c=RS.q=RS.full=RS.an=RS.af=RS.sg=0;RS.cm=1;RS.sx=RS.ax=R.x}
/* ---------- scatto ---------- */
function rsTap(e){if(state!=='play'||!rsHas('scatto'))return;const n=performance.now(),dbl=n-RS.dn<380&&RS.up>RS.dn&&RS.up-RS.dn<210;RS.dn=n;if(!dbl)return;RS.dn=-1e9;const b=canvas.getBoundingClientRect();rsDash(e.clientX<b.left+b.width/2?-1:1)}
const rsUp=()=>{RS.up=performance.now()};
function rsDash(d){const bo=!rgHas('scatto');/* Boreale: niente taglio, piu' lento a ricaricarsi */if((bo?(R.ward??1)<1:RS.cd>0)||dying||AR.cin)return false;if(bo)wardBreak();const x0=R.x;let x1=clamp(R.tx+d*3.2,-XMAX,XMAX);if(Math.abs(x1-x0)<1)x1=clamp(R.tx-d*3.2,-XMAX,XMAX);R.tx=x1;if(dragId!=null)srx=x1;RS.ds=.2;RS.cd=1;R.inv=Math.max(R.inv||0,bo?.55:.4);
 const a=Math.min(x0,x1)-.7,b=Math.max(x0,x1)+.7,u=rgU();if(!bo)for(const e of enemies)if(rxOk(e)&&e.z>-10&&e.z<2&&e.x>a-e.d.r&&e.x<b+e.d.r){fx.spark(e.x,e.y+.4,e.z,0x37e0ff,7,7);hitE(e,58*u,'@scatto')}
 for(let i=eshots.length-1;i>=0;i--){const q=eshots[i];if(!q.lob&&q.z>-7&&q.z<1.5&&q.x>a&&q.x<b){fx.spark(q.x,q.y,q.z,0x37e0ff,3,3);put(q.k,q.m);eshots.splice(i,1)}}
 for(let i=0;i<3;i++)SG.beam(x0,.45+i*.4,-1-i*2.6,x1,.45+i*.4,-1-i*2.6,i?0x37e0ff:0xffffff,.3-i*.07,.24,1.1);fx.ring(x0,.06,0,0x37e0ff,2,.3);shake(.12);fovKick=2;SND.rg('lance');HAPT.play([14],1);
 if(rgHas('sterzata'))for(let i=0;i<3;i++)addShot('w',0x00e5ff,clamp(lerp(x0,x1,i/2),-3.6,3.6),.7,-1,0,-26,15*u,'@onda',{fn:rgWave,hit:new Set(),w:1.7,kt:0,life:2});return true}
/* correzione per arma (misurata: rilascio al momento giusto = circa 1,35 volte lo sparo normale) */
const RSW={gatling:3.2,fiamma:1.65,fulmine:1.25};
/* ---------- colpo carico: al posto dello sparo. Al massimo parte da solo (piu' debole): chi non alza mai il dito non resta senza arma ---------- */
function rsFire(dt,firing){if(RS.q>0){RS.qt-=dt;while(RS.q>0&&RS.qt<=0){RS.qt+=.034;RS.q--;fire()}return}
 if(firing){const o=RS.c;RS.c=Math.min(2.6,o+dt*Math.min(2,rxRate())/STM.jam);const k=Math.min(1,RS.c/1.7),x=R.x;
  if(SV.fx&&Math.random()<dt*(10+k*26)){const a=rnd(0,6.28),r=1.5-k*.5;SG.add({x:x+Math.cos(a)*r,y:.8+Math.sin(a)*r*.7,z:-1.2,vx:-Math.cos(a)*r*4,vy:-Math.sin(a)*r*2.8,vz:0,life:.24,s0:.1+k*.1,s1:.02,c:CC(0xffe23a),k:1,scroll:0})}
  if(o<1.7&&RS.c>=1.7){fx.ring(x,.8,-1,0xffe23a,1.8,.3);fx.flash(x,.8,-1.2,0xffe23a,1.6,.2);SND.rg('ready');HAPT.play([10],1)}if(RS.c>=2.6)rsShoot(.75);return}
 if(RS.c>.12)rsShoot(1);else RS.c=0}
function rsShoot(m){const c=Math.min(1.7,RS.c),k=c/1.7,x=R.x,u=rgU();RS.c=0;fireT=0;const iv=fire()||.25;RS.iv=iv;const n0=Math.max(1,c/iv),n=Math.min(11,Math.round(n0));RS.cm=m*(1+.35*k)*Math.max(1,n0/n)*(RSW[SV.sel]||1);RS.q=n-1;RS.qt=.034;
 if(k<.35)return;const L=rgHas('prisma')?3:1;for(let i=0;i<L;i++){const v=(i-(L-1)/2)*9,s=addShot('p',0xffe23a,x,.75,-1.4,v,-42,34*u*k*k*m,'@carica',{hit:new Set(),pierce:1,life:1.2});s.m.scale.setScalar(1+k*1.7)}
 fx.flash(x,.8,-1.2,0xffffff,1.4+k*1.6,.16);fx.ring(x,.8,-1,0xffe23a,1.4+k*1.6,.28);shake(.08+k*.2);fovKick=1+k*3;R.rc.v+=8*k;SND.rg('lance');if(k>=1)SND.rg('blast');HAPT.play(k>=1?[24,20,30]:[14],1)}
/* ---------- danno dell'arma ---------- */
function rsDmg(d,wid){if(!WEAPONS[wid])return d;if(rgHas('carica'))d*=RS.cm;if(rgHas('ancora'))d*=1+RS.an;if(rgHas('scia')&&RS.still>1.2)d*=.65;if(RS.sg>0)d*=1.8;return d}
/* ---------- vampata dello sfioro ---------- */
function rsBlast(){RS.gz=0;const x=R.x,u=rgU();rxSweep(0xc78aff,30);SG.flash(x,1,-.5,0xc78aff,4.5,.35);fx.ring(x,.06,0,0xc78aff,12,.5);flashScreen('#c78aff',.25,.35);shake(.2);SND.rg('blast');HAPT.play([20,20,26],1);RG.clr=Math.max(RG.clr,7);for(const e of enemies)if(rxOk(e)&&e.z>-28){fx.spark(e.x,e.y+.4,e.z,0xc78aff,6,6);hitE(e,60*u,'@sfioro')}}
function rsGraze(x,y,z){RS.gz++;fx.spark(x,y,z,0xc78aff,5,5);SG.add({x:R.x,y:1.3,z:0,vx:0,vy:1.4,vz:0,life:.5,s0:.12+RS.gz*.05,s1:0,c:CC(0xc78aff),k:1.1,scroll:0});if(RS.gz>=5)rsBlast();else{dmgNum(R.x,1.9,0,RS.gz+'/5',0xd8b0ff,'st');SND.rg('sel')}}
/* ---------- ogni passo ---------- */
function rsPlay(dt,firing,live,u){const x=R.x;if(RS.cd>0)RS.cd-=dt;if(RS.ds>0){RS.ds-=dt;R.x=damp(R.x,R.tx,24,dt);if(SV.fx)SG.add({x:R.x,y:.6,z:.2,vx:0,vy:0,vz:2,life:.22,s0:.5,s1:.1,c:CC(0x37e0ff),k:.7,scroll:0})}
 RS.still=Math.abs(R.vx)<1?RS.still+dt:0;
 if(rgHas('scia')){RS.sc+=Math.abs(x-RS.sx);if(live&&RS.sc>.85){RS.sc=0;axZone('scia',x,-2,1.15,2.3,34*u,0xff5a1a,'@scia')}for(const q of AX.zones)if(q.kind==='scia'){q.z-=8*dt;for(const e of enemies)if(!(e.sct>T)&&rxOk(e)&&e.y<1.8&&Math.hypot(e.x-q.x,e.z-q.z)<q.r+e.d.r*.6){e.sct=T+.6;axDot(e,20*u,2.2,0xff6a00,'@scia');fx.fire(e.x,e.y+.3,e.z,.6)}if(!q.sp&&q.t>q.life-.12&&rgHas('nocciolo')){q.sp=1;rgQueue(q.x,.5,q.z,0,1)}}}RS.sx=x;
 if(rgHas('ancora')){if(Math.abs(x-RS.ax)>.75){if(RS.an>.35)fx.ring(RS.ax,.06,0,0x8ab8ff,1.6,.25);RS.an=0;RS.ax=x;RS.af=0}else if(live&&firing)RS.an=Math.min(1,RS.an+dt*(rgHas('lumaca')?.5:.25));if(RS.an>=1&&!RS.af){RS.af=1;fx.ring(x,.06,0,0x8ab8ff,2.6,.4);dmgNum(x,2,0,$t('ANCORATO','ANCHORED'),0xa8ccff,'st');SND.rg('ward',x)}
  if(SV.fx&&RS.an>.15&&Math.random()<dt*22*RS.an){const s=Math.random()<.5?-1:1;SG.add({x:x+s*.95,y:.1,z:rnd(-.7,.7),vx:0,vy:rnd(1,2.2),vz:0,life:.4,s0:.08+RS.an*.09,s1:0,c:CC(0x8ab8ff),k:.9,scroll:0})}}
 RS.sg=0;if(rgHas('sangue')&&firing&&live&&!dying){const m=maxHP();if(hp>m*.15){RS.sg=1;hp=Math.max(m*.15,hp-m*.016*dt);if(SV.fx&&Math.random()<dt*14)SG.add({x:x+rnd(-.3,.3),y:.9,z:rnd(-1.2,-.4),vx:0,vy:.5,vz:-3,life:.35,s0:.1,s1:0,c:CC(0xff6ec7),k:.9,scroll:0})}}}
function rsKill(e){if(!rgHas('sangue')||dying)return;const m=maxHP(),v=m*(e.d.boss?.1:e.d.xp>=3?.03:.012),g=Math.min(v,m-hp);hp+=g;if(rgHas('cuorenero')&&v>g&&shield<30)shield=Math.min(30,shield+v-g);if(SV.fx)SG.add({x:e.x,y:e.y+.5,z:e.z,vx:(R.x-e.x)*2.4,vy:.6,vz:-e.z*2.4,life:.4,s0:.16,s1:.05,c:CC(0xff6ec7),k:1,scroll:0})}
/* ================= PATTO OSCURO E SANTUARIO CELESTE (richiesta utente, 25 dicembre 2026) =================
 Il buio cerca chi non si fa colpire: run.ht = colpi presi dall'ultimo boss. La luce cerca chi non lascia passare nessuno: run.cs = tappe ripulite.
 Il patto compare dopo il guardiano o l'inseguimento (5.0.0), il santuario anche dopo un'arena; stessi conteggi per il peso degli archi sulla strada (rgPlan). */
const RSH=10,rsDark=()=>{const k=1-Math.min(1,(run.ht||0)/RSH);return k<=0?0:Math.min(1,.05+.95*k*Math.sqrt(k))},rsLight=()=>Math.min(.9,.32*(run.cs||0));
/* vita persa per pozze, fuoco e veleno: annulla i punti stile e i traguardi senza colpi (run.hq), ma non tocca run.ht, che decide il patto oscuro. Durante l'ingresso del boss i danni sono solo residui di prima e non contano per lui */
function rsDot(){if(!run)return;run.hq=(run.hq||0)+1;const e=AR.boss;if(arena&&arena.bd===1&&e&&e.bs.st!=='enter')RX.bh=1}
function rsHit(){if(!run||Math.abs(run.t-RS.hT)<.5)return;RS.hT=run.t;run.ht=(run.ht||0)+1;run.hq=(run.hq||0)+1}
function rsStage(k){if(k!=='zarko')rkStage();const n=RS.kl,p=RS.ps;RS.kl=RS.ps=0;if(!run||n<5||!(k==='strada'||k==='agguato'||k==='caccia'||k==='passo'))return;const r=n/(n+p);run.cs=(run.cs||0)+(p===0?1:r>=.9?.5:r>=.8?.2:0);
 if(p===0)setTimeout(()=>{if(run&&state==='play'){toast($t('Tappa ripulita: il santuario è più vicino','Stage cleared: the shrine draws closer'),'good')}},900)}
/* uscita da un luogo aperto a fine arena o boss: si torna a guidare senza conto alla rovescia, come dopo un premio */
function rsEnd(){rgStageOff();R.g.visible=true;R.x=R.tx=0;PP.fade=1;S=0;state='play';show(null);ui('hud').hidden=false;const z=ptNx()&&ptNx().k==='zarko';camMode=z?'shop':'game';camK=30;setTimeout(()=>{if(camMode==='game')camK=8},120);phaseT=1.2;rgLook();barDirty=true}
function rsPlace(){if(run.rl===run.si)return false;run.rl=run.si;const b=ptBig(PT.k);let r=null;if(!b&&PT.k!=='arena')return false;
 if(b){const p=rsDark();if((run.mh||0)<.5&&rxPactIds(1).length&&Math.random()<p)r='patto'}
 if(!r&&(run.sa||0)<2&&Math.random()<rsLight())r='santuario';const h=run.ht||0;if(window.__rsL)__rsL.push([PT.k,h,+(run.cs||0).toFixed(1),r]);if(b)run.ht=0;if(!r)return false;
 if(r==='patto')rxPact({end:rsEnd,ht:h});else{run.sa=(run.sa||0)+1;run.cs=0;rgPlace('santuario',{end:rsEnd,cl:1})}return state==='pick'}
/* ---------- modelli ---------- */
Object.assign(RGD,{
 scatto(g){for(let i=0;i<3;i++){const c=i===2?GL(0x37e0ff):MS(i?0x8b93a1:0x3a4a5a);for(const s of[-1,1]){const p=P('box',c,.42,.14,.16,-.26+i*.26,s*.15,0,g);p.rotation.z=-s*.75}}},
 scia(g){P('cyl',MS(0x2b2f36),.5,.3,.5,0,-.28,0,g);for(let i=0;i<5;i++){const a=i*1.257;P('cone',GL(i%2?0xffd070:0xff6a00),.2,.5+(i%2)*.2,.2,Math.cos(a)*.16,.12+(i%2)*.08,Math.sin(a)*.16,g)}},
 sfioro(g){P('oct',GL(0xe8c8ff),.24,.7,.24,0,0,0,g);for(const s of[-1,1]){const t=P('tor',M(0x7a4ab8),.5,.9,1,s*.3,0,0,g);t.rotation.y=Math.PI/2;t.rotation.z=s*.2}},
 carica(g){P('cyl',MS(0x5a5f68),.5,.7,.5,0,0,0,g).rotation.x=Math.PI/2;P('sph',GL(0xffe23a),.46,.46,.46,0,0,-.36,g);for(const z of[-.1,.2])P('tor',M(0xffb000),.66,.66,1,0,0,z,g)},
 ancora(g){const m=MS(0x6a86b8);P('tor',m,.3,.3,1.4,0,.42,0,g);P('box',m,.12,.8,.12,0,-.02,0,g);P('box',m,.5,.1,.1,0,.2,0,g);for(const s of[-1,1]){const a=P('box',m,.42,.12,.12,s*.2,-.34,0,g);a.rotation.z=s*.6;P('cone',GL(0x8ab8ff),.18,.24,.14,s*.4,-.12,0,g)}},
 sangue(g){P('cyl',MS(0x3a2438),.4,.7,.4,0,.02,0,g);P('cone',GL(0xff6ec7),.36,.44,.36,0,.1,-.24,g);P('sph',GL(0xff6ec7),.36,.34,.36,0,-.14,-.24,g);for(const y of[-.3,.34])P('cyl',MS(0xc9a0ff),.46,.08,.46,0,y,0,g)}});
