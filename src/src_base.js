//@@DATA
/* ROGUELITE, tappa 3: la BASE. Nuclei (seconda risorsa), sblocchi, rover.
   I nuclei si strappano ai boss e si ottengono con gli obiettivi: si accumulano in run.nu e passano in SV.nu a fine corsa (rkBank, da runEnd), cosi'
   chiudere e riaprire il gioco non li raddoppia. Nome interno delle armature = rover: SV.worn, SV.armors[id]=3 se sbloccato (potere e forma completa attivi). */
const RV={
 telaio:{hp:100,def:0},
 rottame:{hp:125,def:0,it:'rampino',df:['Spara l’8% più piano.','Fires 8% slower.'],ft:'k',n:1000,t:['Distruggi 1000 nemici in tutto','Destroy 1000 enemies in total']},
 brina:{hp:85,def:0,it:'lacrima',df:['Scocca leggera: meno vita.','Light hull: less health.'],ft:'nb',n:1,t:['Batti un boss senza farti colpire','Beat a boss without getting hit']},
 corteccia:{hp:80,def:0,it:'cactus',df:['Corteccia tenera: poca vita.','Tender bark: low health.'],ft:'inc',n:15,t:['Entra in 15 archi lungo la strada','Drive under 15 arches on the road']},
 brace:{hp:90,def:0,it:'brace',df:['Se ti colpiscono, le celle si spengono.','Getting hit puts out every cell.'],ft:'sf',n:3,t:['Vinci 3 sfide a tempo','Win 3 timed challenges']},
 velo:{hp:70,def:0,it:'stella',df:['La vita più bassa di tutti.','The lowest health of all.'],ft:'win',n:1,t:['Vinci una corsa','Win a run']}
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
SV.nu=SV.nu||0;SV.ft=SV.ft||{};for(const id in SV.armors)if(id!=='telaio')SV.armors[id]=3;
/* ---------- nuclei ---------- */
function rkGain(n){if(!run||!n)return;run.nu=(run.nu||0)+n;SND.rg('ready')}
function rkBoss(){if(!run||run.nk===run.si)return;run.nk=run.si;if(!RX.bh)rkFeat('nb',1);cpBoss();
 const n=run.pl&&run.pl.nu||8;/* boss del pianeta: 13-17, corsa ascesa meta' in piu': estratti da rgPlan, chiudere e riaprire non li cambia */
 rkGain(n);setTimeout(()=>toast($t(`Nucleo del boss: +${n} nuclei per la base`,`Boss core: +${n} cores for the base`,`Núcleo del jefe: +${n} núcleos para la base`),'good'),900)}
function rkBank(){const r=run||SV.rs&&SV.rs.run;if(!r||!r.nu)return;SV.nu=(SV.nu||0)+r.nu;r.nuT=r.nu;r.nu=0}
/* ---------- imprese: contatori in SV.ft, sbloccano i rover ---------- */
function rkFeat(k,n){const f=SV.ft;f[k]=(f[k]||0)+n;for(const id in RV){const V=RV[id];if(V.ft===k&&SV.armors[id]==null&&f[k]>=V.n)rkRover(id)}}
function rkRover(id){SV.armors[id]=3;if(RV[id].it)SV.ul[RV[id].it]=1;SV.rvNew=1;if(run)(run.nr=run.nr||[]).push(id);save();SND.unlock();toast($t(`Nuovo rover nell’hangar: ${ARMORS[id].name}`,`New rover in the hangar: ${ARMORS[id].name}`,`Rover nuevo en el hangar: ${ARMORS[id].name}`),'good')}
/* ---------- inizio corsa: oggetto iniziale del rover ---------- */
function rkStart(){RK.calm=0;/* portafortuna vinto al casino' */if(SV.pf&&SV.cp&&SV.cp[SV.pf]&&RGI[SV.pf])rgGive(SV.pf,true);const V=RV[SV.worn];if(!V||!V.it||!RGI[V.it])return;rgGive(V.it,true);setTimeout(()=>{if(run)toast(`${ARMORS[SV.worn].name}: ${$t('parti con','you start with')} ${rgT(RGI[V.it].n)}`,'good')},1800)}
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
 clearWorld();PP.fade=1;rgGift({kind:'premio',k:$t('ROVER CADUTO','FALLEN ROVER'),t:$t('Era una tua corsa: prendi una cosa','It was one of your runs: take one thing'),ids,end:rgBack})}

/* ---------- HANGAR: schede dei rover ---------- */
const rkPow=id=>{const p=ARMORS[id].pas||'';return p?[p.split(':')[0],p.slice(p.indexOf(':')+1).trim()]:['','']};
const rkCap=s=>s.charAt(0).toUpperCase()+s.slice(1)+(/[.!]$/.test(s)?'':'.');
function rkBar(id){const V=RV[id],v=Math.min(V.n,SV.ft[V.ft]||0);return `<span class="rvF"><i><b style="transform:scaleX(${(v/V.n).toFixed(3)})"></b></i><em>${v}/${V.n}</em></span>`}
function rkCards(){return AORDER.map(id=>{const A=ARMORS[id],V=RV[id],own=SV.armors[id]!=null,on=SV.worn===id;
 return `<div class="ar rv px${on?' on':''}${own?'':' lk'}" data-a="${id}" role="button" tabindex="0" aria-pressed="${on}" style="--ag:${hex(A.glow)}"><button class="ai" data-i="${id}" aria-label="${$t(`Scheda di ${A.name}`,`${A.name} card`,`Ficha de ${A.name}`)}"><svg viewBox="0 0 8 10" shape-rendering="crispEdges" fill="currentColor"><rect x="3" y="0" width="2" height="2"/><rect x="2" y="3" width="3" height="1"/><rect x="3" y="4" width="2" height="5"/><rect x="2" y="9" width="4" height="1"/></svg></button><span class="sw"><i style="background:${hex(A.col[0])}"></i><i style="background:${hex(A.col[1])}"></i><i style="background:${hex(A.glow)}"></i></span><b>${A.name}</b>`+
 (own?`<small>${V.hp} ${$t('PV','HP')}${A.pas?` · <u>${rkPow(id)[0]}</u>`:` · ${$t('nessun potere','no power')}`}</small>${V.it?`<small class="rvI" style="--c:${hex(RGI[V.it].col)}">${rgIcon(RGI[V.it].ic)}${rgT(RGI[V.it].n)}</small>`:''}`:`<small class="rvL">${TLOCK}${rgT(V.t)}</small>${rkBar(id)}`)+'</div>'}).join('')}
function rkOpenCard(id){const A=ARMORS[id],V=RV[id];if(!A||!V)return;arDid=id;const own=SV.armors[id]!=null,worn=SV.worn===id,[pn,pd]=rkPow(id),I=V.it&&RGI[V.it],pane=ui('arD').querySelector('.pn');pane.style.setProperty('--c',hex(A.glow));
 ui('arT').innerHTML=`<div class="arH"><span class="sw">${[A.col[0],A.col[1],A.glow].map(c=>`<i style="background:${hex(c)}"></i>`).join('')}</span><span class="bxTag">ROVER${A.pl>=0?' · '+PLANETS[A.pl].name:''}</span><h3>${A.name}</h3>${A.tag?`<p class="arTg">${A.tag}</p>`:''}</div>`+
 (own?'':`<div class="arP lk"><div class="arPh"><span>${$t('IMPRESA','FEAT')}</span><b>${rgT(V.t)}</b></div>${rkBar(id)}</div>`)+
 (pn?`<div class="arP${own?' on':''}"><div class="arPh"><span>${$t('POTERE','POWER')}</span><b>${pn}</b></div><p>${rkCap(pd)}</p></div>`:`<p class="bxS">${$t('Il rover con cui hai cominciato: nessun potere, nessun difetto.','The rover you started with: no power, no flaw.')}</p>`)+
 `<div class="arS rvS"><div><span>${$t('SALUTE','HEALTH')}</span><b>${V.hp}</b></div><div><span>${$t('DIFETTO','FLAW')}</span><p>${V.df?rgT(V.df):$t('Nessuno.','None.')}</p></div></div>`+
 (I?`<div class="bxSec"><h4>${$t('Parte con','Starts with')}</h4><div class="wr px" style="--ic:${hex(I.col)}"><span class="ic">${rgIcon(I.ic)}</span><div><b>${rgT(I.n)}</b><small>${rgT(I.d)}</small></div></div></div>`:'')+
 (A.lore?`<div class="bxSec"><h4>${$t('Origine','Origin')}</h4><p>${A.lore}</p></div>`:'')+
 (own?`<button class="btn${worn?' off':''}" id="arW" ${worn?'disabled':''}>${worn?$t('IN USO','IN USE'):$t('USA QUESTO ROVER','USE THIS ROVER')}</button>`:'');
 ui('arD').hidden=false;retrig(pane,'in');pane.scrollTop=0}
/* puntino di novita' sulle voci della base */
function rkDot(sel,on){const b=document.querySelector(`#menu [data-go=${sel}]`);if(!b)return;const d=b.querySelector('.dot');if(on&&!d)b.insertAdjacentHTML('beforeend','<i class="dot"></i>');else if(!on&&d)d.remove()}
/* fine corsa: rover nuovi e nuclei */
function rkOver(r){const el=ui('oNext'),nr=(r.nr||[]).map(id=>ARMORS[id].name),c=rkCan(),co=cpOver(r);el.hidden=!nr.length&&!c&&!co;if(el.hidden)return;
 el.innerHTML=co+(co&&(nr.length||c)?'<br>':'')+(nr.length?`<b>${$t(nr.length>1?'NUOVI ROVER':'NUOVO ROVER',nr.length>1?'NEW ROVERS':'NEW ROVER')}: ${nr.join(', ')}</b> ${nr.length>1?$t('ti aspettano nell’hangar.','are waiting in the hangar.','te esperan en el hangar.'):$t('ti aspetta nell’hangar.','is waiting in the hangar.')}`:'')+(nr.length&&c?'<br>':'')+(c?`<i class="nu"></i> ${$t(`Hai <b>${SV.nu} nuclei</b>: puoi sbloccare qualcosa nella Raccolta.`,`You have <b>${SV.nu} cores</b>: you can unlock something in the Catalog.`,`Tienes <b>${SV.nu} núcleos</b>: puedes desbloquear algo en el Catálogo.`)}`:'')}
