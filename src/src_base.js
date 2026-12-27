//@@DATA
/* ROGUELITE, tappa 3: la BASE. Nuclei (seconda risorsa), sblocchi, rover.
   I nuclei si strappano ai boss e si ottengono con gli obiettivi: si accumulano in run.nu e passano in SV.nu a fine corsa (rkBank, da runEnd), cosi'
   chiudere e riaprire il gioco non li raddoppia. Nome interno delle armature = rover: SV.worn (telaio = nessuna). */
/* 6.4.0 (richiesta utente): ogni armatura e' un PERSONAGGIO, come in Isaac: nessuna e' piu' forte delle altre, cambia il modo di giocare. Si scelgono nell'hangar e si
   sbloccano con traguardi particolari (meta' bravura, meta' scoperta), mai comprando ne' solo "batti il boss". SV.armors[id]=3 = sbloccata, SV.worn = in uso,
   SV.rw[id] = corsa intera (da Robigo a Numen) finita con quel personaggio. it = oggetto con cui parte ('?' = a caso), v = numero del potere, tx = potere in parole
   semplici, st = stile in tre parole, t = traguardo, sk = 1 bravura, 0 scoperta */
const ARN=n=>String(n).replace('.',$t(',','.',','));
const RV={
 telaio:{hp:100,def:0,it:'?',st:['Equilibrato','Balanced']},
 rottame:{hp:140,def:0,it:'rampino',st:['Pesante, va addosso','Heavy, goes head-on'],df:['Spara il 15% più piano.','Fires 15% slower.'],v:.35,
  tx:()=>$t('Vai addosso ai nemici: ti fai un terzo del danno, loro vanno in pezzi e l’urto colpisce chi hanno vicino.','Drive straight into enemies: you take a third of the damage, they fall apart and the blow hits whoever is next to them.','Embiste a los enemigos: recibes un tercio del daño, ellos se hacen pedazos y el golpe alcanza a los que tengan al lado.'),
  sk:1,t:['Batti il boss di un pianeta con meno di 15 di vita','Beat a planet boss with less than 15 health left']},
 brina:{hp:85,def:0,it:'lacrima',st:['Agile, non si fa prendere','Nimble, hard to catch'],df:['Scocca leggera: meno vita.','Light hull: less health.'],v:2.6,
  tx:n=>$t(`Doppio tocco a sinistra o a destra: scatti da quella parte e per un attimo niente può colpirti. Si ricarica in ${n}.`,`Double-tap left or right: you dash that way and for a moment nothing can hit you. Recharges in ${n}.`,`Doble toque a la izquierda o a la derecha: te lanzas hacia ese lado y por un instante nada puede darte. Se recarga en ${n}.`),vn:n=>`${ARN(n)} s`,
  sk:1,t:['Supera tre tappe di fila senza farti colpire','Clear three stages in a row without getting hit']},
 corteccia:{hp:80,def:0,it:'cactus',st:['Paziente, ricresce','Patient, grows back'],df:['Corteccia tenera: poca vita.','Tender bark: low health.'],v:1,vn:n=>`${ARN(n)}%`,
  tx:n=>$t(`Se non ti colpiscono per 6 secondi, ricresci: ${n} di vita al secondo. Fuoco, gelo e veleni durano meno della metà e ti curano un po’.`,`Go 6 seconds without a hit and you regrow: ${n} health per second. Fire, frost and poison last less than half as long and heal you a little.`,`Si no te dan en 6 segundos, vuelves a crecer: ${n} de vida por segundo. Fuego, hielo y venenos duran menos de la mitad y te curan un poco.`),
  sk:0,t:['Raccogli tre oggetti della famiglia Natura nella stessa corsa','Collect three Nature items in the same run']},
 brace:{hp:75,def:0,it:'brace',st:['Fragile, fa più danno','Fragile, hits harder'],df:['Poca vita, e un colpo spegne tutte le celle.','Low health, and one hit puts out every cell.'],v:4,vn:n=>`+${ARN(n)}%`,
  tx:n=>$t(`Ogni nemico distrutto accende una cella: ${n} di danno l’una, fino a 10. Se ti colpiscono, la luce esplode e brucia chi hai vicino.`,`Every enemy destroyed lights a cell: ${n} damage each, up to 10. If you get hit, the light bursts and burns anyone close.`,`Cada enemigo destruido enciende una celda: ${n} de daño cada una, hasta 10. Si te dan, la luz estalla y quema a quien esté cerca.`),
  sk:0,t:['Firma un patto oscuro e batti il boss di quel pianeta','Sign a dark pact and beat that planet’s boss']},
 velo:{hp:70,def:0,it:'stella',st:['Sul filo, con una rete','On the edge, with a safety net'],df:['La vita più bassa di tutti.','The lowest health of all.'],v:2.5,vn:n=>`${ARN(n)} s`,
  tx:n=>$t(`Il colpo che ti distruggerebbe ti lascia in piedi: per ${n} nessuno può toccarti e una luce travolge chi hai vicino. Torna ogni due tappe.`,`The hit that would destroy you leaves you standing: for ${n} nothing can touch you and a light sweeps anyone close. Back every two stages.`,`El golpe que te destruiría te deja en pie: durante ${n} nadie puede tocarte y una luz arrolla a quien esté cerca. Vuelve cada dos etapas.`),
  sk:1,t:['Completa un intero pianeta senza farti mai colpire','Clear a whole planet without ever getting hit']}
};
/* prezzo in nuclei di cio' che all'inizio non puo' capitare in corsa (w_ = arma); tutto il resto e' gia' aperto */
const RKU={candela:16,tamburo:16,trombetta:16,ombrello:16,doppiofondo:16,bussola:20,lumaca:20,lente:20,scatola:24,bilancia:24,jukebox:24,clessidra:24,fungo:24,leva:24,
 orologio:34,yoyo:34,seme:34,campana:34,eco:34,satellite:40,cannone:40,falce:56,corona:64,
 w_fiamma:34,w_gatling:34,w_sonico:46};
//@@CODE
const RK={calm:0,fal:0};
const rkOpen=k=>!RKU[k]||!!(SV.ul&&SV.ul[k]);
const rkInfo=k=>{if(k.startsWith('w_')){const id=k.slice(2),W=WEAPONS[id];return{n:W.name,d:W.desc,ic:ICON[id],col:W.col,tg:$t('ARMA','WEAPON')}}const I=RGI[k];return{n:rgT(I.n),d:rgT(I.d),ic:rgIcon(I.ic),col:I.col,tg:(I.a?$t('ATTIVO','ACTIVE')+' · ':I.f==='p'?$t('PATTO','PACT')+' · ':'')+rfTag(k)}};
/* chi giocava alle prove precedenti tiene aperto cio' che aveva gia' trovato */
if(!SV.ul){SV.ul={};for(const k in SV.fd||{})if(RKU[k])SV.ul[k]=1}
SV.nu=SV.nu||0;for(const id in SV.armors)if(id!=='telaio')SV.armors[id]=3;
/* ---------- nuclei ---------- */
function rkGain(n){if(!run||!n)return;run.nu=(run.nu||0)+n;SND.rg('ready')}
function rkBoss(){if(!run||run.nk===run.si)return;run.nk=run.si;rkDown();cpBoss();
 const n=run.pl&&run.pl.nu||8;/* boss del pianeta: 13-17, corsa ascesa meta' in piu': estratti da rgPlan, chiudere e riaprire non li cambia */
 rkGain(n);setTimeout(()=>toast($t(`Nucleo del boss: +${n} nuclei per la base`,`Boss core: +${n} cores for the base`,`Núcleo del jefe: +${n} núcleos para la base`),'good'),900)}
function rkBank(){const r=run||SV.rs&&SV.rs.run;if(!r||!r.nu)return;SV.nu=(SV.nu||0)+r.nu;r.nuT=r.nu;r.nu=0}
/* ---------- PERSONAGGI (6.4.0): traguardi che li sbloccano ---------- */
SV.rw=SV.rw||{};
function rkRover(id){if(SV.armors[id]!=null)return;SV.armors[id]=3;SV.rvNew=1;if(run)(run.nr=run.nr||[]).push(id);save();SND.unlock();HAPT.play([20,40,30],1);
 setTimeout(()=>toast($t(`Nuovo rover nell’hangar: ${ARMORS[id].name}`,`New rover in the hangar: ${ARMORS[id].name}`,`Rover nuevo en el hangar: ${ARMORS[id].name}`),'good'),900)}
/* run.hq = colpi presi su questo pianeta, run.nh = tappe di fila senza colpi, run.pt = patto firmato su questo pianeta (si azzerano al pianeta dopo) */
function rkStage(){if(!run)return;run.nh=(run.hq||0)===(run.hs||0)?(run.nh||0)+1:0;run.hs=run.hq||0;if(run.nh>=3)rkRover('brina');
 else if(run.nh===2&&SV.armors.brina==null)setTimeout(()=>{if(run&&state==='play')toast($t('Due tappe senza un graffio: ancora una…','Two stages without a scratch: one more…','Dos etapas sin un rasguño: una más…'),'good')},1500)}
function rkDown(){if(hp<15)rkRover('rottame');if(run.pt)rkRover('brace');if(!run.hq)rkRover('velo')}
const arHp=id=>RV[id].hp,arV=id=>RV[id].v;
/* ---------- inizio corsa: oggetto del personaggio e portafortuna vinto al casino' ---------- */
function rkStart(){RK.calm=0;if(SV.pf&&SV.cp&&SV.cp[SV.pf]&&RGI[SV.pf])rgGive(SV.pf,true);const V=RV[SV.worn];if(!V||!V.it)return;let id=V.it;
 /* rover di serie: un oggetto a caso, mai nella primissima corsa (li' si impara) */if(id==='?')id=!SV.tut||SV.tut<2&&!(SV.runs>2)?null:rgDraw(1)[0];if(!RGI[id]||rgHas(id))return;
 rgGive(id,true);setTimeout(()=>{if(run)toast(`${ARMORS[SV.worn].name}: ${$t('parti con','you start with')} ${rgT(RGI[id].n)}`,'good')},1800)}
/* Simbionte: se per 6 secondi non ti colpiscono, ricresce (1% al secondo). Chiamata da rxActTick */
function rkTick(dt){RK.calm+=dt;if(RK.calm>6&&hp>0&&!dying&&passive('corteccia')){const m=maxHP();if(hp<m){hp=Math.min(m,hp+m*.01*dt);if(SV.fx&&Math.random()<dt*5)FXG.add({x:R.x+rnd(-.7,.7),y:rnd(.2,.7),z:rnd(-.5,.5),vx:0,vy:1.1,vz:0,life:.6,s0:.06,s1:0,c:CC(0x7dffb0),scroll:0})}}
 if(RK.fal>0){RK.fal-=dt;if(SV.fx)for(const e of enemies)if(e.fal&&!e.dead&&Math.random()<dt*9)SG.add({x:e.x+rnd(-.5,.5),y:e.y+rnd(.2,1),z:e.z+rnd(-.4,.4),vx:0,vy:1.2,vz:0,life:.6,s0:.16,s1:0,c:CC(Math.random()<.4?0xffffff:0xa98cff),k:.8,scroll:0})}}
/* Campo dei caduti (richiesta utente: essenze SOLO dai nemici): i caduti si rialzano, valgono il triplo (e.fal in coinKill) */
function rkFallen(){const n=9+cycle;RK.fal=14;SND.rg('pact');for(let i=0;i<n;i++){const e=spawnE(i%3===2?'sciame':'scarabeo',LANES[(i*2+cycle)%LANES.length],-30-Math.floor(i/2)*3.2,{fal:1});e.hp*=.85;e.hp0=e.hp;fx.ring(e.x,.06,e.z,0xa98cff,1.7,.6);SG.flash(e.x,.6,e.z,0xcbb8ff,2,.4)}
 spawnT=Math.max(spawnT,2.2);toast($t('I caduti si rialzano: valgono il triplo delle essenze','The fallen rise: they’re worth triple essence'),'warn')}

/* ---------- RACCOLTA: scheda SBLOCCA ---------- */
const rkLocked=()=>Object.keys(RKU).filter(k=>!rkOpen(k)).sort((a,b)=>RKU[a]-RKU[b]);
const rkCan=()=>rkLocked().filter(k=>RKU[k]<=(SV.nu||0)).length;
function rkShop(){const L=rkLocked();if(!L.length)return `<p class="mhint">${$t('Hai sbloccato tutto. Zarko è impressionato.','Everything is unlocked. Zarko is impressed.')}</p>`;
 return L.map(k=>{const o=rkInfo(k),ok=RKU[k]<=SV.nu;return `<div class="wr px" style="--ic:${hex(o.col)}"><span class="ic">${o.ic}</span><div><b>${o.n}</b><small><i class="utg">${o.tg}</i> ${o.d}</small></div><button class="ubt${ok?'':' no'}" data-u="${k}" aria-label="${$t('Sblocca','Unlock')} ${o.n}, ${RKU[k]} ${$t('nuclei','cores')}"><i class="nu"></i>${RKU[k]}</button></div>`}).join('')}
function rkBuy(k,b){if(!RKU[k]||rkOpen(k))return false;const c=RKU[k];if(SV.nu<c){if(b)retrig(b,'no');SND.home('deny');toast($t(c-SV.nu===1?'Manca 1 nucleo: li lasciano i boss':`Mancano ${c-SV.nu} nuclei: li lasciano i boss`,`${c-SV.nu} core${c-SV.nu===1?'':'s'} short: bosses drop them`,`${c-SV.nu===1?'Falta 1 núcleo':'Faltan '+(c-SV.nu)+' núcleos'}: los dejan los jefes`),'warn');return false}
 SV.nu-=c;SV.ul[k]=1;save();SND.home('good');HAPT.play([8,20,14],1);toast($t(`${rkInfo(k).n}: ora può capitare in corsa`,`${rkInfo(k).n}: can now show up in runs`,`${rkInfo(k).n}: ahora puede salir en partida`),'good');const t=ui('mUl').scrollTop;renderMenu();return true}
ui('mUl').addEventListener('click',e=>{const b=e.target.closest('.ubt');if(b){audio();rkBuy(b.dataset.u,b)}});

/* ROVER CADUTO: morendo si salva cosa si aveva; alla corsa dopo, sullo stesso pianeta, si puo' riprendere un oggetto su due */
function rkFell(r,pl){const it=(r.it||[]).concat(r.ac?[r.ac.id]:[]).filter(k=>RGI[k]&&!RGI[k].mh);SV.cad={pl,it:rgMix(it).slice(0,2),pc:ptPct(r)}}
function rkMine(d){SV.cad=null;const ids=(d.L||[]).filter(k=>RGI[k]&&!rgHas(k)&&!(run.ac&&run.ac.id===k)&&plHere(k)&&rkOpen(k));fx.ring(R.x,.06,0,0x00e5ff,3.4,.5);
 if(!ids.length){const n=Math.round(70*PL.coin);SV.coins+=n;SV.rc=(SV.rc||0)+n;run.coins+=n;run.nu=(run.nu||0)+2;toast($t('Un tuo rover si è fermato qui: +2 nuclei e le sue essenze','One of your rovers stopped here: +2 cores and its essence'),'good');save();return}
 clearWorld();PP.fade=1;rgGift({kind:'premio',k:$t('ROVER CADUTO','FALLEN ROVER'),t:$t('Era una tua corsa: qualcosa si è salvato','It was one of your runs: something survived'),ids,end:rgBack})}

/* ---------- HANGAR (6.4.0): una schermata sola. In alto il rover del personaggio che si guarda (rvVw), sotto cosa fa. Toccare un personaggio sbloccato lo mette in uso ---------- */
const rkPow=id=>{const V=RV[id];return V.tx?[ARMORS[id].pas,V.tx(V.vn?`<em>${V.vn(V.v)}</em>`:'')]:['','']};
const rkSw=id=>{const A=ARMORS[id];return `<span class="sw">${[A.col[0],A.col[1],A.glow].map(c=>`<i style="background:${hex(c)}"></i>`).join('')}</span>`};
let rkSel=null;
function rkView(id){const v=id||'';if(rvVw===v)return;rvVw=v;applyLook()}
function rkHa(on){if(on){rkSel=SV.worn;rkView(rkSel);renderMenu()}else{rkSel=null;rkView('')}}
function rkCards(){const S=rkSel||SV.worn,A=ARMORS[S],V=RV[S],own=SV.armors[S]!=null,[pn,pd]=rkPow(S),I=RGI[V.it];
 const tabs=AORDER.map(id=>{const o=SV.armors[id]!=null;return `<button class="haT${id===S?' on':''}${o?'':' lk'}" data-a="${id}" style="--ag:${hex(ARMORS[id].glow)}" aria-pressed="${id===S}" aria-label="${ARMORS[id].name}">${rkSw(id)}${SV.worn===id?'<u></u>':''}${o?'':TLOCK}</button>`}).join('');
 let h=`<div class="haR">${tabs}</div><div class="haD" style="--c:${hex(A.glow)}"><div class="haH"><h3>${A.name}</h3>${SV.worn===S?`<i class="haU">${$t('IN USO','IN USE')}</i>`:''}${A.lore?`<button class="ai" data-i="${S}" aria-label="${$t(`Storia di ${A.name}`,`${A.name} story`,`Historia de ${A.name}`)}">${$t('STORIA','STORY','HISTORIA')}</button>`:''}</div><p class="haZ">${rgT(V.st)}</p>`;
 if(!own)h+=`<div class="arP lk"><div class="arPh"><span>${V.sk?$t('TRAGUARDO · BRAVURA','GOAL · SKILL','META · DESTREZA'):$t('TRAGUARDO · SCOPERTA','GOAL · DISCOVERY','META · DESCUBRIMIENTO')}</span></div><p>${TLOCK}${rgT(V.t)}</p></div>`;
 h+=pn?`<div class="arP on"><div class="arPh"><span>${$t('POTERE','POWER')}</span><b>${pn}</b></div><p>${pd}</p></div>`:`<div class="arP on"><p>${$t('Nessun potere e nessun difetto. Parte con un oggetto a caso: ogni corsa comincia diversa.','No power and no flaw. It starts with a random item: every run begins differently.','Sin poder y sin defecto. Sale con un objeto al azar: cada partida empieza distinta.')}</p></div>`;
 h+=`<div class="arS rvS"><div><span>${$t('SALUTE','HEALTH')}</span><b>${V.hp}</b></div><div><span>${$t('DIFETTO','FLAW')}</span><p>${V.df?rgT(V.df):$t('Nessuno.','None.')}</p></div></div>`;
 h+=`<div class="haF">${I?`<span class="haI" style="--ic:${hex(I.col)}">${rgIcon(I.ic)}<b>${$t('Parte con','Starts with')} ${rgT(I.n)}</b></span>`:''}${own?`<span class="haW${SV.rw[S]?' ok':''}">${SV.rw[S]?'★':'☆'} ${$t('Corsa intera','Full run','Partida completa')}</span>`:''}</div>`;
 return h+'</div>'}
/* cambia personaggio: subito in uso (anche dalle frecce della home) */
function rkWear(id){if(SV.armors[id]==null||SV.worn===id)return;SV.worn=id;save();armorFx(id);hgPulse(ARMORS[id].glow);if(SV.rs)toast($t(`La corsa in sospeso continua con ${ARMORS[SV.rs.wo||id].name}`,`Your suspended run continues with ${ARMORS[SV.rs.wo||id].name}`,`Tu partida pendiente continúa con ${ARMORS[SV.rs.wo||id].name}`))}
/* home: frecce per cambiare personaggio prima di partire (con almeno due sbloccati e nessuna corsa in sospeso) */
function rkHub(){const el=ui('rvS'),L=AORDER.filter(id=>SV.armors[id]!=null),on=L.length>1&&!SV.rs;el.hidden=!on;ui('rotH').hidden=on;if(!on)return;el.style.setProperty('--c',hex(ARMORS[SV.worn].glow));ui('rvN').textContent=ARMORS[SV.worn].name;ui('rvZ').textContent=rgT(RV[SV.worn].st)}
ui('rvS').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||state!=='menu')return;audio();const L=AORDER.filter(id=>SV.armors[id]!=null),i=L.indexOf(SV.worn);rkWear(L[(i+ +b.dataset.d+L.length)%L.length]);applyLook();renderMenu()});
function rkTap(e){const i=e.target.closest('.ai');if(i){audio();SND.home('dossier');arOpen(i.dataset.i);return}const t=e.target.closest('.haT');if(!t)return;audio();const id=t.dataset.a;if(id===rkSel)return;rkSel=id;SND.home(SV.armors[id]!=null?'tick':'deny');rkWear(id);rkView(id);renderMenu();const f=document.querySelector('#mArm .haT.on');if(f)f.focus({preventScroll:true})}
/* scheda STORIA */
function rkOpenCard(id){const A=ARMORS[id];if(!A||!A.lore)return;arDid=id;const pane=ui('arD').querySelector('.pn');pane.style.setProperty('--c',hex(A.glow));
 ui('arT').innerHTML=`<div class="arH">${rkSw(id)}<span class="bxTag">${PLANETS[A.pl].name}</span><h3>${A.name}</h3>${A.tag?`<p class="arTg">${A.tag}</p>`:''}</div><div class="bxSec"><h4>${$t('Origine','Origin')}</h4><p>${A.lore}</p></div>`;
 ui('arD').hidden=false;retrig(pane,'in');pane.scrollTop=0}
/* puntino di novita' sulle voci della base */
function rkDot(sel,on){const b=document.querySelector(`#menu [data-go=${sel}]`);if(!b)return;const d=b.querySelector('.dot');if(on&&!d)b.insertAdjacentHTML('beforeend','<i class="dot"></i>');else if(!on&&d)d.remove()}
/* fine corsa: rover nuovi, completamento e nuclei */
function rkOver(r){const el=ui('oNext'),L=[],nr=(r.nr||[]).map(id=>ARMORS[id].name),c=rkCan(),co=cpOver(r);if(co)L.push(co);
 if(nr.length)L.push(`<b>${$t(nr.length>1?'NUOVI ROVER':'NUOVO ROVER',nr.length>1?'NEW ROVERS':'NEW ROVER')}: ${nr.join(', ')}</b> ${nr.length>1?$t('ti aspettano nell’hangar.','are waiting in the hangar.','te esperan en el hangar.'):$t('ti aspetta nell’hangar.','is waiting in the hangar.')}`);
 if(c)L.push(`<i class="nu"></i> ${$t(`Hai <b>${SV.nu} nuclei</b>: puoi sbloccare qualcosa nella Raccolta.`,`You have <b>${SV.nu} cores</b>: you can unlock something in the Catalog.`,`Tienes <b>${SV.nu} núcleos</b>: puedes desbloquear algo en el Catálogo.`)}`);
 el.hidden=!L.length;if(L.length)el.innerHTML=L.join('<br>')}
