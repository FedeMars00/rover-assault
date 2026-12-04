//@@DATA
//@@CODE
/* ================= MERCANTE ZARKO: dialoghi, anteprima, fedeltà, scorte ================= */
const ZBD={
 scudo:{name:'Scudo d’emergenza',desc:'Riparti con uno scudo che assorbe i colpi',price:110,col:0xffd76a},
 oro:{name:'Contratto d’oro',desc:'Monete raccolte ×1,5 per tutto il prossimo giro',price:150,col:0xffe23a},
 kit:{name:'Kit di salvataggio',desc:'Sotto il 20% di salute ti ripara del 40%, una volta',price:130,col:0x7dffb0},
 over:{name:'Overclock',desc:'Cadenza di fuoco +25% per tutto il prossimo giro',price:170,col:0xff6ec7},
};
Object.assign(ICON,{
 scudo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="M12 8v8M8 12h8"/></svg>',
 oro:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><circle cx="12.5" cy="13" r="3"/><path d="M9 7h4"/></svg>',
 kit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="1"/><path d="M9 7V4h6v3M12 10v7M8.5 13.5h7"/></svg>',
 over:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 18a9 9 0 1 1 16 0"/><path d="m12 13 4-5"/><circle cx="12" cy="13" r="1.4" fill="currentColor"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3 7h7l-5.5 4.5 2 7.5L12 16.5 5.5 21l2-7.5L2 9h7z"/></svg>',
});
const ZK={
 first:['Benvenuto! Sono Zarko, mercante stellare. Tocca un oggetto per vederlo sul bancone.'],
 hello:[
  ['Ferrox! Ruggine ovunque, ma i miei prezzi brillano.','Polvere rossa negli ingranaggi? Ho proprio quello che ti serve.','Il deserto ti ha messo sete di armi nuove, vero?'],
  ['Brrr! Su Nivalis la merce si conserva benissimo. Anche i clienti.','Scaglie congelate, prezzi caldi. Dai un’occhiata!','Il ghiaccio rallenta tutto, tranne i miei affari.'],
  ['Attento alle spore, cingolato. Qui si respirano solo affari.','Viridia: qui tutto morde, tranne i miei sconti.','Le piante carnivore odiano i mercanti. Io odio i saldi.'],
  ['Fa caldo, eh? Il bancone è ignifugo. Il tuo portafoglio no.','Su Pyros si fonde tutto, tranne la mia reputazione.','Lava fuori, affari dentro. Entra, entra!'],
  ['Nel vuoto nessuno ti sente contrattare. Meglio così.','Umbra mi fa venire i brividi alla coda. Compra in fretta!','Qui persino le ombre hanno debiti con me.']],
 boss:['Hai battuto {boss}? Ho visto tutto dal radar. Che spettacolo!','{boss} in pezzi! Quei rottami valgono oro... per me.','Dopo {boss} ti meriti un premio. L’offerta del giro, per esempio.'],
 lowhp:['Sei ridotto a un colabrodo. La riparazione della scocca ti salverebbe la pelle.','Scintille e fumo... Curati prima di ripartire, cingolato.'],
 broken:['Hai un’arma a secco. Ti riempio il caricatore, se paghi.','Sento il clic a vuoto da qui. Passa dalle munizioni!'],
 rich:['Quante monete! Il mio cuore di rettile batte forte.','Con quel gruzzolo potresti comprarti mezzo negozio.'],
 poor:['Niente monete, niente merce. Le regole sono regole.','Il tuo portafoglio piange, cingolato.','Torna quando avrai qualche moneta in più.'],
 buy:{weapon:['Ottima scelta! Trattala bene e crescerà con te.','Montata e pronta a sparare. Niente rimborsi!'],armor:['Ti sta a pennello! Quasi quanto a me.','Corazza indossata. Ora sei anche elegante.'],evo:['Evoluzione completata. Senti che profumo di metallo nuovo?'],scanner:['Ora li leggi come un libro aperto. Un libro che morde.'],heal:['Ecco fatto: come appena uscito di fabbrica.'],gadget:['Con quella chiave nessun varco ti fermerà.'],boost:['Scorta caricata. Si attiva appena riparti.']},
 pitch:{ventaglio:'Il Ventaglio copre tutte le corsie. Ideale contro gli sciami.',perforante:'Il Perforante trapassa intere colonne di nemici.',drone:'Un piccolo amico volante: da uno a quattro droni!',mortaio:'Granate ad arco, perfette contro chi si nasconde.',ricerca:'I missili Ricerca trovano il bersaglio anche se ti distrai.',
  criogeno:'Il Criogeno congela tutto. Anche le mie battute.',fulmine:'Una scarica, tanti bersagli. Il Fulmine non fa preferenze.',acido:'Le pozze d’Acido lavorano anche quando non spari.',boomerang:'Va, colpisce, torna. Il cliente più fedele che conosca.',aculei:'Gli Aculei sparano così veloci che non vedrai il grilletto.',mine:'Semina le Mine e lascia che i nemici ci passino sopra.',
  fiamma:'Il Lanciafiamme da vicino non perdona. Da lontano... avvicinati.',meteora:'Chiama la Meteora e il cielo farà il lavoro sporco.',doppietta:'La Doppietta respinge chiunque. Anche i creditori.',gatling:'Tieni premuto: la Gatling si scalda e non si ferma più.',buconero:'Un Buco nero in tasca. Non chiedermi dove l’ho trovato.',prisma:'Il Prisma divide il raggio e moltiplica i danni.',sonico:'L’Onda sonica spazza via nemici e proiettili. Rumorosa, eh?',cristallo:'Il Cristallo si frantuma all’impatto, in mille pezzi utili.',
  armor:'Questa corazza ha visto tre supernove. Come nuova.',evo:'Ancora un ritocco e la tua corazza diventerà leggenda.',heal:'Bulloni nuovi e lamiere lisce: ti rimetto in sesto.',scanner:'Scanner tattico: vedi quanta vita resta a ogni bestia. Niente sorprese, niente sprechi.',gadget:'La Chiave a impulsi apre i varchi verso le diramazioni ricche.',
  scudo:'Uno scudo di riserva. Per quando le cose si mettono male.',oro:'Firma qui e ogni moneta varrà di più. Fidati di un rettile.',kit:'Il Kit ti salva una volta. Una sola, non abusarne.',over:'Overclock: i circuiti scottano, ma che cadenza!'},
 rep:['Caricatore pieno! Spara con giudizio.','Munizioni fresche, appena arrivate.'],repAll:['Tutto l’arsenale carico. Sconto incluso!'],
 reroll:['Vediamo cosa c’è in fondo alla stiva...','Merce nuova, appena scaricata!','Ho trovato altra roba sotto il bancone.'],
 bye:['Buona caccia, cingolato!','Torna vivo: i clienti morti non pagano.','Ci vediamo alla prossima sosta!'],
 poke:['Ehi, non toccare la merce! Ah, sei tu.','Uno sconto? No. Ma grazie per aver chiesto.','La coda? Ricresce, grazie.','Mi fai il solletico alle scaglie!'],
 loyal:['', 'Cliente Bronzo! Da oggi ti faccio il 5% di sconto.','Cliente Argento! Il 10% di sconto, solo per te.','Cliente Oro! Il 15%... non dirlo agli altri clienti.'],
};
const ZTIER=[[0,'Nuovo cliente',0],[1500,'Bronzo',.05],[6000,'Argento',.1],[20000,'Oro',.15]];
const ZS={sel:-1,rr:0,mood:'',mt:0,talk:0,ped:null,pv:null,pvT:0,sold:0};
const ZB={pend:{},active:{}};
function zTier(){const s=SV.spent||0;let t=0;for(let i=0;i<ZTIER.length;i++)if(s>=ZTIER[i][0])t=i;return t}
function zDisc(){return ZTIER[zTier()][2]}
function zPrice(it){return Math.max(1,Math.ceil(it.base*(1-zDisc())))}
function zSpend(n){const t0=zTier();SV.spent=(SV.spent||0)+n;const t1=zTier();if(t1>t0){setTimeout(()=>{toast(`Fedeltà: cliente ${ZTIER[t1][1]}, sconto ${Math.round(ZTIER[t1][2]*100)}%`,'good');zSay(ZK.loyal[t1],'laugh');SND.mk('tier');zConfetti()},500)}}
function zSay(t,mood){if(!t)return;t=t.replace('{boss}',BOSS[SV.planet].name);sayText(t);ZS.talk=t.length*.024+.1;if(mood){ZS.mood=mood;ZS.mt=mood==='laugh'?1.3:mood==='sad'?1.8:2.2}const lz=shopM.userData.r.lz.userData.r.st;if(mood==='happy'||mood==='laugh')lz.happy=.7}
function zItems(){
 const maxP=SV.planets-1,L=[],pool=[],m=maxHP(),k=PL.coin*(1+.12*cycle);
 if(hp<m)L.push({k:'heal',name:'Riparazione scocca',desc:'Ripristina metà della salute',base:Math.round(50*PL.coin),ic:'heal',col:0x7dffb0,tag:'Salute',tc:'t4'});
 for(const id of WORDER){const W=WEAPONS[id];if(!SV.weapons[id]&&W.pl<=maxP)pool.push({k:'weapon',id,name:W.name,desc:W.desc,base:W.price,ic:id,col:W.col,tag:'Nuova arma',tc:''})}
 for(const id of AORDER){const A=ARMORS[id];if(A.pl<0)continue;const l=SV.armors[id];
  if(l==null&&A.pl<=maxP)pool.push({k:'armor',id,name:A.name,desc:`Difesa +${Math.round(A.def*100)}% · salute +${A.hp}`,base:A.price,ic:'armor',col:A.glow,tag:'Armatura',tc:'t2'});
  else if(l!=null&&l<3)pool.push({k:'evo',id,name:`${A.name} → Lv.${l+1}`,desc:l<2?'Difesa +5% · salute +15':'Sblocca: '+A.pas,base:Math.round(A.price*[.6,1.2,2.2][l]),ic:'up',col:A.glow,tag:'Evoluzione',tc:'t3'})}
 if(!SV.scan&&SV.planet>=GADGETS.scanner.pl)L.push({k:'scanner',id:'scanner',name:GADGETS.scanner.name,desc:GADGETS.scanner.desc,base:Math.round(GADGETS.scanner.price*PL.coin),ic:'scan',col:0x37e0ff,tag:'Accessorio',tc:'t2'});
 if(!hasKey())pool.push({k:'gadget',id:'chiave',name:keyName(),desc:`Apre i varchi di ${PL.name}: vale solo su questo pianeta`,base:Math.round(GADGETS.chiave.price*PL.coin),ic:'key',col:0x37e0ff,tag:'Chiave',tc:'t2'});
 pool.sort(()=>Math.random()-.5);const pick4=pool.slice(0,4);
 if(pick4.length){const s=pick(pick4);s.sale=true;s.base0=s.base;s.base=Math.round(s.base*.7)}
 const bs=Object.keys(ZBD).filter(id=>!ZB.pend[id]).sort(()=>Math.random()-.5).slice(0,cycle>=1?2:1).map(id=>({k:'boost',id,name:ZBD[id].name,desc:ZBD[id].desc,base:Math.round(ZBD[id].price*k),ic:id,col:ZBD[id].col,tag:'Scorta',tc:'t5'}));
 return L.concat(pick4,bs)}
function zDet(it){
 if(it.k==='weapon'){const W=WEAPONS[it.id],ev=EVOTXT[it.id]||{},wr=W.wear<.1?'bassa':W.wear<.3?'media':'alta';
  return `<div class="st3"><span>DANNO<b>${W.dmg}</b></span><span>CADENZA<b>${(1/W.rate).toFixed(1).replace('.',',')}/s</b></span><span>USURA<b>${wr}</b></span></div>${ev[5]?`<p><em>Lv.5</em>${ev[5]}</p>`:''}${ev[10]?`<p><em>Lv.10</em>${ev[10]}</p>`:''}<p class="org">Da ${PLANETS[Math.max(0,W.pl)].name}</p>`}
 if(it.k==='armor'){const A=ARMORS[it.id];return `<div class="st3"><span>DIFESA<b>+${Math.round(A.def*100)}%</b></span><span>SALUTE<b>+${A.hp}</b></span><span>LIVELLI<b>3</b></span></div><p><em>Lv.3</em>${A.pas}</p>`}
 if(it.k==='evo'){const A=ARMORS[it.id],l=SV.armors[it.id];return `<p><em>ORA</em>Lv.${l} di 3</p><p><em>DOPO</em>${l<2?'Difesa +5%, salute +15':A.pas}</p>`}
 if(it.k==='heal')return `<p><em>SALUTE</em>${Math.round(hp)} → ${Math.round(Math.min(maxHP(),hp+maxHP()*.5))} su ${maxHP()}</p>`;
 if(it.k==='scanner')return `<p><em>EFFETTO</em>Barra della vita sopra ogni nemico (non i boss, che l'hanno già in alto)</p><p><em>VALE</em>Su tutti i pianeti, per sempre. Niente livelli</p>`;
 if(it.k==='boost')return `<p><em>DURATA</em>Tutto il prossimo giro, dalla partenza alla prossima sosta</p>`;
 return `<p>${it.desc}</p>`}
function zItemsHTML(stagger){
 if(!shopItems.length)return '<p class="empty">Oggi il carico è vuoto.</p>';
 return shopItems.map((it,i)=>{const pr=zPrice(it),full=it.sale?it.base0:it.base,disc=pr<full;
  return `<div class="it px${it.done?' done':''}${ZS.sel===i?' sel':''}${it.sale?' sale':''}" data-i="${i}" style="${stagger?`animation-delay:${.06+i*.05}s`:'animation:none'}"><span class="ic" style="--ic:${hex(it.col)}">${ICON[it.ic]}</span><div>${it.tag?`<span class="tag ${it.tc||''}">${it.tag.toUpperCase()}</span>`:''}${it.sale?'<span class="tag sl">OFFERTA −30%</span>':''}<b>${it.name}</b><small>${it.desc}</small>${ZS.sel===i?`<div class="det">${zDet(it)}</div>`:''}</div><button class="btn gold buy${!it.done&&SV.coins<pr?' poor':''}" data-i="${i}" ${it.done?'disabled':''}>${it.done?'PRESO':`${disc?`<s>${full}</s>`:''}<span><i class="cn"></i>${pr}</span>`}</button></div>`}).join('')}
function zBarHTML(){const t=zTier(),nx=ZTIER[t+1],s=SV.spent||0,f=nx?clamp((s-ZTIER[t][0])/(nx[0]-ZTIER[t][0]),0,1):1,rc=zRerollCost();
 return `<div class="loy px t${t}"><span class="sti">${ICON.star}</span><div><b>${t?'CLIENTE '+ZTIER[t][1].toUpperCase():'NUOVO CLIENTE'}${t?` <em>−${Math.round(ZTIER[t][2]*100)}%</em>`:''}</b><span class="lt"><i style="transform:scaleX(${f})"></i></span><small>${nx?`Spendi ancora ${(nx[0]-s).toLocaleString('it-IT')} per ${nx[1]}`:'Sconto massimo raggiunto'}</small></div></div><button class="btn rr${SV.coins<rc?' poor':''}" id="rrB"><span>RIFORNISCI</span><span><i class="cn"></i>${rc}</span></button>`}
function zRerollCost(){return Math.max(1,Math.ceil((40+35*ZS.rr)*PL.coin*(1-zDisc())))}
function zClick(e){const b=e.target.closest('.buy'),card=e.target.closest('.it');if(!card)return;audio();const i=+card.dataset.i,it=shopItems[i];if(!it)return;
 if(!b){if(ZS.sel!==i){ZS.sel=i;SND.tab();zPreview(it);zSay(ZK.pitch[it.k==='weapon'||it.k==='boost'?it.id:it.k]||it.desc,'show');renderShop(false);const c=ui('items').querySelector(`.it[data-i="${i}"]`);if(c)c.scrollIntoView({block:'nearest',behavior:'smooth'})}return}
 if(it.done)return;const pr=zPrice(it);
 if(SV.coins<pr){retrig(b,'no');SND.deny();zSay(pick(ZK.poor),'sad');toast('Monete insufficienti','warn');return}
 SV.coins-=pr;shownCoins=SV.coins;SND.buy();SND.mk('cash');
 if(it.k==='heal'){hp=Math.min(maxHP(),hp+maxHP()*.5);it.done=true}
 else if(it.k==='weapon'){SV.weapons[it.id]={lvl:1,xp:0,cond:100};it.done=true;toast(`${it.name} aggiunta alla barra armi`,'good');lvupIds.add(it.id)}
 else if(it.k==='armor'){SV.armors[it.id]=0;const r=hp/maxHP();SV.worn=it.id;hp=maxHP()*r;applyLook();armorFx();it.done=true;toast(`Indossi ${ARMORS[it.id].name}`,'good')}
 else if(it.k==='evo'){SV.armors[it.id]++;it.done=true;if(SV.worn===it.id){applyLook();armorFx()}if(SV.armors[it.id]===3)toast('Effetto passivo sbloccato','good')}
 else if(it.k==='gadget'){SV.keys[SV.planet]=1;it.done=true;toast(`${it.name}: ora puoi aprire i varchi di ${PL.name}`,'good')}
 else if(it.k==='scanner'){SV.scan=1;it.done=true;toast('Scanner tattico: ora vedi la vita dei nemici','good')}
 else if(it.k==='boost'){ZB.pend[it.id]=1;it.done=true;toast(`${it.name}: attiva dal prossimo giro`,'good')}
 zSpend(pr);ZS.sel=i;zPreview(it,true);zSay(pick(ZK.buy[it.k]||ZK.buy.weapon),pr>2000?'laugh':'happy');SND.mercHappy();
 save();barDirty=true;renderShop(false);const nb=ui('items').querySelector(`.buy[data-i="${i}"]`);if(nb)retrig(nb,'ok');retrig(ui('sCw'),'pop')}
function zReroll(){audio();const c=zRerollCost(),btn=ui('rrB');if(SV.coins<c){retrig(btn,'no');SND.deny();zSay(pick(ZK.poor),'sad');return}
 SV.coins-=c;shownCoins=SV.coins;zSpend(c);ZS.rr++;const heal=shopItems.find(x=>x.k==='heal'&&!x.done);shopItems=zItems();if(!heal)shopItems=shopItems.filter(x=>x.k!=='heal');ZS.sel=-1;zPreview(null);
 zSay(pick(ZK.reroll),'think');SND.mk('reroll');renderShop(true);retrig(ui('sCw'),'pop')}
function zOpen(){ZB.active={};zBst();ZS.sel=-1;ZS.rr=0;zInit();zPreview(null);let t;
 if(!SV.met){SV.met=1;t=ZK.first[0]}else if(arena&&arena.bd===2&&Math.random()<.75)t=pick(ZK.boss);else if(WORDER.some(id=>broken(id)))t=pick(ZK.broken);else if(hp<maxHP()*.35)t=pick(ZK.lowhp);else if(SV.coins>8000*PL.coin&&Math.random()<.4)t=pick(ZK.rich);else t=pick(ZK.hello[SV.planet]);
 setTimeout(()=>{if(state==='shop')zSay(t,'wave')},350)}
function zLeave(){ZB.active=ZB.pend;ZB.pend={};if(ZB.active.scudo){shield=Math.max(shield,Math.round(maxHP()*.45));SND.shieldUp();fx.ring(R.x,.05,0,0xffd76a,2.5,.6)}zBst();zPreview(null);toast('Zarko: «'+pick(ZK.bye)+'»')}
function zBst(){const el=ui('bst');if(!el)return;const ks=Object.keys(ZB.active).filter(k=>ZB.active[k]);el.innerHTML=ks.map(k=>`<span class="bc" style="--bc:${hex(ZBD[k].col)}" title="${ZBD[k].name}">${ICON[k]}</span>`).join('');el.hidden=!ks.length}
/* --- bancone: piedistallo con anteprima 3D --- */
function zInit(){if(ZS.ped)return;const r=shopM.userData.r,p=new THREE.Group();p.position.set(1.12,1.77,1.08);r.body.add(p);
 P('cyl6',MS(0x2b2f36),.62,.12,.62,0,0,0,p);ZS.rim=P('cyl6',new THREE.MeshBasicMaterial({color:new THREE.Color(0x37e0ff).multiplyScalar(HG)}),.66,.03,.66,0,.06,0,p);
 const beam=new THREE.Mesh(new THREE.CylinderGeometry(.26,.34,1.4,10,1,true),new THREE.MeshBasicMaterial({color:0x37e0ff,transparent:true,opacity:.18,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));beam.position.y=.75;p.add(beam);ZS.beam=beam;
 ZS.pv=new THREE.Group();ZS.pv.position.y=.62;p.add(ZS.pv);ZS.ped=p;castAll(p)}
function zModel(it){const g=new THREE.Group();
 if(it.k==='weapon'){const m=weaponModel(it.id,1),b=new THREE.Box3().setFromObject(m),sz=b.getSize(new V3()),c=b.getCenter(new V3()),k=.85/Math.max(sz.x,sz.y,sz.z);m.position.sub(c);g.add(m);g.scale.setScalar(k);g.rotation.y=.6;return g}
 if(it.k==='armor'||it.k==='evo'){const A=ARMORS[it.id],c0=M(A.col[0]),c1=M(A.col[1]),gl=GL(A.glow);P('box',c0,.5,.42,.32,0,0,0,g);P('box',c1,.38,.14,.34,0,.1,.02,g);for(const s of[-1,1])P('box',c1,.2,.14,.36,s*.33,.17,0,g);P('box',gl,.3,.04,.05,0,-.08,.17,g);
  if(it.k==='evo'){P('cone',GL(0x7dffb0),.16,.22,.16,0,.4,0,g);P('box',GL(0x7dffb0),.06,.16,.06,0,.24,0,g)}return g}
 if(it.k==='heal'){P('box',MS(0x8b93a1),.1,.5,.1,0,0,0,g).rotation.z=.6;P('tor',MS(0x8b93a1),.26,.26,.6,.15,.2,0,g);P('box',GL(0x7dffb0),.3,.09,.09,-.1,-.05,.12,g);P('box',GL(0x7dffb0),.09,.3,.09,-.1,-.05,.12,g);return g}
 if(it.k==='scanner'){P('box',MS(0x2b2f36),.5,.3,.22,0,0,0,g);P('box',MS(0x8b93a1),.56,.06,.26,0,.17,0,g);P('cyl',MS(0x8b93a1),.2,.08,.2,0,0,.13,g).rotation.x=Math.PI/2;P('cyl',GL(0x37e0ff),.13,.1,.13,0,0,.15,g).rotation.x=Math.PI/2;P('box',GL(0xffd76a),.3,.04,.03,0,-.1,.12,g);P('box',MS(0x8b93a1),.04,.22,.04,.2,.28,0,g);return g}
 if(it.k==='gadget'){P('tor',GL(0x37e0ff),.36,.36,1.2,-.14,0,0,g).rotation.y=Math.PI/2;P('box',MS(0x8b93a1),.42,.07,.07,.1,0,0,g);P('box',MS(0x8b93a1),.07,.12,.07,.22,-.06,0,g);return g}
 const col=ZBD[it.id].col;P('cyl',MS(0xdfe6f2),.3,.46,.3,0,0,0,g);P('cyl',GL(col),.32,.12,.32,0,.02,0,g);P('cyl',MS(0x2b2f36),.2,.08,.2,0,.27,0,g);P('sph',GL(col),.12,.12,.12,0,.34,0,g);return g}
function zPreview(it,sold){if(!ZS.pv)return;while(ZS.pv.children.length)ZS.pv.remove(ZS.pv.children[0]);ZS.cur=it;if(!it){ZS.beam.visible=false;return}
 const m=castAll(zModel(it));ZS.pv.add(m);ZS.pvT=0;ZS.sold=sold?1:0;ZS.beam.visible=true;ZS.beam.material.color.setHex(it.col);ZS.rim.material.color.setHex(it.col).multiplyScalar(HG);
 const p=new V3();ZS.pv.getWorldPosition(p);fx.flash(p.x,p.y,p.z,sold?0xffffff:it.col,sold?2.2:1.2,.25);fx.spark(p.x,p.y,p.z,sold?0xffe23a:it.col,sold?16:8,sold?5:3,{scroll:0});if(sold){fx.ring(p.x,p.y-.55,p.z,0xffe23a,1.4,.4)}SND.mk(sold?'sold':'show')}
function zConfetti(){if(!ZS.ped)return;const p=new V3();ZS.ped.getWorldPosition(p);for(let i=0;i<40;i++)FXG.add({x:p.x-1+rnd(-1,1),y:p.y+1.5,z:p.z,vx:rnd(-3,3),vy:rnd(2,6),vz:rnd(-1,2),g:9,drag:1,life:rnd(.8,1.4),s0:.1,s1:.06,c:CC(pick([0xffe23a,0xff6ec7,0x37e0ff,0x7dffb0])),scroll:0})}
function zkRig(dt){const lz=shopM.userData.r.lz,r=lz.userData.r;
 if(ZS.pv&&ZS.pv.children[0]){ZS.pvT+=dt;const m=ZS.pv.children[0],u=Math.min(1,ZS.pvT/.4);ZS.pv.scale.setScalar(Math.max(.001,E.outB(u)));ZS.pv.rotation.y+=dt*1.1;ZS.pv.position.y=.62+Math.sin(T*2.4)*.04;if(ZS.sold&&ZS.pvT<.6)ZS.pv.scale.multiplyScalar(1+.25*Math.sin(ZS.pvT*30)*(1-ZS.pvT/.6))}
 if(ZS.beam&&ZS.beam.visible)ZS.beam.material.opacity=.12+.08*Math.sin(T*6);
 if(ZS.talk>0){ZS.talk-=dt;r.jaw.position.y=.03-.05*Math.abs(Math.sin(T*22));}else{}
 if(ZS.mt>0){ZS.mt-=dt;const k=1-Math.exp(-12*dt),m=ZS.mood;
  if(m==='sad'){r.head.rotation.x=lerp(r.head.rotation.x,.38,k);r.head.rotation.y=Math.sin(T*5)*.3;r.arms.forEach((a,i)=>{a.rotation.z=lerp(a.rotation.z,(i?.05:-.05),k);a.rotation.x=lerp(a.rotation.x,.2,k)});r.eyes.forEach(e=>e.scale.y=.45);r.tail.forEach(t=>t.rotation.x=-.25)}
  else if(m==='think'){r.arms[1].rotation.x=lerp(r.arms[1].rotation.x,-1.9,k);r.arms[1].rotation.z=lerp(r.arms[1].rotation.z,.7,k);r.head.rotation.z=lerp(r.head.rotation.z,.25,k);r.head.rotation.x=lerp(r.head.rotation.x,-.15,k)}
  else if(m==='show'){r.arms[1].rotation.z=lerp(r.arms[1].rotation.z,1.2,k);r.arms[1].rotation.x=lerp(r.arms[1].rotation.x,-.55,k);r.head.rotation.y=lerp(r.head.rotation.y,.7,k);r.torso.rotation.y=lerp(r.torso.rotation.y,.25,k)}
  else if(m==='laugh'){r.torso.rotation.z=Math.sin(T*28)*.06;r.head.rotation.x=lerp(r.head.rotation.x,-.35,k);r.jaw.position.y=.03-.07*Math.abs(Math.sin(T*16));r.arms.forEach((a,i)=>a.rotation.z=lerp(a.rotation.z,(i?1:-1)*1.2,k))}
  else if(m==='wave'){r.arms[1].rotation.z=lerp(r.arms[1].rotation.z,2.3+Math.sin(T*13)*.35,k);r.arms[1].rotation.x=-.2}
  if(ZS.mt<=0)ZS.mood=''}
 else{r.torso.rotation.y=damp(r.torso.rotation.y,0,6,dt);r.torso.rotation.z=damp(r.torso.rotation.z,0,8,dt);r.eyes.forEach(e=>{if(e.scale.y<.5)e.scale.y=1})}
}
