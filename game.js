/* ================= CORNICE 9:16 VERTICALE =================
 Il gioco ha sempre proporzione 9:16: APP e' l'area di gioco centrata nella finestra; --aw/--ah la dimensionano,
 --vw/--vh sostituiscono vw/vh nel CSS, APP.x/APP.y servono a convertire le coordinate dello schermo. */
const APP={w:innerWidth,h:innerHeight,x:0,y:0};
function appFit(){const W=innerWidth,H=innerHeight;let w,h;if(W/H>9/16){h=H;w=Math.round(H*9/16)}else{w=W;h=Math.round(W*16/9)}
 APP.w=w;APP.h=h;APP.x=Math.round((W-w)/2);APP.y=Math.round((H-h)/2);const st=document.documentElement.style;
 st.setProperty('--aw',w+'px');st.setProperty('--ah',h+'px');st.setProperty('--vw',(w/100)+'px');st.setProperty('--vh',(h/100)+'px');
 /* bande sopra e sotto: la tacca del telefono non tocca piu' la cornice */
 st.setProperty('--pt',APP.y>0?'0px':'env(safe-area-inset-top,0px)');st.setProperty('--pb',APP.y>0?'0px':'env(safe-area-inset-bottom,0px)')}
appFit();
window.__t0=performance.now();{
'use strict';
const $=s=>document.querySelector(s);
const rnd=(a,b)=>a+Math.random()*(b-a),rint=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,sat=t=>clamp(t,0,1),hex=n=>'#'+n.toString(16).padStart(6,'0');
const damp=(a,b,l,dt)=>lerp(a,b,1-Math.exp(-l*dt));
const E={outC:t=>1-Math.pow(1-t,3),inC:t=>t*t*t,ioC:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,outB:t=>{const c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)},outQ:t=>1-(1-t)*(1-t),bell:t=>Math.sin(Math.PI*t),late:t=>t<.6?0:(t-.6)/.4,early:t=>Math.min(1,t*4)};
function spr(o,tg,k,c,dt){const n=Math.max(1,Math.ceil(dt/.012)),h=dt/n;for(let i=0;i<n;i++){o.v+=((tg-o.x)*k-o.v*c)*h;o.x+=o.v*h}}
const LANES=[-3.2,-1.6,0,1.6,3.2],XMAX=3.5;
const V3=THREE.Vector3;

/* ================= DATI ================= */
const PLANETS=[
 {pal:[0x000000,0xffffff,0x00e5ff,0xff2a2a,0xffe23a,0x8a8a8a,0x5a0a0a,0xb01010,0xff6a00,0xffb000,0xff6ec7,0xffb3c6,0x0a6f88,0x8a3a1a,0xc45a1a,0x3a1a10],name:'Ferrox',sub:'Deserto di ruggine',ground:0xd08a4e,edge:0xa9612f,lane:0x7a3a18,sky:0xf4b98a,fog:0xeaa673,props:'rock',pc:0x8f4d26,orb:0xd9773a,dust:0xe9b98a,amb:'dust',hp:1,dmg:1,coin:1,cost:0},
 {pal:[0x000000,0xffffff,0x00e5ff,0xff2a2a,0xffe23a,0x8a8a8a,0x0a1a3a,0x1f4a8a,0x3f7ae0,0x9ff3ff,0xdff6ff,0x7a5cff,0xff6ec7,0x3a4a6a,0x6a8ab0,0x0a3a5a],name:'Nivalis',sub:'Distese di ghiaccio',ground:0xcfe2f0,edge:0xa7c6de,lane:0x4f7fa8,sky:0xe3f2fb,fog:0xcbe3f3,props:'ice',pc:0x9fd0f0,orb:0x8fc7ef,dust:0xffffff,amb:'snow',hp:1.9,dmg:1.3,coin:1.7,cost:1500},
 {pal:[0x000000,0xffffff,0x00e5ff,0xff2a2a,0xffe23a,0x8a8a8a,0x0e2a10,0x1f5a18,0x3c9a2a,0x8ad62a,0xd8ff3c,0xff3cac,0x7a4a1a,0xff8800,0x2a3a20,0x4a6a30],name:'Viridia',sub:'Giungla tossica',ground:0x5f9a45,edge:0x3f7a30,lane:0xc6ff3d,sky:0xb6e08a,fog:0x9fcf72,props:'tree',pc:0x2f6b2a,orb:0x7ccf4a,dust:0x8fbf62,amb:'spore',hp:3.2,dmg:1.7,coin:2.6,cost:4000},
 {pal:[0x000000,0xffffff,0x00e5ff,0xff2a2a,0xffe23a,0x8a8a8a,0x200606,0x5a0a0a,0xa01408,0xff6a00,0xffb000,0xfff07a,0x4a3a3a,0xff3c8a,0x2a1a1a,0x7a2a10],name:'Pyros',sub:'Campi di lava',ground:0x4a3530,edge:0x2e1f1b,lane:0xff5a1f,sky:0x3a1812,fog:0x4a1e14,props:'lava',pc:0x2a1a17,orb:0xff6a2a,dust:0x5e4a44,amb:'ember',hp:5.2,dmg:2.2,coin:3.8,cost:9000},
 {pal:[0x000000,0xffffff,0x00e5ff,0xff2a2a,0xffe23a,0x8a8a8a,0x07040a,0x1e0810,0x4a0a12,0x8a1420,0xff7a2a,0xd8fff0,0x6ae0c0,0x7a3ac8,0xff7ae0,0x2a1a3a],name:'Umbra',sub:'Mare cremisi',ground:0x7a1020,edge:0x4a0a14,lane:0x7af0c8,sky:0x07040a,fog:0x1e0810,props:'cross',pc:0xd8fff0,orb:0xf0e8e0,dust:0x6a2a30,amb:'spark',hp:8,dmg:2.8,coin:5.5,cost:18000},
];
const WEAPONS={
 blaster:{name:'Blaster',pl:0,price:0,wear:.05,rep:.5,col:0x37e0ff,rate:.16,dmg:10,desc:'Colpo singolo dritto, il più robusto'},
 ventaglio:{name:'Ventaglio',pl:0,price:300,wear:.15,rep:1,col:0xffc23d,rate:.3,dmg:7,desc:'Raffica a ventaglio su tutte le corsie'},
 perforante:{name:'Perforante',pl:0,price:450,wear:.3,rep:1.4,col:0xff5ad8,rate:.5,dmg:24,desc:'Raggio che trapassa una colonna di nemici'},
 drone:{name:'Drone',pl:1,price:2600,wear:.03,rep:1.6,col:0x7dffb0,rate:.34,dmg:3,desc:'Compagno volante: decolla da solo all’inizio di ogni giro e spara con te (due droni al Lv.10)'},
 mortaio:{name:'Mortaio',pl:1,price:900,wear:.45,rep:1.8,col:0xff8a3d,rate:.7,dmg:32,desc:'Granata ad arco che esplode sul terreno'},
 ricerca:{name:'Ricerca',pl:1,price:1200,wear:.3,rep:2.2,col:0xb48cff,rate:.42,dmg:15,desc:'Missili che inseguono il bersaglio'},
};
/*AX_DATA*/
Object.assign(WEAPONS,{
 criogeno:{name:'Criogeno',pl:1,price:1000,wear:.1,rep:1.6,col:0x9ff3ff,rate:.11,dmg:5,desc:'Getto di schegge di ghiaccio: rallenta e congela'},
 fulmine:{name:'Fulmine',pl:1,price:1400,wear:.25,rep:2,col:0xfff07a,rate:.46,dmg:26,desc:'Scarica che percorre tutta la corsia e salta da un nemico all’altro'},
 acido:{name:'Acido',pl:2,price:2000,wear:.28,rep:2.2,col:0xc6ff3d,rate:.55,dmg:20,desc:'Globi corrosivi che lasciano pozze acide'},
 boomerang:{name:'Lanciatestate',pl:2,price:2400,wear:.38,rep:2.2,col:0xffb000,rate:1.55,dmg:54,desc:'Bombe ad area, poi testate nucleari a cinque corsie'},
 aculei:{name:'Aculei',pl:2,price:2600,wear:.05,rep:1.8,col:0xd8ff3c,rate:.07,dmg:9,desc:'Mitraglia di spine a cadenza altissima'},
 mine:{name:'Mine',pl:2,price:3000,wear:.3,rep:2.6,col:0xff2a2a,rate:.9,dmg:75,desc:'Mine di prossimità lanciate sulle corsie'},
 fiamma:{name:'Lanciafiamme',pl:3,price:4200,wear:.06,rep:2.6,col:0xff6a00,rate:.055,dmg:5,desc:'Getto di fuoco corto che incendia i nemici'},
 meteora:{name:'Meteora',pl:3,price:5200,wear:.4,rep:3,col:0xff3c1a,rate:1.15,dmg:95,desc:'Richiama rocce infuocate sui bersagli vicini'},
 doppietta:{name:'Doppietta',pl:3,price:4600,wear:.3,rep:2.6,col:0xffd27a,rate:.75,dmg:18,desc:'Rosa di pallettoni che respinge i nemici'},
 gatling:{name:'Gatling',pl:3,price:6000,wear:.04,rep:3,col:0xffee55,rate:.16,dmg:10,desc:'Più tieni premuto, più le canne girano'},
 buconero:{name:'Buco nero',pl:4,price:9000,wear:.45,rep:3.6,col:0xa020ff,rate:1.6,dmg:44,desc:'Sfera di vuoto che risucchia e stritola'},
 prisma:{name:'Prisma',pl:4,price:11000,wear:.04,rep:3.4,col:0xff7ae0,rate:.09,dmg:20,desc:'Raggio continuo che si rifrange sui bersagli'},
 sonico:{name:'Onda sonica',pl:4,price:10000,wear:.3,rep:3.2,col:0x00ffd0,rate:.8,dmg:62,desc:'Onda larga che respinge e cancella i proiettili'},
 cristallo:{name:'Cristallo',pl:4,price:12500,wear:.18,rep:3.4,col:0xd8b8ff,rate:.3,dmg:40,desc:'Schegge che esplodono in frammenti all’impatto'},
});
/*AX_DATA_END*/
const WORDER=Object.keys(WEAPONS);
/* Armature: una per pianeta, ognuna con la sua storia. Livelli 0-2: difesa +5% e salute +15 a livello, nuovi pezzi sul rover;
 livello 3: forma completa con elemento animato e potere passivo. Il kit 3D di ognuna e' in armorKit(). */
const ARMORS={
 telaio:{name:'Telaio grezzo',pl:-1,price:0,def:0,hp:0,pas:'',col:[0x2d5f78,0xf2c230],glow:0x37e0ff},
 rottame:{name:'Scocca Rottamaia',pl:0,price:500,def:.08,hp:20,col:[0x504b46,0xd9822b],glow:0xffb347,
  tag:'Lamiere di guerra saldate a mano',
  lore:'Gli scavatori di Ferrox la saldano con le lamiere dei mezzi caduti nella guerra delle miniere. Ogni pezza porta inciso un nome: chi la indossa si porta dietro tutto il convoglio.',
  pas:'Elettrocalamita: la bobina sul retro attira le monete dalle corsie vicine'},
 brina:{name:'Rifrattore Boreale',pl:1,price:1400,def:.1,hp:30,col:[0xd8e6f4,0x1f4a8a],glow:0x9ff3ff,
  tag:'Lenti d’osservatorio tagliate nel ghiaccio eterno',
  lore:'Gli astronomi di Nivalis tagliavano le lenti dei telescopi nel ghiaccio eterno, che non si scioglie e non si scheggia. Quando gli osservatori finirono sotto la neve, le squadre di soccorso smontarono le lenti e le montarono sui loro mezzi: imbottiture contro il gelo, fari da bufera e, davanti al muso, un prisma che raccoglie la luce dell’aurora finché non diventa abbastanza densa da fermare qualunque cosa. Una volta sola. Poi bisogna aspettare.',
  pas:'Lente di guardia: un prisma d’aurora si ricarica in 7 s e annulla del tutto il colpo successivo (proiettili, esplosioni, urti)'},
 corteccia:{name:'Manto Simbionte',pl:2,price:3000,def:.12,hp:45,col:[0x3e2814,0x3c9a2a],glow:0xd8ff3c,
  tag:'Una pianta che ha deciso di proteggerti',
  lore:'Nelle paludi di Viridia i guaritori non curano le ferite: le danno da mangiare. Il manto è una colonia di cortecce, muschi e radici cresciuta sul metallo di un vecchio mezzo da esplorazione, con due piante carnivore sul dorso. Si nutre di tutto ciò che è velenoso: acido, spine, linfa, perfino il gelo e il buio degli altri mondi. Più ti avvelenano, più ingrassa. Quello che avanza te lo restituisce.',
  pas:'Fame di tossine: gli stati negativi durano il 60% in meno e ogni stato nuovo che subisci viene divorato e ti cura del 3% della salute massima'},
 brace:{name:'Corazza della Fucina',pl:3,price:6000,def:.14,hp:60,col:[0x2a1a17,0xff6a00],glow:0xffb000,
  tag:'Ossa di drago e una fucina accesa nel petto',
  lore:'I campioni dell’arena di Pyros non comprano le armature: le forgiano con le ossa di ciò che hanno abbattuto. Questa è fatta con le costole di un drago, tenute insieme da basalto colato, e sul dorso porta una fucina che non si spegne mai. Più combatti, più si scalda. Ma il fuoco non sopporta di essere colpito, e quando succede si libera tutto in una volta.',
  pas:'Cuore di fucina: ogni nemico eliminato aggiunge calore (fino a 10 tacche, +3% di danno ciascuna); quando vieni colpito il calore esplode in un’onda di fuoco che brucia i nemici vicini e la fucina riparte da zero'},
 velo:{name:'Veglia di Vespera',pl:4,price:11000,def:.17,hp:80,col:[0x2a2226,0xff6a14],glow:0xfff0d8,
  tag:'Pietra della stella che ricade. Ti guarda ancora',
  lore:'La stella di Umbra non cade una volta sola: ricade, e ogni volta lascia qualcosa nel mare cremisi. Chi vive sulla riva raccoglie i frammenti dei suoi anelli: pietra pallida che resta tiepida e occhi che non hanno mai smesso di aprirsi. Questa corazza è montata con quei pezzi, con due zampe a lancia ripiegate sui fianchi e, sul dorso, una piccola stella con le sue lame di fuoco. Gli occhi vegliano su di te. Quando arriva il colpo che dovrebbe finirti, la stella decide che non è ancora il momento: si accende, ti rimette in piedi e poi chiude gli occhi fino al giro dopo.',
  pas:'Non ancora: una volta per giro, un colpo che ti ucciderebbe ti lascia a 1 PV; per 2,5 s sei intoccabile e una croce di luce esplode intorno a te colpendo i nemici vicini'}
};
const AORDER=Object.keys(ARMORS);
const GADGETS={chiave:{name:'Chiave a impulsi',pl:0,price:700,desc:'Apre i varchi verso le diramazioni ricche'},
 scanner:{name:'Scanner tattico',pl:2,price:1400,desc:'Mostra la barra della vita sopra i nemici, su tutti i pianeti'}};
/* ogni pianeta ha la sua chiave: vale solo sul pianeta dove la compri (SV.keys[pianeta]) */
const hasKey=()=>!!(SV.keys&&SV.keys[SV.planet]),keyName=i=>$t('Chiave di '+PLANETS[i==null?SV.planet:i].name,PLANETS[i==null?SV.planet:i].name+' Key');
const ENEMY={
 scarabeo:{hp:20,spd:7,r:.55,y:.8,xp:1,coin:[1,2],dmg:14,col:0x3a3d4a,acc:0xff3b4a},
 sciame:{hp:9,spd:10,r:.42,y:1.05,xp:1,coin:[0,1],dmg:8,col:0x7b4bd6,acc:0xff4fd8,zig:1},
 corazzato:{hp:140,spd:1.8,ground:1,r:.8,y:0,xp:4,coin:[4,7],dmg:30,col:0x59606e,acc:0xff3b4a,shoot:2.6,aim:1},
 torretta:{hp:45,spd:0,ground:1,r:.55,y:0,xp:2,coin:[2,4],dmg:18,col:0x6b6f78,acc:0xff3b4a,shoot:1.5,aim:1},
 bombarda:{hp:85,spd:3,r:.75,y:1.2,xp:3,coin:[3,6],dmg:22,col:0x8a3a2a,acc:0xff9a2f,shoot:2.8,shell:1},
 crate:{hp:15,spd:0,ground:1,r:.5,y:.45,xp:0,coin:[3,6],dmg:0,col:0xb07a3a,acc:0x3a2a18,crate:1},
 rare:{hp:40,spd:0,ground:1,r:.55,y:.55,xp:0,coin:[14,22],dmg:0,col:0x6a3cff,acc:0xd9b8ff,crate:1},
};
/*AR_DATA*/
Object.assign(ENEMY,{
 boss0:{sk:'ferraglia',hp:1700,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x7a3416,acc:0xff6a00,cus:1,boss:1,boom:0xff6a00,ek:'eb',my:2.6},
 boss1:{sk:'gemma',hp:1700,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x6fa8e0,acc:0x9ff3ff,cus:1,boss:1,boom:0x9ff3ff,ek:'ei',my:3.6},
 boss2:{sk:'baccello',hp:1700,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x3c9a2a,acc:0xd8ff3c,cus:1,boss:1,boom:0xd8ff3c,ek:'ea',my:2.4},
 boss3:{sk:'fuocodrago',hp:1700,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x2a1a17,acc:0xff6a00,cus:1,boss:1,boom:0xff6a00,ek:'el',my:4.3},
 nucleo:{hp:20,spd:0,r:.55,y:2.4,xp:2,coin:[1,2],dmg:0,col:0x2b2f36,acc:0x00e5ff,cus:1,nuc:1,boom:0x00e5ff},
 boss4:{sk:'lacrima',hp:1850,spd:0,r:2.5,y:0,xp:40,coin:[26,34],dmg:24,col:0x9c9a94,acc:0xff9a4a,cus:1,boss:1,boom:0xffb08a,ek:'ev',my:5.2},
});
/*AR_DATA_END*/
/*MK_DATA*/

/*MK_DATA_END*/
/*BX_DATA*/
Object.assign(ENEMY,{
 mantide:{hp:34,spd:3,ground:1,r:.55,y:0,xp:2,coin:[2,3],dmg:16,col:0x7a4a1a,acc:0xd8ff3c,cus:1,boom:0xd8ff3c},
 sporangio:{hp:62,spd:2.2,r:.72,y:1.35,xp:3,coin:[3,5],dmg:20,col:0xff3cac,acc:0xd8ff3c,cus:1,boom:0xff3cac},
 sporina:{hp:9,spd:8.5,r:.36,y:.75,xp:1,coin:[0,1],dmg:8,col:0xff3cac,acc:0xffe23a,zig:1,cus:1,boom:0xd8ff3c},
 carnivora:{sk:'linfa',hp:78,spd:0,ground:1,r:.72,y:0,xp:3,coin:[3,5],dmg:12,col:0xff3cac,acc:0xffe23a,shoot:2.3,aim:1,spit:1,my:1.2,cus:1,boom:0x8ad62a,drop:1},
 magmite:{hp:48,spd:3.4,ground:1,r:.62,y:0,xp:2,coin:[2,4],dmg:18,col:0x2a1a17,acc:0xff6a00,cus:1,boom:0xff6a00},
 golem:{sk:'meteora',hp:290,spd:1.4,ground:1,r:.95,y:0,xp:6,coin:[6,10],dmg:34,col:0x4a3530,acc:0xff6a00,shoot:3.3,shell:1,ek:'el',my:2.2,armor:1,cus:1,boom:0xff6a00,holdA:[-15,-10]},
 fenice:{hp:42,spd:4.5,r:.6,y:1.7,xp:3,coin:[3,5],dmg:26,col:0xff6a00,acc:0xfff07a,aim:1,cus:1,boom:0xffb000},
 spettro:{sk:'lamento',hp:40,spd:4,r:.55,y:1.15,xp:3,coin:[3,4],dmg:20,col:0x5a10b0,acc:0xff00d8,shoot:2.9,ek:'ev',my:.1,cus:1,boom:0xff00d8},
 obelisco:{hp:125,spd:0,ground:1,r:.7,y:0,xp:4,coin:[4,7],dmg:20,col:0x2a0a5a,acc:0xa020ff,cus:1,boom:0xa020ff,drop:1},
 occhio:{hp:78,spd:2.6,r:.72,y:1.75,xp:4,coin:[4,6],dmg:24,col:0x100620,acc:0x00ff9a,cus:1,boom:0x00ff9a,holdA:[-20,-14]},
});
/*BX_DATA_END*/
const SAYS=['Merce fresca dalla nebulosa, cingolato!','Pago in contanti, vendo in contanti. Niente crediti.','Questa corazza ha visto tre supernove. Come nuova.','Le scaglie si rinnovano, le monete no. Spendi bene.','Ho attraversato mezza galassia per questo carico.','Il prossimo giro sarà più duro. Lo sento nella coda.'];
const ICON={
 blaster:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="9" width="10" height="7" rx="2"/><path d="M14 12.5h6M7 16v3"/></svg>',
 ventaglio:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 20 4 6M12 20 8 4M12 20V3M12 20l4-16M12 20l8-14"/></svg>',
 perforante:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 21V3"/><circle cx="12" cy="7" r="2.5"/><circle cx="12" cy="14" r="2.5"/></svg>',
 drone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="7" y="9" width="10" height="7" rx="3.5"/><path d="M3 6h6M15 6h6M6 6v3M18 6v3M10 12.5h4"/></svg>',
 mortaio:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20C6 6 16 4 19 14" stroke-dasharray="2 3"/><circle cx="19" cy="17" r="2.5"/></svg>',
 ricerca:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20c0-8 6-8 6-13"/><path d="m8 7 3-4 3 4"/><circle cx="18" cy="15" r="2.5"/></svg>',
 armor:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/></svg>',
 up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
 ammo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M7 21V9l2-5 2 5v12zM13 21V9l2-5 2 5v12z"/></svg>',
 scan:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 8V4h4M17 4h4v4M21 16v4h-4M7 20H3v-4"/><path d="M7 14h10"/><path d="M7 10h6"/></svg>',
 key:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="8" cy="12" r="4"/><path d="M12 12h9M17 12v4M20 12v3"/></svg>',
 heal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
};

/* ================= SALVATAGGIO ================= */
const KEY='cingolo_save_v1';
const defSave=()=>({coins:0,earned:0,weapons:{blaster:{lvl:1,xp:0,cond:100}},sel:'blaster',armors:{telaio:0},worn:'telaio',gadgets:{},bx:{},planets:1,planet:0,kills:0,best:{},runSpeeds:{},muted:false,mus:true,musV:1,sfx:true,fx:true,eco:false,keys:{},vis:'retino'});
let SV;
try{const r=localStorage.getItem(KEY);SV=r?Object.assign(defSave(),JSON.parse(r)):defSave()}catch(e){SV=defSave()}
if(SV.musV!==1){SV.mus=true;SV.musV=1}
if(SV.muted){SV.mus=false;SV.sfx=false;SV.muted=false}
/* volumi 0..100 (prima erano interruttori): migrazione una volta */
if(SV.mvol==null){SV.mvol=SV.mus===false?0:80;SV.svol=SV.sfx===false?0:100}
const volSync=()=>{SV.mus=SV.mvol>0;SV.sfx=SV.svol>0;if(SND.setEco)SND.setEco(!!SV.eco);SND.setPrefs(SV.mvol/100,SV.svol/100)};
for(const id in SV.weapons){const w=SV.weapons[id];if(w.cond==null)w.cond=100;delete w.ammo}
if(SV.weapons.blaster)SV.weapons.blaster.cond=100;SV.cap=SV.cap||{};
if(SV.sel==='drone')SV.sel='blaster';delete SV.droneOn;
SV.keys=SV.keys||{};if(SV.fx==null)SV.fx=true;delete SV.gfx;if(SV.gadgets&&SV.gadgets.chiave){SV.keys[0]=1;delete SV.gadgets.chiave}
{const AM={magnete:'rottame',linfa:'brina',egida:'corteccia',specchio:'brace',bastione:'velo'};for(const k in AM)if(SV.armors[k]!=null){const n=AM[k];SV.armors[n]=Math.max(SV.armors[n]??-1,SV.armors[k]);delete SV.armors[k]}if(AM[SV.worn])SV.worn=AM[SV.worn]}
/* K3: copia di riserva in IndexedDB (scritta al massimo ogni 3 s) e richiesta di archiviazione persistente */
const IDB={db:null,t:0,pend:false,open(cb){if(this.db)return cb(this.db);try{const r=indexedDB.open('rover_assault',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onsuccess=()=>{this.db=r.result;cb(this.db)};r.onerror=()=>{}}catch(e){}},
 put(v){this.open(db=>{try{db.transaction('s','readwrite').objectStore('s').put(v,KEY)}catch(e){}})},
 get(cb){this.open(db=>{try{const q=db.transaction('s').objectStore('s').get(KEY);q.onsuccess=()=>cb(q.result)}catch(e){}})}};
const save=()=>{let j;try{j=JSON.stringify(SV);localStorage.setItem(KEY,j)}catch(e){}if(j&&!IDB.pend){IDB.pend=true;setTimeout(()=>{IDB.pend=false;try{IDB.put(JSON.stringify(SV))}catch(e){}},3000)}};
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}
/* se il salvataggio locale e' sparito (dati del browser cancellati) ma la copia di riserva c'e', si ripristina */
try{if(!localStorage.getItem(KEY))IDB.get(v=>{if(v&&!localStorage.getItem(KEY)){try{localStorage.setItem(KEY,v);location.reload()}catch(e){}}})}catch(e){}
if(!SV.runSpeeds||typeof SV.runSpeeds!=='object'||Array.isArray(SV.runSpeeds))SV.runSpeeds={};
/* ================= LINGUA (italiano / inglese) =================
 Ogni testo scritto nel codice passa da $t('italiano','english'). I dati (armi, armature, bestiario, zone, colpi nemici,
 battute di Zarko...) hanno la versione inglese in src/src_lang.js, applicata da applyLang(). L'HTML statico usa data-en.
 Primo avvio: lingua del browser; chi aveva gia' un salvataggio resta in italiano. */
if(SV.lang!=='it'&&SV.lang!=='en')SV.lang=(SV.earned||SV.kills||SV.coins)?'it':(/^it\b/i.test(navigator.language||'')?'it':'en');
let EN=SV.lang==='en';
const $t0=(a,b)=>[a,b];const $t=(it,en)=>EN?en:it,NF=n=>Math.round(n).toLocaleString(EN?'en-US':'it-IT');
/* SOLO SVILUPPO: 50.000 monete una tantum per provare il gioco. Mettere DEV_GOLD=0 prima del rilascio. */
const DEV_GOLD=0;if(DEV_GOLD&&!SV.devGold){SV.coins+=DEV_GOLD;SV.devGold=1;save()}
/* SOLO SVILUPPO: 200.000 monete e tutte le armi al livello 5 (una tantum). Mettere DEV_KIT=false prima del rilascio. */
const DEV_KIT=false;if(DEV_KIT&&!SV.devKit){SV.coins+=200000;for(const id in WEAPONS){const w=SV.weapons[id];if(!w)SV.weapons[id]={lvl:5,xp:0,cond:100};else if(w.lvl<5){w.lvl=5;w.xp=0;w.cond=100}}SV.devKit=1;save()}
/* SOLO SVILUPPO: blaster riportato al livello 1 (una tantum) per provare le evoluzioni. */
if(DEV_KIT&&!SV.devBl1){SV.weapons.blaster={...(SV.weapons.blaster||{}),lvl:1,xp:0,cond:100};SV.devBl1=1;save()}
/* SOLO SVILUPPO: tutte le armature al livello massimo (3) e tutte le armi al Lv.10 con munizioni piene (una tantum per dispositivo). Mettere DEV_MAX=false prima del rilascio. */
/* SOLO SVILUPPO: su ogni pianeta la corsa parte dal giro DEV_CYC+1 (4 = giro 5, quello del boss dell'Ascesa); DEV_PL sblocca tutti i pianeti. Mettere DEV_CYC=0 e DEV_PL=false prima del rilascio. */
/* L1: versione visibile in Opzioni > INFO */
const VERSION='1.1.38 · 2026-12-14';
/* J7: registro degli errori (ultimi 20) in una chiave separata dal salvataggio */
const ERRK='ra_errlog';
function errLog(m){try{const L=JSON.parse(localStorage.getItem(ERRK)||'[]');L.push(new Date().toISOString().slice(0,19)+' '+String(m).slice(0,300));while(L.length>20)L.shift();localStorage.setItem(ERRK,JSON.stringify(L))}catch(e){}}
addEventListener('error',e=>errLog((e.message||'error')+' @'+(e.lineno||0)+':'+(e.colno||0)));addEventListener('unhandledrejection',e=>errLog('promise: '+(e.reason&&e.reason.message||e.reason)));
const DEV_CYC=0;
const DEV_PL=false;if((DEV_PL||DEV_CYC)&&SV.planets<PLANETS.length){SV.planets=PLANETS.length;save()}
/* SOLO SVILUPPO: munizioni piene per tutte le armi possedute a ogni nuova partita. Mettere DEV_AMMO=false prima del rilascio. */
const DEV_AMMO=false;
/* SOLO SVILUPPO: bestiario tutto sbloccato (ogni scheda al massimo), applicato in renderBX */
const DEV_BX=false;
/* Velocità rigiocabilità: conta il pianeta successivo sbloccato, non il semplice record giro 5.
   Compatibilità con i vecchi salvataggi (che non registravano sempre SV.imp). Umbra non ha un successore. */
const fastEligible=(p,unlocked,debug,ascended)=>Number.isInteger(p)&&p>=0&&p<PLANETS.length-1&&unlocked>p+1&&(!debug||!!ascended);
const canFast=p=>fastEligible(p,SV.planets,DEV_PL||DEV_CYC,SV.imp&&SV.imp[p]);
const selectedSpeed=p=>canFast(p)&&SV.runSpeeds[p]===1.5?1.5:1;
let runSpeed=1;
/* C2: partenza avanzata verso l'Ascesa: chi ha raggiunto il giro N su un pianeta puo' partire dal giro N-2 (al massimo il 3) */
const advLoop=p=>Math.min(3,Math.max(1,(SV.best[p]||0)-2)),advOn=p=>!!(SV.adv&&SV.adv[p])&&advLoop(p)>1;
function renderStartAt(un){const el=ui('startAt'),p=SV.planet,a=advLoop(p);el.hidden=!un||a<2;if(el.hidden)return;const on=advOn(p);
 ui('stAdvN').textContent=$t(`GIRO ${a}`,`LOOP ${a}`);el.querySelectorAll('[data-st]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.st==='1')===on)));
 ui('startHint').textContent=on?$t(`Parti dal giro ${a}: l'Ascesa resta al giro 5, le monete dei giri saltati non si guadagnano.`,`Start at loop ${a}: the Ascent is still at loop 5, skipped loops earn no coins.`):$t('Dal giro 1 guadagni tutte le monete del percorso.','From loop 1 you earn every coin along the way.')}
function renderRunSpeed(){
 const p=SV.planet,eligible=canFast(p),speed=selectedSpeed(p);
 for(const b of ui('runSpeed').querySelectorAll('[data-speed]')){
  const v=+b.dataset.speed;b.disabled=v===1.5&&!eligible;b.setAttribute('aria-pressed',String(v===speed));
 }
 ui('speedHint').textContent=eligible?$t('Pianeta completato · scegli il ritmo della prossima corsa.','Planet cleared · choose the pace of your next run.'):p===PLANETS.length-1?$t('Ultimo pianeta · velocità standard.','Final planet · standard speed.'):$t('1,5× si sblocca battendo il boss del giro 5 e aprendo il pianeta successivo.','1.5× unlocks after beating the loop 5 boss and opening the next planet.');
 ui('runSpeed').classList.toggle('ready',eligible);
}
function syncRunSpeedHUD(){const el=ui('fastHUD');el.hidden=runSpeed!==1.5;el.setAttribute('aria-label',$t('Velocità corsa 1,5 volte','Run speed 1.5 times'));el.title=$t('Velocità corsa 1,5×','Run speed 1.5×')}

const DEV_MAX=false;if(DEV_MAX&&!SV.devMax){for(const id in ARMORS)if(id!=='telaio')SV.armors[id]=3;for(const id in WEAPONS)SV.weapons[id]={...(SV.weapons[id]||{}),lvl:10,xp:0,cond:100};SV.devMax=1;save()}

/* ================= THREE ================= */
const canvas=$('#c');
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'default'});
/* il canale alfa del fotogramma porta dei marcatori (monete 0.5, chiosco di Zarko 0.75) che la palette legge:
 le fusioni (additive o trasparenti) cambiano solo il colore, mai l'alfa, cosi' i marcatori restano esatti */
{const gl=renderer.getContext(),bfs=gl.blendFuncSeparate.bind(gl);gl.blendFunc=(a,b)=>bfs(a,b,gl.ZERO,gl.ONE);gl.blendFuncSeparate=(a,b)=>bfs(a,b,gl.ZERO,gl.ONE)}
renderer.setPixelRatio(1);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.BasicShadowMap;
/* --- stile RETINO: scena a bassa risoluzione, bloom, tavolozza fissa con retinatura Bayer 4x4 --- */
const PP={vig:.24,exp:1.08,ol:1,olOk:false,near:.3,far:280,flD:3,fadeG:0,tb:new THREE.Color(1,1,1),tint:new THREE.Color(1,1,1),ok:false,on:false,ldr:false,ca:0,fl:0,flc:new THREE.Color(1,1,1),sat:1.18,low:0,bs:1,th:1.8,fade:0,spread:.17,con:1.12,lowW:200,lowH:400,k:3};
const PALE=[0x000000,0x0b1118,0x18222e,0x2c3a48,0x5a6878,0x9aa6b2,0xffffff,0x00e5ff,0x0a6f88,0x7dffb0,0xffe23a,0xff9a2f,0xff2a2a,0xff6ec7,0xa98fe6,0x8a3a1a];
/* tavolozza calda e fissa del chiosco di Zarko: uguale su ogni pianeta (vedi sp/sk nello shader finale) */
const OCEANPAL0=[0x050c18,0x0b1a33,0x12305a,0x1d4a80,0x3a6ea8,0x8fb4d0];
const SHOPPAL=[0x140a07,0x2e1810,0x55301c,0x8a4f28,0xc07a3c,0xe8b060,0xffe0a0,0xfff6e6,0xff9a2a,0xffc83d,0xff6a3d,0xff7ac0,0x8a2e5a,0x1c4a32,0x3aa05c,0x9ad86a,0xe0f0a8,0x2a8a9a,0x6a7aff,0x6a5a58,0x15505a,0x7fd0c8];
const PALW=[0x000000,0xffffff,0x00e5ff,0xff2a2a,0xffe23a,0x8a8a8a,0x5a0a0a,0xb01010,0xff6a00,0xffb000,0xff6ec7,0xffb3c6,0x0a6f88,0x8a3a1a,0xc45a1a,0x3a1a10];
{
 try{
  const gl2=renderer.capabilities.isWebGL2,ext=renderer.extensions;
  const fl=gl2?(ext.has('EXT_color_buffer_float')||ext.has('EXT_color_buffer_half_float')):(ext.has('OES_texture_half_float')&&ext.has('EXT_color_buffer_half_float'));PP.ldr=!fl;
  const tp=fl?THREE.HalfFloatType:THREE.UnsignedByteType;
  PP.rt=new THREE.WebGLRenderTarget(4,4,{type:tp,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});
  if(gl2||ext.has('WEBGL_depth_texture')){PP.rt.depthTexture=new THREE.DepthTexture();PP.rt.depthTexture.type=THREE.UnsignedIntType;PP.olOk=true}
  const o={type:tp,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,stencilBuffer:false};
  PP.a=new THREE.WebGLRenderTarget(4,4,o);PP.b=new THREE.WebGLRenderTarget(4,4,o);PP.c=new THREE.WebGLRenderTarget(4,4,o);PP.d=new THREE.WebGLRenderTarget(4,4,o);
  PP.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);PP.sc=new THREE.Scene();PP.q=new THREE.Mesh(new THREE.PlaneGeometry(2,2));PP.q.frustumCulled=false;PP.sc.add(PP.q);
  const vs='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
  const mk=(u,f)=>new THREE.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:f,depthTest:false,depthWrite:false});
  PP.mB=mk({t:{value:null},px:{value:new THREE.Vector2()},th:{value:1}},'uniform sampler2D t;uniform vec2 px;uniform float th;varying vec2 vUv;void main(){vec3 c=(texture2D(t,vUv+px*vec2(-.5,-.5)).rgb+texture2D(t,vUv+px*vec2(.5,-.5)).rgb+texture2D(t,vUv+px*vec2(-.5,.5)).rgb+texture2D(t,vUv+px*.5).rgb)*.25;float l=max(c.r,max(c.g,c.b));c*=smoothstep(th,th+.55,l);gl_FragColor=vec4(c,1.);}');
  PP.mBl=mk({t:{value:null},dir:{value:new THREE.Vector2()}},'uniform sampler2D t;uniform vec2 dir;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb*.227027;c+=texture2D(t,vUv+dir*1.3846).rgb*.3162162;c+=texture2D(t,vUv-dir*1.3846).rgb*.3162162;c+=texture2D(t,vUv+dir*3.2307).rgb*.0702702;c+=texture2D(t,vUv-dir*3.2307).rgb*.0702702;gl_FragColor=vec4(c,1.);}');
  PP.mC=mk({tS:{value:null},tA:{value:null},tC:{value:null},pal:{value:PALW.map(c=>new THREE.Color(c))},bs:{value:1},ca:{value:0},vig:{value:.42},sat:{value:1.18},con:{value:1.12},spread:{value:.17},tint:{value:new THREE.Color(1,1,1)},low:{value:0},fl:{value:0},flc:{value:new THREE.Color(1,1,1)},gw:{value:new THREE.Vector4()},npal:{value:0},gwc:{value:new THREE.Color()},cp:{value:[0,1,2,3,4].map(()=>new THREE.Color())},op:{value:OCEANPAL0.map(c=>new THREE.Color(c))},sp:{value:SHOPPAL.map(c=>new THREE.Color(c))},gwd:{value:0},time:{value:0},fade:{value:0},tD:{value:null},ol:{value:0},nf:{value:new THREE.Vector2(.3,280)},px:{value:new THREE.Vector2()},exp:{value:1}},
   `uniform sampler2D tS,tA,tC,tD;uniform vec3 pal[16],cp[5],sp[22],op[6];uniform float bs,ca,vig,sat,con,spread,low,fl,time,fade,ol,exp;uniform vec2 nf,px;uniform vec3 tint,flc,gwc;uniform vec4 gw;uniform float gwd,npal;varying vec2 vUv;
   float ld(vec2 u){float z=texture2D(tD,u).x*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}
   float b2(vec2 a){a=floor(a);return fract(dot(a,vec2(.5,a.y*.75)));}
   float b4(vec2 a){return b2(.5*a)*.25+b2(a);}
   void main(){vec2 d=vUv-.5;float r=length(d*vec2(1.,1.25));vec3 c;
    if(ca>.001){vec2 o=d*ca*.035;c=vec3(texture2D(tS,vUv+o).r,texture2D(tS,vUv).g,texture2D(tS,vUv-o).b);}else c=texture2D(tS,vUv).rgb;
    c=min(c*exp,vec3(1.));c+=(texture2D(tA,vUv).rgb*.75+texture2D(tC,vUv).rgb*1.05)*bs;
    float mk=texture2D(tS,vUv).a,sh=mk>.7&&mk<.8?1.:0.;/* chiosco di Zarko (alfa 0.75): tavolozza calda fissa, niente tinta del pianeta */
    float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,sat)*mix(tint,vec3(1.),sh);c=(c-.5)*con+.5;
    c*=1.-vig*smoothstep(.4,1.05,r);
    c=mix(c,vec3(1.,.05,.05),low*smoothstep(.3,.95,r)*(.55+.45*sin(time*6.)));
    c=mix(c,flc,fl);
    vec3 c0=c;c+=(b4(gl_FragCoord.xy)-.47)*spread;/* retinatura leggera */
    vec3 best=pal[0];float bd=1e9;vec3 k0=pal[0];
    if(sh>.5){k0=sp[0];best=sp[0];for(int i=0;i<22;i++){vec3 e=c-sp[i];float dd=dot(e*e,vec3(.32,.5,.18));if(dd<bd){bd=dd;best=sp[i];}}}
    else for(int i=0;i<16;i++){vec3 e=c-pal[i];float dd=dot(e*e,vec3(.32,.5,.18));if(dd<bd){bd=dd;best=pal[i];}}
    if(mk>.2&&mk<.3){for(int i=0;i<6;i++){vec3 e=c-op[i];float dd=dot(e*e,vec3(.32,.5,.18));if(dd<bd){bd=dd;best=op[i];}}}/* santuari di Viridia (alfa 0.25): blu oceano fuori palette */
    if(mk>.4&&mk<.6){for(int i=0;i<5;i++){vec3 e=c-cp[i];float dd=dot(e*e,vec3(.32,.5,.18));if(dd<bd){bd=dd;best=cp[i];}}}/* centro delle monete (alfa 0.5): colori di rarita' fuori palette */
    if(ol>.5){float d0=ld(vUv);if(d0<70.){float dm=max(max(ld(vUv+vec2(px.x,0.)),ld(vUv-vec2(px.x,0.))),max(ld(vUv+vec2(0.,px.y)),ld(vUv-vec2(0.,px.y))));if(dm-d0>max(.45,d0*.07))best=k0;}}
    if(gw.w>0.){vec2 q=(vUv-gw.xy)*vec2(px.y/px.x,1.);float g=exp2(-1.4427*dot(q,q)/(gw.z*gw.z));float m=gwd>.5?smoothstep(12.,20.,ld(vUv)):0.;float mb=m*(1.-smoothstep(.22,.42,dot(c0,vec3(.299,.587,.114))));best=mix(best,c0,mb)+gwc*(g*gw.w*(gwd>.5?m:.5));}/* sfondo dell'evoluzione: sfumatura continua senza palette ne' retinatura *//* luce morbida dopo la palette: nessun gradino */
    if(npal>.5)best=c0;/* solo diagnostica */
    gl_FragColor=vec4(best*(1.-fade),1.);}`);/* niente retinatura a schermo: dissolvenze morbide */
  PP.ok=true;PP.on=true;/* la qualita' grafica e' fissa: si scelgono solo FPS ed effetti */
 }catch(e){PP.ok=false;PP.on=false}
}
const HDR=PP.ok&&!PP.ldr?3:1,HG=PP.ok&&!PP.ldr?2.6:1;PP.th=PP.ldr?.9:1.8;
/* chiosco di Zarko: peso della tavolozza fissa (k), riquadro a schermo (r, uv) e fascia di profondita' (z) */
const SPK={k:0,lb:null};
const PV2=new THREE.Vector2();PP.gw=new THREE.Vector4();PP.gwc=new THREE.Color();
const VIEW={retino:{spread:.11,w:252,vig:.24,bs:.8,ca:1},nitida:{spread:.032,w:300,vig:.1,bs:.55,ca:0}};
function view(){return VIEW.nitida}/* vista nitida fissa, non piu' modificabile */
function setPal(arr){if(PP.ok)PP.mC.uniforms.pal.value.forEach((c,i)=>c.setHex(arr[i]))}
function ppSize(){
 const dpr=devicePixelRatio||1,dw=APP.w*dpr,dh=APP.h*dpr,target=PP.on?view().w:Math.round(view().w*.85),k=Math.max(1,Math.round(dw/target));
 PP.k=k;PP.lowW=Math.max(60,Math.floor(dw/k));PP.lowH=Math.max(100,Math.floor(dh/k));
 renderer.setSize(PP.lowW,PP.lowH,false);
 if(!PP.ok)return;const w=PP.lowW,h=PP.lowH;PP.rt.setSize(w,h);const hw=Math.max(1,w>>1),hh=Math.max(1,h>>1);PP.a.setSize(hw,hh);PP.b.setSize(hw,hh);PP.w=hw;PP.h=hh;PP.c.setSize(Math.max(1,hw>>1),Math.max(1,hh>>1));PP.d.setSize(Math.max(1,hw>>1),Math.max(1,hh>>1));
}
function ppPass(m,t){PP.q.material=m;renderer.setRenderTarget(t);renderer.render(PP.sc,PP.cam)}
function ppBlur(a,b,w,h){const u=PP.mBl.uniforms;u.t.value=a.texture;u.dir.value.set(1/w,0);ppPass(PP.mBl,b);u.t.value=b.texture;u.dir.value.set(0,1/h);ppPass(PP.mBl,a)}
function draw(sc,cam){
 if(!PP.ok){renderer.setRenderTarget(null);renderer.render(sc,cam);return}
 renderer.setRenderTarget(PP.rt);renderer.render(sc,cam);
 const B=PP.mB.uniforms,C=PP.mC.uniforms;
 if(PP.on){B.t.value=PP.rt.texture;B.px.value.set(1/PP.lowW,1/PP.lowH);B.th.value=PP.th;ppPass(PP.mB,PP.a);ppBlur(PP.a,PP.b,PP.w,PP.h);
  B.t.value=PP.a.texture;B.px.value.set(1/PP.w,1/PP.h);B.th.value=0;ppPass(PP.mB,PP.c);ppBlur(PP.c,PP.d,PP.w/2,PP.h/2);ppBlur(PP.c,PP.d,PP.w/2,PP.h/2);C.bs.value=PP.bs}
 else C.bs.value=0;C.bs.value*=view().bs;
 C.npal.value=window.__nopal?1:0;C.gw.value.copy(PP.gw);C.gwc.value.copy(PP.gwc);C.gwd.value=PP.rt.depthTexture?1:0;PP.gw.w=0;
 C.tD.value=PP.rt.depthTexture||null;C.ol.value=PP.olOk&&PP.ol?1:0;C.nf.value.set(cam.near,cam.far);C.px.value.set(1/PP.lowW,1/PP.lowH);C.exp.value=PP.exp;C.vig.value=PP.vig;
 C.tS.value=PP.rt.texture;C.tA.value=PP.a.texture;C.tC.value=PP.c.texture;C.ca.value=(SV.fx?PP.ca:0)*view().ca*.6;C.sat.value=PP.sat;C.con.value=PP.con;C.spread.value=view().spread;C.tint.value.copy(PP.tint);C.low.value=PP.low;C.fl.value=PP.fl;C.flc.value.copy(PP.flc);C.time.value=T;C.fade.value=PP.fade;
 ppPass(PP.mC,null);
}
const scene=new THREE.Scene();scene.autoUpdate=false;/* matrici aggiornate una volta per fotogramma nel loop, prima del batcher */
const camera=new THREE.PerspectiveCamera(58,1,.3,280);
const hemi=new THREE.HemisphereLight(0xffffff,0x553322,.45);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff2e0,1.45);sun.position.set(6,14,7);sun.target.position.set(0,0,-6);scene.add(sun);scene.add(sun.target);
sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-11,right:11,top:20,bottom:-16,near:1,far:60});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.0025;
const rim=new THREE.DirectionalLight(0x00e5ff,.65);rim.position.set(-6,5,-14);scene.add(rim);

/* ================= OTTIMIZZAZIONE MODELLI (meno draw call, stesso aspetto) =================
 mergeLeaves: unisce le mesh "foglia" sorelle con lo stesso materiale in un'unica mesh. Restano separate le parti animate
 (qualsiasi oggetto citato in userData o nei riferimenti passati), quelle con userData proprio (es. livelli delle armi),
 nascoste, specchiate o istanziate. pruneShadows: i dettagli piccoli non proiettano ombra (invisibile a questa risoluzione). */
function refSet(o,set,d){d=d||0;if(!o||d>5)return set;if(o.isObject3D){set.add(o);return set}
 if(Array.isArray(o)){for(const v of o)refSet(v,set,d+1);return set}
 if(typeof o==='object'&&!o.isMaterial&&!o.isColor&&!o.isVector3&&!o.isTexture&&!o.isBufferGeometry&&!o.isQuaternion&&!o.isEuler&&!o.isMatrix4)for(const k in o)refSet(o[k],set,d+1);return set}
function mergeGeos(arr){const names=Object.keys(arr[0].geometry.attributes),geos=arr.map(c=>c.geometry.clone().applyMatrix4(c.matrix)),out=new THREE.BufferGeometry();
 for(const nm of names){const sz=geos[0].attributes[nm].itemSize;let len=0;for(const g of geos)len+=g.attributes[nm].count*sz;const a=new Float32Array(len);let o=0;for(const g of geos){const src=g.attributes[nm].array;a.set(src.length===g.attributes[nm].count*sz?src:src.subarray(0,g.attributes[nm].count*sz),o);o+=g.attributes[nm].count*sz}out.setAttribute(nm,new THREE.BufferAttribute(a,sz))}
 let v=0,n=0;for(const g of geos)n+=g.index?g.index.count:g.attributes.position.count;const I=new(v+n>65000?Uint32Array:Uint32Array)(n);let q=0;
 for(const g of geos){const c=g.attributes.position.count;if(g.index){const ia=g.index.array;for(let i=0;i<g.index.count;i++)I[q++]=ia[i]+v}else for(let i=0;i<c;i++)I[q++]=i+v;v+=c}
 out.setIndex(new THREE.BufferAttribute(v>65535?I:new Uint16Array(I),1));out.computeBoundingSphere();out.computeBoundingBox();geos.forEach(g=>g.dispose());return out}
/* materiale "di classe" a colori per vertice: parti statiche di colori diversi ma stesso tipo di superficie in un'unica mesh */
const VCM={};function vcKey(m){if(!m.isMeshStandardMaterial||m.map||m.transparent||m.vertexColors||m.blending!==THREE.NormalBlending||m.side!==THREE.FrontSide)return null;return 'vc'+m.roughness+'|'+m.metalness+'|'+m.flatShading+'|'+m.emissive.getHex()+'|'+m.emissiveIntensity+'|'+m.fog}
function vcMat(m,k){return VCM[k]||(VCM[k]=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:m.roughness,metalness:m.metalness,flatShading:m.flatShading,emissive:m.emissive.clone(),emissiveIntensity:m.emissiveIntensity}))}
function mergeLeaves(root,keep,skip,vc,ignLv){keep=keep||new Set();root.traverse(n=>{if(n.userData&&Object.keys(n.userData).length)refSet(n.userData,keep)});
 const sig=g=>Object.keys(g.attributes).sort().map(k=>k+g.attributes[k].itemSize).join()+(g.index?'i':'n')+(g.morphAttributes&&Object.keys(g.morphAttributes).length?'m':'');
 const walk=n=>{if(skip&&skip.has(n))return;const grp=new Map();
  for(const c of n.children.slice()){if(c.children.length){walk(c);continue}
   if(!c.isMesh||c.isInstancedMesh||c.isSkinnedMesh||Array.isArray(c.material)||keep.has(c)||!c.visible||Object.keys(c.userData).some(k=>!(ignLv&&k==='lv')))continue;
   c.updateMatrix();if(c.matrix.determinant()<=0)continue;
   const vk=vc&&vcKey(c.material),k=(vk||c.material.uuid)+'|'+(+c.castShadow)+(+c.receiveShadow)+'|'+c.renderOrder+'|'+c.frustumCulled+'|'+sig(c.geometry);let a=grp.get(k);if(!a)grp.set(k,a=[]);a.push(c)}
  for(const a of grp.values()){if(a.length<2)continue;const vk=vc&&vcKey(a[0].material),mixed=vk&&a.some(c=>c.material!==a[0].material),geo=mergeGeos(a);
   if(mixed){const ca=new Float32Array(geo.attributes.position.count*3);let o=0;for(const c of a){const n=c.geometry.attributes.position.count,cl=c.material.color;for(let i=0;i<n;i++){ca[o++]=cl.r;ca[o++]=cl.g;ca[o++]=cl.b}}geo.setAttribute('color',new THREE.BufferAttribute(ca,3))}
   const m=new THREE.Mesh(geo,mixed?vcMat(a[0].material,vk):a[0].material);m.castShadow=a[0].castShadow;m.receiveShadow=a[0].receiveShadow;m.renderOrder=a[0].renderOrder;m.frustumCulled=a[0].frustumCulled;m.userData.merged=a.length;for(const c of a)n.remove(c);n.add(m)}};
 walk(root);return root}
function pruneShadows(root,min){root.updateMatrixWorld(true);const bb=new THREE.Box3(),sz=new V3();root.traverse(m=>{if(m.isMesh&&!m.isInstancedMesh&&m.castShadow){bb.setFromObject(m).getSize(sz);if(Math.max(sz.x,sz.y,sz.z)<min)m.castShadow=false}});return root}

/* ================= BATCHER: istanziazione automatica delle parti opache =================
 Le mesh registrate restano nella scena con logica, animazioni e visibilita' invariate, ma su un layer che camera e ombre
 non disegnano. Ogni fotogramma la loro matrice mondo, il colore e l'emissivo (letti dal materiale originale: lampeggi da colpo,
 varianti, armature) finiscono in InstancedMesh condivise per (geometria, tipo di superficie). Stesso aspetto, poche draw call.
 Restano mesh normali: materiali trasparenti/additivi, con texture o colori per vertice, parti specchiate, tipi diversi da Standard/Basic. */
const BT={ents:[],map:new Map(),bk:new Map(),LAYER:31};
function btClass(m){if(!m||Array.isArray(m)||m.map||m.vertexColors||m.alphaTest>0||m.wireframe||(m.onBeforeCompile!==THREE.Material.prototype.onBeforeCompile&&m.onBeforeCompile!==heroRim))return null;
 /* additivi senza scrittura di profondita': l'ordine non conta e l'opacita' si moltiplica nel colore (src*a + dst) */
 if(m.transparent){if(m.type==='MeshBasicMaterial'&&m.blending===THREE.AdditiveBlending&&!m.depthWrite&&!m.premultipliedAlpha&&!m.envMap&&!m.alphaMap)return 'A|'+m.side+m.fog+m.depthTest+m.colorWrite+m.toneMapped+m.polygonOffset+m.polygonOffsetFactor+m.polygonOffsetUnits;return null}
 const c='|'+m.side+m.fog+m.depthTest+m.depthWrite+m.colorWrite+m.toneMapped+m.blending+m.polygonOffset+m.polygonOffsetFactor+m.polygonOffsetUnits+(m.opacity!==1?'|o'+m.opacity:'');
 if(m.type==='MeshStandardMaterial'&&!m.normalMap&&!m.emissiveMap&&!m.roughnessMap&&!m.metalnessMap&&!m.lightMap&&!m.aoMap&&!m.bumpMap&&!m.alphaMap&&!m.displacementMap&&(!m.envMap||m.userData.hero))return 'S'+m.roughness+'|'+m.metalness+'|'+m.flatShading+(m.userData.hero?'|H'+m.userData.envBase:'')+c;
 if(m.type==='MeshBasicMaterial'&&!m.envMap&&!m.lightMap&&!m.aoMap&&!m.alphaMap&&!m.specularMap)return 'B'+c;return null}
function btEmis(sh){sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 iEm;\nvarying vec3 vIEm;').replace('#include <begin_vertex>','#include <begin_vertex>\nvIEm=iEm;');
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vIEm;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vIEm;')}
function btGrow(b,cap){if(b.im){scene.remove(b.im);b.im.dispose()}const im=new THREE.InstancedMesh(b.geo,b.mat,cap);im.frustumCulled=false;im.castShadow=b.cs;im.receiveShadow=b.rs;im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
 im.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(cap*3),3);im.instanceColor.setUsage(THREE.DynamicDrawUsage);
 if(b.std){const a=new THREE.InstancedBufferAttribute(new Float32Array(cap*3),3);a.setUsage(THREE.DynamicDrawUsage);b.geo.setAttribute('iEm',a);b.em=a}
 im.count=0;scene.add(im);b.im=im;b.cap=cap}
function btBucket(o,ck){const g0=o.geometry,m0=o.material,key=g0.uuid+'|'+ck+'|'+(+o.castShadow)+(+o.receiveShadow);let b=BT.bk.get(key);if(b)return b;
 const g=new THREE.BufferGeometry();for(const k in g0.attributes)g.setAttribute(k,g0.attributes[k]);if(g0.index)g.setIndex(g0.index);
 const base={side:m0.side,fog:m0.fog,depthTest:m0.depthTest,depthWrite:m0.depthWrite,colorWrite:m0.colorWrite,toneMapped:m0.toneMapped,polygonOffset:m0.polygonOffset,polygonOffsetFactor:m0.polygonOffsetFactor,polygonOffsetUnits:m0.polygonOffsetUnits,color:0xffffff};
 const add=ck[0]==='A';if(add)Object.assign(base,{transparent:true,blending:THREE.AdditiveBlending,depthWrite:false});else base.opacity=m0.opacity;
 const std=ck[0]==='S',mat=std?new THREE.MeshStandardMaterial(Object.assign(base,{roughness:m0.roughness,metalness:m0.metalness,flatShading:m0.flatShading})):new THREE.MeshBasicMaterial(base);
 if(std){const hero=!!m0.userData.hero;if(hero){mat.envMap=HERO.env;mat.userData.envBase=m0.userData.envBase;mat.envMapIntensity=m0.envMapIntensity;mat.userData.hero=1}mat.onBeforeCompile=hero?(sh=>{btEmis(sh);heroRim(sh)}):btEmis;mat.customProgramCacheKey=()=>hero?'btEmisH':'btEmis'}
 b={key,geo:g,mat,std,add,cs:o.castShadow,rs:o.receiveShadow,cap:0,im:null,n:0,need:0};btGrow(b,16);BT.bk.set(key,b);return b}
function btReg(root){root.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||o.isPoints||BT.map.has(o))return;const e={o,i:BT.ents.length,mat:null,geo:null,ver:-1,tr:null,op:-1,cs:null,rs:null,b:null,live:false};BT.ents.push(e);BT.map.set(o,e)});return root}
function btUnreg(root){root.traverse(o=>{const e=BT.map.get(o);if(!e)return;BT.map.delete(o);const last=BT.ents.pop();if(last!==e){BT.ents[e.i]=last;last.i=e.i}o.layers.set(0)})}
function btSync(){const E=BT.ents;for(const b of BT.bk.values())b.need=0;
 for(let i=0;i<E.length;i++){const e=E[i],o=e.o;e.live=false;
  let p=o;while(p&&p.visible&&p!==scene)p=p.parent;if(p!==scene||!scene.visible)continue;
  const m=o.material;
  if(m!==e.mat||o.geometry!==e.geo||m.version!==e.ver||m.transparent!==e.tr||m.blending!==e.op||o.castShadow!==e.cs||o.receiveShadow!==e.rs){e.mat=m;e.geo=o.geometry;e.ver=m.version;e.tr=m.transparent;e.op=m.blending;e.cs=o.castShadow;e.rs=o.receiveShadow;const ck=btClass(m);e.b=ck?btBucket(o,ck):null}
  if(!e.b||o.matrixWorld.determinant()<=0){if(o.layers.mask!==1)o.layers.set(0);continue}
  if(o.layers.mask===1)o.layers.set(BT.LAYER);e.live=true;e.b.need++}
 for(const b of BT.bk.values()){if(b.need>b.cap){let c=b.cap;while(c<b.need)c*=2;btGrow(b,c)}b.n=0}
 for(let i=0;i<E.length;i++){const e=E[i];if(!e.live)continue;const b=e.b,o=e.o,m=o.material,n=b.n++;
  b.im.instanceMatrix.array.set(o.matrixWorld.elements,n*16);const ca=b.im.instanceColor.array,c=m.color,a=b.add?m.opacity:1;ca[n*3]=c.r*a;ca[n*3+1]=c.g*a;ca[n*3+2]=c.b*a;
  if(b.std){const ea=b.em.array,em=m.emissive,k=m.emissiveIntensity;ea[n*3]=em.r*k;ea[n*3+1]=em.g*k;ea[n*3+2]=em.b*k}}
 for(const b of BT.bk.values()){const im=b.im;if(im.count!==b.n||b.n){im.count=b.n;im.instanceMatrix.needsUpdate=true;im.instanceColor.needsUpdate=true;if(b.std)b.em.needsUpdate=true}}}

function optModel(g,keep,skip,min,vc){mergeLeaves(g,keep,skip,vc);return pruneShadows(g,min||.3)}
function castAll(o,recv){o.traverse(m=>{if(m.isMesh&&!m.material.transparent&&!(m.material.blending===THREE.AdditiveBlending)){m.castShadow=true;if(recv)m.receiveShadow=true}});return o}
const LM=new THREE.PointLight(0xffffff,0,7,2);scene.add(LM);const LX=new THREE.PointLight(0xffaa55,0,15,2);scene.add(LX);
function lightX(x,y,z,col,i){if(i<LX.intensity*.7)return;LX.position.set(x,y,z);LX.color.setHex(col);LX.intensity=i}

const MC={},CCc={};
const CC=c=>CCc[c]||(CCc[c]=new THREE.Color(c));
const M=(c,o)=>{o=Object.assign({},o||{});let rough=.62,met=.08;if(o.shininess){rough=o.shininess>40?.32:.5;met=.35;delete o.shininess}const col=new THREE.Color(c),lum=col.r*.3+col.g*.59+col.b*.11;if(lum<.22){met=Math.max(met,.45);rough=Math.min(rough,.45)}return new THREE.MeshStandardMaterial(Object.assign({color:c,flatShading:true,roughness:rough,metalness:met},o))};
const MS=c=>MC['p'+c]||(MC['p'+c]=M(c));
const GL=c=>MC['g'+c]||(MC['g'+c]=new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(HG)}));
const ADDM=c=>MC['a'+c]||(MC['a'+c]=new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(HDR),blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));
const GEO={box:new THREE.BoxGeometry(1,1,1),cyl:new THREE.CylinderGeometry(.5,.5,1,10),cyl6:new THREE.CylinderGeometry(.5,.5,1,6),sph:new THREE.SphereGeometry(.5,12,9),ico:new THREE.IcosahedronGeometry(.5,0),oct:new THREE.OctahedronGeometry(.5,0),cone:new THREE.ConeGeometry(.5,1,8),dode:new THREE.DodecahedronGeometry(.5,0),tor:new THREE.TorusGeometry(.5,.05,6,32),ring:new THREE.RingGeometry(.86,1,48)};
function P(g,m,sx,sy,sz,x,y,z,par,lv){const o=new THREE.Mesh(GEO[g],m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);if(par)par.add(o);if(lv)o.userData.lv=lv;return o}
function flame(par,x,y,z,w,len,col){const p=new THREE.Group();p.position.set(x,y,z);const f=new THREE.Mesh(GEO.cone,ADDM(col||0xffb347));f.scale.set(w,1,w);f.position.y=-.5;f.rotation.x=Math.PI;p.add(f);const f2=new THREE.Mesh(GEO.cone,ADDM(0xffffff));f2.scale.set(w*.45,.55,w*.45);f2.position.y=-.28;f2.rotation.x=Math.PI;p.add(f2);p.scale.y=len;par.add(p);return p}

/* ================= EFFETTI ================= */
const dummy=new THREE.Object3D();
class PS{
 constructor(sc,geo,mat,cap){this.cap=cap;this.a=[];this.m=new THREE.InstancedMesh(geo,mat,cap);this.m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);this.m.frustumCulled=false;this.m.setColorAt(0,CC(0xffffff));this.m.count=0;sc.add(this.m)}
 add(o){if(this.a.length>=this.cap)this.a.shift();o.t=0;if(o.rx===undefined){o.rx=rnd(0,6);o.ry=rnd(0,6)}if(!o.vr)o.vr=0;this.a.push(o);return o}
 clear(){this.a.length=0;this.m.count=0}
 update(dt,S){
  const a=this.a;let n=0;
  for(let i=0;i<a.length;i++){const p=a[i];p.t+=dt;if(p.t>=p.life)continue;
   if(p.g)p.vy-=p.g*dt;if(p.drag){const k=Math.exp(-p.drag*dt);p.vx*=k;p.vy*=k;p.vz*=k}
   p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=(p.vz+(p.scroll?S:0))*dt;
   if(p.bounce&&p.y<p.floor){p.y=p.floor;if(p.vy<-1.5){p.vy*=-.32;p.vx*=.55;p.vz*=.55;p.vr*=.5}else{p.vy=0;p.vx*=.8;p.vz*=.8;p.vr*=.8}}
   const u=p.t/p.life,s=Math.max(.0001,p.s0+(p.s1-p.s0)*(p.ease?p.ease(u):u));
   dummy.position.set(p.x,p.y,p.z);
   if(p.str){dummy.lookAt(p.x+p.vx+1e-4,p.y+p.vy,p.z+p.vz);const sp=Math.hypot(p.vx,p.vy,p.vz);dummy.scale.set(s,s,s*(1+p.str*Math.min(sp,30)*.06))}
   else{p.rx+=p.vr*dt;p.ry+=p.vr*.7*dt;dummy.rotation.set(p.rx,p.ry,0);if(p.sq)dummy.scale.set(s*p.sq[0],s*p.sq[1],s*p.sq[2]);else dummy.scale.setScalar(s)}
   dummy.updateMatrix();this.m.setMatrixAt(n,dummy.matrix);this.m.setColorAt(n,p.c);a[n++]=p}
  a.length=n;this.m.count=n;this.m.instanceMatrix.needsUpdate=true;if(this.m.instanceColor)this.m.instanceColor.needsUpdate=true;
 }
}
const glowMat=new THREE.MeshBasicMaterial({color:new THREE.Color(HDR,HDR,HDR),blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false});
const FXG=new PS(scene,GEO.box,glowMat,1500);
const FXS=new PS(scene,GEO.ico,new THREE.MeshLambertMaterial({color:0xffffff}),300);
const FXD=new PS(scene,GEO.box,new THREE.MeshPhongMaterial({color:0xffffff,flatShading:true,shininess:10}),320);
const runit=()=>{const v=new V3(rnd(-1,1),rnd(-1,1),rnd(-1,1));return v.lengthSq()<.01?v.set(0,1,0):v.normalize()};
const fx={
 spark(x,y,z,col,n,sp,o){if(!SV.fx)n=Math.ceil(n*.5);for(let i=0;i<n;i++){const d=runit(),v=sp*rnd(.35,1);FXG.add(Object.assign({x,y,z,vx:d.x*v,vy:Math.abs(d.y)*v*.8+v*.2,vz:d.z*v,g:10,drag:1.5,life:rnd(.22,.45),s0:rnd(.05,.1),s1:0,str:2.2,c:CC(col),scroll:1},o||{}))}},
 glow(x,y,z,col,s,life,o){FXG.add(Object.assign({x,y,z,vx:0,vy:0,vz:0,life,s0:s,s1:0,c:CC(col),scroll:1},o||{}))},
 smoke(x,y,z,col,n,sz,o){for(let i=0;i<n;i++)FXS.add(Object.assign({x:x+rnd(-.3,.3),y:y+rnd(-.1,.2),z:z+rnd(-.3,.3),vx:rnd(-.6,.6),vy:rnd(.6,1.6),vz:rnd(-.6,.6),drag:1.2,life:rnd(.6,1.1),s0:0,s1:(sz||.6)*rnd(.7,1.3),ease:E.bell,vr:rnd(-2,2),c:CC(col),scroll:1},o||{}))},
 debris(x,y,z,cols,n,sp,sz,o){if(!SV.fx)n=Math.ceil(n*.5);for(let i=0;i<n;i++){const d=runit(),v=sp*rnd(.4,1),s=(sz||.18)*rnd(.6,1.4);FXD.add(Object.assign({x,y,z,vx:d.x*v,vy:Math.abs(d.y)*v+rnd(2,5),vz:d.z*v,g:20,life:rnd(1,1.8),s0:s,s1:0,ease:E.late,vr:rnd(-12,12),c:CC(pick(cols)),scroll:1,bounce:1,floor:s*.3,sq:[1,rnd(.4,1),rnd(.8,1.6)]},o||{}))}},
};
/* lampi, anelli, raggi (mesh con opacità propria) */
const efx=[],efxPool={};
const DECALGEO=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2);
function efxNew(type,col,parent){
 const p=efxPool[type]||(efxPool[type]=[]);let m=p.pop();
 if(!m){if(type==='decal'){m=new THREE.Mesh(DECALGEO,new THREE.MeshBasicMaterial({map:shTex,color:0x000000,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.renderOrder=1}else m=new THREE.Mesh(type==='ring'||type==='vring'?GEO.ring:type==='beam'?GEO.box:type==='cone'?GEO.cone:type==='fire'?GEO.ico:GEO.sph,new THREE.MeshBasicMaterial({blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false,side:THREE.DoubleSide}));m.userData.type=type;btReg(m)}
 m.material.color.setHex(col);if(type!=='decal')m.material.color.multiplyScalar(HDR);m.material.opacity=1;m.rotation.set(0,0,0);m.scale.setScalar(1);m.visible=true;(parent||scene).add(m);return m;
}
const IFX=(()=>{const mk=(geo,rx)=>{const m=new THREE.InstancedMesh(geo,new THREE.MeshBasicMaterial({blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false,side:THREE.DoubleSide}),200);m.frustumCulled=false;m.count=0;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);m.setColorAt(0,new THREE.Color());scene.add(m);return{m,a:[],rx}};return{flash:mk(GEO.sph,0),ring:mk(GEO.ring,-Math.PI/2)}})();
const ifxO=new THREE.Object3D(),ifxC=new THREE.Color();
function ifxAdd(k,x,y,z,col,size,life){const P=IFX[k];if(P.a.length>=200)P.a.shift();P.a.push({x,y,z,s:size,life,t:0,c:new THREE.Color(col).multiplyScalar(HDR)})}
function ifxUpd(dt,S){for(const k in IFX){const P=IFX[k],a=P.a;let n=0;for(let i=0;i<a.length;i++){const e=a[i];e.t+=dt;if(e.t>=e.life)continue;e.z+=S*dt;const u=e.t/e.life;let sc,o;
  if(k==='flash'){sc=e.s*(.35+.65*E.outC(u));o=Math.pow(1-u,1.6)}else{sc=.15+e.s*E.outC(u);o=Math.pow(1-u,1.4)*.9}
  ifxO.position.set(e.x,e.y,e.z);ifxO.rotation.set(P.rx,0,0);ifxO.scale.setScalar(Math.max(.001,sc));ifxO.updateMatrix();P.m.setMatrixAt(n,ifxO.matrix);P.m.setColorAt(n,ifxC.copy(e.c).multiplyScalar(o));a[n++]=e}
 a.length=n;P.m.count=n;if(n){P.m.instanceMatrix.needsUpdate=true;P.m.instanceColor.needsUpdate=true}}}
function efxAdd(m,life,up,scroll){efx.push({m,t:0,life,up,scroll});up(m,0)}
function efxUpd(dt,S){for(let i=efx.length-1;i>=0;i--){const e=efx[i];e.t+=dt;const u=e.t/e.life;if(e.scroll)e.m.position.z+=S*dt;if(u>=1){e.m.parent&&e.m.parent.remove(e.m);efxPool[e.m.userData.type].push(e.m);efx.splice(i,1);continue}e.up(e.m,u)}}
fx.flash=(x,y,z,col,size,life,par)=>{if(!par)return ifxAdd('flash',x,y,z,col,size,life||.18);const m=efxNew('flash',col,par);m.position.set(x,y,z);efxAdd(m,life||.18,(m,u)=>{m.scale.setScalar(size*(.35+.65*E.outC(u)));m.material.opacity=Math.pow(1-u,1.6)},!par)};
fx.ring=(x,y,z,col,r,life,par)=>{if(!par)return ifxAdd('ring',x,y,z,col,r,life||.4);const m=efxNew('ring',col,par);m.position.set(x,y,z);m.rotation.x=-Math.PI/2;efxAdd(m,life||.4,(m,u)=>{m.scale.setScalar(.15+r*E.outC(u));m.material.opacity=Math.pow(1-u,1.4)*.9},!par)};
fx.beam=(x,y,z0,z1,col,w,life)=>{const m=efxNew('beam',col);m.position.set(x,y,(z0+z1)/2);efxAdd(m,life,(m,u)=>{const k=1-E.outQ(u);m.scale.set(w*k+.01,w*k*.7+.01,Math.abs(z1-z0));m.material.opacity=k},true)};
fx.muzzle=(par,x,y,z,col,s)=>{const m=efxNew('cone',col,par);m.position.set(x,y,z);m.rotation.x=-Math.PI/2;efxAdd(m,.07,(m,u)=>{const k=E.bell(Math.min(1,u*1.4));m.scale.set(s*.6*k+.01,s*1.6*k+.01,s*.6*k+.01);m.material.opacity=1-u});const f=efxNew('flash',0xffffff,par);f.position.set(x,y,z);efxAdd(f,.06,(m,u)=>{m.scale.setScalar(s*.7*(1-u)+.01);m.material.opacity=1-u})};
fx.fire=(x,y,z,s)=>{const m=efxNew('fire',0xffffff);m.position.set(x,y,z);m.rotation.set(rnd(0,6),rnd(0,6),rnd(0,6));const sp=rnd(-3,3);efxAdd(m,.42+s*.1,(m,u)=>{m.scale.setScalar(Math.max(.01,s*(.3+.95*E.outC(u))));m.rotation.y+=.016*sp;const k=HDR*(1-u*.6);if(u<.1)m.material.color.setRGB(1*k,.92*k,.65*k);else if(u<.4)m.material.color.setRGB(1*k,lerp(.8,.4,(u-.1)/.3)*k,lerp(.4,.08,(u-.1)/.3)*k);else m.material.color.setRGB(lerp(1,.5,(u-.5)/.5)*k,lerp(.45,.08,(u-.5)/.5)*k,.08*k);m.material.opacity=1-E.inC(u)},true)};
fx.decal=(x,z,r,life)=>{const m=efxNew('decal',0x000000);m.position.set(x,.025,z);m.rotation.set(0,rnd(0,6),0);m.scale.set(r*2,1,r*2);efxAdd(m,life||4,(m,u)=>{m.material.opacity=u<.75?.85:.85*(1-(u-.75)/.25)},true)};
fx.portal=(x,y,z,col,life)=>{const m=efxNew('vring',col);m.position.set(x,y,z);efxAdd(m,life,(m,u)=>{const k=u<.75?E.outB(u/.75):1-E.inC((u-.75)/.25);m.scale.setScalar(Math.max(.01,1.3*k));m.rotation.z+=.25;m.material.opacity=.9});const c=efxNew('flash',col);c.position.set(x,y,z);efxAdd(c,life,(m,u)=>{m.scale.setScalar(.15+.35*E.bell(u));m.material.opacity=.35*E.bell(u)})};
fx.marker=(x,z,col,r,life)=>{const m=efxNew('ring',col);m.position.set(x,.04,z);m.rotation.x=-Math.PI/2;efxAdd(m,life,(m,u)=>{m.scale.setScalar(r*(1.25-.25*u));m.material.opacity=.35+.45*Math.abs(Math.sin(u*Math.PI*6))},false)};
/* emettitori temporanei */
const emitters=[];
function emit(life,fn){emitters.push({t:0,life,fn})}
function emitUpd(dt){for(let i=emitters.length-1;i>=0;i--){const e=emitters[i];e.t+=dt;e.fn(dt,e.t/e.life);if(e.t>=e.life)emitters.splice(i,1)}}
/* ombre a macchia */
const shTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(0,0,0,.42)');gr.addColorStop(.55,'rgba(0,0,0,.2)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const SH=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}),260);SH.frustumCulled=false;SH.renderOrder=1;scene.add(SH);let shN=0;
/* indicatori a terra: anelli semantici (ciano giocatore, rosso nemico, grigio casse) e segnali di pericolo */
const RNG=new THREE.InstancedMesh(new THREE.RingGeometry(.74,1,28).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xffffff,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-3}),140);RNG.frustumCulled=false;RNG.renderOrder=2;RNG.setColorAt(0,new THREE.Color(1,1,1));scene.add(RNG);let rgN=0;
const WARN=new THREE.InstancedMesh(new THREE.ConeGeometry(.24,.46,4).rotateX(Math.PI),new THREE.MeshBasicMaterial({color:new THREE.Color(1,.16,.16).multiplyScalar(Math.max(1,HG)),fog:false}),40);WARN.frustumCulled=false;scene.add(WARN);let wnN=0;
function ring(x,z,r,col,y){if(rgN>=140)return;dummy.position.set(x,y||.045,z);dummy.rotation.set(0,0,0);dummy.scale.set(r,1,r);dummy.updateMatrix();RNG.setMatrixAt(rgN,dummy.matrix);RNG.setColorAt(rgN,CC(col));rgN++}
function warnAt(x,y,z){if(wnN>=40)return;dummy.position.set(x,y,z);dummy.rotation.set(0,T*5,0);dummy.scale.setScalar(1);dummy.updateMatrix();WARN.setMatrixAt(wnN++,dummy.matrix)}
function shadow(x,z,r,h){if(shN>=260)return;const k=clamp(1-(h||0)*.1,.35,1);dummy.position.set(x,.02,z);dummy.rotation.set(0,0,0);dummy.scale.set(r*2*k,1,r*2*k);dummy.updateMatrix();SH.setMatrixAt(shN++,dummy.matrix)}

/* ================= MONDO ================= */
const LEN=140,REP=18;
const gc=document.createElement('canvas');gc.width=256;gc.height=256;
const gtex=new THREE.CanvasTexture(gc);gtex.wrapS=gtex.wrapT=THREE.RepeatWrapping;gtex.repeat.set(1,REP);
const groundMat=new THREE.MeshStandardMaterial({map:gtex,roughness:.95,metalness:0});
const track=new THREE.Mesh(new THREE.PlaneGeometry(8.4,LEN),groundMat);track.rotation.x=-Math.PI/2;track.position.z=-LEN/2+12;track.receiveShadow=true;scene.add(track);
const edgeMat=new THREE.MeshStandardMaterial({color:0x884422,roughness:1,metalness:0,flatShading:true});
const outer=new THREE.Mesh(new THREE.PlaneGeometry(260,260),edgeMat);outer.rotation.x=-Math.PI/2;outer.position.set(0,-.08,-90);outer.receiveShadow=true;scene.add(outer);
const stars=(()=>{const n=420,p=new Float32Array(n*3);for(let i=0;i<n;i++){const a=rnd(-1.4,1.4),e=rnd(.05,1.2),r=230;p[i*3]=Math.sin(a)*Math.cos(e)*r;p[i*3+1]=Math.sin(e)*r*.8+10;p[i*3+2]=-Math.cos(a)*Math.cos(e)*r}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));const m=new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:1.4,sizeAttenuation:false,fog:false}));scene.add(m);return m})();
const railMat=new THREE.MeshBasicMaterial({color:0xffffff});
for(const s of[-1,1])P('box',railMat,.08,.08,LEN,s*4.25,.04,-LEN/2+12,scene);
const skyOrb=new THREE.Mesh(new THREE.IcosahedronGeometry(.5,1),new THREE.MeshStandardMaterial({color:0xffffff,fog:false,flatShading:true,roughness:.9,metalness:0,emissive:0x111111}));skyOrb.scale.setScalar(44);skyOrb.position.set(-40,34,-200);scene.add(skyOrb);
/* Umbra: filamenti di luce che ricadono da un punto nel cielo (come un salice) + stelle a quattro punte. Due mesh statiche (alone e anima),
   geometria rifatta solo al cambio di zona (skyFil), nessun costo per fotogramma */
const SKYF={g:new THREE.Group(),h:null,c:null};scene.add(SKYF.g);SKYF.g.visible=false;
function skyFil(n){const G=SKYF.g;G.visible=n>0;for(const m of[SKYF.h,SKYF.c])if(m){G.remove(m);m.geometry.dispose()}SKYF.h=SKYF.c=null;if(!n)return;
 const ox=rnd(-25,25),oy=rnd(25,28),oz=-200,H=[],C=[],quad=(A,ax,ay,bx,by,w)=>{const dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy)||1,nx=-dy/l*w,ny=dx/l*w;A.push(ax-nx,ay-ny,oz,bx-nx,by-ny,oz,bx+nx,by+ny,oz,ax-nx,ay-ny,oz,bx+nx,by+ny,oz,ax+nx,ay+ny,oz)};
 for(let k=0;k<n;k++){const side=k%2?1:-1,a=rnd(.1,1.25),sp=rnd(28,62),up=rnd(2,8),grav=rnd(16,30);let px=ox,py=oy;const st=12;
  for(let t=1;t<=st;t++){const u=t/st,x=ox+side*Math.sin(a)*sp*u+rnd(-.9,.9),y=oy+up*u-grav*u*u+rnd(-.7,.7);quad(H,px,py,x,y,.9*(1-u*.5));quad(C,px,py,x,y,.22*(1-u*.6));
   if(t>4&&Math.random()<.28){let qx=x,qy=y;const b=side*rnd(.2,.8);for(let j=1;j<4;j++){const nx=qx+Math.cos(b)*side*3+rnd(-.6,.6),ny=qy-rnd(1.5,3);quad(H,qx,qy,nx,ny,.5);quad(C,qx,qy,nx,ny,.12);qx=nx;qy=ny}}px=x;py=y}}
 const st=(x,y,r,w)=>{quad(C,x-r,y,x+r,y,w);quad(C,x,y-r,x,y+r,w)};st(ox,oy,4.5,.22);st(ox,oy,1.4,.5);for(let k=0;k<7;k++)st(rnd(-90,90),rnd(14,34),rnd(1,2.2),.14);
 const mk=(A,col)=>{const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(A,3));const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:col,fog:false,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.frustumCulled=false;G.add(m);return m};
 SKYF.h=mk(H,new THREE.Color(0xff5a1a).multiplyScalar(.55));SKYF.c=mk(C,new THREE.Color(0xffc09a).multiplyScalar(1.15))}
const skyRing=new THREE.Mesh(GEO.tor,new THREE.MeshBasicMaterial({color:0xffffff,fog:false,transparent:true,opacity:.55}));skyRing.scale.set(80,80,30);skyRing.position.copy(skyOrb.position);skyRing.rotation.set(1.2,.3,.2);scene.add(skyRing);
const props=[];
function buildProps(p){
 for(const o of props){scene.remove(o);btUnreg(o)}props.length=0;
 if(p===PLANETS[4])return;/* Umbra: il bordo (stelle, mare, pietre lunari) basta; le vecchie croci e le sfere rosse confondevano */
 const m=M(p.pc),gm=GL(p.lane),dkc=(c,f)=>new THREE.Color(c).multiplyScalar(f).getHex(),mix=WV.mix||{[p.props]:1},ks=Object.keys(mix),tw=ks.reduce((a,k)=>a+mix[k],0);
 const kind=()=>{let r=Math.random()*tw;for(const k of ks){r-=mix[k];if(r<=0)return k}return ks[0]};
 const ferro=true,n=ferro?Math.max(14,Math.min(28,Math.round(22*WV.pk))):Math.max(14,Math.round(46*WV.pk));
 for(let i=0;i<n;i++){
  const g=new THREE.Group(),s=rnd(WV.ps[0],WV.ps[1]),k=kind();
  if(k==='rock'){P('dode',m,s*1.3,s*.8,s,0,s*.3,0,g);if(Math.random()<.4)P('dode',m,s*.6,s*.5,s*.6,s*.7,s*.2,.3,g)}
  else if(k==='dune'){P('sph',M(dkc(p.ground,.82)),s*3.2,s*.6,s*1.9,0,0,0,g);if(Math.random()<.5)P('sph',M(dkc(p.ground,.72)),s*1.8,s*.45,s*1.2,s*1.4,0,s*.6,g)}
  else if(k==='wreck'){const b=P('box',MS(0x6b4a3a),s*1.4,s*.5,s*.9,0,s*.32,0,g);b.rotation.z=rnd(-.3,.3);P('box',m,s*.7,s*.35,s*.7,-s*.2,s*.72,0,g).rotation.y=rnd(-.4,.4);
   for(const sx of[-1,1])P('cyl6',MS(0x3a3d44),s*.42,s*.2,s*.42,sx*s*.55,s*.2,s*.5,g).rotation.z=Math.PI/2;
   P('cyl',MS(0x8a3a1a),s*.08,s*1.2,s*.08,s*.3,s*.9,-s*.2,g).rotation.z=rnd(.5,1.1)}
  else if(k==='ice'){P('cone',m,s*.7,s*2.4,s*.7,0,s*1.1,0,g);P('ico',MS(0xffffff),s*.9,s*.6,s*.9,s*.5,s*.2,0,g)}
  else if(k==='berg'){P('dode',MS(0xdff6ff),s*1.7,s*1.2,s*1.5,0,s*.45,0,g);P('oct',M(0x9fd0f0),s*.45,s*1.5,s*.45,s*.5,s*.9,0,g);P('box',M(0x5d9ccb),s*1.3,.04,s*.9,-s*.3,s*1.02,0,g)}
  else if(k==='tree'){/* Viridia: albero della giungla, tronco alto con contrafforti, chioma a strati che ondeggia, liana */const wd=MS(0x4a2e1a),h=s*rnd(2.4,3.2);
   P('cyl6',wd,s*.3,h,s*.3,0,h/2,0,g);for(let j=0;j<2;j++){const a=j*3.14+.6;P('box',wd,s*.08,s*.6,s*.7,Math.cos(a)*s*.16,s*.26,Math.sin(a)*s*.16,g).rotation.y=-a}
   const c=new THREE.Group();c.position.y=h;g.add(c);g.userData.sway=c;P('ico',m,s*2.1,s*.75,s*2.1,0,0,0,c);P('ico',MS(0x1f5a18),s*1.5,s*.6,s*1.5,s*.35,s*.42,-s*.2,c);
   if(Math.random()<.6)P('box',MS(0x2f6b2a),s*.05,s*1.3,s*.05,s*.6,-s*.6,s*.3,c);if(Math.random()<.4)P('sph',gm,s*.14,s*.14,s*.14,-s*.6,-s*.25,s*.4,c)}
  else if(k==='palm'){/* palma: tronco ad arco in due pezzi, ciuffo di fronde che ricadono */const wd=MS(0x6b4a2a),lf=M(0x3c9a2a),bn=rnd(.15,.3);
   P('cyl6',wd,s*.2,s*1.3,s*.2,0,s*.65,0,g).rotation.z=bn;const t2=P('cyl6',wd,s*.17,s*1.3,s*.17,s*.45,s*1.85,0,g);t2.rotation.z=bn*2.2;
   const c=new THREE.Group();c.position.set(s*.75,s*2.45,0);g.add(c);g.userData.sway=c;for(let j=0;j<5;j++){const a=j*1.257;const f=P('oct',j%2?lf:MS(0x2f6b2a),s*1.5,s*.06,s*.32,Math.cos(a)*s*.62,-s*.12,Math.sin(a)*s*.62,c);f.rotation.set(0,-a,-.42)}}
  else if(k==='fern'){/* felci e foglie larghe del sottobosco, con un fiore tossico */const lf=M(pick([0x3c9a2a,0x2f7a22,0x4a8a2a]));
   for(let j=0;j<4;j++){const a=j*1.571+rnd(-.2,.2);const f=P('oct',lf,s*1.05,s*.05,s*.3,Math.cos(a)*s*.45,s*.32,Math.sin(a)*s*.45,g);f.rotation.set(0,-a,.5)}
   if(Math.random()<.5)P('sph',GL(0xff3cac),s*.16,s*.16,s*.16,0,s*.42,0,g)}
  else if(k==='lava'){P('dode',m,s*1.3,s,s*1.2,0,s*.35,0,g);g.userData.glow=P('box',gm,s*.9,.06,.12,0,s*.62,s*.55,g)}
  else if(k==='column'){const c=rint(3,5);for(let j=0;j<c;j++){const h=s*rnd(1,3.2);P('cyl6',m,s*.42,h,s*.42,rnd(-.7,.7)*s,h/2,rnd(-.7,.7)*s,g)}}
  else if(k==='ruin'){const rm=MS(0x3a2a6a),br=Math.random()<.5;for(const sx of[-1,1])P('box',rm,s*.38,s*(br&&sx>0?1.1:2.2),s*.38,sx*s*.7,s*(br&&sx>0?.55:1.1),0,g);if(!br)P('box',MS(0x2c2747),s*2,s*.32,s*.5,0,s*2.3,0,g);g.userData.glow=P('oct',gm,s*.18,s*.42,s*.18,0,s*1.3,0,g)}
  else if(k==='float'){const f=new THREE.Group();f.position.y=f.userData.y0=s*2.4;g.add(f);g.userData.bob=f;P('dode',MS(0x2c2747),s*1.2,s*.75,s*1.1,0,0,0,f);P('oct',m,s*.28,s*.9,s*.28,0,-s*.7,0,f)}
  else if(k==='cross'){/* Umbra: croce di luce piantata nel mare cremisi, un po' storta */const cm=MC.ucr||(MC.ucr=new THREE.MeshBasicMaterial({color:0xd8fff0})),h=s*rnd(1.6,2.6);g.rotation.z=rnd(-.12,.12);
   P('box',cm,s*.12,h,s*.12,0,h/2,0,g);P('box',cm,s*.72,s*.12,s*.12,0,h*.74,0,g);P('cyl',MC.ucb||(MC.ucb=new THREE.MeshBasicMaterial({color:0x6ae0c0})),s*.5,.04,s*.5,0,.02,0,g)}
  else if(k==='orb'){/* sfera rossa su un cumulo che cola nel mare (la "fonte" del mare cremisi) */P('cone',M(0x8a1420),s*1.5,s*1.6,s*1.5,0,s*.8,0,g);g.userData.glow=P('sph',GL(0xff3048),s*.9,s*.9,s*.9,0,s*1.95,0,g);P('cyl',M(0x4a0a12),s*2.4,.05,s*2.4,0,.03,0,g)}
  else{P('oct',m,s*.6,s*2.2,s*.6,0,s*1,0,g);g.userData.glow=P('oct',gm,s*.25,s*.9,s*.25,s*.5,s*.45,0,g)}
  const side=i%2?1:-1;g.position.set(side*(ferro?rnd(18,30):rnd(WV.px[0],WV.px[1])),0,rnd(-150,14));g.rotation.y=rnd(0,6);g.userData.ph=rnd(0,6);
  castAll(g);pruneShadows(g,.4);btReg(g);scene.add(g);props.push(g);
 }
}
/* bordi della pista: dettagli di ambientazione per pianeta, istanziati e scorrevoli col terreno */
const BD=[];
const bdN=(t,n)=>Math.max(0,Math.round(n*(WV.bd[t]??1)));
function bdLayer(geo,mat,n,gen,tag){const t=(tag||'').replace('=','');if(tag&&tag[0]!=='=')n=bdN(t,n);if(n<1)return;const hh=WV.h[t]||1,hw=Math.sqrt(hh);const m=new THREE.InstancedMesh(geo,mat,n);m.frustumCulled=false;const it=[];for(let i=0;i<n;i++){const o=gen(i);if(hh!==1){o.y*=hh;o.sy*=hh;o.sx*=hw;o.sz*=hw}if(!o.side)o.side=i%2?1:-1;it.push(o)}scene.add(m);BD.push({m,it})}
function bdUpd(dz){if(NVB.gm)NVB.gm.color.setScalar(.78+.22*Math.sin(T*1.25));if(VRB.gm)VRB.gm.color.setScalar(.8+.2*Math.sin(T*1.7));if(PYB.gm)PYB.gm.color.setScalar(.84+.16*Math.sin(T*2.3));for(const L of BD){const m=L.m;for(let i=0;i<L.it.length;i++){const o=L.it[i];o.z+=dz;if(o.z>16)o.z-=170;
 dummy.position.set(o.side*o.x,o.y+(o.bob?Math.sin(T*1.7+o.z*.3)*o.bob:0),o.z);dummy.rotation.set(o.rx||0,(o.ry||0)+(o.spin?T*o.spin:0),(o.rz||0)*o.side);dummy.scale.set(o.sx,o.sy,o.sz);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix)}m.instanceMatrix.needsUpdate=true}}
/* FERROX — bordo rifatto (dicembre 2026, richiesta utente): deserto di dune con le rovine sepolte della miniera Halvar.
   Ogni famiglia e' UN modello con colori per vertice (fhGeometry) disegnato in UN InstancedMesh: 14 draw call per tutto il bordo.
   Convenzione dei modelli: x locale = distanza dalla strada (0 = lato strada, cresce verso l'esterno), y in alto, z lungo la strada;
   a sinistra si ruotano di PI (ry) cosi' il fronte guarda sempre la strada. Quello che sta sotto y=0 e' "sepolto" dal suolo.
   Dune e cumuli sono campi di altezza (fhField) con cresta, faccia sopravvento chiara e faccia di frana in ombra, increspature del vento. */
const FHB={geo:new Map(),mat:null};
function fhGeometry(id,build){
 if(FHB.geo.has(id))return FHB.geo.get(id);
 const B0=[[],[],[]],B1=[[],[],[]],B2=[[],[],[]],d=new THREE.Object3D();
 const add=(key,col,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0)=>{const [p,n,c]=add.G===2?B2:add.G?B1:B0;
  const src=typeof key==='string'?GEO[key]:key,q=src.index?src.toNonIndexed():src.clone();
  d.position.set(x,y,z);d.rotation.set(rx,ry,rz);d.scale.set(sx,sy,sz);d.updateMatrix();q.applyMatrix4(d.matrix);if(add.M)q.applyMatrix4(add.M);
  const pa=q.getAttribute('position'),na=q.getAttribute('normal'),ca=q.getAttribute('color'),cc=new THREE.Color(col);
  for(let i=0;i<pa.count;i++){p.push(pa.getX(i),pa.getY(i),pa.getZ(i));n.push(na.getX(i),na.getY(i),na.getZ(i));if(ca)c.push(ca.getX(i)*cc.r,ca.getY(i)*cc.g,ca.getZ(i)*cc.b);else c.push(cc.r,cc.g,cc.b)}q.dispose();
 };
 add.M=null;add.G=0;build(add);const mk=([p,n,c])=>{const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(c,3));geo.computeBoundingSphere();return geo};
 const geo=mk(B0);if(B1[0].length){geo.userData.glow=mk(B1);FHB.geo.set(id+'_g',geo.userData.glow)}if(B2[0].length){geo.userData.alt=mk(B2);FHB.geo.set(id+'_o',geo.userData.alt)}FHB.geo.set(id,geo);return geo;
}
/* campo di altezza w x d (x da 0 a w, z centrato), f(u,v) -> [altezza, colore] */
function fhField(w,d,nx,nz,f){const g=new THREE.PlaneGeometry(w,d,nx,nz);g.rotateX(-Math.PI/2);g.translate(w/2,0,0);const pa=g.attributes.position,col=[],C=new THREE.Color();
 for(let i=0;i<pa.count;i++){const u=pa.getX(i)/w,v=pa.getZ(i)/d+.5,r=f(u,v);pa.setY(i,r[0]);C.setHex(r[1]);col.push(C.r,C.g,C.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();return g}
/* attrezzi comuni ai bordi a famiglie (Ferrox, Nivalis) */
function fhTools(seed){const V3=THREE.Vector3,_q=new THREE.Quaternion(),_e=new THREE.Euler(),UP=new V3(0,1,0);
 const B=(a,c,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>a('box',c,x,y,z,w,h,d,rx,ry,rz);
 const CY=(a,c,x,y,z,dia,h,rx=0,ry=0,rz=0,k='cyl')=>a(k,c,x,y,z,dia,h,dia,rx,ry,rz);
 /* trave da A a B (sezione t), anche tubi con k='cyl' */
 const S=(a,c,A,Bp,t,k='box')=>{const dv=new V3(Bp[0]-A[0],Bp[1]-A[1],Bp[2]-A[2]),L=dv.length();_q.setFromUnitVectors(UP,dv.normalize());_e.setFromQuaternion(_q);a(k,c,(A[0]+Bp[0])/2,(A[1]+Bp[1])/2,(A[2]+Bp[2])/2,t,L,t,_e.x,_e.y,_e.z)};
 /* gruppo: tutti i pezzi di fn trasformati insieme (relitti ribaltati, torri inclinate) */
 const G=(a,x,y,z,rx,ry,rz,fn)=>{const pv=a.M,m=new THREE.Matrix4().compose(new V3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new V3(1,1,1));a.M=pv?pv.clone().multiply(m):m;fn();a.M=pv};
 const sm=t=>t<=0?0:t>=1?1:t*t*(3-2*t),edge=(u,v,k=.12)=>sm(Math.min(u,1-u,v,1-v)/k);
 let sd0=seed||7;const rr=()=>(sd0=(sd0*16807)%2147483647)/2147483647;return{B,CY,S,G,sm,edge,rr}}
/* posa le famiglie sui due lati (n per famiglia, fasce [x min, x max, scala min, scala max, rotazione]); con gmat le parti add.G
   diventano un secondo InstancedMesh con le stesse posizioni (scorrono identiche in bdUpd) */
function fhPlace(pre,models,counts,bands,squash,mat,gmat){Object.keys(models).forEach((k,j)=>{
 const n=counts[j],geo=fhGeometry(pre+k,models[k]),[lo,hi,s0,s1,rj]=bands[k];if(!n)return;
 const its=Array.from({length:n},(_,i)=>{const s=rnd(s0,s1),side=i%2?1:-1,gap=170/Math.ceil(n/2),z=-154+(i>>1)*gap+(i%2)*gap*.47,jit=gap*.3;
  return{side,x:rnd(lo,hi),z:((z+rnd(-jit,jit)+154)%170+170)%170-154,y:0,sx:s*(k==='edge'?rnd(.9,1.15):1),sy:s*(squash[k]?rnd(.75,1.2):1),sz:s,ry:rnd(-rj,rj)+(side<0?Math.PI:0)}});
 const lay=(g,m)=>{bdLayer(g,m,n,i=>({...its[i]}),'=fh');const L=BD[BD.length-1].m;L.userData.fh=1;L.instanceMatrix.setUsage(THREE.DynamicDrawUsage)};
 lay(geo,mat);if(gmat&&geo.userData.glow)lay(geo.userData.glow,gmat)})}
function fhBorder(p){
 const SAND=0x8e562e,SANDL=0x9e6236,SANDM=0x804c28,SANDD=0x6c3e20,SLIP=0x552e16,GRD=0x7e4a28,
  rust=0x8a3a1a,rustL=0xa04a22,oxide=0x5a2a12,iron=0x3b302b,dark=0x1c1512,amber=0xe6a022,amberF=0xb8701e,red=0x6a2414,
  conc=0x7a5640,concD=0x4e3424,brick=0x7a3424,brickD=0x5a2618;
 if(!GEO.fhTap)GEO.fhTap=new THREE.CylinderGeometry(.36,.5,1,10);if(!GEO.fhDome)GEO.fhDome=new THREE.SphereGeometry(.5,10,4,0,Math.PI*2,0,Math.PI/2);if(!GEO.tri3)GEO.tri3=new THREE.ConeGeometry(.5,1,3);if(!GEO.fhRing)GEO.fhRing=new THREE.TorusGeometry(.5,.05,4,16);
 const {B,CY,S,G,sm,edge,rr}=fhTools(7);
 /* cumulo di sabbia generico (spinto dal vento contro gli oggetti) */
 const pile=(w,d,h)=>fhField(w,d,8,8,(u,v)=>{const s=2*v-1,x=2*u-1,t=Math.max(0,1-x*x-s*s),hh=h*Math.pow(t,.8)-.1,rp=Math.sin(u*26+v*5)>.55;return[hh,hh>h*.6?SANDL:rp?SANDD:SANDM]});
 const PILE={a:pile(3.2,3.2,.55),b:pile(6,6,2.2),c:pile(4,8,1.2)};
 const models={
  /* 1. ciglio: argine basso di sabbia lungo la strada, increspato dal vento */
  edge(a){a(fhField(2.6,11,8,12,(u,v)=>{const s=2*v-1,x=(u-.45)/.55,r=Math.max(0,1-x*x-s*s*.9),h=.48*Math.pow(r,.9)+.03*Math.sin(u*30+v*9)*r-.12,rp=Math.sin(u*30+v*9)>.35;
   return[h,h<.05?GRD:rp?SANDM:x>.1?SAND:SANDM]}),0xffffff,0,0,0,1,1,1)},
  /* 2. fusti: tre in piedi, uno rovesciato, uno mezzo sepolto, uno schiacciato; cumulo che li abbraccia */
  drums(a){a(PILE.a,0xffffff,.2,0,0,1,1,1);
   const drum=(x,y,z,col,rx,ry,rz,k=1)=>G(a,x,y,z,rx,ry,rz,()=>{CY(a,col,0,.45,0,.62*k,.9,0,0,0,'cyl6');for(const yy of[.2,.7])CY(a,dark,0,yy,0,.66*k,.05,0,0,0,'cyl6');CY(a,iron,0,.905,0,.56*k,.03,0,0,0,'cyl6');B(a,dark,.14,.93,.1,.09,.04,.09)});
   drum(.7,0,-.55,rust,0,.3,0);drum(1.3,0,.2,amberF,0,1.2,0);drum(1.15,0,-1.2,red,0,.5,0);drum(1.9,.31,.9,rust,Math.PI/2,.5,0);drum(.45,-.25,1.05,amberF,0,0,.55);drum(2.15,0,-.4,oxide,0,.2,0,.8);
   B(a,dark,.2,.01,-.1,.9,.02,.6,0,.3,0);B(a,amber,1.32,.45,.52,.3,.08,.02,0,1.2,0)},
  /* 3. rottami: trave a doppia T che esce dalla sabbia, lamiere storte, cartello di pericolo, ingranaggio mezzo sepolto */
  scrap(a){a(PILE.a,0xffffff,0,0,.2,1.3,.8,1.3);
   G(a,1.2,0,-.8,.25,.3,-.75,()=>{B(a,rust,0,.9,0,.07,3.2,.34);for(const z of[-.17,.17])B(a,rustL,0,.9,z,.28,3.2,.05)});
   B(a,rust,1.7,.35,.95,.06,1.3,1.6,.2,.5,-.55);B(a,oxide,.6,.05,1.4,1.5,.05,1.05,0,.4,.06);
   G(a,.4,.35,-1.6,0,.3,.42,()=>{B(a,dark,0,0,0,.05,.9,1.3);for(let i=0;i<4;i++)B(a,amber,-.03,0,-.45+i*.3,.02,.95,.12,.6,0,0)});
   G(a,2.5,.5,.25,.15,1.15,.3,()=>{CY(a,iron,0,0,0,1.25,.18,Math.PI/2);CY(a,rust,0,0,0,.42,.3,Math.PI/2);for(let i=0;i<12;i++){const t=i/12*Math.PI*2;B(a,iron,Math.cos(t)*.68,Math.sin(t)*.68,0,.2,.17,.16,0,0,t)}});
   for(let i=0;i<5;i++)B(a,dark,.3+rr()*2.4,.04,-1.5+rr()*3,.12,.08,.18,0,rr()*3,0)},
  /* 4. condotta spezzata: tubo enorme mezzo sepolto con flange, bocca nera, volantino della valvola, tronco rotolato via */
  pipe(a){CY(a,rust,1.6,.5,-.3,1.6,5.4,Math.PI/2);for(const z of[-2.95,-1,1])CY(a,iron,1.6,.5,z,1.86,.22,Math.PI/2);CY(a,dark,1.6,.5,2.36,1.36,.06,Math.PI/2);
   for(let i=0;i<7;i++){const t=i/7*Math.PI+.2;B(a,iron,1.6+Math.cos(t)*.86,.5+Math.sin(t)*.86,2.42,.22,.18,.16,0,0,t)}
   CY(a,iron,1.6,1.42,-1.6,.12,.42);a('fhRing',amber,1.6,1.62,-1.6,.6,.6,.6,Math.PI/2,0,0);B(a,amber,1.6,1.62,-1.6,.5,.04,.04);B(a,amber,1.6,1.62,-1.6,.04,.04,.5);
   B(a,iron,1.6,.12,-2.2,2.2,.3,.36);a(PILE.a,0xffffff,.6,0,3.1,1,1,1);
   G(a,3,.42,4.4,0,.55,.08,()=>{CY(a,rustL,0,0,0,1.5,1.9,Math.PI/2);CY(a,dark,0,0,.96,1.25,.04,Math.PI/2);CY(a,dark,0,0,-.96,1.25,.04,Math.PI/2);CY(a,iron,0,0,.7,1.7,.16,Math.PI/2)})},
  /* 5. ruota di un camion da miniera, dritta e mezza sepolta, con tasselli e mozzo; una seconda distesa dietro */
  tire(a){G(a,1.3,1.05,0,0,0,0,()=>{CY(a,dark,0,0,0,2.8,.95,0,0,Math.PI/2);for(let i=0;i<18;i++){const t=i/18*Math.PI*2;B(a,iron,0,Math.sin(t)*1.43,Math.cos(t)*1.43,1,.2,.34,-t,0,0)}
    CY(a,rust,0,0,0,1.35,1,0,0,Math.PI/2);CY(a,amberF,-.52,0,0,.55,.06,0,0,Math.PI/2);for(let i=0;i<6;i++){const t=i/6*Math.PI*2;B(a,dark,-.52,Math.sin(t)*.42,Math.cos(t)*.42,.06,.1,.1)}});
   G(a,2.9,.05,1.8,.22,0,.12,()=>{CY(a,dark,0,0,0,2.6,.8);CY(a,SANDD,0,.41,0,1.05,.02);CY(a,rust,0,.3,0,1.2,.3)});a(PILE.a,0xffffff,.1,0,-.9,1,.9,1)},
  /* 6. duna a mezzaluna: faccia lunga e chiara verso la strada, cresta curva, faccia di frana in ombra, corna sottovento */
  dune(a){a(fhField(13,12,14,11,(u,v)=>{const s=2*v-1,H=3.4*Math.pow(Math.max(0,1-s*s),.75),uc=.42+.3*s*s;let h,c;
   if(u<uc){const t=u/uc;h=H*Math.pow(t,1.7)+.045*H*Math.sin(u*40+v*9)*t;c=t>.9?SANDL:Math.sin(u*40+v*9)>.4?SANDM:t<.25?GRD:SAND}else{const t=(u-uc)/.17;h=H*Math.pow(Math.max(0,1-t),1.3);c=t<.15?SANDL:SLIP}
   return[h*edge(u,v,.1)-.16,c]}),0xffffff,0,0,0,1,1,1)},
  /* 7. dumper della miniera ribaltato sul fianco e mezzo sepolto: cabina coi vetri neri, cassone, ruote al cielo */
  wreck(a){a(PILE.c,0xffffff,-.3,0,1,1,1,1);
   G(a,1.8,.85,0,0,.25,1.32,()=>{B(a,iron,0,.9,0,2.1,.5,5.4);B(a,rust,0,1.9,.7,2.7,1.3,3.4);for(const x of[-1.33,1.33])B(a,rustL,x,2.1,.7,.06,1.6,3.4);B(a,rustL,0,2.1,2.4,2.7,1.6,.06);
    B(a,oxide,0,1.95,-1.75,2.3,1.5,1.5);B(a,dark,0,2.25,-2.52,1.9,.6,.04);for(const x of[-1.16,1.16])B(a,dark,x,2.25,-1.7,.04,.55,1.1);B(a,amber,0,1.35,-2.52,1.5,.18,.04);
    for(const x of[-1.25,1.25])for(const z of[-1.7,1.6]){CY(a,dark,x,.75,z,1.75,.7,0,0,Math.PI/2);CY(a,rust,x*1.12,.75,z,.75,.12,0,0,Math.PI/2)}
    CY(a,iron,1.05,3,-1.2,.22,1.6);B(a,amber,0,2.65,2.42,1.8,.2,.03)});
   for(let i=0;i<4;i++)B(a,i%2?rust:oxide,3.6+rr()*1.4,.06,-2+rr()*4,.5+rr()*.6,.06,.4,0,rr()*3,0)},
  /* 8. gru crollata: cavalletto ancora in piedi, braccio reticolare abbattuto nella sabbia, gancio e contrappeso */
  crane(a){const T=[1.7,6.2,0];for(const P of[[.9,0,-1.6],[.9,0,1.6],[3.9,0,0]])S(a,iron,P,T,.24);B(a,oxide,1.7,6.4,0,1.4,.6,1.1);B(a,dark,1.25,6.45,0,.05,.35,.7);B(a,rust,3.4,1,0,1.4,1.6,1.4);
   const P0=[1.8,6,-.2],P1=[10.5,-.4,-3.4],L=(u,o)=>[P0[0]+(P1[0]-P0[0])*u+o[0],P0[1]+(P1[1]-P0[1])*u+o[1],P0[2]+(P1[2]-P0[2])*u+o[2]];const OF=[[0,.32,.4],[0,.32,-.4],[0,-.32,0]];
   for(const o of OF)S(a,amberF,L(0,o),L(1,o),.13);for(let i=0;i<12;i++){const u0=i/12,u1=(i+1)/12;S(a,rust,L(u0,OF[i%2]),L(u1,OF[2]),.07);S(a,rust,L(u0,OF[(i+1)%2]),L(u1,OF[(i+1)%2]),.06)}
   for(let i=0;i<4;i++)B(a,i%2?dark:amber,...L(.93+i*.018,[0,0,0]),.5,.5,.5);B(a,amber,10.2,.25,-1.8,.6,.7,.4,0,.4,.3);S(a,dark,[10,.6,-1.8],L(.95,[0,0,0]),.04);a(PILE.a,0xffffff,8.6,0,-3.2,1.2,1,1.2)},
  /* 9. capannone: telai a portale senza muri, arcarecci, lamiere ondulate rimaste e una che penzola, l'ultimo telaio crollato, sabbia dentro */
  shed(a){a(fhField(7,11,10,10,(u,v)=>{const h=(1.5*(1-u)+.25)*edge(u,v,.15)+.04*Math.sin(v*30)-.05;return[h,u<.3?SANDL:Math.sin(v*30)>.4?SANDD:SAND]}),0xffffff,0,0,0,1,1,1);
   const Z=[-4.5,-1.5,1.5];for(const z of Z){B(a,iron,.3,2.2,z,.3,4.4,.3);B(a,iron,6.3,2.2,z,.3,4.4,.3);S(a,rust,[.3,4.4,z],[3.3,5.7,z],.26);S(a,rust,[6.3,4.4,z],[3.3,5.7,z],.26);S(a,iron,[.3,3.6,z],[1.2,4.8,z],.1);S(a,iron,[6.3,3.6,z],[5.4,4.8,z],.1)}
   for(const P of[[.3,4.4],[3.3,5.7],[6.3,4.4],[1.8,5.05],[4.8,5.05]])S(a,iron,[P[0],P[1],-4.5],[P[0],P[1],1.5],.14);
   for(let i=0;i<3;i++){const z=-3+i*.95;G(a,1.8,5.08,z,0,0,.41,()=>{B(a,i===1?rustL:rust,0,0,0,3.3,.05,.9);for(let k=0;k<4;k++)B(a,oxide,0,.03,-.33+k*.22,3.3,.03,.05)})}
   G(a,4.9,4.95,-3.6,0,0,-.41,()=>B(a,rust,0,0,0,3.2,.05,.9));G(a,6.35,3.2,-1,0,0,0,()=>{B(a,rust,0,0,0,.05,2.4,2.2);for(let k=0;k<6;k++)B(a,oxide,.03,0,-.9+k*.36,.03,2.4,.05)});
   G(a,.2,3.1,-.3,.15,0,-.08,()=>B(a,rustL,0,0,0,.05,2.6,.9));
   S(a,iron,[.3,0,4.5],[1.3,3.6,5.6],.3);S(a,iron,[6.3,0,4.5],[5.6,1.2,6.4],.3);S(a,rust,[1.3,3.6,5.6],[5.8,-.2,4],.26);B(a,rust,3.5,.1,6,2.4,.05,1.8,.1,.4,.08)},
  /* 10. stabilimento in rovina: facciata a finestre su due piani, angolo crollato con ferri che spuntano, tetto a shed, insegna, duna che lo inghiotte */
  factory(a){const W=12,P=8,bw=W/(P-1);B(a,concD,.3,.6,0,.7,1.2,W+.4);
   for(let i=0;i<P;i++){const z=-W/2+i*bw,top=i<5?6:2.6+rr()*1.8;B(a,conc,.3,top/2,z,.55,top,.42);if(i>=5)for(let k=0;k<2;k++)B(a,iron,.3,top+.35,z-.1+k*.2,.04,.7,.04,0,0,(k-.5)*.4)}
   B(a,concD,.3,3.1,-W/2+2*bw,.6,.6,4*bw+.4);B(a,conc,.3,5.7,-W/2+2*bw,.65,.6,4*bw+.4);B(a,concD,.3,3.1,-W/2+5*bw,.6,.6,bw*1.1);
   for(let i=0;i<P-1;i++){const z=-W/2+(i+.5)*bw;for(const [y0,h] of[[2,1.6],[4.4,1.6]]){if(i>=5&&y0>3)continue;if(i===4&&y0>3)continue;B(a,(i+y0|0)%3===0?0x6a3a1e:dark,.6,y0,z,.05,h,bw-.42);B(a,iron,.42,y0,z,.05,h,.06);B(a,iron,.42,y0,z,.05,.06,bw-.42)}}
   B(a,dark,.02,5.45,-3.6,.05,.95,3.2);for(let i=0;i<6;i++)B(a,amber,-.01,5.45,-4.9+i*.52,.02,.9,.2,.55,0,0);B(a,amber,.02,4.85,-3.6,.04,.12,3.2);
   B(a,conc,3,3,-W/2,6,6,.45);B(a,dark,2.4,4.4,-W/2+.25,1.4,1.4,.05);B(a,dark,4.6,4.4,-W/2+.25,1.4,1.4,.05);
   for(let k=0;k<3;k++){const x=1.4+k*1.6;B(a,rust,x,6.55,-2.4,1.75,.07,7,0,0,.55);B(a,dark,x+.75,6.5,-2.4,.06,1.05,7)}
   for(let i=0;i<9;i++)a('dode',i%2?conc:brick,-.4-rr()*1.2,.25+rr()*.3,2.6+rr()*3.2,.5+rr()*.7,.4+rr()*.5,.5+rr()*.7,rr(),rr(),rr());
   a(PILE.b,0xffffff,-2.3,0,-4.6,1,1.25,1.2)},
  /* 11. ciminiere: una alta con scala e fasce di pericolo, una spezzata e inclinata, un moncone; sala caldaie mezza sepolta */
  stacks(a){B(a,brick,3.5,1.4,0,5,2.8,9);for(let i=0;i<4;i++)B(a,dark,1,1.1,-3+i*2,.05,1.5,1);B(a,brickD,3.5,2.9,0,5.2,.25,9.2);a(PILE.b,0xffffff,0,0,3,1,.8,1);
   G(a,2.2,0,-2.6,0,0,0,()=>{a('fhTap',brick,0,7.5,0,1.9,15,1.9);for(const y of[3.5,7,10.5])CY(a,dark,0,y,0,1.95-y*.033,.22);CY(a,amber,0,13.6,0,1.42,.4);CY(a,dark,0,14.15,0,1.38,.4);CY(a,amber,0,14.7,0,1.36,.4);CY(a,dark,0,15.05,0,1.42,.12);
    for(const z of[-.18,.18])B(a,iron,-.9,7.2,z,.04,13,.04,0,0,.033);for(let i=0;i<16;i++)B(a,iron,-.92+i*.0215,1+i*.8,0,.04,.04,.36)});
   G(a,4.8,0,1.4,0,0,-.09,()=>{a('fhTap',brick,0,4.6,0,1.7,9.2,1.7);for(const y of[2.5,5.5])CY(a,dark,0,y,0,1.66-y*.03,.2);for(let i=0;i<6;i++){const t=i/6*Math.PI*2;a('tri3',brick,Math.cos(t)*.52,9.25+rr()*.35,Math.sin(t)*.52,.35,.6+rr()*.6,.2,0,t,0)}});
   G(a,3.2,0,4.6,0,0,0,()=>{a('fhTap',brickD,0,1.6,0,1.8,3.2,1.8);for(let i=0;i<5;i++){const t=i/5*Math.PI*2;B(a,brick,Math.cos(t)*.62,3.3+rr()*.4,Math.sin(t)*.62,.35,.6+rr()*.5,.3,0,t,0)}})},
  /* 12. serbatoi: uno intero con cupola, fasce e scala a chiocciola, uno accartocciato e inclinato con la cupola caduta; tubo del ponte spezzato */
  tanks(a){a(PILE.b,0xffffff,-.6,0,.6,1,.7,1.4);
   G(a,3,0,-2.6,0,0,0,()=>{CY(a,rustL,0,2.1,0,4.4,4.2);a('fhDome',rust,0,4.2,0,4.4,1.3,4.4);for(const y of[1.05,2.1,3.15])CY(a,dark,0,y,0,4.46,.08);B(a,amber,-2.2,2.8,0,.04,.5,1.6);
    for(let i=0;i<14;i++){const t=Math.PI*.55+i*.32,y=.3+i*.3;B(a,iron,Math.cos(t)*2.42,y,Math.sin(t)*2.42,.7,.06,.3,0,-t,0)}});
   G(a,3.4,-.3,3.2,0,.6,.22,()=>{CY(a,rust,0,1.5,0,4,3.4);for(const y of[.8,1.9])CY(a,dark,0,y,0,4.06,.08);B(a,dark,-1.95,1.7,.4,.1,1.6,1.1,0,0,.2);B(a,oxide,-1.9,2.6,-.6,.2,.9,1.4,.3,0,.4)});
   G(a,6.2,.6,5.2,.5,.3,.9,()=>a('fhDome',rust,0,0,0,3.8,1.1,3.8));
   CY(a,iron,2.6,3.6,.2,.4,2.6,Math.PI/2);CY(a,iron,2.6,3.6,-1.1,.5,.12,Math.PI/2);S(a,iron,[2.6,3.6,1.5],[2.4,1.2,2.3],.4,'cyl');B(a,iron,2.6,1.8,.2,.25,3.6,.25)},
  /* 13. castello della miniera: traliccio con controventi, ruote dei cavi, puntone inclinato, argano mezzo sepolto */
  tower(a){G(a,0,0,0,0,0,.04,()=>{const top=[[1.6,10,-.8],[2.8,10,-.8],[1.6,10,.8],[2.8,10,.8]],bot=[[.5,0,-1.9],[3.9,0,-1.9],[.5,0,1.9],[3.9,0,1.9]];
    for(let i=0;i<4;i++)S(a,rust,bot[i],top[i],.3);const lv=[2.5,5,7.5],at=(i,y)=>{const u=y/10;return[bot[i][0]+(top[i][0]-bot[i][0])*u,y,bot[i][2]+(top[i][2]-bot[i][2])*u]};
    for(const [i,j] of[[0,1],[2,3],[0,2],[1,3]])for(let k=0;k<3;k++){const y0=[0,2.5,5,7.5][k],y1=lv[k];S(a,iron,at(i,y0),at(j,y1),.1);S(a,iron,at(j,y0),at(i,y1),.1);S(a,rustL,at(i,y1),at(j,y1),.12)}
    B(a,iron,2.2,10.15,0,2.6,.3,2.4);for(const z of[-.55,.55]){G(a,2.2,11.2,z,0,0,0,()=>{a('fhRing',amber,0,0,0,2.3,2.3,4,0,0,0);for(let k=0;k<6;k++)B(a,rust,0,0,0,.08,2.1,.08,0,0,k/6*Math.PI);CY(a,dark,0,0,0,.3,.3,Math.PI/2)})}
    S(a,rust,[2.6,10,0],[8,0,0],.36);S(a,iron,[5.3,5,0],[4,0,-1.5],.16);S(a,iron,[3.3,11.1,.55],[8.2,2.6,.3],.035);S(a,iron,[3.3,11.1,-.55],[8.2,2.6,-.3],.035);S(a,dark,[1.1,11.1,0],[1.6,0,0],.035)});
   B(a,brick,8.6,1.2,0,3,2.4,3.4);B(a,dark,7.08,1.2,0,.04,1.2,1.1);B(a,brickD,8.6,2.5,0,3.2,.2,3.6);a(PILE.c,0xffffff,7.8,0,.5,.8,.9,.8)},
  /* 14. mare di dune all'orizzonte: tre creste sfalsate con le facce di frana in ombra */
  sea(a){a(fhField(40,36,18,13,(u,v)=>{let h=0,c=SAND;for(let k=0;k<3;k++){const ck=.2+k*.28+.06*Math.sin(v*6+k*2),A=(3.6-k*.5)*(.7+.3*Math.sin(v*4.5+k)),t=u-ck;const hh=t<0?A*Math.pow(Math.max(0,1+t/.22),2):A*Math.pow(Math.max(0,1-t/.08),1.6);
    if(hh>h){h=hh;c=t<0?(t>-.03?SANDL:Math.sin(u*60+v*4)>.5?SANDM:SAND):SLIP}}return[h*edge(u,v,.12)-.2,h<.4?GRD:c]}),0xffffff,0,0,0,1,1,1)}
 };
 if(!FHB.mat)FHB.mat=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,roughness:.96,metalness:0});
 const zone=WV.src?WVAR[0].indexOf(WV.src):-1;
 /* conteggi per zona: base, Dune di ruggine, Canyon rosso, Cimitero di rottami, Tempesta di sabbia */
 const layouts=[
  [30,8,10,5,5,14,4,3,4,5,4,4,3,8],
  [32,4,6,3,3,22,2,2,2,3,3,2,2,12],
  [28,6,8,4,4,9,3,3,4,6,5,4,4,5],
  [28,14,18,7,8,8,7,4,5,4,3,3,2,5],
  [32,6,8,4,4,18,3,2,3,5,4,3,3,11]];
 const counts=layouts[zone+1]||layouts[0];
 /* [x minima, x massima, scala minima, scala massima, rotazione casuale] */
 const bands={edge:[4.72,5.05,.85,1.2,.12],drums:[5.5,7.5,.9,1.2,3],scrap:[5.6,8.4,.9,1.25,3],pipe:[6.2,8.6,.9,1.15,.5],tire:[6.6,9.5,.75,.95,.7],dune:[7.6,10.5,.85,1.3,.35],wreck:[7.8,10.5,.9,1.1,.6],crane:[9.5,12,.9,1.1,.5],
  shed:[9.5,12.5,.9,1.1,.25],factory:[12,15.5,.95,1.15,.2],stacks:[15,20,1,1.2,.3],tanks:[10.5,14,.9,1.1,.4],tower:[13.5,18,1,1.15,.25],sea:[21,28,1,1.5,.2]};
 fhPlace('fx_',models,counts,bands,{edge:1,dune:1,sea:1},FHB.mat);
}
/* NIVALIS — bordo rifatto (dicembre 2026, richiesta utente): ghiacciai e rovine di una civilta' antica quasi sepolte dal gelo,
   con incisioni rupestri nel ghiaccio. Stesso sistema di Ferrox (fhGeometry/fhField, un InstancedMesh per famiglia) piu' un secondo
   InstancedMesh "rune" per le famiglie con incisioni luminose (pezzi aggiunti con add.G=1), MeshBasic viola che respira (NVB.gm, in bdUpd).
   Pietra grigia neutra (finisce sul grigio della palette, distinta dal ghiaccio azzurro), neve bianca, ghiaccio in quattro azzurri. */
const NVB={gm:null};
function nvBorder(p){
 const SN=0xf2f8fc,SNB=0xd2e4f0,SNS=0xa9c4da,SND=0x88a8c6,
  IL=0xb6e2f6,IC=0x86bfe4,IM=0x5a94c8,ID=0x34679e,IK=0x1c3e6e,
  STL=0x7e7e86,ST=0x66666e,STM=0x50505a,STD=0x3a3a44,GR=0x1a1e2c,RN=0x9a86ff;
 if(!GEO.nvTip)GEO.nvTip=new THREE.ConeGeometry(.5,1,6);if(!GEO.nvPyr)GEO.nvPyr=new THREE.ConeGeometry(.5,1,4);if(!GEO.nvLow)GEO.nvLow=new THREE.SphereGeometry(.5,8,5);if(!GEO.tri3)GEO.tri3=new THREE.ConeGeometry(.5,1,3);if(!GEO.fhTap)GEO.fhTap=new THREE.CylinderGeometry(.36,.5,1,10);
 const {B,CY,S,G,sm,edge,rr}=fhTools(11),PI=Math.PI;
 const glow=(a,fn)=>{a.G=1;fn();a.G=0};
 /* neve e ghiaccio */
 const cap=(a,x,y,z,w,d,h=.3)=>a('nvLow',SN,x,y,z,w,h,d);
 const icl=(a,x,y,z,len,w=.13)=>a('nvTip',IL,x,y-len/2,z,w,len,w,PI,0,0);
 const mound=(w,d,h,blue)=>fhField(w,d,8,8,(u,v)=>{const s=2*v-1,x=2*u-1,t=Math.max(0,1-x*x-s*s),hh=h*Math.pow(t,.75)-.1,rp=Math.sin(u*22+v*7)>.6;return[hh,hh<.02&&blue?IC:hh>h*.55?SN:rp?SNS:SNB]});
 const MD={a:mound(3.4,3.4,.6,1),b:mound(6,6,1.6,1),c:mound(4.5,8,1)};
 /* incisioni: F(u,v) porta coordinate del piano (u lungo, v in alto) nello spazio del modello */
 const ln=(a,c,F,u0,v0,u1,v1,t=.07)=>S(a,c,F(u0,v0),F(u1,v1),t);
 const circ=(a,c,F,uc,vc,r,n,t,a0=0,a1=PI*2)=>{for(let i=0;i<n;i++){const p=a0+(a1-a0)*i/n,q=a0+(a1-a0)*(i+1)/n;ln(a,c,F,uc+Math.cos(p)*r,vc+Math.sin(p)*r,uc+Math.cos(q)*r,vc+Math.sin(q)*r,t)}};
 const spir=(a,c,F,uc,vc,r,n,t)=>{let pu=uc,pv=vc;for(let i=1;i<=n;i++){const k=i/n,an=k*PI*5.2,rr2=r*k,u=uc+Math.cos(an)*rr2,v=vc+Math.sin(an)*rr2;ln(a,c,F,pu,pv,u,v,t);pu=u;pv=v}};
 const RUNE=[[[0,-.5,0,.5],[0,.5,.35,.25],[0,.15,.35,-.1]],[[-.3,-.5,0,.5],[0,.5,.3,-.5],[-.18,0,.18,0]],[[0,-.5,0,.5],[-.3,.2,.3,.2],[-.3,-.2,.3,-.2]],[[-.3,.5,.3,-.5],[-.3,-.5,.3,.5],[0,-.5,0,.5]],
  [[-.25,-.5,-.25,.5],[.25,-.5,.25,.5],[-.25,.5,.25,0]],[[0,.5,.3,0],[.3,0,0,-.5],[0,-.5,-.3,0],[-.3,0,0,.5]],[[0,-.5,0,.4],[0,0,.3,.4],[0,0,-.3,.4]],[[-.3,-.5,-.3,.5],[-.3,.5,.3,.5],[.3,.5,.3,-.1],[-.3,-.1,.3,-.5]]];
 const rune=(a,c,F,uc,vc,s,k,t=.06)=>{for(const g of RUNE[k%RUNE.length])ln(a,c,F,uc+g[0]*s,vc+g[1]*s,uc+g[2]*s,vc+g[3]*s,t)};
 const face=x=>(u,v)=>[x,v,u];
 const models={
  /* 1. ciglio: banco di neve spazzato dal vento lungo la strada, crosta di ghiaccio azzurra alla base, increspature */
  edge(a){a(fhField(2.6,11,8,12,(u,v)=>{const s=2*v-1,x=(u-.45)/.55,r=Math.max(0,1-x*x-s*s*.9),rp=Math.sin(u*28+v*11),h=.52*Math.pow(r,.85)+.035*rp*r-.12;
   return[h,h<.04?IC:h<.12?IL:rp>.45?SNS:x>.15?SN:SNB]}),0xffffff,0,0,0,1,1,1);
   for(let i=0;i<3;i++)a('oct',i%2?IL:IC,.1+rr()*.4,.06,-4+i*3.6+rr(),.35+rr()*.3,.22,.3+rr()*.3,rr(),rr()*3,rr())},
  /* 2. cristalli: grappolo di prismi esagonali di ghiaccio che bucano la neve, inclinati a raggiera, schegge cadute */
  shards(a){a(MD.a,0xffffff,0,0,0,1,1,1);
   const cr=(x,z,h,w,rx,rz,c)=>G(a,x,0,z,rx,rr()*3,rz,()=>{CY(a,c,0,h/2-.2,0,w,h,0,0,0,'cyl6');a('nvTip',c===IL?IC:IL,0,h-.2+w*.6,0,w,w*1.2,w);CY(a,IL,w*.18,h*.45,0,w*.3,h*.8,0,0,0,'cyl6')});
   cr(1.5,0,3.2,.7,0,0,IC);cr(1.1,.7,2.1,.5,.35,-.15,IL);cr(1.9,-.8,2.4,.55,-.3,.25,IM);cr(.8,-.5,1.3,.36,-.2,-.45,IL);cr(2.4,.6,1.6,.42,.25,.35,IC);cr(1.3,1.4,1,.3,.6,-.2,IM);cr(2.1,-1.6,1.1,.32,-.55,.3,IL);
   for(let i=0;i<5;i++)a('nvTip',i%2?IL:IC,.3+rr()*2.4,.08,-1.6+rr()*3.2,.18+rr()*.14,.5+rr()*.4,.18,PI/2,rr()*3,0)},
  /* 3. stele: lastra di pietra antica inclinata e mezza sepolta, cornice scolpita, spirale e file di rune luminose, cappello di neve; due pietre runiche minori */
  stele(a){a(MD.a,0xffffff,-.2,0,0,1.1,.9,1.2);
   G(a,.7,0,0,.06,0,-.11,()=>{B(a,ST,.2,1.3,0,.42,3.4,1.2);a('nvPyr',ST,.2,3.25,0,.6,.7,1.7,0,PI/4,0);B(a,STD,.2,-.1,0,.6,.6,1.45);
    for(const z of[-.52,.52])B(a,GR,-.02,1.5,z,.04,2.5,.06);for(const y of[.25,2.75])B(a,GR,-.02,y,0,.04,.06,1.1);
    B(a,SNB,.38,1.4,0,.12,2.8,1);cap(a,.2,3.05,0,.62,1.2,.32);a('nvLow',SN,.0,.42,0,.4,.16,1.15);
    glow(a,()=>{const F=face(-.04);spir(a,RN,F,0,2.15,.38,16,.06);for(let i=0;i<3;i++)for(let j=0;j<2;j++)rune(a,RN,F,-.2+j*.4,1.35-i*.38,.28,i*2+j+(rr()*3|0))});
    icl(a,-.04,2.82,-.3,.35);icl(a,-.04,2.82,.25,.5)});
   G(a,1.9,0,1.5,0,.5,.3,()=>{B(a,STM,0,.45,0,.32,1.2,.7);cap(a,0,1.05,0,.36,.72,.18);glow(a,()=>rune(a,RN,face(-.18),0,.55,.36,5))});
   G(a,2.1,.16,-1.3,0,.9,PI/2-.1,()=>{B(a,STD,0,0,0,.3,1.3,.8);glow(a,()=>rune(a,RN,(u,v)=>[-.16,v,u],0,0,.4,2))})},
  /* 4. colonnato: tre colonne spezzate a diverse altezze con capitelli e ghiaccioli, una caduta in rocchi, architrave a terra */
  cols(a){a(MD.c,0xffffff,-.3,0,0,1,1,1);
   const col=(x,z,h,brk)=>{B(a,STD,x,.1,z,1.05,.5,1.05);CY(a,ST,x,h/2,z,.72,h);for(let i=1;i<h/1.1;i++)CY(a,STM,x,i*1.1,z,.76,.06);
    if(brk){for(let k=0;k<4;k++)a('tri3',ST,x+Math.cos(k*1.6)*.2,h+.15,z+Math.sin(k*1.6)*.2,.3,.4+rr()*.4,.3,0,k,0);cap(a,x,h,z,.6,.6,.2)}
    else{CY(a,STL,x,h+.12,z,.95,.24);B(a,STL,x,h+.38,z,1.2,.3,1.2);cap(a,x,h+.56,z,1.25,1.25,.4);for(let k=0;k<3;k++)icl(a,x-.62,h+.22,z-.35+k*.35,.3+rr()*.4)}};
   col(1.2,-2.6,3.6,0);col(1.6,0,2.3,1);col(1.3,2.6,1.1,1);
   for(let i=0;i<3;i++)G(a,3.1+i*.06,.3,-1.3+i*1.05,0,.12*i,0,()=>{CY(a,i%2?STM:ST,0,0,0,.72,.98,PI/2);cap(a,0,.34,0,.6,.8,.16)});
   G(a,.4,.2,4.1,.1,.3,.05,()=>{B(a,STL,0,0,0,1.1,.5,2.6);for(let k=0;k<4;k++)B(a,GR,-.56,0,-.9+k*.6,.03,.3,.06);cap(a,0,.26,0,1,2.4,.2)})},
  /* 5. testa colossale sepolta fino al mento: elmo a corona, occhi che brillano, naso spezzato, crepe e barba di ghiaccioli */
  head(a){a(MD.b,0xffffff,1.6,0,0,1,.8,1.15);
   G(a,0,-.25,0,.06,.12,-.14,()=>{
    B(a,ST,1.25,1.75,0,2,2.9,2.05);B(a,ST,.95,.45,0,1.5,.9,1.5);B(a,STM,.42,.28,0,.4,.5,1.05);B(a,STL,.26,.42,0,.1,.18,.95);
    B(a,STM,.13,2.42,0,.26,.26,1.95);for(const z of[-.5,.5]){B(a,GR,.2,2.02,z,.12,.52,.62);glow(a,()=>B(a,RN,.13,2.02,z,.06,.12,.4))}
    S(a,STL,[.22,2.3,0],[-.2,1.38,0],.38);B(a,STM,-.08,1.3,0,.38,.16,.52);B(a,GR,-.1,1.24,0,.1,.06,.3);
    B(a,GR,.2,.92,0,.08,.1,1);B(a,STL,.15,1.04,0,.12,.1,1.05);B(a,STL,.18,.8,0,.1,.1,.85);for(const z of[-.72,.72])B(a,STM,.17,1.55,z,.2,.5,.45);
    for(const z of[-1.07,1.07])B(a,STM,1.1,1.85,z,.55,1.1,.16);B(a,STD,1.25,3.15,0,2.12,.34,2.17);for(let i=-2;i<=2;i++)a('nvPyr',STD,.42,3.55+(2-Math.abs(i))*.12,i*.42,.32,.8-Math.abs(i)*.1,.32,0,PI/4,0);
    glow(a,()=>{for(let i=-3;i<=3;i++)rune(a,RN,face(.15),i*.29,3.15,.18,i+3,.04)});
    cap(a,1.4,3.32,0,2.2,2.3,.55);a('nvLow',SN,.0,2.58,0,.32,.08,1.9);a('nvLow',SN,-.18,1.42,0,.34,.07,.5);
    S(a,GR,[.18,3,.6],[.19,2.3,.85],.05);S(a,GR,[.19,2.3,.85],[.18,1.6,.7],.05);S(a,GR,[.18,1.3,-.9],[.19,.6,-.6],.05);
    for(let k=0;k<5;k++)icl(a,.02,2.28,-.8+k*.4,.2+rr()*.3,.09);icl(a,-.2,1.22,0,.3,.1);for(let k=0;k<4;k++)icl(a,.25,.04,-.4+k*.27,.25+rr()*.25,.08)})},
  /* 6. muro di ghiaccio inciso: parete di un ghiacciaio con strati, crepe e incisioni rupestri (cacciatori, bestia cornuta, onde, punti)
        scavate in blu profondo; spirale e sole luminosi; ghiaccioli sul bordo e neve in cima */
  runewall(a){B(a,IC,1.5,1.8,0,3,4.4,7.4);B(a,IM,2.4,1.2,0,1.6,3.2,7.8);for(const [y,c] of[[.5,IM],[1.3,IL],[2.2,IM],[3.3,IL]])B(a,c,-.01,y,0,.04,.12,7.2);
   for(let i=0;i<5;i++)a('oct',i%2?IL:IC,.6+rr()*2,4+rr()*.3,-3+i*1.5,1.2+rr(),.9,1.3,rr(),rr()*3,0);a(fhField(3.2,7.6,6,10,(u,v)=>[.35*Math.pow(Math.max(0,Math.sin(u*PI)*Math.sin(v*PI)),.6)+.04*Math.sin(v*30),Math.sin(v*30)>.5?SNS:SN]),0xffffff,-.05,4.05,0,1,1,1);
   for(let k=0;k<12;k++)icl(a,-.05,4.05,-3.5+k*.62+rr()*.2,.3+rr()*.7,.14);
   S(a,ID,[-.03,4,-1.1],[-.03,2.6,-.8],.06);S(a,ID,[-.03,2.6,-.8],[-.03,1.2,-1.2],.06);S(a,ID,[-.03,3.9,3.3],[-.03,2.3,3],.06);
   const F=face(-.04);
   const man=(u,v,s,spear)=>{ln(a,IK,F,u,v,u,v+.6*s);B(a,IK,-.04,v+.75*s,u,.07,.18*s,.18*s);ln(a,IK,F,u,v,u-.2*s,v-.5*s);ln(a,IK,F,u,v,u+.2*s,v-.5*s);ln(a,IK,F,u,v+.45*s,u+.32*s,v+.25*s);ln(a,IK,F,u,v+.45*s,u-.3*s,v+.6*s);if(spear)ln(a,IK,F,u-.5*s,v+.95*s,u+.25*s,v-.1*s,.05)};
   man(-1.4,1.7,1,1);man(-.75,1.6,.9,1);man(-2.1,1.8,.8,0);
   const bu=.7,bv=1.9;ln(a,IK,F,bu,bv,bu+1.4,bv+.05);ln(a,IK,F,bu,bv+.6,bu+1.3,bv+.65);ln(a,IK,F,bu,bv,bu-.05,bv+.6);ln(a,IK,F,bu+1.4,bv+.05,bu+1.3,bv+.65);
   for(const k of[.1,.4,1.05,1.3])ln(a,IK,F,bu+k,bv,bu+k+(k<.5?-.08:.08),bv-.6);ln(a,IK,F,bu+1.3,bv+.55,bu+1.75,bv+.85);ln(a,IK,F,bu+1.75,bv+.85,bu+1.75,bv+.55);
   circ(a,IK,F,bu+1.75,bv+1.2,.45,6,.06,-.2,PI*.9);circ(a,IK,F,bu+1.75,bv+1.2,.3,5,.06,-.4,PI*.8);
   for(let i=0;i<9;i++)ln(a,IK,F,-3+i*.6,.7+(i%2)*.25,-2.7+i*.6,.7+((i+1)%2)*.25);for(let i=0;i<5;i++)B(a,IK,-.04,1.1+i*.32,3.3,.07,.13,.13);
   glow(a,()=>{const Fg=face(-.06);spir(a,RN,Fg,-2.3,3.1,.55,18,.07);circ(a,RN,Fg,2.4,3.15,.36,10,.07);for(let i=0;i<8;i++){const t=i/8*PI*2;ln(a,RN,Fg,2.4+Math.cos(t)*.5,3.15+Math.sin(t)*.5,2.4+Math.cos(t)*.75,3.15+Math.sin(t)*.75,.06)}B(a,RN,-.06,3.15,2.4,.06,.14,.14)});
   a(MD.a,0xffffff,-.9,0,-2.6,1,.6,1);a(MD.a,0xffffff,-.7,0,2.9,.9,.5,1)},
  /* 7. sastrugi: campo di neve scolpito dal vento in creste affilate, conche di ghiaccio azzurro */
  drift(a){a(fhField(10,12,14,12,(u,v)=>{const ph=u*5.5+v*2.2+.3*Math.sin(v*7),f=ph-Math.floor(ph),A=(.45+.6*Math.pow(Math.sin(v*3.1+.5),2))*edge(u,v,.22),pr=f<.72?f/.72:(1-f)/.28,h=A*pr-.1;
   return[h,h<-.03?IC:f>.72?SND:pr>.75?SN:pr>.4?SNB:SNS]}),0xffffff,0,0,0,1,1,1)},
  /* 8. porta antica: due pilastri, architrave spezzato (meta' crollata in diagonale), chiave di volta con runa luminosa,
        tenda di ghiaccioli congelata sotto l'arco, gradini sepolti */
  arch(a){a(MD.b,0xffffff,-.6,0,.4,1,.5,1.2);
   for(const z of[-2.1,2.1]){const h=z<0?4.8:3.3;B(a,STD,.8,.15,z,1.5,.7,1.5);B(a,ST,.8,h/2,z,1.1,h,1.1);for(let k=1;k<h/1.2;k++)B(a,STM,.8,k*1.2,z,1.14,.08,1.14);
    for(let k=0;k<4;k++)B(a,GR,.23,.9+k*.7,z,.04,.32,.08+(k%2)*.3)}
   B(a,STL,.8,4.95,-2.1,1.4,.35,1.4);cap(a,.8,5.12,-2.1,1.3,1.3,.3);for(let k=0;k<4;k++)a('tri3',ST,.8+Math.cos(k*1.7)*.25,3.45,2.1+Math.sin(k*1.7)*.3,.35,.5+rr()*.5,.3,0,k,0);
   B(a,ST,.8,5.65,-1.15,1.3,1.05,3.3);B(a,STM,.15,5.65,-1.15,.04,.5,3.1);for(let k=0;k<5;k++)B(a,GR,.13,5.65,-2.5+k*.6,.04,.32,.3);cap(a,.8,6.18,-1.2,1.35,3.3,.4);
   S(a,ST,[.8,5.15,.55],[.8,3.5,2.6],1.1);cap(a,.8,4.6,1.6,1.2,1.4,.3);G(a,2.2,.35,3.6,0,.4,PI/2-.15,()=>{B(a,ST,0,0,0,1,1.3,1);cap(a,.5,0,0,.3,.9,.6)});
   glow(a,()=>{const F=face(.1);circ(a,RN,F,-.5,5.65,.32,8,.06);rune(a,RN,F,-.5,5.65,.4,3,.05)});
   for(let k=0;k<9;k++){const z=-1.45+k*.24;icl(a,.8+(k%2)*.3,5.12,z,.6+rr()*1.9,.16)}
   for(let k=0;k<3;k++)B(a,k%2?STM:ST,-.3-k*.45,.12-k*.16,0,.45,.5,3.6);B(a,SN,-.3,.4,0,.46,.06,3.5)},
  /* 9. lingua di ghiacciaio: fronte a picco con colonne di ghiaccio e strati, crepacci sul pianoro, blocchi crollati alla base */
  glacier(a){a(fhField(12,14,16,12,(u,v)=>{const lip=sm((u-.02)/.11),cr=Math.sin(v*17+u*4+Math.sin(u*9)),H=(4.6+.7*Math.sin(v*5))*lip*(1-.5*sm((u-.75)/.25))*edge(0.5,v,.18);
   let h=H+.15*Math.sin(u*20+v*6)*lip,c;if(u>.2&&cr>.86){h-=.7;c=IK}else if(lip<.97){const b=Math.floor(h*1.6)%3;c=b===0?IM:b===1?IC:ID}else c=Math.sin(u*25+v*8)>.5?SNB:SN;return[h-.2,c]}),0xffffff,0,0,0,1,1,1);
   for(let k=0;k<10;k++){const z=-5.8+k*1.3,hh=3.4+rr()*1.8;B(a,k%3?IC:IL,.45+rr()*.35,hh/2-.25,z,.8,hh,1.05,0,rr()*.4-.2,rr()*.12-.06);cap(a,.45,hh-.25,z,.9,1.1,.3);icl(a,.02,hh-.4,z+.2,.4+rr()*.6,.15)}
   for(let i=0;i<6;i++)a('dode',i%2?IL:IC,-.6-rr()*1.4,.25,-5+rr()*10,.6+rr()*.8,.5+rr()*.5,.6+rr()*.8,rr(),rr(),rr());a(MD.a,0xffffff,-1.6,0,3.5,1,.7,1)},
  /* 10. seracchi: torri di ghiaccio inclinate con cappelli di neve, crepe scure, blocchi caduti */
  seracs(a){a(MD.b,0xffffff,-.4,0,0,1,.55,1);
   const tw=(x,z,w,h,d,ry,rz,c)=>G(a,x,0,z,0,ry,rz,()=>{B(a,c,0,h/2-.3,0,w,h,d);B(a,IL,-w/2-.01,h*.55,d*.15,.04,h*.7,d*.4);B(a,ID,-w/2-.01,h*.45,-d*.25,.04,h*.6,.08);B(a,SN,0,h-.22,0,w*1.04,.16,d*1.04);cap(a,0,h-.16,0,w*.95,d*.95,.45);icl(a,-w/2-.02,h-.3,0,.4+rr()*.5)});
   tw(1.4,-.9,1.4,5.2,1.5,.3,-.06,IC);tw(2.6,.8,1.8,3.8,1.6,-.4,.12,IM);tw(1.1,1.5,1.1,2.6,1.2,.7,-.18,IL);tw(3.2,-1.7,1.5,4.4,1.3,.2,.08,IC);tw(2.2,2.8,1,2,1,.5,.25,IC);
   for(let i=0;i<5;i++)a('dode',i%2?IL:IC,.1+rr()*2.4,.2,-2.6+rr()*5.2,.5+rr()*.5,.45,.55+rr()*.4,rr(),rr(),rr())},
  /* 11. cerchio di pietre: monoliti con due architravi, due caduti, altare al centro con spirale luminosa */
  henge(a){a(mound(8.5,8.5,.55,0),0xffffff,-.75,0,0,1,1,1);const cx=3.5,R=3,N=9,top=[];
   for(let i=0;i<N;i++){const t=i/N*PI*2+.2,x=cx+Math.cos(t)*R,z=Math.sin(t)*R,h=2.1+rr()*.9;
    if(i===2||i===6){G(a,x+Math.cos(t)*.6,.25,z+Math.sin(t)*.6,0,-t,PI/2-.1,()=>{B(a,STM,0,0,0,.5,h,.95);B(a,SN,.28,0,0,.12,h*.8,.8)});top.push(null);continue}
    B(a,i%2?ST:STM,x,h/2-.2,z,.55,h,.95,0,-t,0);B(a,SN,x,h-.15,z,.6,.14,1,0,-t,0);cap(a,x,h-.1,z,.5,.85,.3);B(a,GR,x-Math.cos(t)*.28,h*.5,z-Math.sin(t)*.28,.04,h*.45,.08,0,-t,0);top.push([x,h-.2,z])}
   for(const [i,j] of[[0,1],[4,5]])if(top[i]&&top[j]){const A=top[i],Bq=top[j],y=Math.max(A[1],Bq[1])+.2;S(a,STL,[A[0],y,A[2]],[Bq[0],y,Bq[2]],.45);cap(a,(A[0]+Bq[0])/2,y+.22,(A[2]+Bq[2])/2,.5,1.6,.2);icl(a,(A[0]+Bq[0])/2,y-.25,(A[2]+Bq[2])/2,.5)}
   B(a,STD,cx,.3,0,1.5,.8,1.1);B(a,STM,cx,.75,0,1.25,.14,.9);glow(a,()=>{const Fh=(u,v)=>[cx+v,.84,u];spir(a,RN,Fh,0,0,.4,16,.06)})},
  /* 12. tempio a gradoni inghiottito dal ghiacciaio: quattro terrazze innevate, scalinata, santuario con porta buia e sigillo, obelischi, colata di ghiaccio sul fianco */
  temple(a){a(MD.b,0xffffff,-1.6,0,0,1.2,.6,1.8);
   for(let i=0;i<4;i++){const sx=9-2*i,sz=11-2.4*i,h=1.5,y=i*h+h/2-.3,cx=i+sx/2;B(a,i%2?STM:ST,cx,y,0,sx,h,sz);B(a,STD,i+.02,y+h*.3,0,.06,.16,sz);B(a,SN,cx,y+h/2+.05,0,sx+.06,.12,sz+.06);
    for(let k=0;k<Math.floor(sz/1.4);k++)B(a,GR,i-.01,y-.15,-sz/2+.7+k*1.4,.04,.5,.5)}
   for(let k=0;k<12;k++){const top=(k+1)*.5-.3,x=.15+k*.26;B(a,k%2?STL:ST,x,(top-.3)/2,0,.3,top+.3,1.5);B(a,SN,x,top+.02,0,.3,.05,1.4)}for(const z of[-.85,.85])S(a,STD,[0,0,z],[3.2,6,z],.25);
   B(a,ST,4.5,6.75,0,2,2.1,2.6);B(a,GR,3.48,6.4,0,.06,1.4,.85);for(const z of[-.72,.72])CY(a,STL,3.35,6.6,z,.3,1.9);a('nvPyr',STD,4.5,8.3,0,2.4,1.2,3.2,0,PI/4,0);cap(a,4.5,8.6,0,1.2,1.6,.5);
   glow(a,()=>{const F=face(3.42);circ(a,RN,F,0,7.45,.3,8,.06);rune(a,RN,F,0,7.45,.36,5,.05);B(a,RN,3.45,5.85,0,.04,.08,.7)});
   for(const z of[-4.9,4.9]){B(a,STD,.6,1.4,z,.45,3.3,.45);a('nvPyr',STD,.6,3.25,z,.45,.5,.45,0,PI/4,0);glow(a,()=>a('oct',RN,.6,3.62,z,.24,.3,.24))}
   a('nvLow',IC,5.2,2.6,5.4,8.5,7.5,5.5);a('nvLow',IM,6.6,3.6,4.6,5,6.5,4.5);cap(a,5.5,5.6,4.9,4.6,3.6,1.2);for(let k=0;k<7;k++)icl(a,1.7+k*.7,3.2-k*.05+rr()*.4,2.9+rr()*.3,.5+rr()*.9,.2)},
  /* 13. colosso: guardiano incappucciato alto 13 m, imprigionato nel ghiaccio fino alla vita, bastone col cristallo, occhi luminosi */
  colossus(a){a(MD.b,0xffffff,-.2,0,0,1.4,.9,1.4);
   CY(a,IC,3,2.6,0,4.3,6,0,.3,0,'cyl6');CY(a,IM,3.1,1.5,0,4.5,3,0,.8,0,'cyl6');for(let k=0;k<6;k++){const t=k/6*PI*2;a('nvTip',k%2?IL:IC,3+Math.cos(t)*1.6,5.9+rr()*.6,Math.sin(t)*1.6,.7,1.4+rr(),.7)}
   for(let k=0;k<4;k++)B(a,IL,.95,1+k*1.3,-.8+k*.5,.05,.9,.5,0,0,.3);
   a('fhTap',ST,3,8.1,0,2.6,4.6,2.2,PI,0,0);for(const z of[-.5,0,.5])B(a,STD,1.86+Math.abs(z)*.1,7.7,z,.06,3.4,.1);
   B(a,STM,3,10.3,0,1.6,.6,3.4);for(const z of[-1.75,1.75])a('nvLow',STM,3,10.45,z,1.3,1,1.4);cap(a,3,10.95,1.75,1.2,1.2,.45);cap(a,3,10.95,-1.75,1.2,1.2,.45);
   B(a,ST,3,11.3,0,1.3,1.4,1.1);a('nvPyr',STD,3.1,12,0,2,2.3,1.8,0,PI/4,0);B(a,GR,2.35,11.2,0,.1,.95,.7);cap(a,3.2,12.9,0,.7,.7,.35);
   glow(a,()=>{for(const z of[-.18,.18])B(a,RN,2.3,11.3,z,.06,.1,.18)});
   S(a,ST,[3,10.1,1.8],[2,8.4,2.1],.65);S(a,ST,[2,8.4,2.1],[1.75,9.1,2.05],.55);B(a,STM,1.75,9.1,2.05,.5,.6,.55);CY(a,STD,1.75,7.1,2.05,.24,12.2);
   glow(a,()=>{a('oct',RN,1.75,13.6,2.05,.55,.9,.55)});a('fhRing',STL,1.75,13.1,2.05,1,1,1,PI/2,0,0);
   S(a,ST,[3,10.1,-1.8],[2.4,8.5,-1.4],.6);S(a,ST,[2.4,8.5,-1.4],[2,8.7,.3],.5);B(a,STM,2,8.75,.4,.5,.5,.55);
   for(let k=0;k<4;k++)icl(a,2.2,8.3,-1.2+k*.4,.4+rr()*.5);for(let k=0;k<5;k++)icl(a,2.15,10.9,-1.4+k*.7,.3+rr()*.3)},
  /* 14. catena montuosa all'orizzonte: picchi affilati con cappucci di neve, fianchi di roccia e ghiaccio blu */
  range(a){a(fhField(40,36,20,14,(u,v)=>{let h=0;for(let k=0;k<3;k++){const ck=.22+k*.24+.07*Math.sin(v*5+k*2),A=(9-k*1.6)*(.45+.55*Math.abs(Math.sin(v*6.2+k*1.9))),d=Math.abs(u-ck)/(.11+.03*k);h=Math.max(h,A*Math.pow(Math.max(0,1-d),1.35))}
   h=h*edge(u,v,.1);const st=Math.sin(u*40+v*13)>.3;return[h-.25,h>5.2?SN:h>3.6?(st?SNB:IM):h>1.2?(st?ID:IM):SNB]}),0xffffff,0,0,0,1,1,1)}
 };
 if(!FHB.mat)FHB.mat=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,roughness:.96,metalness:0});
 if(!NVB.gm)NVB.gm=new THREE.MeshBasicMaterial({color:0xffffff,vertexColors:true});
 const zone=WV.src?WVAR[1].indexOf(WV.src):-1;
 /* conteggi per zona: base, Distese di brina, Bufera, Ghiacciaio, Bosco di ghiaccioli */
 const layouts=[
  [30,10,6,5,3,5,10,3,4,5,3,2,2,8],
  [30,8,7,6,3,5,14,3,3,3,3,2,2,10],
  [32,6,5,4,2,3,18,2,3,3,2,2,2,10],
  [28,12,4,3,2,7,6,2,7,9,2,2,2,8],
  [28,20,5,4,3,5,8,3,4,8,3,2,2,7]];
 const bands={edge:[4.72,5.05,.85,1.2,.12],shards:[5.4,7.6,.8,1.25,3],stele:[5.6,8,.9,1.2,.4],cols:[6.2,9,.9,1.15,.5],head:[7.4,10,.9,1.15,.35],runewall:[7.2,9.6,.9,1.1,.15],drift:[7.6,10.5,.85,1.3,.4],
  arch:[8.6,11.5,.95,1.1,.2],glacier:[10.5,14,.9,1.2,.2],seracs:[9.5,12.5,.85,1.15,.6],henge:[11,14,.9,1.1,.5],temple:[13.5,17.5,.95,1.1,.15],colossus:[15,20,1,1.15,.2],range:[21,28,1,1.4,.2]};
 fhPlace('nv_',models,layouts[zone+1]||layouts[0],bands,{edge:1,drift:1,range:1},FHB.mat,NVB.gm);
}
/* VIRIDIA — bordo rifatto (dicembre 2026, richiesta utente): giungla fitta che ogni tanto si apre in una radura con un santuario
   giapponese laccato di blu oceano scuro (mai rosso). Stesso sistema di Ferrox/Nivalis; tre materiali per famiglia: normale (FHB.mat),
   OCEANO (add.G=2: VRB.om, opacita' 0.25 = marcatore nel canale alfa: lo shader finale aggiunge alla palette del pianeta i blu OCEANPAL,
   che Viridia non ha) e LANTERNE (add.G=1: VRB.gm, MeshBasic con lo stesso marcatore, respira in bdUpd).
   Posa propria (vrBorder): prima le radure (vrClear, alternate sui due lati), poi la giungla evitando le radure. */
const OCEANPAL=OCEANPAL0;
const VRB={gm:null,om:null,clear:[]};
function vrBorder(p){
 const LFD=0x0e2a10,LF1=0x1f5a18,LF2=0x2f7a22,LF3=0x3c9a2a,LF4=0x7ac42a,MOS=0x4a6a30,MOSD=0x2a3a20,TR=0x5a3a1a,TRD=0x3a2412,TRL=0x7a5a3a,
  SOIL=0x3a2a14,ST=0x8a8a84,STD=0x5e5e58,STM=0x6e7458,PK=0xff3cac,WH=0xf2f2ea,ROPE=0x9a7a40,
  OB=0x163a66,OBL=0x2a5a90,OBD=0x0c1e3a,RF=0x0e1a2c,RFL=0x22364e,BK=0x050a12,LT=0xcfe6ff;
 if(!GEO.nvTip)GEO.nvTip=new THREE.ConeGeometry(.5,1,6);if(!GEO.nvPyr)GEO.nvPyr=new THREE.ConeGeometry(.5,1,4);if(!GEO.tri3)GEO.tri3=new THREE.ConeGeometry(.5,1,3);if(!GEO.fhTap)GEO.fhTap=new THREE.CylinderGeometry(.36,.5,1,10);if(!GEO.nvLow)GEO.nvLow=new THREE.SphereGeometry(.5,8,5);
 const {B,CY,S,G,sm,edge,rr}=fhTools(23),PI=Math.PI;
 const oc=(a,fn)=>{a.G=2;fn();a.G=0},lit=(a,fn)=>{a.G=1;fn();a.G=0};
 /* foglie piatte: fronda a 3 segmenti che sale e ricade (nel piano x-y del gruppo, larghezza lungo z) */
 const frond=(a,x,y,z,ang,L,w,c,up=.75)=>G(a,x,y,z,0,ang,0,()=>{let px=0,py=0;const th=[up,up*.35,-up*.3,-up*.9];th.forEach((t,i)=>{const cx=px+Math.cos(t)*L/2,cy=py+Math.sin(t)*L/2;a('oct',i%2?c:LF2,cx,cy,0,L*1.25,.05,w*(1.15-i*.22),0,0,t);px+=Math.cos(t)*L;py+=Math.sin(t)*L})});
 const ear=(a,x,y,z,ang,s,c)=>G(a,x,y,z,0,ang,0,()=>{S(a,LF2,[0,0,0],[.5*s,.7*s,0],.05*s);a('oct',c,.95*s,.78*s,0,1.1*s,.04*s,.75*s,0,0,-.35)});
 const blob=(a,c,x,y,z,sx,sy,sz)=>a('ico',c,x,y,z,sx,sy,sz,rr()*3,rr()*3,rr()*3);
 const vine=(a,x,y0,z,y1)=>{S(a,LFD,[x,y0,z],[x+(rr()-.5)*.3,y1,z+(rr()-.5)*.3],.05);for(let k=0;k<3;k++)a('tri3',LF2,x,y1+(y0-y1)*k/3+.2,z,.16,.3,.04,0,rr()*3,PI)};
 const flower=(a,x,y,z,s=1)=>{for(let k=0;k<3;k++)a('tri3',PK,x+Math.cos(k*2.1)*.08*s,y,z+Math.sin(k*2.1)*.08*s,.14*s,.22*s,.05*s,PI/2-.4,k*2.1,0);a('ico',WH,x,y+.03,z,.06*s,.06*s,.06*s)};
 const field=(w,d,nx,nz,f)=>fhField(w,d,nx,nz,f);
 /* ===== santuario: pezzi riusati dalle due radure ===== */
 const lantern=(a,x,z)=>{CY(a,STD,x,.08,z,.55,.16,0,0,0,'cyl6');CY(a,ST,x,.6,z,.22,.9,0,0,0,'cyl6');CY(a,ST,x,1.1,z,.5,.1,0,0,0,'cyl6');B(a,STD,x,1.32,z,.34,.34,.34);
  lit(a,()=>{B(a,LT,x,1.32,z,.37,.15,.15);B(a,LT,x,1.32,z,.15,.15,.37)});a('nvTip',ST,x,1.62,z,.72,.28,.72);a('nvLow',MOS,x,1.7,z,.42,.1,.42);a('ico',ST,x,1.86,z,.12,.14,.12)};
 const guard=(a,x,z,open)=>{B(a,STD,x,.18,z,.7,.36,.55);B(a,ST,x+.06,.62,z,.42,.55,.36);B(a,ST,x-.1,1.02,z,.4,.34,.38);a('dode',STM,x+.02,1.02,z,.48,.42,.46);B(a,STD,x-.31,.98,z,.06,open?.12:.04,.22);
  for(const s of[-1,1])a('tri3',ST,x,1.24,z+s*.13,.1,.18,.06);for(const s of[-1,1])B(a,ST,x-.18,.48,z+s*.1,.14,.3,.1);a('nvLow',MOS,x+.1,.88,z,.4,.08,.3)};
 const torii=(a,x)=>{oc(a,()=>{for(const z of[-1.55,1.55]){CY(a,OB,x,1.75,z,.28,3.5);CY(a,BK,x,.16,z,.36,.32)}B(a,OB,x,2.55,0,.2,.22,4.05);B(a,OB,x,3.27,0,.3,.16,4.15);
   B(a,BK,x,3.46,0,.36,.2,3.3);for(const s of[-1,1])B(a,BK,x,3.53,s*2.05,.36,.2,1.05,s*-.22,0,0);B(a,OB,x,2.93,0,.14,.55,.2);B(a,BK,x-.05,2.93,0,.06,.5,.42);B(a,OBL,x-.08,2.93,0,.02,.38,.3)});
  B(a,WH,x-.1,2.98,0,.02,.22,.04);B(a,WH,x-.1,2.86,0,.02,.04,.16);B(a,MOS,x,3.58,-.6,.3,.05,1.4);
  for(let k=0;k<6;k++){const z0=-1.4+k*.47,z1=z0+.47,y=(z)=>2.25-.18*(1-(z/1.45)**2);S(a,ROPE,[x,y(z0),z0],[x,y(z1),z1],.09)}
  for(const z of[-.8,0,.8]){const y=2.1-.18*(1-(z/1.45)**2);B(a,WH,x,y-.12,z,.02,.16,.1,.4,0,0);B(a,WH,x,y-.27,z+.04,.02,.16,.1,-.4,0,0)}};
 const floor=(w)=>field(w,15,12,12,(u,v)=>{const z=(v-.5)*15,x=u*w,pth=Math.abs(z)<.85&&x<w-3.5,e=sm((Math.abs(z)-5.2)/1.6),h=.5*e+.03*Math.sin(x*3+z*2)-.06;
  return[h,pth?(Math.sin(x*7+z*9)>.2?0xb8b8a8:0x8a8a84):e>.6?LF1:Math.sin(x*1.7+z*2.3)>.8?LF4:Math.sin(x*3.1-z*1.3)>.4?MOS:LF2]});
 const frame=(a,x0,x1)=>{for(const s of[-1,1]){for(let k=0;k<4;k++){const x=x0+(x1-x0)*k/3;blob(a,k%2?LF1:LF2,x+rr(),.6,s*(6.3+rr()*.6),1.8,1.4,1.6);frond(a,x+.5,.1,s*5.6,s>0?-PI/2:PI/2,.7,.3,LF3)}
  CY(a,TRD,x1+.5,3,s*6.6,.5,6,0,0,0,'cyl6');blob(a,LF1,x1+.5,6.4,s*6.4,4,2.4,3.4);blob(a,LF2,x1-.6,5.6,s*6,2.6,1.8,2.4);vine(a,x1-.4,5,s*5.6,2.6)}};
 const steps=(a,x0,x1)=>{for(let x=x0;x<x1;x+=.95)CY(a,(x*7|0)%2?ST:0x9a9a90,x,.04,(rr()-.5)*.2,.74,.08,0,0,0,'cyl6')};
 const models={
  /* 1. ciglio: argine basso di muschio e terra lungo la strada, radici e germogli */
  edge(a){a(field(2.6,11,8,12,(u,v)=>{const s=2*v-1,x=(u-.45)/.55,r=Math.max(0,1-x*x-s*s*.9),rp=Math.sin(u*20+v*17),h=.42*Math.pow(r,.8)+.03*rp*r-.1;return[h,h<.03?SOIL:rp>.75?LF3:x>.1?LF1:MOSD]}),0xffffff,0,0,0,1,1,1);
   for(let i=0;i<4;i++)frond(a,.6+rr()*.8,.15,-4+i*2.6,rr()*6,.35,.16,LF3,.9);S(a,TRD,[.2,.05,-2],[1.4,.25,-1.2],.1);flower(a,1,.32,2.4,.8)},
  /* 2. sottobosco: felci arcuate, orecchie d'elefante, fiori tossici rosa */
  fern(a){a('nvLow',LF1,.9,0,0,1.6,.5,1.6);for(let i=0;i<9;i++)frond(a,.9,.1,0,i/9*PI*2+rr()*.3,.5+rr()*.2,.3,i%2?LF3:LF2,.6+rr()*.3);
   ear(a,1.6,.05,.6,-.4,1.2,LF2);ear(a,.4,.05,-.7,2.6,1,LF3);ear(a,1.9,.05,-.9,.9,.9,LF4);flower(a,.3,.55,.5,1.2);flower(a,1.4,.7,-.2);flower(a,2.1,.4,1.1,.9)},
  /* 3. tronco caduto coperto di muschio con felci sopra e radici ad arco */
  roots(a){G(a,1.6,.38,0,PI/2,0,.05,()=>{CY(a,TR,0,0,0,.9,5);CY(a,TRL,0,2.51,0,.8,.03);CY(a,TRD,0,-2.51,0,.85,.03);B(a,MOS,.32,0,0,.2,4.6,.5);B(a,LF2,.36,.6,.05,.12,1.4,.4)});
   for(let k=0;k<3;k++)frond(a,1.6,.82,-1.6+k*1.5,rr()*6,.35,.18,LF3,1);S(a,TR,[1.6,.6,-.6],[2.6,1.4,-1.1],.18);
   for(let k=0;k<3;k++){const z=-2+k*1.8;let q=[2.4,0,z];for(let j=1;j<=4;j++){const t=j/4*PI,p1=[3.1-Math.cos(t)*.7,Math.sin(t)*.55,z];S(a,TRD,q,p1,.12);q=p1}}flower(a,1.2,.9,1.2)},
  /* 4. albero gigante: contrafforti, fico strangolatore, rami, chioma a strati, liane, epifite */
  tree(a){const x=1.6;a('fhTap',TR,x,4.6,0,1.1,9.2,1.1);for(let k=0;k<5;k++){const t=k/5*PI*2+.3;a('tri3',TRD,x+Math.cos(t)*.7,1.1,Math.sin(t)*.7,1,2.6,.12,0,-t+PI/2,0)}
   for(let k=0;k<3;k++){const t0=k*2.1;let p0=[x+Math.cos(t0)*.52,.2,Math.sin(t0)*.52];for(let j=1;j<=4;j++){const t=t0+j*.5,r=.5-j*.03,p1=[x+Math.cos(t)*r,.2+j*1.6,Math.sin(t)*r];S(a,TRL,p0,p1,.1);p0=p1}}
   S(a,TR,[x,6.4,0],[x+1.9,8.4,.9],.32);S(a,TR,[x,7.2,0],[x-1.3,8.6,-.9],.28);S(a,TR,[x,7.8,0],[x+.8,9.6,-1.3],.24);
   blob(a,LFD,x,8.6,0,5,1.6,4.6);blob(a,LF1,x,9.6,0,5.4,2.6,5);blob(a,LF2,x+2.1,8.9,1,3.6,2.2,3.4);blob(a,LF2,x-1.6,9.1,-1.1,3.8,2.2,3.6);blob(a,LF1,x-.4,8.7,1.7,3,1.8,2.8);blob(a,LF3,x+.6,10.6,-.8,3.2,1.8,3);blob(a,LF2,x+1.2,7.6,-1.8,2.4,1.6,2.2);
   for(let k=0;k<6;k++){const t=k/6*PI*2;vine(a,x+Math.cos(t)*1.8,8.6,Math.sin(t)*1.8,2+rr()*3.5)}
   for(const P2 of[[x+1.2,7.7,.6],[x-.9,8,-.6]]){for(let k=0;k<4;k++)frond(a,P2[0],P2[1],P2[2],k*1.6,.3,.14,LF3,1);a('tri3',PK,P2[0],P2[1]+.15,P2[2],.12,.3,.12)}
   frond(a,x-.9,.05,.6,2.4,.5,.26,LF2);frond(a,x+.9,.05,-.7,-.6,.5,.26,LF3)},
  /* 5. palme inclinate verso la strada con noci di cocco */
  palm(a){let p0=[1.6,0,0];for(let k=1;k<=6;k++){const u=k/6,p1=[1.6-1.4*u*u,6.4*u,.3*u];S(a,k%2?TR:TRL,p0,p1,.3-.02*k,'cyl6');p0=p1}
   for(let k=0;k<8;k++)G(a,p0[0],p0[1],p0[2],0,k/8*PI*2,0,()=>{let px=0,py=0;for(const [t,L,w] of[[.4,1,.75],[0,1,.8],[-.5,1,.65],[-1.05,.8,.4]]){a('oct',k%2?LF2:LF3,px+Math.cos(t)*L/2,py+Math.sin(t)*L/2,0,L*1.3,.05,w,0,0,t);px+=Math.cos(t)*L;py+=Math.sin(t)*L}});
   for(let k=0;k<3;k++)a('ico',TRD,p0[0]+Math.cos(k*2.1)*.22,p0[1]-.25,p0[2]+Math.sin(k*2.1)*.22,.24,.26,.24)},
  /* 6. boschetto di bambu' (richiama i santuari): canne a nodi, ciuffi di foglie in cima */
  bamboo(a){a('nvLow',MOS,1.4,0,0,3,.3,3);for(let i=0;i<10;i++){const r=rr()*1.4,t=rr()*6.3,x=1.4+Math.cos(t)*r,z=Math.sin(t)*r,h=5.5+rr()*3.5,d=.13+rr()*.08,c=i%3?LF3:LF4;
   G(a,x,0,z,(rr()-.5)*.12,0,(rr()-.5)*.12,()=>{CY(a,c,0,h/2,0,d,h,0,0,0,'cyl6');for(let y=1.4;y<h;y+=1.4)CY(a,LF1,0,y,0,d+.03,.05,0,0,0,'cyl6');for(let k=0;k<4;k++)a('tri3',k%2?LF2:LF3,Math.cos(k*1.6)*.3,h-.3-k*.35,Math.sin(k*1.6)*.3,.12,.7,.03,0,k*1.6,1.1)})}},
  /* 7. muro di giungla: masse di chiome a piu' altezze, tronchi, liane */
  wall(a){for(let k=0;k<3;k++){const z=-3.5+k*3.5,h=6+rr()*2.5;CY(a,TRD,1.5+rr()*3,h/2,z,.45,h,0,0,0,'cyl6')}
   for(let k=0;k<16;k++){const t=k/16;blob(a,[LFD,LF1,LF2,LF1,LF3,LF1][k%6],1.2+rr()*4.5,1.6+t*6.4+rr()*.8,-5.5+((k*7)%16)/16*11,3.2+rr()*1.6,2.4+rr()*1.2,3.2+rr()*1.6)}
   for(let k=0;k<6;k++)blob(a,k%2?LF2:LF1,.3+rr()*1.2,.9,-5.5+k*2.2,2.2,1.8,2.4);for(let k=0;k<5;k++)frond(a,.2,.1,-5+k*2.5,PI+(rr()-.5),.55,.4,LF3);for(let k=0;k<6;k++)vine(a,.4+rr()*2,6+rr()*2,-5+rr()*10,1.5+rr()*3)},
  /* 8. tetto della foresta all'orizzonte: colline di chiome con alberi emergenti */
  canopy(a){a(field(16,20,14,14,(u,v)=>{const h=(3+1.6*Math.sin(u*9+v*4)+1.3*Math.sin(u*5-v*11+1)+.8*Math.sin(v*23+u*3))*edge(u,v,.15)-.2;return[h,h>4.4?LF3:h>3?LF2:h>1.4?LF1:LFD]}),0xffffff,0,0,0,1,1,1);
   for(let k=0;k<3;k++){const x=4+k*4,z=-6+k*6;CY(a,TRD,x,4.5,z,.4,5,0,0,0,'cyl6');blob(a,LF2,x,7.4,z,4,1.8,3.6);blob(a,LF3,x+.6,8.2,z-.4,2.6,1.2,2.4)}},
  /* 9. pozza della palude acida: acqua tossica, ninfee con fiori, canne con pannocchie */
  pond(a){a(field(5.5,7,8,9,(u,v)=>{const s=2*v-1,x=2*u-1,r=x*x+s*s,h=r<.7?-.03:.12*(1-sm((r-.7)/.3))-.02;return[h,r<.62?(Math.sin(u*14+v*9)>.7?LF4:0x5a9a1a):r<.8?MOSD:LF2]}),0xffffff,0,0,0,1,1,1);
   for(let k=0;k<6;k++){const x=1.2+rr()*3,z=-2.2+rr()*4.4;CY(a,LF2,x,.0,z,.5+rr()*.3,.02);if(k%2)flower(a,x,.06,z,.8)}
   for(let k=0;k<9;k++){const x=4.2+rr()*1.2,z=-3+rr()*6,h=.9+rr()*.8;CY(a,LF3,x,h/2,z,.04,h,0,0,0,'cyl6');if(k%3===0)CY(a,TR,x,h,z,.1,.28,0,0,0,'cyl6')}},
  /* 10. piccolo santuario di passaggio (hokora): casetta laccata di blu su un sasso, mini-torii, candela */
  hokora(a){a('dode',STM,1.4,.25,0,1.1,.6,1);a('nvLow',MOS,1.4,.52,0,.9,.12,.8);
   oc(a,()=>{B(a,OBD,1.45,.85,0,.55,.5,.48);for(const s of[-1,1])B(a,RF,1.45,1.18,s*.16,.66,.04,.4,s*.6,0,0);B(a,BK,1.45,1.27,0,.68,.05,.05);for(const z of[-.22,.22])CY(a,OB,.75,.38,z,.05,.76);B(a,BK,.75,.78,0,.07,.06,.62);B(a,OB,.75,.66,0,.05,.04,.5)});
   B(a,BK,1.17,.82,0,.03,.34,.26);lit(a,()=>a('ico',LT,1.12,.7,0,.06,.09,.06));B(a,WH,.75,.6,0,.02,.1,.05);frond(a,1.9,.1,.6,.8,.4,.2,LF3);frond(a,2,.1,-.5,-.9,.4,.2,LF2);flower(a,.9,.18,.5,.8)},
  /* 11. RADURA col santuario: prato di muschio, sentiero di ghiaia con pietre, torii, due guardiani, quattro lanterne di pietra, honden laccato
        su zoccolo (pilastri, pareti shoji, tetto a due falde con chigi e katsuogi, corda shimenawa, campana), ricoperto in parte dalla giungla */
  sanct(a){a(floor(14),0xffffff,0,0,0,1,1,1);steps(a,.5,8);torii(a,1.6);guard(a,2.6,-1.75,1);guard(a,2.6,1.75,0);for(const x of[4,6.6])for(const z of[-1.5,1.5])lantern(a,x,z);
   B(a,STD,10.6,.25,0,4.6,.8,6.2);for(let k=0;k<3;k++)B(a,ST,8.05-k*.32,.12+k*.14-.1,0,.34,.26+k*.28,2,0,0,0);
   oc(a,()=>{B(a,OBD,10.6,.72,0,4.2,.18,5.8);B(a,OBD,11,1.95,0,3,2.3,4.4);for(const z of[-2.1,-.7,.7,2.1])CY(a,OB,9.42,1.95,z,.24,2.4);B(a,OB,9.42,3.1,0,.26,.26,4.9);B(a,OB,9.42,.92,0,.22,.12,4.6);
    for(const z of[-2.6,2.6])B(a,OB,8.7,1.1,z,.1,.6,.1);B(a,OB,8.7,1.38,0,.08,.08,5.3);
    for(const [cx,rz] of[[10,.45],[12,-.45]])B(a,RF,cx,3.72,0,2.75,.2,6.2,0,0,rz);for(const z of[-3.12,3.12])for(const [cx,rz] of[[10,.45],[12,-.45]])B(a,OBL,cx,3.74,z,2.75,.24,.1,0,0,rz);
    B(a,BK,11,4.27,0,.34,.3,6.3);for(const z of[-3.12,3.12]){S(a,OB,[10.5,3.95,z],[11.7,5.1,z],.14);S(a,OB,[11.5,3.95,z],[10.3,5.1,z],.14)}
    for(const z of[-2,-.7,.7,2])CY(a,OBL,11,4.52,z,.2,.7,0,0,PI/2);B(a,BK,9.35,1.95,0,.06,1.7,1);B(a,OB,9.33,1.95,0,.05,1.9,.08)});
   for(const z of[-1.4,1.4]){B(a,WH,9.37,1.95,z,.04,1.5,1.05);for(const dz of[-.18,.18])B(a,BK,9.34,1.95,z+dz,.02,1.5,.03);for(const dy of[-.35,.2])B(a,BK,9.34,1.95+dy,z,.02,.03,1.05)}
   for(let k=0;k<6;k++){const z0=-1.5+k*.5,z1=z0+.5,y=z=>2.95-.22*(1-(z/1.5)**2);S(a,ROPE,[9.2,y(z0),z0],[9.2,y(z1),z1],.16)}for(const z of[-.9,0,.9])B(a,WH,9.18,2.55,z,.02,.32,.12,.35,0,0);
   S(a,WH,[9.05,2.95,.05],[9.05,1.25,.05],.05);S(a,OBL,[9.08,2.95,-.05],[9.08,1.3,-.05],.04);a('ico',ST,9.05,2.95,0,.22,.22,.22);B(a,TR,8.75,.86,0,.5,.42,1.1);B(a,TRD,8.5,1.08,0,.04,.04,1);
   oc(a,()=>{for(const z of[-2.4,2.4])B(a,OB,9,2.82,z,.22,.08,.22)});lit(a,()=>{for(const z of[-2.4,2.4])B(a,LT,9,2.6,z,.18,.32,.18)});
   for(let k=0;k<4;k++)a('nvLow',MOS,9.6+k*.6,3.55+k*.14,-2.9+rr()*.6,.6,.18,.5);for(let k=0;k<3;k++)vine(a,9.1,3.1,-2.9+k*.25,1.3+rr()*.8);blob(a,LF2,12.6,1.2,-2.9,1.8,1.4,1.6);
   frame(a,3.5,13)},
  /* 12. RADURA con la pagoda: cinque piani laccati di blu con tetti a falde rialzate e campanelle, guglia ad anelli, torii, lanterne */
  pagoda(a){a(floor(14),0xffffff,0,0,0,1,1,1);steps(a,.5,8.4);torii(a,1.6);for(const x of[3.6,6.4])for(const z of[-1.4,1.4])lantern(a,x,z);
   B(a,STD,10.8,.25,0,4.4,.8,4.4);for(let k=0;k<3;k++)B(a,ST,8.45-k*.3,.12+k*.14-.1,0,.32,.26+k*.28,1.6);let y=.65;
   oc(a,()=>{for(let i=0;i<5;i++){const s=3-.42*i,h=1.4-.12*i,ro=s+1.5;B(a,OBD,10.8,y+h/2,0,s,h,s);for(const dx of[-1,1])for(const dz of[-1,1])CY(a,OB,10.8+dx*s/2,y+h/2,dz*s/2,.16,h);
     B(a,OB,10.8,y+h-.08,0,s+.2,.16,s+.2);if(!i)for(const dz of[-1,1])B(a,OB,10.8,y+.45,dz*(s/2+.3),s+.6,.08,.06);
     B(a,RF,10.8,y+h+.1,0,ro,.16,ro);B(a,RFL,10.8,y+h+.22,0,ro-.5,.12,ro-.5);for(const dx of[-1,1])for(const dz of[-1,1])a('tri3',RF,10.8+dx*ro*.5,y+h+.24,dz*ro*.5,.24,.45,.24,dz*.5,0,-dx*.5);
     for(const dx of[-1,1])for(const dz of[-1,1])a('ico',BK,10.8+dx*ro*.47,y+h-.1,dz*ro*.47,.08,.12,.08);y+=h+.3}
    CY(a,OB,10.8,y+1.2,0,.12,2.5);for(let k=0;k<6;k++)CY(a,OBL,10.8,y+.5+k*.3,0,.36-k*.03,.06)});
   B(a,BK,9.28,1.2,0,.05,1,.7);lit(a,()=>{a('oct',LT,10.8,y+2.6,0,.22,.4,.22);for(const dz of[-1.3,1.3])B(a,LT,9.25,1.3,dz,.12,.3,.12)});
   for(let k=0;k<3;k++)vine(a,9.3,1.95,-1.6+k*.2,.6+rr());a('nvLow',MOS,10,2.1,1.6,.8,.15,.7);frame(a,3.5,13)}
 };
 if(!FHB.mat)FHB.mat=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,roughness:.96,metalness:0});
 if(!VRB.om)VRB.om=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,roughness:.7,metalness:0,opacity:.25});
 if(!VRB.gm)VRB.gm=new THREE.MeshBasicMaterial({color:0xffffff,vertexColors:true,opacity:.25});
 const zone=WV.src?WVAR[2].indexOf(WV.src):-1;
 /* conteggi per zona (totali sui due lati): base, Sottobosco, Giungla profonda, Palude acida, Foresta fitta */
 const keys=['edge','fern','roots','tree','palm','bamboo','wall','canopy','pond','hokora','sanct','pagoda'],layouts=[
  [30,26,8,12,6,5,16,8,0,4,4,2],[30,26,8,12,6,5,16,8,0,4,4,2],[30,30,10,16,4,6,20,10,0,3,3,1],[28,18,12,9,8,3,12,8,10,4,3,2],[30,28,10,16,3,8,20,10,0,3,3,2]];
 const C=layouts[zone+1]||layouts[0],cnt={};keys.forEach((k,j)=>cnt[k]=C[j]);
 /* [x minima, x massima, scala min, scala max, rotazione, mezza larghezza della radura da lasciare libera] */
 const bands={edge:[4.72,5.05,.85,1.2,.12,1.4],fern:[5.3,7.4,.8,1.25,3,3.4],roots:[6,8.5,.85,1.15,.5,8.5],tree:[7.5,10.5,.9,1.25,.6,9],palm:[5.8,8,.85,1.15,.35,8],bamboo:[7,10,.9,1.15,3,8.5],
  wall:[9.8,13.5,.95,1.3,.4,9],canopy:[18,26,1,1.4,.2,0],pond:[5.4,7.4,.9,1.2,.4,8],hokora:[5.6,7.2,.95,1.1,.25,9]};
 const wrap=z=>((z+154)%170+170)%170-154,dzw=(a,b)=>((a-b+85)%170+170)%170-85;
 /* radure: alternate sui due lati, distribuite lungo l'anello */
 const kinds=[];for(let i=0;i<cnt.sanct;i++)kinds.push('sanct');for(let i=0;i<cnt.pagoda;i++)kinds.splice(1+2*i,0,'pagoda');
 const cl=VRB.clear=[];kinds.forEach((k,i)=>{const side=i%2?1:-1,nS=Math.ceil(kinds.length/2),j=i>>1;cl.push({k,side,z:wrap(-154+(j+.5+(side>0?.5:0))*170/nS+rnd(-5,5))})});
 const near=(side,z,hw)=>hw>0&&cl.some(c=>c.side===side&&Math.abs(dzw(z,c.z))<hw);
 const lay=(k,its)=>{if(!its.length)return;const geo=fhGeometry('vr_'+k,models[k]);for(const [g,m] of[[geo,FHB.mat],[geo.userData.alt,VRB.om],[geo.userData.glow,VRB.gm]]){if(!g)continue;
  bdLayer(g,m,its.length,i=>({...its[i]}),'=fh');const L=BD[BD.length-1].m;L.userData.fh=1;L.instanceMatrix.setUsage(THREE.DynamicDrawUsage)}};
 for(const k of keys){if(k==='sanct'||k==='pagoda'){lay(k,cl.filter(c=>c.k===k).map(c=>({side:c.side,x:4.85,z:c.z,y:0,sx:1,sy:1,sz:1,ry:(c.side<0?PI:0)+rnd(-.04,.04)})));continue}
  const n=cnt[k];if(!n)continue;const [lo,hi,s0,s1,rj,hw]=bands[k],per=Math.ceil(n/2),its=[];
  for(let i=0;i<n;i++){const side=i%2?1:-1,j=i>>1,z=wrap(-154+(j+rnd(.15,.85))*170/per+(side>0?170/per/2:0));if(near(side,z,hw))continue;const s=rnd(s0,s1);
   its.push({side,x:rnd(lo,hi),z,y:0,sx:s*(k==='edge'?rnd(.9,1.15):1),sy:s*(k==='edge'||k==='canopy'?rnd(.8,1.2):1),sz:s,ry:rnd(-rj,rj)+(side<0?PI:0)})}
  lay(k,its)}
}
/* PYROS — bordo rifatto (dicembre 2026, richiesta utente): ruscelli di lava tra le rocce, vulcani lontani che ogni tanto eruttano,
   meteoriti infuocati che passano in cielo. Famiglie `py_*` (fhGeometry): roccia nel materiale normale, lava (add.G=1) in PYB.gm
   MeshBasic senza nebbia (le colate dei vulcani lontani restano accese oltre la nebbia), che pulsa in bdUpd.
   Eruzioni (pyTick): ogni tanto un vulcano davanti alla camera sputa bombe di lava e un pennacchio (SG, tondi, scorrono col mondo).
   Meteoriti (MET): 3 oggetti costruiti una volta (testa + due scie additive), spenti quando non passano. */
const PYB={gm:null,vol:null,et:3,mt:2};
function pyBorder(p){
 const BS=0x2a1f1c,BSD=0x150d0b,BSL=0x4a3a3a,ASH=0x5e4a44,CR=0x3a0c06,CRL=0x7a2a10,BN=0x9a8a7a,BND=0x5a4a40,SUL=0x8a6a20,
  L1=0xffb000,L2=0xff6a00,L3=0xfff07a,LD=0xa01408;
 if(!GEO.tri3)GEO.tri3=new THREE.ConeGeometry(.5,1,3);if(!GEO.fhTap)GEO.fhTap=new THREE.CylinderGeometry(.36,.5,1,10);if(!GEO.nvLow)GEO.nvLow=new THREE.SphereGeometry(.5,8,5);
 const {B,CY,S,G,sm,edge,rr}=fhTools(31),PI=Math.PI,lit=(a,fn)=>{a.G=1;fn();a.G=0};
 const rock=(a,x,y,z,s,c=BS)=>a(rr()<.5?'dode':'ico',c,x,y,z,s*(.8+rr()*.5),s*(.6+rr()*.5),s*(.8+rr()*.5),rr()*3,rr()*3,rr()*3);
 const crack=(a,x,z,n,len,c=L2)=>{let px=x,pz=z,t=rr()*6;lit(a,()=>{for(let k=0;k<n;k++){t+=rr()-.5;const qx=px+Math.cos(t)*len,qz=pz+Math.sin(t)*len;S(a,k%2?c:L1,[px,.04,pz],[qx,.04,qz],.06);px=qx;pz=qz}})};
 /* nastro di lava: centro giallo caldo, bordi arancio, croste che galleggiano */
 const lava=(w,d,nz)=>fhField(w,d,4,nz,(u,v)=>{const e=Math.abs(u-.5)*2,wv=Math.sin(v*40+u*7)*.5+.5;return[0,e<.35?(wv>.6?L3:L1):e<.8?(wv>.5?L1:L2):L2]});
 const LAV={a:lava(1.6,12.6,18),p:lava(3,3,4)};
 const models={
  /* 1. ciglio: argine di basalto e cenere con crepe incandescenti */
  edge(a){a(fhField(2.6,11,8,12,(u,v)=>{const s=2*v-1,x=(u-.45)/.55,r=Math.max(0,1-x*x-s*s*.9),rp=Math.sin(u*24+v*13),h=.45*Math.pow(r,.8)+.05*rp*r-.12;return[h,h<.03?BSD:rp>.6?ASH:x>.1?BS:BSL]}),0xffffff,0,0,0,1,1,1);
   for(let k=0;k<3;k++)rock(a,.4+rr()*1.2,.12,-4+k*3.6,.45);crack(a,.3,-2,4,.5);crack(a,.5,2.5,3,.45)},
  /* 2. rocce vulcaniche aguzze con vene di brace e cenere */
  rocks(a){a('nvLow',ASH,1.5,0,0,3.4,.35,3);for(let k=0;k<6;k++){const x=.6+rr()*2.4,z=-1.4+rr()*2.8,s=.6+rr()*.9;rock(a,x,s*.3,z,s,k%3?BS:BSL)}
   for(let k=0;k<4;k++)a('tri3',BSD,.8+rr()*2,.6,-1.2+rr()*2.4,.4+rr()*.3,1.2+rr()*1.2,.35,(rr()-.5)*.5,rr()*3,(rr()-.5)*.5);crack(a,.6,-.6,5,.45);crack(a,2.2,.8,4,.4,LD)},
  /* 3. ruscello di lava: alveo di crosta, nastro incandescente, croste che galleggiano, schizzi raffreddati sulle sponde */
  stream(a){a(fhField(4.2,12.6,8,16,(u,v)=>{const x=u*4.2,e=Math.abs(x-1.9)/.95,h=e<1?-.15:.28*sm((e-1)/1.2)+.03*Math.sin(v*30)-.04;return[h,e<1.15?CR:e<1.6?CRL:Math.sin(u*20+v*31)>.5?ASH:BS]}),0xffffff,0,0,0,1,1,1);
   lit(a,()=>a(LAV.a,0xffffff,1.1,-.06,0,1,1,1));for(let k=0;k<7;k++)B(a,k%2?CR:BSD,1.5+rr()*.8,-.02,-5.6+k*1.7+rr()*.5,.3+rr()*.3,.06,.4+rr()*.4,0,rr()*3,0);
   for(let k=0;k<6;k++)rock(a,k%2?.6:3.3,.12,-5+k*2,.45+rr()*.3,BSD)},
  /* 4. cascata di lava: rupe di basalto, colata a gradini che si allarga, pozza con bordo di crosta */
  falls(a){for(let k=0;k<7;k++)rock(a,3.2+rr()*1.6,.8+k*.5,-1.8+rr()*3.6,1.5+rr()*.8,k%2?BS:BSD);B(a,BS,3.6,1.8,0,2,3.6,4.2);
   lit(a,()=>{a(LAV.p,0xffffff,2.6,3.62,-1.5,.5,1,1);B(a,L2,2.56,1.85,0,.12,3.6,1.05);B(a,L1,2.5,1.85,0,.08,3.6,.62);B(a,L3,2.46,1.9,0,.05,3.4,.24);for(let k=0;k<5;k++)B(a,L1,2.49,.5+k*.68,-.25+(k%2)*.4,.06,.18,.12);a(LAV.p,0xffffff,.6,.02,-1.5,1,1,1)});
   a('tor',CR,2.1,.03,0,3.2,3.2,3,PI/2,0,0);for(let k=0;k<5;k++)rock(a,.3+rr()*2.4,.15,-1.8+rr()*3.6,.4,BSD)},
  /* 5. colonnato di basalto: prismi esagonali a diverse altezze, uno spezzato, brace alla base */
  columns(a){a('nvLow',ASH,2,0,0,4,.3,4);for(let k=0;k<14;k++){const r=rr()*1.6,t=rr()*6.3,x=2+Math.cos(t)*r,z=Math.sin(t)*r*1.3,h=1+rr()*4.5+(r<.8?1.5:0);
   CY(a,k%3?BS:BSD,x,h/2-.1,z,.75,h,0,.3,0,'cyl6');CY(a,BSL,x,h-.08,z,.72,.04,0,.3,0,'cyl6')}G(a,.6,.4,1.6,0,.6,1.35,()=>CY(a,BS,0,0,0,.7,2.6,0,0,0,'cyl6'));crack(a,1.2,-.8,4,.5)},
  /* 6. fumarole: coni di cenere con bocca accesa e crosta di zolfo */
  vents(a){for(const [x,z,h] of[[1.2,0,1.6],[2.6,1.2,1],[2.4,-1.3,.7]]){a('fhTap',ASH,x,h/2,z,1.4*h,h,1.4*h);a('nvLow',SUL,x,h-.08,z,.8*h,.16,.8*h);lit(a,()=>{CY(a,L2,x,h+.01,z,.45*h,.02);CY(a,L3,x,h+.02,z,.22*h,.02)})}
   for(let k=0;k<5;k++)rock(a,.5+rr()*2.5,.1,-2+rr()*4,.35,BSD);crack(a,1.8,.2,4,.5)},
  /* 7. costole d'un drago fossile che spuntano dalla roccia, con una pozza di lava tra le ossa (eco del boss di Pyros) */
  bones(a){a('nvLow',BS,3,0,0,7,1,5.5);lit(a,()=>a(LAV.p,0xffffff,1.6,.04,-1.5,1,1,1));for(let k=0;k<6;k++){const z=-2.4+k*.95,h=2.6-Math.abs(k-2.5)*.3;let q=[1.6,0,z];
   for(let j=1;j<=6;j++){const t=j/6,p1=[1.6+1.15*(1-Math.cos(t*PI)),h*Math.sin(t*PI)-.2*t,z+.15*t];S(a,j%2?BN:BND,q,p1,.17-.012*j);q=p1}}
   for(let k=0;k<6;k++){const h=2.6-Math.abs(k-2.5)*.3;a('dode',BND,2.75,h-.08,-2.4+k*.95+.07,.42,.36,.42);a('tri3',BN,2.75,h+.25,-2.4+k*.95+.07,.14,.4,.14)}G(a,3.2,.4,3.4,.3,.6,.2,()=>{B(a,BN,0,.3,0,1.2,.7,.9);a('tri3',BND,.4,.9,.25,.2,.6,.2);for(const s of[-1,1])a('ico',BSD,-.5,.4,s*.25,.25,.2,.2)})},
  /* 8. dorsale di lava raffreddata con una fenditura accesa nel mezzo */
  ridge(a){a(fhField(10,16,12,14,(u,v)=>{const tr=Math.abs(u-.42),h=(tr<.05?-.1:(1.2+1.4*Math.sin(v*7+u*3)+.8*Math.sin(u*13))*sm((tr-.05)/.18))*edge(u,v,.15);return[h-.1,tr<.08?CR:h>1.8?BSL:h>.8?BS:BSD]}),0xffffff,0,0,0,1,1,1);
   lit(a,()=>{for(let k=0;k<10;k++)S(a,k%2?L1:L2,[4.2+Math.sin(k)*.15,.02,-7.5+k*1.5],[4.2+Math.sin(k+1)*.15,.02,-6+k*1.5],.24)})},
  /* 9. vulcano lontano: cono di cenere con cratere acceso e colate che scendono dai fianchi */
  volcano(a){const R=13,H=14,Hr=H*Math.pow(1-1.6/R,1.25),hh=r=>r<1.6?Hr-(1.6-r)*1.1:H*Math.pow(Math.max(0,1-r/R),1.25);
   a(fhField(28,28,18,18,(u,v)=>{const x=(u-.5)*28,z=(v-.5)*28,r=Math.hypot(x,z),h=Math.min(hh(r),H*.9)+.3*Math.sin(x*1.3+z)*(r<R?1:0);return[h-.3,r<2?BSD:h>H*.7?ASH:h>4?BS:(Math.sin(x*2+z*3)>.5?BSL:BS)]}),0xffffff,0,0,0,1,1,1);
   lit(a,()=>{CY(a,L1,14,Hr-1.2,0,3,.1);CY(a,L3,14,Hr-1.15,0,1.6,.1);for(const t0 of[.3,2.2,4.1]){let q=null;for(let k=0;k<=8;k++){const r=1.7+k*1.3,t=t0+Math.sin(k*.9)*.12,x=14+Math.cos(t)*r,z=Math.sin(t)*r,p1=[x,Math.min(hh(r),H*.9)-.2,z];if(q)S(a,k<3?L3:k<6?L1:L2,q,p1,.5-k*.03);q=p1}}})},
  /* 10. catena all'orizzonte: monti neri con vene di lava */
  range(a){a(fhField(30,40,14,16,(u,v)=>{let h=0;for(let k=0;k<3;k++){const ck=.25+k*.25+.06*Math.sin(v*5+k),A=(9-k*1.5)*(.5+.5*Math.abs(Math.sin(v*6+k*1.7))),d=Math.abs(u-ck)/.13;h=Math.max(h,A*Math.pow(Math.max(0,1-d),1.4))}h*=edge(u,v,.1);return[h-.3,h>6?BSL:h>2?BS:BSD]}),0xffffff,0,0,0,1,1,1);
   lit(a,()=>{for(let k=0;k<4;k++){const z=-15+k*9,x=8+k*3;S(a,L2,[x,4,z],[x-2.5,.1,z+1],.3)}})}
 };
 if(!FHB.mat)FHB.mat=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,roughness:.96,metalness:0});
 if(!PYB.gm)PYB.gm=new THREE.MeshBasicMaterial({color:0xffffff,vertexColors:true,fog:false});
 const zone=WV.src?WVAR[3].indexOf(WV.src):-1;PYB.zone=zone;
 /* conteggi per zona: base, Campi di basalto, Fiumi di lava, Bocche vulcaniche, Colonnato nero */
 const layouts=[[30,16,6,3,6,8,2,8,0,6],[30,20,4,2,8,6,2,10,0,6],[30,12,12,6,4,6,2,8,0,6],[30,14,5,3,4,16,2,8,0,6],[30,12,5,3,18,6,2,6,0,6]];
 const bands={edge:[4.72,5.05,.85,1.2,.12],rocks:[5.4,8,.8,1.25,3],stream:[5.6,8.2,.9,1.1,.3],falls:[8,11,.9,1.15,.3],columns:[7,11,.9,1.2,3],vents:[6,9.5,.85,1.2,3],bones:[8,11,.9,1.1,.3],
  ridge:[11,15,.9,1.3,.3],volcano:[30,40,1,1,0],range:[40,48,1,1.4,.2]};
 fhPlace('py_',models,layouts[zone+1]||layouts[0],bands,{edge:1,ridge:1,range:1},FHB.mat,PYB.gm);
 /* vulcani sull'orizzonte: fondale fermo (all'infinito non scorrono), corpi nella nebbia = sagome rosso scuro sul cielo nero, colate e cratere accesi */
 const vg=FHB.geo.get('py_volcano'),VP=zone===2?[[-48,-235,1.3],[-10,-275,1.05],[16,-255,1.45],[54,-225,1.25]]:[[-46,-240,1.25],[12,-262,1.45],[55,-228,1.15]];PYB.vol=[];PYB.bk=[];
 for(const [g,m] of[[vg,FHB.mat],[vg.userData.glow,PYB.gm]]){const im=new THREE.InstancedMesh(g,m,VP.length);im.frustumCulled=false;VP.forEach((v,i)=>{dummy.position.set(v[0]-14*v[2],0,v[1]);dummy.rotation.set(0,0,0);dummy.scale.set(v[2],v[2],v[2]);dummy.updateMatrix();im.setMatrixAt(i,dummy.matrix)});scene.add(im);PYB.bk.push(im)}
 for(const v of VP)PYB.vol.push({x:v[0],y:11.6*v[2],z:v[1],s:v[2]});PYB.et=rnd(1.5,4)}
/* eruzioni e meteoriti (solo su Pyros, nel ciclo di gioco accanto a bdUpd) */
const MET={a:[],on:0};
function metBuild(){if(MET.a.length)return;for(let i=0;i<3;i++){const g=new THREE.Group(),mk=(c,o)=>{const m=new THREE.MeshBasicMaterial({color:c,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false,opacity:o});return m};
  const tl=new THREE.Mesh(GEO.cone,mk(0xff6a00,.7));tl.scale.set(1.3,18,1.3);tl.position.y=9;g.add(tl);const tc=new THREE.Mesh(GEO.cone,mk(0xffe0a0,.8));tc.scale.set(.55,10,.55);tc.position.y=5;g.add(tc);
  const hd=new THREE.Mesh(GEO.ico,new THREE.MeshBasicMaterial({color:0xfff0c8,fog:false}));hd.scale.setScalar(1.2);g.add(hd);g.visible=false;scene.add(g);MET.a.push({g,t:0,life:0,v:new THREE.Vector3(),m:[tl.material,tc.material]})}}
const _mq=new THREE.Quaternion(),_mu=new THREE.Vector3(0,1,0),_mv=new THREE.Vector3();
function pyTick(dt){const on=PL===PLANETS[3];if(!on){if(MET.on){for(const m of MET.a)m.g.visible=false;MET.on=0}return}
 /* eruzione: vulcano davanti alla camera, cratere in coordinate del mondo (rotazione y dell'istanza e scala) */
 PYB.et-=dt;if(PYB.et<=0&&PYB.vol&&PYB.vol.length){PYB.et=PYB.zone===2?rnd(2.2,4.5):rnd(4,8.5);const o=pick(PYB.vol),s=o.s*1.6,x=o.x,y=o.y,z=o.z;
   SG.flash(x,y+2,z,0xffb000,12*s,.7);SG.flash(x,y+2,z,0xfff07a,5*s,.35);
   for(let k=0;k<(SV.fx?30:15);k++)SG.add({x,y:y+1,z,vx:rnd(-9,9)*s,vy:rnd(14,28)*s,vz:rnd(-5,5)*s,g:16*s,life:rnd(1.6,2.8),s0:rnd(1.6,2.8)*s,s1:.5*s,c:CC(pick([0xffb000,0xff6a00,0xfff07a])),k:1.4});
   for(let k=0;k<9;k++)SG.add({x:x+rnd(-2,2)*s,y:y+k*2.6*s,z,vy:rnd(3,6)*s,life:rnd(1.8,3),s0:rnd(4,6)*s,s1:rnd(8,11)*s,c:CC(0xff6a00),k:.4,fade:1})}
 /* meteoriti: passano alti in diagonale, la scia dietro la testa */
 metBuild();MET.on=1;PYB.mt-=dt;if(PYB.mt<=0){PYB.mt=rnd(3,8)/(PYB.zone===2?1.5:1);const m=MET.a.find(m=>!m.g.visible);if(m){const sd=Math.random()<.5?-1:1;
   m.g.position.set(-sd*rnd(30,70),rnd(38,58),rnd(-150,-95));m.v.set(sd*rnd(26,40),-rnd(8,15),rnd(-4,8));m.t=0;m.life=rnd(2.2,3.4);
   _mv.copy(m.v).normalize().negate();_mq.setFromUnitVectors(_mu,_mv);m.g.quaternion.copy(_mq);m.g.visible=true}}
 for(const m of MET.a){if(!m.g.visible)continue;m.t+=dt;if(m.t>=m.life){m.g.visible=false;continue}m.g.position.addScaledVector(m.v,dt);const f=Math.min(1,m.t*3,(m.life-m.t)*2);m.m[0].opacity=.7*f;m.m[1].opacity=.85*f;
  if(SV.fx&&Math.random()<dt*14)SG.add({x:m.g.position.x,y:m.g.position.y,z:m.g.position.z,vx:m.v.x*.2,vy:m.v.y*.2-2,vz:m.v.z*.2,g:4,life:.7,s0:.9,s1:0,c:CC(0xffb000),k:1})}}
/* UMBRA — bordo rifatto (dicembre 2026, richiesta utente): mare rossastro con onde, distesa di luci verde fluo a stella a quattro punte
   lunghissime con un leggero bagliore, e ogni tanto una barca di pietre lunari, organica e aliena, che salpa tra le stelle.
   - Mare: piastrelle di griglia (UMB.sea / UMB.far) affiancate senza fessure, onde nello shader (onBeforeCompile) calcolate nelle
     coordinate del suolo (z - UMB.U.uO.value, accumulato in bdUpd): scorrono col mondo e combaciano tra le piastrelle; colore dall'altezza
     (fondo, corpo, creste schiumose). Ombreggiatura a facce (flatShading usa le derivate: le facce spostate si illuminano giuste).
   - Verde fluo: Umbra non ha verdi in palette; il marcatore alfa 0.25 (lo stesso dei santuari di Viridia) qui usa FLUOPAL (uniform `op`
     impostata per pianeta in buildBorder). Marcati: stelle, venature, lanterna della barca e il mare (cosi' i bagliori additivi sul mare
     cadono sui verdi fluo e non sul menta).
   - Stelle: nucleo (MeshBasic con colori per vertice, marcato) + alone additivo (quad con texture di stella sfumata fatta una volta),
     rivolte verso la camera (+z): viste di taglio sarebbero sparite.
   - Barca (umBoat/umTick): costruita una volta, salpa ogni 9-16 s da lontano, avanza piu' lenta del mondo, beccheggia e rolla sulle
     stesse onde del mare (umWave in JS = shader), scia di SG. */
const FLUOPAL=[0x0c2a14,0x1f7a3a,0x2fd25a,0x39ff6a,0x9dff5a,0xd6ffe0];
const UMB={U:{uT:{value:0},uO:{value:0}},sea:null,gm:null,hm:null,hl:null,boat:null,bt:6,zone:-1};
const umWave=(x,z,t)=>{const ax=Math.abs(x),am=Math.min(1,Math.max(0,(ax-4.8)/3.2))*(.6+.4*Math.min(1,Math.max(0,(ax-8)/12)));
 return am*(.22*Math.sin(.55*x+.42*z+1.3*t)+.13*Math.sin(.95*z-.38*x+1.9*t)+.06*Math.sin(1.8*x+1.4*z+2.7*t))};
function umSeaMat(){if(UMB.sea)return UMB.sea;const m=new THREE.MeshStandardMaterial({color:0xffffff,flatShading:true,roughness:.85,metalness:0,opacity:.25});
 m.onBeforeCompile=s=>{s.uniforms.uT=UMB.U.uT;s.uniforms.uO=UMB.U.uO;
  s.vertexShader='uniform float uT,uO;varying float vH;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   vec4 wq=modelMatrix*instanceMatrix*vec4(position,1.);float zz=wq.z-uO,ax=abs(wq.x),am=clamp((ax-4.8)/3.2,0.,1.)*(.6+.4*clamp((ax-8.)/12.,0.,1.));
   float h=am*(.22*sin(.55*wq.x+.42*zz+1.3*uT)+.13*sin(.95*zz-.38*wq.x+1.9*uT)+.06*sin(1.8*wq.x+1.4*zz+2.7*uT));transformed.y+=h;vH=h+.04*sin(3.1*wq.x+2.3*zz+3.*uT);`);
  s.fragmentShader='varying float vH;\n'+s.fragmentShader.replace('vec4 diffuseColor = vec4( diffuse, opacity );',
   'vec4 diffuseColor=vec4(mix(mix(vec3(.02,.002,.006),vec3(.11,.01,.024),smoothstep(-.32,.08,vH)),vec3(.3,.12,.17),smoothstep(.2,.34,vH)),opacity);')};
 return UMB.sea=m}
/* texture dell'alone: stella sfumata a quattro punte lunghissime (canvas 128, una volta) */
function umHaloTex(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,40);
 g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.25,'rgba(255,255,255,.28)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);
 x.globalCompositeOperation='lighter';for(const [w,h] of[[3,64],[64,3]]){const gr=x.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,255,255,.75)');gr.addColorStop(1,'rgba(255,255,255,0)');
  x.fillStyle=gr;x.beginPath();x.ellipse(64,64,w,h,0,0,Math.PI*2);x.fill()}const t=new THREE.CanvasTexture(c);return t}
function umBorder(p){
 const MS1=0xe4e0ea,MS2=0xbab4c6,MS3=0x8e889c,MS4=0x4e4860,WET=0x1e0810,SHR=0x3a1020,FOAM=0xe8b8c0,F1=0x2fd25a,F2=0x39ff6a,F3=0xd6ffe0,F0=0x1f7a3a;
 if(!GEO.nvLow)GEO.nvLow=new THREE.SphereGeometry(.5,8,5);if(!GEO.tri3)GEO.tri3=new THREE.ConeGeometry(.5,1,3);
 const {B,CY,S,G,sm,edge,rr}=fhTools(41),PI=Math.PI,lit=(a,fn)=>{a.G=1;fn();a.G=0};
 const stone=(a,c,x,y,z,sx,sy,sz)=>a(rr()<.5?'ico':'dode',c,x,y,z,sx,sy,sz,rr()*3,rr()*3,rr()*3);
 /* filo di pietre fuse lungo una curva (base delle forme organiche) */
 const chain=(a,pts,r0,r1,cs)=>{for(let i=0;i<pts.length;i++){const u=i/(pts.length-1),r=r0+(r1-r0)*u,p=pts[i];stone(a,cs[i%cs.length],p[0],p[1],p[2],r*1.15,r,r*1.05)}};
 const vein=(a,pts)=>lit(a,()=>{for(let i=1;i<pts.length;i++)S(a,i%2?F2:F1,pts[i-1],pts[i],.05)});
 const models={
  /* 1. riva: ciottoli bagnati, pietre lunari, linea di schiuma dove il mare comincia */
  edge(a){a(fhField(2.6,11,8,12,(u,v)=>{const s=2*v-1,x=(u-.4)/.6,r=Math.max(0,1-x*x-s*s*.9),h=.32*Math.pow(r,.8)-.08+.02*Math.sin(v*40);return[h,u>.86?FOAM:u>.7?SHR:Math.sin(u*25+v*31)>.6?MS4:WET]}),0xffffff,0,0,0,1,1,1);
   for(let k=0;k<5;k++)stone(a,k%2?MS2:MS3,.4+rr()*1.4,.08,-4.5+k*2.2+rr(),.3+rr()*.3,.18,.26+rr()*.2);lit(a,()=>{for(let k=0;k<3;k++)a('ico',F2,.9+rr(),.12,-3+k*3,.07,.07,.07)})},
  /* 2. scogli di pietra lunare fusa, con venature verde fluo */
  rocks(a){const x0=1.5;for(let k=0;k<7;k++){const t=k/7*PI*2,r=rr()*1.2;stone(a,[MS1,MS2,MS3][k%3],x0+Math.cos(t)*r,.2+rr()*.5,Math.sin(t)*r,.9+rr()*.9,.7+rr()*.8,.9+rr()*.7)}
   chain(a,[[x0,.6,0],[x0+.3,1.4,.2],[x0+.1,2.2,.5],[x0-.3,2.8,.4]],.6,.22,[MS1,MS2]);vein(a,[[x0-.5,.3,.6],[x0-.2,1,.5],[x0+.1,1.7,.7],[x0-.1,2.4,.6]]);lit(a,()=>a('ico',F3,x0-.32,2.95,.4,.16,.16,.16))},
  /* 3. arco organico che emerge dal mare, gocce di pietra appese, una luce fluo nel cuore */
  arch(a){const pts=[];for(let i=0;i<=12;i++){const t=i/12*PI;pts.push([2+Math.sin(t*2)*.3,Math.sin(t)*4.2-.3,-3.4+i/12*6.8])}chain(a,pts,.9,.7,[MS2,MS1,MS3]);
   for(let k=0;k<4;k++){const p=pts[3+k*2];stone(a,MS3,p[0],p[1]-.7,p[2],.24,.5,.24)}vein(a,pts.slice(2,11).map(p=>[p[0]-.5,p[1]-.3,p[2]]));lit(a,()=>a('oct',F3,2,1.9,0,.3,.6,.3));
   for(let k=0;k<3;k++)stone(a,MS4,1.2+rr(),.1,-3.6+k*3.6,.8,.4,.8)},
  /* 4. guglie lontane a spirale, cave come conchiglie, con occhi di luce */
  spire(a){for(let s=0;s<2;s++){const x0=2+s*3,z0=s?2:-1.5,h=8+s*3;const pts=[];for(let i=0;i<=10;i++){const u=i/10;pts.push([x0+Math.sin(u*7+s)*.6*(1-u),u*h,z0+Math.cos(u*7+s)*.6*(1-u)])}
   chain(a,pts,1.3,.25,[MS2,MS3,MS1]);lit(a,()=>{for(const u of[.35,.62])a('ico',F2,pts[Math.round(u*10)][0]-.55,u*h,pts[Math.round(u*10)][2],.14,.2,.14)})}},
  /* 5. isolette sospese (solo nell'Arcipelago): sasso lunare capovolto con radici che pendono */
  float(a){a('dode',MS2,1.5,0,0,1.6,.9,1.4);a('nvLow',MS1,1.5,.35,0,1.4,.4,1.2);for(let k=0;k<4;k++)S(a,MS3,[1.2+k*.2,-.3,-.4+k*.25],[1.1+k*.25,-1.1-rr()*.6,-.5+k*.3],.07);lit(a,()=>a('ico',F2,1.5,.62,0,.12,.12,.12))}
 };
 /* stella a quattro punte: raggi lunghissimi e sottili (punta = ottaedro allungato), nucleo caldo, in piano x-y (verso la camera) */
 const starM=(a,H,W,col,k)=>{const y0=H;for(const [sx,sy,rz] of[[.3*k,H*2,0],[.3*k,W*2,PI/2]])a('oct',col,0,y0,0,sx,sy,.08,0,0,rz);
  for(const [sx,sy,rz] of[[.55*k,H*.6,0],[.55*k,W*.6,PI/2]])a('oct',F2,0,y0,0,sx,sy,.12,0,0,rz);a('oct',F3,0,y0,0,.5,.5,.16,0,0,PI/4);a('ico',F3,0,y0,0,.3,.3,.3)};
 const stars={star:a=>starM(a,4,2.6,F1,1),starF:a=>starM(a,5.5,3.2,F1,1.6)};
 if(!FHB.mat)FHB.mat=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,roughness:.96,metalness:0});
 if(!UMB.gm)UMB.gm=new THREE.MeshBasicMaterial({color:0xffffff,vertexColors:true,opacity:.25,fog:false});
 if(!UMB.hm){UMB.hm=new THREE.MeshBasicMaterial({map:umHaloTex(),color:0x39ff6a,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,opacity:.5});UMB.hl=new THREE.PlaneGeometry(1,1)}
 const zone=WV.src?WVAR[4].indexOf(WV.src):-1;UMB.zone=zone;
 /* conteggi per zona: base, Riva cremisi, Campo delle croci, Cielo spezzato, Arcipelago sospeso (edge, rocks, arch, spire, float, star, starF) */
 const L=[[30,12,3,4,0,18,16],[30,12,3,4,0,18,16],[30,8,2,3,0,34,30],[30,10,3,6,0,16,14],[30,18,4,5,12,14,12]][zone+1]||[30,12,3,4,0,18,16];
 const lay=(id,build,its,mats)=>{if(!its.length)return;const geo=fhGeometry(id,build);for(const [g,m] of[[geo,mats[0]],[geo.userData.glow,mats[1]]]){if(!g)continue;bdLayer(g,m,its.length,i=>({...its[i]}),'=fh');BD[BD.length-1].m.userData.fh=1}};
 const wrap=z=>((z+154)%170+170)%170-154;
 /* mare: 10 piastrelle per lato ogni 17 m (vicino: 5,3..25,3; lontano: 25,3..69) */
 if(!GEO.umSea){const g=new THREE.PlaneGeometry(20,17.6,20,16);g.rotateX(-PI/2);g.translate(10,0,0);GEO.umSea=g;const f=new THREE.PlaneGeometry(44,17.6,10,8);f.rotateX(-PI/2);f.translate(22,0,0);GEO.umFar=f}
 for(const [g,x] of[[GEO.umSea,5.3],[GEO.umFar,25.2]]){const its=[];for(let i=0;i<20;i++){const side=i%2?1:-1;its.push({side,x,z:wrap(-154+(i>>1)*17),y:-.08,sx:1,sy:1,sz:1,ry:side<0?PI:0})}
  bdLayer(g,umSeaMat(),its.length,i=>({...its[i]}),'=fh');BD[BD.length-1].m.userData.fh=1}
 const fam=(k,n,lo,hi,s0,s1,rj,face)=>{const per=Math.ceil(n/2),its=[];for(let i=0;i<n;i++){const side=i%2?1:-1,j=i>>1,s=rnd(s0,s1);
  its.push({side,x:rnd(lo,hi),z:wrap(-154+(j+rnd(.1,.9))*170/per+(side>0?85/per:0)),y:k==='float'?rnd(1.6,3):0,sx:s,sy:s,sz:s,ry:face?rnd(-rj,rj):rnd(-rj,rj)+(side<0?PI:0),bob:k==='float'?.25:0})}return its};
 const keys=['edge','rocks','arch','spire','float'],bands={edge:[4.72,5.05,.85,1.2,.12],rocks:[6.5,13,.7,1.3,3],arch:[10,16,.9,1.2,.4],spire:[20,34,1,1.5,3],float:[8,14,.8,1.2,3]};
 keys.forEach((k,j)=>{const b=bands[k];lay('um_'+k,models[k],fam(k,L[j],...b),[FHB.mat,UMB.gm])});
 /* stelle: nucleo + alone con le stesse posizioni (bdUpd le fa scorrere insieme) */
 for(const [k,n,lo,hi,s0,s1] of[['star',L[5],6.2,14,.55,1.05],['starF',L[6],16,40,1.1,2]]){const its=fam(k,n,lo,hi,s0,s1,.25,1);
  bdLayer(fhGeometry('um_'+k,stars[k]),UMB.gm,its.length,i=>({...its[i],y:-.1}),'=fh');BD[BD.length-1].m.userData.fh=1;
  const H=k==='star'?4:5.5;bdLayer(UMB.hl,UMB.hm,its.length,i=>{const o=its[i];return{...o,y:(H-.1)*o.sy,sx:o.sx*7,sy:o.sy*H*2.6,sz:1}},'=fh');BD[BD.length-1].m.userData.fh=1}
 UMB.bt=rnd(3,7)}
/* barca di pietre lunari: scafo di pietre fuse con prua a ricciolo che sale, costole d'osso, albero di sassi con una vela-membrana, lanterna fluo a prua */
function umBoat(){if(UMB.boat)return UMB.boat;const {B,S,rr}=fhTools(53),PI=Math.PI,MS1=0xe4e0ea,MS2=0xbab4c6,MS3=0x8e889c,MS4=0x4e4860;
 const geo=fhGeometry('um_boat',a=>{const st=(c,x,y,z,sx,sy,sz)=>a(rr()<.5?'ico':'dode',c,x,y,z,sx,sy,sz,rr(),rr(),rr());
  for(let i=0;i<=10;i++){const u=i/10,z=-3+u*6,w=.9*Math.sin(Math.PI*Math.min(1,u*1.1+.05));st(i%2?MS2:MS1,0,.15+.1*Math.cos(u*PI*2),z,w*1.6+.2,.55,.75)}
  let p=[0,.4,-3];for(let i=1;i<=7;i++){const t=i/7,q=[0,.4+2.2*Math.sin(t*1.4),-3-1.1*Math.sin(t*2)+.4*t];S(a,i%2?MS1:MS2,p,q,.32-.03*i);p=q}a('ico',MS1,p[0],p[1],p[2],.3,.3,.3);
  p=[0,.4,3];for(let i=1;i<=4;i++){const t=i/4,q=[0,.4+1.1*t,3+.6*Math.sin(t*2.4)];S(a,MS2,p,q,.26-.04*i);p=q}
  for(let i=0;i<5;i++){const z=-1.8+i*.9;for(const s of[-1,1]){S(a,MS3,[s*.75,.35,z],[s*.95,1.05,z+.1],.09);S(a,MS3,[s*.95,1.05,z+.1],[s*.7,1.5,z+.2],.07)}}
  for(let i=0;i<6;i++)st(i%2?MS3:MS2,0,.7+i*.55,.3,.34-.03*i,.32,.34-.03*i);S(a,MS4,[0,3.9,.3],[0,1.3,2.3],.03);
  a('tri3',0xc8c0d4,0,2.3,1.05,1.3,2.6,.04,0,PI/2,-.35);a.G=1;a('ico',0xd6ffe0,0,2.45,-3.35,.2,.2,.2);a('oct',0x39ff6a,0,3.95,.3,.12,.28,.12);a.G=0;
  for(let k=0;k<4;k++)st(MS4,(rr()-.5)*.8,-.2,-2+k*1.3,.6,.3,.5)});
 const g=new THREE.Group(),m1=new THREE.Mesh(geo,FHB.mat),m2=new THREE.Mesh(geo.userData.glow,UMB.gm);g.add(m1,m2);g.visible=false;scene.add(g);
 const h=new THREE.Mesh(UMB.hl,UMB.hm);h.scale.set(2.2,2.2,1);h.position.set(0,2.45,-3.35);g.add(h);UMB.boat={g,on:0,z:0,x:0,v:0,s:1};return UMB.boat}
function umTick(dt,S){const on=PL===PLANETS[4];UMB.U.uT.value=T;if(!on){if(UMB.boat&&UMB.boat.g.visible)UMB.boat.g.visible=false;return}
 UMB.U.uO.value+=S*dt;if(UMB.gm)UMB.gm.color.setScalar(.86+.14*Math.sin(T*1.6));if(UMB.hm)UMB.hm.opacity=.42+.1*Math.sin(T*1.6);
 const b=umBoat();if(!b.on){UMB.bt-=dt;if(UMB.bt<=0&&state==='play'){const sd=Math.random()<.5?-1:1;b.on=1;b.x=sd*rnd(8.5,14);b.z=-150;b.v=rnd(2,4.5);b.s=rnd(.9,1.2);b.g.visible=true;b.g.scale.setScalar(b.s)}return}
 b.z+=(S-b.v)*dt;if(b.z>18){b.on=0;b.g.visible=false;UMB.bt=rnd(9,16);return}
 const zg=b.z-UMB.U.uO.value,h=umWave(b.x,zg,T),hf=umWave(b.x,zg-2.5,T),hs=umWave(b.x+1,zg,T);
 b.g.position.set(b.x+Math.sin(T*.3)*.4,h+.2,b.z);b.g.rotation.set((h-hf)*.45,Math.sin(T*.4)*.08,(hs-h)*.6);
 if(SV.fx&&Math.random()<dt*10)SG.add({x:b.x+rnd(-.5,.5),y:.05,z:b.z+3*b.s,vx:rnd(-.6,.6),vz:-b.v*.3,life:rnd(.8,1.3),s0:.35,s1:.9,c:CC(0xe8b8c0),k:.35,fade:1,scroll:1})}
function buildBorder(p){const bdL=(t,...a)=>bdLayer(...a,t);if(PP.mC){const xp=p.props==='cross'?FLUOPAL:OCEANPAL0;PP.mC.uniforms.op.value.forEach((c,i)=>c.setHex(xp[i]))}if(PYB.bk){for(const m of PYB.bk)scene.remove(m);PYB.bk=null;PYB.vol=null}for(const L of BD){scene.remove(L.m);if(L.m.userData.fh&&L.m.dispose)L.m.dispose()}BD.length=0;
 const dk=(c,f)=>new THREE.Color(c).multiplyScalar(f).getHex(),Z=()=>rnd(-154,16),pr=p.props,BM=c=>new THREE.MeshBasicMaterial({color:c});
 const spots=(n,x0,x1)=>Array.from({length:n},(_,i)=>({side:i%2?1:-1,x:rnd(x0,x1),z:Z(),s:rnd(.8,1.25),r:rnd(0,6)}));
 const posts=n=>{n=Math.round(n/2)*2;const gap=336/Math.max(n,2);return Array.from({length:n},(_,i)=>({side:i%2?1:-1,x:5.05,z:-154+Math.floor(i/2)*gap+(i%2)*gap/2}))};
 if(pr==='rock'){fhBorder(p)}
 else if(pr==='ice'){nvBorder(p)}
 else if(pr==='tree'){vrBorder(p)}
 else if(pr==='lava'){pyBorder(p)}
 else{umBorder(p)}
 bdUpd(0)}
/* ================= VARIANTI DEL MONDO: a ogni giro il pianeta cambia zona =================
 Ogni variante e' coerente col bioma: densita' dei dettagli di bordo (bd per tag), altezze (h), tipi di sfondo (mix),
 densita'/scala/distanza dello sfondo (pk/ps/px), meteo (amb, wx), nebbia, luce e motivo del terreno (g).
 Sopra la variante si aggiunge un'atmosfera casuale: posizione del sole, astro e anello in cielo, leggera tinta. */
const WV0={n:'',bd:{},h:{},pk:1,ps:[.8,2.6],px:[6,26],mix:null,amb:1,wx:1,fog:[40,112],hemi:1,sun:1,g:{f:.4,pat:null}};
let WV=WV0;const wvLast=[-1,-1,-1,-1,-1];
const WVAR=[
 [{n:'Dune di ruggine',bd:{dune:2.4,scrap:.4,far:.6},mix:{rock:1,dune:1.5},g:{pat:'dunes'},hemi:1.04},
  {n:'Canyon rosso',bd:{far:2.2,fine:1.3,scrap:.5},h:{far:1.7},ps:[1.4,3.4],px:[6.5,18],pk:1.3,fog:[30,96],sun:.9,g:{pat:'cracks',f:.36}},
  {n:'Cimitero di rottami',bd:{scrap:2.6,post:1.5,plate:2},mix:{rock:1,wreck:1.2},g:{pat:'patches'}},
  {n:'Tempesta di sabbia',bd:{far:.5,dune:1.4},pk:.7,amb:3,wx:2.5,fog:[22,74],hemi:.86,sun:.72,g:{pat:'dunes',f:.44}}],
 [{n:'Distese di brina',g:{pat:'patches'}},
  {n:'Bufera',bd:{dune:1.8,far:.6},pk:.8,amb:3.2,wx:2.6,fog:[22,76],hemi:.9,sun:.7,g:{pat:'patches',f:.44}},
  {n:'Ghiacciaio',bd:{far:2.4,patch:2.6,mid:1.6},h:{far:1.6},mix:{ice:1,berg:1.2},hemi:1.05,g:{pat:'icecrack'}},
  {n:'Bosco di ghiaccioli',bd:{fine:2.2,mid:1.4},pk:1.5,px:[6,18],g:{pat:'icecrack',f:.38}}],
 [{n:'Sottobosco',mix:{tree:1,fern:1.1,palm:.5},g:{pat:'patches'}},
  {n:'Giungla profonda',bd:{acc:2.4,far:2.6,float:2.2,fine:.8},h:{far:1.25},mix:{tree:1.3,fern:1,palm:.3},pk:1.4,amb:1.6,hemi:.92,g:{pat:'patches',f:.37}},
  {n:'Palude acida',bd:{patch:3,root:2,leaf:1.5,fine:.6},mix:{palm:1,fern:.8,tree:.4},pk:.8,amb:1.8,wx:1.6,fog:[30,92],hemi:.92,g:{pat:'veins'}},
  {n:'Foresta fitta',bd:{fine:1.4,root:1.6},mix:{tree:1.4,fern:.7,palm:.3},pk:1.8,ps:[1.2,3],px:[6,17],hemi:.9,sun:.85,g:{pat:'speck',f:.36}}],
 [{n:'Campi di basalto',g:{pat:'cracks'}},
  {n:'Fiumi di lava',bd:{pool:2.6,patch:2.6,far:.7},hemi:1.08,g:{pat:'lava'}},
  {n:'Bocche vulcaniche',bd:{acc:3,mid:1.4},amb:2.2,wx:2.4,fog:[30,90],g:{pat:'cracks',f:.36}},
  {n:'Colonnato nero',bd:{far:2.2},h:{far:1.6},mix:{lava:.8,column:1.4},ps:[1,2.8],px:[6,18],g:{pat:'patches'}}],
 [{n:'Riva cremisi',mix:{cross:1,orb:.12},g:{pat:'veins'},fil:10},
  {n:'Campo delle croci',bd:{fine:2.2,far:2.2,spark:1.4},h:{far:1.3},mix:{cross:1.6,orb:.1},pk:1.4,g:{pat:'veins',f:.4},fil:8},
  {n:'Cielo spezzato',bd:{patch:2.4,spark:2.4},amb:1.8,wx:1.8,hemi:.88,mix:{cross:.8,orb:.25},g:{pat:'veins'},fil:18},
  {n:'Arcipelago sospeso',bd:{float:3.2,spark:1.6},h:{float:1.4},mix:{cross:.7,float:1},g:{pat:'speck'},fil:8}]];
function worldRoll(i){const L=WVAR[i];let k;do k=rint(0,L.length-1);while(L.length>1&&k===wvLast[i]);wvLast[i]=k;const v=L[k];WV={...WV0,...v,g:{...WV0.g,...(v.g||{})},rnd:1,src:v}}
/* nome della zona nella lingua attuale; wvKey = nome italiano (chiave delle battute di Zarko) */
const wvName=()=>WV.src?WV.src.n:WV.n,wvKey=()=>WV.src?(WV.src.__it&&WV.src.__it.n!=null?WV.src.__it.n:WV.src.n):WV.n;
/* terreno: tinta base, rumore e motivo della variante, poi le corsie */
function drawGround(){const g=gc.getContext('2d'),G=WV.g,lc=new THREE.Color(PL.lane),la=a=>`rgba(${lc.r*255|0},${lc.g*255|0},${lc.b*255|0},${a})`,bw=a=>`rgba(${Math.random()<.5?'0,0,0':'255,255,255'},${a})`;
 g.fillStyle=hex(new THREE.Color(PL.ground).multiplyScalar(G.f).getHex());g.fillRect(0,0,256,256);
 for(let k=0;k<260;k++){g.fillStyle=Math.random()<.5?`rgba(0,0,0,${rnd(.03,.08)})`:`rgba(255,255,255,${rnd(.02,.05)})`;g.fillRect(rnd(0,256),rnd(0,256),rnd(1,5),rnd(1,4))}
 const crack=(n,col,w)=>{for(let k=0;k<n;k++){g.strokeStyle=col();g.lineWidth=w();g.beginPath();let x=rnd(0,256),y=rnd(0,256),a=rnd(0,6);g.moveTo(x,y);for(let j=0;j<rint(3,6);j++){a+=rnd(-.9,.9);x+=Math.cos(a)*rnd(8,22);y+=Math.sin(a)*rnd(8,22);g.lineTo(x,y)}g.stroke()}};
 const P=G.pat;g.lineCap='round';
 if(P==='dunes')for(let y=rnd(0,8);y<256;y+=rnd(9,16)){g.strokeStyle=bw(rnd(.04,.07));g.lineWidth=rnd(2,5);g.beginPath();const ph=rnd(0,6);for(let x=0;x<=256;x+=8)g.lineTo(x,y+Math.sin(x/40+ph)*4);g.stroke()}
 else if(P==='cracks')crack(16,()=>`rgba(0,0,0,${rnd(.12,.2)})`,()=>rnd(1,2.2));
 else if(P==='lava'){crack(12,()=>'rgba(0,0,0,.3)',()=>4);crack(12,()=>la(rnd(.3,.45)),()=>rnd(1.2,2))}
 else if(P==='icecrack')for(let k=0;k<12;k++){g.strokeStyle=`rgba(255,255,255,${rnd(.08,.14)})`;g.lineWidth=1;g.beginPath();const x=rnd(0,256),y=rnd(0,256),a=rnd(0,6),l=rnd(30,90);g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}
 else if(P==='patches')for(let k=0;k<18;k++){g.fillStyle=bw(rnd(.04,.07));g.beginPath();g.ellipse(rnd(0,256),rnd(0,256),rnd(10,30),rnd(8,22),rnd(0,3),0,7);g.fill()}
 else if(P==='veins')crack(14,()=>la(rnd(.12,.2)),()=>rnd(1,2.5));
 else if(P==='speck')for(let k=0;k<300;k++){g.fillStyle=la(rnd(.06,.14));g.fillRect(rnd(0,256),rnd(0,256),2,2)}
 g.fillStyle=hex(PL.lane);
 for(let k=1;k<5;k++){const x=k*256/5;for(let y=0;y<256;y+=32)g.fillRect(x-2,y,4,16)}
 g.fillRect(0,0,7,256);g.fillRect(249,0,7,256);
 gtex.needsUpdate=true}
/* applica la variante corrente: terreno, sfondo, bordi, nebbia, luci e cielo */
function worldApply(i){const r=WV.rnd,j=(a,b)=>r?rnd(a,b):(a+b)/2;
 drawGround();buildProps(PL);buildBorder(PL);skyFil(i===4?(WV.fil||10):0);
 scene.fog.near=WV.fog[0];scene.fog.far=WV.fog[1];
 const dark=i>=3;hemiBase=(dark?.55:.62)*WV.hemi*j(.93,1.07);hemi.intensity=hemiBase;sun.intensity=(dark?1.4:1.6)*WV.sun*j(.92,1.06);
 if(r)sun.position.set(rnd(-6,9),rnd(12,16),rnd(4.5,9));else sun.position.set(6,14,7);
 PP.tb.setRGB(...[[1.02,1,.97],[.97,1,1.04],[.98,1.03,.97],[1.05,.97,.95],[1,.96,1.06]][i]);if(r)PP.tb.multiply(new THREE.Color(rnd(.98,1.02),rnd(.98,1.02),rnd(.98,1.02)));
 if(r){skyOrb.position.set(rnd(-80,80),rnd(22,46),rnd(-215,-185));skyOrb.scale.setScalar(rnd(30,58));skyRing.visible=Math.random()<.6;skyRing.rotation.set(rnd(.9,1.5),rnd(-.5,.5),rnd(-.4,.4))}
 else{skyOrb.position.set(-40,34,-200);skyOrb.scale.setScalar(44);skyRing.visible=true;skyRing.rotation.set(1.2,.3,.2)}
 skyRing.position.copy(skyOrb.position);heroEnvSoon()}
let curPal=null,hemiBase=.45,PL=PLANETS[0],groundTint=new THREE.Color(0xffffff),groundTintGoal=new THREE.Color(0xffffff);

/* ================= RESA DEL PROTAGONISTA =================
 Solo sui materiali del rover e dell'arma montata (pochi pixel a schermo, costo trascurabile):
 - mappa d'ambiente per pianeta (PMREM di una cupola procedurale: cielo, orizzonte luminoso, suolo, riflesso del sole e
   striscia al neon del colore delle corsie), rifatta a ogni zona: le superfici lucide riflettono il mondo in cui corri;
 - luce di contorno (fresnel) del colore del pianeta, che stacca la sagoma dallo sfondo;
 - finiture per ruolo: vernice satinata, accenti lucidi, metallo scuro riflettente.
 Nessuna luce in piu' nella scena e nessun passaggio di rendering aggiuntivo per fotogramma. */
const HNG={ok:false,on:false,t:0,envK:.42};/* hangar della home: vedi hgBuild */
const HERO={k:1,bodyK:1,env:null,rt:null,pm:null,mats:new Set(),U:{uRimCol:{value:new THREE.Color(0x37e0ff)},uRimK:{value:.4},uRimP:{value:2.6}}};
function heroRim(sh){sh.uniforms.uRimCol=HERO.U.uRimCol;sh.uniforms.uRimK=HERO.U.uRimK;sh.uniforms.uRimP=HERO.U.uRimP;
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uRimCol;uniform float uRimK,uRimP;')
  .replace('#include <output_fragment>','{float fr=pow(1.-saturate(dot(geometry.normal,geometry.viewDir)),uRimP);outgoingLight+=uRimCol*fr*uRimK;}\n#include <output_fragment>')}
const HERO_ROLE={body:[.42,.18,.85],acc:[.34,.3,1],dark:[.3,.72,1.15],other:[null,null,.8]};
function heroMat(m,role){if(!m||!m.isMeshStandardMaterial||m.transparent||m.map||HERO.mats.has(m))return m;
 const r=HERO_ROLE[role||'other'];if(r[0]!=null){m.roughness=r[0];m.metalness=r[1]}else{m.roughness=Math.max(.28,m.roughness*.8);m.metalness=Math.max(m.metalness,.2)}
 m.envMap=HERO.env;m.userData.envBase=r[2];m.envMapIntensity=r[2]*HERO.k;m.onBeforeCompile=heroRim;m.customProgramCacheKey=()=>'heroRim';m.userData.hero=1;m.needsUpdate=true;HERO.mats.add(m);return m}
/* applica la resa a tutto un modello: i materiali condivisi (cache MS) vengono clonati per non toccare il resto del mondo */
function heroize(root){const shared=new Set(Object.values(MC)),cl=new Map();root.traverse(o=>{if(!o.isMesh||!o.material||Array.isArray(o.material))return;let m=o.material;if(!m.isMeshStandardMaterial||m.transparent||m.map)return;
 if(shared.has(m)){let c=cl.get(m);if(!c){c=m.clone();cl.set(m,c)}o.material=m=c}heroMat(m,'other')});return root}
/* al primo avvio la mappa d'ambiente si calcola dopo i primi fotogrammi, cosi' il caricamento non aspetta */
function heroEnvSoon(){if(HERO.ready)return heroEnv();clearTimeout(HERO.to);HERO.to=setTimeout(()=>{HERO.ready=true;heroEnv()},(window.requestIdleCallback?0:0)+250)}
function heroEnv(){try{if(!HERO.pm){HERO.pm=new THREE.PMREMGenerator(renderer)}
 const sc=new THREE.Scene(),sd=sun.position.clone().sub(sun.target.position).normalize(),lc=new THREE.Color(PL.lane);
 const mat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{sky:{value:new THREE.Color(PL.sky)},hor:{value:new THREE.Color(PL.fog).lerp(new THREE.Color(0xffffff),.25)},gr:{value:new THREE.Color(PL.ground).multiplyScalar(.55)},sd:{value:sd},sc:{value:sun.color.clone().multiplyScalar(sun.intensity*2.2)},ln:{value:lc.multiplyScalar(1.6)}},
  vertexShader:'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 sky,hor,gr,sd,sc,ln;varying vec3 vD;void main(){vec3 d=normalize(vD);float h=d.y;vec3 c=h>0.?mix(hor,sky,smoothstep(0.,.55,h)):mix(hor,gr,smoothstep(0.,-.25,h));c+=ln*smoothstep(.06,0.,abs(h+.02))*.6;float s=max(dot(d,sd),0.);c+=sc*(pow(s,180.)*1.+pow(s,12.)*.08);gl_FragColor=linearToOutputTexel(vec4(c,1.));}'});/* codifica del bersaglio PMREM (RGBE) */
 sc.add(new THREE.Mesh(new THREE.SphereGeometry(10,32,16),mat));
 const rt=HERO.pm.fromScene(sc,.02,.1,50);if(HERO.rt)HERO.rt.dispose();HERO.rt=rt;HERO.env=rt.texture;mat.dispose();
 /* pianeti luminosi: riflessi e contorno piu' tenui e carrozzeria un filo piu' scura, cosi' le superfici non bruciano nel bianco e resta la forma */
 const lu=c=>{const k=new THREE.Color(c);return k.r*.3+k.g*.59+k.b*.11},L=lu(PL.sky)*.5+lu(PL.ground)*.5;HERO.k=clamp(.32/Math.max(L,.05),.38,1);HERO.bodyK=[1,.78,.92,1,1][SV.planet]||1;/* scelto con screenshot: su Ferrox un grigio scurito finirebbe sul rosa della palette */
 for(const m of HERO.mats){if(!m.envMap)m.needsUpdate=true;m.envMap=HERO.env;m.envMapIntensity=(m.userData.envBase||1)*HERO.k}for(const b of BT.bk.values())if(b.mat.userData.hero){if(!b.mat.envMap)b.mat.needsUpdate=true;b.mat.envMap=HERO.env;b.mat.envMapIntensity=(b.mat.userData.envBase||1)*HERO.k}
 HERO.U.uRimCol.value.setHex(PL.orb).lerp(new THREE.Color(0xffffff),.3);HERO.U.uRimK.value=L>.55?.16:L>.35?.26:.5;if(typeof applyLook==='function'&&R.mB)applyLook();if(HNG.on)hgEnv(true)}catch(e){HERO.env=null}}
function applyPlanet(i){
 PL=PLANETS[i];const dk=(c,f)=>new THREE.Color(c).multiplyScalar(f).getHex();
 edgeMat.color.setHex(dk(PL.edge,.3));railMat.color.setHex(PL.lane);if(i>=2)railMat.color.multiplyScalar(HG*.85);if(SND.ready)SND.ambience(PL.amb);
 scene.background=new THREE.Color(0x000000);scene.fog=new THREE.Fog(0x000000,40,112);setPal(PL.pal);curPal=PL.pal;hemi.color.setHex(PL.sky);rim.color.setHex(PL.pal[10]);tkPlanet(i);
 skyOrb.material.color.setHex(PL.orb);skyRing.material.color.setHex(PL.lane);
 const dark=i>=3;hemi.groundColor.setHex(PL.edge);sun.color.setHex(dark?0xffd0b0:0xfff2e0);
 worldApply(i);FXG.clear();SG.clear();FXS.clear();FXD.clear();
}

/* ================= CINGOLI ================= */
function makeTread(par,x,mat,o){
 o=o||{};const L=o.L||1,r=o.r||.2,y0=o.y||.22,w=o.w||.34,n=o.n||16,PP=2*L+2*Math.PI*r,lz=PP/n*.62;
 /* tacchetti istanziati: 1 draw call per cingolo (piu' 1 per le costole) invece di 2 per ogni tacchetto */
 const im=new THREE.InstancedMesh(GEO.box,mat,n);im.frustumCulled=false;par.add(im);
 let gi=null;if(o.grouser){gi=new THREE.InstancedMesh(GEO.box,o.grouser,n);gi.frustumCulled=false;par.add(gi)}
 const GLm=new THREE.Matrix4().compose(new V3(0,.85,0),new THREE.Quaternion(),new V3(.42,.9,.5)),TM=new THREE.Matrix4(),dm=new THREE.Object3D();
 const hubs=[];if(o.hub)for(const z of[-L/2,0,L/2]){const h=new THREE.Group();h.position.set(x+(o.side||1)*(w/2+.02),y0,z);const c=P('cyl',o.hub,r*1.55,.05,r*1.55,0,0,0,h);c.rotation.z=Math.PI/2;P('box',o.spoke||mat,.06,r*1.5,.06,.02*(o.side||1),0,0,h);par.add(h);hubs.push(h)}
 const t={lugs:[im],hubs,off:0,upd(d){this.off=((this.off+d)%PP+PP)%PP;
  for(let i=0;i<n;i++){let s=(i*PP/n+this.off)%PP,yy,zz,th;
   if(s<L){zz=-L/2+s;yy=y0-r;th=-Math.PI/2}
   else if((s-=L)<Math.PI*r){th=-Math.PI/2+s/r;zz=L/2+r*Math.cos(th);yy=y0+r*Math.sin(th)}
   else if((s-=Math.PI*r)<L){zz=L/2-s;yy=y0+r;th=Math.PI/2}
   else{s-=L;th=Math.PI/2+s/r;zz=-L/2+r*Math.cos(th);yy=y0+r*Math.sin(th)}
   dm.position.set(x,yy,zz);dm.rotation.set(Math.PI/2-th,0,0);dm.scale.set(w,.06,lz);dm.updateMatrix();im.setMatrixAt(i,dm.matrix);if(gi){TM.multiplyMatrices(dm.matrix,GLm);gi.setMatrixAt(i,TM)}}
  im.instanceMatrix.needsUpdate=true;if(gi)gi.instanceMatrix.needsUpdate=true;
  for(const h of hubs)h.rotation.x-=d/r}};
 t.upd(0);return t;
}

/* ================= ROBOT ================= */
const R={g:new THREE.Group(),ch:new THREE.Group(),head:new THREE.Group(),gun:new THREE.Group(),bar:new THREE.Group(),x:0,tx:0,vx:0,ry:0,y:0,hop:0,
 fenders:[],strips:[],sh:[],treads:[],rc:{x:0,v:0},hl:{x:0,v:0},an:{x:0,v:0},anx:{x:0,v:0},roll:{x:0,v:0},pitch:{x:0,v:0},hit:0,rev:0,look:0,lastS:0,exT:0,dT:0};
{
 const g=R.g;R.mB=M(0x9aa3ab);R.mA=M(0xf2c230);R.mD=M(0x2b2f36);R.mL=M(0x1c1f25);R.mG=new THREE.MeshBasicMaterial({color:0x37e0ff});R.mV=new THREE.MeshBasicMaterial({color:0x26313d});
 for(const s of[-1,1]){
  P('box',R.mD,.26,.3,.98,s*.52,.22,0,g);
  R.treads.push(makeTread(g,s*.52,R.mL,{L:1,r:.2,y:.22,w:.36,n:18,hub:R.mA,spoke:R.mD,side:s,grouser:R.mD}));
  R.fenders.push(P('box',R.mB,.44,.1,1.46,s*.52,.5,0,g),P('box',R.mB,.06,.22,1.3,s*.76,.4,0,g));
  R.strips.push(P('box',R.mG,.04,.05,1.24,s*.8,.47,0,g));
 }
 g.add(R.ch);
 P('box',R.mB,.8,.48,.82,0,.66,0,R.ch);
 P('box',R.mD,.84,.08,.86,0,.44,0,R.ch);
 P('box',R.mA,.5,.2,.04,0,.68,-.42,R.ch);
 for(const s of[-1,1])R.sh.push(P('box',R.mA,.24,.2,.52,s*.5,.9,.02,R.ch));
 R.strips.push(P('box',R.mG,.82,.04,.04,0,.46,-.43,R.ch));
 R.exh=new V3(.26,1.22,.36);
 R.head.position.set(0,.86,.02);R.ch.add(R.head);
 P('box',R.mB,.58,.38,.52,0,.22,0,R.head);P('box',R.mD,.6,.06,.54,0,.03,0,R.head);
 R.visor=P('box',R.mV,.48,.11,.05,0,.25,-.27,R.head);
 R.scan=P('box',new THREE.MeshBasicMaterial({color:0x9aa8b4,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}),.07,.09,.03,0,.25,-.29,R.head);
 /* niente luci ai lati del visore: lo sguardo resta pulito con ogni armatura */
 R.ant=new THREE.Group();P('cyl',R.mD,.035,.45,.035,0,.22,0,R.ant);R.antTip=P('sph',R.mG,.1,.1,.1,0,.46,0,R.ant);R.ant.position.set(.2,.41,.12);R.head.add(R.ant);
 R.gun.position.set(0,.7,-.36);R.ch.add(R.gun);
 P('box',R.mD,.3,.26,.26,0,0,0,R.gun);
 R.gun.add(R.bar);
 R.muzZ=-.7;R.wcache={};R.wpop=1;R.wk=1;
 R.pad=new THREE.Group();R.pad.position.set(-.2,.93,.3);P('box',R.mD,.32,.06,.3,0,0,0,R.pad);P('box',ADDM(0x7dffb0),.24,.02,.22,0,.04,0,R.pad);R.ch.add(R.pad);R.pad.visible=false;
 R.shield=new THREE.Mesh(GEO.ico,new THREE.MeshBasicMaterial({color:0xffd76a,transparent:true,opacity:.22,depthWrite:false,blending:THREE.AdditiveBlending,wireframe:true}));R.shield.scale.setScalar(2.2);R.shield.position.y=.7;R.shield.visible=false;g.add(R.shield);
 /* carattere: dettagli sobri nei colori della carrozzeria, lontani dall'arma (l'occhio deve restare sull'arma) */
 {const ch=R.ch,hd=R.head,lamp=new THREE.MeshBasicMaterial({color:0xfff0c8}),tail=new THREE.MeshBasicMaterial({color:0xb86a00});
  P('box',R.mD,.92,.08,.08,0,.5,-.47,ch);for(const s of[-1,1]){P('box',R.mD,.14,.1,.04,s*.32,.57,-.43,ch);P('box',lamp,.09,.05,.02,s*.32,.57,-.45,ch)}
  for(const s of[-1,1])for(let i=0;i<3;i++)P('box',R.mD,.02,.06,.16,s*.405,.74-i*.09,-.12,ch);
  P('box',R.mD,.82,.02,.02,0,.9,-.4,ch);P('box',R.mD,.82,.02,.02,0,.9,.4,ch);
  P('box',R.mD,.42,.2,.12,0,.66,.46,ch);P('box',R.mA,.1,.05,.02,0,.7,.525,ch);for(const s of[-1,1])P('box',tail,.08,.05,.02,s*.33,.6,.415,ch);
  P('box',R.mD,.54,.04,.08,0,.34,-.27,hd);
  for(const s of[-1,1]){const e=P('cyl',R.mD,.14,.08,.14,s*.31,.22,.04,hd);e.rotation.z=Math.PI/2;const c=P('cyl',R.mA,.08,.02,.08,s*.355,.22,.04,hd);c.rotation.z=Math.PI/2}
  P('box',R.mB,.28,.03,.22,.06,.425,.08,hd);P('box',R.mD,.12,.025,.03,.06,.45,.0,hd);
  R.ant2=[P('cyl',R.mD,.03,.18,.03,-.2,.5,.16,hd),P('sph',R.mA,.05,.05,.05,-.2,.6,.16,hd)];
  /* segno distintivo di ogni armatura */
  const S=R.sig={};const add=(k,o)=>{(S[k]=S[k]||[]).push(o);return o};
  {const w=new THREE.Group();w.position.set(0,.74,.56);ch.add(w);P('tor',R.mD,.34,.34,.9,0,0,0,w);P('cyl',R.mA,.1,.04,.1,0,0,0,w).rotation.x=Math.PI/2;add('telaio',w)}
  /* le armature hanno ora un kit completo: armorKit() */
 }
 R.kits={};for(const id of AORDER)if(id!=='telaio')R.kits[id]=armorKit(id,{g,ch:R.ch,hd:R.head},{B:R.mB,A:R.mA,G:R.mG,D:R.mD},true);
 heroMat(R.mB,'body');heroMat(R.mA,'acc');heroMat(R.mD,'dark');heroMat(R.mL,'dark');heroize(g);
 castAll(g);R.shield.castShadow=false;pruneShadows(g,.22);btReg(g);scene.add(g);
}

/* ================= KIT 3D DELLE ARMATURE =================
 Ogni armatura aggiunge pezzi propri al rover, a livelli: 0 (acquisto), 1, 2, 3 (forma completa con elemento animato).
 Anchor del rover: parafanghi y .55 x +-.52 z +-.73 (su g); scocca x +-.4 y .42-.90 z +-.41 (su ch); testa top y .41 (su hd).
 Il centro-fronte della scocca resta libero: li' c'e' l'arma. Materiali: B carrozzeria, A accento, G bagliore, D scuro. */
function armorKit(id,Pa,m,live){const K={parts:[],anim:null},g=Pa.g,ch=Pa.ch,hd=Pa.hd,B=m.B,A=m.A,G=m.G,D=m.D;
 const L=(o,lv)=>{o.userData.alv=lv;K.parts.push(o);return o},grp=(par,x,y,z,lv)=>{const o=new THREE.Group();o.position.set(x,y,z);par.add(o);return L(o,lv)};
 const tmp=new V3(),emit=(o,col,vy,n,sz)=>{if(!live||!R.g.visible)return;for(let i=0;i<n;i++){o.getWorldPosition(tmp);FXG.add({x:tmp.x+rnd(-.05,.05),y:tmp.y,z:tmp.z+rnd(-.05,.05),vx:rnd(-.2,.2),vy:vy*rnd(.7,1.3),vz:rnd(-.2,.2)+.4,drag:1.2,life:rnd(.5,.9),s0:sz,s1:0,c:CC(col),scroll:state==='play'?1:0})}};
 if(id==='rottame'){const scrap=MS(0x4a4540),cu=M(0xd0782c),yl=M(0xf2c230);
  const haz=(par,x,y,z,w,n,lv,rx)=>{for(let i=0;i<n;i++){const t=L(P('box',i%2?D:yl,w,.075,.075,x,y,z-(n-1)*.04+i*.08,par),lv);t.rotation.x=rx||.6}};
  for(const s of[-1,1]){
   /* L0: lamiere spaiate saldate sui parafanghi, piu' larghe del parafango, con file di rivetti */
   const a=L(P('box',A,.36,.07,.62,s*.5,.6,-.4,g),0);a.rotation.set(.05,.08*s,.07*s);
   const b=L(P('box',scrap,.32,.06,.56,s*.56,.595,.34,g),0);b.rotation.set(-.04,-.1*s,-.05*s);
   for(let i=0;i<4;i++){L(P('sph',D,.045,.035,.045,s*.36,.64,-.64+i*.15,g),0);L(P('sph',D,.045,.035,.045,s*.69,.64,.12+i*.14,g),0)}}
  /* L0: rostro spazzaneve frontale basso, sotto l'arma, a strisce di pericolo */
  {const r=L(P('box',A,.78,.2,.08,0,.3,-.84,g),0);r.rotation.x=.55;haz(g,0,.3,-.89,.8,0,0);for(let i=0;i<5;i++){const t=L(P('box',i%2?D:yl,.12,.18,.02,-.32+i*.16,.3,-.885,g),0);t.rotation.x=.55}}
  for(const s of[-1,1]){
   /* L1: lastre laterali spesse e marmitte verticali sul retro */
   const sp=L(P('box',scrap,.06,.38,.72,s*.43,.68,.03,ch),1);sp.rotation.z=s*.06;L(P('box',D,.07,.05,.74,s*.45,.85,.03,ch),1);haz(ch,s*.46,.55,.03,.07,6,1,.6);
   L(P('cyl',D,.1,.6,.1,s*.33,1.0,.44,ch),1);L(P('cyl',scrap,.13,.05,.13,s*.33,1.31,.44,ch),1);L(P('box',D,.06,.06,.16,s*.33,.74,.48,ch),1)}
  /* L2: elettrocalamita coricata sul retro (asse x) con avvolgimenti di rame, su due staffe */
  const coil=grp(ch,0,1.02,.3,2);P('cyl',D,.26,.72,.26,0,0,0,coil).rotation.z=Math.PI/2;
  for(let i=0;i<6;i++)P('cyl',cu,.32,.075,.32,-.25+i*.1,0,0,coil).rotation.z=Math.PI/2;for(const x of[-.37,.37])P('cyl',D,.36,.05,.36,x,0,0,coil).rotation.z=Math.PI/2;
  for(const x of[-.26,.26])L(P('box',D,.07,.16,.14,x,.92,.3,ch),2);
  /* L3: poli accesi, anello di campo che scorre lungo la bobina, faro a gabbia sulla testa */
  const core=[-.4,.4].map(x=>{const c=L(P('cyl',G,.24,.02,.24,x,0,0,coil),3);c.rotation.z=Math.PI/2;return c});const ring=L(P('tor',G,.44,.44,.5,0,0,0,coil),3);ring.rotation.y=Math.PI/2;
  const cage=grp(hd,.13,.47,.02,3);P('box',D,.17,.1,.13,0,0,0,cage);P('box',G,.12,.06,.02,0,0,-.07,cage);for(const x of[-.05,0,.05])P('box',D,.014,.08,.014,x,0,-.08,cage);
  K.anim=(dt,lv)=>{if(lv<3)return;coil.rotation.x+=dt*1.2;const k=1+.12*Math.sin(T*5);ring.scale.set(.44*k,.44*k,.5);ring.position.x=Math.sin(T*1.7)*.24;if(Math.random()<dt*2.5)emit(pick(core),0xffb347,.6,1,.05)}}
 else if(id==='brina'){
  /* RIFRATTORE BOREALE: mezzo di soccorso degli osservatori di Nivalis. Imbottiture trapuntate contro il gelo, ramponi, fari da bufera,
     cannocchiali sui fianchi con lenti esagonali, coperta termica, astrolabio sulla testa e, al Lv.3, il prisma d'aurora sopra il muso (R.wardO):
     sei sfaccettature che si accendono una alla volta mentre si ricarica (R.ward 0..1) e si frantumano quando parano un colpo (R.wardBrk) */
  if(!GEO.torT)GEO.torT=new THREE.TorusGeometry(.5,.018,5,40);
  if(!GEO.tri3)GEO.tri3=new THREE.ConeGeometry(.5,1,3);
  const wht=M(0xeef4fb,{roughness:.7,metalness:.05}),quilt=M(0xc9d9ec,{roughness:.9,metalness:0}),ice=M(0xd6f3ff,{roughness:.25,metalness:.1}),navy=A,lens=G;
  for(const s of[-1,1]){
   /* L0: imbottiture trapuntate sui parafanghi con cuciture blu, bordo smaltato, ramponi da ghiaccio */
   for(let i=0;i<4;i++){const z=-.51+i*.34;L(P('sph',quilt,.3,.1,.31,s*.55,.6,z,g),0);if(i)L(P('box',navy,.3,.02,.025,s*.55,.63,z-.17,g),0)}
   L(P('box',wht,.06,.16,1.34,s*.79,.52,0,g),0);L(P('box',navy,.07,.03,1.34,s*.8,.61,0,g),0);
   for(let i=0;i<7;i++){const c=L(P('cone',D,.05,.11,.05,s*.84,.42,-.57+i*.19,g),0);c.rotation.z=-s*2.4}
   /* L0: fari da bufera bassi sul muso, ai lati dell'arma, con visiera */
   const hb=L(P('cyl',D,.17,.1,.17,s*.42,.47,-.76,g),0);hb.rotation.x=Math.PI/2;L(P('cyl',lens,.12,.02,.12,s*.42,.47,-.815,g),0).rotation.x=Math.PI/2;L(P('box',navy,.2,.03,.1,s*.42,.57,-.74,g),0);
   /* L1: cannocchiale sul fianco con anelli e lente esagonale; staffa */
   const sc=grp(ch,s*.5,.83,.02,1);P('cyl',wht,.17,.56,.17,0,0,0,sc).rotation.x=Math.PI/2;for(const z of[-.2,.16])P('cyl',navy,.2,.05,.2,0,0,z,sc).rotation.x=Math.PI/2;
   P('cyl6',D,.22,.06,.22,0,0,-.3,sc).rotation.x=Math.PI/2;P('cyl6',lens,.16,.02,.16,0,0,-.335,sc).rotation.x=Math.PI/2;P('box',D,.08,.1,.12,-s*.08,-.1,0,sc)}
  /* L1: coperta termica arrotolata sul retro con due cinghie */
  const roll=L(P('cyl',quilt,.26,.62,.26,0,.66,.53,ch),1);roll.rotation.z=Math.PI/2;for(const x of[-.18,.18])L(P('cyl',navy,.28,.04,.28,x,.66,.53,ch),1).rotation.z=Math.PI/2;
  /* L2: astrolabio sulla testa (due anelli che girano attorno a una gemma) e fascia blu sopra il visore */
  const astro=grp(hd,0,.66,.08,2);P('cyl',D,.06,.14,.06,0,-.2,0,astro);P('torT',navy,.74,.74,.74,0,0,0,astro);const ar2=new THREE.Group();astro.add(ar2);P('torT',wht,.58,.58,.58,0,0,0,ar2).rotation.y=Math.PI/2;P('oct',lens,.1,.14,.1,0,0,0,astro);
  L(P('box',navy,.6,.04,.07,0,.37,-.27,hd),2);
  /* L3: prisma d'aurora: cornice esagonale, sei sfaccettature (una per sesto di carica), nucleo */
  const crA=M(0xd8f4ff,{roughness:.2,metalness:.1,emissive:0x2f6a8c}),crB=M(0x9fdcf6,{roughness:.2,metalness:.1,emissive:0x1f4f78});const ward=grp(ch,0,1.5,-.62,3);ward.rotation.x=-.35;const wf=new THREE.Group();ward.add(wf);const WR=.36,facets=[];
  for(let i=0;i<6;i++){const a0=i*Math.PI/3,a1=a0+Math.PI/3,am=a0+Math.PI/6,mx=Math.cos(am)*WR*.866,my=Math.sin(am)*WR*.866;
   P('box',navy,WR*1.04,.04,.05,mx,my,0,wf).rotation.z=am+Math.PI/2;
   const f=P('tri3',i%2?crA:crB,WR/.87,WR*.866,.04,mx*.5,my*.5,0,wf);f.rotation.set(0,0,am+Math.PI/2);f.userData.k=1;facets.push(f)}
  const core=P('oct',lens,.12,.16,.08,0,0,.03,wf);
  if(live)R.wardO=ward;
  K.anim=(dt,lv)=>{if(lv>=2){astro.rotation.y+=dt*.6;ar2.rotation.x+=dt*.9}if(lv<3)return;
   const w=live&&state!=='menu'?(R.ward??1):1,brk=live?(R.wardBrk||0):0;if(brk>0)R.wardBrk=Math.max(0,brk-dt*1.4);
   const n=w*6;facets.forEach((f,i)=>{const k=brk>0?0:clamp(n-i,0,1);f.visible=k>.02;f.scale.set(WR/.87*k,WR*.866*k,.04)});
   const full=w>=1&&brk<=0;wf.rotation.z+=dt*(full?.55:.12);ward.position.y=1.5+Math.sin(T*2)*.03;
   {const q=(full?1.15+.18*Math.sin(T*5):.55+.45*w)*(brk>0?.3:1);core.scale.set(.12*q,.16*q,.08*q)}if(full&&Math.random()<dt*3)emit(core,Math.random()<.5?0xdff6ff:0x9ff3ff,.3,1,.04)}}
 else if(id==='corteccia'){
  /* MANTO SIMBIONTE: colonia di cortecce, muschi, radici e foglie cresciuta sul rover, con due piante carnivore sul dorso che divorano gli stati
     negativi (R.symK impulso del pasto: i coperchi si spalancano, il liquido si accende). Centro-fronte libero per l'arma */
  const bark=M(0x40260f,{roughness:.95,metalness:0}),barkD=M(0x1c1006,{roughness:1,metalness:0}),moss=M(0x3c9a2a,{roughness:1,metalness:0}),leaf=M(0x1f5a18,{roughness:.8,metalness:0}),leafL=M(0x8ad62a,{roughness:.75,metalness:0}),lime=G,pink=GL(0xff3cac);
  for(const s of[-1,1]){
   /* L0: placche di corteccia sovrapposte sui parafanghi, solchi scuri, radici che li avvolgono, ciuffi di muschio, fiori tossici agli angoli */
   for(let i=0;i<3;i++){const z=-.46+i*.46,p=L(P('dode',bark,.46,.15,.5,s*.54,.6,z,g),0);p.rotation.set(.05*(i-1),s*.12,s*.06);for(const k of[-1,1])L(P('box',barkD,.025,.03,.36,s*(.54+k*.1),.675,z,g),0)}
   for(const z of[-.6,0,.55]){L(P('cyl6',barkD,.06,.3,.06,s*.74,.56,z,g),0).rotation.z=-s*.9;L(P('cyl6',barkD,.05,.24,.05,s*.82,.38,z+.04,g),0).rotation.z=-s*.15}
   for(const z of[-.23,.23,.7])L(P('dode',moss,.17,.09,.17,s*.6,.69,z,g),0);
   const fl=grp(g,s*.62,.67,-.72,0);P('sph',pink,.08,.08,.08,0,.04,0,fl);for(let k=0;k<5;k++){const a=k/5*Math.PI*2;P('oct',pink,.1,.02,.05,Math.cos(a)*.07,.02,Math.sin(a)*.07,fl).rotation.y=-a}
   /* L1: foglie a scaglie sui fianchi del telaio con nervatura chiara, baccelli di spore luminosi */
   for(let i=0;i<3;i++){const lf=grp(ch,s*.47,.93-i*.05,-.22+i*.22,1);lf.rotation.set(-.1,s*.25,-s*(.55+i*.12));P('oct',leaf,.32,.05,.54,s*.12,0,0,lf);P('box',leafL,.018,.02,.46,s*.12,.025,0,lf)}
   for(const z of[.22,.34])L(P('sph',lime,.09,.11,.09,s*.43,.74,z,ch),1)}
  /* L2: cappello di muschio sulla testa e cresta di foglie lanceolate a ventaglio (niente funghi: foglie strette con nervatura) */
  L(P('dode',moss,.5,.07,.34,0,.43,.1,hd),2);const ferns=[];
  for(let k=0;k<5;k++){const a=(k-2)*.32,fn=grp(hd,(k-2)*.05,.44,.2,2);fn.rotation.set(.25,0,-a);const h=.46-Math.abs(k-2)*.07;P('oct',k%2?leafL:leaf,.09,h,.035,0,h/2,0,fn);P('box',leafL,.012,h*.8,.04,0,h/2,0,fn);ferns.push(fn)}
  /* L3: due piante carnivore a otre sul dorso: ventre maculato, collo, labbro rosa, liquido luminoso, coperchio a cerniera */
  const pits=[];for(const s of[-1,1]){const pg=grp(ch,s*.32,.9,.56,3);P('sph',leaf,.24,.42,.24,0,.2,0,pg);for(let k=0;k<4;k++){const a=-.6+k*.4+(s<0?Math.PI:0);P('sph',pink,.045,.045,.02,Math.sin(a)*.12,.12+k%2*.12,Math.cos(a)*.12,pg)}
   P('cyl',leafL,.15,.12,.15,0,.44,0,pg);const rim=P('tor',pink,.34,.34,.7,0,.51,0,pg);rim.rotation.x=Math.PI/2;const liq=P('cyl',lime,.13,.02,.13,0,.49,0,pg);
   const lid=new THREE.Group();lid.position.set(0,.53,.09);pg.add(lid);P('sph',leaf,.22,.04,.2,0,.01,-.09,lid);P('box',leafL,.015,.02,.16,0,.03,-.09,lid);
   L(P('cyl6',moss,.04,.3,.04,s*.08,.0,.0,pg),3).rotation.z=s*.5;pits.push({pg,lid,liq,s})}
  K.anim=(dt,lv)=>{if(lv>=2)ferns.forEach((f,i)=>f.rotation.x=.25+Math.sin(T*1.4+i)*.06);if(lv<3)return;
   const sk=live&&state!=='menu'?(R.symK||0):0,show=!live||state==='menu';
   pits.forEach((p,i)=>{p.pg.rotation.z=Math.sin(T*1.3+i*2)*.05+p.s*.04;const open=Math.max(sk,show?.55+.1*Math.sin(T*1.5+i):.5+.08*Math.sin(T*2+i));p.lid.rotation.x=.3+open*1.1;p.liq.scale.set(.14*(1+sk*.4),.02,.14*(1+sk*.4));
    if(sk>.3&&Math.random()<dt*14)emit(p.liq,i%2?0xd8ff3c:0xff3cac,1,1,.05)})}}
 else if(id==='brace'){
  /* CORAZZA DELLA FUCINA: lastre di basalto con giunture di lava, costole di drago sui fianchi, ciminiere, elmo cornuto e, al Lv.3, la fucina
     nel costato sul dorso: il nucleo cresce e si accende con il calore (R.heat 0..10), le ciminiere sputano braci e fiamme */
  const bas=M(0x2a1a17,{roughness:.9,metalness:.1}),basL=M(0x4a3a3a,{roughness:.85,metalness:.1}),bone=M(0xe4e2dc,{roughness:.85,metalness:0}),boneD=M(0x9a948c,{roughness:.9,metalness:0}),lava=G,hot=GL(0xff6a00);
  const UPV=new V3(0,1,0),tv=new V3(),rod=(par,a,b,w,mat,lv)=>{tv.subVectors(b,a);const len=tv.length();const o=P('cyl6',mat,w,len*1.04,w,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2,par);o.quaternion.setFromUnitVectors(UPV,tv.normalize());return lv==null?o:L(o,lv)},
   tip=(par,a,b,w,mat,lv)=>{tv.subVectors(b,a);const len=tv.length();const o=P('cone',mat,w,len,w,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2,par);o.quaternion.setFromUnitVectors(UPV,tv.normalize());return lv==null?o:L(o,lv)};
  for(const s of[-1,1]){
   /* L0: tre lastre di basalto per parafango con giunture di lava, sfiati di brace sul fianco */
   for(let i=0;i<3;i++){const z=-.46+i*.46,p=L(P('box',i%2?basL:bas,.46,.13,.42,s*.53,.61,z,g),0);p.rotation.set(.04*(i-1),s*.05,s*.05)}
   for(const z of[-.23,.23])L(P('box',lava,.44,.11,.03,s*.53,.6,z,g),0);L(P('box',lava,.025,.05,1.36,s*.78,.57,0,g),0);
   for(let i=0;i<3;i++){L(P('box',D,.05,.1,.2,s*.8,.44,-.4+i*.4,g),0);L(P('box',hot,.055,.025,.16,s*.81,.44,-.4+i*.4,g),0)}
   /* L1: tre costole di drago che dal bordo del telaio scavalcano il parafango e scendono a punta, attaccate a una vertebra */
   for(let i=0;i<3;i++){const z=-.32+i*.3,p0=new V3(s*.4,1.0,z),p1=new V3(s*.58,.98,z+.02),p2=new V3(s*.74,.82,z+.04),p3=new V3(s*.8,.6,z+.05),p4=new V3(s*.78,.42,z+.05);
    rod(ch,p0,p1,.085,bone,1);rod(ch,p1,p2,.08,bone,1);rod(ch,p2,p3,.07,bone,1);tip(ch,p3,p4,.07,bone,1);L(P('sph',boneD,.12,.1,.12,p0.x,p0.y,p0.z,ch),1)}
   /* L1: ciminiere basse sugli angoli posteriori dei parafanghi (non sporgono sopra la testa) */
   L(P('cyl',D,.11,.3,.11,s*.62,.8,.62,g),1);L(P('cyl',bas,.15,.05,.15,s*.62,.96,.62,g),1);L(P('cyl',hot,.08,.02,.08,s*.62,.99,.62,g),1)}
  /* L2: elmo cornuto: due corna d'osso simmetriche che nascono dai lati della testa e si piegano in fuori e all'indietro, a segmenti che si assottigliano */
  const horns=[];for(const s of[-1,1]){const h=grp(hd,s*.3,.3,.06,2);h.scale.setScalar(.85);L(P('sph',boneD,.16,.14,.16,0,0,0,h),2);
   const q=[new V3(0,0,0),new V3(s*.14,.1,.04),new V3(s*.24,.24,.12),new V3(s*.27,.38,.24),new V3(s*.22,.48,.4)];
   rod(h,q[0],q[1],.13,bone);rod(h,q[1],q[2],.11,bone);rod(h,q[2],q[3],.085,bone);tip(h,q[3],q[4],.075,bone);for(let k=1;k<3;k++)P('cyl6',boneD,.12-k*.02,.025,.12-k*.02,q[k].x,q[k].y,q[k].z,h);horns.push(h)}
  L(P('box',bas,.56,.07,.2,0,.42,-.16,hd),2);for(const x of[-.12,0,.12])L(P('box',D,.025,.08,.02,x,.4,-.27,hd),2);
  /* L3: fucina nel costato sul dorso: spina dorsale di vertebre con punte, quattro paia di costole ad arco che si chiudono attorno al nucleo di lava
     (si aprono col calore e si spalancano nell'onda di fuoco), mantice di basalto sotto */
  const forge=grp(ch,0,.94,.56,3);forge.scale.setScalar(.9);P('cyl6',bas,.5,.1,.5,0,-.16,0,forge);const core=P('sph',lava,.24,.24,.24,0,.04,0,forge);const glow=P('sph',hot,.32,.32,.32,0,.04,0,forge);
  for(let i=0;i<5;i++){const z=-.32+i*.16;P('box',bone,.13,.09,.11,0,.44,z,forge);P('box',boneD,.15,.04,.04,0,.44,z+.07,forge);tip(forge,new V3(0,.48,z),new V3(0,.64-Math.abs(i-2)*.03,z+.06),.06,bone)}
  const ribs=[];[[-.24,.36],[-.08,.42],[.08,.42],[.24,.36]].forEach(([z,r],i)=>{for(const s of[-1,1]){const rg=new THREE.Group();rg.position.set(0,.42,z);forge.add(rg);const pts=[];
    for(let k=0;k<=4;k++){const th=k/4*2.2;pts.push(new V3(s*r*Math.sin(th),r*(Math.cos(th)-1)*.95,0))}
    for(let k=0;k<3;k++)rod(rg,pts[k],pts[k+1],.065-k*.008,bone);tip(rg,pts[3],pts[4],.05,bone);ribs.push({rg,s,i})}});
  K.anim=(dt,lv)=>{if(lv>=2)horns.forEach((h,i)=>h.rotation.z=Math.sin(T*.7+i)*.02);if(lv<3)return;
   const show=!live||state==='menu',h=show?6+3*Math.sin(T*.8):(R.heat||0),q=h/10,bl=live?(R.heatBl||0):0;if(bl>0)R.heatBl=Math.max(0,bl-dt*2);
   const k=(.75+q*.55)*(1+.08*Math.sin(T*(4+q*6)))+bl*.8;core.scale.setScalar(.24*k);glow.scale.setScalar(.32*k*(.6+q*.5));glow.visible=q>.05||bl>0;
   {const op=.04+q*.22+bl*.5;ribs.forEach(r=>{r.rg.rotation.z=-r.s*(op+.02*Math.sin(T*(2+q*5)+r.i))})}
   if(Math.random()<dt*(1+q*10))emit(core,Math.random()<.4?0xffb000:0xff6a00,.9+q,1,.05+q*.03)}}
 else if(id==='velo'){
  /* VEGLIA DI VESPERA: corazza montata con i frammenti che la stella di Umbra perde nel mare a ogni caduta (stesso linguaggio del boss finale):
     L0 cornici a mandorla di pietra pallida sui parafanghi con un occhio ciascuna; L1 due zampe a lancia ripiegate sui fianchi e occhi sui fianchi;
     L2 anello di pietra pieno d'occhi che gira sopra la testa e occhio a rombo sulla fronte; L3 sul dorso la piccola stella a quattro punte con il
     ventaglio di lame di fuoco dentro una mandorla. Stato di "Non ancora": pronto = occhi aperti e lame spiegate; usato = occhi chiusi, lame
     ripiegate, stella spenta fino al giro dopo; invulnerabilita' (R.inv) = occhi spalancati, stella accecante, braci menta */
  const st=M(0xd0ccc8,{roughness:.9,metalness:0,emissive:0x262422}),stD=M(0x2a1416,{roughness:.95,metalness:0}),rim=M(0x3a0a08,{roughness:.9,metalness:0}),
   scl=M(0xf0e4d0,{roughness:.7,metalness:0,emissive:0x6a5a48}),iri=M(0xff5a1a,{roughness:.6,metalness:0,emissive:0x8a2a08}),blk=M(0x0a0605,{roughness:.6,metalness:0}),fl=M(0xff6a14,{roughness:.6,metalness:0,emissive:0x6a2406}),vein=M(0xffd24a,{roughness:.6,metalness:0,emissive:0x7a5a10}),wh=GL(0xfff4e0);
  if(!GEO.tri3)GEO.tri3=new THREE.ConeGeometry(.5,1,3);
  const eyes=[],UPV=new V3(0,1,0),tv=new V3();
  /* occhio a mandorla (asse lungo x, guarda verso +z del gruppo): si chiude schiacciandosi in y */
  const eye=(par,x,y,z,sz,lv,rx,ry,rz)=>{const e=grp(par,x,y,z,lv);e.rotation.set(rx||0,ry||0,rz||0);P('tor',rim,.8*sz,.42*sz,.4,0,0,0,e);P('sph',scl,.36*sz,.19*sz,.06,0,0,0,e);
   P('cyl',iri,.15*sz,.02,.15*sz,0,0,.03,e).rotation.x=Math.PI/2;P('sph',blk,.05*sz,.085*sz,.03,0,0,.042,e);eyes.push({e,t:rnd(1,5),b:0});return e};
  /* fascia di pietra lungo un percorso chiuso nel piano XY del gruppo */
  const band=(par,pts,w,d,lv)=>{for(let i=0;i<pts.length;i++){const p0=pts[i],p1=pts[(i+1)%pts.length],dx=p1[0]-p0[0],dy=p1[1]-p0[1],len=Math.hypot(dx,dy);
   const o=P('box',st,w,len*1.08,d,(p0[0]+p1[0])/2,(p0[1]+p1[1])/2,0,par);o.rotation.z=Math.atan2(dy,dx)-Math.PI/2;L(o,lv)}};
  /* mandorla (vesica) centrata nell'origine, asse lungo y */
  const ves=(H,a,n)=>{const b2=H/2,R2=(a*a+b2*b2)/(2*a),cx=R2-a,ph=Math.asin(b2/R2),pts=[];for(const sd of[1,-1])for(let i=0;i<n;i++){const t=sd>0?-ph+2*ph*i/n:ph-2*ph*i/n,aa=sd>0?t:Math.PI-t;pts.push([Math.cos(aa)*R2-sd*cx,Math.sin(aa)*R2])}return pts};
  /* asta tra due punti */
  const rod=(par,a,b,w,d,mat,lv)=>{tv.subVectors(b,a);const len=tv.length();const o=P('box',mat,w,len,d,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2,par);o.quaternion.setFromUnitVectors(UPV,tv.normalize());return L(o,lv)};
  for(const s of[-1,1]){
   /* L0: piano di pietra scura sul parafango, cornice a mandorla distesa con un occhio che guarda il cielo, schegge sull'orlo esterno */
   L(P('box',stD,.46,.05,1.4,s*.53,.64,0,g),0);
   const fv=grp(g,s*.54,.68,0,0);fv.rotation.x=-Math.PI/2;band(fv,ves(1.24,.2,6),.06,.05,0);L(P('sph',stD,.34,1.0,.03,0,0,0,fv),0);
   eye(g,s*.54,.7,0,.62,0,-Math.PI/2,0,Math.PI/2);
   for(let i=0;i<3;i++){const sh=L(P('tri3',st,.1,.2+i%2*.08,.05,s*.79,.7,-.45+i*.45,g),0);sh.rotation.set(0,0,-s*.35)}
   /* L1: zampa a lancia ripiegata lungo il fianco (dal retro del telaio al ginocchio, poi in avanti verso terra), giunture di pietra, punta di fuoco */
   const A=new V3(s*.46,1.0,.44),Bk=new V3(s*.6,1.02,-.12),C=new V3(s*.66,.58,-.72);
   rod(ch,A,Bk,.08,.05,fl,1);rod(ch,A,Bk,.03,.06,vein,1);rod(ch,Bk,C,.07,.05,fl,1);rod(ch,Bk,C,.025,.06,vein,1);
   for(const p of[A,Bk])L(P('sph',st,.11,.11,.11,p.x,p.y,p.z,ch),1);
   {tv.subVectors(new V3(s*.68,.4,-.98),C);const tip=L(P('cone',fl,.09,.34,.09,C.x+tv.x*.5,C.y+tv.y*.5,C.z+tv.z*.5,ch),1);tip.quaternion.setFromUnitVectors(UPV,tv.normalize())}
   eye(ch,s*.45,.8,-.02,.5,1,0,s*Math.PI/2,0);eye(ch,s*.45,.82,.28,.38,1,0,s*Math.PI/2,0)}
  /* L2: anello di pietra con sei occhi che gira sopra la testa (come l'anello della stella) e occhio a rombo sulla fronte che si guarda attorno */
  const ring=grp(hd,0,.66,.1,2);ring.rotation.x=-.22;const rs=new THREE.Group();ring.add(rs);
  {const n=14,R2=.36,pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2;pts.push([Math.cos(a)*R2,Math.sin(a)*R2])}const rb=new THREE.Group();rb.rotation.x=Math.PI/2;rs.add(rb);band(rb,pts,.09,.04,2);
   for(let i=0;i<6;i++){const a=(i+.5)/6*Math.PI*2;eye(rs,Math.cos(a)*(R2+.03),0,Math.sin(a)*(R2+.03),.36,2,0,Math.PI/2-a,0)}}
  L(P('cyl',st,.05,.22,.05,0,-.13,0,ring),2);
  const ceF=grp(hd,0,.37,-.27,2);P('oct',rim,.34,.18,.06,0,0,0,ceF);const ce=new THREE.Group();ce.position.z=-.02;ceF.add(ce);ce.rotation.y=Math.PI;P('oct',scl,.27,.13,.05,0,0,0,ce);
  const pup=P('sph',blk,.035,.08,.03,0,0,.03,ce);P('cyl',iri,.09,.01,.09,0,0,.025,ce).rotation.x=Math.PI/2;eyes.push({e:ce,t:rnd(2,5),b:0});
  /* L3: sul dorso, piedistallo e mandorla verticale di pietra; dentro la stella a quattro punte con otto lame di fuoco a ventaglio */
  const back=grp(ch,0,1.06,.56,3);P('cyl6',stD,.3,.12,.3,0,0,0,back);P('cyl6',st,.2,.08,.2,0,.09,0,back);
  {const fr=new THREE.Group();fr.position.set(0,.4,.02);back.add(fr);band(fr,ves(.62,.17,6),.05,.05,3)}
  const star=new THREE.Group();star.position.set(0,.4,0);back.add(star);P('sph',wh,.1,.1,.1,0,0,0,star);
  for(let k=0;k<4;k++){const sp=new THREE.Group();sp.rotation.z=k*Math.PI/2;star.add(sp);P('tri3',wh,.07,.26,.02,0,.13,0,sp)}
  const blades=[];for(let j=0;j<4;j++)for(const s of[-1,1]){const r0=new THREE.Group();star.add(r0);const a0=.75+j*.3,len=.52-Math.abs(j-1.2)*.06;
   P('tri3',fl,.17,len,.04,0,len/2,0,r0).rotation.set(0,Math.PI/6,0);P('tri3',vein,.06,len*.85,.03,0,len*.45,.02,r0).rotation.set(0,Math.PI/6,0);blades.push({r0,s,a0,ph:rnd(0,6.28)})}
  K.anim=(dt,lv)=>{
   const play=live&&state!=='menu',used=lv>=3&&play&&!R.nyet,inv=play?(R.inv||0):0,rdy=!used;
   /* occhi: sbattono a caso; chiusi quando il potere e' stato usato, spalancati durante l'invulnerabilita' */
   for(const o of eyes){if(o.e.userData.alv>lv)continue;o.t-=dt;if(o.t<0){o.b=.16;o.t=rnd(2.2,6.5)}if(o.b>0)o.b-=dt;
    const op=used?.12:inv>0?1.25:o.b>0?Math.abs(o.b-.08)/.08*.9+.1:1;o.e.scale.y+=(op-o.e.scale.y)*Math.min(1,dt*14)}
   if(lv>=2){rs.rotation.y+=dt*(inv>0?2.2:.45);pup.position.x=Math.sin(T*.7)*.06;ring.position.y=.66+Math.sin(T*1.6)*.015}
   if(lv<3)return;
   const k=inv>0?1.5+.35*Math.sin(T*22):rdy?1+.12*Math.sin(T*3):.45;star.scale.setScalar(k);star.rotation.z=used?0:Math.sin(T*.8)*.08;
   blades.forEach(b=>{const sp=used?.18:inv>0?1.25:1,fold=used?.35:1;b.r0.rotation.z=-b.s*(b.a0*sp+.04*Math.sin(T*(inv>0?14:2.2)+b.ph));b.r0.scale.set(1,fold*(1+(inv>0?.12:.05)*Math.sin(T*(inv>0?18:3)+b.ph)),1)});
   if(!used&&Math.random()<dt*(inv>0?22:2.5))emit(star,inv>0?(Math.random()<.5?0x6ae0c0:0xd8fff0):(Math.random()<.6?0xff6a14:0xffd24a),.7,1,.05)}}
 return K}
const turn=new THREE.Group();
{P('cyl6',MS(0x2b2f36),2.6,.16,2.6,0,.04,0,turn);P('cyl6',MS(0x3a4252),2.3,.03,2.3,0,.135,0,turn);turn.userData.ring=new THREE.Mesh(new THREE.TorusGeometry(1.36,.035,6,48),ADDM(0x37e0ff));turn.userData.ring.position.y=.08;turn.userData.ring.rotation.x=Math.PI/2;turn.add(turn.userData.ring);turn.traverse(m=>{if(m.isMesh)m.receiveShadow=true});for(let i=0;i<6;i++){const a=i/6*Math.PI*2;P('box',ADDM(0x37e0ff),.07,.012,.26,Math.cos(a)*1.0,.158,Math.sin(a)*1.0,turn).rotation.y=-a}scene.add(turn)}
function applyLook(){
 const a=ARMORS[SV.worn],lv=SV.armors[SV.worn]||0,base=SV.worn==='telaio';
 R.mB.color.setHex(a.col[0]).multiplyScalar(HERO.bodyK);R.mA.color.setHex(a.col[1]);R.mG.color.setHex(a.glow).multiplyScalar(base?1:1.15);
 R.mV.color.setHex(base?0x3a4652:a.glow);if(!base)R.mV.color.multiplyScalar(1+lv*.1);R.scan.visible=false;/* niente scanner oscillante davanti al rover */
 R.fenders.forEach(f=>f.visible=!base);
 const n=base?0:2+lv*2;R.strips.forEach((s,i)=>s.visible=i<n);
 /* le armature usano il proprio kit (armorKit): spallacci e antenna generici solo sul telaio */
 R.sh.forEach(s=>s.visible=false);R.ant.visible=false;R.ant2.forEach(o=>o.visible=base||lv<2);/* antennina di serie: via quando l'armatura mette i suoi pezzi sulla testa (Lv.2) */
 if(R.sig)for(const k in R.sig)R.sig[k].forEach(o=>o.visible=k===SV.worn);
 if(R.kits)for(const id in R.kits)for(const o of R.kits[id].parts)o.visible=id===SV.worn&&o.userData.alv<=lv;
 turn.userData.ring.material.color.setHex(base?0x37e0ff:a.glow);
}
function rigRobot(dt,drive){
 const sp=drive;
 const dL=sp*dt+R.vx*dt*.35+R.rev*dt*7,dR=sp*dt-R.vx*dt*.35+R.rev*dt*7;
 R.treads[0].upd(dL);R.treads[1].upd(dR);
 const k=clamp(sp/8,0,1.2);
 R.ch.position.y=Math.sin(T*26)*.012*k+Math.abs(Math.sin(T*13))*.012*k+R.rev*.012*Math.sin(T*70);
 spr(R.roll,clamp(-R.vx*.025,-.2,.2),140,13,dt);R.ch.rotation.z=R.roll.x;
 const acc=(sp-R.lastS)/Math.max(dt,1e-4);R.lastS=sp;
 spr(R.pitch,clamp(-acc*.006,-.12,.12)+R.rc.x*.05,120,12,dt);R.ch.rotation.x=R.pitch.x;
 R.ry=damp(R.ry,clamp(-R.vx*.03,-.32,.32),10,dt);
 spr(R.hl,-R.vx*.012,90,9,dt);R.head.position.x=clamp(R.hl.x,-.08,.08);R.head.rotation.z=-R.hl.x*1.6;
 R.head.rotation.y=damp(R.head.rotation.y,R.look,6,dt);
 /* visore sempre aperto: niente battito di ciglia */
 spr(R.an,-R.vx*.05-R.roll.v*.2,170,5,dt);spr(R.anx,R.pitch.v*.15+R.rc.v*.02+Math.sin(T*26)*.02*k,170,5,dt);
 R.ant.rotation.z=R.an.x;R.ant.rotation.x=R.anx.x;
 spr(R.rc,0,380,20,dt);R.bar.position.z=Math.max(0,R.rc.x)*.2;
 R.scan.position.x=Math.sin(T*2.6)*.18;R.scan.scale.x=1+.4*Math.abs(Math.cos(T*2.6));
 R.hit=Math.max(0,R.hit-dt*5);R.mB.emissive.setRGB(R.hit*.7,R.hit*.12,R.hit*.12);R.mA.emissive.setRGB(R.hit*.5,0,0);
 if(R.wm){if(R.wpop<1){R.wpop=Math.min(1,R.wpop+dt/.38);R.wm.scale.setScalar(Math.max(.001,R.wk*E.outB(R.wpop)));R.wm.rotation.z=(1-E.outC(R.wpop))*1.6}if(R.wm.userData.halo)R.wm.userData.halo.rotation.z+=dt*2.5;const wm0=R.wm.children[0];if(wm0&&wm0.userData.x10)wX10(wm0.userData.x10,T)}
 R.pad.scale.setScalar(R.pad.visible?1+.06*Math.sin(T*6):1);
 {const k=R.kits&&R.kits[SV.worn];if(k&&k.anim)k.anim(dt,SV.armors[SV.worn]||0)}
 R.antTip.scale.setScalar(.1*(1+.25*Math.sin(T*5)));
 if(R.hop>(R.hopP||0)+.5&&SND.ready)SND.hop();R.hopP=R.hop;
 if(R.hop>0){R.hop=Math.max(0,R.hop-dt*2.2);R.y=Math.sin(R.hop*Math.PI)*.35*R.hop}else R.y=0;
 R.g.position.set(R.x,R.y+(turn.visible?.15*turn.scale.y:0),0);R.g.rotation.y=state==='menu'||state==='intro'?R.g.rotation.y:R.ry;
}
/* cingoli: polvere/schizzi per pianeta e impronte a terra che scorrono col terreno */
function robotEmit(dt,sp){
 if(!R.g.visible)return;
 R.dT-=dt*(sp*.9+R.rev*8);
 if(R.dT<=0){R.dT=1;const pr=PL.props;
  for(const s of[-1,1]){const x=R.x+s*.52+rnd(-.1,.1);
   FXS.add({x,y:.08,z:.75,vx:s*rnd(.2,.8),vy:rnd(.3,.9),vz:rnd(.5,1.5),drag:2.5,life:rnd(.35,.6),s0:0,s1:rnd(.12,.24)*(pr==='lava'?.7:1),ease:E.bell,vr:rnd(-2,2),c:CC(pr==='lava'?0x2d2220:PL.dust),scroll:1});
   const q=Math.random();
   if(pr==='rock'&&q<.3)FXD.add({x,y:.1,z:.7,vx:s*rnd(.3,1),vy:rnd(1.5,2.6),vz:rnd(1,2),g:14,bounce:1,floor:.04,life:.7,s0:.05,s1:.04,vr:rnd(-8,8),c:CC(PL.pc),scroll:1});
   else if(pr==='ice'&&q<.85)FXD.add({x,y:.1,z:.7,vx:s*rnd(.4,1.4),vy:rnd(1.8,3.2),vz:rnd(1,2.6),g:10,life:rnd(.4,.6),s0:.06,s1:.01,vr:rnd(-8,8),c:CC(q<.4?0xffffff:0xdff6ff),scroll:1});
   else if(pr==='tree'&&q<.6)FXD.add({x,y:.1,z:.7,vx:s*rnd(.3,1.1),vy:rnd(1.6,2.8),vz:rnd(1,2.2),g:13,bounce:1,floor:.04,life:.6,s0:.06,s1:.04,vr:rnd(-8,8),c:CC(q<.3?0x3a2a14:0x3c9a2a),scroll:1});
   else if(pr==='lava'&&q<.75)FXG.add({x,y:.08,z:.7,vx:s*rnd(.2,.7),vy:rnd(1.2,2.6),vz:rnd(.5,1.6),g:3,life:rnd(.35,.6),s0:.05,s1:0,c:CC(q<.4?0xffb000:0xff6a00),scroll:1});
   else if(pr==='cross'&&q<.55)FXG.add({x,y:.1,z:.7,vx:s*rnd(.1,.5),vy:rnd(.6,1.4),vz:rnd(.4,1.2),drag:1.5,life:rnd(.4,.7),s0:.05,s1:0,c:CC(q<.25?0xffffff:0xff3048),scroll:1});}}
}
const TRK=(()=>{const c=document.createElement('canvas');c.width=16;c.height=16;const x=c.getContext('2d');x.fillStyle='#fff';for(let i=0;i<4;i++)x.fillRect(1,i*4,14,2);x.globalAlpha=.45;for(let i=0;i<4;i++)x.fillRect(1,i*4+2,14,1);const t=new THREE.CanvasTexture(c);t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestFilter;return t})();
const TKmat=new THREE.MeshBasicMaterial({map:TRK,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
const TK=new THREE.InstancedMesh(DECALGEO,TKmat,240);TK.frustumCulled=false;TK.count=0;TK.renderOrder=1;TK.setColorAt(0,CC(0xffffff));scene.add(TK);
/* stile delle impronte: Ferrox solchi di ruggine, Nivalis neve compressa, Viridia fango, Pyros crosta incandescente, Umbra scia viola */
const TKS=[{c:0x4a2410,a:.55,l:2.4},{c:0x5d84aa,a:.6,l:3},{c:0x231c0c,a:.62,l:2.6},{c:0xff5a1f,a:.55,l:1.6,add:1},{c:0xa77bff,a:.5,l:1.8,add:1}];
const tks=[];let tkD=0,tkS=TKS[0];const tkC=new THREE.Color();
function tkPlanet(i){tkS=TKS[i]||TKS[0];TKmat.blending=tkS.add?THREE.AdditiveBlending:THREE.NormalBlending;TKmat.opacity=tkS.a;TKmat.needsUpdate=true;tks.length=0;TK.count=0}
function tkUpd(dt,S){
 if(R.g.visible&&S>.5&&state==='play'){tkD+=S*dt;const yaw=Math.atan2(-R.vx,S);while(tkD>=.25){tkD-=.25;for(const s of[-1,1]){if(tks.length>=240)tks.shift();tks.push({x:R.x+s*.52,z:.5+tkD,yaw,t:0})}}}
 let n=0;for(let i=0;i<tks.length;i++){const k=tks[i];k.t+=dt;k.z+=S*dt;const u=k.t/tkS.l;if(u>=1||k.z>9)continue;
  dummy.position.set(k.x,.03,k.z);dummy.rotation.set(0,k.yaw,0);dummy.scale.set(.34*(u<.7?1:1-(u-.7)/.3),1,.25);dummy.updateMatrix();TK.setMatrixAt(n,dummy.matrix);
  tkC.setHex(tkS.c);if(tkS.add)tkC.multiplyScalar(1-u);TK.setColorAt(n,tkC);tks[n++]=k}
 tks.length=n;TK.count=n;TK.instanceMatrix.needsUpdate=true;if(TK.instanceColor)TK.instanceColor.needsUpdate=true}

/* ================= DRONI ================= */
function buildDrone(scale,L){
 L=L||1;const g=new THREE.Group(),gc=GL(L>=7?0x3dffd0:0x7dffb0),body=new THREE.Group();g.add(body);
 P('sph',MS(0xf1f4f7),.5,.4,.52,0,0,0,body);
 P('box',gc,.3,.07,.05,0,.03,-.25,body);
 P('box',MS(0x2b2f36),.62,.05,.14,0,-.02,.05,body);
 const rk=P('cyl',MS(0x2b2f36),.13,.3,.13,0,.06,.26,body);rk.rotation.x=Math.PI/2;
 P('cone',MS(0xff6a3d),.13,.12,.13,0,.06,.08,body).rotation.x=-Math.PI/2;
 const fl=new THREE.Group();fl.position.set(0,.06,.41);fl.rotation.x=-Math.PI/2;body.add(fl);const f=new THREE.Mesh(GEO.cone,ADDM(0xffb347));f.scale.set(.12,1,.12);f.position.y=-.5;f.rotation.x=Math.PI;fl.add(f);fl.scale.y=.3;g.userData.flame=fl;
 P('box',gc,.02,.02,.4,.2,-.1,0,body);P('box',gc,.02,.02,.4,-.2,-.1,0,body);
 if(L>=2)P('box',gc,.52,.03,.03,0,.12,-.18,body,2);
 if(L>=3)for(const s of[-1,1]){const fn=P('box',MS(0x2a6df4),.05,.16,.26,s*.3,.12,.12,body,3);fn.rotation.z=s*.5}
 if(L>=4){P('cyl',MS(0x2b2f36),.025,.24,.025,.12,.28,.05,body,4);P('sph',gc,.06,.06,.06,.12,.41,.05,body,4)}
 if(L>=6)for(const s of[-1,1]){const r=P('cyl',MS(0x2b2f36),.08,.2,.08,s*.18,0,.3,body,6);r.rotation.x=Math.PI/2}
 if(L>=7)P('box',MS(0xdfe6f2),.36,.06,.3,0,.2,0,body,7);
 if(L>=8)P('tor',gc,.5,.5,.5,0,0,.05,body,8).rotation.x=Math.PI/2;
 if(L>=9)for(const s of[-1,1])P('box',MS(0xff6a3d),.08,.08,.24,s*.33,-.12,-.05,body,9);
 if(L>=10)for(const s of[-1,1]){/* Lv.10: due missili esplosivi sotto la pancia */const ms=wGroup(body,s*.14,-.22,0,10);P('cyl',MS(0xdfe6f2),.07,.3,.07,0,0,0,ms).rotation.x=Math.PI/2;const t=P('cone',MS(0xff6a3d),.07,.1,.07,0,0,-.2,ms);t.rotation.x=-Math.PI/2;for(const k of[-1,1])P('box',MS(0x2b2f36),.1,.01,.05,0,0,.13,ms).rotation.z=k*.78;P('box',MS(0x2b2f36),.03,.05,.08,0,.05,0,ms)}
 g.userData.L=L;g.userData.body=body;g.scale.setScalar(scale||1);return castAll(g);
}
const DPOS=[[-1.15,1.5,.4],[1.15,1.5,.4],[-1.9,1.2,.9],[1.9,1.2,.9]];
const drones=DPOS.map(()=>{const d=buildDrone(1);d.visible=false;scene.add(d);return{m:d,t:0,mt:rnd(0,3),mode:'off',u:0,px:0,rc:{x:0,v:0}}});
/* drone: si lancia a comando; ogni lancio consuma il 25% delle sue munizioni e i droni restano in volo per un tempo che cresce col livello */
const DRONE_COST=25,droneDur=L=>14+(L-1)*2;let droneT=0,droneTmax=1;
function droneCount(){const w=SV.weapons.drone;return droneT>0&&w?(w.lvl>=10?2:1):0}
/* richiesta utente: il drone decolla UNA volta per giro, da solo, all'inizio del giro (un drone, due al Lv.10); niente costo di munizioni */
let dCyc=0;
function updateDrones(){
 const n=droneCount(),L=(SV.weapons.drone||{lvl:1}).lvl;
 drones.forEach((d,i)=>{
  if(d.m.userData.L!==L){const p=d.m.position.clone(),v=d.m.visible;scene.remove(d.m);d.m=buildDrone(1,L);d.m.position.copy(p);d.m.visible=v;scene.add(d.m)}
  const want=i<n;
  if(want&&(d.mode==='off'||d.mode==='recall')){d.mode='launch';d.u=0;d.m.visible=true;d.m.position.set(R.x,1.1,.3);fx.flash(R.x,1.1,.3,0x7dffb0,.8,.2);SND.drone(i)}
  if(!want&&(d.mode==='on'||d.mode==='launch')){d.mode='recall';d.u=0}
 });
}
function rigDrones(dt,fire){
 const n=droneCount(),st=n?wst('drone'):null;
 drones.forEach((d,i)=>{
  if(d.mode==='off')return;
  const p=DPOS[n===1?0:Math.min(i,3)],tx=R.x+(n===1?-1.15:p[0]),ty=p[1]+Math.sin(T*3+i*1.7)*.12,tz=p[2];
  const m=d.m,b=m.userData.body,ox=m.position.x;
  if(d.mode==='launch'){d.u=Math.min(1,d.u+dt/.55);const k=E.outB(d.u);m.position.set(lerp(R.x,tx,k),lerp(1.1,ty,E.outC(d.u))+Math.sin(d.u*Math.PI)*1.1,lerp(.3,tz,k));m.scale.setScalar(lerp(.3,1,E.outC(d.u)));b.rotation.x=-(1-d.u)*1.2;m.userData.flame.scale.y=1.2;if(Math.random()<.6)fx.smoke(m.position.x,m.position.y,m.position.z+.3,0xcfd5dc,1,.25,{scroll:0});if(d.u>=1)d.mode='on'}
  else if(d.mode==='recall'){d.u=Math.min(1,d.u+dt/.4);const k=E.inC(d.u);m.position.set(lerp(m.position.x,R.x,k),lerp(m.position.y,1.1,k),lerp(m.position.z,.3,k));m.scale.setScalar(1-k*.75);if(d.u>=1){d.mode='off';m.visible=false;fx.flash(R.x,1.1,.3,0x7dffb0,.6,.15);SND.droneBack()}}
  else{
   m.position.x=damp(m.position.x,tx,6,dt);m.position.y=damp(m.position.y,ty,6,dt);m.position.z=damp(m.position.z,tz,6,dt);m.scale.setScalar(1);
   spr(d.rc,0,300,16,dt);
   const vx=(m.position.x-ox)/Math.max(dt,1e-4);b.rotation.z=damp(b.rotation.z,clamp(-vx*.08,-.5,.5),8,dt);b.rotation.x=damp(b.rotation.x,-.12+d.rc.x*.3,10,dt);b.position.z=d.rc.x*.12;
   m.userData.flame.scale.y=.3+Math.random()*.15+Math.abs(vx)*.03;
   if(fire&&st){d.t-=dt;if(d.t<=0){d.t=st.rate;d.rc.v+=5;const x=m.position.x,y=m.position.y,z=m.position.z-.4;addShot('b',WEAPONS.drone.col,x,y,z,0,-26,st.dmg*condMul(SV.weapons.drone.cond),'drone');if(broken('drone')){breakWeapon('drone');return}fx.muzzle(scene,x,y,z-.1,0x7dffb0,.35);SND.shot('drone',x)}
    if(st.L>=10){d.mt-=dt;if(d.mt<=0){d.mt=rnd(2.6,3.6);addShot('m',0xff6a3d,m.position.x,m.position.y,m.position.z,(i%2?1:-1)*3,-6,st.dmg*5,'drone',{hom:1,tg:null,life:3,ex:1.6});SND.shot('dmissile',m.position.x);fx.smoke(m.position.x,m.position.y,m.position.z,0xcfd5dc,3,.3,{scroll:0})}}}
  }
  if(m.visible)shadow(m.position.x,m.position.z,.32,m.position.y);
 });
}

/* ================= NEMICI ================= */
/* sfera di carica davanti alla bocca prima dello sparo: TOLTA su richiesta dell'utente (palla bianca che pulsava). Resta un oggetto staccato
   dalla scena (nessun costo) perche' i modelli la referenziano; il preavviso resta nelle animazioni di carica di ogni specie (e.chg). */
function charge(par,z){const c=new THREE.Mesh(GEO.sph,ADDM(0xff4d5e));c.position.z=z;c.visible=false;c.userData.off=1;return c}
function buildEnemy(t){
 const d=ENEMY[t],g=new THREE.Group(),b=M(d.col),dk=MS(0x24262d),mid=MS(0x8b93a1),red=GL(0xff3b4a),r={};g.userData.b=b;g.userData.r=r;
 if(t==='scarabeo'){
  P('sph',b,1,.48,1.1,0,0,0,g);P('sph',dk,.82,.34,.78,0,.15,-.12,g);
  r.eye=P('box',red,.46,.09,.06,0,.06,.54,g);
  r.wings=[-1,1].map(s=>{const w=new THREE.Group();w.position.set(s*.36,.18,.02);P('box',M(0x9aa3b8,{transparent:true,opacity:.85}),.9,.03,.5,s*.45,0,0,w);P('box',dk,.9,.05,.06,s*.45,.02,-.22,w);g.add(w);return w});
  r.legs=[];for(const s of[-1,1])for(const z of[-.25,.05,.35]){const l=new THREE.Group();l.position.set(s*.34,-.14,z);P('box',dk,.05,.3,.05,s*.05,-.14,0,l).rotation.z=s*.3;g.add(l);r.legs.push(l)}
 }else if(t==='sciame'){
  r.core=P('oct',b,.72,.72,.72,0,0,0,g);r.glow=P('box',ADDM(0xff4fd8),.28,.28,.28,0,0,0,g);
  r.ring=P('tor',dk,1.15,1.15,1.15,0,0,0,g);r.ring2=P('tor',ADDM(0xff4fd8),.8,.8,.8,0,0,0,g);
 }else if(t==='corazzato'){
  r.tr=[-1,1].map(s=>makeTread(g,s*.64,dk,{L:1.1,r:.2,y:.22,w:.32,n:16,hub:mid,side:s}));
  P('box',b,1.2,.5,1.3,0,.64,0,g);P('box',mid,1.26,.32,.1,0,.6,.69,g);P('box',dk,1.02,.1,1.12,0,.92,0,g);
  for(const s of[-1,1])P('box',b,.12,.36,1.3,s*.86,.52,0,g);
  r.tur=new THREE.Group();r.tur.position.set(0,.97,0);g.add(r.tur);P('box',b,.82,.36,.72,0,.18,0,r.tur);P('box',dk,.6,.1,.5,0,.4,-.05,r.tur);r.vis=P('box',red,.6,.08,.05,0,.22,.37,r.tur);
  r.bar=new THREE.Group();r.bar.position.set(0,.16,.36);r.tur.add(r.bar);P('cyl',dk,.16,.7,.16,0,0,.35,r.bar).rotation.x=Math.PI/2;P('cyl',mid,.22,.1,.22,0,0,.7,r.bar).rotation.x=Math.PI/2;
  r.ch=charge(r.bar,.82);r.mz=.8;
 }else if(t==='torretta'){
  P('cyl6',dk,1.1,.3,1.1,0,.15,0,g);r.ring=P('cyl6',mid,.82,.12,.82,0,.36,0,g);
  for(let i=0;i<3;i++){const a=i*2.094;P('box',dk,.14,.22,.55,Math.cos(a)*.6,.1,Math.sin(a)*.6,g).rotation.y=-a+Math.PI/2}
  r.tur=new THREE.Group();r.tur.position.set(0,.5,0);g.add(r.tur);P('box',b,.66,.44,.66,0,.2,0,r.tur);P('box',dk,.7,.08,.7,0,.44,0,r.tur);r.vis=P('box',red,.34,.08,.05,0,.28,.34,r.tur);
  r.bar=new THREE.Group();r.bar.position.set(0,.18,.32);r.tur.add(r.bar);P('cyl',dk,.14,.6,.14,0,0,.3,r.bar).rotation.x=Math.PI/2;
  r.ch=charge(r.bar,.66);r.mz=.64;
 }else if(t==='bombarda'){
  r.hull=new THREE.Group();g.add(r.hull);
  P('sph',b,1.3,.72,1.2,0,0,0,r.hull);P('box',dk,1.9,.08,.36,0,.1,0,r.hull);r.vis=P('box',red,.5,.08,.05,0,.12,.6,r.hull);
  r.pods=[-.5,0,.5].map(x=>P('sph',ADDM(0xff9a2f),.3,.3,.3,x,-.3,.2,r.hull));
  r.fl=[-1,1].map(s=>{P('cyl',dk,.22,.22,.22,s*.62,-.2,-.15,r.hull);return flame(r.hull,s*.62,-.31,-.15,.18,.4,0xff9a2f)});
  r.bar=new THREE.Group();r.bar.position.set(0,-.24,.5);r.hull.add(r.bar);P('cyl',dk,.26,.3,.26,0,0,0,r.bar).rotation.x=Math.PI/2;r.ch=charge(r.bar,.22);r.ch.material=ADDM(0xff9a2f);r.mz=.2;
 }else if(t==='crate'){
  r.box=new THREE.Group();g.add(r.box);P('box',b,.9,.9,.9,0,0,0,r.box);P('box',MS(0x3a2a18),.94,.14,.94,0,.22,0,r.box);P('box',MS(0x3a2a18),.94,.14,.94,0,-.22,0,r.box);P('box',MS(0xd9a441),.3,.3,.02,0,0,.47,r.box);
 }else if(d.cus)bxBuild(t,g,b,dk,mid,r,d);
 else{
  r.box=new THREE.Group();g.add(r.box);P('box',b,1,1,1,0,0,0,r.box);r.glow=[P('box',ADDM(0xd9b8ff),1.06,.08,1.06,0,0,0,r.box),P('box',ADDM(0xd9b8ff),.08,1.06,1.06,0,0,0,r.box)];P('oct',ADDM(0xffffff),.3,.4,.3,0,.75,0,r.box);
 }
 return castAll(g);
}
/* ================= SPECIE DEI PIANETI =================
   I ruoli di gioco restano (volatore, sciame, corazzato, sentinella, bombardiere), ma ogni pianeta ha le sue specie:
   modello, animazioni, colpi e lore propri. SPX[pianeta][ruolo] -> id specie; SPEC[id] -> definizione. */
const SPEC={},SPX=[{},{},{},{},{}];
const GLm=c=>MC['m'+c]||(MC['m'+c]=new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(1.25)}));
const TRm=(c,o)=>M(c,{transparent:true,opacity:o});
function spDef(pl,arch,id,name,o,build,an,info){const s={id,pl,arch,name,o,build,an,info};s.d=Object.assign({},ENEMY[arch],o);SPEC[id]=s;SPX[pl][arch]=id}
function spOf(type){const id=SPX[SV.planet]&&SPX[SV.planet][type];return id?SPEC[id]:null}
function buildSpecies(s){const g=new THREE.Group(),b=M(s.d.col),dk=MS(0x24262d),r={};g.userData.b=b;g.userData.r=r;s.build(g,r,b,dk);return pruneShadows(castAll(g),.3)}
const buildEnemy0=buildEnemy;buildEnemy=t=>pruneShadows(buildEnemy0(t),.3);
/* aiuti di animazione */
function sAim(e,dt,tur){const tg=Math.atan2(R.x-e.x,-e.z);e.yaw=damp(e.yaw,clamp(tg,-.9,.9),5,dt);if(tur)tur.rotation.y=e.yaw;spr(e.rc,0,300,16,dt)}
function sBank(e,dt,k){e.m.rotation.z=damp(e.m.rotation.z,clamp(-e.vx*(k||.12),-.6,.6),8,dt)}
function sFx(e,dt,rate,o){if(!e.pv&&Math.random()<dt*rate)FXG.add(Object.assign({x:e.x+rnd(-.25,.25),y:e.m.position.y,z:e.z-.2,vx:0,vy:0,vz:-1,life:.35,s0:.08,s1:0,scroll:0},o))}
function sSmoke(e,dt,rate,x,y,z,col){if(!e.pv&&Math.random()<dt*rate)FXS.add({x:e.x+x,y,z:e.z+z,vx:rnd(-.2,.2),vy:rnd(.8,1.4),vz:.4,drag:1,life:.7,s0:0,s1:.22,ease:E.bell,vr:2,c:CC(col),scroll:1})}
function bugLegs(g,r,dk){r.legs=[];for(const s of[-1,1])for(const z of[-.25,.05,.35]){const l=new THREE.Group();l.position.set(s*.34,-.14,z);P('box',dk,.05,.32,.05,s*.06,-.14,0,l).rotation.z=s*.35;g.add(l);r.legs.push(l)}}
function anBug(e,dt,yy,f,amp){const r=e.r;if(r.wings){r.wings[0].rotation.z=Math.sin(e.t*f)*amp+.2;r.wings[1].rotation.z=-r.wings[0].rotation.z}
 if(r.ely){const op=.4+.12*Math.sin(e.t*3);r.ely[0].rotation.z=op;r.ely[1].rotation.z=-op}if(r.legs)r.legs.forEach((l,j)=>l.rotation.x=Math.sin(e.t*8+j*1.3)*.4);
 sBank(e,dt);e.m.rotation.x=.12;return yy+Math.sin(e.t*5)*.1}
function walk4(e,f,a){e.r.legs.forEach((l,j)=>l.rotation.x=Math.sin(e.t*f+((j&1)?Math.PI:0)+(j>1?Math.PI/2:0))*a)}
function manta(g,r,b,dk,edge,eye,pod){r.hull=new THREE.Group();g.add(r.hull);P('sph',b,1.2,.34,1.5,0,0,0,r.hull);P('sph',dk,.7,.2,.9,0,.12,-.1,r.hull);
 for(const s of[-1,1])P('box',GLm(eye),.1,.05,.05,s*.22,.06,.7,r.hull);
 r.wings=[-1,1].map(s=>{const w=new THREE.Group();w.position.set(s*.5,0,0);r.hull.add(w);P('box',b,1.15,.06,1,s*.56,0,-.05,w);P('box',ADDM(edge),1.1,.02,.06,s*.56,0,.46,w);P('box',dk,.9,.07,.04,s*.5,.01,-.2,w);return w});
 r.tail=new THREE.Group();r.tail.position.z=-.7;r.hull.add(r.tail);P('box',dk,.1,.06,1.1,0,0,-.5,r.tail);P('oct',ADDM(edge),.16,.06,.3,0,0,-1.05,r.tail);
 r.pods=[-.3,0,.3].map(x=>P('sph',ADDM(pod),.2,.2,.2,x,-.18,.15,r.hull));
 r.bar=new THREE.Group();r.bar.position.set(0,-.25,.2);r.hull.add(r.bar);r.ch=charge(r.bar,.05);r.ch.material=ADDM(pod);r.mz=.2}
function anManta(e,dt,yy,f){const r=e.r,w=Math.sin(e.t*f);r.wings[0].rotation.z=w*.35;r.wings[1].rotation.z=-w*.35;r.tail.rotation.y=Math.sin(e.t*f*.5)*.3;
 r.hull.rotation.z=Math.sin(e.t*1.2)*.08;r.hull.rotation.x=-e.rc.x*.1;spr(e.rc,0,200,12,dt);r.pods.forEach((p,j)=>p.scale.setScalar(.2*(1+.3*Math.sin(e.t*6+j*2)+e.chg*.5)));return yy+w*.08}

/* ---------- FERROX: deserto di ruggine, macchine della miniera Halvar rimaste in servizio ---------- */
/* palette di lettura: scocca scura (col), strisce di pericolo gialle, metallo grigio, occhi rossi = ostili */
const FXam=()=>M(0xffb000),FXgy=()=>M(0x524c48),FXdk=()=>M(0x2a2522);/* opachi: il metallo lucido riflette il cielo e nella palette diventa rosa */
/* rotore: anello + pale; restituisce il gruppo pale da far girare */
function fxRotor(par,x,y,z,s,dk,gy){const h=new THREE.Group();h.position.set(x,y,z);par.add(h);P('tor',gy,s,s,1.8,0,0,0,h).rotation.x=Math.PI/2;P('cyl',dk,.08,.08,.08,0,0,0,h);
 const bl=new THREE.Group();h.add(bl);P('box',gy,s*.9,.016,.06,0,.02,0,bl);P('box',gy,.06,.016,s*.9,0,.02,0,bl);return bl}
spDef(0,'scarabeo','ferrocola','Ronzone',{col:0x3b302b,acc:0xffb000,boom:0xff6a00},
 (g,r,b,dk0)=>{const am=FXam(),gy=FXgy(),dk=FXdk();r.body=new THREE.Group();g.add(r.body);
  P('sph',b,.62,.36,.86,0,0,0,r.body);P('box',am,.44,.05,.5,0,.17,-.04,r.body);P('box',dk,.09,.054,.5,0,.172,-.04,r.body);
  P('cyl6',dk,.26,.12,.26,0,0,.42,r.body).rotation.x=Math.PI/2;r.eye=P('sph',GLm(0xff2a2a),.16,.16,.08,0,0,.49,r.body);
  r.rot=[];for(const sx of[-1,1])for(const sz of[-1,1]){const a=P('box',dk,.46,.05,.07,sx*.32,.05,sz*.26,r.body);a.rotation.y=-sx*sz*.62;r.rot.push(fxRotor(r.body,sx*.58,.1,sz*.46,.5,dk,gy))}
  r.claw=new THREE.Group();r.claw.position.set(0,-.2,.12);r.body.add(r.claw);P('box',dk,.08,.16,.08,0,-.05,0,r.claw);for(const s of[-1,1])P('box',gy,.04,.16,.04,s*.07,-.17,0,r.claw).rotation.z=s*.35;
  P('box',dk,.03,.3,.03,-.16,.3,-.3,r.body);r.ant=P('sph',GLm(0xff2a2a),.06,.06,.06,-.16,.46,-.3,r.body)},
 (e,dt,yy)=>{const r=e.r;for(const b of r.rot)b.rotation.y+=dt*38;r.body.rotation.x=.22+Math.sin(e.t*3)*.04;sBank(e,dt,.14);
  r.eye.scale.x=r.eye.scale.y=.16*(1+.15*Math.sin(e.t*9));r.ant.visible=Math.sin(e.t*7)>0;r.claw.rotation.x=Math.sin(e.t*2)*.25;return yy+Math.sin(e.t*4)*.07},
 {role:'Volatore',k:20,short:'Drone da rilevamento della miniera, con pinza e ottica rossa.',lore:'Mappava i filoni di ferro per la compagnia Halvar. Il sistema di sicurezza lo ha riconvertito: ora individua gli intrusi e ci si lancia contro.',tip:'Vola basso e dritto nella sua corsia: abbattilo prima che arrivi o spostati all’ultimo.'});
spDef(0,'sciame','limaglia','Frullino',{col:0x3b302b,acc:0xffb000,boom:0xffb000},
 (g,r,b,dk0)=>{const am=FXam(),gy=FXgy(),dk=FXdk(),wh=M(0xf2f2f2);
  r.saw=new THREE.Group();g.add(r.saw);P("cyl",M(0x55504c),.72,.04,.72,0,0,0,r.saw);P('cyl',dk,.34,.05,.34,0,0,0,r.saw);
  for(let i=0;i<10;i++){const a=i*Math.PI/5;P('box',wh,.11,.03,.07,Math.cos(a)*.37,0,Math.sin(a)*.37,r.saw).rotation.y=-a+.5}
  r.hub=new THREE.Group();g.add(r.hub);P('cyl6',b,.3,.18,.3,0,.1,0,r.hub);P('box',am,.34,.05,.1,0,.2,0,r.hub);r.eye=P('box',GLm(0xff2a2a),.16,.05,.04,0,.1,.15,r.hub);
  P('cone',dk,.16,.14,.16,0,-.08,0,r.hub).rotation.x=Math.PI;r.fl=P('cone',ADDM(0xff6a00),.1,.22,.1,0,-.24,0,g);r.fl.rotation.x=Math.PI},
 (e,dt,yy)=>{const r=e.r;r.saw.rotation.x=.42;r.saw.rotation.y+=dt*30;r.hub.rotation.x=.42;r.fl.scale.y=.22*(1+.35*Math.sin(e.t*31));
  sBank(e,dt,.15);sFx(e,dt,12,{vy:-.5,g:4,s0:.06,c:CC(0xffb000)});return yy+Math.sin(e.t*6)*.08},
 {role:'Sciame',k:25,short:'Disco da taglio volante: non viaggia mai da solo.',lore:'Tagliava le lamiere dei container della miniera. Senza più niente da tagliare, i dischi si muovono in branco e inseguono qualsiasi cosa di metallo che si muova.',tip:'Arrivano a zig-zag e in gruppo: le armi ad area li fermano tutti insieme.'});
spDef(0,'corazzato','trivellone','Frantumatore',{sk:'bullone',col:0x3b302b,acc:0xffb000,boom:0xff6a00},
 (g,r,b,dk0)=>{const am=FXam(),gy=FXgy(),dk=FXdk();r.tr=[-1,1].map(s=>makeTread(g,s*.66,dk,{L:1.15,r:.22,y:.24,w:.34,n:16,hub:gy,side:s}));
  P('box',b,1.16,.42,1.34,0,.62,0,g);P('box',dk,1.22,.08,1.4,0,.86,0,g);for(let i=0;i<6;i++)P('box',i&1?dk:am,.2,.1,.06,-.5+i*.2,.8,.7,g);
  r.rol=[];for(const[y,dir]of[[.3,1],[.58,-1]]){const rl=new THREE.Group();rl.position.set(0,y,.84);g.add(rl);P('cyl',gy,.26,.9,.26,0,0,0,rl).rotation.z=Math.PI/2;for(let i=0;i<6;i++){const a=i*1.047;P('box',dk,.82,.07,.07,0,Math.cos(a)*.14,Math.sin(a)*.14,rl)}rl.userData.dir=dir;r.rol.push(rl)}
  for(const s of[-1,1])P('box',dk,.08,.62,.42,s*.5,.45,.82,g);
  r.tur=new THREE.Group();r.tur.position.set(0,.95,-.05);g.add(r.tur);P('box',am,.74,.34,.64,0,.17,-.05,r.tur);P('box',dk,.78,.06,.68,0,.36,-.05,r.tur);
  P('box',M(0x0a6f88),.52,.12,.04,0,.2,.28,r.tur);r.vis=P('box',GLm(0xff2a2a),.36,.05,.05,0,.28,.29,r.tur);
  r.bcn=new THREE.Group();r.bcn.position.set(.25,.42,-.22);r.tur.add(r.bcn);P('cyl',dk,.1,.06,.1,0,0,0,r.bcn);P('box',GLm(0xffb000),.16,.07,.05,0,.06,0,r.bcn);
  r.bar=new THREE.Group();r.bar.position.set(0,.16,.32);r.tur.add(r.bar);P('cyl',dk,.16,.62,.16,0,0,.3,r.bar).rotation.x=Math.PI/2;P('cyl',gy,.22,.12,.22,0,0,.62,r.bar).rotation.x=Math.PI/2;r.ch=charge(r.bar,.72);r.mz=.8;
  for(const x of[-.38,-.2])P('cyl',dk,.1,.5,.1,x,1.1,-.56,g)},
 (e,dt,yy,vz)=>{const r=e.r;r.tr.forEach(t=>t.upd(vz*dt+Math.abs(e.vx)*dt));for(const rl of r.rol)rl.rotation.x+=dt*9*rl.userData.dir;sAim(e,dt,r.tur);
  r.bar.position.z=.32-Math.max(0,e.rc.x)*.25;r.vis.scale.x=1+e.chg*.4;r.bcn.rotation.y+=dt*6;sSmoke(e,dt,6,-.29,1.42,-.56,0x3a3a3a);return yy+Math.abs(Math.sin(e.t*12))*.015},
 {role:'Corazzato',k:10,short:'Frantoio cingolato con cannone da demolizione.',lore:'Macinava roccia giorno e notte. I rulli non si sono mai fermati e il cannone, nato per far franare le pareti, ora punta sul rover.',tip:'Lento ma robusto: colpiscilo da lontano e cambia corsia quando la mira rossa si accende.'});
spDef(0,'torretta','sentinella','Vedetta',{sk:'tracciante',col:0x3b302b,acc:0xffb000,boom:0xffb000},
 (g,r,b,dk0)=>{const am=FXam(),gy=FXgy(),dk=FXdk();P('cyl6',gy,1.0,.16,1.0,0,.08,0,g);
  for(let i=0;i<3;i++){const a=i*2.094+.5,sa=Math.sin(a),ca=Math.cos(a);P('box',dk,.1,.5,.1,sa*.42,.36,ca*.42,g).rotation.set(-ca*.55,0,sa*.55);P('box',dk,.2,.05,.2,sa*.55,.17,ca*.55,g)}
  P('cyl6',dk,.34,.3,.34,0,.32,0,g);r.ring=P('cyl6',am,.5,.08,.5,0,.46,0,g);
  r.tur=new THREE.Group();r.tur.position.set(0,.5,0);g.add(r.tur);P('box',b,.62,.36,.56,0,.18,0,r.tur);P('box',am,.64,.06,.3,0,.39,.08,r.tur);for(let i=0;i<3;i++)P('box',dk,.08,.062,.3,-.2+i*.2,.392,.08,r.tur);
  r.vis=P('box',GLm(0xff2a2a),.3,.06,.05,0,.26,.29,r.tur);for(const s of[-1,1])P('box',gy,.12,.22,.3,s*.37,.14,-.05,r.tur);
  r.dish=new THREE.Group();r.dish.position.set(0,.42,-.18);r.tur.add(r.dish);P('cyl',dk,.04,.22,.04,0,.1,0,r.dish);P('box',gy,.38,.16,.03,0,.25,0,r.dish);P('box',dk,.04,.04,.12,0,.25,.06,r.dish);r.ant=P('sph',GLm(0xff2a2a),.06,.06,.06,.19,.33,0,r.dish);
  r.bar=new THREE.Group();r.bar.position.set(0,.18,.3);r.tur.add(r.bar);for(const s of[-1,1]){P('cyl',dk,.11,.55,.11,s*.08,0,.27,r.bar).rotation.x=Math.PI/2;P('cyl',gy,.15,.08,.15,s*.08,0,.54,r.bar).rotation.x=Math.PI/2}r.ch=charge(r.bar,.6);r.mz=.64},
 (e,dt,yy)=>{const r=e.r;sAim(e,dt,r.tur);r.bar.position.z=.3-Math.max(0,e.rc.x)*.2;r.ring.rotation.y+=dt*(1+e.chg*8);r.vis.scale.x=1+e.chg*.5;
  r.dish.rotation.y+=dt*(2.2+e.chg*10);r.ant.visible=Math.sin(e.t*6)>-.3;return yy},
 {role:'Sentinella',k:12,short:'Torretta di cava su treppiede, con radar rotante.',lore:'Sorvegliava i depositi di minerale della Halvar. Il radar gira ancora: per lei chiunque entri nel suo raggio è un ladro da fermare.',tip:'Non si muove: aspetta il colpo, poi passa nella sua corsia.'});
spDef(0,'bombarda','zavorra','Benna Volante',{sk:'colata',col:0x3b302b,acc:0xff6a00,boom:0xff6a00,my:-.6},
 (g,r,b,dk0)=>{const am=FXam(),gy=FXgy(),dk=FXdk();r.hull=new THREE.Group();g.add(r.hull);
  P('box',b,.9,.32,1.2,0,0,0,r.hull);P('box',am,.92,.06,.5,0,.18,.2,r.hull);for(let i=0;i<4;i++)P('box',dk,.1,.062,.5,-.33+i*.22,.182,.2,r.hull);
  P('box',dk,.6,.12,.4,0,.2,-.32,r.hull);r.eye=P('box',GLm(0xff2a2a),.42,.06,.04,0,.02,.61,r.hull);
  r.rot=[];for(const sx of[-1,1])for(const sz of[-1,1]){P('box',dk,.5,.06,.08,sx*.55,.08,sz*.45,r.hull);r.rot.push(fxRotor(r.hull,sx*.86,.16,sz*.6,.62,dk,gy))}
  r.skip=new THREE.Group();r.skip.position.set(0,-.16,0);r.hull.add(r.skip);for(const s of[-1,1])P('box',dk,.03,.36,.03,s*.3,-.18,0,r.skip);
  const bk=new THREE.Group();bk.position.y=-.46;r.skip.add(bk);P('box',gy,.74,.06,.6,0,-.13,0,bk);
  for(const s of[-1,1]){P('box',am,.06,.28,.6,s*.37,0,0,bk);P('box',am,.74,.28,.06,0,0,s*.3,bk)}P('box',dk,.8,.05,.66,0,.15,0,bk);
  r.pods=[-.2,0,.2].map(x=>P('sph',ADDM(0xff6a00),.22,.18,.22,x,.08,0,bk));
  r.bar=new THREE.Group();r.bar.position.set(0,-.2,0);bk.add(r.bar);r.ch=charge(r.bar,0);r.ch.material=ADDM(0xff9a2f);r.mz=.2},
 (e,dt,yy)=>{const r=e.r;for(const b of r.rot)b.rotation.y+=dt*34;r.hull.rotation.z=Math.sin(e.t*1.3)*.06;r.hull.rotation.x=Math.sin(e.t*1.1)*.04;spr(e.rc,0,200,12,dt);
  r.skip.rotation.x=Math.sin(e.t*1.6)*.12-e.rc.x*.12;r.skip.rotation.z=Math.sin(e.t*1.25)*.08;r.pods.forEach((p,j)=>p.scale.setScalar(.2*(1+.3*Math.sin(e.t*6+j*2)+e.chg*.5)));return yy+Math.sin(e.t*2)*.1},
 {role:'Bombardiere',k:12,short:'Gru a quattro rotori con una benna di minerale incandescente.',lore:'Portava il minerale dalla fornace ai treni merci. Ora rovescia il carico rovente su chiunque attraversi il cantiere.',tip:'Il minerale cade davanti a lei: guarda l’ombra a terra e spostati.'});

/* ---------- NIVALIS: ghiaccio eterno, la vita esce dalla salamoia solo per cacciare calore ---------- */
spDef(1,'scarabeo','brinalide','Brinalide',{col:0xdff6ff,acc:0x7a5cff,boom:0x9ff3ff,ek:'ei'},
 (g,r,b,dk)=>{P('oct',b,.36,.36,1.1,0,0,0,g);P('sph',M(0x9fd0f0),.36,.34,.36,0,.02,.5,g);for(const s of[-1,1]){P('sph',GLm(0x7a5cff),.12,.12,.12,s*.13,.06,.62,g);P('box',MS(0xdff6ff),.02,.02,.45,s*.08,.22,.8,g).rotation.x=-.6}
  r.fw=[];for(const s of[-1,1])for(const k of[0,1]){const w=new THREE.Group();w.position.set(s*.12,.06,k?-.2:.12);P('box',TRm(0x9ff3ff,.5),k?.7:.95,.02,k?.45:.6,s*(k?.35:.48),0,0,w);P('box',MS(0xffffff),k?.7:.95,.03,.03,s*(k?.35:.48),.01,k?.2:.28,w);g.add(w);r.fw.push({w,s,k})}},
 (e,dt,yy)=>{e.r.fw.forEach(o=>o.w.rotation.z=o.s*(Math.sin(e.t*16+o.k*.6)*.65+.15));sBank(e,dt);sFx(e,dt,10,{vy:-.6,life:.5,s0:.05,c:CC(0xdff6ff),scroll:1});return yy+Math.sin(e.t*4)*.14},
 {role:'Volatore',k:20,short:'Falena di ghiaccio attirata dal calore.',lore:'Le ali sono lamine di brina sottilissime. Vola verso qualunque fonte di calore e la congela per nutrirsene lentamente.',tip:'È fragile: bastano pochi colpi, ma arriva in fretta.'});
spDef(1,'sciame','nevischio','Nevischio',{col:0xffffff,acc:0x9ff3ff,boom:0xdff6ff,ek:'ei'},
 (g,r,b,dk)=>{r.fl=new THREE.Group();g.add(r.fl);for(let i=0;i<6;i++){const arm=new THREE.Group();arm.rotation.z=i*1.047;r.fl.add(arm);P('box',b,.06,.42,.04,0,.21,0,arm);for(const s of[-1,1])P('box',MS(0xdff6ff),.04,.16,.03,s*.06,.3,0,arm).rotation.z=-s*.7}r.core=P('oct',GLm(0x9ff3ff),.18,.18,.18,0,0,0,g)},
 (e,dt,yy)=>{const r=e.r;r.fl.rotation.z+=dt*4;r.fl.rotation.y=Math.sin(e.t*2)*.5;r.core.rotation.y+=dt*6;r.core.scale.setScalar(.18*(1+.3*Math.sin(e.t*12)));sBank(e,dt,.15);sFx(e,dt,12,{vy:-.4,s0:.05,c:CC(0xffffff)});return yy+Math.sin(e.t*6)*.08},
 {role:'Sciame',k:25,short:'Cristallo di neve animato da una scintilla fredda.',lore:'Ogni fiocco è un individuo; durante le tormente si radunano a centinaia. Ruotano senza sosta per non sciogliersi.',tip:'Si muove a onde: anticipa la curva invece di inseguirlo.'});
spDef(1,'corazzato','zannagelo','Zannagelo',{sk:'zanna',col:0x6a8ab0,acc:0x9ff3ff,boom:0x9ff3ff,ek:'ei',my:.75},
 (g,r,b,dk)=>{r.body=new THREE.Group();g.add(r.body);P('sph',b,1.4,.9,1.6,0,.75,-.1,r.body);P('sph',MS(0xdff6ff),1.2,.32,1.3,0,1.12,-.15,r.body);for(let i=0;i<5;i++)P('oct',M(0x9ff3ff),.18,.5,.18,(i%2?.2:-.2),1.25,-.55+i*.22,r.body);
  r.legs=[];for(const z of[-.5,.35])for(const s of[-1,1]){const l=new THREE.Group();l.position.set(s*.45,.45,z);P('box',MS(0x3a4a6a),.3,.45,.3,0,-.22,0,l);g.add(l);r.legs.push(l)}
  r.tur=new THREE.Group();r.tur.position.set(0,.8,.65);g.add(r.tur);P('sph',b,.7,.55,.6,0,0,.1,r.tur);for(const s of[-1,1]){P('box',GLm(0x9ff3ff),.1,.05,.04,s*.17,.1,.38,r.tur);P('cone',MS(0xffffff),.08,.5,.08,s*.16,-.32,.3,r.tur).rotation.x=Math.PI+.25}
  r.bar=new THREE.Group();r.bar.position.set(0,-.05,.38);r.tur.add(r.bar);r.ch=charge(r.bar,.05);r.ch.material=ADDM(0x9ff3ff);r.mz=1},
 (e,dt,yy)=>{const r=e.r;walk4(e,6,.35);r.body.rotation.z=Math.sin(e.t*6)*.04;sAim(e,dt,r.tur);r.tur.position.z=.65-Math.max(0,e.rc.x)*.15;if(e.chg>0)sSmoke(e,dt,20,0,.8,1,0xdff6ff);return yy+Math.abs(Math.sin(e.t*6))*.04},
 {role:'Corazzato',k:10,short:'Bestione corazzato con zanne di ghiaccio.',lore:'Rompe la crosta con le zanne per raggiungere le sacche di salamoia. Sputa schegge gelate contro chiunque invada il suo territorio.',tip:'La testa mira prima di sparare: spostati quando il respiro si fa visibile.'});
spDef(1,'torretta','guglia','Guglia di brina',{sk:'fiocco',col:0xcfe6f7,acc:0x9ff3ff,boom:0x9ff3ff,ek:'ei',my:.95},
 (g,r,b,dk)=>{P('cone',b,.9,1.9,.9,0,.95,-.25,g);for(let i=0;i<5;i++){const a=i*1.257;P('oct',M(0x9fd0f0),.28,.7,.28,Math.cos(a)*.5,.3,Math.sin(a)*.5,g).rotation.z=Math.cos(a)*.4}
  r.ring=P('tor',MS(0xffffff),1.1,1.1,1.1,0,.15,0,g);r.ring.rotation.x=Math.PI/2;
  r.tur=new THREE.Group();r.tur.position.set(0,.95,.1);g.add(r.tur);P('ico',M(0x9fd0f0),.5,.5,.5,0,0,0,r.tur);r.vis=P('sph',GLm(0x9ff3ff),.2,.2,.12,0,0,.24,r.tur);
  r.bar=new THREE.Group();r.bar.position.set(0,0,.25);r.tur.add(r.bar);r.ch=charge(r.bar,.1);r.ch.material=ADDM(0x9ff3ff);r.mz=.4},
 (e,dt,yy)=>{const r=e.r;sAim(e,dt,r.tur);r.tur.rotation.x=Math.sin(e.t*2)*.08;r.ring.rotation.z+=dt*(1+e.chg*6);r.vis.scale.setScalar(.2*(1+e.chg*.6));return yy},
 {role:'Sentinella',k:12,short:'Stalagmite cosciente con un occhio di ghiaccio.',lore:'Cresce di un dito ogni secolo e non perde mai la pazienza. Quando sente calore, lancia frammenti dalla punta.',tip:'Ferma e paziente: approfitta della pausa tra un tiro e l’altro.'});
spDef(1,'bombarda','aurelia','Aurelia polare',{sk:'aurora',col:0x9ff3ff,acc:0xdff6ff,boom:0xdff6ff,ek:'ei'},
 (g,r,b,dk)=>{r.hull=new THREE.Group();g.add(r.hull);r.bell=P('sph',TRm(0x9ff3ff,.7),1.5,.9,1.5,0,.15,0,r.hull);P('sph',b,.5,.4,.5,0,.15,0,r.hull);P('sph',GLm(0xdff6ff),.28,.24,.28,0,.18,0,r.hull);P('tor',MS(0xdff6ff),1.45,1.45,1.2,0,-.15,0,r.hull).rotation.x=Math.PI/2;
  r.ten=[];for(let i=0;i<8;i++){const a=i*.785,t=new THREE.Group();t.position.set(Math.cos(a)*.5,-.2,Math.sin(a)*.5);r.hull.add(t);P('box',TRm(0xdff6ff,.75),.05,.7,.05,0,-.35,0,t);r.ten.push(t)}
  r.bar=new THREE.Group();r.bar.position.set(0,-.3,0);r.hull.add(r.bar);r.ch=charge(r.bar,0);r.ch.material=ADDM(0x9ff3ff);r.mz=.2},
 (e,dt,yy)=>{const r=e.r,p=Math.sin(e.t*3);r.bell.scale.set(1.5*(1+.08*p),.9*(1-.12*p),1.5*(1+.08*p));r.ten.forEach((t,j)=>{t.rotation.x=Math.sin(e.t*3+j)*.35;t.rotation.z=Math.cos(e.t*2.6+j)*.3});r.hull.rotation.z=Math.sin(e.t*1.2)*.06;spr(e.rc,0,200,12,dt);return yy+Math.sin(e.t*1.5)*.15+p*.05},
 {role:'Bombardiere',k:12,short:'Medusa polare che fluttua nel vento gelido.',lore:'Galleggia sulle correnti fredde come nel mare che un tempo copriva il pianeta. Lascia cadere sfere di ghiaccio che esplodono al contatto.',tip:'Le sue bombe sono lente: segui l’ombra e cambia corsia con calma.'});

/* ---------- VIRIDIA: giungla acida collegata da una rete di spore ---------- */
spDef(2,'scarabeo','smeraldina','Smeraldina',{col:0x3c9a2a,acc:0xd8ff3c,boom:0x8ad62a,ek:'ea'},
 (g,r,b,dk)=>{P('sph',b,.95,.5,1.1,0,0,0,g);r.ely=[-1,1].map(s=>{const p=new THREE.Group();p.position.set(s*.05,.18,-.05);g.add(p);P('oct',M(0x8ad62a),.5,.12,1.1,s*.26,0,0,p);P('box',MS(0x1f5a18),.03,.13,.9,s*.26,.02,0,p);return p});
  P('cone',MS(0x1f5a18),.1,.45,.1,0,.2,.6,g).rotation.x=1.1;for(const s of[-1,1])P('sph',GLm(0xd8ff3c),.11,.11,.11,s*.18,.08,.5,g);
  r.wings=[-1,1].map(s=>{const w=new THREE.Group();w.position.set(s*.2,.2,-.1);P('box',TRm(0xd8ff3c,.45),.8,.02,.5,s*.4,0,-.05,w);g.add(w);return w});bugLegs(g,r,dk)},
 (e,dt,yy)=>anBug(e,dt,yy,38,.65),
 {role:'Volatore',k:20,short:'Coleottero iridescente con le elitre a forma di foglia.',lore:'Resta immobile tra le foglie finché non sente vibrazioni. Con il corno spezza i gusci degli altri insetti.',tip:'Arriva in fila con altri: spara lungo la corsia.'});
spDef(2,'sciame','moscerini','Nube di moscerini',{col:0x2a3a20,acc:0xd8ff3c,boom:0xd8ff3c,ek:'ea'},
 (g,r,b,dk)=>{r.core=P('sph',b,.22,.22,.22,0,0,0,g);r.gn=[];for(let i=0;i<10;i++)r.gn.push({m:P('sph',GLm(i%3?0xd8ff3c:0x8ad62a),.13,.13,.13,0,0,0,g),a:rnd(0,6),b:rnd(0,6),s:rnd(2,4),rr:rnd(.2,.48)})},
 (e,dt,yy)=>{e.r.gn.forEach(o=>{const a=e.t*o.s+o.a;o.m.position.set(Math.cos(a)*o.rr,Math.sin(a*1.3+o.b)*o.rr*.8,Math.sin(a)*o.rr)});sBank(e,dt,.15);sFx(e,dt,8,{s0:.05,c:CC(0xd8ff3c)});return yy+Math.sin(e.t*7)*.08},
 {role:'Sciame',k:25,short:'Nuvola di moscerini luminosi e acidi.',lore:'Vivono pochi giorni ma nascono a milioni. La rete di spore li guida verso chiunque disturbi la foresta.',tip:'Una raffica ampia li elimina tutti insieme.'});
spDef(2,'corazzato','testuggine','Testuggine muschiata',{sk:'seme',col:0x4a6a30,acc:0xd8ff3c,boom:0x8ad62a,ek:'ea',my:.55},
 (g,r,b,dk)=>{P('sph',b,1.5,.9,1.6,0,.55,-.05,g);for(let i=0;i<6;i++){const a=i*1.047;P('sph',MS(0x3c9a2a),.42,.24,.42,Math.cos(a)*.38,.92,Math.sin(a)*.42-.05,g)}
  r.fw=new THREE.Group();r.fw.position.set(.25,1.02,-.2);g.add(r.fw);P('cyl',MS(0x1f5a18),.04,.35,.04,0,.17,0,r.fw);for(let i=0;i<5;i++){const a=i*1.257,p=P('box',M(0xff3cac),.09,.04,.24,Math.cos(a)*.11,.36,Math.sin(a)*.11,r.fw);p.rotation.y=-a+Math.PI/2}P('sph',GLm(0xff8800),.1,.1,.1,0,.38,0,r.fw);
  r.legs=[];for(const z of[-.45,.4])for(const s of[-1,1]){const l=new THREE.Group();l.position.set(s*.6,.35,z);P('cyl',MS(0x2a3a20),.26,.4,.26,0,-.15,0,l);g.add(l);r.legs.push(l)}
  r.tur=new THREE.Group();r.tur.position.set(0,.55,.82);g.add(r.tur);P('sph',MS(0x7a4a1a),.45,.38,.5,0,0,.1,r.tur);for(const s of[-1,1])P('sph',GLm(0xd8ff3c),.08,.08,.08,s*.14,.08,.32,r.tur);
  r.bar=new THREE.Group();r.bar.position.set(0,-.02,.35);r.tur.add(r.bar);r.ch=charge(r.bar,.05);r.ch.material=ADDM(0x8ad62a);r.mz=1.2},
 (e,dt,yy)=>{const r=e.r;walk4(e,5,.3);sAim(e,dt,r.tur);r.tur.position.z=.82-Math.max(0,e.rc.x)*.12;r.fw.rotation.z=Math.sin(e.t*2)*.15;return yy+Math.abs(Math.sin(e.t*5))*.03},
 {role:'Corazzato',k:10,short:'Tartaruga coperta di muschio, con un fiore sul guscio.',lore:'Porta sulla schiena un giardino che la nutre. Dalla bocca spara semi acidi per far crescere nuove piante dentro i nemici.',tip:'Il guscio è duro: insisti, tanto è lenta.'});
spDef(2,'torretta','spinarola','Spinarola',{sk:'aculeo',col:0x3c9a2a,acc:0xff3cac,boom:0x8ad62a,ek:'ea',my:1.2},
 (g,r,b,dk)=>{P('sph',MS(0x7a4a1a),1.2,.3,1.2,0,0,0,g);P('cyl6',b,.62,1.1,.62,0,.55,0,g);for(const s of[-1,1]){P('cyl6',b,.26,.3,.26,s*.4,.55,0,g);P('cyl6',b,.24,.45,.24,s*.52,.8,0,g)}
  for(let i=0;i<14;i++){const a=i*.9,y=.2+(i%5)*.2;P('cone',MS(0xffffff),.04,.14,.04,Math.cos(a)*.32,y,Math.sin(a)*.32,g)}
  r.tur=new THREE.Group();r.tur.position.set(0,1.15,0);g.add(r.tur);r.pet=[];for(let i=0;i<6;i++){const pg=new THREE.Group();pg.rotation.y=i*1.047;r.tur.add(pg);const pv=new THREE.Group();pv.position.z=.1;pg.add(pv);P('box',M(0xff3cac),.16,.04,.36,0,0,.18,pv);r.pet.push(pv)}
  r.vis=P('sph',GLm(0xd8ff3c),.24,.24,.24,0,.05,0,r.tur);r.bar=new THREE.Group();r.bar.position.set(0,.05,.2);r.tur.add(r.bar);r.ch=charge(r.bar,.05);r.ch.material=ADDM(0xd8ff3c);r.mz=.35},
 (e,dt,yy)=>{const r=e.r;sAim(e,dt,r.tur);r.pet.forEach((p,j)=>p.rotation.x=-.5-e.chg*.7+Math.sin(e.t*3+j)*.06);r.vis.scale.setScalar(.24*(1+e.chg*.4));return yy},
 {role:'Sentinella',k:12,short:'Cactus carnivoro che lancia spine acide.',lore:'Il fiore in cima si apre solo per prendere la mira. Le spine sono semi: dove cadono, nasce un’altra spinarola.',tip:'Quando i petali si spalancano, il colpo sta per partire.'});
spDef(2,'bombarda','vescicola','Vescicola',{sk:'bolla',col:0x2a3a20,acc:0xd8ff3c,boom:0xd8ff3c,ek:'ea'},
 (g,r,b,dk)=>{r.hull=new THREE.Group();g.add(r.hull);r.sac=P('sph',TRm(0x8ad62a,.7),1.4,1.2,1.4,0,.15,0,r.hull);for(let i=0;i<3;i++)P('tor',MS(0x1f5a18),1.42,1.22,1.42,0,.15,0,r.hull).rotation.y=i*1.047;P('sph',GLm(0xd8ff3c),.42,.42,.42,0,.15,0,r.hull);
  P('cone',b,.6,.4,.6,0,-.55,0,r.hull).rotation.x=Math.PI;r.pods=[-.22,0,.22].map(x=>P('sph',MS(0x7a4a1a),.2,.26,.2,x,-.72,0,r.hull));
  r.fins=[-1,1].map(s=>{const f=new THREE.Group();f.position.set(s*.66,.05,0);r.hull.add(f);P('oct',M(0x3c9a2a),.5,.06,.3,s*.25,0,0,f);return f});
  r.bar=new THREE.Group();r.bar.position.set(0,-.72,0);r.hull.add(r.bar);r.ch=charge(r.bar,0);r.ch.material=ADDM(0xd8ff3c);r.mz=.2},
 (e,dt,yy)=>{const r=e.r,p=Math.sin(e.t*2.4);r.sac.scale.set(1.4*(1+.07*p),1.2*(1+.1*p),1.4*(1+.07*p));r.fins.forEach((f,i)=>f.rotation.z=(i?1:-1)*Math.sin(e.t*7)*.4);r.pods.forEach((q,j)=>q.scale.y=.26*(1+.25*Math.sin(e.t*5+j)+e.chg*.5));spr(e.rc,0,200,12,dt);return yy+Math.sin(e.t*1.6)*.15},
 {role:'Bombardiere',k:12,short:'Vescica di gas che sgancia semi esplosivi.',lore:'Si gonfia dei gas della giungla e galleggia sopra le chiome. I semi che porta scoppiano spargendo acido.',tip:'Colpiscila prima che arrivi sopra di te.'});

/* ---------- PYROS: vita minerale che si nutre del calore delle colate ---------- */
spDef(3,'scarabeo','tizzone','Tizzone',{col:0x2a1a17,acc:0xff6a00,boom:0xff6a00,ek:'el'},
 (g,r,b,dk)=>{P('dode',b,.95,.55,1.1,0,0,0,g);for(let i=0;i<5;i++)P('box',ADDM(0xff6a00),.04,.04,.55,-.3+i*.15,.26,rnd(-.15,.15),g).rotation.y=rnd(-.8,.8);for(const s of[-1,1])P('sph',GLm(0xfff07a),.1,.1,.1,s*.16,.08,.52,g);
  r.wings=[-1,1].map(s=>{const w=new THREE.Group();w.position.set(s*.25,.2,-.05);P('box',ADDM(0xff6a00),.75,.02,.42,s*.38,0,0,w);P('box',GLm(0xffb000),.55,.03,.2,s*.3,.01,.05,w);g.add(w);return w});bugLegs(g,r,dk)},
 (e,dt,yy)=>{sFx(e,dt,16,{vy:1,g:-2,s0:.06,c:CC(Math.random()<.5?0xffb000:0xff6a00),scroll:1});return anBug(e,dt,yy,36,.6)},
 {role:'Volatore',k:20,short:'Coleottero di brace con crepe incandescenti.',lore:'Si scalda volando sopra le colate; se si ferma troppo a lungo si spegne e diventa pietra.',tip:'Lascia una scia di scintille: seguila per capire dove sta andando.'});
spDef(3,'sciame','faville','Faville',{col:0x4a3a3a,acc:0xffb000,boom:0xffb000,ek:'el'},
 (g,r,b,dk)=>{r.core=P('ico',b,.3,.3,.3,0,0,0,g);r.glow=P('sph',ADDM(0xff6a00),.4,.4,.4,0,0,0,g);r.sp=[];for(let i=0;i<6;i++)r.sp.push(P('box',GLm(i%2?0xffb000:0xfff07a),.08,.08,.08,0,0,0,g))},
 (e,dt,yy)=>{const r=e.r;r.core.rotation.x+=dt*3;r.core.rotation.y+=dt*4;r.glow.scale.setScalar(.4*(.8+.4*Math.random()));r.sp.forEach((s,j)=>{const a=e.t*7+j*1.05;s.position.set(Math.cos(a)*.4,Math.sin(a*1.7)*.25,Math.sin(a)*.4)});sBank(e,dt,.15);sFx(e,dt,16,{vy:.8,s0:.05,c:CC(0xffb000)});return yy+Math.sin(e.t*6)*.08},
 {role:'Sciame',k:25,short:'Nugolo di scintille vive attorno a un sasso rovente.',lore:'Nascono dalle esplosioni dei geyser e vivono finché resta calore. Danzano attorno a un nucleo di roccia per non disperdersi.',tip:'Zig-zagano veloci: meglio le armi a raffica.'});
spDef(3,'corazzato','basaltoide','Basaltoide',{sk:'masso',col:0x4a3a3a,acc:0xff6a00,boom:0xff6a00,ek:'el',my:.55},
 (g,r,b,dk)=>{P('box',b,1.3,.55,1.5,0,.6,0,g);r.belly=P('box',ADDM(0xff6a00),1.1,.06,1.3,0,.32,0,g);
  const cols=[[-.4,-.4,.7],[0,-.45,1],[.4,-.35,.8],[-.3,.05,.9],[.15,0,1.2],[.45,.15,.6],[-.1,.45,.7]];for(const c of cols){P('cyl6',MS(0x2a1a17),.32,c[2],.32,c[0],.88+c[2]/2,c[1],g);P('cyl6',MS(0x6a4a3a),.3,.04,.3,c[0],.9+c[2],c[1],g)}
  r.legs=[];for(const z of[-.5,0,.5])for(const s of[-1,1]){const l=new THREE.Group();l.position.set(s*.7,.4,z);P('box',MS(0x2a1a17),.2,.45,.2,s*.1,-.18,0,l).rotation.z=s*.3;g.add(l);r.legs.push(l)}
  r.tur=new THREE.Group();r.tur.position.set(0,.6,.85);g.add(r.tur);P('dode',MS(0x2a1a17),.55,.45,.5,0,0,.05,r.tur);r.vis=P('box',GLm(0xff6a00),.3,.06,.04,0,-.06,.3,r.tur);
  r.bar=new THREE.Group();r.bar.position.set(0,-.05,.3);r.tur.add(r.bar);r.ch=charge(r.bar,.05);r.ch.material=ADDM(0xff6a00);r.mz=1.15},
 (e,dt,yy)=>{const r=e.r;r.legs.forEach((l,j)=>l.rotation.x=Math.sin(e.t*7+j*1.05)*.35);sAim(e,dt,r.tur);r.belly.scale.y=.06*(1+.6*Math.sin(e.t*3));r.vis.scale.x=1+e.chg*.5;sSmoke(e,dt,3,rnd(-.4,.4),1.8,0,0x2d2220);return yy+Math.abs(Math.sin(e.t*7))*.02},
 {role:'Corazzato',k:10,short:'Crostaceo con colonne di basalto sul dorso.',lore:'Il dorso è fatto di prismi di lava raffreddata. Il ventre resta fuso e alimenta il cannone che porta nella bocca.',tip:'Lento e corazzato: tienilo a distanza e non fermarti nella sua corsia.'});
spDef(3,'torretta','fumarola','Fumarola',{sk:'lapillo',col:0x4a3a3a,acc:0xff6a00,boom:0xff6a00,ek:'el',my:1.35},
 (g,r,b,dk)=>{P('cyl',MS(0x2a1a17),1.3,.3,1.3,0,.15,0,g);P('cyl',b,.95,.6,.95,0,.55,0,g);P('cyl',b,.7,.4,.7,0,1,0,g);for(let i=0;i<4;i++){const a=i*1.571+.4;P('box',ADDM(0xff6a00),.05,.5,.05,Math.cos(a)*.44,.6,Math.sin(a)*.44,g)}
  r.tur=new THREE.Group();r.tur.position.set(0,1.22,0);g.add(r.tur);P('tor',MS(0x2a1a17),.75,.75,1.4,0,0,0,r.tur).rotation.x=Math.PI/2;r.vis=P('cyl',ADDM(0xff6a00),.5,.05,.5,0,.02,0,r.tur);
  r.bar=new THREE.Group();r.bar.position.set(0,.1,.15);r.tur.add(r.bar);r.ch=charge(r.bar,.05);r.ch.material=ADDM(0xffb000);r.mz=.3},
 (e,dt,yy)=>{const r=e.r;sAim(e,dt,r.tur);r.vis.scale.set(.5*(1+e.chg*.4),.05,.5*(1+e.chg*.4));sSmoke(e,dt,4+e.chg*10,0,1.4,0,0x2d2220);return yy},
 {role:'Sentinella',k:12,short:'Camino vulcanico che sputa lava.',lore:'Più che una creatura è un organo del pianeta: respira fumo e tossisce magma contro tutto ciò che si muove.',tip:'Prima di sparare il cratere si illumina e fuma di più.'});
spDef(3,'bombarda','cenerario','Cenerario',{sk:'cenere',col:0x4a3a3a,acc:0xffb000,boom:0xff6a00,ek:'el'},
 (g,r,b,dk)=>manta(g,r,b,dk,0xff6a00,0xfff07a,0xff6a00),
 (e,dt,yy)=>{sSmoke(e,dt,4,rnd(-.8,.8),e.m.position.y,-.4,0x4a3a3a);return anManta(e,dt,yy,3)},
 {role:'Bombardiere',k:12,short:'Manta di cenere che plana sulle correnti calde.',lore:'Si nutre dei fumi delle eruzioni e lascia cadere grumi di lava raccolti in volo.',tip:'Quando le sacche sotto il ventre si gonfiano, sta per sganciare.'});

/* ---------- UMBRA: cristalli che pensano, la luce è cibo ---------- */
spDef(4,'scarabeo','scheggia','Scheggia',{col:0x5a10b0,acc:0x00ff9a,boom:0xff00d8,ek:'ev'},
 (g,r,b,dk)=>{P('oct',b,.5,.5,1.3,0,0,0,g);P('oct',M(0xa020ff),.3,.3,.8,0,.12,-.1,g);P('box',GLm(0x00ff9a),.22,.06,.05,0,.05,.6,g);
  r.wings=[-1,1].map(s=>{const w=new THREE.Group();w.position.set(s*.18,.05,0);P('oct',TRm(0xff7ae0,.7),.9,.04,.4,s*.45,0,0,w);g.add(w);return w})},
 (e,dt,yy)=>{const r=e.r;r.wings[0].rotation.z=Math.sin(e.t*20)*.5+.1;r.wings[1].rotation.z=-r.wings[0].rotation.z;sBank(e,dt);e.m.rotation.x=.1;sFx(e,dt,8,{s0:.06,c:CC(0xff7ae0)});return yy+Math.sin(e.t*4)*.12},
 {role:'Volatore',k:20,short:'Frammento di cristallo che vola con ali prismatiche.',lore:'È un pensiero staccato dalla mente di Umbra. Cerca la luce per ricordare chi era.',tip:'Veloce e leggera: basta un colpo pieno.'});
spDef(4,'sciame','lucciole','Lucciole del vuoto',{col:0x100620,acc:0xff7ae0,boom:0xff00d8,ek:'ev'},
 (g,r,b,dk)=>{r.core=P('ico',b,.35,.35,.35,0,0,0,g);r.ring=P('tor',GLm(0xa020ff),.9,.9,.9,0,0,0,g);r.sp=[];for(let i=0;i<4;i++)r.sp.push(P('oct',GLm(0xff7ae0),.12,.2,.12,0,0,0,g))},
 (e,dt,yy)=>{const r=e.r;r.core.rotation.y+=dt*2;r.ring.rotation.x+=dt*2.5;r.ring.rotation.y+=dt*1.5;r.sp.forEach((s,j)=>{const a=e.t*3+j*1.571;s.position.set(Math.cos(a)*.45,Math.sin(a*2)*.15,Math.sin(a)*.45);s.rotation.y+=dt*5});sBank(e,dt,.15);return yy+Math.sin(e.t*5)*.1},
 {role:'Sciame',k:25,short:'Luci del vuoto che orbitano attorno a un nucleo buio.',lore:'Ruotano senza sosta per non spegnersi. Insieme formano piccole costellazioni affamate.',tip:'Si muovono a onde larghe: aspetta che tornino verso il centro.'});
spDef(4,'corazzato','monolite','Monolite errante',{sk:'gravita',col:0x2a0a5a,acc:0xa020ff,boom:0xa020ff,ek:'ev',my:2.1},
 (g,r,b,dk)=>{r.body=new THREE.Group();g.add(r.body);P('box',b,.9,1.5,.7,0,1.2,0,r.body);r.runes=[];for(let i=0;i<4;i++)r.runes.push(P('box',ADDM(0xa020ff),.5-i*.08,.04,.02,0,.75+i*.28,.36,r.body));for(const s of[-1,1])P('oct',M(0x6a4aa0),.25,.6,.25,s*.55,1.1,0,r.body);
  r.legs=[];for(const z of[-.25,.25])for(const s of[-1,1]){const l=new THREE.Group();l.position.set(s*.35,.55,z);P('oct',MS(0x3a2a6a),.18,.9,.18,0,-.3,0,l);g.add(l);r.legs.push(l)}
  r.tur=new THREE.Group();r.tur.position.set(0,2.05,0);g.add(r.tur);P('oct',M(0xff7ae0),.45,.6,.45,0,.1,0,r.tur);r.vis=P('box',GLm(0x00ff9a),.25,.05,.04,0,.05,.22,r.tur);
  r.bar=new THREE.Group();r.bar.position.set(0,.05,.2);r.tur.add(r.bar);r.ch=charge(r.bar,.05);r.ch.material=ADDM(0xa020ff);r.mz=.4},
 (e,dt,yy)=>{const r=e.r;walk4(e,4,.3);r.body.position.y=Math.abs(Math.sin(e.t*4))*.06;r.runes.forEach((q,j)=>q.scale.x=(.5-j*.08)*(.6+.4*Math.sin(e.t*3+j)));sAim(e,dt,r.tur);r.tur.position.y=2.05+Math.sin(e.t*2)*.06+r.body.position.y;return yy},
 {role:'Corazzato',k:10,short:'Monolite di cristallo che cammina.',lore:'Le rune sul corpo sono memorie della mente antica. Cammina verso la luce più forte e la assorbe con il cristallo in cima.',tip:'È alto e facile da colpire, ma resiste a lungo: inizia presto.'});
spDef(4,'torretta','prisma','Prisma sentinella',{sk:'rifrazione',col:0x6a4aa0,acc:0xff7ae0,boom:0xff00d8,ek:'ev',my:1.2},
 (g,r,b,dk)=>{P('cyl6',MS(0x1a1040),1,.25,1,0,.12,0,g);P('cyl6',GLm(0xa020ff),1.05,.04,1.05,0,.26,0,g);for(let i=0;i<3;i++){const a=i*2.094;P('oct',MS(0x3a2a6a),.14,.5,.14,Math.cos(a)*.4,.45,Math.sin(a)*.4,g)}
  r.tur=new THREE.Group();r.tur.position.set(0,1.2,0);g.add(r.tur);r.pr=P('oct',b,.6,1,.6,0,0,0,r.tur);r.vis=P('oct',GLm(0xff7ae0),.2,.32,.2,0,0,.18,r.tur);r.ring=P('tor',MS(0xff7ae0),1,1,1,0,0,0,r.tur);r.ring.rotation.x=Math.PI/2;
  r.bar=new THREE.Group();r.bar.position.set(0,0,.3);r.tur.add(r.bar);r.ch=charge(r.bar,.05);r.ch.material=ADDM(0xff7ae0);r.mz=.4},
 (e,dt,yy)=>{const r=e.r;sAim(e,dt,r.tur);r.tur.position.y=1.2+Math.sin(e.t*2)*.08;r.ring.rotation.z+=dt*(1+e.chg*6);r.vis.scale.setScalar(1+e.chg*.6);return yy},
 {role:'Sentinella',k:12,short:'Prisma sospeso che rifrange la luce in colpi.',lore:'Raccoglie ogni bagliore e lo restituisce concentrato. Non dorme e non si sposta mai.',tip:'Mira lentamente: spostati quando il nucleo si accende.'});
spDef(4,'bombarda','ombra','Ombra alata',{sk:'ombra',col:0x100620,acc:0xa020ff,boom:0xa020ff,ek:'ev'},
 (g,r,b,dk)=>{manta(g,r,b,dk,0xa020ff,0x00ff9a,0xff7ae0);for(let i=0;i<4;i++)P('oct',M(0x6a4aa0),.14,.36,.14,-.3+i*.2,-.22,-.25,r.hull).rotation.x=Math.PI},
 (e,dt,yy)=>{sFx(e,dt,6,{s0:.06,c:CC(0xa020ff),scroll:1});return anManta(e,dt,yy,2.4)},
 {role:'Bombardiere',k:12,short:'Manta del vuoto con il ventre di cristalli.',lore:'Nuota nel buio tra le stelle di Umbra. Lascia cadere schegge che esplodono in lampi di luce.',tip:'Le sacche sotto il ventre si accendono prima del lancio.'});

/* creature speciali (già esistenti) e boss: solo schede del bestiario */
const BXI={
 mantide:{pl:2,name:'Mantide fogliare',role:'Predatrice',k:12,short:'Predatrice che balza da una corsia all’altra.',lore:'Caccia saltando sulle foglie larghe. La rete di spore le dice dove sei prima ancora che ti veda.',tip:'Guarda dove sta per atterrare: il salto è annunciato.'},
 sporangio:{pl:2,name:'Sporangio',role:'Portaspore',k:12,short:'Sacca di spore che fluttua lenta.',lore:'Quando viene colpita libera sciami di sporine. È il modo in cui la foresta si espande.',tip:'Abbattila lontano: le sporine liberate ti cercheranno.'},
 sporina:{pl:2,name:'Sporina',role:'Sciame',k:25,short:'Spora vagante in cerca di un ospite.',lore:'Appena nata insegue qualunque cosa calda per attecchire. Da sola è innocua, a sciami no.',tip:'Bastano colpi rapidi e ravvicinati.'},
 carnivora:{pl:2,name:'Carnivora',role:'Sentinella',k:12,short:'Pianta carnivora che sputa acido a ventaglio.',lore:'Cade dall’alto delle chiome e mette radici in un istante. Le fauci sputano tre getti alla volta.',tip:'Il ventaglio lascia degli spazi: cerca il varco.'},
 magmite:{pl:3,name:'Magmite',role:'Scavatore',k:12,short:'Creatura di lava che emerge dal terreno.',lore:'Nuota sotto la crosta e affiora per mordere. Finché resta sepolta non si può colpire.',tip:'Aspetta che emerga, poi colpisci.'},
 golem:{pl:3,name:'Golem di lava',role:'Colosso',k:8,short:'Colosso di roccia con un nucleo fuso.',lore:'Si forma quando una colata si raffredda attorno a un cuore ancora vivo. La corazza si incrina sotto i colpi.',tip:'Spezza le placche: dopo diventa molto più vulnerabile.'},
 fenice:{pl:3,name:'Fenice',role:'Picchiatrice',k:12,short:'Uccello di fuoco che si lancia in picchiata.',lore:'Rinasce a ogni eruzione. Si ferma in volo, punta la preda e si getta.',tip:'Quando si ferma e brilla, sta per tuffarsi: cambia corsia.'},
 spettro:{pl:4,name:'Spettro',role:'Fantasma',k:12,short:'Presenza che appare e scompare.',lore:'È un ricordo della mente di Umbra che prende forma per pochi istanti. Quando svanisce non può essere colpito.',tip:'Colpiscilo solo quando è ben visibile.'},
 obelisco:{pl:4,name:'Obelisco',role:'Supporto',k:8,short:'Pilastro che protegge i nemici vicini.',lore:'Antico nodo della mente cristallina. Collega le creature vicine con fili di energia e ne assorbe i colpi.',tip:'Distruggilo per primo: gli altri tornano vulnerabili.'},
 occhio:{pl:4,name:'Occhio del vuoto',role:'Cecchino',k:8,short:'Occhio gigante che spara un raggio.',lore:'Ciò che resta dello sguardo della mente di Umbra. Fissa una corsia e la incendia di luce.',tip:'La corsia illuminata è il bersaglio: spostati subito.'},
 boss0:{pl:0,role:'Boss',k:1,short:'La vecchia talpa della miniera Halvar, diventata un verme di ferraglia.',lore:'Era la talpa meccanica che scavava le gallerie piu’ profonde di Halvar. Quando la miniera chiuse rimase sepolta sotto le dune, e i batteri mangia-ferro la colonizzarono: oggi si allunga inghiottendo rottami, nuota nella sabbia e torna in superficie solo per macinare cio’ che trova. La trivella sulla testa non si e’ mai fermata.',tip:'Quando si inabissa, segui la gobba di sabbia: esplode dove arriva, cambia corsia prima. Quando aspira, resisti al risucchio e schiva la ferraglia. Mentre e’ sotto terra non puoi colpirlo.'},
 boss1:{pl:1,role:'Boss',k:1,short:'Il cristallo vivente che veglia sui ghiacci di Nivalis.',lore:'Un cristallo grande come una torre, cresciuto per secoli nel silenzio del polo. Resta chiuso, sospeso a mezz’aria, e richiama a sé le creature del ghiaccio. Quando si apre, i suoi petali rivelano un nucleo che piega la luce in raggi capaci di tagliare la banchisa.',tip:'Quando si apre, guarda le corsie segnate e spostati: i raggi colpiscono solo lì. Quando ruota, cerca i varchi tra le spirali di gemme. Da chiuso evoca rinforzi: è il momento di colpirlo.'},
 boss2:{pl:2,role:'Boss',k:1,short:'Un polpo vegetale fatto di liane, foglie e linfa.',lore:'Nella palude piu’ profonda di Viridia una pianta strangolatrice ha imparato a muoversi come un animale. Il mantello e’ un bulbo di foglie gonfio di linfa, l’occhio a fessura spunta tra le foglie e otto fruste di liana tastano il terreno. Afferra, frusta, sputa inchiostro: tutto cio’ che cattura diventa concime.',tip:'Quando alza le fruste, guarda le corsie segnate: la liana si abbatte su tutta la corsia. Se il terreno sotto di te si muove, spostati subito: le radici si chiudono. Gonfia il mantello prima di sputare inchiostro.'},
 boss3:{pl:3,role:'Boss',k:1,short:'Il vecchio signore di Pyros, morto e ancora attaccato al pianeta.',lore:'Il Drago di Pyros e’ morto secoli fa, tagliato a meta’ e scuoiato. Il nucleo del pianeta non l’ha lasciato andare: gli ha messo nel petto un pezzo di se’ al posto del cuore e lo tiene legato con cordoni di magma che escono dal moncone e affondano nella lava. Non puo’ volare, con un’ala spezzata e l’altra a brandelli, e non puo’ camminare: si trascina sugli artigli. Gli occhi lungo il collo non sono suoi, sono vesciche di lava sulle arterie. Quando spalanca la mascella, in fondo alla gola c’e’ qualcosa che sorride.',tip:'Quando gli occhi del collo si aprono tutti insieme, ti stanno prendendo la mira: cambia corsia appena le linee rosse si fermano. Le onde dell’urlo lasciano libera una sola corsia. Quando il torace si apre, il cuore fa piovere lava.'},
 boss4:{pl:4,role:'Boss',k:1,short:'La stella che ricade sul mare cremisi: anelli di pietra pieni di occhi e ali di fuoco. Ti guarda come se ti conoscesse.',lore:'Vespera era la mente di Umbra, la stella che il pianeta pregava ogni sera. Non ha mai avuto un volto: solo anelli che girano uno dentro l’altro, pieni di occhi che non dormono, e ali fatte dello stesso fuoco che ancora ricade dal cielo. Le creature che vagano sul mare sono pezzi della sua mente, e lei li richiama a sé. Canta una ninna nanna che chiunque giura di aver già sentito.',tip:'Gli anelli rossi segnano dove cadranno i filamenti: spostati prima che si accendano. Le note della ninna nanna ondeggiano tutte insieme: segui il varco. Quando le zampe a lancia si alzano ai tuoi lati, esci dall’anello prima che si chiudano. Le linee rosse della costellazione lasciano sempre un passaggio.'},
};
const PLORE=[
 'Un tempo miniera della compagnia Halvar, abbandonata quando i giacimenti si esaurirono. Le macchine rimaste non si sono mai spente: il sistema di sicurezza le tiene in servizio e considera ogni intruso un ladro di minerale. Nelle dune più profonde, i batteri mangia-ferro hanno fatto nascere qualcosa di peggio. Chi si ferma viene smontato.',
 'Un mondo congelato dove il sole è solo un ricordo. La vita sopravvive nelle sacche di salamoia sotto il ghiaccio ed esce soltanto per cacciare calore. Il motore del rover, per loro, è un falò in mezzo al nulla.',
 'Una giungla che non dorme mai. Piante e insetti sono collegati da una rete di spore che condivide fame e paura: quando un esemplare ti vede, ti vede tutta la foresta. L’aria è acida e l’unica regola è crescere più in fretta degli altri.',
 'Un pianeta fornace. La vita qui è minerale: creature di roccia che si nutrono del calore delle colate e, raffreddandosi, tornano pietra. Ogni eruzione è una nascita, ogni crosta un cimitero.',
 'Un mondo arrivato alla fine. Un mare cremisi ha sommerso tutto, migliaia di croci di luce segnano i punti dove la vita si è sciolta e dal cielo ricadono filamenti di fuoco. Le creature che restano sono frammenti di una mente antica andata in pezzi: cercano di ricomporsi assorbendo ogni bagliore, e il tuo rover è il più luminoso da secoli.',
];
const ROLEOF={scarabeo:'Volatore',sciame:'Sciame',corazzato:'Corazzato',torretta:'Sentinella',bombarda:'Bombardiere'};
/* i ruoli restano chiavi italiane (icone BXIC); a schermo passano da roleT */
const ROLE_EN={Volatore:'Flyer',Sciame:'Swarm',Corazzato:'Armored',Sentinella:'Sentry',Bombardiere:'Bomber',Predatrice:'Predator',Portaspore:'Spore carrier',Scavatore:'Burrower',Colosso:'Colossus',Picchiatrice:'Dive bomber',Fantasma:'Phantom',Supporto:'Support',Cecchino:'Sniper',Boss:'Boss'},roleT=r=>EN?ROLE_EN[r]||r:r;
/* elenco del bestiario per pianeta */
function bxList(pl){const L=['scarabeo','sciame','corazzato','torretta','bombarda'].map(a=>SPX[pl][a]);for(const k in BXI)if(BXI[k].pl===pl&&!k.startsWith('boss'))L.push(k);L.push('boss'+pl);return L}
function bxInfo(id){const s=SPEC[id];if(s)return Object.assign({pl:s.pl,name:s.name,arch:s.arch,d:s.d},s.info);const i=BXI[id];if(!i)return null;const pl=i.pl,o=Object.assign({d:ENEMY[id]},i);if(id.startsWith('boss')&&typeof BOSS!=='undefined')o.name=BOSS[pl].name;return o}
function bxSeen(id){if(!bxInfo(id))return;if(!SV.bx[id]){SV.bx[id]={k:0};SV.bxNew=1;toast($t('Nuova voce nel bestiario: ','New bestiary entry: ')+bxInfo(id).name,'good')}}
function bxKill(id){const i=bxInfo(id);if(!i)return;const o=SV.bx[id]||(SV.bx[id]={k:0});o.k++;if(o.k===i.k){SV.bxNew=1;toast($t('Dossier completo: ','Dossier complete: ')+i.name,'good')}}

function aimLine(){const m=new THREE.Mesh(GEO.box,new THREE.MeshBasicMaterial({color:0xff3b4a,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));scene.add(m);return m}

/* ================= MERCANTE ================= */
/* Tutto il chiosco usa materiali propri (ZM) e la tavolozza calda fissa SHOPPAL: stessi colori su ogni pianeta.
 Le luci della scena diventano calde quando la camera e' sul chiosco (shopPalTick). */
const ZMC={},ZMK=.75;/* opacita' 0.75 su materiali opachi = marcatore alfa del chiosco (non e' trasparenza) */
/* marca un modello qualsiasi (anteprime sul piedistallo): materiali clonati una volta con il marcatore */
const ZMM=new Map();function zMark(root){root.traverse(o=>{if(!o.isMesh)return;const m=o.material;if(m.transparent||m.opacity===ZMK)return;let c=ZMM.get(m);if(!c){c=m.clone();c.opacity=ZMK;ZMM.set(m,c)}o.material=c});return root}
/* tre sole finiture (opaca, satinata, metallo): meno combinazioni = meno gruppi nel batcher = meno draw call */
function ZM(c,r,m){r=r==null?.7:r;m=m||0;const f=m>=.2?2:r<.6?1:0,k=c+'|'+f;return ZMC[k]||(ZMC[k]=new THREE.MeshStandardMaterial({color:c,flatShading:true,roughness:[.8,.42,.34][f],metalness:[0,.06,.4][f],opacity:ZMK}))}
const ZGC={};const ZG=c=>ZGC[c]||(ZGC[c]=new THREE.MeshBasicMaterial({color:c,opacity:ZMK}));/* superfici che emettono luce propria (pannelli retroilluminati) */
const ZAC={};const ZA=c=>ZAC[c]||(ZAC[c]=new THREE.MeshBasicMaterial({color:c,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));/* vetro: additivo tenue */
/* generatore deterministico: il chiosco e' sempre identico */
function zRnd(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}

/* Zarko: geco spaziale, oste e mercante. Camicia hawaiana corallo a ibischi, occhialoni da pilota alzati sulla fronte
 (e' lui che guida la navicella), dente d'oro, catena con la moneta portafortuna, strofinaccio in spalla, dita a ventosa.
 r.arms/fore/hands = spalla/gomito/mano; r.frills = creste laterali; r.gog = occhialoni; r.eyes/pup/lids = occhi. */
function buildLizard(){
 const lz=new THREE.Group(),r={};lz.userData.r=r;
 const skin=ZM(0x3aa05c,.55),skinD=ZM(0x1c4a32,.6),skinL=ZM(0x9ad86a,.6),belly=ZM(0xe0f0a8,.65),bellyD=ZM(0xb8d070,.7),
  shirt=ZM(0xff7ac0,.75),shirtD=ZM(0x8a2e5a,.75),cream=ZM(0xfff6e6,.75),pink=ZM(0xffc83d,.7),leaf=ZM(0x9ad86a,.7),leafD=ZM(0x3aa05c,.7),
  gold=ZM(0xffc83d,.32,.35),goldD=ZM(0xc07a3c,.4,.3),strap=ZM(0x55301c,.8),eyeM=ZM(0xffc83d,.22),eyeR=ZM(0xff9a2a,.4),pupM=ZM(0x140a07,.3),wht=ZM(0xfff6e6,.2),
  amb=ZM(0xff9a2a,.55),ambD=ZM(0xc0602a,.6),lens=ZM(0xff9a2a,.12,.25),tg=ZM(0xff7ac0,.5),towel=ZM(0xfff6e6,.85),stripe=ZM(0xff6a3d,.85);
 r.torso=new THREE.Group();lz.add(r.torso);const TO=r.torso;
 /* corpo a pera, ventre a placche */
 P('sph',skin,.68,1.0,.58,0,.45,0,TO);P('sph',belly,.42,.72,.17,0,.4,.22,TO);
 for(let k=0;k<5;k++)P('box',bellyD,.3-Math.abs(k-2)*.03,.018,.02,0,.13+k*.12,.305,TO);
 for(const [x,y,z,s] of[[-.2,.78,-.2,.1],[.16,.66,-.25,.08],[-.05,.9,-.22,.07],[.24,.86,-.12,.06]])P('sph',skinD,s,s*.6,s,x,y,z,TO);
 /* camicia hawaiana aperta: due pannelli, schiena, colletto */
 for(const sd of[-1,1]){P('box',shirt,.25,.52,.55,sd*.215,.6,-.015,TO);
  const lp=P('box',shirt,.15,.2,.05,sd*.12,.84,.255,TO);lp.rotation.z=sd*.55;P('box',shirtD,.15,.03,.052,sd*.12,.75,.256,TO).rotation.z=sd*.55;
  for(let k=0;k<3;k++){const y=.43+k*.14,x=sd*(.19+.045*(k%2));P('sph',cream,.085,.085,.024,x,y,.282,TO);P('sph',pink,.03,.03,.02,x,y,.295,TO);P('box',leaf,.07,.02,.02,x+sd*.055,y-.04,.284,TO).rotation.z=sd*.6}
  P('box',cream,.02,.02,.02,sd*.115,.55,.28,TO)}
 P('box',shirt,.6,.52,.12,0,.6,-.215,TO);P('box',shirt,.52,.07,.5,0,.875,-.02,TO);
 for(let k=0;k<5;k++){const x=-.22+k*.11,y=.44+(k%2)*.2;P('sph',cream,.09,.09,.024,x,y,-.282,TO);P('sph',pink,.032,.032,.02,x,y,-.295,TO);P('box',leafD,.08,.022,.02,x+.06,y+.05,-.284,TO).rotation.z=.5}
 /* catena e moneta portafortuna */
 for(let k=0;k<9;k++){const a=-1.15+k*.29;P('sph',gold,.035,.035,.035,Math.sin(a)*.17,.86-Math.cos(a)*.13+.12,.12+Math.cos(a)*.13,TO)}
 const md=P('cyl',gold,.14,.025,.14,0,.69,.3,TO);md.rotation.x=Math.PI/2-.12;P('cyl',ZM(0xff9a2a,.35,.3),.09,.03,.09,0,.69,.305,TO).rotation.x=Math.PI/2-.12;
 /* strofinaccio sulla spalla sinistra */
 P('box',towel,.18,.035,.6,.31,.93,0,TO);P('box',towel,.18,.32,.035,.31,.78,.29,TO);for(const y of[.7,.76])P('box',stripe,.185,.025,.038,.31,y,.29,TO);P('box',towel,.18,.24,.035,.31,.82,-.3,TO);
 /* testa: cranio largo, muso, mascella mobile */
 r.head=new THREE.Group();r.head.position.set(0,.9,0);TO.add(r.head);const H=r.head;
 P('sph',skin,.62,.44,.56,0,.2,-.02,H);P('sph',skin,.46,.27,.56,0,.12,.27,H);
 r.jaw=P('sph',belly,.39,.13,.48,0,.02,.29,H);
 for(const sd of[-1,1]){P('sph',skinD,.045,.03,.04,sd*.07,.2,.55,H);const ml=P('box',skinD,.17,.016,.016,sd*.13,.08,.44,H);ml.rotation.y=sd*.55;ml.rotation.z=-sd*.18;
  for(const [x,y,z,s] of[[.17,.22,.38,.04],[.24,.28,.2,.05],[.27,.14,.12,.035]])P('sph',skinD,s,s*.5,s,sd*x,y,z,H)}
 P('box',gold,.04,.05,.03,.09,.055,.52,H);/* dente d'oro */
 /* occhi da geco: globo ambra, pupilla a fessura, palpebra superiore */
 r.pup=[];r.lids=[];r.eyes=[-1,1].map(sd=>{const e=new THREE.Group();e.position.set(sd*.215,.31,.11);H.add(e);
  P('sph',eyeR,.23,.23,.23,0,0,0,e);P('sph',eyeM,.2,.2,.1,0,0,.075,e);
  const pu=P('box',pupM,.038,.13,.04,0,0,.115,e);r.pup.push(pu);P('sph',wht,.045,.045,.02,-sd*.035,.045,.125,e);
  const ld=P('sph',skin,.25,.13,.25,0,.075,-.005,e);r.lids.push(ld);return e});
 r.brows=[-1,1].map(sd=>{const b=P('box',skinD,.16,.025,.06,sd*.215,.435,.16,H);b.rotation.z=-sd*.15;return b});
 /* creste laterali a ventaglio */
 r.frills=[-1,1].map(sd=>{const f=new THREE.Group();f.position.set(sd*.27,.14,-.08);H.add(f);
  [[0,.36,.25,0],[1.15,.24,.19,.12],[1.95,.22,.17,-.12]].forEach(([a,h,w,y],i)=>{const c=P('cone',i?amb:ambD,w,h,.06,sd*h*.35,y,-.02*i,f);c.rotation.z=-sd*(Math.PI/2-(i===1?.45:i===2?-.42:0));P('sph',ambD,.05,.05,.05,sd*h*.72,y*1.6,-.02*i,f)});
  if(sd>0){P('sph',gold,.05,.05,.05,.08,-.12,.02,f);P('sph',gold,.07,.07,.07,.08,-.2,.02,f)}return f});
 r.crest=[];for(let k=0;k<5;k++){const c=P('cone',amb,.075,.16-.022*k,.075,0,.41-.055*k,-.08-.1*k,H);c.rotation.x=-.55;r.crest.push(c)}
 /* occhialoni da pilota alzati sulla fronte */
 {const st=P('tor',strap,.66,.66,.66,0,.31,-.09,H);st.rotation.x=Math.PI/2-.5;st.scale.set(.68,.66,1.4)}
 r.gog=new THREE.Group();r.gog.position.set(0,.47,.15);r.gog.rotation.x=-1.05;H.add(r.gog);
 
 for(const sd of[-1,1]){const rm=P('cyl',gold,.2,.08,.2,sd*.12,0,0,r.gog);rm.rotation.x=Math.PI/2;const ln=P('cyl',lens,.15,.085,.15,sd*.12,0,.012,r.gog);ln.rotation.x=Math.PI/2;
  P('box',ZM(0xfff6e6,.1),.035,.035,.02,sd*.12-.03,.035,.058,r.gog)}
 P('box',goldD,.07,.04,.05,0,0,0,r.gog);
 r.tongue=new THREE.Group();r.tongue.position.set(0,.06,.48);H.add(r.tongue);P('box',tg,.06,.025,.3,0,0,.15,r.tongue);for(const sd of[-1,1])P('box',tg,.025,.02,.09,sd*.025,0,.33,r.tongue).rotation.y=sd*.35;r.tongue.scale.z=.001;
 /* braccia: manica, gomito, polso con bracciale, mano con dita a ventosa */
 r.arms=[];r.fore=[];r.hands=[];
 for(const sd of[-1,1]){const a=new THREE.Group();a.position.set(sd*.38,.79,0);TO.add(a);
  P('box',shirt,.23,.24,.23,0,-.06,0,a);P('box',shirtD,.24,.04,.24,0,-.17,0,a);P('box',skin,.12,.24,.12,0,-.26,0,a);
  const f=new THREE.Group();f.position.y=-.36;a.add(f);P('sph',skin,.14,.14,.14,0,0,0,f);P('box',skin,.115,.25,.115,0,-.13,0,f);P('cyl',gold,.15,.045,.15,0,-.2,0,f);
  const h=new THREE.Group();h.position.y=-.27;f.add(h);P('sph',skin,.16,.12,.16,0,0,0,h);
  for(let k=0;k<3;k++){const x=(k-1)*.05;const fg=P('box',skin,.035,.1,.035,x,-.08,.035,h);fg.rotation.x=.35;P('sph',skinL,.055,.04,.055,x,-.13,.055,h)}
  P('box',skin,.035,.08,.035,sd*.08,-.03,.04,h).rotation.z=sd*.7;
  r.arms.push(a);r.fore.push(f);r.hands.push(h)}
 r.glass=new THREE.Group();r.glass.position.set(0,-.12,.07);r.hands[0].add(r.glass);P('cyl',ZA(0x3a3328),.14,.18,.14,0,0,0,r.glass);P('cyl',ZA(0x5a4a30),.15,.012,.15,0,.09,0,r.glass);P('cyl',ZM(0xfff6e6,.2),.12,.015,.12,0,-.09,0,r.glass);r.glass.visible=false;
 r.rag=P('box',towel,.16,.03,.18,0,-.1,.06,r.hands[1]);r.rag.visible=false;
 r.tail=[];let par=TO;for(let i=0;i<4;i++){const sg=new THREE.Group();sg.position.set(0,i?0:.16,i?-.22:-.2);P('box',skin,.17-.032*i,.14-.024*i,.24,0,0,-.11,sg);P('box',skinD,.175-.032*i,.03,.07,0,.035-.004*i,-.16,sg);P('cone',amb,.045,.09,.045,0,.08-.012*i,-.08,sg);par.add(sg);r.tail.push(sg);par=sg}
 r.st={blink:2,bt:0,tg:4,tt:0,wave:0,happy:0,act:'idle',at:2,ap:0,poke:0};
 return lz;
}
/* Il chiosco: piattino volante in smalto crema con bordi di rame, luci da luna park, gondole motore in ottone,
 ponte in teak, bancone di bambu' con piano di noce e corrimano d'ottone, retrobottega con bottiglie retroilluminate,
 registratore di cassa d'epoca (cassetto, manovella e bandierina scattano a ogni vendita), bicchieri appesi,
 torce tiki, lucine a goccia, tetto di paglia a falde, insegna al neon, palma in vaso di terracotta. */
function buildShop(){
 const g=new THREE.Group(),r={};g.userData.r=r;const rd=zRnd(7);
 const enamel=ZM(0xf0d8a8,.45,.08),enamelD=ZM(0xc8a070,.5,.08),hullD=ZM(0x2e1810,.55,.25),copper=ZM(0xc07a3c,.35,.45),brass=ZM(0xffc83d,.32,.4),
  teak=ZM(0xc07a3c,.8),teakD=ZM(0x8a4f28,.85),walnut=ZM(0x55301c,.45,.05),walnutD=ZM(0x2e1810,.6),bam=ZM(0xe8b060,.7),bamD=ZM(0x8a4f28,.75),
  straw=ZM(0xe8b060,.95),straw2=ZM(0xc08a40,.95),straw3=ZM(0xffe0a0,.95),coral=ZM(0xff6a3d,.6),cream=ZM(0xfff6e6,.6),dark=ZM(0x2e1810,.6,.2),terra=ZM(0xc0602a,.85),leafA=ZM(0x3aa05c,.7),leafB=ZM(0x1c4a32,.7),leafC=ZM(0x9ad86a,.7);
 r.body=new THREE.Group();g.add(r.body);const B=r.body;
 /* scafo a disco */
 const lp=[[0,.12],[1.1,.14],[2.15,.42],[2.5,.72],[2.46,.95],[2.25,1.12],[0,1.12]].map(v=>new THREE.Vector2(v[0],v[1]));
 const hg=new THREE.LatheGeometry(lp,20);hg.scale(1,1,.76);B.add(new THREE.Mesh(hg,enamel));
 const rg=new THREE.TorusGeometry(2.5,.08,6,48);rg.rotateX(Math.PI/2);rg.scale(1,1,.76);const rm=new THREE.Mesh(rg,copper);rm.position.y=.74;B.add(rm);
 const sg=new THREE.TorusGeometry(2.22,.035,4,48);sg.rotateX(Math.PI/2);sg.scale(1,1,.76);const sm=new THREE.Mesh(sg,ZA(0xff9a2a));sm.position.y=.44;B.add(sm);
 for(let i=0;i<16;i++){const a=i/16*Math.PI*2;P('sph',brass,.07,.07,.07,Math.sin(a)*2.33,.9,Math.cos(a)*2.33*.76,B)}
 r.bulbs=[];for(let i=0;i<28;i++){const a=i/28*Math.PI*2;r.bulbs.push(P('sph',ADDM(i%2?0xffc83d:0xffe0a0),.095,.095,.095,Math.sin(a)*2.58,.74,Math.cos(a)*2.58*.76,B))}
 /* ponte in teak */
 P('cyl',teak,4.4,.05,4.4*.76,0,1.14,0,B);for(let k=-3;k<=3;k++)P('box',teakD,3.9-Math.abs(k)*.3,.012,.025,0,1.17,k*.42,B);
 /* gondole motore in smalto e ottone */
 r.nf=[];r.nav=[];
 for(const sd of[-1,1]){const n=new THREE.Group();n.position.set(sd*2.55,.82,-.2);B.add(n);
  P('cyl',enamel,.56,2.5,.56,0,0,0,n).rotation.x=Math.PI/2;for(const z of[-.6,.4,.95])P('cyl',copper,.6,.09,.6,0,0,z,n).rotation.x=Math.PI/2;
  const ir=P('tor',ZA(0xff9a2a),.5,.5,.5,0,0,1.26,n);P('sph',hullD,.38,.38,.12,0,0,1.24,n);P('sph',brass,.1,.1,.1,0,0,1.3,n);
  P('cyl',hullD,.44,.2,.44,0,0,-1.3,n).rotation.x=Math.PI/2;const f=flame(n,0,0,-1.4,.3,.5,0xff9a2a);f.rotation.x=Math.PI/2;r.nf.push(f);
  P('box',enamelD,.05,.5,.55,0,.4,-.85,n);r.nav.push(P('sph',ADDM(sd<0?0xff9a2a:0xfff6e6),.12,.12,.12,0,.68,-1.05,n));
  P('box',hullD,.5,.1,.3,-sd*.3,0,0,n)}
 /* propulsori inferiori e zampe di atterraggio */
 r.fl=[];for(const xx of[-1.25,1.25])for(const zz of[-.75,.75]){P('cyl',hullD,.46,.3,.46,xx,.08,zz,B);P('cyl',ADDM(0xff9a2a),.34,.04,.34,xx,-.08,zz,B);r.fl.push(flame(B,xx,-.1,zz,.34,.3,0xff9a2a))}
 r.legs=[];for(const xx of[-1,1])for(const zz of[-1,1]){const l=new THREE.Group();l.position.set(xx*1.7,.42,zz*1.05);const st=P('box',hullD,.11,.6,.11,0,-.24,0,l);st.rotation.z=-xx*.35;P('cyl',brass,.14,.3,.14,xx*.06,-.1,0,l);P('cyl',copper,.42,.06,.42,xx*.1,-.54,0,l);g.add(l);r.legs.push(l)}
 /* retrobottega: cabina in smalto con oblo' caldi */
 P('box',walnutD,3.6,1.5,.9,0,1.9,-1.3,B);const cr=P('cyl',copper,.9,3.6,.9,0,2.65,-1.3,B);cr.rotation.z=Math.PI/2;P('box',brass,3.62,.05,.92,0,2.66,-1.3,B);
 for(const sd of[-1,1]){const po=P('cyl',copper,.5,.06,.5,sd*1.82,2.05,-1.3,B);po.rotation.z=Math.PI/2;P('cyl',ZG(0xffc070),.36,.07,.36,sd*1.83,2.05,-1.3,B).rotation.z=Math.PI/2}
 /* parete delle bottiglie: legno, pannelli retroilluminati, mensole di noce con staffe d'ottone */
 P('box',walnutD,3.5,1.45,.04,0,1.9,-.84,B);
 for(const y of[1.62,2.14]){P('box',ZG(0x8a4a1e),3.3,.42,.02,0,y+.22,-.815,B);P('box',ZG(0xd07a30),3.3,.05,.02,0,y+.05,-.81,B);
  P('box',walnut,3.36,.05,.26,0,y,-.72,B);P('box',brass,3.36,.018,.02,0,y+.02,-.585,B);for(const x of[-1.55,0,1.55])P('box',brass,.04,.1,.2,x,y-.06,-.74,B)}
 r.jars=[];
 const glassC=[0xc07a3c,0x1c4a32,0x8a2e5a,0x2a8a9a,0xff9a2a,0x55301c,0xe8b060],lab=[cream,ZM(0xffe0a0,.7),ZM(0xff6a3d,.7)],cork=ZM(0xc08a40,.9);
 for(const y of[1.62,2.14])for(let k=0;k<11;k++){const x=-1.52+k*.305+(rd()-.5)*.06,t=Math.floor(rd()*6),c=glassC[Math.floor(rd()*glassC.length)],gm=ZM(c,.18,.15),z=-.72+(rd()-.5)*.05,y0=y+.025;
  if(t===0){/* bottiglia da vino */P('cyl',gm,.12,.24,.12,x,y0+.12,z,B);P('cone',gm,.12,.07,.12,x,y0+.275,z,B);P('cyl',gm,.045,.12,.045,x,y0+.36,z,B);P('cyl',cork,.05,.03,.05,x,y0+.43,z,B);P('cyl',lab[k%3],.125,.08,.125,x,y0+.11,z,B)}
  else if(t===1){/* liquore quadrato */P('box',gm,.15,.22,.1,x,y0+.11,z,B);P('cyl',gm,.05,.09,.05,x,y0+.26,z,B);P('cyl',brass,.06,.04,.06,x,y0+.32,z,B);P('box',lab[(k+1)%3],.12,.08,.105,x,y0+.12,z,B)}
  else if(t===2){/* barattolo di lucciole spaziali */const gc=[0xffc83d,0xff9a2a,0xffe0a0,0xff7ac0][k%4];r.jars.push(P('cyl',ADDM(gc),.15,.18,.15,x,y0+.1,z,B));P('cyl',copper,.17,.035,.17,x,y0+.21,z,B)}
  else if(t===3){/* fiaschetta tonda */P('sph',gm,.17,.17,.12,x,y0+.09,z,B);P('cyl',gm,.04,.1,.04,x,y0+.21,z,B);P('cyl',cork,.045,.03,.045,x,y0+.27,z,B)}
  else if(t===4){/* liquore alto e sottile */P('cyl',gm,.08,.34,.08,x,y0+.17,z,B);P('cyl',gm,.035,.08,.035,x,y0+.38,z,B);P('sph',brass,.045,.045,.045,x,y0+.43,z,B)}
  else{/* anfora con tappo d'ottone */P('sph',gm,.15,.2,.15,x,y0+.1,z,B);P('cyl',gm,.06,.06,.06,x,y0+.22,z,B);P('cone',brass,.08,.06,.08,x,y0+.27,z,B)}}
 /* insegne al neon sulla parete: bicchiere da cocktail e pianeta con anello */
 const nn=(x,y,w,h,a,c)=>{const o=P('box',ADDM(c),w,h,.02,x,y,-.8,B);o.rotation.z=a;return o};
 {const x0=-1.15,y0=2.84,c=0xff7ac0;nn(x0-.1,y0+.06,.03,.26,.62,c);nn(x0+.1,y0+.06,.03,.26,-.62,c);nn(x0,y0+.17,.36,.03,0,c);nn(x0,y0-.12,.03,.18,0,c);nn(x0,y0-.21,.16,.03,0,c);P('sph',ADDM(0x9ad86a),.06,.06,.02,x0+.07,y0+.16,-.8,B)}
 {const x0=1.15,y0=2.84,c=0xffc83d;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;nn(x0+Math.cos(a)*.13,y0+Math.sin(a)*.13,.07,.025,a+Math.PI/2,c)}nn(x0,y0,.5,.03,.3,0xff9a2a)}
 /* bancone: fronte di bambu', piano di noce, profilo d'ottone, corrimano per i piedi, neon caldo sotto il bordo */
 P('box',walnutD,3.5,.5,.46,0,1.4,1.05,B);for(let k=0;k<13;k++){const x=-1.62+k*.27;P('cyl',bam,.13,.52,.13,x,1.41,1.3,B);for(const y of[1.24,1.55])P('cyl',bamD,.14,.025,.14,x,y+(k%2)*.04,1.3,B)}
 P('box',walnut,3.72,.08,.7,0,1.69,1.05,B);P('box',brass,3.74,.025,.03,0,1.72,1.41,B);P('box',ADDM(0xff9a2a),3.6,.022,.022,0,1.64,1.42,B);
 P('cyl',brass,.05,3.4,.05,0,1.24,1.5,B).rotation.z=Math.PI/2;for(const x of[-1.5,0,1.5])P('box',brass,.04,.1,.2,x,1.24,1.42,B);
 /* registratore di cassa d'epoca */
 const reg=r.reg=new THREE.Group();reg.position.set(-1.22,1.73,.98);reg.rotation.y=.18;B.add(reg);
 P('box',copper,.5,.17,.38,0,.085,0,reg);P('box',brass,.52,.02,.4,0,.17,0,reg);
 r.drawer=new THREE.Group();r.drawer.position.set(0,.07,.12);reg.add(r.drawer);P('box',walnut,.44,.1,.2,0,0,0,r.drawer);P('box',brass,.12,.025,.02,0,0,.105,r.drawer);
 const kb=new THREE.Group();kb.position.set(0,.25,.06);kb.rotation.x=-.5;reg.add(kb);P('box',brass,.46,.15,.2,0,0,0,kb);
 for(let i=0;i<12;i++)P('cyl',i===11?coral:cream,.045,.03,.045,-.15+(i%4)*.1,.085,-.06+Math.floor(i/4)*.06,kb);
 P('box',brass,.36,.16,.14,0,.36,-.09,reg);P('box',ZG(0xffc070),.26,.07,.02,0,.38,-.015,reg);for(const sd of[-1,1])P('sph',brass,.05,.05,.05,sd*.18,.45,-.09,reg);
 r.regFlag=new THREE.Group();r.regFlag.position.set(0,.44,-.1);reg.add(r.regFlag);P('box',ZM(0xffc83d,.4),.2,.1,.02,0,.06,0,r.regFlag);P('box',coral,.16,.02,.022,0,.06,0,r.regFlag);r.regFlag.scale.y=.01;
 r.crank=new THREE.Group();r.crank.position.set(.27,.12,0);reg.add(r.crank);P('box',brass,.03,.03,.22,.015,0,.08,r.crank);P('sph',coral,.06,.06,.06,.03,0,.19,r.crank);
 r.regT=0;
 /* cocktail con ombrellino, noce di cocco con cannuccia, barattolo delle mance */
 const ck=new THREE.Group();ck.position.set(-.7,1.73,1.2);B.add(ck);
 P('cone',ZA(0x4a3a28),.2,.16,.2,0,.2,0,ck).rotation.x=Math.PI;P('cone',ZA(0x8a3a5a),.16,.1,.16,0,.22,0,ck).rotation.x=Math.PI;P('cyl',ZA(0x3a3328),.025,.13,.025,0,.06,0,ck);P('cyl',ZM(0xfff6e6,.2),.13,.015,.13,0,.005,0,ck);
 const um=P('cone',ZM(0xff7ac0,.7),.24,.07,.24,-.05,.4,.02,ck);um.rotation.z=.4;P('box',ZM(0xc08a40,.8),.012,.2,.012,-.02,.32,.02,ck).rotation.z=.4;P('sph',ZM(0xffc83d,.5),.05,.05,.05,.08,.29,.04,ck);
 const cc=new THREE.Group();cc.position.set(.42,1.73,1.24);B.add(cc);P('sph',ZM(0x8a4f28,.9),.22,.18,.22,0,.09,0,cc);P('cyl',cream,.16,.02,.16,0,.17,0,cc);P('box',coral,.018,.22,.018,.04,.26,0,cc).rotation.z=-.3;P('cone',ZM(0x9ad86a,.7),.12,.05,.12,-.05,.19,.05,cc).rotation.z=.3;
 const tj=new THREE.Group();tj.position.set(-1.6,1.73,1.24);B.add(tj);P('cyl',ZA(0x3a3328),.18,.22,.18,0,.11,0,tj);for(let i=0;i<5;i++)P('cyl',ZM(0xffc83d,.35,.4),.09,.02,.09,(i%2-.5)*.05,.03+i*.035,(i%3-1)*.03,tj).rotation.x=i*.4;
 /* sgabelli */
 for(const x of[-1.4,1.4]){P('cyl',brass,.06,.42,.06,x,1.35,1.72,B);P('cyl',dark,.26,.03,.26,x,1.16,1.72,B);P('cyl',coral,.38,.09,.38,x,1.58,1.72,B);P('cyl',ZM(0xc8502c,.7),.39,.025,.39,x,1.535,1.72,B);P('tor',brass,.24,.24,.6,x,1.4,1.72,B).rotation.x=Math.PI/2}
 /* casse di frutta e merce */
 for(const sd of[-1,1]){P('box',teakD,.5,.42,.42,sd*1.45,1.36,.1,B);P('box',brass,.52,.04,.44,sd*1.45,1.4,.1,B);for(let k=0;k<3;k++)P('sph',ZM([0xff9a2a,0x9ad86a,0xff7ac0][k],.6),.13,.13,.13,sd*1.45+(k-1)*.13,1.62,.1+(k%2)*.06,B)}
 /* palma aliena in vaso di terracotta */
 r.palm=new THREE.Group();r.palm.position.set(-2.02,1.14,.5);B.add(r.palm);P('cyl',terra,.44,.36,.44,0,.18,0,r.palm);P('cyl',ZM(0xc07a3c,.8),.48,.05,.48,0,.36,0,r.palm);P('cyl',walnutD,.4,.02,.4,0,.37,0,r.palm);
 let tp2=r.palm;for(let k=0;k<4;k++){const t=new THREE.Group();t.position.y=k?.36:.32;t.rotation.z=k?.07:.05;tp2.add(t);P('cyl6',ZM(0x8a4f28,.9),.13-.015*k,.38,.13-.015*k,0,.19,0,t);P('cyl6',ZM(0x55301c,.9),.145-.015*k,.04,.145-.015*k,0,.02,0,t);tp2=t}
 r.leaves=[];for(let k=0;k<7;k++){const l=new THREE.Group();l.rotation.y=k/7*Math.PI*2;tp2.add(l);l.position.y=.38;const lf=new THREE.Group();lf.rotation.x=l.userData.r0=.9;l.add(lf);lf.userData.r0=.9;
  P('box',k%2?leafA:leafB,.17,.025,.78,0,0,.39,lf);P('box',leafC,.03,.03,.72,0,.01,.37,lf);r.leaves.push(lf)}
 for(let k=0;k<3;k++)P('sph',ADDM(0xffc83d),.09,.09,.09,Math.cos(k*2.1)*.1,.3,Math.sin(k*2.1)*.1,tp2);
 /* pali di bambu', trave frontale, torce tiki */
 for(const x of[-1.75,1.75]){P('cyl',bam,.14,2.6,.14,x,3.0,1.3,B);for(const y of[2.1,2.9,3.6])P('cyl',bamD,.16,.04,.16,x,y,1.3,B);P('cyl',bam,.13,1.15,.13,x,3.65,-1.3,B);for(const z of[1.3,-1.3])P('cyl',bamD,.17,.05,.17,x,3.9,z,B)}
 P('cyl',bam,.12,3.7,.12,0,3.86,1.3,B).rotation.z=Math.PI/2;
 r.tor=[];for(const sd of[-1,1]){const x=sd*1.75,t=new THREE.Group();t.position.set(x+sd*.02,3.12,1.47);B.add(t);
  P('box',brass,.04,.04,.2,0,-.12,-.08,t);P('cyl',bamD,.08,.5,.08,0,-.1,0,t);P('cone',ZM(0x55301c,.9),.2,.2,.2,0,.2,0,t).rotation.x=Math.PI;P('cyl',brass,.2,.03,.2,0,.27,0,t);
  const f=flame(t,0,.28,0,.17,.42,0xff9a2a);f.rotation.x=Math.PI;f.position.y=.28;r.tor.push(f)}
 /* bicchieri appesi a testa in giu' sotto il tetto */
 for(const sd of[-1,1]){P('box',walnut,.9,.04,.06,sd*1.15,3.62,.95,B);for(let k=0;k<4;k++){const x=sd*1.15+(k-1.5)*.2,gm=ZA(0x3a3328);P('cyl',gm,.012,.1,.012,x,3.55,.95,B);P('cone',gm,.13,.12,.13,x,3.45,.95,B);P('cyl',ZA(0x2a2418),.1,.008,.1,x,3.605,.95,B)}}
 /* tetto di paglia a falde, frange e lucine a goccia */
 const roof=new THREE.Group();roof.position.set(0,4.22,0);B.add(roof);
 const rc=P('cone',straw,5.1,.95,3.9,0,.45,0,roof);rc.rotation.y=Math.PI/8;const rc2=P('cone',straw2,5.35,.28,4.12,0,.06,0,roof);rc2.rotation.y=Math.PI/8;
 for(let k=0;k<3;k++){const b=P('cone',k%2?straw3:straw2,4.3-k*1.2,.05,3.3-k*.9,0,.32+k*.22,0,roof);b.rotation.y=Math.PI/8}
 P('cone',straw2,.5,.4,.5,0,1.05,0,roof);P('cyl',bamD,.12,.12,.12,0,.9,0,roof);
 r.awn=[];for(let i=0;i<34;i++){const a=i/34*Math.PI*2,c=Math.cos(a),sn=Math.sin(a);
  const fg=new THREE.Group();fg.position.set(sn*2.6*.98,-.06,c*2.0*.98);roof.add(fg);P('cone',i%3===0?straw3:i%3===1?straw2:straw,.17,.38+(i%2)*.06,.08,0,-.18,0,fg).rotation.x=Math.PI;fg.rotation.y=a;r.awn.push(fg)}
 r.strl=[];const wireM=ZM(0x2e1810,.7);let px=-1.65,py=3.78;
 for(let i=0;i<11;i++){const u=i/10,x=-1.65+u*3.3,y=3.78-Math.sin(u*Math.PI)*.2;
  if(i){const dx=x-px,dy=y-py,w=P('box',wireM,Math.hypot(dx,dy),.012,.012,(x+px)/2,(y+py)/2,1.36,B);w.rotation.z=Math.atan2(dy,dx)}px=x;py=y;
  P('cyl',brass,.05,.05,.05,x,y-.03,1.36,B);r.strl.push(P('sph',ADDM(i%3===1?0xff9a2a:0xffe0a0),.085,.11,.085,x,y-.1,1.36,B))}
 /* insegna al neon sul bancone */
 const sc=document.createElement('canvas');sc.width=256;sc.height=64;const x=sc.getContext('2d');const tx=new THREE.CanvasTexture(sc);
 const draw=()=>{const gr=x.createLinearGradient(0,0,0,64);gr.addColorStop(0,'#3a1c10');gr.addColorStop(1,'#1e0e08');x.fillStyle=gr;x.fillRect(0,0,256,64);
  x.font='700 36px "Chakra Petch","M PLUS Rounded 1c",sans-serif';x.textAlign='center';x.textBaseline='middle';
  x.shadowColor='#ff6a3d';x.shadowBlur=14;const tt=$t('DA ZARKO','ZARKO’S');x.fillStyle='#ff9a2a';x.fillText(tt,128,34);x.shadowBlur=4;x.shadowColor='#ffc83d';x.fillStyle='#fff0c8';x.fillText(tt,128,34);
  x.shadowBlur=0;x.fillStyle='#ffc83d';for(const sx of[14,242])x.fillRect(sx-3,29,6,6);tx.needsUpdate=true};
 draw();r.signDraw=draw;try{document.fonts.load('700 36px "Chakra Petch"').then(draw,()=>{})}catch(e){}
 const sgn=new THREE.Group();sgn.position.set(0,1.42,1.45);B.add(sgn);
 r.signMat=new THREE.MeshBasicMaterial({map:tx,opacity:ZMK});const sign=new THREE.Mesh(new THREE.PlaneGeometry(1.7,.42),r.signMat);sign.position.z=.03;sgn.add(sign);P('box',walnutD,1.86,.54,.05,0,0,0,sgn);
 for(const sy of[-1,1])P('box',brass,1.86,.03,.03,0,sy*.27,.035,sgn);for(const sxx of[-1,1])P('box',brass,.03,.54,.03,sxx*.93,0,.035,sgn);
 r.sb=[];for(let i=0;i<10;i++){const u=i/9;r.sb.push(P('sph',ADDM(0xffe0a0),.05,.05,.05,-.84+u*1.68,.3,.05,sgn))}
 /* antenna con faro e parabola */
 P('cyl',hullD,.06,.7,.06,0,5.35,0,B);P('cyl',brass,.22,.08,.22,0,5.05,0,B);r.beacon=P('sph',ADDM(0xff9a2a),.2,.2,.2,0,5.75,0,B);
 r.dish=new THREE.Group();r.dish.position.set(-1.4,4.55,-.95);B.add(r.dish);P('cyl',hullD,.06,.5,.06,0,.25,0,r.dish);const ds=P('cone',enamel,.6,.2,.6,0,.55,0,r.dish);ds.rotation.x=Math.PI*.75;P('sph',ADDM(0xffc83d),.06,.06,.06,0,.62,.12,r.dish);
 r.lz=buildLizard();r.lz.position.set(0,1.75,.45);B.add(r.lz);
 return g;
}
const shopM=castAll(buildShop());shopM.visible=false;scene.add(shopM);
/* chiosco: parti statiche unite, i dettagli piccoli non proiettano ombra */
pruneShadows(shopM,.45);shopM.traverse(o=>{if(o.isMesh&&o.geometry===GEO.sph&&Math.max(o.scale.x,o.scale.y,o.scale.z)<.11)o.geometry=GEO.ico});/* perline e fiorellini: icosaedro (20 triangoli invece di 216), a questa distanza non si distingue */btReg(shopM);
const ship={st:'off',t:0,v:0,sq:{x:0,v:0}};
/* animazione del mercante: respiro, sguardo, battito di ciglia, lingua, coda, creste; quando e' libero sceglie un'attivita' da bancone */
function rigLizard(dt){
 const lz=shopM.userData.r.lz,r=lz.userData.r,s=r.st,mood=ZS.mt>0?ZS.mood:'',busy=!!mood||s.happy>0||s.wave>0,talk=ZS.talk>0;
 const br=Math.sin(T*2.2);r.torso.scale.set(1+br*.012,1+br*.03,1+br*.012);r.head.position.y=.9+Math.sin(T*2.2+.6)*.02;
 s.at-=dt;if(window.__zfix){s.act=window.__zfix===1?'idle':window.__zfix;s.at=9}if(busy&&s.act!=='idle'){s.act='idle';s.at=1.2}
 if(s.at<=0){s.act=busy?'idle':pick(['idle','polish','polish','lean','drum']);s.at=s.act==='idle'?rnd(2,3.5):rnd(4,6.5)}
 const act=s.act,D=(o,k,v,sp)=>o[k]=damp(o[k],v,sp||7,dt);
 const yaw=act==='polish'?-.2:Math.atan2(R.x,20)*.8;if(!mood){D(r.head.rotation,'y',yaw+Math.sin(T*.7)*.12,4);r.head.rotation.z=Math.sin(T*1.1)*.06;D(r.head.rotation,'x',act==='polish'?.3:act==='lean'?-.12:0,5)}
 r.pup.forEach(p=>D(p.position,'x',clamp(R.x*.012,-.035,.035),6));
 s.blink-=dt;if(s.blink<=0){s.bt+=dt;const k=s.bt<.07?1-s.bt/.07:s.bt<.14?(s.bt-.07)/.07:1;r.eyes.forEach(e=>e.scale.y=Math.max(.08,k));if(s.bt>=.14){s.blink=Math.random()<.2?.15:rnd(1.8,4);s.bt=0}}
 if(!talk&&s.tt===0)D(r.jaw.position,'y',.03,10);if(!talk){s.tg-=dt;if(s.tg<=0){s.tt+=dt;const u=s.tt/.32;r.tongue.scale.z=Math.max(.001,E.bell(Math.min(1,u)));r.jaw.position.y=.03-.04*E.bell(Math.min(1,u));if(u>=1){s.tg=rnd(3,6);s.tt=0}}}
 const ts=s.happy>0?7:mood==='sad'?1:act==='lean'?1.6:2.4;r.tail.forEach((t,i)=>{t.rotation.y=Math.sin(T*ts-i*.7)*(s.happy>0?.55:.35);t.rotation.x=.12});
 r.gog.rotation.x=-1.05+(s.happy>0||mood==='laugh'?Math.abs(Math.sin(T*16))*-.12:0)+Math.sin(T*2.2+.6)*.015;r.lids.forEach(l=>D(l.position,'y',mood==='sad'?.02:mood==='think'?.045:s.poke>0?.11:.075,10));
 if(s.poke>0){s.poke=Math.max(0,s.poke-dt);const u=E.bell(1-s.poke/.45);lz.position.z=.45-.1*u;r.head.rotation.x-=.25*u;r.eyes.forEach(e=>e.scale.x=e.scale.z=1+.18*u)}else{lz.position.z=.45;r.eyes.forEach(e=>e.scale.x=e.scale.z=1)}
 const fl=s.happy>0||mood==='laugh'?1.4:mood==='sad'?.55:talk?1.05+.1*Math.sin(T*9):.85;r.frills.forEach((f,i)=>{f.scale.setScalar(damp(f.scale.x,fl,8,dt));f.rotation.y=(i?-1:1)*(Math.sin(T*2.6)*.08+(fl-.85)*.3)});
 r.crest.forEach((c,i)=>c.rotation.x=-.5+Math.sin(T*3-i*.8)*.08+(s.happy>0?-.3:0));
 r.brows.forEach((b,i)=>{const sd=i?1:-1;D(b.rotation,'z',mood==='sad'?sd*.35:mood==='think'?(i?-.35:.1):s.happy>0||mood==='laugh'?-sd*.1:-sd*.15,10);D(b.position,'y',mood==='think'||s.happy>0?.48:.45,10)});
 r.glass.visible=r.rag.visible=act==='polish';
 const A=r.arms,F=r.fore;
 if(s.happy>0){s.happy=Math.max(0,s.happy-dt);const u=1-s.happy/.7;lz.position.y=1.75+Math.abs(Math.sin(u*Math.PI*2))*.22;D(A[0].rotation,'z',-2.5,14);D(A[1].rotation,'z',2.5,14);F.forEach(f=>D(f.rotation,'x',-.3,10))}
 else if(s.wave>0){s.wave=Math.max(0,s.wave-dt);D(lz.position,'y',1.75,8);D(A[1].rotation,'z',2.2,14);A[1].rotation.x=-.2;F[1].rotation.z=Math.sin(T*13)*.45;D(F[1].rotation,'x',-.5,10);D(A[0].rotation,'z',-.15,6)}
 else{D(lz.position,'y',1.75,8);D(F[1].rotation,'z',0,8);
  if(mood){F.forEach((f,i)=>D(f.rotation,'x',mood==='think'&&i?-1.9:mood==='show'&&i?-.25:-.2,8));D(r.torso.rotation,'x',0,6)}
  else if(act==='polish'){D(A[0].rotation,'x',-.75,6);D(A[0].rotation,'z',.4,6);D(F[0].rotation,'x',-1.25,6);
   D(A[1].rotation,'x',-.7+Math.cos(T*7)*.06,8);D(A[1].rotation,'z',-.45+Math.sin(T*7)*.1,8);D(F[1].rotation,'x',-1.2+Math.cos(T*7)*.12,8);D(r.torso.rotation,'x',.04,4);
   r.glass.rotation.y+=dt*2}
  else if(act==='lean'){D(r.torso.rotation,'x',.2,4);A.forEach((a,i)=>{D(a.rotation,'x',-.75,5);D(a.rotation,'z',(i?-1:1)*.22,5)});F.forEach(f=>D(f.rotation,'x',-.55,5))}
  else if(act==='drum'){D(r.torso.rotation,'x',.06,4);D(A[1].rotation,'x',-.62,6);D(A[1].rotation,'z',-.12,6);D(F[1].rotation,'x',-.85+Math.abs(Math.sin(T*11))*.22,14);D(A[0].rotation,'x',0,6);D(A[0].rotation,'z',-.12+Math.sin(T*1.6)*.05,6);D(F[0].rotation,'x',-.15,6);r.head.rotation.z+=Math.sin(T*5.5)*.05}
  else{D(r.torso.rotation,'x',0,4);A.forEach((a,i)=>{D(a.rotation,'x',0,6);D(a.rotation,'z',(i?1:-1)*(.12-Math.sin(T*1.6)*.05),6)});F.forEach((f,i)=>D(f.rotation,'x',-.18-Math.sin(T*1.6+i)*.05,6))}}
}
function rigShip(dt){
 if(!shopM.visible)return;
 const r=shopM.userData.r;ship.t+=dt;let thrust=.12;
 if(ship.st==='land'){const u=sat(ship.t/2.4);shopM.position.y=14*(1-E.outC(u));shopM.rotation.z=Math.sin(ship.t*2.2)*.06*(1-u);shopM.rotation.x=(1-u)*.12;thrust=1.25-u*.8;
  r.legs.forEach(l=>l.scale.y=lerp(.15,1,E.outB(sat((u-.55)/.45))));
  if(u>.6&&Math.random()<dt*30)fx.smoke(rnd(-2,2),.1,-20+rnd(-1.2,1.2),PL.dust,1,.9,{scroll:0,vx:rnd(-3,3),vz:rnd(-1,1),vy:rnd(.2,.8)});
  if(u>=1){ship.st='idle';ship.t=0;ship.sq.v=-2.4;fx.ring(0,.05,-20,0xffffff,5.5,.6);for(let i=0;i<16;i++){const a=i/16*Math.PI*2;fx.smoke(Math.cos(a)*2,.15,-20+Math.sin(a)*1.4,PL.dust,1,1,{scroll:0,vx:Math.cos(a)*4,vz:Math.sin(a)*3,vy:.5,life:1.1})}shake(.25);SND.shipLand();lightX(0,.5,-20,0xff9a2a,3);shopM.userData.r.lz.userData.r.st.wave=1.8}}
 else if(ship.st==='lift'){ship.v+=dt*13;shopM.position.y+=ship.v*dt;thrust=1.6;shopM.rotation.x=damp(shopM.rotation.x,-.1,3,dt);r.legs.forEach(l=>l.scale.y=damp(l.scale.y,.15,5,dt));
  if(shopM.position.y<3&&Math.random()<dt*40)fx.smoke(rnd(-2,2),.1,-20+rnd(-1,1),PL.dust,1,1.1,{scroll:0,vx:rnd(-4,4),vz:rnd(-1.5,1.5)});
  if(shopM.position.y>48){shopM.visible=false;ship.st='off'}}
 spr(ship.sq,0,160,9,dt);r.body.position.y=Math.min(0,ship.sq.x*.12);
 r.fl.forEach((f,i)=>{f.scale.y=Math.max(.05,thrust*(.85+Math.random()*.3))*1.3;if(thrust>.8&&Math.random()<dt*25){const p=new V3().setFromMatrixPosition(f.matrixWorld);FXG.add({x:p.x,y:p.y-thrust*1.2,z:p.z,vx:rnd(-.5,.5),vy:-rnd(3,6),vz:rnd(-.5,.5),life:.25,s0:.12,s1:0,str:1.5,c:CC(0xff9a2a)})}});
 r.beacon.visible=Math.sin(T*7)>-.2;r.tor.forEach((f,i)=>f.scale.y=.42*(.92+.1*Math.sin(T*13+i*2.3)+.07*Math.sin(T*31+i*1.7)));r.sb.forEach((b,i)=>b.visible=(i+Math.floor(T*5))%3!==0);
 if(r.regT>0){r.regT=Math.max(0,r.regT-dt);const u=1-r.regT/1.1;r.drawer.position.z=.12+.22*E.bell(Math.min(1,u*1.5));r.crank.rotation.x=-Math.min(1,u*2.2)*Math.PI*2;r.regFlag.scale.y=Math.max(.01,Math.min(1,u*7)*(u>.8?(1-u)/.2:1))}
r.dish.rotation.y+=dt*1.4;
 const fl=Math.random()<.04?.4:1;r.signMat.color.setScalar(damp(r.signMat.color.r,fl,20,dt));
 r.awn.forEach((a,i)=>a.rotation.x=Math.sin(T*2.4+i*.9)*.09);
 const ph=Math.floor(T*6);r.bulbs.forEach((b,i)=>b.visible=(i+ph)%4!==0);r.nav.forEach((n,i)=>n.visible=Math.sin(T*3.2+i*Math.PI)>.2);
 r.strl.forEach((b,i)=>b.scale.setScalar(.09*(.8+.25*Math.sin(T*2.6+i*1.7))));r.jars.forEach((j,i)=>j.scale.y=.18*(.92+.08*Math.sin(T*3+i)));
 r.palm.rotation.z=Math.sin(T*1.1)*.035;r.leaves.forEach((l,i)=>l.rotation.x=l.userData.r0+Math.sin(T*1.9+i*1.3)*.07);r.nf.forEach(f=>f.scale.y=(.3+thrust*.55)*(.9+Math.random()*.2));
 rigLizard(dt);zkRig(dt);
 shadow(0,-20,2.8,shopM.position.y);
}

/* chiosco: luci calde mentre la camera e' sul chiosco (anche in decollo); la tavolozza fissa la da' il marcatore alfa. I valori del pianeta
 vengono riletti se cambiano nel frattempo (nuova zona) e rimessi quando il peso torna a zero. */
const SW={hc:new THREE.Color(0xffe2bc),hg:new THREE.Color(0x4a2814),sc:new THREE.Color(0xffd29a),rc:new THREE.Color(0xff9a50),hi:.52,si:1.2,ri:.4};
function shopPalTick(rdt){
 const on=shopM.visible&&(camMode==='shop'||ship.st==='lift');SPK.k=on?Math.min(1,SPK.k+rdt*1.4):Math.max(0,SPK.k-rdt*2.5);
 let L=SPK.lb;
 if(!SPK.k){if(L){hemi.color.copy(L.hc);hemi.groundColor.copy(L.hg);sun.color.copy(L.sc);sun.intensity=L.si;rim.color.copy(L.rc);rim.intensity=L.ri;SPK.lb=null}return}
 if(L&&(!hemi.color.equals(L.ah)||!hemi.groundColor.equals(L.ag)||!sun.color.equals(L.as)||sun.intensity!==L.asi||!rim.color.equals(L.ar)))L=null;
 if(!L)L=SPK.lb={hc:hemi.color.clone(),hg:hemi.groundColor.clone(),sc:sun.color.clone(),si:sun.intensity,rc:rim.color.clone(),ri:rim.intensity,ah:new THREE.Color(),ag:new THREE.Color(),as:new THREE.Color(),ar:new THREE.Color(),asi:0};
 const k=SPK.k*SPK.k*(3-2*SPK.k);
 hemi.color.copy(L.hc).lerp(SW.hc,k);hemi.groundColor.copy(L.hg).lerp(SW.hg,k);sun.color.copy(L.sc).lerp(SW.sc,k);sun.intensity=lerp(L.si,SW.si,k);rim.color.copy(L.rc).lerp(SW.rc,k);rim.intensity=lerp(L.ri,SW.ri,k);hemi.intensity=lerp(hemiBase,SW.hi,k);
 L.ah.copy(hemi.color);L.ag.copy(hemi.groundColor);L.as.copy(sun.color);L.asi=sun.intensity;L.ar.copy(rim.color);
}
/* tocco su Zarko nella scena: stesso effetto del tocco sul fumetto */
const ZHB=new THREE.Box3(),ZRC=new THREE.Raycaster(),ZNV=new THREE.Vector2();
function zarkoHit(cx,cy){const lz=shopM.userData.r.lz;ZHB.setFromObject(lz).expandByScalar(.08);ZNV.set((cx-APP.x)/APP.w*2-1,-((cy-APP.y)/APP.h)*2+1);ZRC.setFromCamera(ZNV,camera);return ZRC.ray.intersectsBox(ZHB)}

/* ================= VARCO E ARENA ================= */
/* varco della diramazione: arco su una corsia casuale, si attraversa per aprirlo (serve la Chiave a impulsi) */
const gate=new THREE.Group(),GT={};
{
 const dk=MS(0x2b2f36),st=MS(0x4a4f58);
 for(const s of[-1,1]){P('box',dk,.42,.12,.5,s*.86,.06,0,gate);P('box',st,.18,2.5,.28,s*.86,1.25,0,gate);P('box',dk,.26,.3,.36,s*.86,2.5,0,gate)}
 P('box',dk,1.98,.24,.34,0,2.52,0,gate);P('box',st,1.5,.08,.3,0,2.36,0,gate);
 GT.lm=new THREE.MeshBasicMaterial({color:0x37e0ff});for(const s of[-1,1])P('box',GT.lm,.05,2.2,.05,s*.75,1.2,.12,gate);
 GT.lamps=[-1,1].map(s=>P('sph',new THREE.MeshBasicMaterial({color:0x37e0ff}),.14,.14,.14,s*.86,2.72,0,gate));
 const bc=document.createElement('canvas');bc.width=64;bc.height=64;const x=bc.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,64,64);x.strokeStyle='#fff';x.lineWidth=5;for(let i=-64;i<128;i+=16){x.beginPath();x.moveTo(i,0);x.lineTo(i+64,64);x.stroke()}
 GT.tex=new THREE.CanvasTexture(bc);GT.tex.wrapS=GT.tex.wrapT=THREE.RepeatWrapping;GT.tex.repeat.set(1.2,1.6);
 GT.bar=new THREE.Mesh(new THREE.PlaneGeometry(1.5,2.2),new THREE.MeshBasicMaterial({map:GT.tex,color:0x37e0ff,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,side:THREE.DoubleSide,fog:false}));GT.bar.position.set(0,1.18,0);gate.add(GT.bar);
 GT.em=new THREE.Group();GT.em.position.set(0,2.52,.2);gate.add(GT.em);P('cyl',dk,.5,.08,.5,0,0,0,GT.em).rotation.x=Math.PI/2;
 GT.emM=new THREE.MeshBasicMaterial({color:0x37e0ff});const key=new THREE.Group();key.position.z=.05;GT.em.add(key);P('tor',GT.emM,.22,.22,.6,-.06,0,0,key);P('box',GT.emM,.16,.04,.04,.07,0,0,key);P('box',GT.emM,.03,.06,.04,.13,-.04,0,key);
 GT.arrM=new THREE.MeshBasicMaterial({color:0x37e0ff,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false});
 GT.arr=[0,1,2,3].map(i=>{const a=new THREE.Group();a.position.set(0,.04,1.4+i*1.25);for(const s of[-1,1])P('box',GT.arrM,.09,.02,.5,s*.15,0,.1,a).rotation.y=-s*.75;gate.add(a);return a});
 castAll(gate);GT.bar.castShadow=false;gate.visible=false;btReg(gate);scene.add(gate);
}
function rigGate(dt){
 if(!gate.visible)return;const key=hasKey(),z=gate.position.z,near=z>-14&&!gateOn,inLane=Math.abs(R.x-gate.position.x)<.8;
 const col=gateOn?0x7dffb0:key?0x37e0ff:0xffb000;
 GT.tex.offset.y-=dt*(gateOn?3:key?1:.35);
 if(GT.open<=0)GT.bar.material.color.setHex(col).multiplyScalar(key?(near&&inLane?.95:.6):.35);
 const blink=near&&key&&Math.sin(T*(inLane?16:8))>0;
 GT.lm.color.setHex(blink?0xffffff:col);GT.emM.color.setHex(col);GT.lamps.forEach((l,i)=>l.material.color.setHex(blink&&i===(Math.sin(T*4)>0?0:1)?0xffffff:col));
 GT.em.rotation.z=gateOn?GT.em.rotation.z+dt*9:Math.sin(T*2)*.12;
 GT.arrM.color.setHex(0x37e0ff).multiplyScalar(inLane?.75:.45);
 GT.arr.forEach((a,i)=>{a.visible=key&&!gateOn;a.scale.setScalar(1+.3*Math.max(0,Math.sin(T*9+i*1.2)))});
 if(GT.open>0){GT.open=Math.min(1,GT.open+dt/.5);const u=GT.open;GT.bar.scale.set(1+u*.6,1+u*.3,1);GT.bar.material.color.setHex(0x7dffb0).multiplyScalar(1.2*(1-u))}
}
const walls=new THREE.Group(),wallP=[];
{
 for(const s of[-1,1])for(let i=0;i<5;i++){const p=new THREE.Group();p.position.set(s*4.75,0,2-i*6.5);P('box',MS(0x2b2f36),.55,2.8,.55,0,1.4,0,p);P('box',MS(0x4a5563),.72,.2,.72,0,2.86,0,p);P('box',MS(0x4a5563),.72,.2,.72,0,.1,0,p);
  const lm=new THREE.MeshBasicMaterial({color:0xff4d5e});P('box',lm,.1,2.2,.1,-s*.29,1.4,0,p);P('box',lm,.42,.08,.42,0,3.0,0,p);walls.add(p);wallP.push({p,lm,i,s,d:i*.09+(s>0?.05:0),up:false})}
 const fm=new THREE.MeshBasicMaterial({color:0xff4d5e,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false});walls.userData.fm=fm;
 for(const s of[-1,1])for(const y of[.7,1.7]){const f=P('box',fm,.04,.04,26,s*4.75,y,2-13,walls);f.userData.fence=1}
 castAll(walls);walls.visible=false;btReg(walls);scene.add(walls);
}
let wallsT=0,wallsDown=-1;
function rigWalls(dt){
 if(!walls.visible)return;wallsT+=dt;
 for(const w of wallP){let u;if(wallsDown<0){u=sat((wallsT-w.d)/.5);if(u>.85&&!w.up){w.up=true;fx.smoke(w.p.position.x,.1,w.p.position.z,PL.dust,4,.7,{scroll:0});fx.ring(w.p.position.x,.05,w.p.position.z,0xff4d5e,1.4,.35)}w.p.position.y=-3.2*(1-E.outB(u))}
  else{u=sat((wallsT-wallsDown-w.d)/.4);w.p.position.y=-3.2*E.inC(u)}
  const b=.35+.65*Math.max(0,Math.sin(T*7-w.i*1.1));if(w.lc)w.lm.color.copy(w.lc).multiplyScalar(b*HG);else w.lm.color.setRGB(b,b*.3,b*.37).multiplyScalar(HG)}
 arWallsAnim(dt);
 const fu=wallsDown<0?sat((wallsT-.8)/.3):1-sat((wallsT-wallsDown)/.2);walls.userData.fm.opacity=fu*(.45+.25*Math.sin(T*14));
 if(wallsDown>=0&&wallsT-wallsDown>1.4)walls.visible=false;
}

/* ================= POOL ================= */
const pools={};
function get(k,make){const p=pools[k]||(pools[k]=[]);let o=p.pop();if(!o)o=btReg(make());if(!o.parent)scene.add(o);o.visible=true;return o}
function put(k,o){o.visible=false;if(o.parent===scene)scene.remove(o);pools[k].push(o)}

/* ================= STATO ================= */
let state='menu',phase='run',phaseT=0,runLen=34,cycle=0,S=0,tS=0,T=0;
let fovKick=0,camFov=58,coinAcc=0,coinAccT=0,wxT=3,pfT=0,pfN=0,pfS=0,casN=0;
let hp=100,shield=0,touching=false,dragId=null,sx=0,srx=0,fireT=0,trauma=0,hitstop=0,timeScale=1;
let enemies=[],shots=[],eshots=[],coins=[];
let spawnT=1,gateAt=.4,gateDone=false,gateOn=false,branchT=0,arena=null,introT=0;
let run=null,evoQ=[],countT=0,gateWarn=false,shopItems=[],dying=0,shownCoins=SV.coins,ambT=0;
const keys={};
const shake=v=>{if(SV.fx)trauma=Math.min(1,trauma+v)};/* effetti visivi spenti: niente scossoni di camera */
const rLvl=()=>1+Math.floor(Math.sqrt(SV.kills/20));
const maxHP=()=>{const a=ARMORS[SV.worn],l=SV.armors[SV.worn]||0;return Math.round(100+8*(rLvl()-1)+a.hp+(SV.worn==='telaio'?0:Math.min(l,2)*15))};
const defense=()=>{const a=ARMORS[SV.worn],l=SV.armors[SV.worn]||0;return a.def+(SV.worn==='telaio'?0:Math.min(l,2)*.05)};
const passive=id=>SV.worn===id&&(SV.armors[id]||0)>=3;
/* esperienza per livello: circa il doppio di prima, e cresce piu' in fretta verso il 10 (L1 16, L5 248, L9 672) */
const need=L=>Math.round(16*Math.pow(L,1.7));
/* la barra e' la scorta di munizioni (0-100%) per tutte le armi, blaster compreso (si ricarica da Zarko) */
const broken=id=>id!=='blaster'&&!!SV.weapons[id]&&SV.weapons[id].cond<=0;
/* D1: capacita' del caricatore comprata da Zarko (0..3, +25% ciascuna): il consumo per colpo si divide per capMul */
const CAPMAX=3,capLv=id=>(SV.cap&&SV.cap[id])|0,capMul=id=>1+.25*capLv(id),capCost=id=>Math.max(120,Math.ceil(WEAPONS[id].price*.3*(capLv(id)+1)));
/* arma di ripiego quando quella in uso e' scarica: il blaster se ha colpi, altrimenti la piu' carica (mai il drone) */
const wBackup=()=>broken('blaster')||!SV.weapons.blaster?WORDER.filter(k=>k!=='drone'&&SV.weapons[k]&&!broken(k)).sort((a,b)=>SV.weapons[b].cond-SV.weapons[a].cond)[0]||null:'blaster';
const condMul=c=>1;
const condCol=c=>c>=50?'#7dffb0':c>=25?'#ffc23d':'#ff4d5e';
function wearW(id,v){const w=SV.weapons[id];if(!w||id==='blaster')return;v/=capMul(id);const o=w.cond;w.cond=Math.max(0,w.cond-v);if(Math.floor(o)!==Math.floor(w.cond))barDirty=true;
 if(o>=25&&w.cond<25&&w.cond>0)toast($t(`${WEAPONS[id].name}: munizioni in esaurimento`,`${WEAPONS[id].name}: ammo running low`),'warn')}
function breakWeapon(id){
 const p=new V3(0,0,R.muzZ*.5).applyMatrix4(R.bar.matrixWorld);fx.smoke(p.x,p.y,p.z,0x3d3f46,3,.35,{scroll:0});
 SND.deny();
 const nx=wBackup();barDirty=true;
 /* tutto scarico: il rover resta senza colpi finche' non trova una cassa o arriva da Zarko (avviso al massimo ogni 6 s) */
 if(!nx){if(T-dryT>6){dryT=T;toast($t('Tutte le armi sono scariche: cerca le casse o ricarica da Zarko','Every weapon is empty: grab crates or reload at Zarko’s'),'bad')}return .6}
 toast($t(`${WEAPONS[id].name}: munizioni finite${nx!=='blaster'?', passo a '+WEAPONS[nx].name:''}`,`${WEAPONS[id].name}: out of ammo${nx!=='blaster'?', switching to '+WEAPONS[nx].name:''}`),'bad');SV.sel=nx;mountWeapon();updateDrones();return .2}
let dryT=-99;

/* Bonus di maestria Lv.10: calibrato sul ruolo e sul moltiplicatore di danno già presente nelle evoluzioni. */
const WMAXDMG=Object.freeze({"blaster":1,"ventaglio":1.35,"perforante":1.45,"drone":1.25,"mortaio":1.4,"ricerca":1.35,"criogeno":1.35,"fulmine":1.45,"acido":1.35,"boomerang":1.5,"aculei":1.3,"mine":1.4,"fiamma":1.3,"meteora":1.25,"doppietta":1.4,"gatling":1.3,"buconero":1.25,"prisma":1.25,"sonico":1.35,"cristallo":1.4});
/* Forza di partenza delle armi acquistate: al Lv.1 un'arma vale quanto il blaster al livello che si ha di solito quando si sblocca il suo
   pianeta (piu' cara = un po' piu' forte dentro lo stesso pianeta); il vantaggio [Lv.1, Lv.10] si riduce salendo di livello; il danno non
   cala mai da un livello al successivo (la cadenza sale comunque del 6% a livello). Tarato con __cg.dps (bersaglio singolo e 5 bersagli su corsie diverse). Blaster invariato. */
const WTIER={ventaglio:[5.16,4.4],perforante:[4.15,3.54],drone:[2.2,1.3],mortaio:[2.89,1.15],ricerca:[6.29,2.76],criogeno:[3.25,1.87],fulmine:[2.84,2.06],acido:[2.94,1.25],boomerang:[6.09,3.19],aculei:[2.4,1.18],mine:[3.1,1.32],fiamma:[2.99,1.0],meteora:[1.91,1.0],doppietta:[5.33,1.79],gatling:[2.17,1.02],buconero:[1.75,1.0],prisma:[2.26,1.0],sonico:[2.85,1.06],cristallo:[3.6,1.33]};
const WTF={};for(const id in WTIER){const [a,b]=WTIER[id];let p=0;WTF[id]=[...Array(10)].map((_,i)=>{const r=(1+.16*i)*(a+(b-a)*i/9),v=Math.max(r,p);p=v;return v})}
/* blaster (richiesta utente, 14 dicembre 2026): cresce poco (+4% di danno a livello) perche' le armi acquistate restino piu' forti; solo al Lv.10 si avvicina a quelle di Ferrox */
const wDmgScale=(id,L)=>(WTF[id]?WTF[id][clamp(L,1,10)-1]:id==='blaster'?1+.04*(L-1):1+.16*(L-1))*(L>=10?(WMAXDMG[id]||1):1);
const wst=id=>{const L=(SV.weapons[id]||{lvl:1}).lvl,W=WEAPONS[id];return{L,dmg:W.dmg*wDmgScale(id,L),rate:W.rate/(1+.06*(L-1))}};
let D={hp:1,dmg:1,fire:1,rate:1};
function calcDiff(){D={hp:PL.hp*(1+.35*cycle),dmg:PL.dmg*(1+.12*cycle),fire:1+.15*cycle,rate:1+.22*cycle};
 /* F2: primo giro di un pianeta mai giocato = giro di ambientamento */
 if(cycle===0&&!(SV.best[SV.planet]>0)){D.hp*=.85;D.dmg*=.9}
 /* F4: dopo 3 sconfitte di fila allo stesso giro dello stesso pianeta il danno nemico cala (-10% a sconfitta, al massimo -30%); non dichiarato */
 const fl=SV.fl&&SV.fl[SV.planet];if(fl){if(cycle>fl.c)delete SV.fl[SV.planet];else if(cycle===fl.c)D.dmg*=1-Math.min(.3,Math.max(0,fl.n-2)*.1)}
 /* F7: difficolta' rilassata = meta' danno nemico */
 if(SV.relax)D.dmg*=.5}
/* monete a 5 rarita': il valore medio resta quello di prima (economia invariata), cambia solo come e' distribuito */
const coinVal=()=>Math.max(1,2*PL.coin*(1+.12*cycle));
const COINT=[{v:1,n:'Comune'},{v:5,n:'Non comune'},{v:10,n:'Rara'},{v:20,n:'Super rara'},{v:50,n:'Ultra rara'}],COINB=[1,.18,.05,.012,.0025],COINP=new Map();
function coinProbs(mean){const key=Math.round(mean*20);let p=COINP.get(key);if(p)return p;const m=key/20;
 const P=t=>{const w=COINB.map((b,k)=>b*t**k),s=w.reduce((a,b)=>a+b,0);return w.map(x=>x/s)},E=t=>P(t).reduce((a,x,k)=>a+x*COINT[k].v,0);
 let lo=1e-3,hi=60;for(let i=0;i<50;i++){const mid=(lo+hi)/2;if(E(mid)<m)lo=mid;else hi=mid}p=P(lo);COINP.set(key,p);return p}
function rollCoin(mean){const p=coinProbs(mean);let r=Math.random();for(let k=0;k<4;k++){if((r-=p[k])<0)return k}return 4}

/* ================= AUDIO ================= */
let hbN=0,lastShot=0,coinCombo=0,coinT=0,hbT=0;
function audio(){const was=SND.ready;if(SND.init()){volSync();if(!was)SND.ambience(PL.amb)}}

/* ================= UI ================= */
const ui=k=>$('#'+k);
const SCR=['menu','shop','evo','wait','count','pause','over'];
function show(id){for(const k of SCR){const el=ui(k),on=k===id;if(on&&el.hidden){const sh=el.querySelector('.sheet');if(sh){sh.classList.remove('up');void sh.offsetWidth;sh.classList.add('up')}}el.hidden=!on}}
function retrig(el,c){el.classList.remove(c);void el.offsetWidth;el.classList.add(c)}
/* un solo toast alla volta: stesso testo = si rinnova quello visibile, testo nuovo = sostituisce il precedente */
let toastEl=null,toastTO=0,toastSnd=0;
function toast(t,type){if(window.__txtLog)window.__txtLog.push('T:'+t);const box=ui('toasts'),cls='toast px'+(type?' '+type:''),now=performance.now();
 if(SND.ready&&now-toastSnd>350){toastSnd=now;if(state==='menu'){if(type!=='bad'&&type!=='warn')SND.home(type==='good'?'good':'tick')}else SND.toast(type)}
 clearTimeout(toastTO);
 if(toastEl&&toastEl.isConnected&&toastEl.textContent===t&&!toastEl.classList.contains('out')){toastEl.className=cls;retrig(toastEl,'bump')}
 else{box.innerHTML='';const el=document.createElement('div');el.className=cls;el.textContent=t;box.appendChild(el);toastEl=el}
 const el=toastEl;toastTO=setTimeout(()=>{el.classList.add('out');setTimeout(()=>{el.remove();if(toastEl===el)toastEl=null},260)},2000)}
let bannerTO=0;
function banner(t,sub,pl){if(window.__txtLog)window.__txtLog.push('B:'+t+' / '+(sub||''));const b=ui('banner');b.innerHTML='';const bb=document.createElement('div');bb.className='bb';const s=document.createElement('span');s.textContent=t.toUpperCase();bb.append(s);if(sub){const m=document.createElement('small');m.textContent=sub;bb.append(m)}b.append(bb);b.className='';void b.offsetWidth;const k=pl?' pl':'';b.className='in'+k;clearTimeout(bannerTO);bannerTO=setTimeout(()=>{b.className='out'+k},pl?2000:1200)}
function flashScreen(col,a,dur){PP.flc.set(col||'#fff');PP.fl=Math.min(SV.lowFl?.3:.6,(a==null?1:a)*(SV.fx?1:.45));/* I5: mai oltre il 60% (30% con RIDUCI LAMPI) */if(SV.lowFl)dur=Math.max(dur||.35,.5);PP.flD=1/(dur||.35)*(a==null?1:a);}
let lvupIds=new Set();
/* ===== ARSENALE DA CAMPO (tendina armi) =====
   chiusa: "caricatore" agganciato al bordo (di serie a destra) con arma in uso, Lv, munizioni a tacche ed esperienza;
   aperta (gioco in pausa): scheda dell'arma in uso + rastrelliera a 4 colonne con tutte le 20 armi nell'ordine del gioco
   (possedute, scariche, drone col suo stato, bloccate con il pianeta da cui si comprano). Si ricostruisce solo a tendina aperta. */
const LOCKI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"><rect x="5" y="11" width="14" height="10"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const xpPct=w=>w.lvl>=10?100:Math.min(100,Math.round(w.xp/need(w.lvl)*100));
const ammoOf=(id,w)=>Math.round(w.cond);
function renderBar(){
 const n=WORDER.filter(id=>SV.weapons[id]).length;ui('armCnt').textContent=n+'/'+WORDER.length;
 /* scheda dell'arma in uso */
 const id=SV.sel,w=SV.weapons[id]||{lvl:1,xp:0,cond:100},W=WEAPONS[id],c=ammoOf(id,w),xp=xpPct(w);
 const hero=ui('armHero');hero.style.setProperty('--wc',hex(W.col));
 hero.innerHTML=`<div class="hTop"><span class="hIc">${ICON[id]}</span><span class="hTx"><small>${$t('IN USO','EQUIPPED')}</small><b>${W.name}</b><span class="hLv"><em>Lv.${w.lvl}</em><span class="pips">${'<i></i>'.repeat(10)}</span></span></span></div>`+
  `<p class="hD">${W.desc}</p>`+
  `<div class="hM"><span class="ml">${$t('MUNIZIONI','AMMO')}</span><span class="mb sg"><i style="transform:scaleX(${c/100});background:${condCol(c)}"></i></span><span class="mv" style="color:${condCol(c)}">${id==='blaster'?'∞':c+'%'}</span></div>`+
  `<div class="hM"><span class="ml">${$t('ESPERIENZA','EXPERIENCE')}</span><span class="mb"><i style="transform:scaleX(${xp/100})"></i></span><span class="mv">${w.lvl>=10?'MAX':'→ Lv.'+(w.lvl+1)}</span></div>`;
 hero.querySelectorAll('.pips i').forEach((p,k)=>p.classList.toggle('f',k<w.lvl));
 /* rastrelliera */
 ui('bar').innerHTML=WORDER.map((k,i)=>{const W=WEAPONS[k],w=SV.weapons[k],st=`--wc:${hex(W.col)};--i:${i}`;
  if(!w)return `<button class="slot lock" data-w="${k}" style="${st}" aria-label="${W.name}: ${$t('da sbloccare','locked')}"><span class="sI">${ICON[k]}</span><span class="sK">${LOCKI}</span></button>`;
  const c=ammoOf(k,w),br=broken(k),dr=k==='drone',on=SV.sel===k;
  const dst=dr?(droneT>0?'fly':dCyc?'emp':'rdy'):'';
  return `<button class="slot${on?' on':''}${br&&!dr?' empty hb':''}${dr?' dr hb '+dst:''}${lvupIds.has(k)?' lvup':''}" data-w="${k}" style="${st}" aria-label="${W.name} Lv.${w.lvl}">`+
   `<span class="sL">Lv.${w.lvl}</span><span class="sI">${ICON[k]}</span>`+
   (dr?`<span class="sB">${dst==='fly'?Math.ceil(droneT)+' s':dst==='emp'?$t('USATO','USED'):$t('PRONTO','READY')}</span>`:br?`<span class="sB">${$t('VUOTA','EMPTY')}</span>`:'')+
   `<span class="sA"><i style="transform:scaleX(${c/100});background:${condCol(c)}"></i></span></button>`}).join('');
 lvupIds.clear();
}
/* caricatore (tendina chiusa): il DOM si tocca solo se un valore cambia */
const TABC={id:null,lv:-1,c:-1,x:-1,low:null,el:null};
function renderTab(){const tab=ui('armTab'),cid=SV.sel,cw=SV.weapons[cid]||{lvl:1,cond:100,xp:0},cc=ammoOf(cid,cw),px=xpPct(cw);
 if(!TABC.el){ui('armCur').innerHTML=`<span class="tIc"></span><span class="tLv"></span><span class="tM"><span class="cb sg" title="${$t('Munizioni','Ammo')}"><i></i></span><span class="xb" title="${$t('Esperienza','Experience')}"><i></i></span></span>`;const r=ui('armCur');TABC.el={wi:r.querySelector('.tIc'),lv:r.querySelector('.tLv'),cb:r.querySelector('.cb i'),xb:r.querySelector('.xb i')}}
 const E=TABC.el;
 if(TABC.id!==cid){TABC.id=cid;E.wi.innerHTML=ICON[cid];tab.style.setProperty('--wc',hex(WEAPONS[cid].col));TABC.c=-1}
 if(TABC.lv!==cw.lvl){TABC.lv=cw.lvl;E.lv.innerHTML='<small>Lv.</small>'+cw.lvl}
 if(TABC.c!==cc){TABC.c=cc;E.cb.style.transform=`scaleX(${cc/100})`;E.cb.style.background=condCol(cc)}
 if(TABC.x!==px){TABC.x=px;E.xb.style.transform=`scaleX(${px/100})`}
 const low=cc<25;if(TABC.low!==low){TABC.low=low;tab.classList.toggle('low',low)}
 if(lvupIds.size&&!armOpen)tab.classList.add('new');
}
/* lato del caricatore: di serie a destra (SV.armR non impostato = destra), classe su #app */
const armRight=()=>SV.armR!==false;
function armSide(){document.getElementById('app').classList.toggle('armR',armRight())}
let barDirty=true,armOpen=false;armSide();setTimeout(()=>{try{txtApply()}catch(e){}},0);
function armSet(o){if(o===armOpen||(o&&state!=='play'))return;armOpen=o;document.getElementById('app').classList.toggle('armO',o);ui('armDr').hidden=!o;ui('armTab').classList.toggle('open',o);touching=false;dragId=null;if(SND.ready)SND.tab();
 if(o){ui('armTab').classList.remove('new');renderBar();retrig(ui('armDr'),'go')}}
/* B5: tocco = apre la tendina; scorrimento verticale sul caricatore = arma successiva/precedente senza pausa */
{let ty=null,tid=null;const tb=ui('armTab');
 tb.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();audio();if(armOpen){armSet(false);return}ty=e.clientY;tid=e.pointerId;try{tb.setPointerCapture(e.pointerId)}catch(_){}});
 tb.addEventListener('pointerup',e=>{if(e.pointerId!==tid)return;const dy=e.clientY-ty;ty=tid=null;if(Math.abs(dy)>22&&state==='play'){cycleW(dy>0?1:-1)}else armSet(true)});
 tb.addEventListener('pointercancel',()=>{ty=tid=null})}
function cycleW(d){const L=WORDER.filter(k=>k!=='drone'&&SV.weapons[k]&&!broken(k));if(L.length<2){SND.deny();return}
 const i=L.indexOf(SV.sel),n=L[(i+d+L.length)%L.length];selectW(n);HAPT.play([7]);retrig(ui('armTab'),'swp');dmgNum(R.x,1.9,0,WEAPONS[n].name,WEAPONS[n].col,'st')}
ui('armDr').addEventListener('pointerdown',e=>{if(e.target.closest('.drPan')&&!e.target.closest('#armX'))return;e.stopPropagation();e.preventDefault();armSet(false)});
/* rastrelliera: si seleziona solo con un tocco intenzionale (dito fermo, niente scorrimento, niente pressione lunga) */
{const bar=ui('bar');let bx=0,by=0,bs=0,bt=0,bw=null;
bar.addEventListener('pointerdown',e=>{e.stopPropagation();bw=e.target.closest('.slot');bx=e.clientX;by=e.clientY;bs=bar.scrollTop;bt=performance.now()});
bar.addEventListener('pointercancel',()=>{bw=null});
bar.addEventListener('click',e=>{const b=e.target.closest('.slot');if(!b)return;e.stopPropagation();
 if(e.detail&&(b!==bw||Math.hypot(e.clientX-bx,e.clientY-by)>10||Math.abs(bar.scrollTop-bs)>4||performance.now()-bt>700)){bw=null;return}
 bw=null;const id=b.dataset.w,W=WEAPONS[id];
 if(b.classList.contains('lock')){retrig(b,'no');SND.deny();toast($t(`${W.name}: la vende Zarko${W.pl>0?' da '+PLANETS[W.pl].name+' in poi':''}`,`${W.name}: sold by Zarko${W.pl>0?' from '+PLANETS[W.pl].name+' onward':''}`),null);return}
 const ok=id==='drone'?droneT<=0&&!dCyc:!broken(id);
 if(!ok){retrig(b,'no');selectW(id);return}
 HAPT.play([7],1);selectW(id);if(id!=='drone')renderBar();const t=ui('bar').querySelector(`.slot[data-w="${id}"]`);if(t)retrig(t,'pick');
 if(armOpen)setTimeout(()=>armSet(false),id==='drone'?260:200)})}
function toggleDrone(){const w=SV.weapons.drone;if(!w)return;
 if(droneT>0){toast($t(`Drone in volo: ancora ${Math.ceil(droneT)} s`,`Drone flying: ${Math.ceil(droneT)} s left`),null);return}
 if(dCyc||state!=='play'){toast($t('Il drone decolla da solo all’inizio di ogni giro','The drone takes off by itself at the start of every loop'),null);SND.deny();return}
 dCyc=1;w.cond=100;droneTmax=droneT=droneDur(w.lvl);barDirty=true;save();SND.select(WORDER.indexOf('drone'));updateDrones();
 toast($t(`${droneCount()>1?droneCount()+' droni lanciati':'Drone lanciato'}: ${droneTmax} s di volo`,`${droneCount()>1?droneCount()+' drones launched':'Drone launched'}: ${droneTmax} s of flight`),'good')}
/* B1: con DRONE AUTOMATICO (di serie) i droni decollano da soli quando c'e' un boss o una mischia (>=4 nemici davanti) */
let dAutoT=0;
function droneAuto(dt){if(dCyc||droneT>0||!SV.weapons.drone||phase!=='run'||state!=='play')return;dAutoT-=dt;if(dAutoT>0)return;toggleDrone()}
function droneTick(dt){if(droneT<=0)return;const o=Math.ceil(droneT);droneT=Math.max(0,droneT-dt);if(Math.ceil(droneT)!==o)barDirty=true;
 const el=ui('drT');el.hidden=false;el.querySelector('b').textContent=Math.ceil(droneT)+' s';el.querySelector('i').style.transform=`scaleX(${droneT/droneTmax})`;el.classList.toggle('low',droneT<4);
 if(droneT<=0){updateDrones();el.hidden=true;toast($t('Droni rientrati','Drones are back'),null);SND.blip()}}
function droneStop(){droneT=0;const el=ui('drT');if(el)el.hidden=true;drones.forEach(d=>{d.mode='off';d.m.visible=false})}
function selectW(id){
 const w=SV.weapons[id];if(!w)return;if(id==='drone'){toggleDrone();return}
 if(broken(id)){toast($t(`${WEAPONS[id].name} è scarica: ricarica le munizioni dal mercante`,`${WEAPONS[id].name} is empty: reload it at the merchant`),'bad');SND.deny();return}
 if(SV.sel!==id){SV.sel=id;barDirty=true;SND.select(WORDER.indexOf(id));R.rc.v-=3;mountWeapon();updateDrones()}
}
let lastHp=100;
/* scritture DOM solo se il valore cambia: meno ricalcoli di stile e layout */
const _hw=new Map();function hs(el,k,v){const key=el.id+'|'+k;if(_hw.get(key)===v)return;_hw.set(key,v);if(k==='t')el.textContent=v;else el.style[k]=v}
function hud(){
 apHUD();const m=maxHP(),r=clamp(hp/m,0,1);hs(ui('hpI'),'transform',`scaleX(${r.toFixed(3)})`);
 const tr=ui('hpTr');if(hp!==lastHp)hs(tr,'transitionDelay',hp>lastHp?'0s':'.35s');hs(tr,'transform',`scaleX(${r.toFixed(3)})`);lastHp=hp;
 hs(ui('hpT'),'t',Math.ceil(hp)+'/'+m);const hb=ui('hpBox');hb.classList.toggle('low',r<.3);hb.classList.toggle('mid',r>=.3&&r<.6);
 ui('lowV').classList.toggle('on',r<.3&&!dying);ui('crit').hidden=!(r<.3&&!dying);
 hs(ui('shI'),'transform',`scaleX(${clamp(shield/60,0,1).toFixed(3)})`);
 if(shownCoins!==SV.coins){const d=SV.coins-shownCoins;shownCoins+=Math.sign(d)*Math.max(1,Math.ceil(Math.abs(d)*.18))}
 hs(ui('hC'),'t',NF(shownCoins));
 let pr=0,node=0,sub='';
 if(phase==='run'||phase==='toArena'){pr=.5*clamp(phaseT/runLen,0,1);node=0;if(branchT>0)sub=`<span style="color:#c9b8ff">${$t('DIRAMAZIONE','DETOUR')}</span> ${Math.ceil(branchT)}s`}
 else if(phase==='arena'){node=1;const a=arena;if(a&&a.bd){pr=.5+.5*(a.bd===2?1:.92-.12*AR.bhp)}else if(a){const f=(a.wave-1+(a.total?clamp(a.killed/a.total,0,1):0))/a.waves;pr=.5+.5*f*.85;const left=Math.max(0,a.total-a.killed),n=Math.min(12,a.total);const lk=Math.round(n*(1-left/Math.max(1,a.total)));sub=`${$t('ONDATA','WAVE')} ${Math.max(1,a.wave)}/${a.waves} <span class="pip">${Array.from({length:n},(_,i)=>`<i class="${i<lk?'k':''}"></i>`).join('')}</span>`}}
 else{pr=1;node=2}
 hs(ui('progI'),'transform',`scaleX(${pr.toFixed(3)})`);hs(ui('rGiro'),'t',`${$t('GIRO','LOOP')} ${cycle+1}`);
 if(hud.node!==node){hud.node=node;document.querySelectorAll('#route .nd').forEach((n,i)=>{n.classList.toggle('done',i<node);n.classList.toggle('cur',i===node)})}
 const sb=ui('sub');if(sub){if(sb.innerHTML!==sub)sb.innerHTML=sub;sb.hidden=false}else sb.hidden=true;
}
/* monete che volano al contatore */
let flyN=0;const PV=new V3();
function flyCoin(x,y,z,snd){
 const box=ui('hCi').getBoundingClientRect();if(!box.width||flyN>14){retrig(ui('hCw'),'pop');return}
 PV.set(x,y,z).project(camera);const sx=(PV.x*.5+.5)*APP.w,sy=(-PV.y*.5+.5)*APP.h,tx=box.left-APP.x+box.width/2,ty=box.top-APP.y+box.height/2;
 const el=document.createElement('i');el.className='flyc';ui('fly').appendChild(el);flyN++;
 const mx=lerp(sx,tx,.35)+rnd(-50,50),my=Math.min(sy,ty)+(sy-ty)*.3-50;
 try{const a=el.animate([{transform:`translate(${sx-8}px,${sy-8}px) scale(1.4)`,opacity:1},{transform:`translate(${mx-8}px,${my-8}px) scale(1.1) rotate(180deg)`,offset:.45},{transform:`translate(${tx-8}px,${ty-8}px) scale(.6) rotate(360deg)`,opacity:.9}],{duration:rnd(480,600),easing:'cubic-bezier(.45,0,.7,1)'});a.onfinish=()=>{el.remove();flyN--;retrig(ui('hCw'),'pop');if(snd)SND.coinIn()}}catch(e){el.remove();flyN--}
}

/* ================= CAMERA ================= */
const camP=new V3(0,3.3,6.8),camL=new V3(0,-1.5,0),gP=new V3(),gL=new V3();
let camK=8,camMode='menu';
const ROT={yaw:Math.PI,v:0,pitch:0,drag:null,idle:9,lx:0,ly:0,lt:0,spun:0,foc:null};
let CAMI=0;
/* inquadratura cinematica (ingresso di Vespera): CIN.k 0..1 miscela la camera normale con CIN.p/CIN.l/CIN.f */const CIN={k:0,lk:0,cut:0,p:new THREE.Vector3(),l:new THREE.Vector3(),f:60};/* lk: la camera segue esattamente l'inquadratura (niente ritardo), cut: stacco netto */
function camGoal(){
 const a=APP.w/APP.h,fov=a<.8?58:48,d=clamp(4.7/(Math.tan(fov*Math.PI/360)*a),9,24);
 if(window.__cam){const c=window.__cam;gP.set(c[0],c[1],c[2]);gL.set(c[3],c[4],c[5]);return c[6]}
 if(camMode==='menu'){const H=HNG.on&&MVCAM_H[MV.v],mc=H||MVCAM[MV.v]||MVCAM.hub;MV.cy=damp(MV.cy,mc[0],5,1/60);MV.cd=damp(MV.cd,mc[1],5,1/60);const el=H?(MV.ce=damp(MV.ce==null?H[2]:MV.ce,H[2],5,1/60),Math.max(.03,MV.ce+ROT.pitch*.6)):.615+ROT.pitch,sw=clamp(ROT.idle-2,0,1),cy=MV.cy,cd=MV.cd;gP.set(Math.sin(T*.2)*1.4*sw,cy+cd*Math.sin(el),cd*Math.cos(el));gL.set(0,cy,0);return a<.8?50:40}
 if(camMode==='shop'){if(state==='shop'){const c=window.__sc;if(c){gP.set(c[0],c[1],c[2]);gL.set(c[3],c[4],c[5]);return c[6]}
  /* bancone in vista (piano, cassa, cocktail, vassoio); con un oggetto scelto la camera si avvicina al vassoio (ZS.fk) */
  const f=E.ioC(clamp(ZS.fk||0,0,1)),sx=shopM.position.x,sz=shopM.position.z;gP.set(sx+.3+.3*f,7-.6*f,sz+9.7-1.3*f);gL.set(sx+.3+.36*f,.55+.15*f,sz);return (a<.8?45:40)-3*f}gP.set(0,d*.42,-4+d*.25);gL.set(0,-3.2,-21);return fov}
 if(camMode==='death'){gP.set(R.x*.6,d*.35,d*.42);gL.set(R.x,.4,-1);return fov-6}
 /* boss asceso: la camera alza un po' lo sguardo e allarga il campo, cosi' l'aureola sopra la testa resta sotto la barra del boss */CAMI=damp(CAMI,AR.boss&&AR.boss.bs&&AR.boss.bs.imp&&!AR.boss.dead?1:0,1.5,1/60);
 /* E4: camera un po' piu' vicina e sguardo piu' avanti: nemici lontani piu' grandi */gP.set(R.x*.12,d*.57,d*.76+.5);gL.set(R.x*.1,CAMI*1.5,-9.6-CAMI*3);const f0=fov+(S-8)*.35+(branchT>0?3:0)+CAMI*6;
 if(CIN.k>.001){gP.lerp(CIN.p,CIN.k);gL.lerp(CIN.l,CIN.k);return f0+(CIN.f-f0)*CIN.k}return f0;
}
function updCam(dt){
 const fov=camGoal();camP.x=damp(camP.x,gP.x,camK,dt);camP.y=damp(camP.y,gP.y,camK,dt);camP.z=damp(camP.z,gP.z,camK,dt);
 camL.x=damp(camL.x,gL.x,camK,dt);camL.y=damp(camL.y,gL.y,camK,dt);camL.z=damp(camL.z,gL.z,camK,dt);
 camFov=damp(camFov,fov,4,dt);if(CIN.cut){CIN.cut=0;camP.copy(gP);camL.copy(gL);camFov=fov}else if(CIN.lk>0){const k=Math.min(1,CIN.lk);camP.lerp(gP,k);camL.lerp(gL,k);camFov+=(fov-camFov)*k}fovKick=damp(fovKick,0,6,dt);camera.fov=camFov+(SV.fx?fovKick:0);camera.aspect=APP.w/APP.h;
 trauma=Math.max(0,trauma-dt*1.5);const s=trauma*trauma;
 camera.position.set(camP.x+s*.55*(Math.sin(T*47)+Math.sin(T*23)*.5),camP.y+s*.45*(Math.sin(T*41+1)+Math.sin(T*19)*.5),camP.z);
 camera.lookAt(camL);camera.rotation.z+=s*.05*Math.sin(T*31)+(camMode==='game'?clamp(-R.vx*.0028,-.03,.03):0);camera.updateProjectionMatrix();
}
function resize(){appFit();renderer.setSize(APP.w,APP.h,false);ppSize()}
addEventListener('resize',resize);

/* ================= GIOCO ================= */
function clearWorld(){
 R.ward=1;R.wardBrk=0;R.symN=0;R.symK=0;R.symCd=0;R.heat=0;R.heatBl=0;R.nyet=1;R.inv=0;axClear(shots);bxClear();arClear();esClear();stReset();
 for(const e of enemies){put(e.pk,e.m);if(e.aim)e.aim.visible=false}for(const s of shots)put(s.k,s.m);for(const s of eshots)put(s.k,s.m);for(const c of coins)put(c.k,c.m);
 for(const d of DN){d.el.style.display='none';DNP.push(d.el)}DN.length=0;coinAcc=0;
 enemies=[];shots=[];eshots=[];coins=[];tks.length=0;TK.count=0;FXG.clear();SG.clear();ZAP.clear();FXS.clear();FXD.clear();emitters.length=0;
 for(const e of efx){e.m.parent&&e.m.parent.remove(e.m);efxPool[e.m.userData.type].push(e.m)}efx.length=0;for(const k in IFX){IFX[k].a.length=0;IFX[k].m.count=0}
 gate.visible=false;walls.visible=false;shopM.visible=false;ship.st='off';groundTintGoal.setHex(0xffffff);
}
/* Corsa sospesa (richiesta utente): uscendo a meta' corsa la si riprende dall'inizio del giro in cui si era (punto di ripresa SV.rs, salvato a ogni inizio giro
   e all'apertura della sosta); la corsa finisce solo con la sconfitta. Le monete raccolte nella corsa (SV.rc, gia' dentro SV.coins) si spendono da Zarko
   durante la corsa ma arrivano nel portafoglio della home (bankC) solo a corsa finita (runEnd). */
const bankC=()=>Math.max(0,SV.coins-(SV.rc||0));
function spendC(c){SV.coins-=c;SV.rc=Math.max(0,(SV.rc||0)-c)}
function runEnd(){if(!SV.rs&&!SV.rc)return;SV.rs=null;SV.rc=0;save()}
function runCk(cyc){if(!run)return;SV.rs={pl:SV.planet,cyc:cyc==null?cycle:cyc,hp:Math.max(1,Math.round(hp)),sh:Math.round(shield||0),run:{coins:run.coins|0,kills:run.kills|0,t:run.t||0,rev:run.rev?1:0},zb:JSON.parse(JSON.stringify(ZB.active||{})),rc:SV.rc||0,sp:runSpeed||1,obj:SV.obj?JSON.parse(JSON.stringify(SV.obj)):null};save()}
function startRun(){
 if(SV.rs&&SV.rs.dead)runEnd();const rs=SV.rs;if(rs){SV.planet=rs.pl;const d=(SV.rc||0)-(rs.rc||0);if(d>0){SV.coins-=d;SV.rc=rs.rc||0}if(rs.obj)SV.obj=JSON.parse(JSON.stringify(rs.obj));shownCoins=SV.coins}else runEnd();
 audio();clearWorld();applyPlanet(SV.planet);applyLook();
 if(DEV_AMMO)for(const id in SV.weapons)SV.weapons[id].cond=100;
 SV.here=SV.planet;cycle=rs?rs.cyc:DEV_CYC||(advOn(SV.planet)?advLoop(SV.planet)-1:0);hp=rs?Math.min(maxHP(),rs.hp||maxHP()):maxHP();lastHp=hp;shield=rs?rs.sh||0:0;ZB.active=rs?JSON.parse(JSON.stringify(rs.zb||{})):{};ZB.pend={};zBst();R.x=R.tx=0;run=rs?Object.assign({},rs.run):{coins:0,kills:0,t:0};evoQ=[];dying=0;timeScale=1;runSpeed=rs?rs.sp||1:selectedSpeed(SV.planet);syncRunSpeedHUD();
 /* si parte con l'arma scelta nella home; se e' scarica col ripiego. Tutto scarico: riserva d'emergenza del blaster
    (25%), cosi' una partita non comincia mai senza colpi */
 if(!SV.weapons.blaster)SV.weapons.blaster={lvl:1,xp:0,cond:100};SV.weapons.blaster.cond=100;
 if(!SV.weapons[SV.sel]||SV.sel==='drone'||broken(SV.sel))SV.sel=wBackup();R.g.visible=true;mountWeapon();
 startCycle(true);S=0;barDirty=true;droneStop();tutStart();
 state='intro';introT=0;PP.fade=1;PP.fadeG=0;show(null);ui('hud').hidden=true;camMode='game';camK=2.6;
 flashScreen(hex(PL.lane),.35,.5);SND.rev();
}
/* Ascesa: ogni 5 giri (5, 10, 15...) il boss e' il boss asceso; batterlo la prima volta sul pianeta piu' avanzato sblocca il pianeta successivo */
const IMPG=5,impCyc=()=>(cycle+1)%IMPG===0;
function impUnlock(){const pl=SV.planet;SV.imp=SV.imp||{};SV.imp[pl]=1;ZS.newP=-1;ZS.fin=0;
 /* boss finale: la prima volta che Vespera ascesa cade, il viaggio si chiude (il gioco continua coi giri successivi) */
 if(pl===PLANETS.length-1&&!SV.fin){SV.fin=1;ZS.fin=1;save();setTimeout(()=>{banner($t('Il cielo tace','The sky falls silent'),$t('Vespera è tornata tra le stelle','Vespera has returned to the stars'),1);flashScreen('#ffe8d8',.7,1);SND.unlock();
  setTimeout(()=>toast($t('Hai completato Rover Assault. Il viaggio continua: ogni giro è più duro del precedente.','You’ve beaten Rover Assault. The journey goes on: every loop is harder than the last.'),'good'),1800)},2200);return}
 if(pl===SV.planets-1&&SV.planets<PLANETS.length){SV.planets++;ZS.newP=pl;const p=PLANETS[SV.planets-1];save();
  setTimeout(()=>{banner($t('Nuovo pianeta','New planet'),$t(`${p.name} sbloccato`,`${p.name} unlocked`),1);toast($t(`Rotta per ${p.name} aperta · velocità 1,5× sbloccata su ${PLANETS[pl].name}`,`Route to ${p.name} open · 1.5× speed unlocked on ${PLANETS[pl].name}`),'good');SND.unlock();flashScreen(hex(p.lane),.7,.7)},2200)}
 else save()}
function startCycle(first){dCyc=0;dAutoT=1.2;if(!first&&droneT>0)droneStop();ui('app').classList.toggle('w1',WORDER.filter(k=>SV.weapons[k]).length<2);
 R.nyet=1;/* Veglia di Vespera: "Non ancora" torna pronto a ogni giro */
 phase='run';phaseT=0;runLen=24+2*Math.min(cycle,6);calcDiff();gateAt=rnd(.25,.62);gateDone=false;gateOn=false;branchT=0;spawnT=.25;earlyN=3;peakDone=false;arena=null;gateWarn=false;
 walls.visible=false;groundTintGoal.setHex(0xffffff);
 worldRoll(SV.planet);worldApply(SV.planet);if(!first){if(TUT.on){TUT.on=false;SV.tut=1}tutHint(-1);if(run)run.bn=1;PP.fade=1;tks.length=0;TK.count=0;FXD.clear();banner(PL.name,`${$t('Giro','Loop')} ${cycle+1} · ${wvName()}`,1);if(impCyc())setTimeout(()=>toast($t('Giro dell’Ascesa: il boss di questo giro è asceso','Ascension loop: this loop’s boss has ascended'),'warn'),1600)}
 runCk();
}
let waitTx=['',''];
function toWait(it,en){state='wait';show('wait');ui('hud').hidden=false;waitTx=[it,en||it];ui('waitP').textContent=$t(it,waitTx[1])}
function beginCount(){state='count';countT=1.5;lastN=-1;show('count');ui('hud').hidden=false;R.rev=1}

/* --- spawn --- */
function spawnE(type,x,z,o){
 const sp=spOf(type),d=sp?sp.d:ENEMY[type],pk='e'+(sp?sp.id:type),m=get(pk,()=>sp?buildSpecies(sp):buildEnemy(type));
 const e={type,d,sp,pk,bid:sp?sp.id:type,m,r:m.userData.r,x,z,y:d.y,vx:0,hp:d.hp*D.hp*(d.crate?Math.max(1,D.hp*.5)/D.hp:1),t:rnd(0,6),st:rnd(.8,1.6)*(d.shoot||1),pu:0,fl:0,w:1,hold:null,drop:0,dv:0,bx:x,zig:d.zig?rnd(1.6,2.6):0,ar:phase==='arena',passed:false,rc:{x:0,v:0},yaw:0,chg:0,aim:null};
 if(o)Object.assign(e,o);e.hp0=e.hp;if(d.cus)bxSpawn(e);
 m.position.set(x,e.y+e.drop,z);m.rotation.set(0,0,0);m.scale.setScalar(e.w<1?.001:1);m.userData.b.emissive.setHex(0);
 if(e.r.ch){e.r.ch.visible=false}
 if(d.aim){e.aim=(pools.aim&&pools.aim.pop())||aimLine();e.aim.visible=false}
 enemies.push(e);return e;
}
/* barre della vita sopra i nemici (scanner, SV.scan): 2 InstancedMesh in tutto (fondo nero + riempimento rosso), rivolte alla camera,
   aggiornate dopo updateMatrixWorld; altezza del modello calcolata una volta per oggetto del pool (userData.hbt). Boss esclusi (barra nell'HUD) e casse. */
const HPB=(()=>{const N=64,g=new THREE.PlaneGeometry(1,1),mk=(c,o)=>{const m=new THREE.InstancedMesh(g,new THREE.MeshBasicMaterial({color:c,depthTest:false,depthWrite:false,fog:false,transparent:true}),N);m.frustumCulled=false;m.renderOrder=o;m.count=0;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(m);return m};
 const bg=mk(0x000000,40),fg=mk(0xff2a2a,41),P0=new V3(),P1=new V3(),RT=new V3(),SC=new V3(),MX=new THREE.Matrix4(),BB=new THREE.Box3();
 function top(e){const m=e.m;let t=m.userData.hbt;if(t==null){BB.setFromObject(m);t=m.userData.hbt=Math.min(BB.max.y-m.position.y,4.5);if(!isFinite(t))t=m.userData.hbt=1.4}return t}
 return {sync(){let n=0;if(SV.scan&&enemies.length){const q=camera.quaternion;RT.set(1,0,0).applyQuaternion(q);
   for(const e of enemies){if(n>=N)break;const d=e.d;if(e.dead||e.inv||e.w<1||d.crate||d.boss||d.nuc||!(e.hp0>0)||e.z<-36||e.z>3||!e.m.visible)continue;
    const f=Math.max(0,Math.min(1,e.hp/e.hp0)),w=Math.max(.75,Math.min(1.5,(d.r||1)*.9)),h=.11;
    P0.set(e.m.position.x,e.m.position.y+top(e)+.32,e.m.position.z);
    SC.set(w+.1,h+.08,1);MX.compose(P0,q,SC);bg.setMatrixAt(n,MX);
    P1.copy(P0).addScaledVector(RT,-(1-f)*w*.5);SC.set(Math.max(.001,w*f),h,1);MX.compose(P1,q,SC);fg.setMatrixAt(n,MX);n++}}
  if(n||bg.count){bg.count=fg.count=n;bg.instanceMatrix.needsUpdate=fg.instanceMatrix.needsUpdate=true}}}})();
/* luci morbide dei colpi nemici (SG): un solo InstancedMesh di quad additivi, una draw call.
   comete = testa tonda sulla punta del colpo + coda che si allunga all'indietro con la velocita' (aloni esHalo dei modelli);
   punti = scie e lampi tondi e sfumati (SG.add, sgGlow, eFlash). Niente forme a spigolo: dopo la retinatura restano tondi. */
const SG=(()=>{const N=480,g=new THREE.PlaneGeometry(1,1),RA=new Float32Array(N),rA=new THREE.InstancedBufferAttribute(RA,1);rA.setUsage(THREE.DynamicDrawUsage);g.setAttribute('aR',rA);
 const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,
  vertexShader:'attribute float aR;varying vec2 vU;varying float vR;varying vec3 vC;void main(){vU=uv;vR=aR;vC=instanceColor;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 vU;varying float vR;varying vec3 vC;void main(){float x=vU.x-.5;'+
   'if(vR<0.){float L=-vR,yb=vU.y*L,e=smoothstep(0.,.6,yb)*smoothstep(0.,.6,L-yb);gl_FragColor=vec4(vC*(exp(-x*x*24.)*.7+exp(-x*x*150.)*.9)*e,1.);return;}'+
   'float y=vU.y*vR,hy=vR-.5;vec2 d=vec2(x,y-hy);float h=exp(-dot(d,d)*13.);'+
   'float t=clamp((hy-y)/max(hy,.001),0.,1.),w=mix(.34,.08,t),tl=step(1.05,vR)*step(y,hy)*exp(-x*x/(w*w)*2.)*pow(1.-t,1.8)*.7;'+
   'float a=1.-(1.-h)*(1.-tl);gl_FragColor=vec4(vC*a,1.);}'});
 const m=new THREE.InstancedMesh(g,mat,N);m.frustumCulled=false;m.count=0;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
 m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(N*3),3);m.instanceColor.setUsage(THREE.DynamicDrawUsage);m.renderOrder=2;scene.add(m);
 const MA=m.instanceMatrix.array,CA=m.instanceColor.array,K=HDR*.5;
 /* particelle in un pool fisso (nessuna allocazione per particella) */
 const P=[];for(let i=0;i<N;i++)P.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,dr:0,t:0,life:1,s0:0,s1:0,ease:null,r:0,gr:0,b:0,fd:0,sc:0,L:0,dx:0,dy:0,bm:0,bx:0,by:0,bz:0});let np=0;
 let fid=0;
 function put(n,px,py,pz,Xx,Xy,Xz,Yx,Yy,Yz,Zx,Zy,Zz,W,L,r,gg,b){const o=n*16;
  MA[o]=Xx*W;MA[o+1]=Xy*W;MA[o+2]=Xz*W;MA[o+3]=0;MA[o+4]=Yx*L;MA[o+5]=Yy*L;MA[o+6]=Yz*L;MA[o+7]=0;MA[o+8]=Zx;MA[o+9]=Zy;MA[o+10]=Zz;MA[o+11]=0;MA[o+12]=px;MA[o+13]=py;MA[o+14]=pz;MA[o+15]=1;
  RA[n]=L/W;CA[n*3]=r;CA[n*3+1]=gg;CA[n*3+2]=b}
 let n=0,Rx=0,Ry=0,Rz=0,Ux=0,Uy=0,Uz=0,cx=0,cy=0,cz=0,kv=0,DT=0;
 const api={m,
  /* o: {x,y,z,vx,vy,vz,g,drag,life,s0,s1,ease,c(Color),scroll,fade}: stessa forma delle particelle FXG, s = diametro del nucleo */
  add(o){if(np>=N)return;const p=P[np++],c=o.c;p.x=o.x;p.y=o.y;p.z=o.z;p.vx=o.vx||0;p.vy=o.vy||0;p.vz=o.vz||0;p.g=o.g||0;p.dr=o.drag||0;p.t=0;p.life=o.life;p.s0=o.s0;p.s1=o.s1||0;p.ease=o.ease||null;p.sc=o.scroll?1:0;p.fd=o.fade||0;p.L=0;p.bm=0;
   const k=(o.k||1)*1.05;p.r=c.r*k;p.gr=c.g*k;p.b=c.b*k},
  /* lampo tondo che si allarga e svanisce (sostituisce la sfera additiva) */
  flash(x,y,z,col,size,life){if(np>=N)return;const p=P[np++],c=CC(col);p.x=x;p.y=y;p.z=z;p.vx=p.vy=p.vz=p.g=p.dr=0;p.t=0;p.life=life||.18;p.s0=size*.31;p.s1=size*.62;p.ease=E.outC;p.sc=1;p.fd=1.6;p.L=0;p.bm=0;p.r=c.r*1.5;p.gr=c.g*1.5;p.b=c.b*1.5},
  /* croce di luce (Ascesa): 4 raggi morbidi che partono dal centro verso l'esterno nel piano dello schermo; len = lunghezza finale, w = larghezza */
  /* raggio morbido da A a B (Serafino di Cristallo): bordi sfumati, anima chiara, si stringe e svanisce in life secondi */
  beam(ax,ay,az,bx,by,bz,col,w,life,k){if(np>=N)return;const p=P[np++],c=CC(col),q=(k||1)*1.2;p.x=ax;p.y=ay;p.z=az;p.bx=bx;p.by=by;p.bz=bz;p.vx=p.vy=p.vz=p.g=p.dr=0;p.t=0;p.life=life;p.s0=w;p.s1=w*.25;p.ease=E.inC;p.sc=0;p.fd=.8;p.L=0;p.bm=1;p.r=c.r*q;p.gr=c.g*q;p.b=c.b*q},
  cross(x,y,z,col,len,w,life,k){const c=CC(col);for(let i=0;i<4;i++){if(np>=N)return;const p=P[np++];p.x=x;p.y=y;p.z=z;p.vx=p.vy=p.vz=p.g=p.dr=0;p.t=0;p.life=life;p.s0=w;p.s1=w*.6;p.ease=E.outC;p.sc=1;p.fd=1.3;
   p.bm=0;p.L=len*(i<2?1:.62);p.dx=i===2?1:i===3?-1:0;p.dy=i===0?1:i===1?-1:0;const q=(k||1)*1.3;p.r=c.r*q;p.gr=c.g*q;p.b=c.b*q}},
  clear(){np=0;m.count=0},
  update(dt,S){let n=0;for(let i=0;i<np;i++){const p=P[i];p.t+=dt;if(p.t>=p.life)continue;
   if(p.g)p.vy-=p.g*dt;if(p.dr){const k=Math.exp(-p.dr*dt);p.vx*=k;p.vy*=k;p.vz*=k}
   p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=(p.vz+(p.sc?S:0))*dt;if(n!==i){P[i]=P[n];P[n]=p}n++}np=n},
  /* dopo scene.updateMatrixWorld(): comete dagli aloni dei colpi in volo + punti */
  /* aloni fissi fuori dai colpi (aureola del boss dell'Ascesa): Object3D di esHalo, disegnati solo se tutta la catena fino alla scena e' visibile */
  ext:[],
  /* dopo scene.updateMatrixWorld(): comete dagli aloni dei colpi in volo + aloni fissi + punti */
  sync(dt){fid++;const e=camera.matrixWorld.elements;Rx=e[0];Ry=e[1];Rz=e[2];Ux=e[4];Uy=e[5];Uz=e[6];cx=e[12];cy=e[13];cz=e[14];kv=dt>0?1-Math.exp(-dt*14):0;DT=dt;n=0;const Bx=e[8],By=e[9],Bz=e[10];
   for(let i=0;i<eshots.length&&n<N;i++){const s=eshots[i],L=s.m.userData.sgl;if(!L||!s.m.visible||!s.m.parent)continue;for(let j=0;j<L.length&&n<N;j++)hl(L[j])}
   const X=this.ext;for(let i=0;i<X.length&&n<N;i++){let q=X[i];while(q&&q.visible&&q!==scene)q=q.parent;if(q===scene)hl(X[i])}
   for(let i=0;i<np&&n<N;i++){const p=P[i],q=p.t/p.life,e2=p.ease?p.ease(q):q,s=Math.max(.0001,p.s0+(p.s1-p.s0)*e2)*2.6,f=p.fd?Math.pow(1-q,p.fd):1;
    if(p.bm){/* raggio da A a B: asse proiettato sul piano della vista nel punto medio */const mx=(p.x+p.bx)*.5,my=(p.y+p.by)*.5,mz=(p.z+p.bz)*.5;let vx=mx-cx,vy=my-cy,vz=mz-cz;const vl=Math.hypot(vx,vy,vz)||1;vx/=vl;vy/=vl;vz/=vl;
     let qx=p.bx-p.x,qy=p.by-p.y,qz=p.bz-p.z;const dv=qx*vx+qy*vy+qz*vz;qx-=vx*dv;qy-=vy*dv;qz-=vz*dv;const L=Math.hypot(qx,qy,qz)||.001,w=s/2.6;qx/=L;qy/=L;qz/=L;
     put(n++,mx,my,mz,qy*vz-qz*vy,qz*vx-qx*vz,qx*vy-qy*vx,qx,qy,qz,-vx,-vy,-vz,w,L,p.r*f,p.gr*f,p.b*f);RA[n-1]=-L/w}
    else if(p.L){/* raggio: testa al centro, coda verso l'esterno (direzione dx,dy nella base della camera) */const L=Math.max(s,p.L*(.25+.75*e2)),ax=Rx*p.dx+Ux*p.dy,ay=Ry*p.dx+Uy*p.dy,az=Rz*p.dx+Uz*p.dy,o=(L-s)*.5;
     put(n++,p.x+ax*o,p.y+ay*o,p.z+az*o,Rx*p.dy-Ux*p.dx,Ry*p.dy-Uy*p.dx,Rz*p.dy-Uz*p.dx,-ax,-ay,-az,Bx,By,Bz,s,L,p.r*f,p.gr*f,p.b*f)}
    else put(n++,p.x,p.y,p.z,Rx,Ry,Rz,Ux,Uy,Uz,Bx,By,Bz,s,s,p.r*f,p.gr*f,p.b*f)}
   if(n||m.count){m.count=n;m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;rA.needsUpdate=true}}};
 /* un alone: testa tonda + coda lungo la velocita' proiettata sulla vista */
 function hl(h){const u=h.userData,w=h.matrixWorld.elements;if(!h.visible||(u.vis&&!u.vis.visible)||!(u.i>0))return;
  const px=w[12],py=w[13],pz=w[14],ws=Math.hypot(w[0],w[1],w[2]),dt=DT;
  if(u.f!==fid-1){u.vx=u.vy=u.vz=0}else if(dt>0){u.vx+=((px-u.px)/dt-u.vx)*kv;u.vy+=((py-u.py)/dt-u.vy)*kv;u.vz+=((pz-u.pz)/dt-u.vz)*kv}
  u.f=fid;u.px=px;u.py=py;u.pz=pz;
  let vx=px-cx,vy=py-cy,vz=pz-cz;const vl=Math.hypot(vx,vy,vz)||1;vx/=vl;vy/=vl;vz/=vl;
  const dv=u.vx*vx+u.vy*vy+u.vz*vz;let qx=u.vx-vx*dv,qy=u.vy-vy*dv,qz=u.vz-vz*dv;const sp=Math.hypot(qx,qy,qz);
  const W=u.w*ws,I=u.i;let Lq=W,Xx=Rx,Xy=Ry,Xz=Rz,Yx=Ux,Yy=Uy,Yz=Uz;
  if(sp>.4&&u.tl>0){qx/=sp;qy/=sp;qz/=sp;Yx=qx;Yy=qy;Yz=qz;Xx=qy*vz-qz*vy;Xy=qz*vx-qx*vz;Xz=qx*vy-qy*vx;
   Lq=W+(u.l*ws+Math.min(W*2.2,sp*.1))*u.tl*Math.min(1,(sp-.4)*.8)}
  const o=(Lq-W)*.5,f=W*(u.off==null?.2:u.off);put(n++,px-Yx*o-vx*f,py-Yy*o-vy*f,pz-Yz*o-vz*f,Xx,Xy,Xz,Yx,Yy,Yz,-vx,-vy,-vz,W,Lq,u.r*I,u.g*I,u.b*I)}
 return api})();
const sgGlow=(x,y,z,col,s,life,o)=>{const q={x,y,z,vx:0,vy:0,vz:0,life,s0:s,s1:0,c:CC(col),scroll:1};if(o)Object.assign(q,o);SG.add(q)};
/* scintille dei colpi nemici: punti tondi che volano e cadono (stessa firma di fx.spark) */
function sgSpark(x,y,z,col,n,sp){if(!SV.fx)n=Math.ceil(n*.5);const c=CC(col);for(let i=0;i<n;i++){const d=runit(),v=sp*rnd(.35,1);SG.add({x,y,z,vx:d.x*v,vy:Math.abs(d.y)*v*.8+v*.2,vz:d.z*v,g:10,drag:1.5,life:rnd(.22,.45),s0:rnd(.05,.08),s1:0,c,k:1.3,scroll:1})}}
/* A1: prima corsa guidata su Ferrox (giocata, non letta): scarabei, monete, cassa; poi la corsa normale */
const TUT={on:false,st:0,t:0,n:0,k0:0,c0:0,e:null};
const TUTH=[[$t0('SPARA AGLI SCARABEI','SHOOT THE BEETLES')],[$t0('PRENDI LE MONETE','GRAB THE COINS')],[$t0('DISTRUGGI LA CASSA','SMASH THE CRATE')],[$t0('PERFETTO! ORA TOCCA A TE','PERFECT! NOW IT’S YOUR TURN')]];
function tutHint(i){const h=ui('tutH');if(i<0){h.hidden=true;return}h.textContent=$t(...TUTH[i][0]);h.hidden=false;retrig(h,'in')}
function tutStart(){TUT.on=SV.tut!==1&&SV.tut!==2&&SV.planet===0&&!DEV_CYC;TUT.h0=0;TUT.st=0;TUT.t=0;TUT.n=0;TUT.e=null;if(!TUT.on)tutHint(-1)}
function tutNext(){TUT.st++;TUT.t=0;TUT.n=0;TUT.k0=run.kills;TUT.c0=run.coins;tutHint(TUT.st);SND.blip();if(TUT.st===3)fx.ring(R.x,.05,0,0x00e5ff,3,.6)}
function tutTick(dt){TUT.t+=dt;const st=TUT.st;
 if(st===0){if(TUT.t>1.3&&!TUT.h0){TUT.h0=1;tutHint(0)}if(TUT.n===0)TUT.k0=run.kills;const L=[2,1,3];if(TUT.n<3&&TUT.t>.6+TUT.n*1.7){spawnE('scarabeo',LANES[L[TUT.n]],-40);TUT.n++}if(run.kills-TUT.k0>=3||TUT.t>11)tutNext()}
 else if(st===1){if(TUT.n===0){coinRow(LANES[3],6,-38);TUT.n=1}if(run.coins-TUT.c0>=3||TUT.t>7)tutNext()}
 else if(st===2){if(!TUT.e){TUT.e=spawnE('crate',LANES[1],-38)}if(TUT.e.dead||TUT.t>7)tutNext()}
 else if(st===3&&TUT.t>1.8){TUT.on=false;SV.tut=1;save();tutHint(-1);spawnT=.8}}
function coinRow(x,n,z0,gap){for(let i=0;i<n;i++)spawnCoin(x,z0-i*(gap||1.3),coinVal())}
const COINS=[1,1,1,1,1],COINC=[0xd9921a,0xdfe6ee,0x3cd35a,0x9a4dff,0xff4fd8];if(PP.mC)PP.mC.uniforms.cp.value=COINC.map(c=>new THREE.Color(c));
/* tutte identiche alla moneta standard: cambia solo il colore del disco interno (oro, argento, verde, viola, magenta) */
/* monete istanziate: ogni moneta e' un segnaposto (posizione/rotazione/scala), il disegno avviene con 2 mesh istanziate in tutto */
function buildCoin(t){const o=new THREE.Object3D();o.userData.coin=t||0;return o}
const COINI=(()=>{const N=160,rim=new THREE.InstancedMesh(GEO.cyl,M(0xffc23d,{emissive:0x553300,shininess:60}),N),inn=new THREE.InstancedMesh(GEO.cyl,new THREE.MeshBasicMaterial({color:0xffffff,opacity:.5}),N);/* opaco ma alfa 0.5 = marcatore per il post-process (colore di rarita' fuori palette) */
 /* buffer colori creato a piena capacita': con count=0 setColorAt lo creerebbe vuoto (centro nero) */inn.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(N*3),3);inn.instanceColor.setUsage(THREE.DynamicDrawUsage);
 for(const m of[rim,inn]){m.frustumCulled=false;m.castShadow=true;m.count=0;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(m)}
 const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI/2,0,0)),lr=new THREE.Matrix4().compose(new V3(),q,new V3(.5,.09,.5)),li=new THREE.Matrix4().compose(new V3(),q,new V3(.32,.11,.32)),T4=new THREE.Matrix4(),cc=COINC.map(c=>new THREE.Color(c));
 return{sync(){let n=0;for(const c of coins){if(n>=N)break;const o=c.m;if(!o.visible)continue;o.updateMatrix();rim.setMatrixAt(n,T4.multiplyMatrices(o.matrix,lr));inn.setMatrixAt(n,T4.multiplyMatrices(o.matrix,li));inn.setColorAt(n,cc[c.t||0]);n++}
  rim.count=inn.count=n;if(n){rim.instanceMatrix.needsUpdate=inn.instanceMatrix.needsUpdate=true;inn.instanceColor.needsUpdate=true}}}})();
/* le monete restano sempre dentro le corsie percorribili dal rover (|x| <= COINX) */
const COINX=3.3;
function spawnCoin(x,z,mean,burst){x=clamp(x,-COINX,COINX);const t=rollCoin(mean),k='coin'+t,m=get(k,()=>buildCoin(t));const c={m,k,t,x,y:burst?.9:.55,z,v:COINT[t].v,vx:burst?rnd(-2.4,2.4):0,vy:burst?rnd(4,7):0,vz:burst?rnd(-2,.4):0,air:!!burst,ph:rnd(0,6)};m.position.set(c.x,c.y,c.z);coins.push(c)}
function freeLanes(n){return[0,1,2,3,4].sort(()=>Math.random()-.5).slice(0,n)}
let earlyN=0,peakDone=false;
const SETS=(()=>{const X=(i,m)=>LANES[m?4-i:i],E=(t,i,z,m,o)=>spawnE(t,X(i,m),z,o||{}),CR=(i,n,z,m)=>coinRow(X(i,m),n,z);
 return[
 (z,m)=>{E('corazzato',1,z,m);CR(1,7,z-2.5,m);E('scarabeo',3,z-1,m)},/* monete dietro un corazzato */
 (z,m)=>{E('torretta',0,z,m);E('torretta',4,z-9,m);CR(1,4,z,m);CR(3,4,z-9,m)},/* corridoio a zig-zag tra le torrette */
 (z,m)=>{for(let i=0;i<5;i++)E('sciame',i,z-i*2.4,m,{bx:X(i,m),t:i*.35})},/* sciame che taglia in diagonale */
 (z,m)=>{E('crate',2,z-4,m);E('scarabeo',1,z,m);E('scarabeo',3,z,m)},/* cassa protetta */
 (z,m)=>{const g=rint(0,4);for(let i=0;i<5;i++)if(i!==g)E('scarabeo',i,z,false);coinRow(LANES[g],5,z-1)},/* muro con un varco e monete nel varco */
 (z,m)=>{E('bombarda',2,z-2,m);E('scarabeo',1,z,m);E('scarabeo',3,z,m)},/* bombardiere scortato */
 (z,m)=>{for(let k=0;k<4;k++)coinRow(X([0,1,2,3][k],m),3,z-k*4.2)},/* serpente di monete */
 (z,m)=>{E('corazzato',1,z,m);E('corazzato',3,z,m);CR(2,6,z-1,m)},/* corridoio tra due corazzati */
 (z,m)=>{E('torretta',0,z,m);const x=X(3,m);for(let i=0;i<5;i++)spawnE('sciame',x,z-i*1.4,{bx:x,t:i*.35})},/* torretta + sciame */
 (z,m)=>{E('crate',0,z,m);E('crate',2,z,m);E('crate',4,z,m);E('scarabeo',2,z-3,m)},/* tris di casse */
 (z,m)=>{for(let i=0;i<5;i++)E('scarabeo',i,z-i*3,m)},/* scala di scarabei */
 (z,m)=>{E('rare',1,z-5,m);E('corazzato',1,z,m);E('scarabeo',2,z-2,m)}/* cassa rara dietro un corazzato */
 ]})();
function pattern(){
 /* G1: i primi 3 schemi di ogni giro nascono piu' vicini e ravvicinati: azione entro 2 secondi */
 const z=earlyN>0?-32:-48,c=cycle,br=branchT>0;
 const opts=br?[['coins',4],['crate',3],['rare',1],['line',2]]:[['line',5],['swarm',3+c],['tank',1+c*.6],['turret',3],['coins',3],['crate',2],['bomber',(c>=1||SV.planet>0)?1+c*.4:0]];
 if(!br)bxOpts(opts,c);
 /* G2: 40% delle volte una sequenza disegnata a mano, a rischio e ricompensa (stessa struttura su ogni pianeta, specie diverse) */
 if(!br&&!window.__nosets&&Math.random()<.4){SETS[rint(0,SETS.length-1)](z,Math.random()<.5);return}
 let sum=0;for(const o of opts)sum+=o[1];let r=Math.random()*sum,p='line';for(const o of opts){if((r-=o[1])<0){p=o[0];break}}
 const L=()=>LANES[rint(0,4)];
 switch(p){
  case 'line':for(const i of freeLanes(rint(2,3)))spawnE('scarabeo',LANES[i],z-rnd(0,3));break;
  case 'swarm':{const x=L(),n=rint(5,7+c);for(let i=0;i<n;i++)spawnE('sciame',x,z-i*1.4,{bx:x,t:i*.35});break}
  case 'tank':spawnE('corazzato',L(),z);break;
  case 'turret':{const li=Math.random()<.5?0:4,ci=li===0?1:3;spawnE('torretta',LANES[li],z);coinRow(LANES[ci],rint(6,9),z+2);break}
  case 'coins':coinRow(L(),rint(5,8),z);break;
  case 'crate':for(const i of freeLanes(rint(1,2)))spawnE(Math.random()<.08?'rare':'crate',LANES[i],z);break;
  case 'rare':spawnE('rare',L(),z);break;
  case 'bomber':spawnE('bombarda',L(),z);break;
  default:bxPat(p,z);
 }
}
function arenaWave(){
 arena.wave++;arena.t=0;arena.killed=0;
 const n=Math.round(7+2.6*cycle+2*arena.wave);arena.total=n;arena.q=[];
 const types=[['scarabeo',5],['sciame',4],['corazzato',1+cycle*.4],['torretta',1.5],['bombarda',(cycle>=1||SV.planet>0)?1+cycle*.3:.4]];
 bxArena(types,cycle);let t=.3;
 for(let i=0;i<n;i++){let sum=0;for(const o of types)sum+=o[1];let r=Math.random()*sum,ty='scarabeo';for(const o of types){if((r-=o[1])<0){ty=o[0];break}}
  if(ty==='sciame'){const x=LANES[rint(0,4)];for(let k=0;k<4;k++)arena.q.push({t:t+k*.25,ty,x});i+=3}else arena.q.push({t,ty,x:LANES[rint(0,4)]});t+=rnd(.3,.65)/Math.sqrt(D.rate)}
 banner(`${$t('Ondata','Wave')} ${arena.wave} / ${arena.waves}`,'Arena');SND.wave();
}

/* --- fuoco del robot --- */
/* === LINGUAGGIO DEI COLPI ===
   rover: forme affilate che puntano avanti (-z): nucleo bianco caldo + guaina del colore dell'arma + scia conica che sfuma
          all'indietro, incorporata nel modello (nessuna particella per colpo). Attenuati da dimShot per lasciare leggibili i nemici.
   nemici: forme tonde e spinose: nucleo luminoso + anello scuro di contorno (si legge su qualunque suolo) + alone pulsante
          + punte che ruotano. Si riconoscono dalla sagoma prima che dal colore. */
const SHOT={
 hot:c=>GL(new THREE.Color(c).lerp(CC(0xffffff),.72).getHex()),
 dim:(c,k)=>ADDM(new THREE.Color(c).multiplyScalar(k||.42).getHex()),
 /* scia conica: base larga sul colpo (z0), punta all'indietro */
 tail(g,c,w,len,z0,k){const t=P('cone',SHOT.dim(c,k),w,len,w,0,0,z0+len/2,g);t.rotation.x=Math.PI/2;return t},
 /* anelli d'urto che scorrono lungo il colpo (fase dalla vita residua, nessuno stato) */
 slide(sl,t){for(let i=0;i<sl.r.length;i++){const f=(t*sl.v+i/sl.r.length)%1,o=sl.r[i],k=sl.s0+(sl.s1-sl.s0)*f;o.position.z=sl.z0+(sl.z1-sl.z0)*f;o.scale.set(k,k,1)}},
 ring(){if(!GEO.str){GEO.str=new THREE.TorusGeometry(.5,.1,4,18)}return GEO.str}
};
function buildShot(k,col){
 const g=new THREE.Group(),ud=g.userData;
 if(AXB[k]){AXB[k](g,col);return g}
 if(k==='b'){/* dardo al plasma */
  P('oct',SHOT.hot(col),.1,.1,.66,0,0,-.04,g);P('oct',ADDM(col),.28,.28,1.05,0,0,0,g);SHOT.tail(g,col,.2,1.1,.32)}
 else if(k==='p'){/* lancia perforante con anelli d'urto che scorrono all'indietro */
  P('oct',SHOT.hot(col),.15,.15,1.9,0,0,0,g);P('oct',ADDM(col),.44,.44,2.7,0,0,0,g);
  const r=[0,1,2].map(()=>{const o=new THREE.Mesh(SHOT.ring(),ADDM(col));g.add(o);return o});ud.sl={r,v:2.6,z0:-1.1,z1:1.5,s0:.7,s1:.22};
  SHOT.tail(g,col,.34,2.2,1.2,.36)}
 else if(k==='s'){/* granata da mortaio: involucro, fascia del colore, alette, spoletta lampeggiante */
  const dk=M(0x3a3d44);P('sph',dk,.38,.38,.48,0,0,0,g);P('cyl',GL(col),.4,.08,.4,0,0,0,g).rotation.x=Math.PI/2;
  for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4,f=P('box',dk,.16,.02,.14,Math.cos(a)*.17,Math.sin(a)*.17,.24,g);f.rotation.z=a}
  ud.bl=P('sph',GL(0xffffff),.11,.11,.11,0,0,-.25,g);P('sph',ADDM(col),.62,.62,.62,0,0,0,g)}
 else{/* missile a ricerca: corpo chiaro, fascia e ogiva del colore, alette, scarico che tremola */
  P('cyl',M(0xf1f4f7),.13,.46,.13,0,0,0,g).rotation.x=Math.PI/2;P('cyl',GL(col),.14,.08,.14,0,0,-.08,g).rotation.x=Math.PI/2;
  P('cone',GL(col),.13,.2,.13,0,0,-.33,g).rotation.x=-Math.PI/2;
  for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4,f=P('box',M(0x3a3d44),.16,.02,.12,Math.cos(a)*.1,Math.sin(a)*.1,.18,g);f.rotation.z=a}
  ud.fl=SHOT.tail(g,0xffb347,.15,.5,.23,1);ud.fl0=.5;P('sph',ADDM(0xff6a00),.28,.28,.28,0,0,.3,g)}
 return g;
}
/* colpi del giocatore attenuati: meno bagliore, piu' leggibili i colpi nemici */
const SHDIM=new Map();
function dimShot(g){g.traverse(o=>{const a=o.material;if(!a||!a.isMeshBasicMaterial)return;const add=a.blending===THREE.AdditiveBlending,c=a.color,mx=Math.max(c.r,c.g,c.b);if(!add&&mx<=1)return;
 let d=SHDIM.get(a);if(!d){d=a.clone();d.color.multiplyScalar(add?.5:.62);SHDIM.set(a,d)}o.material=d});return g}
function addShot(k,col,x,y,z,vx,vz,dmg,wid,o){
 const m=get(k+col,()=>dimShot(buildShot(k,col)));
 m.position.set(x,y,z);m.rotation.set(0,Math.atan2(vx,vz)+Math.PI,0);m.scale.setScalar(1);
 const s={k:k+col,kk:k,col:col||0xffffff,m,x,y,z,vx,vz,dmg,wid,life:2.2,hit:null,tr:0};if(o)Object.assign(s,o);shots.push(s);return s;
}
function nearest(x,z,maxZ){let b=null,bd=1e9;for(const e of enemies){if(e.dead||e.inv||e.d.crate||e.z>maxZ||e.z<-40)continue;const d=Math.abs(e.x-x)*2+Math.abs(e.z-z)*.5;if(d<bd){bd=d;b=e}}return b}
function fire(){
 const id=SV.sel,w=SV.weapons[id],W=WEAPONS[id],st=wst(id),x=R.x,z=-1.05,y=.72;
 if(broken(id))return breakWeapon(id);
 const now=performance.now(),snd=now-lastShot>70;if(snd)lastShot=now;
 const wid=id==='drone'?'blaster':id,ww=SV.weapons[wid],cm=condMul(ww.cond);

 R.rc.v+=id==='perforante'||id==='mortaio'?9:4;
 {const p=new V3(0,0,R.muzZ-.2).applyMatrix4(R.bar.matrixWorld);LM.position.copy(p);LM.color.setHex(WEAPONS[id==='drone'?'blaster':id].col);LM.position.z-=.8;LM.intensity=id==='perforante'||id==='mortaio'?1.6:.7}
 if(id==='blaster'||id==='drone'){
  const bs=wst('blaster'),rt=bs.rate/(.75+.25*cm);
  if(bs.L>=5){const sd=R.bside=(R.bside||1)*-1,bars=R.wm&&R.wm.children[0]&&R.wm.children[0].userData.barrels;
   const cr=bs.L>=10&&Math.random()<.15;/* livello 10: colpo critico (15%, danno doppio) */
   const sh=addShot('b',cr?0xffffff:WEAPONS.blaster.col,x+sd*.14,y,z,0,-30,bs.dmg*cm*(cr?2:1),'blaster',cr?{onHit:(s,e)=>{dmgNum(e.x,1.5,e.z,$t('CRITICO','CRIT'),0xfff2b0,true);fx.flash(s.x,s.y,e.z,0xffffff,1.6,.16);fx.ring(s.x,s.y,e.z,0xfff2b0,1.1,.25);SND.blip()}}:null);
   if(cr){sh.m.scale.setScalar(1.5);fx.flash(x+sd*.14,y,z,0xffffff,1,.1)}
   if(bars&&bars.length>1)bars[sd<0?0:1].userData.k=1;
   wearW('blaster',WEAPONS.blaster.wear*.7);/* doppia canna: ogni colpo consuma un po' meno */
   fx.muzzle(R.bar,sd*.15*(R.wk||.5),0,R.muzZ,WEAPONS.blaster.col,.4);SND.shot('blaster',x+sd*.3,bs.L);casing();return rt/1.25}/* doppia canna: +25% di cadenza (prima raddoppiava) */
  addShot('b',WEAPONS.blaster.col,x,y,z,0,-28,bs.dmg*cm,'blaster');wearW('blaster',WEAPONS.blaster.wear);
  fx.muzzle(R.bar,0,0,R.muzZ,WEAPONS.blaster.col,.45);
  SND.shot('blaster',x,bs.L);casing();return rt;
 }
 fx.muzzle(R.bar,0,0,R.muzZ,W.col,id==='ventaglio'?.75:.6);let rr=st.rate;
 if(id==='ventaglio'){const n=st.L>=10?9:st.L>=5?7:5,sp=.62;for(let i=0;i<n;i++){const a=-sp+2*sp*i/(n-1);addShot('b',W.col,x,y,z,Math.sin(a)*22,-Math.cos(a)*22,st.dmg,id)}SND.shot(id,x,st.L);casing()}
 else if(id==='perforante'){addShot('p',W.col,x,y,z-.6,0,-42,st.dmg,id,{hit:new Set(),pierce:1,life:1.3});fx.beam(x,y,z,-50,W.col,.32,.2);if(st.L>=6){addShot('p',W.col,x+.5,y,z-.6,0,-42,st.dmg*.5,id,{hit:new Set(),pierce:1,life:1.3});fx.beam(x+.5,y,z,-50,W.col,.2,.2)}shake(.06);fovKick=2.5;PP.ca=Math.max(PP.ca,.25);SND.shot(id,x,st.L)}
 else if(id==='mortaio'){const tg=nearest(x,-16,-6);const tx=tg?clamp(tg.x,-XMAX,XMAX):x,tz=tg?clamp(tg.z,-24,-8):-15;const n=st.L>=8?2:1;for(let i=0;i<n;i++){const s=addShot('s',W.col,x,1,z,0,0,st.dmg,id,{mort:1,sx:x,sz:z,tx:tx+(i?rnd(-1.4,1.4):0),tz:tz-(i?1.5:0),u:0,dur:.75,rad:1.7+.1*st.L,life:5});fx.marker(s.tx,s.tz,W.col,s.rad,s.dur)}fx.smoke(x,1,-1.1,0xcfd5dc,3,.35);SND.shot(id,x,st.L)}
  else if(AXF[id]){const r=AXF[id]({id,W,st,x,y,z,cm,L:st.L});if(r)rr=r}
 else if(id==='ricerca'){const n=st.L>=10?3:st.L>=5?2:1;for(let i=0;i<n;i++)addShot('m',W.col,x+(i-(n-1)/2)*.4,y+.3,z,(i-(n-1)/2)*6,-10,st.dmg,id,{hom:1,tg:null,life:3});fx.smoke(x,y+.3,z,0xcfd5dc,2,.3);SND.shot(id,x,st.L)}
 wearW(id,W.wear);
 return rr/(.75+.25*cm);
}

/* --- danni ed esplosioni --- */
function explode(x,y,z,col,size,o){
 o=o||{};fx.flash(x,y,z,0xffffff,size*1.6,.12);fx.flash(x,y,z,col,size*2.6,.3);
 fx.fire(x,y,z,size*1.5);if(size>.6)fx.fire(x+rnd(-.3,.3),y+.2,z+rnd(-.3,.3),size*1.1);
 for(let i=0;i<4+size*6;i++)FXG.add({x,y,z,vx:rnd(-2,2),vy:rnd(1.5,4),vz:rnd(-2,2),g:-1.5,drag:1.2,life:rnd(.6,1.3),s0:rnd(.05,.1),s1:0,c:CC(Math.random()<.5?0xffb347:0xff6a2a),scroll:1});
 lightX(x,y+.6,z,col,1.5+size*3);PP.ca=Math.max(PP.ca,size*.25);
 fx.spark(x,y,z,col,Math.round(8+size*8),5+size*4);
 fx.smoke(x,Math.max(.2,y),z,o.smoke||0x3d3f46,Math.round(2+size*3),.5+size*.5);
 if(o.ring!==false&&y<1.5)fx.ring(x,.05,z,col,1+size*1.6,.4);
 if(o.debris)fx.debris(x,y,z,o.debris,Math.round(6+size*8),3+size*2,.14+size*.08);
}
function hitE(e,dmg,wid,hx,hz){
 if(e.dead||e.inv)return;if(e.d.boss&&bsShield(e))return;if(wid&&R.heat&&passive('brace'))dmg*=1+.03*R.heat;dmg=bxDmg(e,dmg);if(e.d.boss)dmg=bsArmorDamage(e,dmg);e.hp-=dmg;e.fl=.09;e.pu=1;e.dacc=(e.dacc||0)+dmg;e.dcol=wid&&WEAPONS[wid]?WEAPONS[wid].col:0xffffff;
 SND.hit(e.x,e.z,e.type==='corazzato'||e.type==='torretta'||e.type==='bombarda'||e.d.crate,wid);
 if(e.d.crate)e.wob=1;
 if(wid==='drone'&&!e.d.crate)addXP('drone',.5);
 if(e.hp<=0)killE(e,wid);
}
function killE(e,wid){
 e.dead=true;const d=e.d,sz=d.r;
 if(e.dacc>0){dmgNum(e.x,e.y+1,e.z,Math.round(e.dacc),e.dcol,true);e.dacc=0}
 if(d.crate){const rare=e.type==='rare';fx.debris(e.x,e.y,e.z,rare?[0x6a3cff,0xd9b8ff]:[0xb07a3a,0x3a2a18,0xd9a441],14,4,.16,{sq:[.4,.4,2.2]});fx.flash(e.x,e.y,e.z,rare?0xd9b8ff:0xffc23d,1.6,.2);fx.spark(e.x,e.y,e.z,rare?0xd9b8ff:0xffc23d,12,6);if(rare){fx.ring(e.x,.05,e.z,0xd9b8ff,2.2,.5);shake(.12)}SND.crate(e.x,e.z,rare);lightX(e.x,1,e.z,rare?0xd9b8ff:0xffc23d,rare?3:1.5)}
 else{explode(e.x,e.y+.3,e.z,d.boom||(e.type==='sciame'?0xff4fd8:0xff9a2f),sz,{debris:[d.col,0x24262d,d.acc],smoke:d.ground?0x2d2f35:0x4a4d55});SND.edie(e.type,e.x,e.z,sz);if(d.ground)fx.decal(e.x,e.z,sz*1.6,4);
  if(sz>=.7){shake(.18);hitstop=Math.max(hitstop,.045);emit(1.2,(dt,u)=>{if(Math.random()<dt*14)fx.smoke(e.x+rnd(-.3,.3),.3,e.z,0x26282d,1,.6*(1-u)+.2,{vy:rnd(1.5,2.5)})})}else shake(.05)}
 if(d.cus)bxDie(e);
 if(wid&&!d.crate&&!d.nuc)forgeKill(d.boss?3:1);
 const nc=rint(d.coin[0],d.coin[1]);for(let i=0;i<nc;i++)spawnCoin(e.x+rnd(-.3,.3),e.z+rnd(-.3,.3),coinVal(),true);
 if(d.crate&&e.type!=='rare'){const cw=SV.weapons[SV.sel];if(cw&&SV.sel!=='blaster'&&cw.cond<100){cw.cond=Math.min(100,cw.cond+15);barDirty=true;dmgNum(R.x,1.6,0,$t('MUNIZIONI +15%','AMMO +15%'),0x7dffb0,'st')}}
 if(e.type==='rare'){const ids=WORDER.filter(i=>i!=='blaster'&&SV.weapons[i]&&SV.weapons[i].cond<100);if(ids.length){const i=ids.sort((a,b)=>SV.weapons[a].cond-SV.weapons[b].cond)[0];SV.weapons[i].cond=Math.min(100,SV.weapons[i].cond+40);barDirty=true;toast($t(`Cassa rara: munizioni ${WEAPONS[i].name} +40%`,`Rare crate: ${WEAPONS[i].name} ammo +40%`),'good');fx.ring(R.x,.05,0,0x7dffb0,2,.5)}}
 if(!d.crate&&!d.nuc)bxKill(e.bid);
 objHit(d.crate?'r':d.boss?'b':'k',e.type,1);
 if(!d.crate){run.kills++;SV.kills++;const lv=rLvl();if(wid&&WEAPONS[wid]&&wid!=='drone')addXP(wid,d.xp*(e.ar?2:1));if(rLvl()>lv){hp+=8;R.hop=1;fx.ring(R.x,.05,0,0x7dffb0,2,.5);toast($t(`Robot Lv.${rLvl()}: salute massima aumentata`,`Robot Lv.${rLvl()}: max health up`),'good')}if(arena&&e.ar)arena.killed++}

}
function addXP(id,x){
 const w=SV.weapons[id];if(!w||w.lvl>=10)return;w.xp+=x;barDirty=true;
 if(w.xp>=need(w.lvl)){w.xp=0;w.lvl++;evoQ.push({id,from:w.lvl-1,to:w.lvl})}
}
/* === VIBRAZIONE (aptica) ===
   Vibration API (Android/Chrome; Safari su iPhone non la espone alle pagine web). Ogni evento ha un disegno come un suono:
   attacco, corpo, coda. I motori dei telefoni non regolano l'ampiezza: la forza si rende con la durata degli impulsi
   (<20 ms = tocco secco, 30-50 = botta, >80 = schianto) e il peso con le pause tra un impulso e l'altro.
   navigator.vibrate interrompe il disegno in corso: una sequenza con priorita' maggiore (boss, morte) non viene spezzata
   dalle minori finche' non finisce, e i colpi ravvicinati non si accavallano in un ronzio continuo. */
const HAPT={ok:typeof navigator!=='undefined'&&typeof navigator.vibrate==='function',until:0,pri:0,last:0,lastA:0,
 on(){return this.ok&&SV.vib!==0&&!document.hidden},
 play(p,pri){if(!this.on())return false;const now=performance.now();pri=pri||1;if(now<this.until&&pri<this.pri)return false;
  const pat=(Array.isArray(p)?p:[p]).map(v=>Math.max(1,Math.round(v)));let tot=0;for(const v of pat)tot+=v;
  try{if(navigator.vibrate(pat)===false)return false}catch(e){return false}this.until=now+tot;this.pri=pri;return true},
 stop(){if(this.ok)try{navigator.vibrate(0)}catch(e){}this.until=0;this.pri=0},
 /* colpito: la forza segue il danno (frazione della vita massima); proiettile = impatto secco + piccolo contraccolpo,
    esplosione/speronamento = botta piena, rimbalzo e coda che si spegne; se il colpo ti porta sotto il 25% segue un battito (lub-dub) */
 hurt(d,heavy,max,low){const now=performance.now(),f=clamp(d/(max*.22),0,1),a=13+f*25;
  if(now-this.last<70&&a<=this.lastA)return;this.last=now;this.lastA=a;
  const p=heavy?[a+12,26,a*.55,34,a*.25]:[a,24,a*.32];if(low)p.push(150,16,105,24);this.play(p,2)},
 shield(){this.play([7],1)},
 parry(){this.play([6,26,9],1)},
 /* boss: colpo di grazia (schianto e due echi), uno scoppio per ogni esplosione della catena, onda d'urto finale */
 bossBlow(){this.play([75,45,32,40,14],3)},
 bossPop(k){this.play([16+clamp(k,0,1)*14],3)},
 bossFinal(){this.play([110,45,80,55,55,70,34,90,18],3)},
 die(){this.play([90,40,60,50,150,80,40],4)}};
addEventListener('visibilitychange',()=>{if(document.hidden)HAPT.stop()});
/* Rifrattore Boreale (Lv.3): la lente di guardia si ricarica in WARD_T secondi e annulla del tutto il colpo successivo (in hurt) */
const WARD_T=7,WTMP=new V3();
function wardBreak(){powFirst('brina');R.wardBrk=1;const p=R.wardO?R.wardO.getWorldPosition(WTMP):WTMP.set(R.x,1.5,-.6);
 fx.debris(p.x,p.y,p.z,[0xdff6ff,0x9ff3ff,0xffffff],SV.fx?14:7,5,.12);fx.ring(p.x,p.y,p.z,0x9ff3ff,2.2,.35);fx.flash(p.x,p.y,p.z,0x9ff3ff,2,.18);SG.cross(p.x,p.y,p.z,0xdff6ff,2.4,.1,.4,1);
 dmgNum(R.x,1.9,0,$t('PARATO','BLOCKED'),0x9ff3ff,'st');SND.ward();HAPT.shield();apHUD()}
function wardTick(dt){if(!passive('brina')||(R.ward??1)>=1)return;R.ward=Math.min(1,(R.ward??1)+dt/WARD_T);
 if(R.ward>=1){SND.wardUp();if(R.wardO){const p=R.wardO.getWorldPosition(WTMP);SG.cross(p.x,p.y,p.z,0xdff6ff,1.4,.07,.35,.9)}}}
/* Manto Simbionte (Lv.3): gli stati negativi durano il 60% in meno; ogni stato nuovo viene divorato e cura (in stApply) */
const SYM_HEAL=.03;
/* Corazza della Fucina (Lv.3): calore per uccisione (+3% danno a tacca, max 10); quando vieni colpito il calore esplode (forgeBurst) */
const HEAT_MAX=10;
function forgeKill(n){if(!passive('brace'))return;R.heat=Math.min(HEAT_MAX,(R.heat||0)+(n||1))}
function forgeBurst(){const h=R.heat||0;if(h<1)return;powFirst('brace');R.heat=0;R.heatBl=1;const x=R.x;
 for(const e of enemies){if(e.dead||e.d.crate||e.inv)continue;const dd=Math.hypot(e.x-x,e.z);if(dd>5.5)continue;const f=e.d.boss?.006*h:.05*h;hitE(e,e.hp0*f*(1-dd/8),null);if(!e.d.boss)e.dot={t:1.5,dps:e.hp0*.03*h/1.5,acc:0,col:0xff6a00,wid:null};fx.spark(e.x,e.y+.5,e.z,0xffb000,4,3)}
 fx.ring(x,.06,0,0xff6a00,5.5,.45);fx.ring(x,.3,0,0xffb000,3.4,.3);fx.flash(x,.6,0,0xff6a00,2.6+h*.15,.22);shake(.15+h*.02);
 for(let i=0;i<(SV.fx?24:10);i++){const a=i/24*Math.PI*2;FXG.add({x:x+Math.cos(a)*.5,y:rnd(.2,.8),z:Math.sin(a)*.5,vx:Math.cos(a)*rnd(4,7),vy:rnd(.5,2),vz:Math.sin(a)*rnd(4,7),drag:2.5,life:.55,s0:.1,s1:0,c:CC(i%3?0xff6a00:0xffb000),scroll:0})}
 dmgNum(x,1.9,0,$t('FUCINA','FORGE')+' ×'+h,0xffb000,'st');SND.forge(h/HEAT_MAX)}
/* Veglia di Vespera (Lv.3): una volta per giro un colpo mortale lascia a 1 PV, 2,5 s di invulnerabilita' e una croce di luce che colpisce i vicini */
function lastStand(){powFirst('velo');R.nyet=0;R.inv=2.5;hp=1;const x=R.x;
 for(const e of enemies){if(e.dead||e.d.crate||e.inv)continue;const dd=Math.hypot(e.x-x,e.z);if(dd>7)continue;hitE(e,e.hp0*(e.d.boss?.05:.6),null)}
 SG.cross(x,.9,0,0xd8fff0,7,.3,1.1,1.6);SG.cross(x,.9,0,0x6ae0c0,4,.15,.8,1.2);fx.ring(x,.06,0,0x6ae0c0,7,.6);fx.ring(x,.06,0,0xd8fff0,4,.4);flashScreen('#d8fff0',.55,.5);shake(.5);hitstop=Math.max(hitstop,.12);
 dmgNum(x,2.1,0,$t('NON ANCORA','NOT YET'),0xd8fff0,'st');SND.lastStand();HAPT.bossBlow();apHUD()}
function symFeed(){powFirst('corteccia');R.symK=1;R.symN=(R.symN||0)+1;if(R.symCd>0)return;R.symCd=.8;const m=maxHP(),gain=Math.max(0,Math.min(m-hp,m*SYM_HEAL));hp+=gain;
 if(gain>=.5)dmgNum(R.x,1.3,0,'+'+Math.round(gain)+' '+$t('PV','HP'),0x7dffb0,true);
 for(let i=0;i<(SV.fx?10:5);i++)FXG.add({x:R.x+rnd(-.4,.4),y:rnd(.4,.9),z:rnd(-.3,.3),vx:rnd(-.3,.3),vy:rnd(1.2,2.2),vz:rnd(.6,1.4),drag:1.5,life:.5,s0:.06,s1:0,c:CC(i%3?0xd8ff3c:0xff3cac),scroll:0});SND.feed()}
/* indicatore del potere dell'armatura nell'area degli stati: lente (6 tacche) o simbionte (stati divorati) */
function apHUD(){const el=ui('apHUD'),m=passive('brina')?'apw':passive('corteccia')?'apc':passive('brace')?'apb':passive('velo')?'apv':'';const on=!!m;if(el.hidden!==!on)el.hidden=!on;if(!on)return;
 if(el.dataset.m!==m){el.dataset.m=m;el.classList.remove('apw','apc','apb','apv');el.classList.add(m);el.dataset.n=''}
 let n,lbl,rdy;if(m==='apw'){n=Math.floor((R.ward??1)*6+1e-6);rdy=n>=6;lbl=rdy?$t('Lente di guardia pronta','Guard lens ready'):$t('Lente di guardia in carica','Guard lens charging')}
 else if(m==='apb'){n=R.heat||0;rdy=n>=HEAT_MAX;lbl=$t('Calore della fucina ','Forge heat ')+n+'/'+HEAT_MAX}
 else if(m==='apv'){n=R.nyet?1:0;rdy=n>0;lbl=rdy?$t('Non ancora: pronto','Not Yet: ready'):$t('Non ancora: usato in questo giro','Not Yet: used this loop')}
 else{n=R.symN||0;rdy=(R.symK||0)>.15;lbl=$t('Stati divorati: ','Statuses devoured: ')+n;hs(ui('apN'),'t','×'+n)}
 if(el.dataset.n!==String(n)){el.dataset.n=String(n);if(m==='apw'||m==='apb')el.querySelectorAll('.apP i').forEach((p,i)=>p.classList.toggle('on',i<n));el.setAttribute('aria-label',lbl)}
 if(el.classList.contains('rdy')!==rdy)el.classList.toggle('rdy',rdy)}

/* G3: chi ha colpito per ultimo (il boss se c'e', altrimenti il nemico piu' vicino al rover) */
let lastHit=null;
/* C6: tre obiettivi brevi sempre attivi, mostrati nella base; completati danno monete e vengono sostituiti */
const OBJT=[{t:'k',r:'sciame',n:[30,60],it:'Distruggi {n} sciami',en:'Destroy {n} swarm drones'},{t:'k',r:'scarabeo',n:[25,50],it:'Distruggi {n} scarabei',en:'Destroy {n} beetles'},
 {t:'k',r:'corazzato',n:[4,8],it:'Distruggi {n} corazzati',en:'Destroy {n} armored foes'},{t:'k',r:'torretta',n:[6,12],it:'Distruggi {n} torrette',en:'Destroy {n} turrets'},
 {t:'c',n:[400,900],it:'Raccogli {n} monete',en:'Collect {n} coins'},{t:'r',n:[6,12],it:'Apri {n} casse',en:'Open {n} crates'},
 {t:'b',n:[1,2],it:'Sconfiggi {n} boss',en:'Defeat {n} bosses'},{t:'g',n:[1,3],it:'Attraversa {n} varchi',en:'Go through {n} gates'}];
function objNew(ex){const L=OBJT.filter(o=>!ex.some(x=>x.t===o.t&&x.r===o.r)),o=L[Math.floor(Math.random()*L.length)],k=(SV.planets-1)*.35+1;
 let n=Math.round(rnd(o.n[0],o.n[1])*(o.t==='c'?PL.coin*k:1));if(o.t==='c')n=Math.round(n/50)*50;return{t:o.t,r:o.r||null,n,p:0,i:OBJT.indexOf(o),rw:Math.round((o.t==='b'?220:o.t==='c'?120:150)*PLANETS[SV.planets-1].coin)}}
function objFill(){SV.obj=(SV.obj||[]).filter(o=>o&&OBJT[o.i]);while(SV.obj.length<3)SV.obj.push(objNew(SV.obj))}
const objTxt=o=>{const T=OBJT[o.i];return(EN?T.en:T.it).replace('{n}',NF(o.n))};
function objHit(t,r,v){if(!SV.obj||state==='menu')return;for(const o of SV.obj){if(o.done||o.t!==t||(o.r&&o.r!==r))continue;o.p=Math.min(o.n,o.p+(v||1));
 if(o.p>=o.n){o.done=1;SV.coins+=o.rw;if(run&&state!=='menu')SV.rc=(SV.rc||0)+o.rw;SV.earned+=o.rw;toast($t(`Obiettivo completato: ${objTxt(o)} · +${NF(o.rw)} monete`,`Goal complete: ${objTxt(o)} · +${NF(o.rw)} coins`),'good');SND.coinIn&&SND.coinIn()}}}
function objRender(){objFill();SV.obj=SV.obj.filter(o=>!o.done);objFill();const el=ui('hObj');if(!el)return;
 el.innerHTML=SV.obj.map((o,k)=>`<div class="ob"><span>${objTxt(o)}</span><div class="ft"><i><b style="transform:scaleX(${(o.p/o.n).toFixed(3)})"></b></i><em><i class="cn"></i>${NF(o.rw)}</em></div></div>`).join('')}
function hitSrc(){let b=null,d0=1e9;for(const e of enemies){if(e.dead||e.d.crate)continue;if(e.d.boss)return e;const d=(e.x-R.x)**2+e.z*e.z;if(d<d0){d0=d;b=e}}return b}
function hitName(e){if(!e)return null;const i=bxInfo(e.bid||e.sp||e.type);return i?{n:i.name,tip:i.tip||'',c:e.d.col||0xff4d5e}:null}
function hurt(dmg,expl){
 window.__hurtN=(window.__hurtN||0)+1;if(dying)return 0;if(window.__god)return 1;if(R.inv>0)return 0;lastHit=hitSrc();
 if(passive('brina')&&(R.ward??1)>=1){R.ward=0;wardBreak();return 0}
 let d=dmg*D.dmg*(1-defense());
 if(shield>0){const a=Math.min(shield,d);shield-=a;d-=a;fx.flash(R.x,.8,0,0xffd76a,2.4,.2);SND.shield();if(d<=0)HAPT.shield()}
 if(d<=0)return 0;if(passive('velo')&&R.nyet&&hp-d<=0){lastStand();return d}if(passive('brace'))forgeBurst();const hp0=hp;hp-=d;if(hp>0&&hp<maxHP()*.2&&ZB.active.kit){ZB.active.kit=0;hp+=maxHP()*.4;zBst();fx.ring(R.x,.05,0,0x7dffb0,2.6,.6);fx.spark(R.x,.8,0,0x7dffb0,16,6);SND.shieldUp();toast($t('Kit di salvataggio attivato','Rescue kit activated'),'good')}shake(.22+Math.min(.3,d/60));R.hit=1;hitstop=Math.max(hitstop,.03);
 ui('vig').classList.remove('hit');void ui('vig').offsetWidth;ui('vig').classList.add('hit');SND.hurt(d>18);HAPT.hurt(d,expl||d>18,maxHP(),hp>0&&hp<maxHP()*.25&&hp0>=maxHP()*.25);PP.ca=Math.min(1.2,.5+d/30);
 fx.spark(R.x,.8,0,0xffd0a0,8,5);
 if(hp<=0){hp=0;die()}
 return d}
function die(){
 dying=2.4;timeScale=.35;hitstop=.1;stReset();touching=false;dragId=null;camMode='death';camK=3;
 const x=R.x;R.g.visible=false;droneStop();
 explode(x,.7,0,0xff9a2f,1.6,{debris:[R.mB.color.getHex(),R.mA.color.getHex(),0x2b2f36,0x1c1f25]});
 fx.debris(x,.8,0,[R.mB.color.getHex(),R.mA.color.getHex(),0x1c1f25],26,6,.24);
 fx.ring(x,.05,0,0xffffff,5,.7);flashScreen('#fff',.8,.6);shake(1);SND.die();HAPT.die();PP.ca=1.4;fx.decal(x,0,2.4,8);lightX(x,1,0,0xff9a2f,6);
 emit(3,(dt,u)=>{if(Math.random()<dt*22)fx.smoke(x+rnd(-.4,.4),.3,0,u<.3?0x4a4d55:0x26282d,1,1.1,{vy:rnd(2,3),life:1.4,scroll:0});if(Math.random()<dt*10)fx.spark(x,.4,0,0xff9a2f,1,3,{scroll:0})});
}

/* --- aggiornamento --- */
function update(dt){
 phaseT+=dt;run.t+=dt;
 S=lerp(S,tS,1-Math.exp(-(phase==='exit'?3:2.2)*dt));if(tS===0&&S<.05)S=0;
 gtex.offset.y+=S*dt*REP/LEN;
 bdUpd(S*dt);pyTick(dt);umTick(dt,S);for(const p of props){p.position.z+=S*dt;if(p.position.z>16){p.position.z-=170;p.position.x=(p.position.x>0?1:-1)*(true?rnd(18,30):rnd(WV.px[0],WV.px[1]))}}
 if(keys.ArrowLeft)R.tx-=9*dt;if(keys.ArrowRight)R.tx+=9*dt;R.tx=clamp(R.tx,-XMAX,XMAX);
 if(dying){dying-=dt/timeScale;tS=0;updEntities(dt);if(dying<=0)gameOver();return}
 const ox=R.x;R.x=damp(R.x,R.tx,STM.steer,dt);R.vx=(R.x-ox)/Math.max(dt,1e-4);
 if(Math.abs(R.vx)>5.5&&S>1){const sg=Math.sign(R.vx);if(Math.random()<dt*45)FXG.add({x:R.x-sg*.5,y:.06,z:rnd(-.4,.5),vx:-sg*rnd(2,4),vy:rnd(1,3),vz:rnd(1,3),g:10,life:.3,s0:.06,s1:0,str:2,c:CC(0xffb347),scroll:1});SND.tread()}
 if((S>9.3||branchT>0)&&Math.random()<dt*(branchT>0?40:(S-9)*16))FXG.add({x:(Math.random()<.5?-1:1)*rnd(4.6,9),y:rnd(.3,4),z:-26,vx:0,vy:0,vz:S*2.4,life:.6,s0:.035,s1:.035,str:7,c:CC(branchT>0?0x7a5ad0:0x58667e),scroll:1});
 const th=nearest(R.x,0,-2);R.look=th?clamp(Math.atan2(-(th.x-R.x),-th.z)*.5,-.4,.4):0;
 fireT-=dt;const firing=(touching||keys[' '])&&!AR.cin&&!(phase==='exit'||AR.chain||arena&&arena.bd===2);/* boss battuto: fino al giro dopo si guida soltanto (richiesta utente) */
 if(firing&&fireT<=0)fireT=fire()/(ZB.active.over?1.25:1)*STM.jam;
 rigDrones(dt,firing);droneTick(dt);droneAuto(dt);

 if(phase==='run'){
  tS=window.__still?0:Math.min(8+.45*cycle,12);
  /* G6: momento di picco verso fine corsa, prima dell'arena */
  if(!peakDone&&!TUT.on&&phaseT>runLen-6&&branchT<=0){peakDone=true;if(Math.random()<.5){for(let i=0;i<5;i++)spawnE('crate',LANES[i],-44)}else for(const li of[0,4]){const x=LANES[li];for(let i=0;i<7;i++)spawnE('sciame',x,-44-i*1.4,{bx:x,t:i*.35})}SND.wave();dmgNum(0,3,-20,$t('RAFFICA FINALE','FINAL RUSH'),0xffb000,'st')}
  if(TUT.on){tutTick(dt);phaseT-=dt}else{spawnT-=dt;if(spawnT<=0&&phaseT<runLen&&!window.__nosp){pattern();spawnT=earlyN>0?(earlyN--,.6):(branchT>0?rnd(1.6,2.3):rnd(.85,1.5))/Math.sqrt(D.rate)/* nella diramazione del varco circa meta' dei nemici */}}
  if(!gateDone&&phaseT>runLen*gateAt){gateDone=true;const gx=LANES[rint(0,4)];gate.visible=true;gate.position.set(gx,0,-60);GT.bar.scale.set(1,1,1);GT.open=0;gateOn=false;gateWarn=false;
   if(hasKey()){coinRow(gx,5,-51,1.3);toast($t('Varco in arrivo: entra nella corsia segnata','Gate ahead: drive into the marked lane'),'good')}}
  if(gate.visible){const pz=gate.position.z;gate.position.z+=S*dt;const z=gate.position.z,gx=gate.position.x,inLane=Math.abs(R.x-gx)<.8;
   for(const e of enemies)if(!e.dead&&!e.d.crate&&!e.d.boss&&!e.gnud&&e.z<-40&&e.z>z&&e.z<z+14&&Math.abs(e.x-gx)<.8){e.gnud=1;e.x=e.bx=gx+(gx<0?1.6:-1.6)}
   if(!hasKey()&&z>-24&&!gateWarn){gateWarn=true;SV.gateSeen=1;dmgNum(gx,2.6,z,$t('CHIAVE: DA ZARKO','KEY: AT ZARKO’S'),0xffb000,'st');toast($t(`Varco chiuso: serve la ${keyName()} del mercante`,`Gate locked: you need the merchant’s ${keyName()}`),'warn')}
   if(pz<0&&z>=0&&!gateOn&&!dying){
    if(inLane&&hasKey()){gateOn=true;objHit('g',null,1);GT.open=.001;branchT=7;fx.flash(gx,1.3,0,0x7dffb0,3,.35);fx.ring(gx,.05,0,0x7dffb0,3.4,.55);fx.spark(gx,1.3,0,0x7dffb0,22,7);shake(.14);fovKick=2.5;SND.gate();setTimeout(()=>SND.branch(),180);lightX(gx,1.5,0,0x7dffb0,3);
     for(const e of enemies)if(!e.dead&&!e.d.crate&&!e.d.boss&&e.z<-6&&Math.random()<.5){e.dead=true;fx.spark(e.x,e.y+.4,e.z,0xc9b8ff,6,4)}/* entrando nel varco si dirada la strada */
     groundTintGoal.setHex(0xc9b8ff);banner($t('Diramazione','Detour'),$t('Più monete, meno nemici','More coins, fewer enemies'));flashScreen('#c9b8ff',.45,.5)}
    else if(inLane){SND.deny();shake(.06);fx.spark(gx,1.2,0,0xffb000,8,4)}
    else if(hasKey())toast($t('Varco mancato','Gate missed'),'warn')}
   if(z>14)gate.visible=false}
  if(branchT>0){branchT-=dt;if(branchT<=0)groundTintGoal.setHex(0xffffff)}
  if(phaseT>runLen+3.5){phase='toArena';branchT=0;groundTintGoal.setHex(0xffffff)}
 }else if(phase==='toArena'){
  tS=0;if(S<.2&&enemies.every(e=>e.d.crate||e.z>2||e.dead)){phase='arena';gate.visible=false;walls.visible=true;wallsT=0;SND.walls(true);wallsDown=-1;wallP.forEach(w=>{w.up=false;w.p.position.y=-3.2});arena={wave:0,waves:1+Math.floor(cycle/3),t:0,q:[],pause:0,killed:0,total:1,bd:0};arTheme(SV.planet);AR.hzT=rnd(3,5);
   shake(.2);SND.arena();
   arena.pause=1.1;banner($t(`Arena di ${PL.name}`,`${PL.name} Arena`),$t(`${arena.waves} ondate · poi ${BOSS[SV.planet].name}`,`${arena.waves} waves · then ${BOSS[SV.planet].name}`))}
 }else if(phase==='arena'){
  tS=0;
  if(arena.pause>0){arena.pause-=dt;if(arena.pause<=0)arenaWave()}
  else{arena.t+=dt;for(const q of arena.q){if(q.t-.45>arena.t)break;if(!q.p&&q.ty!=='torretta'&&!ENEMY[q.ty].drop){q.p=1;fx.portal(q.x,q.ty==='corazzato'||q.ty==='torretta'?.8:1.1,-40,0xff4fd8,.7);SND.warp(q.x,-40);for(let i=0;i<10;i++){const a=rnd(0,6.28);FXG.add({x:q.x+Math.cos(a)*1.6,y:1+Math.sin(a)*1.6,z:-40,vx:-Math.cos(a)*3.5,vy:-Math.sin(a)*3.5,vz:0,life:.45,s0:.1,s1:0,c:CC(0xff4fd8),scroll:0})}}}while(arena.q.length&&arena.q[0].t<=arena.t){const q=arena.q.shift();
    const o={w:0},dd=ENEMY[q.ty],dr=q.ty==='torretta'||dd.drop;if(dr)Object.assign(o,{hold:rnd(-17,-10),drop:8,w:1});else if(q.ty==='corazzato')o.hold=rnd(-14,-9);else if(q.ty==='bombarda')o.hold=rnd(-18,-13);else if(dd.holdA)o.hold=rnd(dd.holdA[0],dd.holdA[1]);
    const z=dr?rnd(-17,-10):-40;const e=spawnE(q.ty,q.x,z,o);
    if(dr){e.z=o.hold;fx.marker(q.x,e.z,0xff4d5e,1,.6);SND.fall(q.x)}else{fx.flash(q.x,e.y+.4,z,0xff4fd8,2.2,.35);fx.ring(q.x,.05,z,0xff4fd8,2,.4)}}
   if(!arena.q.length&&!enemies.some(e=>!e.d.crate&&!e.dead)){if(arena.wave<arena.waves){arena.pause=1.4;AR.vac=2.6;banner($t('Ondata superata','Wave cleared'),'')}else if(!arena.bd){arena.bd=1;AR.vac=2.6;if(SV.planet===4||SV.planet<4){/* Umbra e Ferrox: niente cartello, c'e' la cinematica d'ingresso (vsIntro, wfIntro) */}else if(impCyc()){banner($t('Ascesa','Ascension'),BOSS[SV.planet].name);flashScreen('#5a0008',.6,.9)}else banner($t('Arriva il boss','Boss incoming'),BOSS[SV.planet].name);if(SV.planet>3)SND.ar('bossAlarm',0);spawnE('boss'+SV.planet,0,-46,{w:0})}else if(arena.bd===2){
     phase='exit';phaseT=0;const b=Math.round(80*PL.coin*(1+cycle*.2));banner($t('Arena superata','Arena cleared'),$t(`+${b} monete bonus`,`+${b} bonus coins`));SV.coins+=b;SV.rc=(SV.rc||0)+b;SV.earned+=b;run.coins+=b;
     for(let i=0;i<10;i++)setTimeout(()=>flyCoin(rnd(-2,2),1,rnd(-6,-2),1),i*60);wallsDown=wallsT;SND.walls(false);save();SND.arenaClear();setTimeout(()=>SND.coinBig(),500);fireworks()}}}
 }else if(phase==='exit'){
  tS=0;
  if(phaseT>.6&&ship.st==='off'){ship.st='land';ship.t=0;shopM.visible=true;shopM.position.set(0,14,-20);shopM.rotation.set(0,0,0);camMode='shop';camK=2.2}
  if(ship.st==='idle'&&ship.t>1.1&&state==='play'&&(!coins.length||phaseT>9))openShop();
 }
 if(branchT>0&&Math.random()<dt*14)FXG.add({x:rnd(-4,4),y:.1,z:rnd(-30,-3),vx:0,vy:rnd(1,2.5),vz:0,life:.9,s0:.12,s1:0,c:CC(0xc9b8ff),scroll:1});
 wardTick(dt);if(R.symCd>0)R.symCd-=dt;if(R.inv>0){R.inv-=dt;if(SV.fx&&Math.random()<dt*30){const a=rnd(0,6.28);SG.add({x:R.x+Math.cos(a)*.9,y:rnd(.2,1.2),z:Math.sin(a)*.9,vx:0,vy:1.2,vz:0,life:.4,s0:.07,s1:0,c:CC(0xd8fff0),k:.9,scroll:0})}}if(R.symK>0)R.symK=Math.max(0,R.symK-dt*1.2);
 if(passive('rottame'))R.mag=(R.mag||0)+dt;
 R.shield.visible=shield>0;if(shield>0){R.shield.rotation.y+=dt*1.5;R.shield.rotation.x+=dt*.7;R.shield.material.opacity=.18+.1*Math.sin(T*8)}
 arTick(dt);esQTick(dt);esLaserTick(dt);esZoneTick(dt);stTick(dt);updEntities(dt);
 /* G5: la schermata completa solo per i livelli con un potere nuovo (o il primo passaggio di livello); gli altri: lampo sull'arma e avviso, senza fermarsi */
 if(evoQ.length&&!dying){const q=evoQ.shift();startEvo(q)}/* richiesta utente: l'evoluzione si vede SEMPRE (quickEvo non si usa piu') */
}
/* luce dei colpi nemici: lampi di sparo e d'impatto al 55% della grandezza, cosi' non coprono la strada */
const EFL=.55,eFlash=(x,y,z,c,sz,l)=>SG.flash(x,y,z,c,sz*EFL,l);/* lampi dei colpi nemici: tondi e sfumati */
function fireEnemy(e){
 const d=e.d,r=e.r;e.rc.v+=9;e.chg=0;
 const yaw=e.yaw,mzl=r.mz||.6;
 let mx=e.x+Math.sin(yaw)*mzl,mz=e.z+Math.cos(yaw)*mzl,my=e.y+(d.my!=null?d.my:e.type==='corazzato'?1.13:e.type==='torretta'?.68:-.24);
 /* proiettile dedicato del nemico (ES): modello, traiettoria, effetto */
 if(d.sk&&ES[d.sk]){ES[d.sk].fire(e,mx,my,mz,d);return}
 if(d.spit){for(const k of[-1,0,1]){const a=Math.atan2(R.x-mx,-mz)+k*.2;eShot(mx,my,mz,Math.sin(a)*9,Math.cos(a)*9,d.dmg,0,'ea')}eFlash(mx,my,mz,0xd8ff3c,1.2,.15);fx.spark(mx,my,mz,0xd8ff3c,6,4);SND.bx('spit',mx,mz);return}
 if(d.shell){mx=e.x;mz=e.z+.7;eShot(mx,my,mz,(R.x-e.x)*.08,6,d.dmg,1,d.ek);eFlash(mx,my,mz,0xff9a2f,1.2,.15);fx.smoke(mx,my,mz,0x4a4d55,2,.4);SND.shell(mx,mz)}
 else{const dx=R.x-mx,dz=-mz,l=Math.hypot(dx,dz)||1;eShot(mx,my,mz,dx/l*10,dz/l*10,d.dmg*.7,0,d.ek);SND.eshot(mx,mz);eFlash(mx,my,mz,0xff3b4a,.9,.12);fx.spark(mx,my,mz,0xff6a5a,4,3)}
}
function updEntities(dt){
 const ar=phase==='arena';let maxChg=0;axTick(dt);bxPre(dt);
 for(let i=enemies.length-1;i>=0;i--){const e=enemies[i],d=e.d,r=e.r,m=e.m;
  if(!e.dead){
   e.t+=dt;const ox=e.x;if(!e.seen&&e.w>=1&&e.z>-32&&!d.crate&&!d.nuc&&!e.inv){e.seen=1;bxSeen(e.bid)}
   const gS=(phase==='toArena'||ar)&&e.hold==null?Math.max(S,4):S;let vz=(d.ground?gS:0)+d.spd*(ar?.85:1);
   if(e.hold!=null&&e.z>=e.hold){vz=0;if(e.type!=='torretta'&&!d.drop)e.bx=clamp(e.bx+Math.sin(e.t*.9)*dt*1.2,-XMAX,XMAX);e.x=e.bx}
   if(e.drop>0){vz=0;e.dv+=34*dt;e.drop=Math.max(0,e.drop-e.dv*dt);if(e.drop===0){e.pu=1.4;fx.ring(e.x,.05,e.z,0xffffff,2,.35);fx.smoke(e.x,.15,e.z,PL.dust,6,.7,{vx:rnd(-2,2)});shake(.1);SND.land(e.x,e.z);fx.decal(e.x,e.z,1,3)}}
   vz=axStatus(e,dt,vz);if(d.cus)vz=bxBeh(e,dt,vz,ar);
   e.z+=vz*dt;
   if(e.zig)e.x=clamp(e.bx+Math.sin(e.t*e.zig)*1.3,-XMAX-.3,XMAX+.3);
   e.vx=(e.x-ox)/Math.max(dt,1e-4);
   if(d.shoot&&e.z>-34&&e.z<-3&&!e.drop&&e.w>=1&&!e.inv){e.st-=dt*D.fire;e.chg=e.st<.6?1-e.st/.6:0;if(e.st<=0){e.st=d.shoot*rnd(.8,1.25);fireEnemy(e)}}else e.chg=0;
   if(!e.dead&&!d.crate&&e.z>-20&&e.z<2&&Math.random()<dt*2.2)SND.idle(e.type,e.x,e.z);
   if(!e.passed&&e.z>.2){e.passed=true;if(!d.crate&&Math.abs(e.x-R.x)>=d.r+.5&&Math.abs(e.x-R.x)<3.5)SND.whoosh(e.x,e.type);if(Math.abs(e.x-R.x)<d.r+.5&&!dying){if(d.crate){e.dead=true;fx.debris(e.x,e.y,e.z,[0xb07a3a,0x3a2a18],8,3,.14)}else{hurt(d.dmg,true);killE(e,null)}}}
   // animazione
   e.pu=Math.max(0,e.pu-dt*5);e.w=Math.min(1,e.w+dt*2.6);
   const k=E.outB(e.w),pu=Math.sin(Math.min(1,e.pu)*Math.PI)*.22*Math.min(1,e.pu+.2);
   m.scale.set(k*(1+pu),k*(1-pu*.7),k*(1+pu));
   let yy=e.y+e.drop;
   if(e.sp)yy=e.sp.an(e,dt,yy,vz);
   else if(e.type==='scarabeo'){r.wings[0].rotation.z=Math.sin(e.t*44)*.6+.2;r.wings[1].rotation.z=-r.wings[0].rotation.z;r.legs.forEach((l,j)=>l.rotation.x=Math.sin(e.t*7+j)*.35);m.rotation.z=damp(m.rotation.z,clamp(-e.vx*.12,-.6,.6),8,dt);m.rotation.x=.12;r.eye.scale.x=.9+.25*Math.sin(e.t*9);yy+=Math.sin(e.t*5)*.1}
   else if(e.type==='sciame'){r.core.rotation.y+=dt*6;r.core.rotation.x+=dt*2.5;r.ring.rotation.x+=dt*4;r.ring.rotation.y+=dt*2.2;r.ring2.rotation.y-=dt*5;r.ring2.rotation.z+=dt*3;r.glow.scale.setScalar(.28*(1+.35*Math.sin(e.t*14)));m.rotation.z=damp(m.rotation.z,clamp(-e.vx*.15,-.7,.7),8,dt);yy+=Math.sin(e.t*6)*.08;if(Math.random()<dt*18)FXG.add({x:e.x,y:yy,z:e.z-.2,vx:0,vy:0,vz:-1,life:.3,s0:.12,s1:0,c:CC(0xff4fd8),scroll:0})}
   else if(e.type==='corazzato'||e.type==='torretta'){
    const tg=Math.atan2(R.x-e.x,-e.z);e.yaw=damp(e.yaw,clamp(tg,-.9,.9),5,dt);r.tur.rotation.y=e.yaw;spr(e.rc,0,300,16,dt);r.bar.position.z=(e.type==='corazzato'?.36:.32)-Math.max(0,e.rc.x)*.25;
    if(e.type==='corazzato'){r.tr.forEach(t=>t.upd(vz*dt+Math.abs(e.vx)*dt));yy+=Math.abs(Math.sin(e.t*12))*.015}else r.ring.rotation.y+=dt*(1+e.chg*8);
    r.vis.scale.x=1+e.chg*.4;
   }else if(e.type==='bombarda'){r.hull.rotation.z=Math.sin(e.t*1.4)*.1;r.hull.rotation.x=Math.sin(e.t*1.1)*.05-e.rc.x*.1;spr(e.rc,0,200,12,dt);r.pods.forEach((p,j)=>p.scale.setScalar(.3*(1+.3*Math.sin(e.t*6+j*2)+e.chg*.4)));r.fl.forEach(f=>f.scale.y=.35+Math.random()*.2);yy+=Math.sin(e.t*2.2)*.12}
   else if(d.cus)yy=bxAnim(e,dt,yy,vz);
   else if(e.type==='crate'){e.wob=Math.max(0,(e.wob||0)-dt*4);r.box.rotation.z=Math.sin(e.t*40)*.18*e.wob;r.box.rotation.x=Math.cos(e.t*33)*.12*e.wob}
   else{r.box.rotation.y+=dt*1.2;yy+=Math.sin(e.t*3)*.12;r.glow.forEach(g=>g.material.opacity=.6+.4*Math.sin(e.t*5));if(Math.random()<dt*6)fx.glow(e.x+rnd(-.5,.5),yy+rnd(-.3,.6),e.z,0xd9b8ff,.1,.6,{vy:1.2})}
   m.position.set(e.x,yy,e.z);
   
   if(e.aim){const c=e.chg;e.aim.visible=c>0&&!dying;if(c>0){const sx=e.x,sz=e.z,dx=R.x-sx,dz=-sz,l=Math.hypot(dx,dz);e.aim.position.set(sx+dx/2,.72,sz+dz/2);e.aim.rotation.set(0,Math.atan2(dx,dz),0);e.aim.scale.set(.06+c*.07,.05,l);e.aim.material.opacity=c*c*.85}}
   if(e.chg>maxChg&&e.z>-30)maxChg=e.chg;
   if(e.dacc>0){e.dt2=(e.dt2||0)+dt;if(e.dt2>.1){dmgNum(e.x,e.y+1.1,e.z,Math.round(e.dacc),e.dcol,false);e.dacc=0;e.dt2=0}}
   e.fl=Math.max(0,e.fl-dt);axTint(e,m);
   if(e.w<1&&Math.random()<dt*30)fx.glow(e.x+rnd(-.6,.6),yy+rnd(-.3,.6),e.z,0xff4fd8,.15,.3);
  }
  if(e.dead||e.z>8){if(arena&&e.ar&&!e.dead&&!d.crate)arena.killed++;if(d.cus)bxGone(e);if(e.aim){e.aim.visible=false;(pools.aim||(pools.aim=[])).push(e.aim);e.aim=null}put(e.pk,m);enemies.splice(i,1)}
 }
 SND.charge(dying?0:maxChg);
 for(let i=shots.length-1;i>=0;i--){const s=shots[i];s.life-=dt;let rm=s.life<=0;
  {const ud=s.m.userData;if(ud.rz)ud.rz.rotation.z+=dt*ud.rzs;if(ud.sl)SHOT.slide(ud.sl,s.life);if(ud.fl)ud.fl.scale.y=ud.fl0*(.7+Math.random()*.6);if(ud.bl)ud.bl.visible=(T*8|0)%2===0}
  if(s.fn){if(s.fn(s,dt))rm=true}
  else if(s.mort){s.u+=dt/s.dur;const u=Math.min(1,s.u);s.x=lerp(s.sx,s.tx,u);s.z=lerp(s.sz,s.tz,u);s.y=1+5*Math.sin(Math.PI*u)-u;s.m.rotation.x+=dt*10;s.m.rotation.z+=dt*6;
   if(Math.random()<.7)FXG.add({x:s.x,y:s.y,z:s.z,vx:0,vy:0,vz:0,life:.2,s0:.14,s1:0,c:CC(s.col),scroll:0});
   if(u>=1){rm=true;explode(s.x,.25,s.z,0xff8a3d,s.rad*.55,{debris:[PL.ground,PL.edge,0x3d3f46],smoke:0x5a5048});fx.ring(s.x,.06,s.z,0xffffff,s.rad,.3);SND.boom(s.x,s.z,.9);fx.decal(s.x,s.z,s.rad*.8,4.5);shake(.12);fovKick=1.5;for(const e of enemies)if(!e.dead&&Math.hypot(e.x-s.x,e.z-s.z)<s.rad+e.d.r)hitE(e,s.dmg,s.wid)}}
  else{
   if(s.hom){if(!s.tg||s.tg.dead)s.tg=nearest(s.x,s.z,s.z+1);if(s.tg){const dx=s.tg.x-s.x,dz=s.tg.z-s.z,l=Math.hypot(dx,dz)||1,sp=20;s.vx=damp(s.vx,dx/l*sp,5,dt);s.vz=damp(s.vz,dz/l*sp,5,dt)}else s.vz=damp(s.vz,-20,3,dt);s.m.rotation.y=Math.atan2(s.vx,s.vz)+Math.PI;
    s.tr-=dt;if(s.tr<=0){s.tr=.025;FXS.add({x:s.x,y:s.y,z:s.z,vx:rnd(-.2,.2),vy:rnd(.1,.4),vz:0,drag:2,life:.55,s0:0,s1:.2,ease:E.bell,vr:3,c:CC(0xd5d9e0),scroll:1})}}
   s.x+=s.vx*dt;s.z+=s.vz*dt;
   if(s.kk==='p'&&FXG.a.length<1250)FXG.add({x:s.x,y:s.y,z:s.z+.3,vx:0,vy:0,vz:0,life:.16,s0:.22,s1:0,c:CC(s.col).multiplyScalar(.5),scroll:0});/* i dardi hanno la scia nel modello */
   if(s.z<-55||Math.abs(s.x)>9)rm=true;
   if(!rm)for(const e of enemies){if(e.dead||e.w<.5||e.inv||s.skip===e)continue;if(Math.abs(e.z-s.z)<e.d.r+.35&&Math.abs(e.x-s.x)<e.d.r+.18){
     if(s.pierce){if(s.hit.has(e))continue;s.hit.add(e);hitE(e,s.dmg,s.wid);if(s.onHit)s.onHit(s,e);fx.spark(s.x,s.y,e.z,s.col,6,6);eFlash(s.x,s.y,e.z,s.col,.9,.12)}
     else{if(s.ex){explode(s.x,s.y,s.z,0xff6a3d,.8);SND.boom(s.x,s.z,.6);for(const o of enemies)if(!o.dead&&Math.hypot(o.x-s.x,o.z-s.z)<s.ex)hitE(o,s.dmg,s.wid)}else{hitE(e,s.dmg,s.wid);if(s.onHit)s.onHit(s,e)}fx.spark(s.x,s.y,s.z+.2,s.col,5,5,{vz:3});eFlash(s.x,s.y,s.z+.2,s.col,.7,.1);rm=true;break}}}
  }
  s.m.position.set(s.x,s.y,s.z);
  if(rm){put(s.k,s.m);shots.splice(i,1)}
 }
 for(let i=eshots.length-1;i>=0;i--){const s=eshots[i];if(s.def){if(esStep(s,dt)){put(s.k,s.m);eshots.splice(i,1)}continue}const pz=s.z;s.x+=s.vx*dt;s.z+=(s.vz+(s.ex?S*.3:0))*dt;s.m.position.set(s.x,s.y,s.z);s.m.children[1].scale.setScalar((s.ex?.66:.54)*(1+.1*Math.sin(T*30+i)));s.m.rotation.y+=dt*6;if(s.m.userData.bl)s.m.userData.bl.visible=(T*7|0)%2===0;
  if(s.ex&&Math.random()<.5)FXS.add({x:s.x,y:s.y,z:s.z-.2,vx:0,vy:.4,vz:0,drag:1,life:.5,s0:0,s1:.25,ease:E.bell,vr:2,c:CC(0x5a5048),scroll:1});
  if(!s.ex&&Math.random()<.6)SG.add({x:s.x,y:s.y,z:s.z-.2,life:.14,s0:.09,s1:0,c:CC(s.col),k:.5,scroll:0});
  let rm=s.z>6;
  if(pz<.6&&s.z>=.6&&!dying&&Math.abs(s.x-R.x)>=.6&&Math.abs(s.x-R.x)<2)SND.whizz(s.x,s.ex);
  if(!rm&&!dying&&Math.abs(s.z)<.6&&Math.abs(s.x-R.x)<.6){rm=true;
   {hurt(s.dmg,!!s.ex);if(s.ex)explode(s.x,.6,0,0xff9a2f,.6);else{eFlash(s.x,.7,0,0xff3b4a,1,.12);fx.spark(s.x,.7,0,0xff6a5a,6,4)}}}
  if(rm){put(s.k,s.m);eshots.splice(i,1)}}
 const vzC=phase==='arena'||phase==='exit'?4.5:Math.max(S,4.5),mag=passive('rottame'),vac=((phase==='exit'&&phaseT>.5)||(phase==='arena'&&AR.vac>0))&&!dying;if(AR.vac>0)AR.vac-=dt;/* raccolta automatica anche a fine di ogni ondata dell'arena (richiesta utente) */
 if(vac&&coins.length){R.vac=(R.vac||0)+dt;if(Math.random()<dt*14)fx.glow(R.x+rnd(-.6,.6),rnd(.3,1.2),rnd(-.4,.4),0xffe27a,.12,.3,{vy:1});if(!R.vacOn){R.vacOn=1;SND.ar&&SND.mk('vac');fx.ring(R.x,.05,0,0xffe27a,3.2,.5);}}else R.vacOn=0;
 for(let i=coins.length-1;i>=0;i--){const c=coins[i];
  if(vac){c.air=false;c.vt=(c.vt||0)+dt;const k=1.5+c.vt*c.vt*14,px=c.x,pz=c.z;c.x=damp(c.x,R.x,k,dt);c.z=damp(c.z,0,k,dt);c.y=.55+Math.sin(Math.min(1,c.vt*1.4)*Math.PI)*1.2;if(Math.random()<.6)FXG.add({x:px,y:c.y,z:pz,vx:0,vy:0,vz:0,life:.22,s0:.1,s1:0,c:CC(0xffe27a),scroll:0});if(Math.random()<dt*3)SND.magnet()}
  else if(c.air){c.vy-=22*dt;c.x+=c.vx*dt;if(c.x>COINX||c.x<-COINX){c.x=clamp(c.x,-COINX,COINX);c.vx*=-.35}c.y+=c.vy*dt;c.z+=(c.vz+S)*dt;if(c.y<.55&&c.vy<0){if(c.vy<-3){c.vy*=-.38;c.vx*=.5;c.vz*=.5;SND.coinBounce()}else{c.air=false;c.y=.55}}}
  else{c.z+=vzC*dt;c.y=.55+Math.sin(T*5+c.ph)*.07}
  if(mag&&c.z>-8&&c.z<1&&Math.abs(c.x-R.x)<3&&Math.abs(c.x-R.x)>.2){c.x=damp(c.x,R.x,5,dt);if(Math.random()<dt*10)fx.glow(c.x,c.y,c.z,0x37e0ff,.08,.25)}
  c.m.position.set(c.x,c.y,c.z);c.m.rotation.y+=dt*(c.air?14:4);
  if(Math.random()<dt*.6)fx.glow(c.x+rnd(-.2,.2),c.y+.2,c.z,0xfff3b0,.12,.25,{sq:[1,1,1]});
  if(!dying&&!c.air&&Math.abs(c.z)<.75&&Math.abs(c.x-R.x)<1&&(!vac||Math.abs(c.y-.55)<.9)){const cv=ZB.active.oro?Math.round(c.v*1.5):c.v;SV.coins+=cv;SV.rc=(SV.rc||0)+cv;SV.earned+=cv;run.coins+=cv;objHit('c',null,cv);coinCombo=T-coinT<.7?coinCombo+1:0;coinT=T;SND.coin(coinCombo,vac?.5:1);coinPop(cv);eFlash(c.x,c.y,c.z,0xffe27a,.8,.15);fx.ring(c.x,c.y,c.z,0xffe27a,.7,.25);fx.spark(c.x,c.y,c.z,0xffe27a,3,3);flyCoin(c.x,c.y,c.z);if(c.t>=2)coinRare(c,cv);put(c.k,c.m);coins.splice(i,1);continue}
  if(c.z>6){put(c.k,c.m);coins.splice(i,1)}}
}
const EKC={ei:[0xdff6ff,0x9ff3ff,'oct',.3],ea:[0xd8ff3c,0x8ad62a,'sph',.26],el:[0x2a1a17,0xff6a00,'dode',.5],ev:[0xff7ae0,0xa020ff,'oct',.3]};
const BLKM=()=>MC.blk||(MC.blk=new THREE.MeshBasicMaterial({color:0x140808}));
/* colpo nemico: [0] nucleo, [1] alone (pulsato nel ciclo), poi anello scuro di contorno e punte che girano col colpo */
function eModel(k){const g=new THREE.Group(),q=EKC[k],ex=k==='es',gc=ex?0xff8a2f:q?q[1]:0xff3b4a,sz=ex?.42:q?q[3]:.28;
 if(!GEO.erim){GEO.erim=new THREE.TorusGeometry(.5,.13,4,14);GEO.erim.rotateX(Math.PI/2)}
 /* nucleo sotto la soglia del bloom (GLE) e alone additivo attenuato e stretto: il colpo si legge senza diventare una macchia di luce */
 if(ex)P('dode',M(0x3a2f2a),sz,sz,sz,0,0,0,g);else P(q?q[2]:'sph',k==='el'?MS(q[0]):GLE(q?q[0]:0xfff0f0),sz,sz,sz,0,0,0,g);
 esHalo(g,gc,ex?.3:.34,1,1,1,0,0,0);
 if(ex){/* ordigno: fascia gialla di pericolo, luce rossa che lampeggia, alette */
  P('cyl',GL(0xffb000),sz*1.12,.09,sz*1.12,0,0,0,g);g.userData.bl=P('sph',GL(0xff2a2a),.13,.13,.13,0,sz*.56,0,g);
  for(let i=0;i<3;i++){const a=i*2.094;P('box',M(0x2a2522),.04,.16,.18,Math.sin(a)*.2,-sz*.5,Math.cos(a)*.2,g).rotation.y=a}}
 else{const rim=new THREE.Mesh(GEO.erim,BLKM());rim.scale.setScalar(sz*1.55);g.add(rim);
  for(let i=0;i<3;i++){const a=i*2.094+Math.PI/3,r=sz*1.25;P('oct',GLE(gc),.09,.09,.26,Math.sin(a)*r,0,Math.cos(a)*r,g).rotation.y=a}}
 return g}
function eShot(x,y,z,vx,vz,dmg,ex,kind){const k=kind||(ex?'es':'eb');const m=get(k,()=>eModel(k));m.position.set(x,y,z);const q=EKC[k];eshots.push({k,m,x,y,z,vx,vz,dmg,ex,col:q?q[1]:ex?0xff8a2f:0xff3b4a})}
/* ================= COLPI NEMICI DEDICATI =================
 Ogni nemico che spara ha un proiettile proprio (ES[k]): modello, traiettoria, scia, impatto, suono ed effetto sul rover.
 Gli effetti (STX) appartengono a 5 meccaniche (sterzo lento, danno nel tempo, munizioni corrose, arma inceppata,
 vista ridotta) piu' spinta e attrazione; ognuno ha nome, colore, icona e resa propri. Il cerchio rosso a terra resta il
 segnale di pericolo per tutti (per i colpi a parabola e' sul punto d'arrivo). Modelli con primitive GEO e materiali
 condivisi: passano da get() e quindi dal batcher. */
const ST={},STM={steer:14,jam:1};let stLblT=-9,stLblN=0,stHudH=false;
const STX={
 gelo:{n:'LENTO',m:'steer',v:4.6,c:0x9ff3ff,ic:'wisp',fx:'frost'},
 torpore:{n:'LENTO',m:'steer',v:5.2,c:0xc6a8ff,ic:'wisp',fx:'wisp'},
 visco:{n:'LENTO',m:'steer',v:5.6,c:0xd8ff3c,ic:'wisp',fx:'goo'},
 fuoco:{n:'BRUCIA',m:'dot',c:0xff6a00,ic:'flame',fx:'fire'},
 veleno:{n:'BRUCIA',m:'dot',c:0x8ad62a,ic:'flame',fx:'bubble'},
 spine:{n:'BRUCIA',m:'dot',c:0xff3cac,ic:'flame',fx:'spine'},
 acido:{n:'CORROSO',m:'ammo',c:0xd8ff3c,ic:'drop',fx:'acid'},
 risucchio:{n:'CORROSO',m:'ammo',c:0xc6a8ff,ic:'drop',fx:'drain'},
 emp:{n:'INCEPPATO',m:'jam',v:1.9,c:0xffe23a,ic:'bolt',fx:'zap'},
 gelarma:{n:'INCEPPATO',m:'jam',v:1.75,c:0xdff6ff,ic:'bolt',fx:'frostgun'},
 buio:{n:'ACCECATO',m:'eye',c:0xc6a8ff,ic:'eye',ov:'void'},
 cenere:{n:'ACCECATO',m:'eye',c:0xc8b8a8,ic:'eye',ov:'ash'},
 abbaglio:{n:'ACCECATO',m:'eye',c:0xffffff,ic:'eye',ov:'glare'},
};
const STIC={flake:'<rect x="3" y="0" width="2" height="8"/><rect x="0" y="3" width="8" height="2"/><rect x="1" y="1" width="1" height="1"/><rect x="6" y="1" width="1" height="1"/><rect x="1" y="6" width="1" height="1"/><rect x="6" y="6" width="1" height="1"/>',
 wisp:'<rect x="2" y="1" width="4" height="4"/><rect x="1" y="2" width="6" height="2"/><rect x="2" y="5" width="1" height="2"/><rect x="5" y="5" width="1" height="3"/><rect x="3" y="2" width="1" height="1" fill="#000"/><rect x="5" y="2" width="1" height="1" fill="#000"/>',
 drop:'<rect x="3" y="0" width="2" height="2"/><rect x="2" y="2" width="4" height="2"/><rect x="1" y="4" width="6" height="3"/><rect x="2" y="7" width="4" height="1"/>',
 flame:'<rect x="3" y="0" width="2" height="2"/><rect x="2" y="2" width="3" height="2"/><rect x="1" y="4" width="6" height="3"/><rect x="2" y="7" width="4" height="1"/><rect x="3" y="5" width="2" height="2" fill="#000"/>',
 spike:'<rect x="1" y="1" width="1" height="1"/><rect x="2" y="2" width="1" height="1"/><rect x="3" y="3" width="2" height="2"/><rect x="5" y="5" width="2" height="2"/><rect x="6" y="1" width="1" height="1"/><rect x="5" y="2" width="1" height="1"/><rect x="1" y="6" width="1" height="1"/>',
 swirl:'<rect x="2" y="0" width="5" height="1"/><rect x="1" y="1" width="1" height="5"/><rect x="2" y="6" width="5" height="1"/><rect x="7" y="2" width="1" height="4"/><rect x="3" y="3" width="3" height="1"/><rect x="5" y="2" width="1" height="1"/>',
 bolt:'<rect x="4" y="0" width="2" height="3"/><rect x="2" y="3" width="4" height="1"/><rect x="2" y="4" width="2" height="1"/><rect x="1" y="5" width="2" height="3"/><rect x="5" y="2" width="1" height="2"/>',
 eye:'<rect x="2" y="2" width="4" height="1"/><rect x="0" y="3" width="8" height="2"/><rect x="2" y="5" width="4" height="1"/><rect x="3" y="3" width="2" height="2" fill="#000"/>',
 sun:'<rect x="2" y="2" width="4" height="4"/><rect x="3" y="0" width="2" height="1"/><rect x="3" y="7" width="2" height="1"/><rect x="0" y="3" width="1" height="2"/><rect x="7" y="3" width="1" height="2"/>'};
/* applica (o rinnova) uno stato: o.dps danno al secondo, o.amm munizioni %/s, o.ammo munizioni % subito */
function stApply(k,dur,o){if(dying||state!=='play')return;o=o||{};
 /* D2: uno stato per effetto (5 nomi a schermo): un colpo dello stesso effetto rinnova quello gia' attivo */
 {const m=STX[k].m;for(const q in ST)if(q!==k&&STX[q].m===m){k=q;break}}
 /* D3: effetti che tolgono il controllo piu' brevi; sui primi due pianeti al massimo 3 s */
 if(STX[k].m==='eye')dur=Math.min(dur,1.5);if(SV.planet<2)dur=Math.min(dur,3);
 const def=STX[k];let s=ST[k];
 /* al massimo 2 stati insieme: il terzo sostituisce il piu' vecchio */
 if(!s){const ks=Object.keys(ST);if(ks.length>=2){let o0=ks[0];for(const q of ks)if(ST[q].s0<ST[o0].s0)o0=q;delete ST[o0];stChip(o0,0)}}
 /* Manto Simbionte: durata, danno nel tempo e corrosione ridotti; lo stato nuovo viene divorato (cura) */
 const sym=passive('corteccia');let dps=o.dps||0,amm=o.amm||0,am=o.ammo||0;if(sym){dur*=.4;dps*=.4;am*=.5}
 if(!s){(window.__stLog=window.__stLog||[]).push(k);const n=ST[k]={t:dur,dps,amm,ce:T+dur,s0:T};stFirst(k);/* piu' stati insieme: le scritte si impilano invece di sovrapporsi */stLblN=T-stLblT<.5?stLblN+1:0;stLblT=T;dmgNum(R.x,1.95+stLblN*.42,0,def.n,def.c,'st');SND.es('st_'+def.m,R.x,0);stChip(k,dur);if(def.fx==='spine')stSpines();if(sym)symFeed()}
 else{s.t=Math.max(s.t,dur);s.dps=Math.max(s.dps,dps);s.amm=Math.max(s.amm,amm);
  /* il riquadro si riscrive solo se la scadenza si allunga di almeno 0,3 s (nelle zone lo stato si rinnova a ogni fotogramma) */
  if(T+s.t-s.ce>.3){s.ce=T+s.t;stChip(k,s.t)}}
 if(am)ammoHit(am)}
/* A3: la prima volta di ogni effetto il tempo rallenta e compare una scheda grande che spiega cosa fa e come evitarlo */
const STDESC={steer:[$t0('Sterzi più piano per qualche secondo.','You steer slower for a few seconds.'),$t0('Evita i colpi azzurri e viola, cambia corsia presto.','Dodge the blue and purple shots, switch lanes early.')],
 dot:[$t0('Perdi un po’ di vita ogni mezzo secondo.','You lose a bit of health every half second.'),$t0('Esci dalle pozze e dalle fiamme a terra.','Leave the puddles and the flames on the ground.')],
 ammo:[$t0('L’arma in uso perde munizioni (il blaster no).','Your current weapon loses ammo (not the blaster).'),$t0('Non restare sulle pozze verdi e viola.','Don’t stay on green and purple puddles.')],
 jam:[$t0('L’arma spara più lentamente.','Your weapon fires slower.'),$t0('Schiva i colpi gialli e quelli di ghiaccio.','Dodge yellow and icy shots.')],
 eye:[$t0('Vedi meno ai bordi dello schermo.','You see less at the edges of the screen.'),$t0('Resta al centro e segui i cerchi rossi a terra.','Stay central and follow the red rings on the ground.')]};
let slowT=0,slowF=1;
/* D5: la prima volta che scatta il potere di un'armatura al Lv.3: rallentatore e scheda col nome */
function powFirst(id){SV.powSeen=SV.powSeen||{};if(SV.powSeen[id])return;SV.powSeen[id]=1;save();const A=ARMORS[id];if(!A||!A.pas)return;
 const i=A.pas.indexOf(':'),nm=i>0?A.pas.slice(0,i):A.pas,ds=i>0?A.pas.slice(i+1).trim():'',c=ui('stCard');c.style.setProperty('--c','#00e5ff');
 c.innerHTML=`<svg viewBox="0 0 8 8" shape-rendering="crispEdges" fill="currentColor"><rect x="3" y="0" width="2" height="8"/><rect x="0" y="3" width="8" height="2"/><rect x="2" y="2" width="4" height="4"/></svg><div><small>${$t('POTERE DELL’ARMATURA','ARMOR POWER')}</small><b>${nm}</b><p>${ds}</p></div>`;
 c.hidden=false;retrig(c,'in');slowT=Math.max(slowT,.5);clearTimeout(c._t);c._t=setTimeout(()=>{c.hidden=true},2800)}
function stFirst(k){const m=STX[k].m;SV.stSeen=SV.stSeen||{};if(SV.stSeen[m])return;SV.stSeen[m]=1;save();
 const def=STX[k],d=STDESC[m],c=ui('stCard');c.style.setProperty('--c',hex(def.c));
 c.innerHTML=`<svg viewBox="0 0 8 8" shape-rendering="crispEdges" fill="currentColor">${STIC[def.ic]}</svg><div><small>${$t('NUOVO EFFETTO','NEW EFFECT')}</small><b>${def.n}</b><p>${$t(...d[0])}</p><p class="tp">${$t(...d[1])}</p></div>`;
 c.hidden=false;retrig(c,'in');slowT=Math.max(slowT,.6);clearTimeout(c._t);c._t=setTimeout(()=>{c.hidden=true},2600)}
/* SPINE: aculei piantati nella carrozzeria (creati una volta, figli del rover) */
function stSpines(){if(R.spines)return;R.spines=[];const pts=[[-.42,.78,.25,.6],[.4,.7,.1,-.7],[-.2,1.05,.45,.3],[.25,.95,-.35,-.4],[-.45,.55,-.3,.9]];
 for(const[x,y,z,a]of pts){const c=P('cone',GL(0xff3cac),.06,.36,.06,x,y,z,R.g);c.rotation.set(-.9+a*.3,0,a);c.visible=false;R.spines.push(c)}}
/* munizioni corrose: l'arma in uso (mai il drone) perde una quota; a zero la prossima raffica passa al ripiego */
let ammoAcc=0;
function ammoHit(p){const w=SV.weapons[SV.sel];if(!w||SV.sel==='drone'||SV.sel==='blaster'||window.__god)return;w.cond=Math.max(0,w.cond-p);barDirty=true;retrig(ui('armTab'),'drain')}
function ammoDrain(p){ammoAcc+=p;if(ammoAcc>=1){const n=Math.floor(ammoAcc);ammoAcc-=n;ammoHit(n)}}
/* danno nel tempo: niente scossa, niente pausa, niente vibrazione; un numero piccolo ogni mezzo secondo */
let dotAcc=0,dotT=0,dotC=0xff6a00;
function hurtDot(v,col){if(dying||window.__god)return;let d=v*D.dmg*(1-defense());if(shield>0){const a=Math.min(shield,d);shield-=a;d-=a}if(d<=0)return;
 hp-=d;dotAcc+=d;dotC=col;if(hp<=0){hp=0;die()}}
function stTick(dt){let steer=14,jam=1,eye=null,ea=0;
 for(const k in ST){const s=ST[k],def=STX[k];s.t-=dt;if(s.t<=0){delete ST[k];stChip(k,0);continue}
  if(def.m==='steer')steer=Math.min(steer,def.v);else if(def.m==='jam')jam=Math.max(jam,def.v);
  else if(def.m==='eye'){const a=Math.min(1,s.t/.4);if(a>ea){ea=a;eye=def.ov}}
  if(s.dps)hurtDot(s.dps*dt,def.c);if(s.amm)ammoDrain(s.amm*dt);stFx(def,dt,s);if(runSpeed===1.5){const b=ui('sts').querySelector('[data-s="'+k+'"] .tf');if(b){const f=Math.round(clamp(s.t/(s.hudDur||s.t),0,1)*100)/100,v='scaleX('+f+')';if(b.style.transform!==v)b.style.transform=v}}}
 STM.steer=steer;STM.jam=jam;stView(eye,ea);
 /* HUD tornato visibile (pausa, evoluzione): le animazioni CSS ripartono da capo, quindi si riallineano al tempo rimasto */
 const hh=ui('hud').hidden;if(stHudH&&!hh&&runSpeed!==1.5)for(const k in ST)stChip(k,ST[k].t);stHudH=hh;
 dotT-=dt;if(dotT<=0&&dotAcc>=.5){dotT=.5;dmgNum(R.x,1.3,0,'-'+Math.round(dotAcc),dotC);dotAcc=0}
 if(R.spines){const on=!!ST.spine;for(const sp of R.spines)if(sp.visible!==on)sp.visible=on}}
function stReset(){for(const k in ST){delete ST[k];stChip(k,0)}STM.steer=14;STM.jam=1;stView(null,0);dotAcc=0;ammoAcc=0;if(R.spines)R.spines.forEach(s=>s.visible=false)}
/* resa sul rover: particelle leggere (dimezzate senza effetti visivi) */
function stFx(def,dt,s){const k=SV.fx?1:.5,x=R.x,rr=()=>rnd(-.55,.55);
 switch(def.fx){
  case'frost':if(Math.random()<dt*16*k)SG.add({x:x+rr(),y:rnd(.2,1.3),z:rr(),vx:0,vy:rnd(-.2,.4),vz:0,life:rnd(.4,.7),s0:.07,s1:0,c:CC(Math.random()<.5?0xffffff:0x9ff3ff),scroll:0});if(Math.random()<dt*4*k)fx.smoke(x,.4,0,0xdff6ff,1,.5,{vy:.3,life:.8,scroll:0});break;
  case'wisp':if(Math.random()<dt*10*k)FXS.add({x:x+rr(),y:rnd(.3,1),z:rr(),vx:0,vy:rnd(.5,1),vz:0,drag:1,life:.8,s0:.05,s1:.22,ease:E.bell,vr:3,c:CC(0x8a5cff),scroll:0});break;
  case'goo':if(Math.random()<dt*12*k)SG.add({x:x+rr(),y:rnd(.4,1),z:rr()*.6,vx:0,vy:0,vz:0,g:9,life:.5,s0:.09,s1:.03,c:CC(Math.random()<.6?0xd8ff3c:0x8ad62a),scroll:0});break;
  case'fire':if(Math.random()<dt*8*k)fx.fire(x+rr()*.8,rnd(.4,1.1),rr()*.6,rnd(.28,.42));if(Math.random()<dt*12*k)SG.add({x:x+rr(),y:rnd(.5,1.2),z:rr(),vx:rnd(-.3,.3),vy:rnd(1.5,2.5),vz:0,life:.5,s0:.06,s1:0,c:CC(0xffb000),scroll:0});break;
  case'bubble':if(Math.random()<dt*12*k)SG.add({x:x+rr(),y:rnd(.3,1),z:rr(),vx:0,vy:rnd(.6,1.2),vz:0,life:.6,s0:.04,s1:.11,ease:E.bell,c:CC(Math.random()<.5?0x8ad62a:0xd8ff3c),scroll:0});break;
  case'spine':if(Math.random()<dt*5*k)sgGlow(x+rr(),rnd(.5,1.1),rr(),0xff3cac,.1,.25,{scroll:0});break;
  case'acid':if(Math.random()<dt*10*k)SG.add({x:x+rr(),y:rnd(.3,1),z:rr()*.6,vx:0,vy:0,vz:0,g:7,life:.55,s0:.08,s1:.02,c:CC(0xd8ff3c),scroll:0});if(Math.random()<dt*6*k)fx.smoke(x+rr()*.5,.6,0,0x8a9a4a,1,.45,{vy:1,life:.7,scroll:0});break;
  case'drain':if(Math.random()<dt*14*k){const a=rnd(0,6.28);SG.add({x:x+Math.cos(a)*.9,y:rnd(.3,1.2),z:Math.sin(a)*.9,vx:-Math.cos(a)*2.2,vy:.6,vz:-Math.sin(a)*2.2,life:.4,s0:.07,s1:0,c:CC(Math.random()<.5?0xc6a8ff:0xa020ff),scroll:0})}break;
  case'zap':if(Math.random()<dt*12*k)fx.spark(x+rnd(-.2,.2),.95,-.6,Math.random()<.5?0xffe23a:0xffffff,2,3,{scroll:0});break;
  case'frostgun':if(Math.random()<dt*12*k)SG.add({x:x+rnd(-.25,.25),y:rnd(.8,1.1),z:rnd(-.9,-.3),vx:0,vy:rnd(.2,.6),vz:0,life:.5,s0:.08,s1:0,c:CC(Math.random()<.5?0xffffff:0xdff6ff),scroll:0});break;}}
/* riquadri degli stati sotto la barra della vita: si scrivono solo quando uno stato comincia, si rinnova o finisce;
   la barra che si consuma e' un'animazione CSS (nessuna scrittura per fotogramma) */
function stChip(k,t){const box=ui('sts');let el=box.querySelector(`[data-s="${k}"]`);
 if(t<=0){if(el)el.remove();return}const def=STX[k];
 if(!el){box.insertAdjacentHTML('beforeend',`<span class="sx" data-s="${k}" style="--c:${hex(def.c)}"><svg viewBox="0 0 8 8" shape-rendering="crispEdges" fill="currentColor">${STIC[def.ic]}</svg><b>${def.n}</b><span class="tb"><span class="tf"></span></span></span>`);el=box.lastElementChild}
 const b=el.querySelector('.tf');if(runSpeed===1.5){if(ST[k])ST[k].hudDur=t;b.classList.remove('sxr');b.style.animationDuration='';b.style.transform='scaleX(1)'}else{b.style.transform='';b.style.animationDuration=t.toFixed(2)+'s';retrig(b,'sxr')}}
/* vista ridotta (BUIO, CENERE, ABBAGLIO): un solo velo a tutto schermo, opacita' scritta solo quando cambia */
function stView(ov,a){const v=ui('stV'),q=ov?Math.round(a*20)/20:0;if(ov&&v.dataset.ov!==ov){v.dataset.ov=ov;v.className=ov}hs(v,'opacity',String(q))}

/* --------- proiettili --------- */
const esAim=(mx,mz,tx,spd)=>{const dx=tx-mx,dz=-mz,l=Math.hypot(dx,dz)||1;return[dx/l*spd,dz/l*spd]};
const esRate=r=>r*(SV.fx?1:.5);
/* colpi dei boss e colpi aggiunti senza un suono di partenza proprio: il suono parte qui (audio.js ESX, ognuno limitato nel tempo) */
const ESAUTO=new Set(['pungiglione','grandine','sporamadre','fuocodrago','frammento','abisso','grido','nota','lacrima','baccello','inchiostro','ferraglia','gemma']);
function esFire(k,x,y,z,o){if(ESAUTO.has(k)&&SND.es)SND.es(k,x,z);const def=ES[k],m=get('x'+k,def.mk);m.position.set(x,y,z);m.rotation.set(0,0,0);m.scale.setScalar(def.sc||1);
 const s=Object.assign({k:'x'+k,type:k,def,m,x,y,z,vx:0,vy:0,vz:10,dmg:10,t:0,ex:def.ex?1:0,col:def.c},o);if(def.init)def.init(s);eshots.push(s);return s}
/* parabola verso un punto (tx,tz) nel riferimento del rover, in T secondi, con apice h */
function esLob(s,tx,tz,T,h){s.lob=1;s.x0=s.x;s.y0=s.y;s.z0=s.z;s.tx=clamp(tx,-XMAX,XMAX);s.tz=tz;s.T=T;s.h=h}
/* cerchio di pericolo all'arrivo: un po' prima che arrivi per gli altri colpi, sul punto d'arrivo per le parabole */
const esLand=()=>S>2?-Math.min(3.2,S*.5):0;
function esPick(spd){/* bersaglio: la corsia del rover adesso (niente previsioni: si schiva sempre cambiando corsia) */return R.x}
/* alone morbido di un colpo nemico: non e' una mesh, lo disegna SG come cometa (testa tonda + coda dalla velocita'); tl = quanto si allunga la coda */
function esHalo(g,c,k,sx,sy,sz,x,y,z,tl){const h=new THREE.Object3D();h.position.set(x||0,y||0,z||0);g.add(h);const C=new THREE.Color(c).multiplyScalar(k*.75*HDR),u=h.userData,m=Math.max(sx,sy);u.r=C.r;u.g=C.g;u.b=C.b;u.i=1;u.w=m*1.7;u.l=Math.max(0,sz-m)*1.2;u.tl=tl==null?1:tl;(g.userData.sgl||(g.userData.sgl=[])).push(h);return h}/* aloni dei colpi nemici a meta' intensita' */
/* parti luminose dei colpi: piu' tenui di GL, cosi' il bagliore resta un contorno e la forma si legge */
const GLE=c=>MC['e'+c]||(MC['e'+c]=new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(HG>1?.95:1)}));/* parti luminose dei colpi nemici: niente sovraesposizione, sotto la soglia del bloom */
function esRim(g,sc){if(!GEO.erim){GEO.erim=new THREE.TorusGeometry(.5,.13,4,14);GEO.erim.rotateX(Math.PI/2)}const r=new THREE.Mesh(GEO.erim,BLKM());r.scale.setScalar(sc);g.add(r);return r}
/* Arte dei colpi standard: mesh condivise, aloni SG e scie a budget limitato. */
const ESART={
 bullone:["core",16738076,16766570,0.51,1.05,15],
 tracciante:["dart",16758059,16774845,0.22,1.05,0],
 colata:["orb",16735512,16766044,0.72,1,5],
 zanna:["lance",5818879,15334911,0.32,1.12,3],
 fiocco:["sigil",8578303,16121855,0.82,0.4,4],
 scheggia:["dart",6737151,15990783,0.25,0.58,12],
 aurora:["curtain",5894091,14811135,1,1,0],
 seme:["petal",9098794,15269762,0.62,1,9],
 aculeo:["lance",16727212,16770728,0.18,0.62,0],
 bolla:["vesicle",10348591,15400851,0.68,1,5],
 linfa:["vesicle",12255026,16774053,0.51,1,7],
 masso:["vortex",16733720,16764498,1,1,12],
 lapillo:["orb",16737562,16773272,0.62,1,6],
 cenere:["eclipse",16747077,16768941,0.71,1,4],
 meteora:["core",16730140,16772481,1.22,1.25,5],
 gravita:["singularity",10494207,16753903,0.9,1,4],
 rifrazione:["prism",16743136,15925247,0.4,0.85,10],
 ombra:["eclipse",10494207,16747237,0.76,1,5],
 lamento:["wisp",16731355,16768250,0.57,0.95,0]
};
function esEnergyModel(k){
 const [style,col,hot,w,len]=ESART[k],g=new THREE.Group(),a=new THREE.Group(),b=new THREE.Group();g.add(a,b);
 const mesh=(geo,c,sx,sy,sz,x=0,y=0,z=0,p=a)=>P(geo,GLE(c),sx,sy,sz,x,y,z,p);
 const arc=(c,r,rx,ry,p=b)=>{const m=mesh('tor',c,r,r,r,0,0,0,p);m.rotation.set(rx,ry,0);return m};
 const dot=(c,s,x,y,z,p=a)=>mesh('ico',c,s,s,s,x,y,z,p);
 if(style==='curtain'){
  for(let i=0;i<5;i++){const x=(i-2)*.6,p=new THREE.Group();p.position.x=x;a.add(p);
   mesh('oct',i%2?0x35e08a:0x9e70ff,.63,1.76,.18,0,0,0,p);mesh('oct',hot,.22,1.55,.2,0,.02,.025,p);
   esHalo(g,i%2?0x35e08a:0x9e70ff,.25,.42,.55,.42,x,0,0,.3)}
  g.userData.h=new THREE.Object3D();g.add(g.userData.h);return g;
 }
 if(style==='dart'||style==='lance'||style==='prism'){
  mesh('oct',col,w,w,len,0,0,0);mesh('oct',hot,w*.45,w*.45,len*.92,0,0,.12*len);
  for(const s of[-1,1]){const m=mesh('oct',style==='prism'?(s>0?0x6eeaff:0xb26aff):col,w*.36,w*.3,len*.52,s*w*.62,0,-len*.2);m.rotation.y=s*.23}
  if(style==='lance')arc(hot,w*1.35,0,0);if(style==='prism')arc(0x9ff3ff,w*1.48,.65,.6);
 }else if(style==='sigil'){
  dot(hot,w*.32,0,0,0);arc(col,w*.8,0,0);
  for(let i=0;i<6;i++){const t=i*Math.PI/3,p=mesh('oct',i%2?col:hot,w*.23,w*.56,.12,Math.sin(t)*w*.36,Math.cos(t)*w*.36,0);p.rotation.z=-t}
 }else if(style==='wisp'){
  mesh('oct',hot,w*.52,w*.65,len*.58,0,.05,.08);
  for(const s of[-1,1]){const m=mesh('oct',col,w*.26,w*.48,len*.72,s*w*.28,-.04,-.15);m.rotation.y=s*.35}arc(col,w*1.05,.5,.75);
 }else{
  if(style==='singularity'||style==='eclipse'){P('ico',BLKM(),w*.67,w*.67,w*.67,0,0,0,a);dot(hot,w*.18,0,w*.16,w*.31)}
  else{dot(col,w*.78,0,0,0);dot(hot,w*.49,0,0,w*.18)}
  if(style==='core'||style==='vortex'||style==='singularity'||style==='eclipse'){
   arc(col,w*1.12,Math.PI*.42,.36);arc(hot,w*.92,-Math.PI*.31,.75);
   for(let i=0;i<3;i++){const t=i*Math.PI*2/3,p=mesh('oct',col,w*.19,w*.19,w*.43,Math.cos(t)*w*.48,Math.sin(t)*w*.48,0,b);p.rotation.z=t}
  }else if(style==='petal'||style==='vesicle'){
   for(let i=0;i<4;i++){const t=i*Math.PI/2,p=mesh('oct',i%2?hot:col,w*.26,w*.52,w*.23,Math.cos(t)*w*.35,Math.sin(t)*w*.35,0,b);p.rotation.z=t-Math.PI/2}
   arc(col,w*.97,.3,.45);
  }else{for(let i=0;i<3;i++){const t=i*Math.PI*2/3;dot(i===0?hot:col,w*.25,Math.cos(t)*w*.36,Math.sin(t)*w*.36,0,b)}arc(col,w*1.04,.7,.3)}
 }
 g.userData.a=a;g.userData.b=b;g.userData.h=esHalo(g,col,.32,Math.max(w,.24),Math.max(w,.24),Math.max(len,w),0,0,0,style==='dart'||style==='lance'?1.25:.75);
 return g;
}
function esEnergyAnim(k,s,dt){
 const [style,,,w,,speed]=ESART[k],u=s.m.userData;
 if(style==='curtain'){s.m.children[0].children.forEach((p,i)=>{p.scale.y=.8+.2*Math.sin(s.t*5+i*1.1);p.position.z=Math.sin(s.t*3+i*.9)*.13;p.position.y=Math.sin(s.t*4+i)*.06});return}
 u.a.rotation.z=s.t*speed*.42;u.b.rotation.z=-s.t*speed;u.b.rotation.y=Math.sin(s.t*3)*.65;
 u.a.scale.setScalar(1+.09*Math.sin(s.t*13));u.b.scale.setScalar(1+.1*Math.cos(s.t*11));
 if(style==='vortex'){u.a.rotation.x=s.t*8;u.b.rotation.x=-s.t*5}
 if(style==='wisp'){u.a.visible=Math.sin(s.t*9)>-.55;u.b.visible=u.a.visible;u.h.userData.vis=u.a;s.m.rotation.y=Math.cos(s.t*4.2+s.ph)*.6}
 if(k==='linfa'){const q=1+.18*Math.sin(s.t*18);s.m.scale.set(1/q,1/q,q);s.y=s.y0+Math.sin(s.t*7)*.12}
}
function esEnergyTrail(k,s,dt){
 const [style,col,hot,w]=ESART[k],heavy=style==='core'||style==='orb'||style==='vortex'||style==='eclipse'||style==='singularity';
 if(Math.random()>=dt*esRate(heavy?17:12))return;
 const ph=s.t*13,side=Math.sin(ph)*Math.min(.35,w*.38);
 SG.add({x:s.x+side,y:s.y+Math.cos(ph)*Math.min(.25,w*.28),z:s.z-.14,vx:-side*1.3,vy:style==='vortex'?.6:0,vz:-.7,life:heavy?.38:.23,s0:heavy?.1:.065,s1:0,c:CC(Math.sin(ph)>0?col:hot),scroll:0});
}
function esEnergyImpact(s){
 const art=ESART[s.type];if(!art)return;const [style,col,hot,w]=art,y=s.lob?.24:.8,z=s.lob?s.z:0;
 fx.ring(s.x,s.lob?.06:.12,z,col,Math.max(.55,w*1.35),.25);sgSpark(s.x,y,z,hot,style==='core'||style==='vortex'?9:5,3.8);
}
const ES={
 /* FERROX ------------------------------------------------------------------ */
 bullone:{sc:1.35,n:'Nucleo a induzione',d:'Plasma compresso da anelli magnetici: colpisce forte e spinge il rover fuori corsia.',c:0xff6a00,
  mk(){return esEnergyModel('bullone')},
  init(s){s.m.rotation.y=Math.atan2(s.vx,s.vz)},
  an(s,dt){esEnergyAnim('bullone',s,dt)},
  tr(s,dt){esEnergyTrail('bullone',s,dt)},
  fire(e,mx,my,mz,d){const[vx,vz]=esAim(mx,mz,esPick(),11.5);esFire('bullone',mx,my,mz,{vx,vz,dmg:d.dmg*.8});eFlash(mx,my,mz,0xff9a2f,1,.12);fx.smoke(mx,my,mz,0x4a4d55,3,.5);sgSpark(mx,my,mz,0xffb000,6,4);SND.es('bullone',mx,mz)},
  hit(s,ok){eFlash(s.x,.8,0,0xffb000,1.5,.14);sgSpark(s.x,.8,0,0xffe23a,12,6);fx.debris(s.x,.8,0,[0x2b2522,0x3b302b],5,4,.1);SND.es('h_metal',s.x,0);if(ok)esKnock(s.x,1.1)}},
 tracciante:{sc:1.2,n:'Impulso ionico',d:'Il radar aggancia la corsia, poi spara tre impulsi ionici. L’EMP inceppa l’arma.',c:0xffe23a,
  mk(){return esEnergyModel('tracciante')},
  an(s,dt){esEnergyAnim('tracciante',s,dt)},
  init(s){s.m.rotation.y=Math.atan2(s.vx,s.vz)},
  tr(s,dt){esEnergyTrail('tracciante',s,dt)},
  fire(e,mx,my,mz,d){esLaser(e,mx,my,mz,.5,0xff2a2a,tx=>{for(let i=0;i<3;i++)esQ(i*.085,()=>{if(e.dead)return;const ox=e.x+Math.sin(e.yaw)*(e.r.mz||.6),oz=e.z+Math.cos(e.yaw)*(e.r.mz||.6),[vx,vz]=esAim(ox,oz,tx,19);
    esFire('tracciante',ox,my,oz,{vx,vz,dmg:d.dmg*.3});eFlash(ox,my,oz,0xffe23a,.6,.06);e.rc.v+=4;SND.es('tracciante',ox,oz)})});SND.es('lock',mx,mz)},
  hit(s,ok){eFlash(s.x,.8,0,0xffe23a,1.2,.1);sgSpark(s.x,.8,0,0xffffff,6,5);if(ok)stApply('emp',1.5);SND.es('h_zap',s.x,0)}},
 colata:{n:'Sole di forgia',d:'Una sfera di plasma lanciata ad arco: all’impatto lascia una pozza di lava.',c:0xff6a00,lobT:1,ex:1,
  mk(){return esEnergyModel('colata')},
  an(s,dt){esEnergyAnim('colata',s,dt)},
  tr(s,dt){esEnergyTrail('colata',s,dt)},
  fire(e,mx,my,mz,d){const s=esFire('colata',e.x,my,e.z+.3,{dmg:d.dmg});esLob(s,esPick(),esLand(),1.15,2.2);eFlash(e.x,my,e.z+.3,0xff6a00,.9,.12);sgSpark(e.x,my,e.z+.3,0xffb000,8,4);SND.es('colata',e.x,e.z)},
  land(s,hit){explode(s.x,.4,s.z,0xff6a00,.55);fx.debris(s.x,.3,s.z,[0x2a1a17,0xff6a00],8,5,.12);SND.es('h_splash',s.x,s.z);if(hit)stApply('fuoco',2,{dps:s.dmg*.22});esZone('lava',s.x,s.z,.9,2.8,s.dmg)}},
 /* NIVALIS ----------------------------------------------------------------- */
 zanna:{sc:1.25,n:'Lancia crioplasmatica',d:'Una lama di luce gelida velocissima: congela i cingoli e ostacola lo sterzo.',c:0x9ff3ff,
  mk(){return esEnergyModel('zanna')},
  init(s){s.m.rotation.y=Math.atan2(s.vx,s.vz)},
  an(s,dt){esEnergyAnim('zanna',s,dt)},
  tr(s,dt){esEnergyTrail('zanna',s,dt)},
  fire(e,mx,my,mz,d){const[vx,vz]=esAim(mx,mz,esPick(),14.5);esFire('zanna',mx,my,mz,{vx,vz,dmg:d.dmg*.75});eFlash(mx,my,mz,0x9ff3ff,.8,.1);sgSpark(mx,my,mz,0xffffff,6,3);SND.es('zanna',mx,mz)},
  hit(s,ok){eFlash(s.x,.8,0,0xdff6ff,1.6,.15);fx.debris(s.x,.8,0,[0xdff6ff,0x9ff3ff,0xffffff],9,5,.1);SND.es('h_ice',s.x,0);if(ok)stApply('gelo',1.6)}},
 fiocco:{n:'Sigillo frattale',d:'Un sigillo di brina si divide in tre schegge: congela l’arma e ne rallenta il fuoco.',c:0xdff6ff,
  mk(){return esEnergyModel('fiocco')},
  an(s,dt){esEnergyAnim('fiocco',s,dt)},
  tr(s,dt){esEnergyTrail('fiocco',s,dt)},
  mv(s,dt){if(!s.sp&&s.z>-12.5){s.sp=1;s.dead=1;const b=Math.atan2(R.x-s.x,-s.z);for(const k of[-1,0,1]){const a=b+k*.3;esFire('scheggia',s.x,s.y,s.z,{vx:Math.sin(a)*12,vz:Math.cos(a)*12,dmg:s.dmg})}
    eFlash(s.x,s.y,s.z,0xffffff,1.1,.12);sgSpark(s.x,s.y,s.z,0x9ff3ff,10,5,{scroll:0});SND.es('split',s.x,s.z)}},
  fire(e,mx,my,mz,d){const[vx,vz]=esAim(mx,mz,esPick(),8.5);esFire('fiocco',mx,my,mz,{vx,vz,dmg:d.dmg*.42});eFlash(mx,my,mz,0xdff6ff,.8,.1);SND.es('fiocco',mx,mz)},
  hit(s,ok){eFlash(s.x,.8,0,0xffffff,1.4,.12);fx.debris(s.x,.8,0,[0xffffff,0x9ff3ff],6,4,.08);SND.es('h_ice',s.x,0);if(ok)stApply('gelarma',1.8)}},
 scheggia:{sc:1.2,n:'Frammento crioplasmatico',c:0x9ff3ff,child:1,
  mk(){return esEnergyModel('scheggia')},
  init(s){s.m.rotation.y=Math.atan2(s.vx,s.vz)},
  an(s,dt){esEnergyAnim('scheggia',s,dt)},
  tr(s,dt){esEnergyTrail('scheggia',s,dt)},
  hit(s,ok){ES.fiocco.hit(s,ok)}},
 aurora:{n:'Cortina d’aurora',d:'Una tenda di luce larga due corsie che avanza ondeggiando: chi la attraversa resta abbagliato.',c:0x9ff3ff,hw:1.3,
  mk(){return esEnergyModel('aurora')},
  an(s,dt){esEnergyAnim('aurora',s,dt)},
  tr(s,dt){esEnergyTrail('aurora',s,dt)},
  rg(s){for(const o of[-.85,0,.85])ring(s.x+o,s.z,.36*(1+.12*Math.sin(T*16)),0xff2a2a)},
  fire(e,mx,my,mz,d){/* centrata sul confine tra la corsia del rover e una vicina: una delle due corsie libere e' sempre a portata */
   const li=LANES.reduce((b,v,i)=>Math.abs(v-R.x)<Math.abs(LANES[b]-R.x)?i:b,0),o=li===0?1:li===4?-1:Math.random()<.5?1:-1,x=(LANES[li]+LANES[li+o])/2;
   esFire('aurora',e.x,.95,e.z+.5,{vx:(x-e.x)/Math.max(1.5,-e.z/6.5),vz:6.5,dmg:d.dmg*.6,lx:x});eFlash(e.x,my,e.z,0x9ff3ff,1.1,.2);SND.es('aurora',e.x,e.z)},
  mv(s){if(Math.abs(s.x-s.lx)<.08){s.x=s.lx;s.vx=0}},
  hit(s,ok){eFlash(R.x,.9,0,0xffffff,1.5,.18);sgSpark(R.x,.9,0,0x7dffb0,10,4);SND.es('h_glare',R.x,0);if(ok)stApply('abbaglio',1.3)}},
 /* VIRIDIA ----------------------------------------------------------------- */
 seme:{n:'Spora pulsante',d:'Una spora di bioenergia avanza a balzi e libera veleno all’impatto.',c:0x8ad62a,hy:1.3,
  mk(){return esEnergyModel('seme')},
  init(s){s.vy=4.5;s.y=.8},
  mv(s,dt){s.vy-=19*dt;s.y+=s.vy*dt;if(s.y<.24&&s.vy<0){s.y=.24;s.vy=Math.max(2.6,-s.vy*.66);fx.smoke(s.x,.1,s.z,PL.dust,2,.3,{scroll:1});SG.add({x:s.x,y:.1,z:s.z,vx:0,vy:0,vz:0,life:.2,s0:.3,s1:0,c:CC(0x8ad62a),scroll:1});SND.es('bounce',s.x,s.z)}},
  an(s,dt){esEnergyAnim('seme',s,dt)},
  tr(s,dt){esEnergyTrail('seme',s,dt)},
  fire(e,mx,my,mz,d){const[vx,vz]=esAim(mx,mz,esPick(),8.5);esFire('seme',mx,my,mz,{vx,vz,dmg:d.dmg*.7});eFlash(mx,my,mz,0x8ad62a,.8,.12);fx.smoke(mx,my,mz,0x4a6a30,2,.4);SND.es('seme',mx,mz)},
  hit(s,ok){for(let i=0;i<14;i++)SG.add({x:s.x,y:s.y,z:0,vx:rnd(-3,3),vy:rnd(.5,3),vz:rnd(-3,3),drag:2,life:rnd(.5,.9),s0:.05,s1:.14,ease:E.bell,c:CC(Math.random()<.5?0x8ad62a:0xd8ff3c),scroll:0});eFlash(s.x,s.y,0,0x8ad62a,1.5,.16);SND.es('h_spore',s.x,0);if(ok)stApply('veleno',3,{dps:s.dmg*.17})}},
 aculeo:{sc:1.2,n:'Dardi di bioluce',d:'Cinque dardi di bioluce a ventaglio stretto lasciano spine energetiche che continuano a pungere.',c:0xff3cac,hw:.5,
  mk(){return esEnergyModel('aculeo')},
  an(s,dt){esEnergyAnim('aculeo',s,dt)},
  init(s){s.m.rotation.y=Math.atan2(s.vx,s.vz)},
  tr(s,dt){esEnergyTrail('aculeo',s,dt)},
  fire(e,mx,my,mz,d){const tx=esPick();for(let i=0;i<5;i++)esQ(i*.07,()=>{if(e.dead)return;const ox=e.x+Math.sin(e.yaw)*.5,oz=e.z+Math.cos(e.yaw)*.5,[vx,vz]=esAim(ox,oz,tx+rnd(-.55,.55),15.5);esFire('aculeo',ox,my,oz,{vx,vz,dmg:d.dmg*.2});e.rc.v+=2;sgSpark(ox,my,oz,0xff3cac,2,3);if(i%2===0)SND.es('aculeo',ox,oz)})},
  hit(s,ok){sgSpark(s.x,.8,0,0xff3cac,5,4);eFlash(s.x,.8,0,0xff3cac,.8,.08);SND.es('h_prick',s.x,0);if(ok)stApply('spine',2.2,{dps:s.dmg*.12})}},
 bolla:{n:'Vescica di bioenergia',d:'Una vescica di energia corrosiva lanciata ad arco lascia una pozza che corrode le munizioni.',c:0xd8ff3c,lobT:1,ex:1,
  mk(){return esEnergyModel('bolla')},
  an(s,dt){esEnergyAnim('bolla',s,dt)},
  tr(s,dt){esEnergyTrail('bolla',s,dt)},
  fire(e,mx,my,mz,d){const s=esFire('bolla',e.x,my,e.z+.3,{dmg:d.dmg*.8});esLob(s,esPick(),esLand(),1.2,2);eFlash(e.x,my,e.z+.3,0xd8ff3c,.8,.12);SND.es('bolla',e.x,e.z)},
  land(s,hit){eFlash(s.x,.3,s.z,0xd8ff3c,2.2,.2);for(let i=0;i<16;i++)SG.add({x:s.x,y:.3,z:s.z,vx:rnd(-3.5,3.5),vy:rnd(1,4),vz:rnd(-3,3),g:12,life:rnd(.4,.7),s0:.1,s1:.03,c:CC(Math.random()<.6?0xd8ff3c:0x8ad62a),scroll:1});SND.es('h_acid',s.x,s.z);if(hit)stApply('acido',1.6,{ammo:6});esZone('acido',s.x,s.z,.9,3,s.dmg)}},
 linfa:{n:'Impulsi di linfa',d:'Tre impulsi di linfa bioenergetica a ventaglio incollano i cingoli e ostacolano lo sterzo.',c:0xd8ff3c,
  mk(){return esEnergyModel('linfa')},
  an(s,dt){esEnergyAnim('linfa',s,dt)},
  init(s){s.y0=s.y;s.m.rotation.y=Math.atan2(s.vx,s.vz)},
  tr(s,dt){esEnergyTrail('linfa',s,dt)},
  fire(e,mx,my,mz,d){for(const k of[-1,0,1]){const a=Math.atan2(esPick()-mx,-mz)+k*.2;esFire('linfa',mx,my,mz,{vx:Math.sin(a)*9,vz:Math.cos(a)*9,dmg:d.dmg*.7})}eFlash(mx,my,mz,0xd8ff3c,.8,.12);sgSpark(mx,my,mz,0xd8ff3c,6,4);SND.bx('spit',mx,mz)},
  hit(s,ok){eFlash(s.x,.8,0,0xd8ff3c,1.4,.14);for(let i=0;i<10;i++)SG.add({x:s.x,y:.8,z:0,vx:rnd(-2.5,2.5),vy:rnd(1,3),vz:rnd(-2,2),g:12,life:.5,s0:.09,s1:.03,c:CC(0xd8ff3c),scroll:0});SND.es('h_goo',s.x,0);if(ok)stApply('visco',1.5)}},
 /* PYROS ------------------------------------------------------------------- */
 masso:{n:'Vortice magmatico',d:'Un vortice di plasma ardente avanza al suolo: travolge e spinge il rover.',c:0xff6a00,hy:1.6,
  mk(){return esEnergyModel('masso')},
  init(s){s.y=.45},
  an(s,dt){esEnergyAnim('masso',s,dt)},
  tr(s,dt){esEnergyTrail('masso',s,dt)},
  fire(e,mx,my,mz,d){const[vx,vz]=esAim(e.x,e.z+.6,esPick(),7.6);esFire('masso',e.x,.45,e.z+.6,{vx,vz,dmg:d.dmg*.85});fx.smoke(e.x,.2,e.z+.6,0x4a3a3a,4,.6);shake(.04);SND.es('masso',e.x,e.z)},
  hit(s,ok){explode(s.x,.5,0,0xff6a00,.5);fx.debris(s.x,.5,0,[0x2a1a17,0x4a3a3a,0xff6a00],10,6,.16);shake(.18);if(ok)esKnock(s.x,1.5)}},
 lapillo:{n:'Goccia solare',d:'Una goccia di plasma incandescente ricade sulla corsia del rover e incendia chi resta sotto.',c:0xff6a00,lobT:1,
  mk(){return esEnergyModel('lapillo')},
  an(s,dt){esEnergyAnim('lapillo',s,dt)},
  tr(s,dt){esEnergyTrail('lapillo',s,dt)},
  fire(e,mx,my,mz,d){const s=esFire('lapillo',mx,my,mz,{dmg:d.dmg*.65});esLob(s,esPick(),0,1.15,4.6);eFlash(mx,my,mz,0xff6a00,1.1,.15);for(let i=0;i<8;i++)SG.add({x:mx,y:my,z:mz,vx:rnd(-1,1),vy:rnd(4,7),vz:rnd(-1,1),g:12,life:.6,s0:.1,s1:0,c:CC(0xffb000),scroll:1});fx.smoke(mx,my,mz,0x3a3030,3,.6);SND.es('lapillo',mx,mz)},
  land(s,hit){fx.fire(s.x,.3,s.z,.7);eFlash(s.x,.3,s.z,0xff6a00,2,.2);sgSpark(s.x,.3,s.z,0xffb000,10,5);fx.decal(s.x,s.z,.7,2.5);SND.es('h_lava',s.x,s.z);if(hit)stApply('fuoco',2.2,{dps:s.dmg*.16})}},
 cenere:{n:'Eclissi di cenere',d:'Un vortice di cenere ardente lanciato ad arco: la nube toglie la vista e scotta.',c:0xc8b8a8,lobT:1,ex:1,
  mk(){return esEnergyModel('cenere')},
  an(s,dt){esEnergyAnim('cenere',s,dt)},
  tr(s,dt){esEnergyTrail('cenere',s,dt)},
  fire(e,mx,my,mz,d){const s=esFire('cenere',e.x,my,e.z+.3,{dmg:d.dmg*.55});esLob(s,esPick(),esLand(),1.2,2);fx.smoke(e.x,my,e.z+.3,0x6a5a50,3,.5);SND.es('cenere',e.x,e.z)},
  land(s,hit){eFlash(s.x,.4,s.z,0xff6a00,1.6,.16);fx.smoke(s.x,.4,s.z,0x5a4a40,8,1.2,{scroll:1});SND.es('h_ash',s.x,s.z);if(hit)stApply('cenere',1.8);esZone('cenere',s.x,s.z,1.1,3,s.dmg)}},
 meteora:{n:'Supernova magmatica',d:'Il golem scaglia un nucleo solare instabile: all’impatto genera un’onda d’urto larga quasi tre corsie e fuoco a terra.',c:0xff6a00,lobT:1,ex:1,
  mk(){return esEnergyModel('meteora')},
  an(s,dt){esEnergyAnim('meteora',s,dt)},
  tr(s,dt){esEnergyTrail('meteora',s,dt)},
  fire(e,mx,my,mz,d){const s=esFire('meteora',e.x,my,e.z+.7,{dmg:d.dmg});esLob(s,esPick(),0,1.35,3.4);eFlash(e.x,my,e.z+.7,0xff9a2f,1.2,.15);fx.smoke(e.x,my,e.z+.7,0x4a4d55,4,.6);SND.es('meteora',e.x,e.z)},
  hw:1.35,
  land(s,hit){explode(s.x,.5,s.z,0xff6a00,1.1);fx.ring(s.x,.08,s.z,0xff6a00,2.8,.4);fx.ring(s.x,.08,s.z,0xffb000,1.8,.3);fx.debris(s.x,.4,s.z,[0x2a1a17,0x4a3a3a,0xff6a00],14,7,.18);fx.decal(s.x,s.z,1.5,4);shake(.4);SND.es('h_quake',s.x,s.z);if(hit)stApply('fuoco',2.2,{dps:s.dmg*.18});esZone('lava',s.x,s.z,.75,1.9,s.dmg*.7)}},
 /* UMBRA ------------------------------------------------------------------- */
 gravita:{n:'Singolarità gravitazionale',d:'Una sfera di vuoto lenta che segue il rover e lo attira verso di sé: se tocca, cala il buio.',c:0xa020ff,hw:.75,
  mk(){return esEnergyModel('gravita')},
  an(s,dt){esEnergyAnim('gravita',s,dt)},
  mv(s,dt){s.vx=damp(s.vx,clamp((R.x-s.x)*1.4,-1.3,1.3),3,dt);
   if(!dying&&s.z>-8.5&&s.z<.5){const dx=s.x-R.x;if(Math.abs(dx)>.15&&Math.abs(dx)<3.6){const p=Math.sign(dx)*1.5*dt*(1-Math.abs(dx)/4);R.tx=clamp(R.tx+p,-XMAX,XMAX);if(dragId!=null)srx+=p}}},
  tr(s,dt){esEnergyTrail('gravita',s,dt)},
  fire(e,mx,my,mz,d){esFire('gravita',mx,my,mz,{vx:0,vz:5.6,dmg:d.dmg*.75});fx.portal(mx,my,mz,0xa020ff,.4);SND.es('gravita',mx,mz)},
  hit(s,ok){eFlash(s.x,.8,0,0xa020ff,1.4,.18);fx.portal(s.x,.9,0,0xa020ff,.35);SND.es('h_void',s.x,0);if(ok)stApply('buio',1.8)}},
 rifrazione:{sc:1.2,n:'Impulso prismatico',d:'Un impulso di luce rifratta rimbalza sul bordo della pista e torna verso il rover da un’angolazione inattesa.',c:0xff7ae0,
  mk(){return esEnergyModel('rifrazione')},
  init(s){s.m.rotation.y=Math.atan2(s.vx,s.vz)},
  an(s,dt){esEnergyAnim('rifrazione',s,dt)},
  mv(s){const W=XMAX+.35;if(s.b<2&&Math.abs(s.x)>W){s.x=Math.sign(s.x)*W*2-s.x;s.vx=-s.vx;s.b=(s.b||0)+1;s.m.rotation.y=Math.atan2(s.vx,s.vz);eFlash(s.x,s.y,s.z,0xffffff,.9,.1);sgSpark(s.x,s.y,s.z,0xff7ae0,6,4,{scroll:0});SND.es('ricochet',s.x,s.z)}},
  tr(s,dt){esEnergyTrail('rifrazione',s,dt)},
  fire(e,mx,my,mz,d){/* mira al riflesso del rover nel bordo piu' vicino: dopo il rimbalzo arriva sulla sua corsia */
   const W=XMAX+.35,sd=R.x===0?(Math.random()<.5?-1:1):Math.sign(R.x),xm=sd*W*2-esPick(),[vx,vz]=esAim(mx,mz,xm,12);esFire('rifrazione',mx,my,mz,{vx,vz,dmg:d.dmg*.65,b:0});eFlash(mx,my,mz,0xff7ae0,.8,.12);SND.es('rifrazione',mx,mz)},
  hit(s,ok){eFlash(s.x,.8,0,0xffffff,1.6,.14);fx.debris(s.x,.8,0,[0xff7ae0,0xffffff,0x9ff3ff],7,5,.08);SND.es('h_crystal',s.x,0);if(ok)stApply('abbaglio',1.1)}},
 ombra:{n:'Nodo del vuoto',d:'Un nodo di energia oscura sganciato dall’alto apre una crepa nel vuoto che risucchia energia dalle armi.',c:0xa020ff,lobT:1,ex:1,
  mk(){return esEnergyModel('ombra')},
  an(s,dt){esEnergyAnim('ombra',s,dt)},
  tr(s,dt){esEnergyTrail('ombra',s,dt)},
  fire(e,mx,my,mz,d){const s=esFire('ombra',e.x,my,e.z+.3,{dmg:d.dmg*.7});esLob(s,esPick(),esLand(),1.2,1.8);fx.portal(e.x,my,e.z+.3,0xa020ff,.3);SND.es('ombra',e.x,e.z)},
  land(s,hit){eFlash(s.x,.3,s.z,0xa020ff,2,.2);fx.portal(s.x,.4,s.z,0xa020ff,.5);SND.es('h_void',s.x,s.z);if(hit)stApply('risucchio',1.6,{ammo:5});esZone('vuoto',s.x,s.z,.95,2.8,s.dmg)}},
 lamento:{n:'Lamento spettrale',d:'Un’anima che avanza serpeggiando e svanisce a tratti: chi viene toccato si intorpidisce.',c:0xff7ae0,
  mk(){return esEnergyModel('lamento')},
  init(s){s.x0=s.x;s.ph=rnd(0,6.28)},
  mv(s,dt){s.x0+=s.vx*dt;s.x=s.x0+Math.sin(s.t*4.2+s.ph)*.95;s.y=s.y0+Math.sin(s.t*6)*.1},
  an(s,dt){esEnergyAnim('lamento',s,dt)},
  tr(s,dt){esEnergyTrail('lamento',s,dt)},
  fire(e,mx,my,mz,d){const[vx,vz]=esAim(mx,mz,esPick(),8.8);esFire('lamento',mx,my,mz,{vx,vz,dmg:d.dmg*.7,y0:my});fx.portal(mx,my,mz,0xff00d8,.3);SND.es('lamento',mx,mz)},
  hit(s,ok){eFlash(s.x,.8,0,0xff7ae0,1.8,.18);fx.portal(s.x,.9,0,0xff00d8,.3);SND.es('h_ghost',s.x,0);if(ok)stApply('torpore',1.6)}},
 /* BOSS (raffiche: vel. e danno li decide l'attacco) ------------------------- */
 pungiglione:{sc:1.15,n:'Pungiglione',d:'Raffiche di pungiglioni avvelenati.',c:0xffb000,
  mk(){const g=new THREE.Group();P('cone',GLE(0xffb000),.17,.42,.17,0,0,.12,g).rotation.x=Math.PI/2;P('cyl',MS(0x2b2522),.15,.36,.15,0,0,-.2,g).rotation.x=Math.PI/2;P('sph',GLE(0x8ad62a),.13,.13,.13,0,0,.36,g);g.userData.h=esHalo(g,0xff6a00,.3,.3,.3,.75,0,0,0);return g},
  init(s){s.m.rotation.y=Math.atan2(s.vx,s.vz)},
  tr(s,dt){if(Math.random()<dt*esRate(10))SG.add({x:s.x,y:s.y-.05,z:s.z-.2,vx:0,vy:0,vz:0,g:8,life:.35,s0:.05,s1:0,c:CC(0x8ad62a),scroll:0})},
  hit(s,ok){eFlash(s.x,.8,0,0xffb000,1.3,.12);sgSpark(s.x,.8,0,0x8ad62a,6,4);SND.es('h_prick',s.x,0);if(ok)stApply('veleno',2.6,{dps:s.dmg*.14})}},
 grandine:{n:'Grandine',d:'Raffiche di chicchi di ghiaccio grossi come pugni.',c:0x9ff3ff,
  mk(){const g=new THREE.Group();P('oct',MS(0x9fc8e8),.38,.32,.38,0,0,0,g);P('ico',GLE(0xffffff),.18,.18,.18,.08,.08,.08,g);esRim(g,.5);g.userData.h=esHalo(g,0x9ff3ff,.3,.55,.55,.55,0,0,0);return g},
  an(s,dt){s.m.rotation.x+=dt*7;s.m.rotation.y+=dt*5},
  tr(s,dt){if(Math.random()<dt*esRate(10))sgGlow(s.x,s.y,s.z-.2,0xdff6ff,.07,.18,{scroll:0})},
  hit(s,ok){ES.zanna.hit(s,ok)}},
 sporamadre:{n:'Spora madre',d:'Raffiche di spore acide che corrodono le munizioni.',c:0xff3cac,
  mk(){const g=new THREE.Group();P('sph',GLE(0xff3cac),.34,.34,.34,0,0,0,g);for(let i=0;i<4;i++){const a=i*1.57;P('sph',GLE(0xd8ff3c),.1,.1,.1,Math.sin(a)*.15,Math.cos(a)*.15,.1,g)}esRim(g,.52);g.userData.h=esHalo(g,0xff3cac,.3,.55,.55,.55,0,0,0);return g},
  an(s,dt){const k=1+.1*Math.sin(s.t*12);s.m.scale.setScalar(k);s.m.rotation.z+=dt*3},
  tr(s,dt){if(Math.random()<dt*esRate(10))SG.add({x:s.x,y:s.y,z:s.z-.2,vx:0,vy:.4,vz:0,life:.4,s0:.04,s1:.1,ease:E.bell,c:CC(0xd8ff3c),scroll:0})},
  hit(s,ok){eFlash(s.x,.8,0,0xff3cac,1.4,.14);for(let i=0;i<8;i++)SG.add({x:s.x,y:.8,z:0,vx:rnd(-2,2),vy:rnd(1,3),vz:rnd(-2,2),drag:2,life:.6,s0:.05,s1:.12,ease:E.bell,c:CC(0xd8ff3c),scroll:0});SND.es('h_acid',s.x,0);if(ok)stApply('acido',1.4,{ammo:3})}},
 fuocodrago:{n:'Palla di fuoco',d:'Raffiche di palle di fuoco che esplodono e incendiano.',c:0xff6a00,ex:1,
  mk(){const g=new THREE.Group();P('sph',GLE(0xfff07a),.3,.3,.3,0,0,0,g);P('ico',GLE(0xff6a00),.46,.46,.46,0,0,-.05,g);esRim(g,.6);g.userData.h=esHalo(g,0xff6a00,.4,.8,.8,1,0,0,-.1);return g},
  an(s,dt){s.m.rotation.x+=dt*8;s.m.rotation.z+=dt*6},
  tr(s,dt){if(Math.random()<dt*esRate(10))fx.fire(s.x,s.y,s.z-.2,.32);if(Math.random()<dt*esRate(8))fx.smoke(s.x,s.y,s.z-.3,0x3a3030,1,.3,{vy:.5,life:.5,scroll:0})},
  hit(s,ok){if(ok)stApply('fuoco',1.8,{dps:s.dmg*.16})}},
 frammento:{sc:1.2,n:'Frammento del vuoto',d:'Raffiche di schegge del vuoto che inseguono il rover e spengono la vista.',c:0xff00d8,
  mk(){const g=new THREE.Group();P('oct',MS(0x2a0a5a),.26,.26,.52,0,0,0,g);P('oct',GLE(0xff00d8),.11,.11,.58,0,0,0,g);g.userData.h=esHalo(g,0xa020ff,.3,.38,.38,.8,0,0,0);return g},
  init(s){s.m.rotation.y=Math.atan2(s.vx,s.vz)},
  mv(s,dt){if(s.z<-4)s.vx=damp(s.vx,clamp((R.x-s.x)*1.2,-2.2,2.2),1.2,dt);s.m.rotation.y=Math.atan2(s.vx,s.vz)},
  an(s,dt){s.m.rotation.z+=dt*9},
  tr(s,dt){if(Math.random()<dt*esRate(10))sgGlow(s.x,s.y,s.z-.3,0xa020ff,.08,.2,{scroll:0})},
  hit(s,ok){ES.gravita.hit(s,ok)}},
 /* boss dell'Ascesa (giro 5): sfera rosso scuro che pulsa tra rosso e nero; un guscio nero si apre e si chiude sul nucleo, un anello gira orizzontale */
 abisso:{sc:1.15,n:'Sfera dell’abisso',d:'Sfere rosso scuro che pulsano tra rosso e nero, lanciate dal boss asceso: tolgono la vista per un attimo.',c:0xb0001a,
  mk(){const g=new THREE.Group();P('sph',GLE(0xb0001a),.34,.34,.34,0,0,0,g);P('sph',GLE(0xff3048),.12,.12,.12,0,.02,.12,g);
   g.userData.bk=P('sph',BLKM(),.4,.4,.4,0,0,0,g);const rg=P('tor',GLE(0x7a0010),.72,.72,1.4,0,0,0,g);rg.rotation.x=Math.PI/2;g.userData.rg=rg;esRim(g,.5);
   g.userData.h=esHalo(g,0xb0001a,.7,.62,.62,.62,0,0,0,.8);return g},
  init(s){s.ph=rnd(0,6.28)},
  mv(s,dt){if(s.y>1.1)s.y=damp(s.y,.9,1.1,dt);if(s.vz<0&&s.z<-34)s.dead=1},
  an(s,dt){const u=s.m.userData,p=.5+.5*Math.sin(s.t*11+s.ph);u.bk.scale.setScalar(.2+.26*(1-p));u.bk.visible=p<.85;u.h.userData.i=.2+1.05*p*p;u.rg.rotation.z+=dt*7;u.rg.scale.setScalar(.72*(1+.12*p))},
  tr(s,dt){if(Math.random()<dt*esRate(14))SG.add({x:s.x+rnd(-.08,.08),y:s.y+rnd(-.08,.08),z:s.z-.25,vx:0,vy:.2,vz:-.4,life:.4,s0:.07,s1:0,c:CC(0xb0001a),k:.9,scroll:0});if(Math.random()<dt*esRate(7))fx.smoke(s.x,s.y,s.z-.2,0x140006,1,.22,{vy:.3,life:.45,scroll:0})},
  hit(s,ok){eFlash(s.x,.8,0,0xb0001a,1.6,.16);sgSpark(s.x,.8,0,0xb0001a,7,4);fx.smoke(s.x,.8,0,0x140006,2,.4,{scroll:0});SND.es('h_void',s.x,0);if(ok)stApply('buio',1.2)}},
 /* Drago Scuoiato: fiammella pallida dell'urlo, ha due buchi scuri come occhi; le onde arrivano in fila lasciando libera una corsia */
 grido:{sc:1.1,n:'Eco dell’urlo',d:'L’urlo del Drago Scuoiato prende forma: file di fiammelle pallide con due buchi al posto degli occhi. Ogni onda lascia libera una sola corsia. Chi viene toccato prende fuoco.',c:0xfff07a,
  mk(){const g=new THREE.Group(),c=new THREE.Group();g.add(c);P('sph',GLE(0xfff07a),.42,.56,.28,0,.04,0,c);P('cone',GLE(0xff9a2f),.3,.4,.2,0,.38,0,c);for(const sd of[-1,1])P('sph',MS(0x0a0605),.1,.13,.06,sd*.09,.1,.14,c);P('sph',MS(0x0a0605),.08,.12,.06,0,-.1,.14,c);
   esRim(g,.5);g.userData.c=c;g.userData.h=esHalo(g,0xfff07a,.32,.56,.56,.56,0,0,0,.6);return g},
  mv(s,dt){if(s.y>.95)s.y=damp(s.y,.9,1.4,dt)},
  an(s,dt){const c=s.m.userData.c,k=1+.12*Math.sin(s.t*22+s.x);c.scale.set(1/k,k,1);c.rotation.z=Math.sin(s.t*11+s.x)*.15},
  tr(s,dt){if(Math.random()<dt*esRate(7))fx.smoke(s.x,s.y+.3,s.z-.2,0x2a1a1a,1,.35,{vy:.8,life:.6,scroll:0})},
  hit(s,ok){eFlash(s.x,.8,0,0xfff07a,1.4,.14);sgSpark(s.x,.8,0,0xff9a2f,6,4);SND.es('h_ghost',s.x,0);if(ok)stApply('fuoco',2,{dps:s.dmg*.06})}},
 /* Vespera: stellina a quattro punte della ninna nanna; ogni arco ondeggia tutto insieme (s.bx centro, s.sw ampiezza, s.ph fase) e il varco si sposta con lui */
 nota:{sc:1,hw:.5,n:'Nota della ninna nanna',d:'Archi di stelline pallide che ondeggiano piano, tutte insieme, con un varco che si sposta. Chi viene toccato si sente intorpidito.',c:0xd8fff0,
  mk(){const g=new THREE.Group(),c=new THREE.Group();g.add(c);P('box',GLE(0xfff4e0),.5,.07,.05,0,0,0,c);P('box',GLE(0xfff4e0),.07,.5,.05,0,0,0,c);P('box',GLE(0xbff8e8),.26,.05,.04,0,0,0,c).rotation.z=.785;P('box',GLE(0xbff8e8),.26,.05,.04,0,0,0,c).rotation.z=-.785;P('sph',GLE(0xffffff),.14,.14,.14,0,0,0,c);
   g.userData.c=c;g.userData.h=esHalo(g,0xd8fff0,.3,.55,.55,.55,0,0,0,.3);return g},
  init(s){s.bx=s.x;s.ph=0;s.sw=0},
  mv(s,dt){if(s.y>1)s.y=damp(s.y,.9,1.3,dt);s.x=s.bx+Math.sin(s.t*1.7+s.ph)*s.sw},
  an(s,dt){const c=s.m.userData.c;c.rotation.z+=dt*1.5;c.scale.setScalar(1+.15*Math.sin(s.t*9+s.ph))},
  tr(s,dt){if(Math.random()<dt*esRate(6))SG.add({x:s.x,y:s.y,z:s.z-.2,vx:0,vy:.3,vz:-.3,life:.5,s0:.06,s1:0,c:CC(0xd8fff0),k:.8,scroll:0})},
  hit(s,ok){eFlash(s.x,.8,0,0xd8fff0,1.3,.14);sgSpark(s.x,.8,0,0xfff4e0,6,4);SND.es('h_glare',s.x,0);if(ok)stApply('torpore',1.8)}},
 /* Vespera: lacrima di luce che cade dagli occhi chiusi della maschera, goccia con la coda verso il boss */
 lacrima:{sc:1.05,n:'Lacrima di luce',d:'Lacrime pallide che cadono dal grande occhio: chi viene colpito vede tutto offuscato per un attimo.',c:0xbff8e8,
  mk(){const g=new THREE.Group(),c=new THREE.Group();g.add(c);P('sph',GLE(0xd8fff0),.28,.28,.28,0,0,0,c);P('cone',GLE(0x9ff0dc),.26,.5,.26,0,0,-.3,c).rotation.x=-Math.PI/2;P('sph',GLE(0xffffff),.1,.1,.1,0,.04,.09,c);
   esRim(g,.42);g.userData.c=c;g.userData.h=esHalo(g,0xbff8e8,.3,.5,.5,.7,0,0,0,1);return g},
  mv(s,dt){if(s.y>.95)s.y=damp(s.y,.9,1.5,dt)},
  an(s,dt){const k=1+.1*Math.sin(s.t*14);s.m.userData.c.scale.set(1/k,k,1)},
  tr(s,dt){if(Math.random()<dt*esRate(9))SG.add({x:s.x+rnd(-.06,.06),y:s.y,z:s.z-.3,vx:0,vy:-.4,vz:-.5,life:.45,s0:.07,s1:0,c:CC(0xbff8e8),k:.8,scroll:0})},
  hit(s,ok){eFlash(s.x,.8,0,0xbff8e8,1.4,.15);sgSpark(s.x,.8,0,0xd8fff0,7,4);fx.ring(s.x,.06,0,0xbff8e8,1.4,.35);SND.es('h_splash',s.x,0);if(ok)stApply('buio',1.1)}},
 /* Strangoliana: baccello spinoso lanciato dalle fruste, gira su se stesso; chi viene colpito si ritrova le spine nella scocca */
 baccello:{sc:1.05,n:'Baccello spinoso',d:'Baccelli irti di spine scagliati dalle fruste: si piantano nella scocca e continuano a far male.',c:0xff3cac,
  mk(){const g=new THREE.Group(),c=new THREE.Group();g.add(c);P('sph',GLE(0x8ad62a),.3,.42,.3,0,0,0,c);P('sph',MS(0x2a3a20),.34,.18,.34,0,-.06,0,c);for(let i=0;i<6;i++){const a=i*1.047;P('cone',GLE(0xff3cac),.07,.22,.07,Math.cos(a)*.17,.05,Math.sin(a)*.17,c).rotation.set(Math.sin(a)*1.3,0,-Math.cos(a)*1.3)}
   esRim(g,.5);g.userData.c=c;g.userData.h=esHalo(g,0xff3cac,.3,.5,.5,.5,0,0,0,.8);return g},
  init(s){s.rs=rnd(6,10)},mv(s,dt){if(s.y>1)s.y=damp(s.y,.85,1.2,dt)},
  an(s,dt){s.m.userData.c.rotation.y+=dt*s.rs;s.m.userData.c.rotation.x=Math.sin(s.t*9)*.4},
  tr(s,dt){if(Math.random()<dt*esRate(8))SG.add({x:s.x,y:s.y,z:s.z-.2,vx:0,vy:-.3,vz:0,life:.35,s0:.05,s1:0,c:CC(Math.random()<.5?0xff3cac:0x8ad62a),k:.9,scroll:0})},
  hit(s,ok){eFlash(s.x,.8,0,0xff3cac,1.2,.12);sgSpark(s.x,.8,0,0x8ad62a,7,4);SND.es('h_prick',s.x,0);if(ok)stApply('spine',2.4,{dps:s.dmg*.05})}},
 /* Strangoliana: grumo d'inchiostro di linfa sputato dal sifone ad arco; dove cade lascia una pozza corrosiva */
 inchiostro:{n:'Inchiostro di linfa',d:'La Strangoliana gonfia il mantello e spruzza dal sifone grumi di linfa scura: dove cadono resta una pozza che corrode le munizioni.',c:0x8ad62a,lobT:1,ex:1,
  mk(){const g=new THREE.Group();P('sph',MS(0x1a2a12),.4,.36,.4,0,0,0,g);P('sph',GLE(0x8ad62a),.2,.2,.2,.08,.08,.12,g);esRim(g,.6);g.userData.h=esHalo(g,0x8ad62a,.35,.6,.6,.6,0,0,0);return g},
  an(s,dt){const k=1+.15*Math.sin(s.t*16);s.m.scale.set(k,1/k,k)},
  tr(s,dt){if(Math.random()<dt*esRate(12))fx.smoke(s.x,s.y,s.z,0x1a2a12,1,.35,{vy:-.2,life:.5,scroll:0})},
  land(s,hit){eFlash(s.x,.3,s.z,0x8ad62a,2,.2);for(let i=0;i<10;i++)fx.smoke(s.x+rnd(-.6,.6),.25,s.z+rnd(-.6,.6),0x1a2a12,1,.7,{vy:rnd(.5,1.5),life:.8,scroll:1});SND.es('h_acid',s.x,s.z);if(hit)stApply('acido',1.6,{ammo:5});esZone('acido',s.x,s.z,1,3.4,s.dmg)}},
 /* Divoraferro: rottami sputati dalla trivella, ruotano su se stessi con i bordi ancora roventi; spingono un po' il rover */
 ferraglia:{sc:1.1,n:'Ferraglia rovente',d:'Pezzi di lamiera e bulloni tritati dalla trivella e sputati ancora roventi: colpiscono duro e ti spostano di lato.',c:0xff6a00,
  mk(){const g=new THREE.Group(),c=new THREE.Group();g.add(c);P('box',MS(0x5a2a12),.42,.07,.3,0,0,0,c).rotation.z=.3;P('box',MS(0x2b2f36),.16,.16,.16,.08,.05,.05,c);P('box',GLE(0xff6a00),.44,.04,.06,0,.02,.15,c);P('cyl6',MS(0x2b2f36),.07,.3,.07,-.1,.06,-.05,c).rotation.x=1.2;
   esRim(g,.42);g.userData.c=c;g.userData.h=esHalo(g,0xff6a00,.32,.42,.42,.42,0,0,0,.8);return g},
  init(s){s.rs=rnd(8,14)*(Math.random()<.5?-1:1)},
  mv(s,dt){if(s.y>1)s.y=damp(s.y,.85,1.3,dt)},
  an(s,dt){const c=s.m.userData.c;c.rotation.x+=dt*s.rs;c.rotation.y+=dt*s.rs*.6},
  tr(s,dt){if(Math.random()<dt*esRate(12))SG.add({x:s.x,y:s.y,z:s.z-.15,vx:rnd(-.5,.5),vy:rnd(.2,.8),vz:0,g:6,life:.3,s0:.05,s1:0,c:CC(Math.random()<.6?0xffb000:0xff6a00),k:1.1,scroll:0})},
  hit(s,ok){eFlash(s.x,.8,0,0xff9a2f,1.2,.12);sgSpark(s.x,.8,0,0xffb000,8,5);fx.debris(s.x,.8,0,[0x5a2a12,0x2b2f36],3,4,.1);SND.es('h_metal',s.x,0);if(ok)esKnock(s.x,.65)}},
 /* Serafino di Cristallo: gemme seminate a spirale mentre ruota (bullet hell); partono alte e scendono piano all'altezza del rover */
 gemma:{n:'Gemma di brina',d:'Il Serafino ruota su se stesso e semina gemme di ghiaccio a spirale in ogni direzione: scendono piano, ma sono tante. Chi viene colpito ha i cingoli gelati.',c:0x9ff3ff,
  mk(){const g=new THREE.Group(),c=new THREE.Group();g.add(c);P('oct',GLE(0xdff6ff),.2,.32,.2,0,0,0,c);P('oct',GLE(0x7a5cff),.3,.12,.3,0,0,0,c);esRim(g,.34);g.userData.c=c;g.userData.h=esHalo(g,0x9ff3ff,.5,.44,.44,.44,0,0,0,.7);return g},
  mv(s,dt){s.y=damp(s.y,.85,1.7,dt);if(s.vz<0&&s.z<-34)s.dead=1},
  an(s,dt){s.m.userData.c.rotation.y+=dt*7},
  tr(s,dt){if(Math.random()<dt*esRate(6))sgGlow(s.x,s.y,s.z,0xdff6ff,.05,.2,{scroll:0})},
  hit(s,ok){eFlash(s.x,.8,0,0x9ff3ff,1.1,.12);sgSpark(s.x,.8,0,0xdff6ff,5,4);SND.es('h_crystal',s.x,0);if(ok)stApply('gelo',.9)}},
};
/* raffiche dei boss: il proiettile del boss se ce l'ha, altrimenti il colpo generico */
function bsShot(d,x,y,z,vx,vz,dmg,ex){const k=AR.boss&&AR.boss.bs&&AR.boss.bs.imp?'abisso':d.sk;if(k&&ES[k]){const s=esFire(k,x,y,z,{vx,vz,dmg});if(!ES[k].ex)s.ex=0;return s}return eShot(x,y,z,vx,vz,dmg,ex,d.ek)}
/* spinta laterale (bullone, masso): via dal punto d'impatto, dentro la pista; se il dito trascina si sposta anche il suo riferimento */
function esKnock(x,p){const sd=Math.abs(R.x-x)>.05?Math.sign(R.x-x):(R.x>0?-1:1);let nx=clamp(R.tx+sd*p,-XMAX,XMAX);if(nx===R.tx)nx=clamp(R.tx-sd*p,-XMAX,XMAX);const dd=nx-R.tx;R.tx=nx;if(dragId!=null)srx+=dd;R.x+=dd*.35;
 fx.smoke(R.x,.15,0,PL.dust,3,.5,{scroll:1});SND.es('knock',R.x,0);if(SND.tread)SND.tread()}
/* coda di azioni a tempo (raffiche, laser): svuotata a ogni pulizia del mondo */
const EQ=[];function esQ(t,f){EQ.push({t,f})}
function esQTick(dt){for(let i=EQ.length-1;i>=0;i--){const q=EQ[i];q.t-=dt;if(q.t<=0){EQ.splice(i,1);q.f()}}}
/* laser di puntamento (Vedetta): segue la bocca dell'arma, punta la corsia del rover, poi blocca il bersaglio e spara */
const ELZ=[];
function esLaser(e,mx,my,mz,T,col,done){const m=get('xlaser',()=>{const g=new THREE.Group();P('box',ADDM(0xff2a2a),.05,.05,1,0,0,.5,g);g.userData.h=P('box',ADDM(0xff6a5a),.14,.02,1,0,0,.5,g);return g});
 ELZ.push({e,m,t:0,T,my,done,tx:R.x})}
function esLaserTick(dt){for(let i=ELZ.length-1;i>=0;i--){const L=ELZ[i],e=L.e;L.t+=dt;
  if(e.dead||dying){put('xlaser',L.m);ELZ.splice(i,1);continue}
  const lock=L.t>L.T*.7;if(!lock)L.tx=R.x;const mz=e.r.mz||.6,ox=e.x+Math.sin(e.yaw)*mz,oz=e.z+Math.cos(e.yaw)*mz,dx=L.tx-ox,dz=-oz,len=Math.hypot(dx,dz);
  L.m.position.set(ox,L.my,oz);L.m.rotation.set(0,Math.atan2(dx,dz),0);const w=lock?(Math.sin(L.t*60)>0?1.8:.6):1;L.m.scale.set(w,w,len);
  if(L.t>=L.T){put('xlaser',L.m);ELZ.splice(i,1);L.done(L.tx)}}}
/* zone a terra lasciate dai colpi a parabola: scorrono col terreno, il cerchio rosso ne segna il bordo */
const ZN={
 lava:{st:'fuoco',sd:2,dps:.32,o:d=>({dps:d*.16}),c:0xff6a00,
  mk(){const g=new THREE.Group();P('cyl',MS(0x2a1a17),2,.04,2,0,.02,0,g);P('cyl',GLE(0xff6a00),1.6,.05,1.6,0,.03,0,g);P('cyl',GLE(0xffb000),.7,.06,.7,.15,.04,-.1,g);g.userData.b=[0,1,2].map(i=>P('sph',GLE(0xfff07a),.16,.16,.16,0,.05,0,g));return g},
  an(z,dt){z.m.userData.b.forEach((b,i)=>{const u=(z.t*1.3+i*.37)%1;b.position.set(Math.sin(i*2.2)*.45,.05+u*.15,Math.cos(i*2.2)*.4);b.scale.setScalar(.16*Math.sin(u*Math.PI)+.01)});
   if(Math.random()<dt*esRate(6))fx.smoke(z.x+rnd(-.4,.4),.2,z.z+rnd(-.4,.4),0x3a3030,1,.4,{scroll:1})}},
 acido:{st:'acido',sd:1,dps:.12,o:()=>({amm:4}),c:0xd8ff3c,
  mk(){const g=new THREE.Group();P('cyl',GLE(0x8ad62a),2,.04,2,0,.02,0,g);P('cyl',GLE(0xd8ff3c),1.3,.05,1.3,-.1,.03,.05,g);g.userData.b=[0,1,2,3].map(i=>P('sph',GLE(0xffffff),.12,.12,.12,0,.05,0,g));return g},
  an(z,dt){z.m.userData.b.forEach((b,i)=>{const u=(z.t*1.8+i*.29)%1;b.position.set(Math.sin(i*1.7)*.5,.05+u*.1,Math.cos(i*1.7)*.45);b.scale.setScalar(.13*Math.sin(u*Math.PI)+.01)});
   if(Math.random()<dt*esRate(5))fx.smoke(z.x+rnd(-.4,.4),.15,z.z+rnd(-.4,.4),0x8a9a4a,1,.35,{scroll:1})}},
 cenere:{st:'cenere',sd:1.4,dps:.1,o:()=>({}),c:0xc8b8a8,
  mk(){const g=new THREE.Group();P('cyl',MS(0x3a3430),2,.03,2,0,.015,0,g);g.userData.b=[0,1,2,3,4].map(i=>P('ico',GLE(0xff6a00),.08,.08,.08,0,.05,0,g));return g},
  an(z,dt){z.m.userData.b.forEach((b,i)=>{b.position.set(Math.sin(i*1.3+z.t*.3)*.6,.05,Math.cos(i*1.9)*.55);b.visible=Math.sin(z.t*5+i*2)>-.3});
   if(Math.random()<dt*esRate(14))FXS.add({x:z.x+rnd(-.8,.8),y:rnd(.2,1.4),z:z.z+rnd(-.8,.8),vx:rnd(-.3,.3),vy:rnd(.1,.4),vz:0,drag:1,life:rnd(1,1.6),s0:.3,s1:.8,ease:E.bell,vr:1,c:CC(Math.random()<.5?0x5a4a40:0x3a3430),scroll:1})}},
 vuoto:{st:'risucchio',sd:1.2,dps:.1,o:()=>({amm:4}),c:0xa020ff,
  mk(){const g=new THREE.Group();P('cyl',MS(0x100620),2,.04,2,0,.02,0,g);const r=P('tor',ADDM(0xa020ff),1.9,1.9,1.9,0,.05,0,g);r.rotation.x=Math.PI/2;const r2=P('tor',ADDM(0xff7ae0),1.2,1.2,1.2,0,.06,0,g);r2.rotation.x=Math.PI/2;g.userData.r=[r,r2];return g},
  an(z,dt){z.m.userData.r[0].rotation.z+=dt*1.5;z.m.userData.r[1].rotation.z-=dt*2.4;
   if(Math.random()<dt*esRate(12)){const a=rnd(0,6.28);SG.add({x:z.x+Math.cos(a)*.9,y:.1,z:z.z+Math.sin(a)*.9,vx:-Math.cos(a)*1.2,vy:rnd(.8,1.6),vz:-Math.sin(a)*1.2,life:.6,s0:.07,s1:0,c:CC(Math.random()<.5?0xa020ff:0xff7ae0),scroll:1})}}},
};
const EZ=[];
function esZone(k,x,z,r,life,dmg){const def=ZN[k],m=get('z'+k,def.mk);m.position.set(x,.01,z);m.scale.setScalar(.01);EZ.push({k,def,m,x,z,r,life,t:0,dmg,in:0})}
function esZoneTick(dt){for(let i=EZ.length-1;i>=0;i--){const z=EZ[i],def=z.def;z.t+=dt;z.z+=S*dt;
  const u=z.t/z.life,k=u<.12?E.outB(u/.12):u>.82?1-(u-.82)/.18:1;z.m.position.set(z.x,.01,z.z);z.m.scale.setScalar(Math.max(.01,z.r*k));def.an(z,dt);
  const ins=!dying&&state==='play'&&k>.5&&Math.abs(z.x-R.x)<z.r*.82&&Math.abs(z.z)<z.r*.75;
  if(ins){if(!z.in){z.in=1;SND.es('zone',R.x,0)}stApply(def.st,def.sd,def.o(z.dmg));hurtDot(z.dmg*def.dps*dt,def.c)}else z.in=0;
  if(u>=1||z.z>4){put('z'+z.k,z.m);EZ.splice(i,1)}}}
function esClear(){for(const z of EZ)put('z'+z.k,z.m);EZ.length=0;for(const L of ELZ)put('xlaser',L.m);ELZ.length=0;EQ.length=0}
/* passo di un colpo dedicato: movimento, animazione, scia, impatto; true = da togliere */
function esStep(s,dt){const f=s.def;s.t+=dt;
 if(s.lob){const u=Math.min(1,s.t/s.T);s.x=lerp(s.x0,s.tx,u);s.z=lerp(s.z0,s.tz,u);s.y=lerp(s.y0,.3,u)+s.h*4*u*(1-u);
  s.m.position.set(s.x,s.y,s.z);s.m.userData.h.scale.setScalar(1+.18*Math.sin(T*24));if(f.an)f.an(s,dt);if(f.tr)f.tr(s,dt);
  if(u>=1){const hit=!dying&&Math.abs(s.x-R.x)<(f.hw||.9)&&Math.abs(s.z)<.9;let ok=false;
   if(hit)ok=hurt(s.dmg,!!s.ex)>0;if(ESART[s.type])esEnergyImpact(s);f.land(s,ok);return true}
  return false}
 if(f.mv)f.mv(s,dt);if(s.dead)return true;const pz=s.z;s.x+=s.vx*dt;s.z+=s.vz*dt;
 s.m.position.set(s.x,s.y,s.z);s.m.userData.h.scale.setScalar(1+.2*Math.sin(T*28+s.x));if(f.an)f.an(s,dt);if(f.tr)f.tr(s,dt);
 if(pz<.6&&s.z>=.6&&!dying&&Math.abs(s.x-R.x)>=.6&&Math.abs(s.x-R.x)<2)SND.whizz(s.x,s.ex);
 if(!dying&&Math.abs(s.z)<.6&&Math.abs(s.x-R.x)<(f.hw||.6)&&(f.hy==null||s.y<f.hy)){
  {const ok=hurt(s.dmg,!!s.ex)>0;if(s.ex)explode(s.x,.6,0,f.c,.6);if(ESART[s.type])esEnergyImpact(s);f.hit(s,ok)}return true}
 return s.z>6||s.z<-70||Math.abs(s.x)>9}
function shadowsPass(){
 rgN=0;wnN=0;
 if(R.g.visible&&state!=='menu'&&state!=='intro'){ring(R.x,0,.95,0x00e5ff);ring(R.x,0,.62+.06*Math.sin(T*6),0x00e5ff)}
 for(const e of enemies){if(e.dead||e.z>3||e.z<-44||!e.m.visible||AR.cin&&e.d.boss)continue;const d=e.d,k=Math.min(1,e.m.scale.x);
  if(d.crate){ring(e.x,e.z,d.r*1.3*k,e.type==='rare'?0xff00d8:0x8a8a8a);continue}
  const danger=!dying&&!d.boss&&e.z>-16&&e.z<.5&&Math.abs(e.x-R.x)<d.r+.55&&(state==='play');
  ring(e.x,e.z,d.r*1.4*k,0xff2a2a);
  if(danger){ring(e.x,e.z,d.r*(1.75+.25*Math.sin(T*14)),0xff2a2a);warnAt(e.x,e.y+e.drop+(d.ground?1.55:1)+Math.sin(T*8)*.08,e.z);if(!e.warned){e.warned=1;SND.danger&&SND.danger(e.x)}}}
 for(const s of eshots){const f=s.def;
  if(f&&s.lob){const u=Math.min(1,s.t/s.T);ring(s.tx,s.tz,(f.hw||.9)*(.55+.45*u)*(1+.1*Math.sin(T*(10+14*u))),0xff2a2a);continue}
  if(f&&f.rg){if(s.z>-30&&s.z<2)f.rg(s);continue}
  if(s.z>-30&&s.z<2)ring(s.x,s.z,(s.ex?.5:f&&f.hw?f.hw*.62:.38)*(1+.12*Math.sin(T*16)),0xff2a2a)}
 for(const z of EZ)if(z.t>.1)ring(z.x,z.z,z.r*.92*(1+.04*Math.sin(T*8)),0xff2a2a);
 arRings();
 RNG.count=rgN;RNG.instanceMatrix.needsUpdate=true;if(RNG.instanceColor)RNG.instanceColor.needsUpdate=true;WARN.count=wnN;WARN.instanceMatrix.needsUpdate=true;
 if(R.g.visible&&state!=='menu')shadow(R.x,0,.85,R.y);
 for(const e of enemies)if(!e.dead&&e.m.visible)shadow(e.x,e.z,e.d.r*1.25*Math.min(1,e.m.scale.x),e.y+e.drop);
 for(const c of coins)shadow(c.x,c.z,.22*COINS[c.t||0],c.y);
 for(const s of shots)if(s.mort)shadow(s.x,s.z,.35,s.y);
 for(const s of eshots)shadow(s.x,s.z,s.ex?.3:.22,s.y);
}
function ambient(dt){
 ambT-=dt*WV.amb;if(ambT>0)return;ambT=1/16;
 const x=rnd(-12,12),z=rnd(-45,2),a=PL.amb;
 if(a==='dust')FXD.add({x,y:rnd(.3,4),z,vx:rnd(.5,1.5),vy:rnd(-.1,.1),vz:0,life:3,s0:.05,s1:.0001,ease:E.late,vr:3,c:CC(0xf6d6ae),scroll:1});
 else if(a==='snow')FXD.add({x,y:rnd(3,7),z,vx:rnd(-.4,.4),vy:-rnd(.8,1.4),vz:0,life:4,s0:.07,s1:.0001,ease:E.late,vr:4,c:CC(0xffffff),scroll:1});
 else if(a==='spore')FXG.add({x,y:rnd(0,2),z,vx:rnd(-.2,.2),vy:rnd(.3,.7),vz:0,life:3,s0:.08,s1:0,ease:E.bell,c:CC(0xc6ff3d),scroll:1});
 else if(a==='ember')FXG.add({x,y:rnd(0,1),z,vx:rnd(-.3,.3),vy:rnd(1,2.2),vz:0,life:2.2,s0:.09,s1:0,c:CC(0xff7a2f),scroll:1});
 else FXG.add({x,y:rnd(.5,4),z,vx:0,vy:rnd(-.2,.2),vz:0,life:1.6,s0:.0001,s1:.1,ease:E.bell,c:CC(0xc6a8ff),scroll:1});
 for(const p of props){const u=p.userData;if(u.sway)u.sway.rotation.z=Math.sin(T*1.5+u.ph)*.06;if(u.bob)u.bob.position.y=u.bob.userData.y0+Math.sin(T*.9+u.ph)*.35}
}

/* ================= EVOLUZIONE ================= */
const evoScene=new THREE.Scene();evoScene.background=new THREE.Color(0x000000);
const evoCam=new THREE.PerspectiveCamera(45,1,.1,100);
evoScene.add(new THREE.HemisphereLight(0xffffff,0x334455,1.1));const eLt=new THREE.DirectionalLight(0xffffff,1.5);eLt.position.set(3,4,5);evoScene.add(eLt);
const eRim=new THREE.PointLight(0x37e0ff,1.6,12);eRim.position.set(-2,1,-2.5);evoScene.add(eRim);
const rays=new THREE.Group();evoScene.add(rays);
const rayMat=new THREE.MeshBasicMaterial({color:0x37e0ff,transparent:true,opacity:.06,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending});
for(let i=0;i<20;i++){const g=new THREE.PlaneGeometry(.6,16);g.translate(0,8,0);const r=new THREE.Mesh(g,rayMat);r.position.z=-6;r.rotation.z=i/20*Math.PI*2;rays.add(r)}
const EG=new PS(evoScene,GEO.box,glowMat,500);
const ped=new THREE.Group();evoScene.add(ped);ped.position.y=-1.3;
P('cyl6',MS(0x1c2130),2.3,.36,2.3,0,-.18,0,ped);P('cyl6',MS(0x2b3346),2,.1,2,0,.04,0,ped);
const pedRim=new THREE.Mesh(new THREE.TorusGeometry(1,.018,4,64),new THREE.MeshBasicMaterial({color:0x37e0ff,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}));pedRim.scale.setScalar(1.06);pedRim.position.y=.1;pedRim.rotation.x=Math.PI/2;ped.add(pedRim);
const pedTicks=new THREE.Group();ped.add(pedTicks);for(let i=0;i<12;i++){const a=i/12*Math.PI*2;P('box',ADDM(0x37e0ff),.05,.02,.16,Math.cos(a)*.82,.1,Math.sin(a)*.82,pedTicks).rotation.y=-a}
const grid=new THREE.GridHelper(30,30,0x37e0ff,0x37e0ff);grid.material.transparent=true;grid.material.opacity=.18;grid.position.y=-1.8;evoScene.add(grid);
const thinTor=new THREE.TorusGeometry(1,.008,4,96);
const hRings=[0,1].map(i=>{const m=new THREE.Mesh(thinTor,new THREE.MeshBasicMaterial({color:0x37e0ff,blending:THREE.AdditiveBlending,transparent:true,opacity:.55,depthWrite:false}));m.scale.setScalar(i?1.95:1.65);evoScene.add(m);return m});
const scanP=new THREE.Mesh(GEO.box,new THREE.MeshBasicMaterial({color:0x37e0ff,blending:THREE.AdditiveBlending,transparent:true,opacity:.7,depthWrite:false}));scanP.scale.set(2.4,.02,2.4);evoScene.add(scanP);
const core=new THREE.Mesh(GEO.ico,new THREE.MeshBasicMaterial({color:0xffffff,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}));evoScene.add(core);
const coreH=new THREE.Mesh(GEO.sph,new THREE.MeshBasicMaterial({color:0x37e0ff,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,opacity:.5}));evoScene.add(coreH);
const shock=[0,1].map(()=>{const m=new THREE.Mesh(GEO.ring,new THREE.MeshBasicMaterial({color:0xffffff,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,side:THREE.DoubleSide}));m.visible=false;evoScene.add(m);return m});
const links=[0,1].map(()=>{const m=new THREE.Mesh(GEO.box,new THREE.MeshBasicMaterial({color:0x7dffb0,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}));m.visible=false;evoScene.add(m);return m});

/* fulmini dell'evoluzione: percorso spezzato procedurale (spostamento casuale assottigliato agli estremi) disegnato come
 nastro rivolto alla camera: anima bianca sottile + alone colorato piu' largo. Crepitano (percorso rifatto ogni ~45 ms),
 i fulmini principali generano un ramo. Pool fisso, nessuna allocazione per fotogramma. */
const BOLT={pool:[],N:28,P:18,d:new V3(),u:new V3(),v:new V3(),q:new V3(),tn:new V3(),vw:new V3(),sd:new V3()};
{const P=BOLT.P,idx=[];for(let i=0;i<P-1;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}
 const mk=(op)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P*2*3),3));g.setIndex(idx);
  const m=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false});const o=new THREE.Mesh(g,m);o.frustumCulled=false;o.visible=false;evoScene.add(o);return o};
 for(let i=0;i<BOLT.N;i++){const glow=mk(1),core=mk(1);BOLT.pool.push({core,glow,pts:Array.from({length:P},()=>new V3()),A:new V3(),B:new V3(),jag:.2,w:.03,life:0,t:0,rt:0,c:new THREE.Color(),on:false,br:false})}}
function boltRibbon(o,pts,w){const P=BOLT.P,a=o.geometry.attributes.position,cp=evoCam.position;
 for(let i=0;i<P;i++){const p=pts[i],pa=pts[Math.max(0,i-1)],pb=pts[Math.min(P-1,i+1)];BOLT.tn.subVectors(pb,pa);BOLT.vw.subVectors(cp,p);BOLT.sd.crossVectors(BOLT.tn,BOLT.vw);
  const L=BOLT.sd.length()||1,k=i/(P-1),ww=w*(.35+.65*Math.sin(Math.min(1,k*1.15)*Math.PI*.5+ (k>.5?0:0)))*(1-.55*k*k);BOLT.sd.multiplyScalar(ww/L);
  a.setXYZ(i*2,p.x+BOLT.sd.x,p.y+BOLT.sd.y,p.z+BOLT.sd.z);a.setXYZ(i*2+1,p.x-BOLT.sd.x,p.y-BOLT.sd.y,p.z-BOLT.sd.z)}a.needsUpdate=true}
function boltPath(b){const P=BOLT.P,d=BOLT.d.subVectors(b.B,b.A),L=d.length()||1;
 BOLT.u.set(d.y,-d.x,0);if(BOLT.u.lengthSq()<1e-4)BOLT.u.set(0,d.z,-d.y);BOLT.u.normalize();BOLT.v.crossVectors(d,BOLT.u).normalize();
 let ou=0,ov=0;for(let i=0;i<P;i++){const k=i/(P-1),tp=Math.sin(k*Math.PI);ou=ou*.5+rnd(-1,1);ov=ov*.5+rnd(-1,1);const j=b.jag*L*tp*.5;
  b.pts[i].copy(b.A).addScaledVector(d,k).addScaledVector(BOLT.u,ou*j).addScaledVector(BOLT.v,ov*j)}
 boltRibbon(b.core,b.pts,b.w);boltRibbon(b.glow,b.pts,b.w*3.6)}
function boltSpawn(A,B,jag,life,col,w,noBr,top){const b=BOLT.pool.find(x=>!x.on);if(!b)return null;b.on=true;b.core.material.depthTest=b.glow.material.depthTest=!top;b.A.copy(A);b.B.copy(B);b.jag=jag;b.life=life;b.t=0;b.rt=0;b.w=w||.032;
 b.c.setHex(col);b.core.material.color.setHex(0xffffff).lerp(b.c,.25).multiplyScalar(HG*1.25);b.glow.material.color.copy(b.c).multiplyScalar(HG*.85);b.core.visible=b.glow.visible=true;boltPath(b);
 if(!noBr&&A.distanceTo(B)>1.2&&Math.random()<.75){const m=b.pts[rint(5,BOLT.P-6)],e=BOLT.q.copy(B).sub(A).multiplyScalar(rnd(.25,.45)).add(runit().multiplyScalar(A.distanceTo(B)*.3)).add(m);boltSpawn(m.clone(),e.clone(),jag*1.1,life*.8,col,(w||.032)*.6,true)}
 return b}
function boltUpd(dt){let on=0;for(const b of BOLT.pool){if(b.on)on++;if(!b.on)continue;b.t+=dt;if(b.t>=b.life){b.on=false;b.core.visible=b.glow.visible=false;continue}
 b.rt-=dt;if(b.rt<=0){b.rt=.045;boltPath(b)}const f=(Math.random()<.18?.4:1)*(1-Math.pow(b.t/b.life,2));b.core.material.opacity=f;b.glow.material.opacity=f*.32}BOLT.on=on}
function boltReset(){for(const b of BOLT.pool){b.on=false;b.core.visible=b.glow.visible=false}}
const BV0=new V3(),BV1=new V3();
/* due punti vicini sulla superficie dell'arma (centri di due parti) per gli archi elettrici a riposo */
/* scarica a riposo: parte dal profilo dell'arma e si allunga di lato, nel piano perpendicolare alla vista,
 cosi' si legge sempre contro lo sfondo scuro; il primo tratto resta coperto dall'arma (profondita') */
const BW={c:new V3(),s:new V3(),r:new V3(),v:new V3(),bb:new THREE.Box3()};
function boltOnWeapon(root,col){BW.bb.setFromObject(root);if(BW.bb.isEmpty())return;BW.bb.getCenter(BW.c);const R=BW.bb.getSize(BW.s).length()*.5;
 BW.v.subVectors(evoCam.position,BW.c).normalize();BW.r.copy(runit());BW.r.addScaledVector(BW.v,-BW.r.dot(BW.v));if(BW.r.lengthSq()<1e-3)return;BW.r.normalize();
 let best=-1e9;const hb=new THREE.Box3(),hc=new V3(),hs=new V3();root.traverseVisible(o=>{if(!o.isMesh||o.material.transparent)return;hb.setFromObject(o);hb.getCenter(hc);hb.getSize(hs);
  const ext=Math.abs(BW.r.x)*hs.x*.5+Math.abs(BW.r.y)*hs.y*.5+Math.abs(BW.r.z)*hs.z*.5,pr=hc.clone().sub(BW.c).dot(BW.r)+ext;if(pr>best){best=pr;BV0.copy(hc).addScaledVector(BW.r,ext*.55)}});
 if(best<-1e8)return;/* parte dal pezzo piu' esterno in quella direzione: l'arco nasce sul bordo dell'arma */BV1.copy(BV0).addScaledVector(BW.r,rnd(.45,.85)).addScaledVector(runit(),.18);
 boltSpawn(BV0,BV1,.38,rnd(.14,.24),Math.random()<.35?0xffffff:col,.024,true);
 for(let i=0;i<5;i++)EG.add({x:BV1.x,y:BV1.y,z:BV1.z,vx:BW.r.x*rnd(.5,2)+rnd(-.8,.8),vy:BW.r.y*rnd(.5,2)+rnd(-.3,1.2),vz:BW.r.z*rnd(.5,2)+rnd(-.8,.8),drag:3,life:.34,s0:.05,s1:0,c:CC(i%2?0xffffff:col)})}
const pivot=new THREE.Group();evoScene.add(pivot);
let evo=null;
/* EVOLUZIONE (v2): ologramma a spigoli (scansione, vista esplosa, riflesso finale), bagliori morbidi a texture
   (niente aloni a spigolo), anelli d'urto e lampo anamorfico, fantasmi dei pezzi nuovi. Tutto costruito una volta. */
const EVX={ec:new Map(),v:new V3(),w:new V3(),gm:[]};
{renderer.localClippingEnabled=true;
 const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),d=x.createImageData(w,h);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const o=(j*w+i)*4;d.data[o]=d.data[o+1]=d.data[o+2]=255;d.data[o+3]=Math.max(0,Math.min(255,f((i+.5)/w*2-1,(j+.5)/h*2-1)*255))}
  x.putImageData(d,0,0);return new THREE.CanvasTexture(c)};
 EVX.tG=tex(64,64,(x,y)=>{const r=Math.hypot(x,y);return r>=1?0:Math.pow(1-r,2.2)*.62+Math.exp(-r*r*22)*.38});
 EVX.tR=tex(128,128,(x,y)=>{const r=Math.hypot(x,y);return r>=1?0:Math.exp(-Math.pow((r-.86)/.032,2))});
 EVX.tS=tex(128,16,(x,y)=>Math.exp(-y*y*14)*Math.pow(1-Math.abs(x),1.6));
 const sm=(t,dt)=>new THREE.SpriteMaterial({map:t,color:0xffffff,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,depthTest:!!dt,fog:false});
 const sp=(t,dt)=>{/* dt: i pezzi davanti coprono il bagliore (controluce) */const s=new THREE.Sprite(sm(t,dt));s.visible=false;s.renderOrder=3;evoScene.add(s);return s};
 EVX.cg=sp(EVX.tG,1);EVX.cw=sp(EVX.tG,1);EVX.fl=sp(EVX.tS,1);EVX.sw=sp(EVX.tS,1);
 EVX.rings=[0,1,2].map(()=>sp(EVX.tR));
 EVX.pops=[0,1,2,3,4,5].map(()=>({g:sp(EVX.tG),r:sp(EVX.tR),t:-1}));
 const pm=(t)=>new THREE.MeshBasicMaterial({map:t,color:0xffffff,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false});
 EVX.floor=new THREE.Mesh(new THREE.PlaneGeometry(1,1),pm(EVX.tG));EVX.floor.rotation.x=-Math.PI/2;EVX.floor.position.y=-1.3;evoScene.add(EVX.floor);
 EVX.fring=new THREE.Mesh(EVX.floor.geometry,pm(EVX.tR));EVX.fring.rotation.x=-Math.PI/2;EVX.fring.position.y=-1.28;EVX.fring.visible=false;evoScene.add(EVX.fring);
 const lm=pl=>new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,clippingPlanes:pl||null});
 EVX.pS=new THREE.Plane(new V3(0,1,0),0);EVX.pB=[new THREE.Plane(new V3(0,1,0),0),new THREE.Plane(new V3(0,-1,0),0)];EVX.pG=[new THREE.Plane(new V3(1,0,0),0),new THREE.Plane(new V3(-1,0,0),0)];
 EVX.mA=lm([EVX.pS]);EVX.mS=lm(EVX.pB);EVX.mB=lm();EVX.mG=lm(EVX.pG);
 const tg=new THREE.BufferGeometry();tg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(96*6),3));tg.setDrawRange(0,0);
 EVX.teth=new THREE.LineSegments(tg,lm());EVX.teth.frustumCulled=false;evoScene.add(EVX.teth);
}
function evEdges(g){let e=EVX.ec.get(g);if(!e){e=new THREE.EdgesGeometry(g,25);EVX.ec.set(g,e)}return e}
const evSolid=o=>o.isMesh&&!o.material.transparent&&o.material!==BORE.wall&&o.material!==BORE.bot;
function evHolo(root,mats){const ms=[];root.traverse(o=>{if(evSolid(o))ms.push(o)});for(const o of ms)for(const m of mats){const l=new THREE.LineSegments(evEdges(o.geometry),m);l.raycast=()=>{};o.add(l)}}
/* fantasma di un pezzo nuovo: stessa forma, riempimento tenue e spigoli luminosi (copia leggera, niente clone del userData) */
function evGhost(o,fm,lmat){const c=evSolid(o)?new THREE.Mesh(o.geometry,fm):new THREE.Group();c.position.copy(o.position);c.rotation.copy(o.rotation);c.scale.copy(o.scale);
 if(evSolid(o))c.add(new THREE.LineSegments(evEdges(o.geometry),lmat));for(const ch of o.children)if(!ch.isLineSegments)c.add(evGhost(ch,fm,lmat));return c}
function evSprite(s,x,y,z,sx,sy,op,hex,k){s.visible=op>.003;if(!s.visible)return;s.position.set(x,y,z);s.scale.set(sx,sy,1);s.material.opacity=Math.min(1,op);s.material.color.setHex(hex).multiplyScalar(k||1)}
function evReset(){for(const s of[EVX.cg,EVX.cw,EVX.fl,EVX.sw,...EVX.rings,...EVX.pops.flatMap(p=>[p.g,p.r])])s.visible=false;EVX.pops.forEach(p=>p.t=-1);
 EVX.fring.visible=false;EVX.teth.geometry.setDrawRange(0,0);for(const m of[EVX.mA,EVX.mS,EVX.mB,EVX.mG])m.opacity=0;
 for(const m of EVX.gm)m.dispose();EVX.gm.length=0}
/* scenografia dell'evoluzione: cupola sfumata col bagliore dell'arma, pavimento a griglia con onde d'energia, piloni della forgia, fascio di luce */
const EB={};
{
 EB.dome=new THREE.Mesh(new THREE.SphereGeometry(40,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{c:{value:new THREE.Color(0x37e0ff)},gd:{value:new V3(0,.1,-1)},k:{value:.2}},
  vertexShader:'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 c,gd;uniform float k;varying vec3 vD;void main(){vec3 d=normalize(vD);float h=d.y;vec3 col=mix(vec3(.035,.06,.12),vec3(.008,.012,.03),smoothstep(-.5,.7,h));float a=max(dot(d,normalize(gd)),0.);col+=c*(pow(a,3.)*(.015+.04*k));gl_FragColor=vec4(col,1.);}'}));
 evoScene.add(EB.dome);
 EB.floor=new THREE.Mesh(new THREE.CircleGeometry(40,64),new THREE.ShaderMaterial({fog:false,uniforms:{c:{value:new THREE.Color(0x37e0ff)},t:{value:0},k:{value:.2}},
  vertexShader:'varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 c;uniform float t,k;varying vec2 vP;void main(){float r=length(vP);float g=max(smoothstep(.93,1.,abs(cos(vP.x*3.14159))),smoothstep(.93,1.,abs(cos(vP.y*3.14159))));float f=smoothstep(17.,2.5,r);float w=exp(-pow((fract(r*.2-t*.35)-.5)*12.,2.));vec3 col=mix(vec3(.012,.016,.024),vec3(.03,.042,.058),f)+c*(g*.06*f+w*.07*(.4+k)*f+.12*exp(-r*r*.15)*(.5+k));gl_FragColor=vec4(col,1.);}'}));
 EB.floor.rotation.x=-Math.PI/2;EB.floor.position.y=-1.8;evoScene.add(EB.floor);
 EB.pm=new THREE.MeshBasicMaterial({color:0x37e0ff});const pd=MS(0x10131b),pe=MS(0x1c2130);
 for(let i=0;i<10;i++){const a=i/10*Math.PI*2+.31,r=19+(i%2)*3,h=8+(i%3)*2.4,g=new THREE.Group();g.position.set(Math.cos(a)*r,-1.8,Math.sin(a)*r);g.rotation.y=-a+Math.PI/2;
  P('box',pd,1.3,h,1,0,h/2,0,g);P('box',pe,1.6,.4,1.3,0,.2,0,g);P('box',pe,1.5,.3,1.2,0,h,0,g);P('box',EB.pm,.08,h*.72,.06,0,h*.48,.52,g);P('box',EB.pm,.9,.05,.06,0,h*.86,.52,g);evoScene.add(g);(EB.pyl=EB.pyl||[]).push(g)}
 EB.beamM=new THREE.MeshBasicMaterial({color:0x37e0ff,transparent:true,opacity:.06,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false});
 EB.beam=new THREE.Mesh(new THREE.CylinderGeometry(.35,2.3,10,32,1,true),EB.beamM);EB.beam.position.y=3.2;EB.beam.visible=false;evoScene.add(EB.beam);
 /* luce morbida dietro l'arma: bagliore radiale aggiunto dopo la palette (sfumatura continua), solo sullo sfondo lontano */
 EB.gc=new THREE.Color(0x37e0ff);EB.gp=new V3();
 grid.visible=false;
 /* stile semplice: solo sfumatura scura con alone del colore dell'arma */
 EB.floor.visible=false;rays.visible=false;ped.visible=false;hRings.forEach(h=>h.visible=false);EB.pyl.forEach(p=>p.visible=false);
}
function evoBgCol(col){EB.gc.setHex(col).lerp(CC(0xffffff),.3);EB.dome.material.uniforms.c.value.setHex(col);EB.floor.material.uniforms.c.value.setHex(col);EB.beamM.color.setHex(col).lerp(CC(0xffffff),.4)}
function evoBgUpd(t,dt){
 const k=t<1.35?.2:t<2.45?.2+.8*(t-1.35)/1.1:.3+1.4*Math.exp(-(t-2.45)*2.4);
 const p=evoCam.position;EB.dome.material.uniforms.gd.value.set(-p.x,.14*Math.hypot(p.x,p.z),-p.z);EB.dome.material.uniforms.k.value=k;
 EB.floor.material.uniforms.t.value=t;EB.floor.material.uniforms.k.value=k;
 EB.pm.color.setHex(evo.col).multiplyScalar(.16+.22*Math.min(1,k));EB.beamM.opacity=.05+.05*Math.min(1,k);EB.beam.rotation.y+=dt*.3;
 rays.position.set(-p.x,0,-p.z).setLength(6);rays.lookAt(p.x,0,p.z);
 EB.gp.set(0,-.1,0).project(evoCam);PP.gw.set(EB.gp.x*.5+.5,EB.gp.y*.5+.5,.31,(.36+.03*Math.sin(t*2.1))*(.85+.4*Math.min(1.4,k)));PP.gwc.copy(EB.gc);
 eRim.position.set(-p.x,0,-p.z).setLength(2.4);eRim.position.y=1.1;

}

/* ================= DESIGN DELLE ARMI =================
   Ogni arma ha una base propria e un "gruppo canna" (B) orientato verso -z. I livelli aggiungono dettagli con un
   linguaggio comune ma adattato alla forma (wKit), e al 5 / al 10 (o ai livelli dei poteri) le trasformazioni proprie.
   Ogni parte nuova è marcata con il livello (P(...,lv)), così l'evoluzione la fa comparire. */
const ZR=o=>{o.rotation.x=Math.PI/2;return o};
function wBarrel(par,x,y,z,r,len,mat,lv){return ZR(P('cyl',mat,r*2,len,r*2,x,y,z,par,lv))}
/* CANNE FORATE: il pezzo di testa di ogni canna ha un foro vero. Guscio = parete esterna + fondello + corona davanti col foro
   (geometria condivisa per rapporto foro/raggio, BORE.Q); anima = parete interna grigio scuro + fondo nero (MeshBasic: niente
   riflessi del protagonista, e nel batcher finisce nei secchi opachi condivisi). Le geometrie si costruiscono una volta sola. */
const BORE={Q:[.4,.5,.6,.7,.8,.9],wall:new THREE.MeshBasicMaterial({color:0x1d2026}),bot:new THREE.MeshBasicMaterial({color:0x000000})};
function boreTri(p,a,b,c,n){const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2],cx=uy*vz-uz*vy,cy=uz*vx-ux*vz,cz=ux*vy-uy*vx;
 if(cx*n[0]+cy*n[1]+cz*n[2]<0)p.push(...a,...c,...b);else p.push(...a,...b,...c)}
function boreMk(p){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.computeVertexNormals();return g}
function boreG(q,tb){tb=tb||1;const k='bo'+q+'_'+tb;if(GEO[k])return k;const S=10,p=[],r=.5,ri=r*q,V=(t,rr,y)=>[Math.sin(t)*rr,y,Math.cos(t)*rr];
 for(let i=0;i<S;i++){const t0=i/S*Math.PI*2,t1=(i+1)/S*Math.PI*2,tm=(t0+t1)/2,out=[Math.sin(tm),0,Math.cos(tm)];
  const a=V(t0,r*tb,.5),b=V(t1,r*tb,.5),c=V(t0,r,-.5),d=V(t1,r,-.5),e=V(t0,ri,-.5),f=V(t1,ri,-.5);
  boreTri(p,a,c,b,out);boreTri(p,b,c,d,out);boreTri(p,[0,.5,0],a,b,[0,1,0]);boreTri(p,c,e,d,[0,-1,0]);boreTri(p,d,e,f,[0,-1,0])}
 GEO[k]=boreMk(p);
 /* anima: parete interna (rastremata come il guscio nelle bocche a campana) + fondo */
 const kw='boW'+tb;if(!GEO[kw]){const w=[],bt=[];for(let i=0;i<S;i++){const t0=i/S*Math.PI*2,t1=(i+1)/S*Math.PI*2,tm=(t0+t1)/2,inn=[-Math.sin(tm),0,-Math.cos(tm)];
   const a=V(t0,r*tb,.5),b=V(t1,r*tb,.5),c=V(t0,r,-.5),d=V(t1,r,-.5);boreTri(w,a,c,b,inn);boreTri(w,b,c,d,inn);boreTri(bt,[0,.5,0],a,b,[0,-1,0])}
  GEO[kw]=boreMk(w);GEO['boB'+tb]=boreMk(bt)}
 return k}
/* canna forata lungo -z: r raggio esterno, hr raggio del foro, dep profondita' (di serie 90% della lunghezza) */
function wBore(par,x,y,z,r,len,mat,lv,hr,dep,tb){const f=hr/r;let q=BORE.Q[0];for(const v of BORE.Q)if(Math.abs(v-f)<Math.abs(q-f))q=v;tb=tb||1;
 const o=ZR(P(boreG(q,tb),mat,r*2,len,r*2,x,y,z,par,lv)),dd=Math.min(.94,(dep||len*.9)/len);
 for(const[g,m]of[['boW'+tb,BORE.wall],['boB'+tb,BORE.bot]]){const c=new THREE.Mesh(GEO[g],m);c.scale.set(q,dd,q);c.position.y=-.5+dd/2;o.add(c)}return o}
function wGroup(par,x,y,z,lv){const b=new THREE.Group();b.position.set(x,y,z);if(lv)b.userData.lv=lv;par.add(b);return b}
function wGrip(g,m,z){P('box',m.dark,.2,.42,.28,0,-.38,z,g);P('box',m.dark,.05,.14,.22,0,-.22,z-.22,g)}
/* livelli comuni, posizionati sui punti di aggancio dell'arma */
function wKit(g,m,L,a){const sk=a.skip||'',w=a.w,top=a.top,z0=a.z0,z1=a.z1,zl=z1-z0,zc=(z0+z1)/2,cy=a.cy||0;
 if(L>=2&&!sk.includes('2')){for(const s of[-1,1])P('box',m.acc,.015,.05,zl*.72,s*(w+.008),top-.1,zc,g,2);P('box',m.acc,.21,.05,.29,0,-.3,a.gz!=null?a.gz:.25,g,2)}
 if(L>=3&&!sk.includes('3'))for(let i=0;i<3;i++)P('box',m.dark,w*1.3,.09,.025,0,top+.045,z1-.12-i*.09,g,3);
 if(L>=4&&!sk.includes('4')){const o=wGroup(g,a.ox||0,top+.13,zc-.05,4);P('box',m.dark,.08,.06,.16,0,-.07,0,o);wBarrel(o,0,0,0,.07,.34,m.dark);ZR(P('cyl',m.glow,.1,.02,.1,0,0,-.18,o));ZR(P('cyl',m.metal,.16,.04,.16,0,0,.14,o))}
 const BS=a.Bs||(a.B?[a.B]:[]);
 if(L>=6&&BS.length&&!sk.includes('6'))for(const bb of BS)for(let i=0;i<2;i++)P('tor',m.glow,a.br*2.6,a.br*2.6,a.br*2.6,0,0,a.bz*(.42+i*.2),bb,6);
 if(L>=7&&!sk.includes('7'))for(const s of[-1,1]){const p=P('box',m.plate,.05,a.h*.75,zl*.55,s*(w+.035),cy,zc+.05,g,7);p.rotation.z=-s*.12}
 if(L>=8&&!sk.includes('8')){for(const s of[-1,1]){P('box',m.dark,.02,.13,.24,s*(w+.012),cy-.04,z1-.2,g,8);P('box',m.glow,.022,.07,.18,s*(w+.016),cy-.04,z1-.2,g,8)}}
 if(L>=9&&BS.length&&!sk.includes('9'))for(const bb of BS){wBore(bb,0,0,a.bz-.04,a.br*1.55,.14,m.metal,9,a.br*(a.bh||.75));for(const s of[-1,1])P('box',m.glow,.02,a.br*1.4,.06,s*a.br*1.56,0,a.bz-.04,bb,9)}
 if(L>=10&&!sk.includes('X')){for(const s of[-1,1])P('box',m.gold,.025,.025,zl*.9,s*(w-.02),top+.012,zc,g,10);const c=P('box',m.gold,.03,.2,.32,0,top+.1,z1-.12,g,10);c.rotation.x=-.35;
  if(a.halo){const h=P('tor',m.glow,1.8,1.8,1.8,0,0,0,g,10);h.rotation.x=Math.PI/2;g.userData.halo=h}}}
const WDES={
 blaster(g,m,L){P('box',m.body,.6,.42,1,0,0,.05,g);P('box',m.plate,.5,.1,.84,0,.24,.05,g);P('box',m.dark,.62,.08,.5,0,-.2,.12,g);wGrip(g,m,.3);
  ZR(P('cyl',m.glow,.16,.3,.16,0,-.08,.5,g));
  const xs=L>=5?[-.15,.15]:[0],B=wGroup(g,0,.04,-.45),Bs=[];
  xs.forEach((x,i)=>{const bg=wGroup(B,x,0,0,L>=5&&i===1?5:0);bg.userData.hz=0;Bs.push(bg);
   wBarrel(bg,0,0,-.25,.12,.7,m.body);wBore(bg,0,0,-.4,.075,.9,m.dark,0,.045,.5);P('tor',m.glow,.2,.2,.2,0,0,-.84,bg);for(const z of[-.05,-.25,-.45])P('box',m.dark,.27,.03,.05,0,0,z,bg)});
  if(L>=5)P('box',m.dark,.12,.2,.5,0,0,-.3,B,5);
  P('box',m.acc,.16,.16,.06,0,.12,-.45,g);g.userData.barrels=Bs;
  return{B,Bs,bz:-.9,br:.12,top:.29,w:.3,h:.42,z0:-.45,z1:.55,ox:0,halo:1}},
 ventaglio(g,m,L){P('box',m.body,1,.38,.8,0,0,.1,g);P('box',m.plate,.9,.08,.62,0,.22,.12,g);wGrip(g,m,.32);
  const n=L>=10?9:L>=5?7:5,sp=n===9?.16:n===7?.19:.25;P('box',m.dark,.25+n*.14,.12,.34,0,.03,-.42,g);
  for(let i=0;i<n;i++){const k=i-(n-1)/2,a=k*sp,lv=n===7&&Math.abs(k)===3?5:n===9&&Math.abs(k)===4?10:0;const t=wGroup(g,Math.sin(a)*.55,.03,-.52,lv);t.rotation.y=-a;wBarrel(t,0,0,-.32,.055,.65,m.dark);wBore(t,0,0,-.67,.068,.1,m.acc,0,.04,.09)}
  ZR(P('cyl6',m.acc,.5,.26,.5,0,.36,.15,g));ZR(P('cyl',m.dark,.18,.3,.18,0,.36,.15,g));
  return{B:null,bz:-1,br:.08,top:.26,w:.5,h:.38,z0:-.3,z1:.5,skip:'69',ox:.28}},
 perforante(g,m,L){P('box',m.body,.5,.4,1.4,0,0,.15,g);P('box',m.plate,.42,.08,1.1,0,.22,.2,g);wGrip(g,m,.5);P('box',m.dark,.3,.3,.4,0,-.05,.95,g);
  const B=wGroup(g,0,.04,-.55);for(const x of[-.15,.15]){P('box',m.dark,.09,.13,1.5,x,0,-.6,B);P('box',m.metal,.04,.05,1.4,x,.07,-.6,B)}P('box',m.glow,.05,.05,1.4,0,0,-.6,B);
  for(let i=0;i<3;i++)P('box',m.glow,.52,.05,.1,0,.08,.55-i*.28,g);
  if(L>=6){const o=wGroup(g,0,-.16,-.55,6);for(const x of[-.12,.12])P('box',m.dark,.07,.1,1.2,x,0,-.5,o);P('box',m.glow,.04,.04,1.1,0,0,-.5,o)}
  return{B,bz:-1.3,br:.11,top:.26,w:.25,h:.4,z0:-.5,z1:.85,skip:'6'}},
 mortaio(g,m,L){P('box',m.body,.9,.36,.9,0,-.22,.05,g);P('cyl6',m.dark,.8,.14,.8,0,0,.05,g);for(const s of[-1,1])P('box',m.dark,.1,.5,.1,s*.4,-.55,.35,g);
  for(let i=0;i<3;i++)ZR(P('cyl',m.acc,.14,.32,.14,.48,-.18,-.2+i*.18,g));
  const xs=L>=8?[-.27,.27]:[0];let B0=null;xs.forEach((x,i)=>{const B=wGroup(g,x,.12,-.05,i===1?8:0);B.rotation.x=.55;wBarrel(B,0,0,-.4,.27,.95,m.dark);wBore(B,0,0,-.84,.32,.12,m.acc,0,.22,.11);wBarrel(B,0,0,-.1,.31,.18,m.body);if(!B0)B0=B});
  return{B:B0,bz:-.88,br:.28,bh:.8,top:.0,w:.45,h:.36,z0:-.35,z1:.45,skip:'349',gz:.45,cy:-.22}},
 ricerca(g,m,L){wGrip(g,m,.45);P('box',m.dark,.5,.12,.6,0,-.3,.25,g);
  const pods=L>=10?[[-.33,0],[.33,0],[0,.5]]:L>=5?[[-.33,0],[.33,0]]:[[0,0]];
  pods.forEach((p,i)=>{const lv=i===1&&L>=5?5:i===2?10:0,o=wGroup(g,p[0],p[1],0,lv);P('box',m.body,.6,.5,1,0,0,0,o);P('box',m.plate,.62,.08,.9,0,.27,0,o);for(const x of[-.14,.14])for(const y of[-.11,.11]){wBore(o,x,y,-.45,.09,.2,m.dark,0,.068,.16);P('cone',m.acc,.1,.2,.1,x,y,-.5,o).rotation.x=-Math.PI/2}});
  P('sph',m.glow,.16,.12,.16,0,.3,-.38,g);
  return{B:null,bz:-.6,br:.1,top:.27,w:pods.length>1?.63:.3,h:.5,z0:-.5,z1:.5,skip:'69',ox:pods.length>1?.45:-.22}},
 criogeno(g,m,L){P('box',m.body,.66,.46,1,0,0,.05,g);wGrip(g,m,.3);const t=ZR(P('cyl',m.glow,.3,.72,.3,0,.4,.12,g));for(const z of[-.18,.42])ZR(P('cyl',m.dark,.36,.07,.36,0,.4,z,g));P('box',m.dark,.08,.1,.5,.2,.4,.12,g);
  const B=wGroup(g,0,0,-.45);wBarrel(B,0,0,-.25,.11,.55,m.dark);wBore(B,0,0,-.62,.22,.34,m.acc,0,.15,.31,.4);for(let i=0;i<4;i++){const a=i*1.571+.785;P('box',m.metal,.04,.2,.24,Math.cos(a)*.24,Math.sin(a)*.24,-.12,B).rotation.z=a}
  if(L>=5)for(let i=0;i<5;i++){const a=i*1.257;const p=P('box',m.acc,.04,.04,.28,Math.cos(a)*.24,Math.sin(a)*.24,-.86,B,5);p.rotation.set(Math.sin(a)*.4,-Math.cos(a)*.4,0)}
  if(L>=10)for(let i=0;i<6;i++){const a=i*1.047;P('oct',m.glow,.07,.07,.24,Math.cos(a)*.34,Math.sin(a)*.34,-.7,B,10)}
  return{B,bz:-.8,br:.12,top:.23,w:.33,h:.46,z0:-.45,z1:.55,skip:'9',ox:.24}},
 fulmine(g,m,L){/* proiettore d'arco a rotaie: corpo con smusso e alette, condensatore a celle sopra, bobine, rotaie con elettrodi, arco tra le punte */
  P('box',m.body,.56,.44,1,0,0,.05,g);P('box',m.plate,.44,.07,.74,0,.255,.1,g);P('box',m.body,.56,.16,.26,0,.16,-.4,g).rotation.x=-.55;wGrip(g,m,.3);
  for(const sd of[-1,1]){for(let i=0;i<4;i++)P('box',m.dark,.05,.3,.05,sd*.3,.01,.34-i*.13,g);P('box',m.glow,.02,.05,.42,sd*.285,-.15,.15,g)}
  P('box',m.dark,.12,.08,.62,0,.31,.1,g);const cap=ZR(P('cyl',m.glow,.2,.54,.2,0,.42,.1,g));for(const z of[-.16,.1,.36])ZR(P('cyl',m.dark,.26,.05,.26,0,.42,z,g));wXa(g,cap,'pulse',7);
  const B=wGroup(g,0,.03,-.45);P('box',m.dark,.34,.34,.16,0,0,-.02,B);
  const rails=L>=5?[[-1,0,0],[1,0,0],[0,-1,5],[0,1,5]]:[[-1,0,0],[1,0,0]];
  for(const[sx,sy,lv]of rails){const x=sx*.13,y=sy*.13;P('box',m.metal,sx?.05:.1,sy?.05:.1,.8,x,y,-.52,B,lv);P('box',m.dark,sx?.07:.12,sy?.07:.12,.1,x*1.15,y*1.15,-.9,B,lv);P('oct',m.glow,.09,.09,.16,x*1.15,y*1.15,-.98,B,lv)}
  for(let i=0;i<4;i++){P('tor',m.dark,.46-i*.05,.46-i*.05,.6,0,0,-.18-i*.19,B);P('tor',m.glow,.38-i*.05,.38-i*.05,.3,0,0,-.18-i*.19,B)}
  wXa(g,P('oct',m.glow,.1,.1,.2,0,0,-.5,B),'rz',6);
  wXa(g,P('box',m.glow,.3,.028,.028,0,0,-.99,B),'flick',23);if(L>=5)wXa(g,P('box',m.glow,.028,.3,.028,0,0,-.99,B,5),'flick',19,1.3);
  return{B,bz:-.95,br:.1,top:.3,w:.3,h:.44,z0:-.45,z1:.55,skip:'69',ox:-.21}},
 acido(g,m,L){P('box',m.body,.76,.44,.9,0,0,.05,g);wGrip(g,m,.28);const tk=P('sph',m.glow,.56,.56,.56,0,.46,.12,g);P('tor',m.dark,.6,.6,.6,0,.46,.12,g).rotation.x=Math.PI/2;P('tor',m.dark,.6,.6,.6,0,.46,.12,g);
  P('cyl',m.dark,.06,.3,.06,.18,.28,-.15,g).rotation.x=.9;
  const xs=L>=10?[-.17,.17]:[0];let B0=null;xs.forEach((x,i)=>{const B=wGroup(g,x,0,-.4,i===1?10:0);wBarrel(B,0,0,-.25,.15,.55,m.dark);wBore(B,0,0,-.55,.2,.1,m.acc,0,.12,.09);P('box',m.glow,.05,.12,.05,.08,-.14,-.56,B);if(!B0)B0=B});
  if(L>=5)for(const s of[-1,1]){const c=ZR(P('cyl',m.glow,.2,.4,.2,s*.46,-.02,.1,g,5));ZR(P('cyl',m.dark,.24,.06,.24,s*.46,-.02,-.12,g,5))}
  return{B:B0,bz:-.6,br:.16,top:.22,w:.38,h:.44,z0:-.4,z1:.5,skip:'7',ox:-.26}},
 boomerang(g,m,L){P('box',m.body,.92,.44,.98,0,0,.12,g);P('box',m.dark,.8,.14,.82,0,.28,.13,g);wGrip(g,m,.3);
  const B=wGroup(g,0,.08,-.38),r=.22;wBarrel(B,0,0,-.31,r,.78,m.dark);wBarrel(B,0,0,-.7,.3,.14,m.acc);wBore(B,0,0,-.76,.19,.04,m.dark,0,.15,.036);
  for(const s of[-1,1]){P('box',m.plate,.18,.27,.68,s*.48,0,.05,g);P('box',m.acc,.03,.13,.36,s*.58,.05,.12,g);for(let i=0;i<3;i++)P('box',m.dark,.04,.16,.045,s*.6,.05,.0+i*.12,g).rotation.x=.45}
  if(L>=5){for(const s of[-1,1]){P('cyl6',m.acc,.24,.62,.24,s*.31,.43,.12,g,5).rotation.x=Math.PI/2;P('cone',m.metal,.24,.2,.24,s*.31,.43,-.28,g,5).rotation.x=-Math.PI/2;P('box',m.glow,.12,.055,.35,s*.31,.56,.12,g,5)}wBarrel(B,0,0,-.52,.32,.12,m.glow,5)}
  if(L>=10){wBarrel(B,0,0,-.83,.4,.16,m.dark,10);wBore(B,0,0,-.92,.28,.06,m.glow,10,.17,.055);P('box',m.plate,.66,.17,.48,0,.64,.18,g,10);for(const s of[-1,1])P('box',m.glow,.15,.06,.37,s*.22,.75,.18,g,10)}
  return{B,bz:L>=10?-1.35:-1.16,br:.22,bh:.7,top:.28,w:.46,h:.44,z0:-.37,z1:.61,skip:'36'}},
 aculei(g,m,L){P('box',m.body,.6,.46,.9,0,0,.05,g);wGrip(g,m,.28);
  const row=(y,lv)=>{const B=wGroup(g,0,y,-.45,lv);for(let i=0;i<3;i++){const a=i*2.094;wBore(B,Math.cos(a)*.1,Math.sin(a)*.1,-.4,.04,1.1,m.dark,0,.024,.5)}ZR(P('cyl6',m.acc,.32,.14,.32,0,0,0,B));return B};
  const B=row(.05);if(L>=5)row(-.2,5);
  for(let i=0;i<6;i++){const a=i*1.047;P('cone',m.glow,.07,.16,.07,Math.cos(a)*.3,Math.sin(a)*.3+.05,.1,g).rotation.z=a-Math.PI/2}
  if(L>=10)for(const s of[-1,1]){ZR(P('cyl',m.glow,.14,.36,.14,s*.38,.18,.1,g,10));ZR(P('cyl',m.dark,.17,.05,.17,s*.38,.18,-.1,g,10))}
  return{B,bz:-.95,br:.12,bh:1.2,top:.23,w:.3,h:.46,z0:-.4,z1:.5,skip:'6'}},
 mine(g,m,L){P('box',m.body,.9,.5,.9,0,0,0,g);for(const s of[-1,1])P('box',m.dark,.1,.4,.1,s*.36,-.45,.3,g);
  const ch=(x,lv)=>{const B=wGroup(g,x,.15,-.45,lv);B.rotation.x=-.25;wBarrel(B,0,0,-.2,.24,.6,m.dark);wBore(B,0,0,-.5,.28,.08,m.acc,0,.19,.075);return B};
  const B=ch(L>=5?-.2:0),Bs=[B];if(L>=5)Bs.push(ch(.2,5));
  for(let i=0;i<3;i++)P('cyl6',m.acc,.44,.08,.44,0,.32+i*.1,.2,g);P('sph',m.glow,.12,.12,.12,0,.56,.2,g);
  if(L>=10)for(let i=0;i<3;i++){const a=i*2.094;P('cyl6',m.acc,.18,.06,.18,Math.cos(a)*.34,.36,.2+Math.sin(a)*.3,g,10);P('sph',m.glow,.05,.05,.05,Math.cos(a)*.34,.41,.2+Math.sin(a)*.3,g,10)}
  return{B,Bs,bz:-.52,br:.25,top:.25,w:.45,h:.5,z0:-.45,z1:.45,skip:'34',ox:.3}},
 fiamma(g,m,L){P('box',m.body,.6,.42,.9,0,.05,0,g);wGrip(g,m,.25);for(const s of[-1,1]){ZR(P('cyl',m.acc,.26,.9,.26,s*.26,-.28,.1,g));ZR(P('cyl',m.dark,.28,.06,.28,s*.26,-.28,-.3,g))}
  const B=wGroup(g,0,.08,-.45);wBarrel(B,0,0,-.4,.08,.9,m.dark);wBore(B,0,0,-.88,.13,.14,m.dark,0,.065,.13);P('sph',m.glow,.1,.1,.1,0,-.14,-.88,B);P('box',m.dark,.04,.14,.3,0,-.1,-.6,B);
  if(L>=5){wBarrel(B,0,0,-1.1,.1,.3,m.metal,5);wBore(B,0,0,-1.26,.15,.06,m.acc,5,.075,.055)}
  if(L>=10){wBore(B,0,0,-1.42,.25,.3,m.acc,10,.16,.27,.52);ZR(P('cyl',m.acc,.3,.7,.3,0,.36,.25,g,10))}
  return{B,bz:L>=10?-1.5:L>=5?-1.3:-.95,br:.11,top:.26,w:.3,h:.42,z0:-.45,z1:.45,skip:'9'}},
 meteora(g,m,L){P('box',m.body,.8,.4,.8,0,0,0,g);wGrip(g,m,.3);P('cyl',m.dark,.08,.8,.08,0,.5,0,g);const d=P('cone',m.acc,.9,.3,.9,0,.95,-.1,g);d.rotation.x=Math.PI+.4;P('sph',m.glow,.14,.14,.14,0,.88,-.25,g);
  const B=wGroup(g,0,0,-.4);P('box',m.dark,.14,.14,.6,0,0,-.25,B);P('box',m.glow,.06,.06,.18,0,0,-.6,B);
  const rods=L>=10?4:L>=5?3:0;for(let i=0;i<rods;i++){const a=i/rods*6.283,lv=i<3?5:10;P('box',m.dark,.03,.03,.36,Math.cos(a)*.38,.98,-.1+Math.sin(a)*.38,g,lv);P('sph',m.glow,.07,.07,.07,Math.cos(a)*.5,1.02,-.1+Math.sin(a)*.5,g,lv)}
  if(L>=10)P('dode',m.glow,.22,.22,.22,0,.4,.25,g,10);
  return{B,bz:-.68,br:.08,top:.2,w:.4,h:.4,z0:-.4,z1:.4,skip:'46'}},
 doppietta(g,m,L){P('box',m.body,.6,.4,.7,0,0,.15,g);P('box',m.acc,.36,.34,.6,0,-.1,.75,g);P('box',m.acc,.34,.2,.4,0,-.15,-.55,g);P('box',m.dark,.22,.46,.26,0,-.38,.35,g);
  const B=wGroup(g,0,.08,-.25);for(const s of[-1,1]){wBarrel(B,s*.12,0,-.6,.1,1.3,m.dark);wBore(B,s*.12,0,-1.22,.115,.06,m.metal,0,.07,.055)}P('box',m.dark,.05,.06,1.2,0,.1,-.6,B);
  if(L>=5)for(let i=0;i<5;i++)ZR(P('cyl',m.acc,.08,.16,.08,.34,.02-((i%2)*.1),.25-i*.09,g,5));
  if(L>=10)for(const s of[-1,1]){ZR(P('cyl',m.gold,.27,.07,.27,s*.12,0,-1.2,B,10));for(let i=0;i<4;i++)P('box',m.gold,.03,.03,.08,s*.12+Math.cos(i*1.571)*.13,Math.sin(i*1.571)*.13,-1.27,B,10)}
  return{B,bz:-1.25,br:.1,top:.2,w:.3,h:.4,z0:-.2,z1:.5,skip:'69'}},
 gatling(g,m,L){P('box',m.body,.8,.55,.8,0,0,.2,g);wGrip(g,m,.45);ZR(P('cyl',m.acc,.5,.4,.5,.52,0,.2,g));P('box',m.dark,.3,.3,.5,0,.4,.25,g);P('box',m.glow,.2,.05,.3,0,.56,.25,g);
  const sp=new THREE.Group();sp.position.z=-.55;g.add(sp);for(let i=0;i<6;i++){const a=i*1.047;wBore(sp,Math.cos(a)*.17,Math.sin(a)*.17,-.2,.05,1.3,m.dark,0,.03,.4)}for(const z of[-.1,-.75])ZR(P('cyl6',m.acc,.5,.08,.5,0,0,z,sp));
  if(L>=5)for(let i=0;i<6;i++){const a=i*1.047+.52;wBarrel(sp,Math.cos(a)*.08,Math.sin(a)*.08,-.25,.03,1.2,m.metal,5)}
  if(L>=10)for(let i=0;i<6;i++){const a=i*1.047;wBore(sp,Math.cos(a)*.17,Math.sin(a)*.17,-.87,.058,.05,m.glow,10,.03,.045)}
  g.userData.spin=sp;return{B:null,bz:-.9,br:.25,top:.3,w:.4,h:.55,z0:-.2,z1:.6,skip:'69',ox:-.25}},
 buconero(g,m,L){P('box',m.body,.7,.5,.9,0,0,.15,g);wGrip(g,m,.4);for(const s of[-1,1])P('box',m.dark,.08,.08,.7,s*.4,.05,-.35,g);
  const B=wGroup(g,0,.05,-.6);P('tor',m.glow,1.1,1.1,1.1,0,0,0,B);P('tor',m.acc,.8,.8,.8,0,0,0,B).rotation.y=Math.PI/2;P('sph',new THREE.MeshBasicMaterial({color:0x000000}),.42,.42,.42,0,0,0,B);
  if(L>=5)P('tor',m.metal,1.4,1.4,1.4,0,0,0,B,5).rotation.x=Math.PI/2;
  return{B:null,bz:-.6,br:.2,top:.25,w:.35,h:.5,z0:-.3,z1:.6,skip:'69'}},
 prisma(g,m,L){if(!GEO.cyl3)GEO.cyl3=new THREE.CylinderGeometry(.5,.5,1,3);P('box',m.body,.6,.42,1,0,0,0,g);wGrip(g,m,.25);
  ZR(P('cyl3',m.glow,.56,1.1,.56,0,.38,-.25,g));const B=wGroup(g,0,.05,-.6);for(const z of[-.1,-.35])P('tor',m.acc,.36,.36,.36,0,0,z,B);P('sph',m.glow,.16,.16,.16,0,0,-.45,B);
  if(L>=5)for(const s of[-1,1])ZR(P('cyl3',m.glow,.26,.6,.26,s*.4,.12,-.35,g,5));
  if(L>=10)ZR(P('cyl3',m.glow,.3,.7,.3,0,.75,-.3,g,10));
  return{B,bz:-.48,br:.14,top:.21,w:.3,h:.42,z0:-.5,z1:.5,skip:'6'}},
 sonico(g,m,L){P('box',m.body,.7,.6,.8,0,0,.2,g);wGrip(g,m,.4);const B=wGroup(g,0,.05,-.2);P('cone',m.dark,1.2,.9,1.2,0,0,-.35,B).rotation.x=Math.PI/2;for(let i=0;i<3;i++)P('tor',m.glow,.5+i*.3,.5+i*.3,.5+i*.3,0,0,-.05-i*.22,B);P('sph',m.acc,.3,.3,.3,0,0,0,B);
  if(L>=5)P('tor',m.acc,1.5,1.5,1.2,0,0,-.78,B,5);
  if(L>=10)for(const s of[-1,1]){const o=wGroup(g,s*.5,.1,.1,10);P('cone',m.dark,.4,.3,.4,0,0,-.15,o).rotation.x=Math.PI/2;P('tor',m.glow,.36,.36,.36,0,0,-.3,o)}
  return{B:null,bz:-.8,br:.3,top:.3,w:.35,h:.6,z0:-.2,z1:.6,skip:'69'}},
 cristallo(g,m,L){P('box',m.body,.6,.4,.9,0,0,.1,g);wGrip(g,m,.3);const B=wGroup(g,0,.1,-.4);P('oct',m.glow,.4,.4,1.3,0,0,-.3,B);
  for(const s of[-1,1]){const o=P('oct',m.acc,.18,.18,.6,s*.32,.1,-.4,g);o.rotation.z=s*.3}P('oct',m.glow,.2,.5,.2,0,.5,.05,g);
  if(L>=5)for(let i=0;i<5;i++){const a=i*1.257;const o=P('oct',m.acc,.09,.09,.32,Math.cos(a)*.26,Math.sin(a)*.26,-.85,B,5);o.rotation.set(Math.sin(a)*.3,-Math.cos(a)*.3,0)}
  if(L>=10)for(let i=0;i<4;i++){const a=i*1.571+.4;P('oct',m.glow,.06,.06,.16,Math.cos(a)*.48,Math.sin(a)*.48,-1.05,B,10)}
  return{B,bz:-.95,br:.12,top:.2,w:.3,h:.4,z0:-.35,z1:.55,skip:'6'}},
};

/* Lv.10: dettaglio unico per ogni arma (il cerchio rotante resta solo al blaster). Parti animate in userData.x10, mosse da wX10 */
function wXa(g,o,k,s,b,d){(g.userData.x10||(g.userData.x10=[])).push({o,k,s,b:b||0,d:d||1,y0:o.position.y,z0:o.position.z,s0:o.scale.clone()});return o}
function wX10(L,t){if(!L)return;for(let i=0;i<L.length;i++){const q=L[i],o=q.o,s=q.s;
 switch(q.k){case'ry':o.rotation.y=t*s+q.b;break;case'rz':o.rotation.z=t*s+q.b;break;
  case'pulse':{const k=1+.14*Math.sin(t*s+q.b);o.scale.set(q.s0.x*k,q.s0.y*k,q.s0.z*k);break}
  case'bob':o.position.y=q.y0+.05*Math.sin(t*s+q.b);break;
  case'flick':{const k=.75+.25*Math.sin(t*s+q.b)+.12*Math.sin(t*s*2.7+1.3);o.scale.set(q.s0.x*(.85+k*.15),q.s0.y*k,q.s0.z*(.85+k*.15));break}
  case'slide':{const u=(t*s+q.b)%1;o.position.z=q.z0-u*q.d;o.visible=u<.92;break}
  case'rise':{const u=(t*s+q.b)%1;o.position.y=q.y0+u*.32;const k=Math.max(.001,1-u*u);o.scale.set(q.s0.x*k,q.s0.y*k,q.s0.z*k);break}
  case'swing':o.rotation.z=q.b+.35*Math.sin(t*s);break;case'swx':o.rotation.x=q.b+.4*Math.sin(t*s);break}}}
const WX10={
 ventaglio(g,m,a){/* ventaglio d'oro: sette lame aperte a raggiera dietro il mirino */
  const f=wGroup(g,0,.3,.42,10);for(let i=0;i<7;i++){const an=(i-3)*.36,b=wGroup(f,0,0,0);b.rotation.z=an;P('box',m.gold,.05,.46,.035,0,.25,0,b);P('box',m.glow,.035,.08,.04,0,.5,0,b)}
  P('cyl',m.dark,.16,.06,.16,0,0,0,f).rotation.x=Math.PI/2;wXa(g,f,'pulse',2.2)},
 perforante(g,m,a){/* cannocchiale da tiratore lungo + perle di carica che corrono sulla rotaia */
  const s=wGroup(g,0,.5,.1,10);ZR(P('cyl',m.dark,.2,1.15,.2,0,0,0,s));ZR(P('cyl',m.gold,.27,.16,.27,0,0,-.58,s));ZR(P('cyl',m.gold,.25,.12,.25,0,0,.56,s));ZR(P('cyl',m.glow,.2,.03,.2,0,0,-.67,s));ZR(P('cyl',m.acc,.17,.03,.17,0,0,.63,s));
  for(const z of[-.2,.25])P('box',m.dark,.07,.18,.08,0,-.14,z,s);ZR(P('cyl',m.gold,.09,.1,.09,.13,0,.05,s)).rotation.z=Math.PI/2;ZR(P('cyl',m.gold,.09,.1,.09,0,.13,.05,s)).rotation.x=0;
  for(let i=0;i<3;i++){const b=P('box',m.glow,.09,.09,.14,0,0,.1,a.B,10);wXa(g,b,'slide',.75,i/3,1.35)}},
 mortaio(g,m,a){/* rastrelliera di granate sul retro + goniometro col suo ago */
  const r=wGroup(g,0,.02,.52,10);P('box',m.dark,.78,.06,.2,0,-.02,0,r);for(let i=0;i<4;i++){const x=-.27+i*.18;P('cyl',m.metal,.12,.26,.12,x,.14,0,r);P('cone',m.gold,.12,.14,.12,x,.34,0,r);P('cyl',m.acc,.13,.04,.13,x,.06,0,r)}
  const q=wGroup(g,-.52,.02,.05,10);for(let i=0;i<7;i++){const an=-.2+i*.24;P('box',m.gold,.03,.03,.1,0,Math.sin(an)*.3,-Math.cos(an)*.3+.15,q).rotation.x=an}
  const n=wGroup(q,-.02,0,.15);P('box',m.glow,.02,.3,.02,0,.15,0,n);wXa(g,n,'swx',1.3,-.6)},
 ricerca(g,m,a){/* radar di puntamento che gira sull'albero */
  const t=wGroup(g,0,.78,.35,10);P('cyl',m.dark,.06,.34,.06,0,0,0,t);P('cyl6',m.gold,.18,.06,.18,0,-.16,0,t);
  const d=wGroup(t,0,.2,0);const dish=P('cone',m.metal,.78,.2,.78,0,0,-.05,d);dish.rotation.x=Math.PI/2;P('cone',m.gold,.8,.03,.8,0,0,-.15,d).rotation.x=Math.PI/2;
  P('box',m.dark,.02,.02,.26,0,0,-.2,d);P('sph',m.glow,.07,.07,.07,0,0,-.33,d);wXa(g,d,'ry',1.6)},
 criogeno(g,m,a){/* fiocco di neve che gira sul serbatoio + ghiaccioli sotto la canna */
  const f=wGroup(g,0,.6,.12,10);for(let i=0;i<6;i++){const b=wGroup(f,0,0,0);b.rotation.y=i*1.047;P('box',m.glow,.03,.03,.36,0,0,-.18,b);for(const s of[-1,1]){const t=P('box',m.acc,.025,.025,.1,s*.04,0,-.26,b);t.rotation.y=s*.7}}
  P('oct',m.gold,.1,.1,.1,0,0,0,f);wXa(g,f,'ry',.9);
  for(let i=0;i<4;i++){const h=.16+i%2*.08,c=P('cone',m.acc,.06,h,.06,(i%2?.03:-.03),-.1-h/2,-.6-i*.12,g,10);c.rotation.x=Math.PI}},
 fulmine(g,m,a){/* bobina di Tesla: dischi a gradini, sfera che crepita e due fulmini a zigzag */
  const o=wGroup(g,0,.34,.15,10);o.scale.setScalar(1.45);[.36,.28,.2].forEach((r,i)=>{P('cyl',i%2?m.gold:m.metal,r,.06,r,0,.04+i*.1,0,o);P('cyl',m.dark,r*.55,.06,r*.55,0,.09+i*.1,0,o)});
  const s=P('sph',m.glow,.22,.22,.22,0,.44,0,o);wXa(g,s,'pulse',9);
  for(const sd of[-1,1]){let x=sd*.12,y=.42;for(let k=0;k<3;k++){const nx=x+sd*.09,ny=y-.12,b=P('box',m.glow,.025,.16,.025,(x+nx)/2,(y+ny)/2,0,o);b.rotation.z=-sd*(k%2?-.6:.6);x=nx;y=ny}}},
 acido(g,m,a){/* sfiato ricurvo sul serbatoio con bolle che salgono e scoppiano */
  const v=wGroup(g,.0,.76,.12,10);v.scale.setScalar(1.6);P('cyl',m.dark,.1,.14,.1,0,0,0,v);P('cyl',m.gold,.14,.04,.14,0,.07,0,v);
  for(let i=0;i<3;i++){const b=P('sph',m.glow,.09-i*.015,.09-i*.015,.09-i*.015,(i-1)*.04,.1,0,v);wXa(g,b,'rise',.7+i*.13,i/3)}},
 boomerang(g,m,a){/* boomerang d'oro che gira sul perno sopra la piastra */
  const p=wGroup(g,0,.8,.18,10);p.scale.setScalar(1.5);P('cyl',m.dark,.07,.16,.07,0,-.05,0,p);const b=wGroup(p,0,.05,0);
  for(const s of[-1,1]){const w=wGroup(b,0,0,0);w.rotation.y=s*1.05;P('box',m.gold,.1,.04,.42,0,0,-.21,w);P('box',m.glow,.03,.045,.36,.05,0,-.22,w)}P('sph',m.acc,.09,.06,.09,0,0,0,b);wXa(g,b,'ry',4.5)},
 aculei(g,m,a){/* criniera d'istrice: aculei lunghi che si drizzano a ritmo */
  const c=wGroup(g,0,.22,.38,10);for(let i=0;i<9;i++){const an=(i-4)*.3,o=wGroup(c,0,0,0);o.rotation.z=an;o.rotation.x=.55+Math.abs(i-4)*.04;P('cone',i%2?m.gold:m.acc,.12,.78-Math.abs(i-4)*.07,.12,0,.36,0,o)}wXa(g,c,'pulse',3.1)},
 mine(g,m,a){/* giostra di mine a punte che gira sopra la torretta */
  const r=wGroup(g,0,.74,.2,10);P('cyl',m.dark,.06,.2,.06,0,-.08,0,r);const d=wGroup(r,0,.04,0);
  for(let i=0;i<4;i++){const an=i*1.571,x=Math.cos(an)*.3,z=Math.sin(an)*.3;P('box',m.dark,.03,.03,.3,x/2,0,z/2,d).rotation.y=-an+Math.PI/2;P('sph',m.dark,.13,.13,.13,x,0,z,d);P('cyl',m.gold,.14,.03,.14,x,0,z,d);for(let k=0;k<4;k++){const ka=k*1.571+.785;P('cone',m.glow,.035,.07,.035,x+Math.cos(ka)*.08,0,z+Math.sin(ka)*.08,d).rotation.set(0,-ka,-Math.PI/2)}P('cone',m.glow,.035,.07,.035,x,.08,z,d)}wXa(g,d,'ry',1.4)},
 fiamma(g,m,a){/* fiamma pilota sotto la bocca + alette di raffreddamento d'oro lungo la canna */
  const B=a.B,p=wGroup(B,0,-.24,-1.36,10);P('box',m.dark,.05,.1,.05,0,.05,0,p);const f=wGroup(p,0,0,0);P('cone',m.glow,.09,.2,.09,0,-.1,0,f).rotation.x=Math.PI;P('cone',m.acc,.05,.12,.05,0,-.08,-.005,f).rotation.x=Math.PI;wXa(g,f,'flick',17);
  for(let i=0;i<4;i++)P('box',m.gold,.26,.26,.025,0,0,-.62-i*.12,B,10)},
 meteora(g,m,a){/* tre frammenti di meteora in orbita attorno alla parabola */
  const o=wGroup(g,0,.92,-.1,10);for(let i=0;i<3;i++){const an=i*2.094,x=Math.cos(an)*.68,z=Math.sin(an)*.68;const r=P('dode',m.dark,.17,.15,.17,x,.06*Math.sin(an*2),z,o);r.rotation.set(an,an*2,0);P('oct',m.glow,.08,.08,.08,x,.06*Math.sin(an*2)+.08,z,o)}wXa(g,o,'ry',.8)},
 doppietta(g,m,a){/* piastre incise d'oro + cartucciera sul calcio */
  for(const s of[-1,1]){P('box',m.gold,.02,.26,.5,s*.31,0,.15,g,10);for(let i=0;i<4;i++)P('box',m.dark,.022,.03,.07,s*.315,.06-(i%2)*.1,.0+i*.1,g,10)}
  for(const s of[-1,1]){P('box',m.dark,.02,.12,.5,s*.19,-.1,.75,g,10);for(let i=0;i<5;i++){P('cyl',m.acc,.06,.13,.06,s*.215,-.08,.55+i*.1,g,10);P('cyl',m.gold,.065,.04,.065,s*.215,-.16,.55+i*.1,g,10)}}},
 gatling(g,m,a){/* cassetta di munizioni sul fianco con nastro di colpi che entra nell'arma */
  const o=wGroup(g,-.57,-.1,.25,10);P('box',m.dark,.3,.36,.44,0,0,0,o);P('box',m.gold,.32,.05,.46,0,.15,0,o);P('box',m.acc,.02,.12,.2,-.16,0,0,o);
  for(let i=0;i<6;i++){const an=i/5*1.4,x=.12+Math.sin(an)*.2,y=.18+Math.cos(an)*.04+Math.sin(an)*.12;const b=wGroup(o,x,y,0);b.rotation.z=-an;P('box',m.gold,.04,.04,.14,0,0,0,b);P('box',m.dark,.05,.02,.18,0,-.025,0,b)}},
 buconero(g,m,a){/* getti polari che pulsano e detriti in orbita inclinata */
  const B=g.children.find(c=>c.isGroup&&Math.abs(c.position.z+.6)<.01),j=wGroup(B,0,0,0,10);
  for(const s of[-1,1]){const c=P('cone',m.glow,.12,.7,.12,0,s*.55,0,j);if(s<0)c.rotation.x=Math.PI;wXa(g,c,'pulse',6,s>0?0:1.5)}
  const o=wGroup(B,0,0,0,10);o.rotation.x=1.2;const r=wGroup(o,0,0,0);for(let i=0;i<5;i++){const an=i*1.257;P(i%2?'oct':'box',i%2?m.gold:m.metal,.08,.08,.08,Math.cos(an)*.82,Math.sin(an)*.82,0,r)}wXa(g,r,'rz',2.2)},
 prisma(g,m,a){/* tre prismi che girano attorno alla bocca come uno spettro */
  const o=wGroup(a.B,0,0,-.45,10);for(let i=0;i<3;i++){const an=i*2.094,p=P('cyl3',m.glow,.2,.42,.2,Math.cos(an)*.42,Math.sin(an)*.42,0,o);p.rotation.set(Math.PI/2,0,an);ZR(P('cyl3',m.gold,.22,.06,.22,Math.cos(an)*.42,Math.sin(an)*.42,.22,o)).rotation.z=an}wXa(g,o,'rz',1.7)},
 sonico(g,m,a){/* cassa di risonanza sul dorso con membrana che pompa */
  const o=wGroup(g,0,.38,.4,10);P('cyl',m.dark,.5,.18,.5,0,0,0,o);P('cyl',m.gold,.52,.04,.52,0,.09,0,o);const c=P('cone',m.glow,.36,.12,.36,0,.1,0,o);c.rotation.x=Math.PI;P('sph',m.acc,.1,.06,.1,0,.11,0,o);wXa(g,c,'pulse',11)},
 cristallo(g,m,a){/* corona di cristalli che fluttua e gira sopra l'arma */
  const o=wGroup(g,0,.95,.05,10);for(let i=0;i<3;i++){const an=i*2.094,c=P('oct',i?m.acc:m.glow,.13,.36,.13,Math.cos(an)*.24,0,Math.sin(an)*.24,o);c.rotation.z=Math.cos(an)*.3;c.rotation.x=-Math.sin(an)*.3}P('oct',m.gold,.1,.1,.1,0,-.06,0,o);wXa(g,o,'ry',1.1);wXa(g,o,'bob',2.4)},
};

/* pezzi di riserva: se un livello non ha aggiunto nulla a quest'arma, ne riceve uno adatto alla sua forma */
const WFB={
 2:(g,m,a)=>{for(const s of[-1,1])P('box',m.acc,.015,.05,(a.z1-a.z0)*.6,s*(a.w+.008),(a.cy||0)+.02,(a.z0+a.z1)/2,g,2)},
 3:(g,m,a)=>{for(let i=0;i<3;i++)P('box',m.dark,a.w*1.2,.03,.04,0,(a.cy||0)+.12-i*.08,a.z1+.02,g,3)},
 4:(g,m,a)=>{const o=wGroup(g,a.w+.06,a.top-.05,(a.z0+a.z1)/2,4);P('box',m.dark,.06,.08,.22,0,0,0,o);ZR(P('cyl',m.glow,.06,.02,.06,0,0,-.12,o))},
 5:(g,m,a)=>{const o=wGroup(g,-(a.w+.07),(a.cy||0),(a.z0+a.z1)/2+.05,5);P('box',m.dark,.1,.2,.42,0,0,0,o);for(let i=0;i<3;i++)P('box',m.glow,.11,.04,.08,0,-.05+i*.05,-.12+i*.12,o)},
 6:(g,m,a)=>{for(const z of[a.z0+.12,a.z1-.12])P('box',m.glow,a.w*2+.04,.02,.04,0,a.top+.006,z,g,6)},
 7:(g,m,a)=>{for(const s of[-1,1]){const p=P('box',m.plate,.05,a.h*.7,(a.z1-a.z0)*.5,s*(a.w+.035),(a.cy||0),(a.z0+a.z1)/2,g,7);p.rotation.z=-s*.12}},
 8:(g,m,a)=>{for(const s of[-1,1])P('box',m.glow,.022,.07,.18,s*(a.w+.016),(a.cy||0)-.04,a.z1-.2,g,8)},
 9:(g,m,a)=>{for(const s of[-1,1])P('box',m.glow,.03,a.h*.6,.03,s*(a.w-.01),(a.cy||0),a.z0-.01,g,9)},
};
function wFill(g,m,L,a){const has=new Set();g.traverse(o=>{if(o.userData.lv)has.add(o.userData.lv)});for(let l=2;l<=Math.min(L,9);l++)if(!has.has(l)&&WFB[l])WFB[l](g,m,a)}

function weaponModel(id,L){
 const g=new THREE.Group(),W=WEAPONS[id],col=new THREE.Color(W.col);
 if(id==='drone'){const n=L>=10?2:1;const pos=n===1?[[0,0,0]]:n===2?[[-.8,0,0],[.8,0,0]]:[[-.8,.5,0],[.8,.5,0],[-.8,-.5,0],[.8,-.5,0]];
  pos.forEach(p=>{const d=buildDrone(n===1?2:1.25,L);d.userData.tp=p;d.position.set(p[0],p[1],p[2]);d.rotation.y=Math.PI;g.add(d)});g.userData.drones=n;return g}
 const tint=c=>new THREE.Color(c).lerp(col,.1+L*.035);
 const m={col,L,body:M(tint(0x4a5260).getHex(),{emissive:col.clone().multiplyScalar(.015*L).getHex()}),plate:M(tint(0x6c7686).getHex()),dark:MS(0x23262d),metal:MS(0x8a929c),
  glow:new THREE.MeshBasicMaterial({color:col.clone().multiplyScalar(1.05+L*.06)}),acc:M(col.getHex()),gold:M(0xffd27a,{emissive:0x3a2a00})};
 const f=WDES[id]||WDES.blaster,a=f(g,m,L);wKit(g,m,L,a);wFill(g,m,L,a);if(L>=10&&WX10[id])WX10[id](g,m,a);return g}
const EVOTXT={blaster:{5:'Doppia canna: colpi alternati sinistra e destra',10:'Colpi critici: 15% di danno doppio'},ventaglio:{5:'Sette colpi per raffica',10:'Nove colpi per raffica'},perforante:{6:'Secondo raggio parallelo'},mortaio:{8:'Due granate per lancio'},ricerca:{5:'Due missili per lancio',10:'Tre missili per lancio'},drone:{10:'Due droni con missili esplosivi'}};
const dirOf=p=>{const v=p.clone();if(v.length()<.15)v.set(rnd(-1,1),rnd(-.4,1),rnd(-1,1));return v.normalize()};
function quickEvo(q){const W=WEAPONS[q.id];if(SV.sel===q.id||q.id==='drone'){mountWeapon(true);updateDrones()}barDirty=true;lvupIds.add(q.id);
 fx.ring(R.x,.05,0,W.col,2.6,.5);fx.spark(R.x,1,0,W.col,14,5);dmgNum(R.x,2.2,0,`${W.name} Lv.${q.to}`,W.col,'st');SND.blip();HAPT.play([9,30,9])}
function startEvo(q){SV.evoSeen=1;
 evoCalm=!!(AR.chain||(arena&&arena.bd===2)||phase==='exit');/* evoluzione dopo il boss: campo vuoto, si riprende senza 3-2-1 */
 for(const d of DN){d.el.style.display='none';DNP.push(d.el)}DN.length=0;PP.fade=1;state='evo';touching=false;dragId=null;show('evo');retrig(ui('evo'),'go');clearTimeout(bannerTO);ui('banner').className='';ui('hud').hidden=true;flashScreen('#fff',1,.45);
 const W=WEAPONS[q.id],col=W.col;
 for(const m of[rayMat,pedRim.material,grid.material,scanP.material,coreH.material,hRings[0].material,hRings[1].material])m.color.setHex(col);pedTicks.children.forEach(c=>c.material=ADDM(col));eRim.color.setHex(col);boltReset();evoBgCol(col);links.forEach(l=>{l.material.color.setHex(col);l.visible=false});shock.forEach(s=>s.visible=false);
 while(pivot.children.length)pivot.remove(pivot.children[0]);EG.clear();evReset();
 const a=weaponModel(q.id,q.from),b=weaponModel(q.id,q.to);pivot.add(a,b);
 const box=new THREE.Box3().setFromObject(b),sz=box.getSize(new V3()),c=box.getCenter(new V3());
 const k=2.05/Math.max(sz.x,sz.y,sz.z);pivot.scale.setScalar(k);a.position.sub(c);b.position.sub(c);pivot.rotation.set(.22,0,0);
 const parts=g=>g.children.map(o=>({o,home:o.position.clone(),hs:o.scale.clone(),hr:o.rotation.clone(),dir:dirOf(o.position),spin:new V3(rnd(-2.5,2.5),rnd(-2.5,2.5),rnd(-2.5,2.5))}));
 const nw=[];b.traverse(o=>{if(o.userData.lv===q.to&&o!==b)nw.push({o,hs:o.scale.clone(),done:false})});
 const nset=new Set(nw.map(n=>n.o));
 const aP=parts(a),bP=parts(b).filter(p=>!nset.has(p.o));
 const split=q.id==='drone'&&q.from<10&&q.to>=10;
 bP.forEach((p,i)=>{p.i=i;if(split){const old=a.userData.drones;p.start=old===1?new V3(0,0,0):new V3(p.home.x,0,0);p.srot=p.hr.clone()}else{p.start=p.home.clone().add(p.dir.clone().multiplyScalar(1.7));p.srot=new THREE.Euler(p.hr.x+rnd(-2,2),p.hr.y+rnd(-2,2),p.hr.z+rnd(-2,2))}p.o.scale.setScalar(.0001)});
 /* vista esplosa: posizioni allargate dal centro + strati verticali alternati, rotazione contenuta */
 aP.forEach((p,i)=>{p.i=i;p.ex=p.home.clone().multiplyScalar(1.65);p.ex.y+=((i%3)-1)*.3+(p.home.y>=0?.1:-.1);p.rs=new V3(rnd(-.35,.35),rnd(-.5,.5),rnd(-.35,.35))});
 evHolo(a,[EVX.mA,EVX.mS]);evHolo(b,[EVX.mB,EVX.mG]);
 /* fantasmi dei pezzi nuovi (solo i piu' esterni: un gruppo nuovo contiene gia' i suoi pezzi) */
 const anc=o=>{for(let q2=o.parent;q2;q2=q2.parent)if(nset.has(q2))return true;return false};
 nw.forEach(n=>{if(anc(n.o)||!n.o.parent)return;const fm=new THREE.MeshBasicMaterial({color:new THREE.Color(col).multiplyScalar(HG*.6),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),
  lmat=new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});EVX.gm.push(fm,lmat);
  const g=evGhost(n.o,fm,lmat);g.scale.copy(n.hs);g.visible=false;n.o.parent.add(g);n.gh=g;n.gf=fm;n.gl=lmat});
 nw.forEach(n=>n.o.scale.setScalar(.0001));
 a.scale.setScalar(.6);
 const nwEnd=nw.length?.85+(nw.length-1)*.07+.35:0,doneT=Math.min(1.5,Math.max(.95,.5+bP.length*.035+.1,nwEnd+.1));
 evo={q,a,b,aP,bP,nw,split,t:0,ready:false,boom:false,lab:-1,spin:.35,phi:EVF-.3,trauma:0,col,doneT,ms:q.to%5===0,hb:0,cp:0,gl:doneT-.05,yT:1.15,yB:-1.15};
 const nEl=ui('evoN');nEl.textContent='';[...W.name.toUpperCase()].forEach((ch,i)=>{const s=document.createElement('span');s.style.setProperty('--i',i);s.textContent=ch===' '?'\u00a0':ch;nEl.append(s)});
 ui('evoLv').innerHTML=`<span class="lo">Lv.${q.from}</span><span class="la">→</span><span class="ln">Lv.${q.to}</span>`;ui('evoLv').classList.remove('up');ui('evoLv').classList.toggle('mx',q.to>=10);
 let sp=(EVOTXT[q.id]||{})[q.to];if(q.to===10){const boost=Math.round((wDmgScale(q.id,10)/wDmgScale(q.id,q.from)-1)*100);const mastery=$t('Potenza massima: +'+boost+'% danno base','Max power: +'+boost+'% base damage');sp=sp?sp+' · '+mastery:mastery}ui('evoInfo').textContent=sp||'';ui('evoInfo').classList.toggle('new',!!sp);ui('evoInfo').hidden=!sp;
 const isD=q.id==='drone',dm=L=>wDmgScale(q.id,L),rm=L=>1+.06*(L-1),dn=L=>L>=10?2:1;
 const rows=[['Danno',dm(q.from)/dm(10),dm(q.to)/dm(10),`+${Math.round((dm(q.to)/dm(q.from)-1)*100)}%`],['Cadenza',rm(q.from)/1.54,rm(q.to)/1.54,`+${Math.round((rm(q.to)/rm(q.from)-1)*100)}%`]];
 if(isD)rows.push(['Droni',dn(q.from)/4,dn(q.to)/4,`${dn(q.to)}`]);
 ui('evoSt').innerHTML=rows.map((r,i)=>`<div style="--i:${i}"><span>${$t(r[0],{Danno:'Damage',Cadenza:'Fire rate',Droni:'Drones'}[r[0]])}</span><span class="tr"><i style="transform:scaleX(${r[1]})"></i><em style="transform:scaleX(${r[1]});transition-delay:${(.15+i*.12).toFixed(2)}s" data-to="${r[2]}"></em></span><b>${r[0]==='Droni'?dn(q.from):'+0%'}</b></div>`).join('');
 const bs=ui('evoSt').querySelectorAll('b');evo.rows=rows.map((r,i)=>r[0]==='Droni'?{el:bs[i],a:dn(q.from),b:dn(q.to),f:v=>''+Math.round(v)}:{el:bs[i],a:0,b:parseInt(r[3].slice(1)),f:v=>'+'+Math.round(v)+'%'});
 evo.readyT=doneT+(sp?.75:.45);
 ui('evoSt').style.setProperty('--wc',hex(col));
 for(const id of['evoInfo','evoSt','evoGo'])ui(id).classList.remove('on');ui('evoGo').hidden=true;
 core.visible=false;coreH.visible=false;scanP.visible=false;
 setEvoLab(0);SND.evo.start();
}
const LABS=['ANALISI ARMA','SMONTAGGIO','RICOSTRUZIONE','EVOLUZIONE COMPLETATA'],LABS_EN=['WEAPON SCAN','DISASSEMBLY','REBUILD','EVOLUTION COMPLETE'];
const EVF=Math.PI-.5;/* angolo finale rispetto alla camera: tre quarti frontale (PI = canna verso la camera, 0 = di spalle) */
function setEvoLab(i){if(evo.lab===i)return;evo.lab=i;const el=ui('evoPh');el.textContent=EN?LABS_EN[i]:LABS[i];retrig(el,'on');
 [...ui('evoSteps').children].forEach((s,k)=>{s.classList.toggle('on',k<i||i===3);s.classList.toggle('cur',k===i&&i<3)})}
function evoText(e,tt){const d=e.doneT;
 if(tt>=d&&!e.k3){e.k3=1;setEvoLab(3);SND.evo.done()}
 if(tt>=d+.1&&!e.kI){e.kI=1;ui('evoInfo').classList.add('on')}
 if(false&&tt>=d+.35&&!e.kS){e.kS=1;ui('evoSt').classList.add('on');ui('evoSt').querySelectorAll('em').forEach(m=>m.style.transform=`scaleX(${m.dataset.to})`)}
 if(false)e.rows.forEach((r,i)=>{if(r.end)return;const u=sat((tt-d-.5-i*.12)/.5);r.el.textContent=r.f(lerp(r.a,r.b,1-(1-u)**3));if(u>=1){r.end=1;r.el.classList.add('hit');SND.blip()}});
 if(tt>=e.readyT&&!e.ready){e.ready=true;ui('evoGo').hidden=false;ui('evoGo').classList.add('on')}}
function updEvo(dt){
 const e=evo,t=(e.t+=dt),col=e.col,X=EVX,BT=2.45,gc=e.ms?0xffd27a:col;
 let spin=.35;
 /* 0 · comparsa della vecchia arma */
 e.a.scale.setScalar(t<.35?lerp(.6,1,E.outB(t/.35)):1);
 /* 1 · ANALISI: lama di scansione che scende; sopra la lama l'arma diventa un ologramma a spigoli */
 X.sw.visible=false;
 if(t<BT){
  if(t<1.12){setEvoLab(0);const u=E.ioC(sat((t-.32)/.78)),s=lerp(e.yT,e.yB,u),on=t>.32;
   X.pS.constant=on?-s:-9;X.pB[0].constant=-(s-.05);X.pB[1].constant=s+.05;
   X.mA.color.setHex(col).multiplyScalar(HG*.9);X.mA.opacity=on?1:0;X.mS.color.setHex(0xffffff).multiplyScalar(HG*1.4);X.mS.opacity=on?1:0;
   if(on){evSprite(X.sw,0,s,0,3.4,.16,.75*E.bell(sat((t-.32)/.78)),col,HG*.7);
    e.scT=(e.scT||0)-dt;if(e.scT<=0){e.scT=.075;SND.evo.scan()}
    if(Math.random()<dt*30){const a=rnd(0,6.283),r=rnd(.35,1);EG.add({x:Math.cos(a)*r,y:s,z:Math.sin(a)*r,vx:Math.cos(a)*.6,vy:rnd(-.1,.3),vz:Math.sin(a)*.6,drag:2,life:.35,s0:.045,s1:0,c:CC(Math.random()<.5?0xffffff:col)})}}}
  else{X.pS.constant=9;X.mS.opacity=0;
   /* aggancio: l'ologramma lampeggia bianco e torna al colore dell'arma */
   if(!e.lk){e.lk=1;SND.evo.lock();e.lkT=t}
   const lu=sat((t-e.lkT)/.3),dr=sat((t-1.95)/.3),fl=t>1.95&&Math.random()<.25?.45:1;
   X.mA.color.setHex(0xffffff).lerp(CC(col),t<1.35?lu:1-dr*.7).multiplyScalar(HG*(t<1.35?1.4-.8*lu:.6+.5*dr));X.mA.opacity=(t<1.35?1:.75)*fl*(1-sat((t-2.2)/.2));
   if(t<1.6)evSprite(X.rings[2],0,0,0,2.2+1.6*lu,2.2+1.6*lu,.55*(1-lu),col,HG*.6);else X.rings[2].visible=false}
 }else X.mA.opacity=0;
 /* 2 · SMONTAGGIO: vista esplosa ordinata (pezzi che si allontanano dal centro, a strati), filamenti d'energia verso il nucleo */
 if(t>=1.35&&t<2.25){setEvoLab(1);const dr=sat((t-1.95)/.3);spin=lerp(.45,2.6,dr*dr);
  for(const p of e.aP){const u=E.outC(sat((t-1.35-p.i*.018)/.55)),j=.018*dr;
   p.o.position.copy(p.home).lerp(p.ex,u);if(dr>0)p.o.position.set(p.o.position.x+rnd(-j,j),p.o.position.y+rnd(-j,j),p.o.position.z+rnd(-j,j));
   p.o.rotation.set(p.hr.x+p.rs.x*u,p.hr.y+p.rs.y*u,p.hr.z+p.rs.z*u)}
  if(!e.chS){e.chS=1;for(let k=0;k<4;k++)setTimeout(()=>SND.evo.clank(k),k*95)}
  if(t>=1.95&&!e.chG){e.chG=1;SND.evo.charge()}
  /* energia che scorre dai pezzi al nucleo */
  if(dr>0)for(let i=0;i<Math.ceil(dt*70*dr);i++){const p=e.aP[rint(0,e.aP.length-1)];p.o.getWorldPosition(X.v);const L=rnd(.22,.32);EG.add({x:X.v.x,y:X.v.y,z:X.v.z,vx:-X.v.x/L,vy:-X.v.y/L,vz:-X.v.z/L,life:L,s0:.06,s1:.015,str:2,c:CC(Math.random()<.45?0xffffff:col)})}
  if(Math.random()<dt*(1.5+14*dr)){BV0.copy(runit()).multiplyScalar(rnd(2.2,3));BV1.set(0,0,0);boltSpawn(BV0,BV1,.3,rnd(.09,.14),Math.random()<.5?0xffffff:col,.026)}}
 /* 2b · implosione: i pezzi vengono risucchiati nel nucleo */
 if(t>=2.25&&t<BT){const v=E.inC(sat((t-2.25)/.2));spin=6.5;
  for(const p of e.aP){p.o.position.copy(p.ex).multiplyScalar(1-v);p.o.scale.copy(p.hs).multiplyScalar(Math.max(.0001,1-v))}
  e.trauma=Math.max(e.trauma,v*.45);
  if(Math.random()<dt*35){BV0.copy(runit()).multiplyScalar(rnd(1.6,2.6));BV1.set(0,0,0);boltSpawn(BV0,BV1,.36,rnd(.07,.11),Math.random()<.6?0xffffff:col)}}
 /* filamenti pezzo -> nucleo (linee sottili che tremolano) */
 {const ta=t<BT?sat((t-1.62)/.3)*(1-sat((t-2.25)/.15)):0,pa=X.teth.geometry.attributes.position;let n=0;
  if(ta>0){for(const p of e.aP){if(n>=96)break;p.o.getWorldPosition(X.v);pa.setXYZ(n*2,X.v.x,X.v.y,X.v.z);pa.setXYZ(n*2+1,0,0,0);n++}pa.needsUpdate=true}
  X.teth.geometry.setDrawRange(0,n*2);X.teth.material.color.setHex(Math.random()<.2?0xffffff:col).multiplyScalar(HG*(.35+.5*sat((t-1.95)/.3)));X.teth.material.opacity=ta*(Math.random()<.15?.4:1)}
 /* nucleo: cristallo che gira + due bagliori morbidi che battono come un cuore sempre piu' veloce */
 {const ck=sat((t-1.5)/.95);
  if(t>1.5&&t<BT){const f=lerp(1.6,9,ck*ck);e.hb+=dt*f;if(e.hb>=1){e.hb-=1;e.cp=1;SND.evo.beat(ck)}}
  e.cp=Math.max(0,e.cp-dt*6);const P=1+.28*e.cp;
  if(t>1.55&&t<BT){core.visible=true;core.scale.setScalar((.05+.3*ck)*P);core.rotation.y+=dt*(3+9*ck);core.rotation.x+=dt*2;
   evSprite(X.cw,0,0,0,(.3+.85*ck)*P,(.3+.85*ck)*P,.9,0xffffff,HG*.8);evSprite(X.cg,0,0,0,(.9+2.6*ck)*P,(.9+2.6*ck)*P,.42*ck,col,HG*.45);
   evSprite(X.fl,0,0,0,1.5+6*ck*ck,.22+.12*ck,.45*ck*ck,gc,HG*.8)}}
 /* 3 · ESPLOSIONE */
 if(t>=BT&&!e.boom){e.boom=true;e.a.visible=false;flashScreen('#fff',.6,.45);
  for(let i=0;i<84;i++){const d=runit(),v=rnd(5,13);EG.add({x:0,y:0,z:0,vx:d.x*v,vy:d.y*v,vz:d.z*v,drag:2.2,life:rnd(.5,1),s0:rnd(.04,.1),s1:0,str:3,c:CC(i%3===0?0xffffff:i%3===1?col:gc)})}
  for(let i=0;i<8;i++){BV0.set(0,0,0);BV1.copy(runit()).multiplyScalar(rnd(2.6,4.4));boltSpawn(BV0,BV1,.3,rnd(.18,.32),i%2?0xffffff:(e.ms&&i%4===0?gc:col))}
  e.trauma=1;SND.evo.boom();if(e.ms)SND.evo.milestone(e.q.to);PP.ca=1;ui('evoLv').classList.add('up');setEvoLab(2);X.fring.visible=true}
 if(t>=BT){
  const tt=t-BT;spin=lerp(6,.55,E.outC(sat(tt/1.3)));
  core.scale.setScalar(Math.max(.0001,.4*(1-E.outC(sat(tt/.3)))));if(tt>.35)core.visible=false;
  evSprite(X.cw,0,0,0,1.6+tt*5,1.6+tt*5,1-sat(tt/.24),0xffffff,HG);evSprite(X.cg,0,0,0,3.4+tt*7,3.4+tt*7,.55*(1-sat(tt/.5)),col,HG*.55);
  evSprite(X.fl,0,0,0,9+tt*10,.5*(1-sat(tt/.7))+.06,1-sat(tt/.7),gc,HG*1.1);
  X.rings.forEach((r,i)=>{if(i===2&&!e.ms){r.visible=false;return}const u=(tt-i*.11)/.8;if(u<0||u>1){r.visible=false;return}const s=.4+E.outC(u)*(4.8-i*.5);evSprite(r,0,0,0,s,s,Math.pow(1-u,1.6),i===2?gc:i?col:0xffffff,HG*(i?.8:1))});
  {const u=sat(tt/1.1);X.fring.visible=u<1;X.fring.scale.setScalar(.6+E.outC(u)*7.5);X.fring.material.opacity=Math.pow(1-u,2.2);X.fring.material.color.setHex(gc).multiplyScalar(HG*.55)}
  e.bP.forEach(p=>{const u=sat((tt-p.i*.035)/.5),k=E.outB(u),m=E.outC(u);if(u>.75&&!p.snd){p.snd=1;if(p.i<8)SND.evo.part(p.i)}
   if(u>=.97&&!p.wd&&!e.split){p.wd=1;if(p.i<16){p.o.getWorldPosition(X.v);for(let i=0;i<5;i++){const d=runit(),v=rnd(1.2,3);EG.add({x:X.v.x,y:X.v.y,z:X.v.z,vx:d.x*v,vy:d.y*v+1,vz:d.z*v,g:-6,drag:2,life:.3,s0:.045,s1:0,c:CC(i%2?0xffffff:col)})}}}
   p.o.position.lerpVectors(p.start,p.home,e.split?E.outB(sat((tt-.1)/.8)):m);p.o.rotation.set(lerp(p.srot.x,p.hr.x,m),lerp(p.srot.y,p.hr.y,m),lerp(p.srot.z,p.hr.z,m));p.o.scale.copy(p.hs).multiplyScalar(Math.max(.0001,e.split?Math.min(1,u*3):k))});
  if(e.split){const pairs=[];const ch=e.bP.map(p=>p.o);if(ch.length===2)pairs.push([ch[0],ch[1]]);else if(ch.length===4)pairs.push([ch[0],ch[2]],[ch[1],ch[3]]);
   const lu=sat((tt-.1)/.9);pairs.forEach((pr,i)=>{const l=links[i],A=pr[0].getWorldPosition(X.v),B=pr[1].getWorldPosition(X.w);l.visible=lu>0&&lu<1;l.position.copy(A).add(B).multiplyScalar(.5);l.lookAt(B);l.scale.set(.06*(1-lu)+.01,.06*(1-lu)+.01,A.distanceTo(B)+.001);l.material.opacity=1-lu;if(Math.random()<dt*30)EG.add({x:l.position.x,y:l.position.y,z:l.position.z,vx:rnd(-1,1),vy:rnd(-1,1),vz:rnd(-1,1),life:.3,s0:.06,s1:0,c:CC(col)})})}
  /* progetto luminoso: gli spigoli della nuova arma brillano mentre si ricompone, poi si spengono */
  X.mB.color.setHex(col).multiplyScalar(HG*.4);X.mB.opacity=.85*(1-sat((tt-.3)/.8));
  /* pezzi nuovi: prima il fantasma (ologramma che si accende e sfarfalla), poi il pezzo vero con lampo e anello */
  e.nw.forEach((n,j)=>{const pt=.85+j*.07,u=sat((tt-pt)/.35);
   if(n.gh){const gu=sat((tt-pt+.45)/.45),go=gu*(1-sat((tt-pt)/.22));n.gh.visible=go>.01;
    if(go>0&&!n.gs){n.gs=1;SND.evo.ghost(j)}n.gf.opacity=go*(.04+.025*Math.sin(tt*40+j));n.gl.opacity=go*(Math.random()<.12?.35:.9);n.gl.color.setHex(0xffffff).lerp(CC(col),.35+gu*.5).multiplyScalar(HG*.75)}
   if(u>0&&!n.done){n.done=true;const pp=EVX.pops[j%6];n.o.getWorldPosition(X.v);pp.x=X.v.x;pp.y=X.v.y;pp.z=X.v.z;pp.t=t;
    for(let i=0;i<10;i++){const d=runit(),v=rnd(2.5,5.5);EG.add({x:X.v.x,y:X.v.y,z:X.v.z,vx:d.x*v,vy:d.y*v,vz:d.z*v,drag:3,life:.4,s0:.06,s1:0,str:2,c:CC(i%4===0?0xffffff:i%2?col:gc)})}SND.evo.pop(j)}
   n.o.scale.copy(n.hs).multiplyScalar(Math.max(.0001,E.outB(u)))});
  for(const pp of X.pops){if(pp.t<0)continue;const u=(t-pp.t)/.5;if(u>1){pp.t=-1;pp.g.visible=pp.r.visible=false;continue}
   evSprite(pp.g,pp.x,pp.y,pp.z,.25+.5*E.outC(u),.25+.5*E.outC(u),.5*(1-u)*(1-u),col,HG*.35);evSprite(pp.r,pp.x,pp.y,pp.z,.15+1.1*E.outC(u),.15+1.1*E.outC(u),Math.pow(1-u,1.3),gc,HG*.8)}
  if(e.b.userData.halo)e.b.userData.halo.rotation.z+=dt*2;wX10(e.b.userData.x10,tt);
  const pulse=tt>1.2?1+.03*Math.sin((tt-1.2)*4):1;e.b.scale.setScalar(pulse);
  /* riflesso: una fascia di spigoli bianchi corre lungo l'arma (alla fine, poi ogni 3,4 s) */
  {const gu=(tt-e.gl)/.62;if(gu>=1){e.gl+=3.4;e.glN=(e.glN||0)+1}
   if(gu>=0&&gu<1){if(e.glS!==e.gl){e.glS=e.gl;if(!e.glN)SND.evo.glint()}
    X.v.set(0,0,1).applyQuaternion(pivot.quaternion);X.v.y+=.45;X.v.normalize();const m=lerp(-1.4,1.4,E.ioC(gu)),w=.075;
    X.pG[0].normal.copy(X.v);X.pG[0].constant=-(m-w);X.pG[1].normal.copy(X.v).negate();X.pG[1].constant=m+w;
    X.mG.color.setHex(0xffffff).multiplyScalar(HG*(e.glN?.8:1.15));X.mG.opacity=E.bell(gu)}else X.mG.opacity=0}
  /* a riposo: archi elettrici sull'arma e pulviscolo luminoso che sale lento */
  if(tt>1.3){e.arcT=(e.arcT==null?.4:e.arcT)-dt;if(e.arcT<=0){e.arcT=rnd(.35,.9);boltOnWeapon(e.b,col);if(Math.random()<.3)boltOnWeapon(e.b,col)}
   if(Math.random()<dt*14){const a=rnd(0,6.283),r=rnd(.9,2.1);EG.add({x:Math.cos(a)*r,y:rnd(-1.3,-.2),z:Math.sin(a)*r,vx:-Math.sin(a)*.25,vy:rnd(.35,.7),vz:Math.cos(a)*.25,life:rnd(1.8,2.8),s0:rnd(.03,.05),s1:0,c:CC(Math.random()<.35?0xffffff:(e.ms&&Math.random()<.3?gc:col))})}}
  evoText(e,tt);
 }
 /* pozza di luce sotto l'arma: tenue, si accende col nucleo e con l'esplosione, a riposo respira */
 {const ck=sat((t-1.5)/.95),tt=t-BT,fk=t<BT?.22+.5*ck*ck+.25*e.cp:.3+1.1*Math.exp(-tt*2.2)+.06*Math.sin(tt*2.6);
  X.floor.scale.setScalar(t<BT?3.2+1.2*ck:3.6+2*Math.exp(-tt*1.5));X.floor.material.color.setHex(col).multiplyScalar(HG*.13*fk);X.floor.material.opacity=1}
 const cA=.5+t*.07;
 if(t<BT){e.spin=damp(e.spin,spin,6,dt);e.phi+=e.spin*dt}
 else{const tt=t-BT,D=1.9;if(e.phB==null){e.phB=e.phi;const tw=2*Math.PI;e.phT=e.phi+tw+(((EVF-e.phi)%tw)+tw)%tw}
  const u=sat(tt/D);e.phi=u<1?lerp(e.phB,e.phT,1-(1-u)*(1-u)):e.phT+.32*(1-Math.cos((tt-D)*.7))}
 pivot.rotation.y=cA+e.phi;
 /* camera: avvicinamento lento durante la carica, contraccolpo all'esplosione, posa finale piu' bassa */
 e.trauma=Math.max(0,e.trauma-dt*2);const sh=e.trauma*e.trauma;let rad,cy,fk=0;
 if(t<1.35){rad=lerp(7.9,7.5,E.ioC(sat(t/1.35)));cy=2.05}
 else if(t<BT){const u=E.ioC(sat((t-1.35)/1.1));rad=lerp(7.5,6.9,u);cy=lerp(2.05,1.45,u)}
 else{const tt=t-BT,k=E.outC(sat(tt/.32)),s2=E.ioC(sat((tt-.32)/1.6));rad=lerp(lerp(6.9,8.3,k),7.1,s2);cy=lerp(lerp(1.45,2.35,k),1.55,s2);fk=5*Math.exp(-tt*4)}
 const ang=cA,a=APP.w/APP.h;evoCam.aspect=a;evoCam.fov=(a<.8?50:36)+fk;evoCam.updateProjectionMatrix();
 evoCam.position.set(Math.sin(ang)*rad+sh*.3*Math.sin(t*53),cy+.12*Math.sin(t*.8)+sh*.3*Math.sin(t*47),Math.cos(ang)*rad);evoCam.lookAt(0,-.12,0);
 for(const m of[X.mA,X.mS,X.mB,X.mG,X.teth.material])m.visible=m.opacity>.003;/* spigoli spenti = niente draw call */
 evoBgUpd(t,dt);boltUpd(dt);EG.update(dt,0);
}
function mountWeapon(big){
 const id=SV.sel==='drone'?'blaster':SV.sel,L=(SV.weapons[id]||{lvl:1}).lvl,key=id+L;
 R.pad.visible=!!SV.weapons.drone;
 if(R.wkey===key&&!big)return;
 if(R.wm)R.bar.remove(R.wm);
 let w=R.wcache[key];
 if(!w){const m=weaponModel(id,L),h=m.userData.halo;if(h)m.remove(h);/* arma montata: registrata nel batcher piu' sotto */
  const b=new THREE.Box3().setFromObject(m),sz=b.getSize(new V3()),c=b.getCenter(new V3()),k=.95/Math.max(sz.x,sz.y,sz.z);
  m.position.set(-c.x,-c.y,-b.max.z);w=new THREE.Group();w.add(m);w.position.z=-.1;
  if(h){h.position.set(0,0,c.z-b.max.z);w.userData.halo=h;w.add(h)}
  w.userData.k=k;w.userData.muz=-.1+(b.min.z-b.max.z)*k;R.wcache[key]=w}
 if(w.userData.halo)w.userData.halo.scale.setScalar(.75/w.userData.k);
 R.wm=w;R.wkey=key;heroize(w);btReg(w);R.bar.add(w);R.muzZ=w.userData.muz-.03;R.wk=w.userData.k;R.wpop=0;w.scale.setScalar(.001);
 const col=WEAPONS[id].col;
 if(state==='menu'&&!big)return;if(SND.ready)SND.servo();
 fx.flash(0,0,R.muzZ*.5,col,big?1.6:.8,big?.4:.22,R.bar);
 if(R.g.visible){const p=new V3(0,0,R.muzZ*.5).applyMatrix4(R.bar.matrixWorld);fx.spark(p.x,p.y,p.z,col,big?18:8,big?5:3,{scroll:0});
  if(big){fx.ring(R.x,.05,0,col,2.4,.5);R.hop=1;SND.lvup()}}
}
function endEvo(){flashScreen('#fff',.7,.4);evo=null;EG.clear();barDirty=true;mountWeapon(true);updateDrones()}
let evoCalm=false;
/* chiusura dell'evoluzione: col boss appena sconfitto si torna subito in gioco (lo stesso tocco guida e spara), altrimenti 3-2-1 */
function resumeEvo(){endEvo();if(evoCalm){evoCalm=false;state='play';R.rev=0;show(null);ui('hud').hidden=false}else beginCount()}

/* ================= MERCANTE ================= */
let sayTO=0;
/* testo a macchina da scrivere: il resto della frase c'e' gia', invisibile, cosi' il fumetto ha subito l'altezza finale
   e le parole non saltano alla riga dopo mentre compaiono */
function sayText(t){if(window.__txtLog)window.__txtLog.push('Z:'+t);const p=ui('say');clearInterval(sayTO);p.innerHTML='<span></span><span class="gh"></span>';const a=p.firstChild,g=p.lastChild;g.textContent=t;let i=0;
 /* frasi lunghe: carattere un filo piu' piccolo finche' stanno su due righe, cosi' il fumetto non scende sul viso di Zarko (una misura per frase) */
 p.className='';for(const c of['l2','l3']){const cs=getComputedStyle(p);if(p.offsetHeight<=parseFloat(cs.lineHeight)*2.4)break;p.className=c}
 sayTO=setInterval(()=>{i++;a.textContent=t.slice(0,i);g.textContent=t.slice(i);if(i%2===0&&/[a-zà-ù]/i.test(t[i-1]))SND.blip();if(i>=t.length)clearInterval(sayTO)},24)}
function openShop(){
 runCk(cycle+1);state='shop';touching=false;dragId=null;
 /* D1: a ogni sosta Zarko ricarica gratis tutte le armi */
 let rl=0;for(const id in SV.weapons){const w=SV.weapons[id];if(w.cond<100){w.cond=100;rl++}}if(rl){barDirty=true;setTimeout(()=>toast($t('Zarko ha fatto il pieno a tutte le armi','Zarko refilled every weapon'),'good'),900)}
 if(SV.tut===1)SV.tut=2;tabsUnlock();save();shopItems=zItems();
 zOpen();SND.shopBell();ui('sCyc').textContent=cycle+1;setTab(ui('shop'),'me');renderShop(true);show('shop');ui('hud').hidden=true;shopM.userData.r.lz.userData.r.st.wave=1.4;
}
/* A2: schede del mercante sbloccate quando servono: CAPACITA' con la prima arma comprata */
function tabsUnlock(){const own=WORDER.some(id=>id!=='blaster'&&SV.weapons[id]);const b=document.querySelector('#shop .tabs [data-t="of"]');if(b)b.hidden=!own}
function renderShop(stagger){
 ui('sC').textContent=NF(SV.coins);
 ui('zbar').innerHTML=zBarHTML();ui('items').innerHTML=zItemsHTML(stagger);
 ui('sArm').innerHTML=armCards();renderRep(stagger);
}
function renderRep(stagger){
 /* D1: la scheda MUNIZIONI e' diventata CAPACITA': le munizioni si ricaricano gratis a ogni sosta, qui si allarga il caricatore */
 const ids=WORDER.filter(id=>SV.weapons[id]&&id!=='blaster'&&id!=='drone'),up=ids.filter(id=>capLv(id)<CAPMAX&&SV.coins>=capCost(id));
 ui('ofDot').hidden=!up.length;
 ui('rep').innerHTML=`<div class="repall px"><p><b>${$t('Pieno gratis a ogni sosta','Free refill at every pit stop')}</b>${$t('Il blaster non si scarica mai. Qui allarghi il caricatore: +25% di colpi a livello, fino a +75%.','The blaster never runs dry. Here you enlarge the magazine: +25% shots per level, up to +75%.')}</p></div><div class="rows">`+(ids.length?ids.map((id,i)=>{const W=WEAPONS[id],L=capLv(id),cost=capCost(id),mx=L>=CAPMAX;
  return `<div class="wr px" data-r="${id}" style="--ic:${hex(W.col)};${stagger?`animation:iup .3s ${.05+i*.05}s steps(5) backwards`:''}"><span class="ic">${ICON[id]}</span><div><b>${W.name}<em>Lv.${SV.weapons[id].lvl}</em></b><div class="m2"><span>${$t('CAPACITÀ','CAPACITY')}</span><span class="tr"><i style="transform:scaleX(${(L+1)/(CAPMAX+1)});background:#7dffb0"></i></span><span style="color:#7dffb0">${100+25*L}%</span></div><small>${mx?$t('Caricatore al massimo','Magazine maxed'):$t(`Prossimo: ${125+25*L}% di colpi`,`Next: ${125+25*L}% shots`)}</small></div><button class="btn gold rp${!mx&&SV.coins<cost?' poor':''}" data-id="${id}" ${mx?'disabled':''}>${mx?'MAX':`<i class="cn"></i>${NF(cost)}`}</button></div>`}).join(''):`<p class="cap0">${$t('Compra un’arma per allargarne il caricatore.','Buy a weapon to enlarge its magazine.')}</p>`)+`</div>`;
}
ui('rep').addEventListener('click',e=>{
 const one=e.target.closest('.rp');if(!one||one.disabled)return;audio();
 const id=one.dataset.id;if(capLv(id)>=CAPMAX)return;const cost=capCost(id);
 zAct();if(SV.coins<cost){retrig(one,'no');SND.deny();zSay(zPick(ZK.poor),'sad',{manca:cost-SV.coins});toast($t('Monete insufficienti','Not enough coins'),'warn');return}
 spendC(cost);shownCoins=SV.coins;SV.cap[id]=capLv(id)+1;SV.weapons[id].cond=100;barDirty=true;zSpend(cost);zSay(zPick(ZK.rep),'happy');save();
 shopM.userData.r.lz.userData.r.st.happy=.7;renderShop(false);
 const row=ui('rep').querySelector(`[data-r="${id}"]`);if(row)retrig(row,'fix');SND.repair(0);
 retrig(ui('sCw'),'pop');toast($t(`${WEAPONS[id].name}: caricatore ${100+25*capLv(id)}%`,`${WEAPONS[id].name}: magazine ${100+25*capLv(id)}%`),'good');
});
ui('items').addEventListener('click',zClick);ui('zbar').addEventListener('click',e=>{if(e.target.closest('#rrB'))zReroll()});{const pk=()=>{if(state==='shop'){audio();zAct();if(ZS.rg>0)return;ZS.poke++;/* chi insiste lo irrita: normale, poi seccato, al 7o colpetto la sfuriata (zRageGo), poi resta offeso */if(ZS.poke===7){zRageGo();zSay(zPick(ZK.pokeMax))}else if(ZS.poke>7){shopM.userData.r.lz.userData.r.st.poke=.45;ZS.sulk=Math.max(ZS.sulk,5);zSay(zPick(ZK.pokeSulk));SND.mk('huff')}else{shopM.userData.r.lz.userData.r.st.poke=.45;zSay(zPick(ZS.poke>=4?ZK.pokeMore:ZK.poke),ZS.poke>=4?'sad':'laugh');SND.blip()}}};document.querySelector('#shop .bub').addEventListener('click',pk);ui('shop').addEventListener('click',e=>{if(!e.target.closest('.sheet,.bub,button,a')&&zarkoHit(e.clientX,e.clientY))pk()})}
function armCards(){
 return AORDER.filter(id=>SV.armors[id]!=null).map(id=>{const A=ARMORS[id],l=SV.armors[id];
  return `<div class="ar px${SV.worn===id?' on':''}" data-a="${id}" role="button" tabindex="0" aria-pressed="${SV.worn===id}" style="--ag:${hex(A.glow)}"><button class="ai" data-i="${id}" aria-label="${$t(`Scheda di ${A.name}: potere e statistiche`,`${A.name} card: power and stats`)}"><svg viewBox="0 0 8 10" shape-rendering="crispEdges" fill="currentColor"><rect x="3" y="0" width="2" height="2"/><rect x="2" y="3" width="3" height="1"/><rect x="3" y="4" width="2" height="5"/><rect x="2" y="9" width="4" height="1"/></svg></button><span class="sw"><i style="background:${hex(A.col[0])}"></i><i style="background:${hex(A.col[1])}"></i><i style="background:${hex(A.glow)}"></i></span><b>${A.name}</b>${A.tag?`<i class="tg">${A.tag}</i>`:''}${id==='telaio'?`<small>${$t('Base, non evolve','Stock, no upgrades')}</small>`:`<span class="pr"><em>Lv.${l}</em><span class="pips">${[1,2,3].map(k=>`<i class="${k<=l?'f':''}"></i>`).join('')}</span></span><small class="pz${l>=3?' ok':''}">${l>=3?(SV.worn===id?$t('Potere attivo','Power active'):$t('Potere pronto','Power ready')):$t('Potere al Lv.3','Power at Lv.3')}: <u>${A.pas.split(':')[0]}</u></small>`}</div>`}).join('');
}
/* scheda dell'armatura (Hangar e mercante): statistiche col livello, cosa da' ogni livello, potere spiegato per intero, storia */
let arDid=null;
function arOpen(id){const A=ARMORS[id],l=SV.armors[id];if(!A||l==null)return;arDid=id;const base=id==='telaio',worn=SV.worn===id,lb=Math.min(l,2);
 const [pn,pd0]=base?['','']:[A.pas.split(':')[0],A.pas.slice(A.pas.indexOf(':')+1).trim()],pd=pd0.charAt(0).toUpperCase()+pd0.slice(1)+(/[.!]$/.test(pd0)?'':'.');
 const st=base?'':l>=3?(worn?['on',$t('ATTIVO','ACTIVE'),$t('Funziona finché la indossi.','Works as long as you wear it.')]:['rd',$t('PRONTO','READY'),$t('Si attiva quando la indossi.','Kicks in when you wear it.')]):['lk',$t('BLOCCATO','LOCKED'),$t(`Si sblocca al Lv.3: ${3-l===1?'manca 1 livello':'mancano '+(3-l)+' livelli'}, le evoluzioni le vende Zarko.`,`Unlocks at Lv.3: ${3-l===1?'1 level':(3-l)+' levels'} to go. Zarko sells the upgrades.`)];
 const lad=base?'':[[1,$t('Difesa +5%, salute +15','Defense +5%, health +15')],[2,$t('Difesa +5%, salute +15','Defense +5%, health +15')],[3,$t('Potere: ','Power: ')+pn]].map(([k,t])=>`<li class="${k<=l?'ok':''}${k===l+1?' nx':''}"><em>Lv.${k}</em><span>${t}</span><i>${k<=l?'✓':k===l+1?$t('PROSSIMO','NEXT'):''}</i></li>`).join('');
 const pane=ui('arD').querySelector('.pn');pane.style.setProperty('--c',hex(A.glow));
 ui('arT').innerHTML=`<div class="arH"><span class="sw">${[A.col[0],A.col[1],A.glow].map(c=>`<i style="background:${hex(c)}"></i>`).join('')}</span><span class="bxTag">${base?$t('Telaio di serie','Stock frame'):$t('Armatura · ','Armor · ')+PLANETS[A.pl].name}</span><h3>${A.name}</h3>${A.tag?`<p class="arTg">${A.tag}</p>`:''}</div>`+
  (base?`<p class="bxS">${$t('Il telaio di serie: nessuna protezione in più e nessun potere. Le armature si comprano da Zarko, una per pianeta.','The stock frame: no extra protection and no power. Armor is sold by Zarko, one set per planet.')}</p>`:
  `<div class="arP${st[0]==='on'?' on':st[0]==='lk'?' lk':''}"><div class="arPh"><span>${$t('POTERE','POWER')}</span><b>${pn}</b><i class="ch ${st[0]}">${st[1]}</i></div><p>${pd}</p><small>${st[2]}</small></div>`+
  `<div class="arS"><div><span>${$t('DIFESA','DEFENSE')}</span><b>+${Math.round((A.def+lb*.05)*100)}%</b></div><div><span>${$t('SALUTE','HEALTH')}</span><b>+${A.hp+lb*15}</b></div><div><span>${$t('LIVELLO','LEVEL')}</span><b>Lv.${l}<small> / 3</small></b></div></div>`+
  `<div class="bxSec"><h4>${$t('Livelli','Levels')}</h4><ul class="arL">${lad}</ul></div>`)+
  (A.lore?`<div class="bxSec"><h4>${$t('Origine','Origin')}</h4><p>${A.lore}</p></div>`:'')+
  `<button class="btn${worn?' off':''}" id="arW" ${worn?'disabled':''}>${worn?$t('INDOSSATA','EQUIPPED'):$t('INDOSSA','EQUIP')}</button>`;
 ui('arD').hidden=false;retrig(pane,'in');pane.scrollTop=0}
function arClose(){ui('arD').hidden=true;arDid=null}
ui('arD').addEventListener('click',e=>{if(e.target.closest('#arX')||e.target.classList.contains('bk')){audio();if(state==='menu')SND.home('close');else SND.tab();arClose();return}
 if(e.target.closest('#arW')&&arDid){const id=arDid;arClose();wearId(id)}});
function setTab(root,t){root.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));root.querySelectorAll('.tp').forEach(p=>p.hidden=p.dataset.p!==t)}
document.querySelectorAll('.tabs').forEach(nav=>nav.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;audio();SND.tab();setTab(nav.closest('.sheet'),b.dataset.t);
 /* al mercante: la prima volta per sosta in MUNIZIONI o ARMATURE, Zarko spiega la scheda */
 if(state==='shop'){zAct();const t=b.dataset.t;if(ZK.tab[t]&&!ZS.tabs[t]){ZS.tabs[t]=1;zSay(zPick(ZK.tab[t]),'show')}}}));
function armorFx(){
 R.hop=1;const g=R.g.visible?R.x:0;const m=efxNew('ring',ARMORS[SV.worn].glow);m.position.set(g,.05,0);m.rotation.x=-Math.PI/2;
 efxAdd(m,.9,(m,u)=>{m.position.y=.05+E.ioC(u)*1.7;m.scale.setScalar(1.05-u*.25);m.material.opacity=E.bell(u)});
 for(let i=0;i<24;i++){const a=i/24*Math.PI*2;FXG.add({x:g+Math.cos(a)*.9,y:rnd(.1,1.6),z:Math.sin(a)*.9,vx:Math.cos(a)*.5,vy:rnd(.5,1.5),vz:Math.sin(a)*.5,life:rnd(.4,.8),s0:.07,s1:0,c:CC(ARMORS[SV.worn].glow)})}
 if(state==='menu')SND.home('armor');else SND.armor();
}
function wearId(id){if(state==='menu'){audio();if(SV.worn===id||SV.armors[id]==null){SND.home(SV.worn===id?'tick':'deny');return}}if(SV.worn===id||SV.armors[id]==null)return;const r=state==='shop'?hp/maxHP():1;SV.worn=id;R.iriN=0;R.iriPulse=0;applyLook();armorFx();if(state==='menu'&&ARMORS[id])hgPulse(ARMORS[id].col?ARMORS[id].col[1]||0x00e5ff:0x00e5ff);if(state==='shop'){hp=maxHP()*r;renderShop(false)}else renderMenu();save()}
function wear(e){const i=e.target.closest('.ai');if(i){e.stopPropagation();audio();if(state==='menu')SND.home('dossier');else SND.tab();arOpen(i.dataset.i);return}const b=e.target.closest('.ar');if(b)wearId(b.dataset.a)}
function wearKey(e){if(e.target.classList.contains('ar')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();wearId(e.target.dataset.a)}}
for(const k of['sArm','mArm']){ui(k).addEventListener('click',wear);ui(k).addEventListener('keydown',wearKey)}
ui('leaveB').addEventListener('click',()=>{audio();if(state!=='shop'||nxOffer())return;zLeave();cycle++;startCycle();S=0;ship.st='lift';ship.v=1;ship.t=0;camMode='game';camK=2.5;SND.shipLift();toWait('per ripartire','to restart');barDirty=true});

/* ================= MENU / FINE ================= */
/* ---------- anteprime pianeti 3D (card del menu) ---------- */
const PVW={ok:false,cv:[],acc:0,t:0,W:180,H:120};
const PV_SONG=['Sabbie di Halvar','Il silenzio dei ghiacci','Respiro della palude','Cenere e zolfo','La stella che ascolta'],PV_SONG_EN=['Sands of Halvar','Silence of the Ice','Breath of the Swamp','Ash and Brimstone','The Listening Star'];
const PV_GREY=[0x000000,0x161616,0x2c2c2c,0x444444,0x5e5e5e,0x7a7a7a,0x9a9a9a,0xc4c4c4,0xffffff,0x0a6f88,0x00e5ff,0x000000,0x000000,0x000000,0x000000,0x000000];
function pvRng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function pvHash(x,y,z,s){const n=Math.sin(x*127.1+y*311.7+z*74.7+s*19.19)*43758.5453;return n-Math.floor(n)}
function pvVN(x,y,z,s){const xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z),xf=x-xi,yf=y-yi,zf=z-zi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),w=zf*zf*(3-2*zf),L=(a,b,t)=>a+(b-a)*t,H=(i,j,k)=>pvHash(xi+i,yi+j,zi+k,s);
 return L(L(L(H(0,0,0),H(1,0,0),u),L(H(0,1,0),H(1,1,0),u),v),L(L(H(0,0,1),H(1,0,1),u),L(H(0,1,1),H(1,1,1),u),v),w)}
function pvF(x,y,z,s){const f=pvVN(x,y,z,s)*.57+pvVN(x*2.1,y*2.1,z*2.1,s+5)*.29+pvVN(x*4.3,y*4.3,z*4.3,s+9)*.14;return Math.min(1,Math.max(0,(f-.5)*2.4+.5))}
const PVC=[
 {seed:3,f:1.45,amp:.11,atm:0xff9a50,ai:.85,amb:0x6a3a20,tilt:.38,
  sh:h=>Math.round(h*5)/5,
  col:(h,lat,n)=>h<.21?[0x3a1a10]:h<.41?[0x8a3a1a]:h<.61?[0xc45a1a]:h<.81?[0xd9773a]:[0xe9b98a],
  props:[{n:16,k:'rock',c:0x5a2a12,w:h=>h>.3,s:[.05,.09]}],
  belt:{n:70,r:[1.45,1.85],c:[0x8a3a1a,0xc45a1a,0xe9b98a],s:[.03,.07],band:[1.52,1.62,0x8a3a1a],y:.05},
  moons:[{r:.17,d:2.05,sp:.55,c:0x9a7a6a,ph:2.2,inc:.3}]},
 {seed:11,f:2.1,amp:.085,atm:0x9fe8ff,ai:1,amb:0x2a4a6a,tilt:-.3,
  sh:h=>h<.46?.46:h,
  col:(h,lat,n)=>lat>.8?[0xffffff]:h<.465?(n>.55?[0x3f7ae0]:[0x1f4a8a]):h<.62?[0x6a8ab0]:h<.74?[0x9fd0f0]:[0xdff6ff],
  props:[{n:30,k:'spike',c:[0xdff6ff,0x9ff3ff],w:h=>h>.6,s:[.7,1.3]}],
  aurora:[0x9ff3ff,0x7a5cff],
  moons:[{r:.12,d:1.75,sp:.8,c:0xdff6ff,ph:0,inc:.5},{r:.08,d:2.2,sp:.45,c:0x6a8ab0,ph:3,inc:-.25}]},
 {seed:17,f:2.3,amp:.1,atm:0xd8ff3c,ai:.95,amb:0x1f3a18,tilt:.22,
  sh:h=>h<.42?.42:h,
  col:(h,lat,n)=>h<.425?(n>.68?[0xd8ff3c,1]:n>.45?[0x8ad62a]:[0x4a6a30]):h<.58?[0x3c9a2a]:h<.75?[0x1f5a18]:[0x4a6a30],
  props:[{n:46,k:'tree',c:0x1f5a18,w:h=>h>.45&&h<.8,s:[.8,1.3]},{n:8,k:'flower',c:0xff3cac,w:h=>h>.45,s:[.8,1.1],glow:1}],
  spores:{n:9,c:0xd8ff3c},
  moons:[{r:.1,d:1.8,sp:.7,c:0xff3cac,ph:1,inc:.6}]},
 {seed:23,f:2,amp:.11,atm:0xff3c1a,ai:1.15,amb:0x3a1008,tilt:-.18,
  sh:h=>h<.4?.4:h,
  col:(h,lat,n)=>h<.405?(n>.5?[0xffb000,1]:[0xff6a00,1]):Math.abs(n-.5)<.035?[0xff6a00,1]:h<.6?[0x2a1a1a]:h<.8?[0x4a3a3a]:[0x7a2a10],
  props:[{n:7,k:'volcano',c:0x2a1a1a,w:h=>h>.55,s:[.9,1.3]}],
  embers:{n:70,c:[0xffb000,0xff6a00,0xfff07a]},
  moons:[{r:.13,d:1.95,sp:.6,c:0x7a2a10,ph:4,inc:.2}]},
 {seed:31,f:1.8,amp:.075,atm:0xff5a1a,ai:1.1,amb:0x1e0810,tilt:.45,
  sh:h=>h,
  col:(h,lat,n)=>Math.abs(n-.5)<.03?[0xff7a2a,1]:h<.42?[0x4a0a12]:h<.6?[0x8a1420]:h<.78?[0x1e0810]:[0x2a1a3a],
  props:[{n:26,k:'cross',c:[0xd8fff0,0x6ae0c0,0xffffff],w:h=>h>=.42,s:[.8,1.5],glow:1}],
  belt:{n:64,r:[1.45,1.9],c:[0xff7a2a,0x8a1420,0xffc09a],s:[.02,.05],band:[1.55,1.62,0x4a0a12],y:.02,shard:1,glow:1},
  moons:[]},
];
function pvGeo(k){let g;
 if(k==='rock')g=new THREE.DodecahedronGeometry(1,0);
 else if(k==='spike'){g=new THREE.ConeGeometry(.045,.26,4);g.translate(0,.12,0)}
 else if(k==='tree'){g=new THREE.ConeGeometry(.05,.17,5);g.translate(0,.08,0)}
 else if(k==='flower'){g=new THREE.OctahedronGeometry(.035,0);g.translate(0,.05,0)}
 else if(k==='volcano'){g=new THREE.ConeGeometry(.13,.17,6,1,true);g.translate(0,.06,0)}
 else if(k==='crystal'){g=new THREE.OctahedronGeometry(.06,0);g.scale(.8,3,.8);g.translate(0,.1,0)}
 else if(k==='cross'){const a=new THREE.BoxGeometry(.018,.16,.018).translate(0,.08,0).toNonIndexed(),b=new THREE.BoxGeometry(.08,.016,.016).translate(0,.115,0).toNonIndexed(),pa=a.attributes.position.array,pb=b.attributes.position.array,ab=new Float32Array(pa.length+pb.length);ab.set(pa);ab.set(pb,pa.length);g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(ab,3));g.computeVertexNormals()}
 return g}
function pvBuild(i,gx){
 const p=PLANETS[i],c=PVC[i],rnd=pvRng(c.seed*977+5),S=gx?new THREE.Group():new THREE.Scene(),o={S,c,spin:new THREE.Group(),tilt:new THREE.Group(),anim:[]};
 if(!gx)S.background=new THREE.Color(0);
 // stelle e luci solo per l'anteprima singola (sulla mappa stellare ci sono quelle del sistema)
 if(!gx)for(const [n,col] of [[70,0x8a8a8a],[22,0xffffff]]){const a=[];for(let k=0;k<n;k++)a.push((rnd()-.5)*9,(rnd()-.5)*6,-6-rnd()*3);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));S.add(new THREE.Points(g,new THREE.PointsMaterial({color:col,size:1,sizeAttenuation:false})))}
 // luci
 if(!gx){const key=new THREE.DirectionalLight(0xfff2e0,1.9);key.position.set(-4,1.6,1.6);S.add(key);
 const rim=new THREE.DirectionalLight(c.atm,1.1);rim.position.set(3.5,.6,-2);S.add(rim);
 S.add(new THREE.AmbientLight(c.amb,.55))}
 o.tilt.rotation.z=c.tilt;o.tilt.rotation.x=.42;S.add(o.tilt);o.tilt.add(o.spin);
 // superficie
 const rAt=(x,y,z)=>{const h=pvF(x*c.f+7,y*c.f,z*c.f-3,c.seed);return[h,1+c.amp*(c.sh(h)-.5)*2]};
 const ico=new THREE.IcosahedronGeometry(1,4),P=ico.attributes.position,V=new THREE.Vector3(),hs=[],ns=[],pts=[];
 for(let k=0;k<P.count;k++){V.fromBufferAttribute(P,k).normalize();const [h,r]=rAt(V.x,V.y,V.z);hs.push(h);ns.push(pvF(V.x*3.2,V.y*3.2,V.z*3.2,c.seed+40));pts.push(V.x*r,V.y*r,V.z*r)}
 const A={p:[],c:[]},B={p:[],c:[]},C=new THREE.Color();
 for(let k=0;k<P.count;k+=3){const h=(hs[k]+hs[k+1]+hs[k+2])/3,n=(ns[k]+ns[k+1]+ns[k+2])/3,lat=Math.abs((pts[k*3+1]+pts[k*3+4]+pts[k*3+7])/3);
  const [hx,gl]=c.col(h,lat,n),T=gl?B:A;C.setHex(hx);
  for(let j=0;j<3;j++){T.p.push(pts[(k+j)*3],pts[(k+j)*3+1],pts[(k+j)*3+2]);T.c.push(C.r,C.g,C.b)}}
 for(const [T,M] of [[A,new THREE.MeshStandardMaterial({roughness:.95,metalness:0,vertexColors:true,flatShading:true})],[B,new THREE.MeshBasicMaterial({vertexColors:true})]]){if(!T.p.length)continue;
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(T.p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(T.c,3));g.computeVertexNormals();o.spin.add(new THREE.Mesh(g,M))}
 ico.dispose();
 // dettagli in superficie
 const up=new THREE.Vector3(0,1,0);
 for(const pr of c.props){const geo=pvGeo(pr.k),cols=[].concat(pr.c);let placed=0,tries=0;
  while(placed<pr.n&&tries++<600){V.set(rnd()*2-1,rnd()*2-1,rnd()*2-1);if(V.lengthSq()>1||V.lengthSq()<.01)continue;V.normalize();const [h,r]=rAt(V.x,V.y,V.z);if(!pr.w(c.sh(h)))continue;
   const col=cols[placed%cols.length],m=new THREE.Mesh(geo,pr.glow?new THREE.MeshBasicMaterial({color:col}):new THREE.MeshStandardMaterial({roughness:.95,metalness:0,color:col,flatShading:true}));
   const s=pr.s[0]+rnd()*(pr.s[1]-pr.s[0]);m.scale.setScalar(s);if(pr.k==='rock')m.scale.set(s,s*.7,s);
   m.position.copy(V).multiplyScalar(r-.01);m.quaternion.setFromUnitVectors(up,V);if(pr.k==='crystal')m.rotateX((rnd()-.5)*.7);m.rotateY(rnd()*6);o.spin.add(m);
   if(pr.k==='volcano'){const t=new THREE.Mesh(new THREE.ConeGeometry(.05,.05,6),new THREE.MeshBasicMaterial({color:0xffb000}));t.position.y=.14;m.add(t);
    const ix=placed,plume=new THREE.Mesh(new THREE.IcosahedronGeometry(.05,0),new THREE.MeshStandardMaterial({roughness:.95,metalness:0,color:0x4a3a3a,flatShading:true}));plume.userData.a=1;m.add(plume);o.anim.push(t=>{const u=(t*.6+ix*.37)%1;plume.position.y=.16+u*.3;plume.scale.setScalar(.6+u*1.6);plume.visible=u<.85})}
   placed++}}
 // atmosfera
 const atm=new THREE.Mesh(new THREE.IcosahedronGeometry(1.13,3),new THREE.ShaderMaterial({uniforms:{col:{value:new THREE.Color(c.atm)},k:{value:c.ai}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
  vertexShader:'varying vec3 vN,vV;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform vec3 col;uniform float k;varying vec3 vN,vV;void main(){float f=1.-max(dot(normalize(vN),normalize(vV)),0.);float lit=.45+.55*max(dot(normalize(vN),normalize(vec3(-.85,.35,.4))),0.);gl_FragColor=vec4(col*pow(f,2.6)*k*1.6*lit,1.);}'}));
 S.add(atm);
 // cintura / anello
 if(c.belt){const b=c.belt,g=new THREE.Group(),geo=b.shard?new THREE.TetrahedronGeometry(1,0):new THREE.DodecahedronGeometry(1,0);
  for(let k=0;k<b.n;k++){const a=k/b.n*Math.PI*2+rnd()*.12,r=b.r[0]+rnd()*(b.r[1]-b.r[0]),col=b.c[k%b.c.length];
   const m=new THREE.Mesh(geo,b.glow&&k%3===0?new THREE.MeshBasicMaterial({color:col}):new THREE.MeshStandardMaterial({roughness:.95,metalness:0,color:col,flatShading:true}));
   m.position.set(Math.cos(a)*r,(rnd()-.5)*b.y*2,Math.sin(a)*r);m.scale.setScalar(b.s[0]+rnd()*(b.s[1]-b.s[0]));if(b.shard)m.scale.y*=2.2;m.rotation.set(rnd()*6,rnd()*6,rnd()*6);g.add(m)}
  if(b.band){const rg=new THREE.Mesh(new THREE.RingGeometry(b.band[0],b.band[1],48,1),new THREE.MeshBasicMaterial({color:b.band[2],side:THREE.DoubleSide,transparent:true,opacity:.75}));rg.rotation.x=-Math.PI/2;o.tilt.add(rg)}
  o.tilt.add(g);o.anim.push((t,dt)=>{g.rotation.y+=dt*.16;if(!gx)g.children.forEach((m,j)=>{m.rotation.x+=dt*(.5+j%3*.3)})})}
 // aurora polare
 if(c.aurora)c.aurora.forEach((col,j)=>{const a=new THREE.Mesh(new THREE.TorusGeometry(.42+j*.12,.022,3,18),new THREE.MeshBasicMaterial({color:col}));a.rotation.x=Math.PI/2;a.position.y=.93-j*.06;a.userData.a=1;o.spin.add(a);o.anim.push(t=>{a.scale.setScalar(1+Math.sin(t*2+j*1.7)*.06);a.position.y=.93-j*.06+Math.sin(t*1.3+j)*.02})});
 // nubi di spore
 if(c.spores){const geo=new THREE.IcosahedronGeometry(1,0);for(let k=0;k<c.spores.n;k++){const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({roughness:.95,metalness:0,color:k%3?0xd8ff3c:0x8ad62a,flatShading:true}));
  const ax=new THREE.Vector3(rnd()-.5,1,rnd()-.5).normalize(),ph=rnd()*6,r=1.13+rnd()*.1,sp=.25+rnd()*.25,sz=.05+rnd()*.07,q=new THREE.Quaternion().setFromUnitVectors(up,ax);
  m.scale.set(sz*1.6,sz*.7,sz);m.userData.a=1;o.tilt.add(m);o.anim.push(t=>{const a=ph+t*sp;m.position.set(Math.cos(a)*r,0,Math.sin(a)*r).applyQuaternion(q);m.lookAt(0,0,0)})}}
 // braci
 if(c.embers){const e=c.embers,cols=e.c.map(x=>new THREE.PointsMaterial({color:x,size:1,sizeAttenuation:false})),sets=cols.map(()=>[]);
  for(let k=0;k<e.n;k++){V.set(rnd()-.5,rnd()-.5,rnd()-.5).normalize();sets[k%cols.length].push({d:V.clone(),u:rnd(),sp:.25+rnd()*.4})}
  sets.forEach((st,j)=>{const g=new THREE.BufferGeometry(),arr=new Float32Array(st.length*3);g.setAttribute('position',new THREE.BufferAttribute(arr,3));S.add(new THREE.Points(g,cols[j]));
   o.anim.push((t,dt)=>{st.forEach((q,k)=>{q.u=(q.u+dt*q.sp)%1;const r=1.04+q.u*.55;arr[k*3]=q.d.x*r;arr[k*3+1]=q.d.y*r+q.u*.25;arr[k*3+2]=q.d.z*r});g.attributes.position.needsUpdate=true})})}
 // lune, con l'orbita tratteggiata
 c.moons.forEach((mn,j)=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(mn.r,1),new THREE.MeshStandardMaterial({roughness:.95,metalness:0,color:mn.c,flatShading:true})),piv=new THREE.Group();piv.rotation.z=mn.inc;m.userData.a=1;piv.add(m);S.add(piv);
  {const a=[];for(let k=0;k<56;k++){const u=k/56*Math.PI*2;a.push(Math.cos(u)*mn.d,0,Math.sin(u)*mn.d)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));piv.add(new THREE.Points(g,new THREE.PointsMaterial({color:0x6a6a6a,size:1,sizeAttenuation:false})))}
  o.anim.push(t=>{const a=mn.ph+t*mn.sp;m.position.set(Math.cos(a)*mn.d,0,Math.sin(a)*mn.d);m.rotation.y=t})});
 if(gx)mergeLeaves(S,null,null,true);/* mappa stellare: pezzi statici fusi per pianeta (poche draw call) */
 return o}
function pvInit(){if(PVW.ok||PVW.fail)return;
 try{/* se possibile si disegna su OffscreenCanvas e si passa l'immagine alle schede come ImageBitmap (nessuna copia GPU->CPU) */
  let cv=null;try{if(!window.__nobm&&typeof OffscreenCanvas!=='undefined'&&OffscreenCanvas.prototype.transferToImageBitmap&&typeof ImageBitmapRenderingContext!=='undefined'){const oc=new OffscreenCanvas(PVW.W,PVW.H);PVW.r=new THREE.WebGLRenderer({canvas:oc,antialias:false,alpha:false,powerPreference:'low-power'});cv=oc;PVW.bm=true}}catch(e){PVW.r=null;PVW.bm=false}
  if(!PVW.r){cv=document.createElement('canvas');PVW.r=new THREE.WebGLRenderer({canvas:cv,antialias:false,alpha:false,powerPreference:'low-power',preserveDrawingBuffer:true})}PVW.r.setPixelRatio(1);PVW.r.setSize(PVW.W,PVW.H,false);
  PVW.rt=new THREE.WebGLRenderTarget(PVW.W,PVW.H,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});
  PVW.cam=new THREE.PerspectiveCamera(30,PVW.W/PVW.H,.1,40);PVW.cam.position.set(0,.35,5.7);PVW.cam.lookAt(0,.02,0);
  PVW.mat=new THREE.ShaderMaterial({uniforms:{t:{value:PVW.rt.texture},pal:{value:[...Array(16)].map(()=>new THREE.Color())},sig:{value:1},time:{value:0},res:{value:new THREE.Vector2(PVW.W,PVW.H)}},depthTest:false,depthWrite:false,
   vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`uniform sampler2D t;uniform vec3 pal[16];uniform float sig,time;uniform vec2 res;varying vec2 vUv;
    float b2(vec2 a){a=floor(a);return fract(dot(a,vec2(.5,a.y*.75)));}
    float b4(vec2 a){return b2(.5*a)*.25+b2(a);}
    float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    void main(){vec2 u=vUv,px=floor(u*res);float ln=floor(px.y/2.),fr=floor(time*12.),ns=1.-sig;
     u.x+=ns*step(.86,h(vec2(ln,fr)))*(h(vec2(ln+3.,fr))-.5)*.3;
     vec3 c=texture2D(t,u).rgb;
     if(ns>.01){float l=dot(c,vec3(.299,.587,.114));c=vec3(l)*mix(1.,.55,ns);
      c=mix(c,vec3(h(px+fr*7.13)*.7),ns*.5);
      c*=mod(px.y,2.)<1.?1.:1.-ns*.5;
      float sw=fract(vUv.y-time*.3);c+=vec3(0.,.55,.65)*smoothstep(.93,1.,sw)*.7;}
     vec2 d=vUv-.5;c*=1.-.35*smoothstep(.35,.75,length(d*vec2(1.,.8)));
     c+=(b4(gl_FragCoord.xy)-.47)*.085*smoothstep(.015,.09,dot(c,vec3(.33)));
     vec3 best=pal[0];float bd=1e9;
     for(int i=0;i<16;i++){vec3 e=c-pal[i];float dd=dot(e*e,vec3(.32,.5,.18));if(dd<bd){bd=dd;best=pal[i];}}
     gl_FragColor=vec4(best,1.);}`});
  const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),PVW.mat);q.frustumCulled=false;PVW.qs=new THREE.Scene();PVW.qs.add(q);PVW.qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
  PVW.ok=true}
 catch(e){PVW.fail=true;PVW.ok=false}}
/* ================= MAPPA STELLARE: scelta del pianeta e volo del rover =================
   Il sistema di Halvar in 3D: stella al centro, i cinque pianeti (gli stessi modelli delle vecchie anteprime, pvBuild in modo gx, fusi)
   sulle loro orbite a puntini. Dito o frecce per passare da un pianeta all'altro, tocco su un pianeta per inquadrarlo; in basso la scheda
   con velocita' della corsa e PARTI. PARTI = il rover accende i getti, vola fino al pianeta scelto e si tuffa nell'atmosfera, poi startRun.
   Disegnata col renderer principale e il passaggio finale con una tavolozza propria (GALPAL); mentre la mappa e' aperta la scena della
   home non si disegna. Costruita alla prima apertura e tenuta in memoria; i pianeti si rifanno solo se cambia quanti sono sbloccati. */
const GALPAL=[0x000000,0x0a0f24,0x1c2a4a,0x3a4a6a,0x8a96aa,0xffffff,0x00e5ff,0xffb000,0xff6a00,0x8a3a1a,0x9fd0f0,0x1f4a8a,0x8ad62a,0x2f5a1f,0x8a1420,0x6ae0c0];
const GXR=[7.5,12,16.5,21,25.5],GXA=[.62,2.3,3.95,5.4,.95],GXS=[1.05,1.15,1.2,1.25,1.4];
const GX={on:false,ok:false,f:0,t:0,cp:new THREE.Vector3(),cl:new THREE.Vector3(),gp:new THREE.Vector3(),gl:new THREE.Vector3(),v:new THREE.Vector3(),w:new THREE.Vector3(),u:new THREE.Vector3(),warp:null,lab:[],lx:[],pl:[],k:2.4};
const gxHere=()=>Math.min(SV.here==null?SV.planet:SV.here,SV.planets-1);
function gxTex(c0,c1,n){const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,c0);g.addColorStop(.45,c1);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64);
 if(n){const r=pvRng(n);for(let i=0;i<260;i++){x.fillStyle=`rgba(0,0,0,${(r()*.4).toFixed(2)})`;const s=1+r()*5;x.fillRect(r()*64,r()*64,s,s)}}const t=new THREE.CanvasTexture(cv);t.minFilter=THREE.LinearFilter;return t}
function gxPos(i,v){const a=GXA[i],r=GXR[i];return(v||new THREE.Vector3()).set(Math.cos(a)*r,Math.sin(a*1.7+i)*.7,Math.sin(a)*r)}
function gxBuild(){const sc=new THREE.Scene();sc.background=new THREE.Color(0);GX.sc=sc;GX.cam=new THREE.PerspectiveCamera(50,1,.05,420);sc.add(GX.cam);const rnd=pvRng(4242);
 /* stelle su piu' strati */
 for(const [n,col,sz] of [[700,0x3a4a6a,1],[280,0x8a96aa,1],[80,0xffffff,2],[26,0xffb000,2],[26,0x9fd0f0,2]]){const a=[];for(let k=0;k<n;k++){const u=rnd()*2-1,t=rnd()*6.283,r=130+rnd()*70,s=Math.sqrt(1-u*u);a.push(Math.cos(t)*s*r,u*r*.7,Math.sin(t)*s*r)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));sc.add(new THREE.Points(g,new THREE.PointsMaterial({color:col,size:sz,sizeAttenuation:false})))}
 /* nebulose: tre macchie additive (la tavolozza le retina) */
 [['rgba(60,110,200,.9)','rgba(20,40,110,.5)',-80,18,-110,120],['rgba(200,40,70,.85)','rgba(90,10,40,.45)',95,-14,-70,105],['rgba(90,220,190,.5)','rgba(20,80,90,.3)',10,46,130,90]].forEach((d,k)=>{
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:gxTex(d[0],d[1],k+3),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));sp.position.set(d[2],d[3],d[4]);sp.scale.setScalar(d[5]);sc.add(sp)});
 /* la stella del sistema */
 sc.add(new THREE.Mesh(new THREE.IcosahedronGeometry(2.1,2),new THREE.MeshBasicMaterial({color:0xfff2d0})));
 for(const [s,c0,c1] of [[8.5,'rgba(255,236,190,1)','rgba(255,160,50,.55)'],[24,'rgba(255,170,60,.45)','rgba(255,90,20,.14)']]){const g=new THREE.Sprite(new THREE.SpriteMaterial({map:gxTex(c0,c1),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));g.scale.setScalar(s);sc.add(g)}
 sc.add(new THREE.PointLight(0xfff0dc,2.2,0,0));sc.add(new THREE.AmbientLight(0x7080a8,.45));const fl=new THREE.DirectionalLight(0xc8d8ff,.45);fl.position.set(0,30,40);sc.add(fl);
 /* orbite a puntini */
 GX.orb=GXR.map((r,i)=>{const a=[],n=Math.round(r*12);for(let k=0;k<n;k++){const u=k/n*Math.PI*2;a.push(Math.cos(u)*r,0,Math.sin(u)*r)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));
  const m=new THREE.Points(g,new THREE.PointsMaterial({color:0x8a96aa,size:4,sizeAttenuation:false}));m.position.y=gxPos(i,GX.v).y;sc.add(m);return m});
 /* mirino sul pianeta inquadrato: quattro archi che girano */
 const rm=new THREE.MeshBasicMaterial({color:0x00e5ff,side:THREE.DoubleSide});GX.ret=new THREE.Group();GX.retI=new THREE.Group();GX.ret.add(GX.retI);
 for(let k=0;k<4;k++)GX.retI.add(new THREE.Mesh(new THREE.RingGeometry(1,1.06,12,1,k*Math.PI/2+.22,Math.PI/2-.44),rm));sc.add(GX.ret);
 /* il rover sulla mappa (sei qui): freccia ciano che gira attorno al pianeta dove si trova */
 GX.ship=new THREE.Group();const sh=new THREE.Mesh(new THREE.ConeGeometry(.13,.38,3),rm);sh.rotation.x=-Math.PI/2;GX.ship.add(sh);sc.add(GX.ship);
 /* rotta tratteggiata dal rover al pianeta inquadrato */
 const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(56*3),3));GX.route=new THREE.Points(rg,new THREE.PointsMaterial({color:0x00e5ff,size:2,sizeAttenuation:false}));GX.route.frustumCulled=false;sc.add(GX.route);
 /* scie di velocita' durante il volo (attaccate alla camera) */
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(40*6),3));GX.spd=new THREE.LineSegments(sg,new THREE.LineBasicMaterial({color:0x9fd0f0,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}));GX.spd.frustumCulled=false;GX.spd.visible=false;GX.cam.add(GX.spd);
 GX.sp=[...Array(40)].map(()=>({a:rnd()*6.283,r:.6+rnd()*1.8,z:rnd()*12,l:.6+rnd()*1.6}));
 /* etichette dei pianeti */
 const L=ui('gxL');L.innerHTML=PLANETS.map((p,i)=>`<div class="gxt" data-i="${i}"><b>0${i+1}</b><span></span></div>`).join('');GX.lab=[...L.children];GX.lx=GX.lab.map(()=>[-1,-1,-1]);
 GX.ok=true;gxPlanets()}
function gxPlanets(){for(const o of GX.pl){GX.sc.remove(o.S);o.S.traverse(n=>{if(n.geometry)n.geometry.dispose()})}
 GX.pl=PLANETS.map((p,i)=>{const o=pvBuild(i,true);o.S.position.copy(gxPos(i));o.S.scale.setScalar(GXS[i]);if(i>=SV.planets)gxLock(o);GX.sc.add(o.S);return o});GX.pls=SV.planets;
 GX.lab.forEach((l,i)=>{const un=i<SV.planets,nx=i===SV.planets;l.classList.toggle('lk',!un);l.querySelector('span').textContent=un||nx?PLANETS[i].name:'???'})}
/* pianeta bloccato: sagoma scura, niente braci ne' lune accese, alone grigio */
function gxLock(o){const m=GX.lockM||(GX.lockM=new THREE.MeshStandardMaterial({color:0x4a5670,roughness:1,metalness:0,flatShading:true}));
 o.S.traverse(n=>{if(n.isPoints)n.visible=false;else if(n.isMesh){if(n.material.isShaderMaterial){n.material=n.material.clone();n.material.uniforms.col.value.setHex(0x3a4a6a);n.material.uniforms.k.value=.55}else n.material=m}})}
function gxCamFor(i,P,L){const p=GX.pl[i].S.position,r=GXS[i],u=GX.u.set(p.x,0,p.z).normalize();/* di tre quarti, dalla parte della stella: il pianeta si vede illuminato */P.copy(p).addScaledVector(u,-4.5*r).add(GX.w.set(-u.z,0,u.x).multiplyScalar(9*r));P.y+=9.5*r;L.copy(p);L.y-=4.6*r}
/* Vista d'insieme del sistema (GX.ov): camera alta che inquadra tutte e cinque le orbite intere nello spazio sopra la scheda,
   pianeti ingranditi (GXOV.ps) per leggerli da lontano, etichette su tutti. Distanza e spostamento verticale (setViewOffset) calcolati
   UNA volta per dimensione dello schermo e altezza della scheda (gxOvFit); il passaggio tra le due viste e' smorzato (GX.ovk). */
const GXOV={el:1.02,az:1.35,ps:2.3};
function gxOvFit(){const sh=document.querySelector('.mv[data-v=pl] .gxs'),bar=ui('mBar'),r=ui('app').getBoundingClientRect(),k=APP.w/r.width;
 const top=((bar?bar.getBoundingClientRect().bottom:r.top)-r.top)*k+44,bot=(sh?sh.getBoundingClientRect().top-r.top:r.height*.6)*k-10;
 const key=APP.w+'|'+APP.h+'|'+Math.round(top)+'|'+Math.round(bot);if(GX.ofk===key)return;GX.ofk=key;
 const c=GX.oc||(GX.oc=new THREE.PerspectiveCamera(50,1,.05,420)),dir=GX.u.set(Math.cos(GXOV.el)*Math.sin(GXOV.az),Math.sin(GXOV.el),Math.cos(GXOV.el)*Math.cos(GXOV.az)),pts=[],R4=GXR[4]+GXS[4]*GXOV.ps*1.1;
 for(let a=0;a<48;a++)pts.push(new THREE.Vector3(Math.cos(a/48*Math.PI*2)*R4,0,Math.sin(a/48*Math.PI*2)*R4));for(let i=0;i<5;i++){const q=gxPos(i);q.y+=GXS[i]*GXOV.ps*1.9;pts.push(q)}
 c.aspect=APP.w/APP.h;c.updateProjectionMatrix();const hN=(bot-top)/APP.h*.94;let lo=20,hi=260,y0=0,y1=0;
 for(let it=0;it<22;it++){const d=(lo+hi)/2;c.position.copy(dir).multiplyScalar(d);c.lookAt(0,0,0);c.updateMatrixWorld();c.matrixWorldInverse.copy(c.matrixWorld).invert();
  let xm=0,a0=9,a1=-9;for(const q of pts){GX.w.copy(q).project(c);xm=Math.max(xm,Math.abs(GX.w.x));a0=Math.min(a0,GX.w.y);a1=Math.max(a1,GX.w.y)}
  if(xm<=.92&&a1-a0<=2*hN){hi=d;y0=a0;y1=a1}else lo=d}
 GX.od=hi;/* centro del contenuto portato al centro della zona libera */GX.oy=(1-(y0+y1)/2)/2*APP.h-(top+bot)/2}
function gxOvCam(P,L){P.copy(GX.u.set(Math.cos(GXOV.el)*Math.sin(GXOV.az),Math.sin(GXOV.el),Math.cos(GXOV.el)*Math.cos(GXOV.az))).multiplyScalar(GX.od||120);L.set(0,0,0)}
function gxOv(v,quiet){v=!!v;if(GX.warp||v===!!GX.ov)return;GX.ov=v;const mv=document.querySelector('.mv[data-v=pl]');mv.classList.toggle('gxo',v);
 const b=ui('gxOv');b.setAttribute('aria-pressed',v);b.classList.toggle('on',v);
 if(v)gxOvFit();GX.k=1.6;if(!quiet)SND.home('toggle',v)}
function gxFocus(i,quiet){i=clamp(i,0,PLANETS.length-1);const ch=i!==GX.f;GX.f=i;gxCamFor(i,GX.gp,GX.gl);
 if(i<SV.planets&&SV.planet!==i){SV.planet=i;save()}
 GX.orb.forEach((o,k)=>{o.material.color.setHex(k===i?0x00e5ff:0x8a96aa);o.material.size=k===i?5:3});gxInfo();if(ch&&!quiet)SND.home(i<SV.planets?'planet':'tick',i)}
function gxStep(d){const j=GX.f+d;if(j<0||j>=PLANETS.length){SND.home('deny');return}gxFocus(j)}
function gxInfo(){if(!GX.ok)return;const i=GX.f,p=PLANETS[i],un=i<SV.planets,nx=i===SV.planets,best=SV.best[i]||0,here=i===gxHere();
 ui('gxC').textContent=`0${i+1} / 05 · ${$t('SISTEMA HALVAR','HALVAR SYSTEM')}`;ui('gxN').textContent=un||nx?p.name:'???';ui('gxS').textContent=un||nx?p.sub:$t('Nessun segnale','No signal');
 const chip=!un?`<span class="gxk off">${$t('BLOCCATO','LOCKED')}</span>`:here?`<span class="gxk here">${$t('SEI QUI','YOU ARE HERE')}</span>`:best?`<span class="gxk rec">${$t('RECORD · GIRO ','BEST · LOOP ')+best}</span>`:`<span class="gxk">${$t('MAI ESPLORATO','UNEXPLORED')}</span>`;
 const pips=[0,1,2,3,4].map(k=>`<i class="${k<=i?'on':''}"></i>`).join('');
 const lockT=nx?`<p class="gxlk">${$t(`Batti il boss asceso del giro 5 su ${PLANETS[i-1].name} (record: giro ${SV.best[i-1]||0})`,`Beat the ascended loop 5 boss on ${PLANETS[i-1].name} (best: loop ${SV.best[i-1]||0})`)}</p>`:!un?`<p class="gxlk off">${$t('Segnale assente: sblocca prima i pianeti precedenti','No signal: unlock the previous planets first')}</p>`:'';
 ui('gxD').innerHTML=`<div class="gxr">${chip}<span class="dz"><em>${$t('PERICOLO','DANGER')}</em>${pips}</span>${un||nx?`<span class="cm"><i class="cn"></i>×${EN?String(p.coin):String(p.coin).replace('.',',')}</span>`:''}</div>${un?`<span class="sg"><i class="nt"></i>${EN?PV_SONG_EN[i]:PV_SONG[i]}</span>`:''}${lockT}`;
 ui('runSpeed').hidden=!un;if(un)renderRunSpeed();renderStartAt(un);
 const g=ui('goB'),rs=SV.rs&&!SV.rs.dead?SV.rs:null;g.disabled=!un||!!rs&&rs.pl!==i;
 if(rs){g.dataset.it=rs.pl===i?`RIPRENDI · GIRO ${rs.cyc+1} ▶`:`CORSA IN SOSPESO SU ${PLANETS[rs.pl].name.toUpperCase()}`;g.dataset.en=rs.pl===i?`RESUME · LOOP ${rs.cyc+1} ▶`:`RUN PAUSED ON ${PLANETS[rs.pl].name.toUpperCase()}`}
 else{g.dataset.it=un?`ATTERRA SU ${p.name.toUpperCase()} ▶`:'BLOCCATO';g.dataset.en=un?`LAND ON ${p.name.toUpperCase()} ▶`:'LOCKED'}g.textContent=EN?g.dataset.en:g.dataset.it;
 ui('gxP').disabled=i===0;ui('gxX').disabled=i===PLANETS.length-1;
 ui('gxPips').innerHTML=PLANETS.map((q,k)=>`<button type="button" class="${k===i?'on ':''}${k>=SV.planets?'lk':''}${k===gxHere()?' here':''}" data-g="${k}" aria-label="${k<SV.planets||k===SV.planets?q.name:'???'}"></button>`).join('')}
function gxOpen(){if(SV.rs&&!SV.rs.dead&&SV.planet!==SV.rs.pl){SV.planet=SV.rs.pl;applyPlanet(SV.planet)}if(!GX.ok)gxBuild();else if(GX.pls!==SV.planets)gxPlanets();const was=GX.on;GX.on=true;GX.ap=SV.planet;
 if(SV.here==null)SV.here=SV.planet;if(!was){/* entrata: dall'alto su tutto il sistema, poi giu' fino al pianeta */GX.cp.set(0,64,58);GX.cl.set(0,0,0);GX.k=1.9}
 GX.ov=false;GX.ovk=0;GX.ps=1;document.querySelector('.mv[data-v=pl]').classList.remove('gxo');ui('gxOv').setAttribute('aria-pressed','false');ui('gxOv').classList.remove('on');GX.f=-1;gxFocus(SV.planet,true)}
function gxClose(){if(!GX.on)return;GX.on=false;if(SV.planet!==GX.ap){WV=WV0;applyPlanet(SV.planet);renderMenu()}for(const l of GX.lab)l.style.visibility='hidden';GX.lx.forEach(x=>x[2]=-1)}
/* etichette: scritte nel DOM solo quando cambiano di almeno mezzo pixel */
function gxLabels(){const hide=!!GX.warp;GX.lab.forEach((el,i)=>{const o=GX.pl[i],c=GX.lx[i];let vis=!hide&&(i!==GX.f||GX.ov),x=0,y=0;
 if(vis){GX.v.copy(o.S.position);GX.v.y+=GXS[i]*GX.ps*1.55;GX.v.project(GX.cam);vis=GX.v.z<1&&Math.abs(GX.v.x)<1.1&&Math.abs(GX.v.y)<1.1;x=(GX.v.x*.5+.5)*APP.w;y=(-GX.v.y*.5+.5)*APP.h}
 const v=vis?1:0;if(v!==c[2]){c[2]=v;el.style.visibility=vis?'visible':'hidden'}
 if(vis&&(Math.abs(x-c[0])>.5||Math.abs(y-c[1])>.5)){c[0]=x;c[1]=y;el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`}
 el.classList.toggle('here',i===gxHere());el.classList.toggle('sel',!!GX.ov&&i===GX.f)})}
function gxHit(px,py){let best=-1,bd=1e9;GX.pl.forEach((o,i)=>{GX.v.copy(o.S.position).project(GX.cam);if(GX.v.z>1)return;const x=(GX.v.x*.5+.5)*APP.w,y=(-GX.v.y*.5+.5)*APP.h;
 GX.w.copy(o.S.position).addScaledVector(GX.u.setFromMatrixColumn(GX.cam.matrixWorld,0),GXS[i]*GX.ps).project(GX.cam);const rp=Math.abs((GX.w.x-GX.v.x)*.5*APP.w),d=Math.hypot(px-x,py-y);if(d<Math.max(34,rp*1.3)&&d<bd){bd=d;best=i}});return best}
/* ---------- volo del rover fino al pianeta ---------- */
/* Volo verso il pianeta, in 5 fasi (tempi in GXW): accensione sul posto, spinta con onda d'urto, crociera in curva con scia e banco,
   avvicinamento col pianeta che riempie lo schermo e scheda di rotta, ingresso in atmosfera (scudo di plasma, braci, scossa, tinta, lampo).
   Pezzi costruiti UNA volta (gxRig) e riusati a ogni volo: una scia a nastro (1 draw call), un anello, getti, scudo. */
const GXW={T:4.6,P1:.75,P2:1.05,P3:2.85,P4:3.45};
function gxRig(){if(GX.wr)return GX.wr;const A=(c,o)=>new THREE.MeshBasicMaterial({color:c,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,opacity:o==null?1:o});
 const X={jets:[],jm:A(0x00e5ff),jw:new THREE.MeshBasicMaterial({color:0xffffff}),cone:new THREE.ConeGeometry(.17,.9,8),cone2:new THREE.ConeGeometry(.08,.45,6)};
 for(const sx of[-.42,.42]){const j=new THREE.Group();j.position.set(sx,.32,.75);const c=new THREE.Mesh(X.cone,X.jm);c.rotation.x=Math.PI/2;c.position.z=.45;j.add(c);const k=new THREE.Mesh(X.cone2,X.jw);k.rotation.x=Math.PI/2;k.position.z=.22;j.add(k);X.jets.push(j)}
 X.pl=new THREE.Mesh(new THREE.SphereGeometry(1,12,8,0,Math.PI*2,0,Math.PI/2),A(0xffb000,0));X.pl.rotation.x=-Math.PI/2;X.pl.position.set(0,.5,-.9);X.pl.scale.set(1.1,1.4,1.1);
 /* scia a nastro: N punti, 2 vertici ciascuno rivolti alla camera, colori che sfumano (additivo: nero = invisibile) */
 const N=36,g=new THREE.BufferGeometry(),pos=new Float32Array(N*2*3),col=new Float32Array(N*2*3),idx=[];
 for(let k=0;k<N;k++){const f=Math.pow(1-k/(N-1),2.2);for(const e of[0,1]){const o=(k*2+e)*3;col[o]=0;col[o+1]=f*.9;col[o+2]=f}if(k<N-1){const a=k*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}}
 g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));g.setIndex(idx);
 X.tr=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,side:THREE.DoubleSide}));X.tr.frustumCulled=false;X.N=N;X.h=new Float32Array(N*3);
 /* onda d'urto della spinta */X.ring=new THREE.Mesh(new THREE.RingGeometry(.82,1,40),A(0x9fefff,0));X.ring.material.side=THREE.DoubleSide;
 X.t1=new THREE.Vector3();X.t2=new THREE.Vector3();X.t3=new THREE.Vector3();X.f0=new THREE.Vector3();X.hf=new THREE.Vector3();X.qb=new THREE.Quaternion();X.qt=new THREE.Quaternion();X.up=new THREE.Vector3(0,1,0);
 GX.sc.add(X.tr,X.ring);X.tr.visible=X.ring.visible=false;return GX.wr=X}
/* camera in orbita attorno al rover: a = angolo dal muso (0) verso il lato, d distanza, y altezza */
function gxOrb(p,f,a,d,y){const X=GX.wr;X.t3.set(f.z,0,-f.x).normalize();GX.gp.copy(p).addScaledVector(f,Math.cos(a)*d).addScaledVector(X.t3,Math.sin(a)*d).y+=y}
function gxLaunch(){const i=GX.f;if(i>=SV.planets||GX.warp)return;audio();if(GX.ov){gxOv(false,true);GX.ovk=0;GX.ps=1;GX.pl.forEach((o,k)=>o.S.scale.setScalar(GXS[k]));if(GX.cam.view&&GX.cam.view.enabled)GX.cam.clearViewOffset()}SND.home('launch');if(SV.planet!==i){SV.planet=i;save()}
 const X=gxRig(),P=GX.pl[i].S.position,r=GXS[i],here=gxHere(),W={t:0,T:GXW.T,i,A:new THREE.Vector3(),B:new THREE.Vector3(),C:new THREE.Vector3(),P:P.clone(),r,q:new THREE.Vector3(),ent:0,pun:0,roll:0,sh:0,fov:52,crd:0};
 /* il rover vero (armatura e arma comprese), fuori dal batcher; getti e scudo riusati */
 if(GX.rv)GX.sc.remove(GX.rv);const rv=new THREE.Group(),body=gxClone(R.g);body.position.set(0,0,0);body.rotation.set(0,0,0);rv.add(body);
 for(const j of X.jets){j.scale.set(1,1,.05);rv.add(j)}X.pl.material.opacity=0;X.pl.visible=false;rv.add(X.pl);
 rv.scale.setScalar(.14);GX.sc.add(rv);GX.rv=rv;
 if(here!==i){W.A.copy(GX.pl[here].S.position);W.A.y+=GXS[here]*1.4}else W.A.copy(GX.cp).lerp(P,.18);
 const dir=GX.v.subVectors(W.A,P);dir.y=Math.max(dir.y,dir.length()*.25);dir.normalize();W.B.copy(P).addScaledVector(dir,r*2.1);
 /* curva piu' ampia: il punto di controllo esce di lato (verso fisso per pianeta) oltre che in alto */
 const d=W.A.distanceTo(W.B),sd=X.t1.subVectors(W.B,W.A).cross(X.up).normalize().multiplyScalar(d*.28*(i%2?1:-1));
 W.C.copy(W.A).lerp(W.B,.5).add(sd);W.C.y+=d*.2+1.2;rv.position.copy(W.A);W.q.copy(W.A).lerp(W.B,-.01);
 const f=X.t2.subVectors(W.C,W.A).normalize();X.f0.copy(f);X.hf.set(f.x,0,f.z).normalize();rv.lookAt(X.t3.copy(W.A).sub(X.hf));X.qb.copy(rv.quaternion);
 for(let k=0;k<X.N;k++)X.h.set([W.A.x,W.A.y,W.A.z],k*3);X.tr.visible=true;X.ring.visible=false;
 /* camera: stacco netto di tre quarti davanti al rover (non attraversa il pianeta di partenza) */gxOrb(W.A,X.hf,.75,1.25,.2);GX.gl.copy(W.A);GX.k=4;GX.cp.copy(GX.gp);GX.cl.copy(GX.gl);GX.cam.fov=44;
 const P_=PLANETS[i];ui('gxCard').innerHTML=`<small>${$t('ROTTA','COURSE')} · RA-07</small><b>${P_.name.toUpperCase()}</b><span>${$t('Pianeta','Planet')} ${i+1}</span>`;ui('gxCard').className='';
 GX.warp=W;state='warp';show(null);cinOn(true);SND.ar('gxGo',0,W.T)}
/* copia leggera del rover per il volo: niente userData (Object3D.clone lo serializza in JSON) e niente livelli del batcher */
function gxClone(s){let c;if(s.isInstancedMesh){c=new THREE.InstancedMesh(s.geometry,s.material,s.count);c.instanceMatrix.array.set(s.instanceMatrix.array);if(s.instanceColor)c.instanceColor=s.instanceColor.clone()}
 else if(s.isMesh)c=new THREE.Mesh(s.geometry,s.material);else if(s.isPoints)c=new THREE.Points(s.geometry,s.material);else if(s.isLineSegments)c=new THREE.LineSegments(s.geometry,s.material);else if(s.isLight||s.isCamera)return null;else c=new THREE.Group();
 c.position.copy(s.position);c.quaternion.copy(s.quaternion);c.scale.copy(s.scale);c.visible=s.visible;c.frustumCulled=s.frustumCulled;c.renderOrder=s.renderOrder;for(const ch of s.children){const k=gxClone(ch);if(k)c.add(k)}return c}
function gxBez(W,s,o){const a=(1-s)*(1-s),b=2*(1-s)*s,c=s*s;return o.set(W.A.x*a+W.C.x*b+W.B.x*c,W.A.y*a+W.C.y*b+W.B.y*c,W.A.z*a+W.C.z*b+W.B.z*c)}
function gxWarp(rdt){const W=GX.warp,rv=GX.rv,X=GX.wr;W.t=window.__gxT!=null?window.__gxT:Math.min(W.T,W.t+rdt);const t=W.t,{P1,P2,P3,P4}=GXW;
 /* avanzamento sulla curva: fermo nell'accensione, scatto nella spinta, crociera, frenata d'avvicinamento */
 let s;if(t<P1)s=0;else if(t<P3)s=.96*E.ioC((t-P1)/(P3-P1));else s=.96+.04*E.outC(Math.min(1,(t-P3)/(P4-P3)));
 const pos=gxBez(W,s,GX.v);if(t>=P4){/* tuffo: dal bordo dell'atmosfera verso la superficie */const k=E.inC(Math.min(1,(t-P4)/(W.T-P4)));pos.lerp(W.P,k*.46)}
 if(t<P1){const k=t/P1;pos.y+=Math.sin(k*Math.PI)*.05+(Math.random()-.5)*.006*k}
 const fwd=GX.w.subVectors(pos,W.q);if(fwd.lengthSq()<1e-7)fwd.copy(X.f0);fwd.normalize();W.q.copy(pos);
 /* banco: rollio verso l'interno della curva, dalla variazione di direzione */
 const turn=X.t1.crossVectors(X.f0,fwd).y;X.f0.copy(fwd);W.roll=damp(W.roll,clamp(turn*-60,-.75,.75),6,rdt);
 rv.position.copy(pos);/* orientamento smorzato: in accensione resta in piano col muso che si alza, poi segue la rotta */
 if(t<P1){GX.u.copy(pos).sub(X.hf);GX.u.y-=.35*E.inC(t/P1)}else GX.u.copy(pos).sub(fwd);rv.lookAt(GX.u);X.qt.copy(rv.quaternion);X.qb.slerp(X.qt,1-Math.exp(-(t<P1?6:10)*rdt));rv.quaternion.copy(X.qb);
 rv.rotateZ(W.roll+(t>=P4?(Math.random()-.5)*.08:0));
 /* getti: si accendono tremolando, piena potenza dalla spinta, piu' lunghi in crociera */
 const jp=t<P1?.15+.55*(t/P1)*(.6+Math.random()*.4):t<P3?1.25:t<P4?.7:1;for(const j of X.jets)j.scale.set(1,1,.3+jp*1.1+Math.random()*.25);
 X.jm.color.setHex(t>=P4?0xffd27a:0x00e5ff);
 /* scia a nastro: storia delle posizioni (la piu' recente in 0), larghezza rivolta alla camera */
 const h=X.h;h.copyWithin(3,0,h.length-3);const tl=X.t2.copy(pos).addScaledVector(fwd,-.11);h[0]=tl.x;h[1]=tl.y;h[2]=tl.z;
 const a=X.tr.geometry.attributes.position.array,cam=GX.cam.position,trOn=t>P1,TL=t>=P4?.4:.5;let dist=0;for(let k=0;k<X.N;k++){const o=k*3,px=h[o],py=h[o+1],pz=h[o+2];if(k)dist+=Math.hypot(px-h[o-3],py-h[o-2],pz-h[o-1]);
  const k2=Math.min(X.N-1,k+1),dx=h[k2*3]-px||fwd.x,dy=h[k2*3+1]-py||fwd.y,dz=h[k2*3+2]-pz||fwd.z;
  let sx=dy*(cam.z-pz)-dz*(cam.y-py),sy=dz*(cam.x-px)-dx*(cam.z-pz),sz=dx*(cam.y-py)-dy*(cam.x-px);const L=Math.hypot(sx,sy,sz)||1,w=(trOn?.016:0)*Math.max(0,1-dist/TL)*(t>=P4?1.4:1)/L;
  a[k*6]=px+sx*w;a[k*6+1]=py+sy*w;a[k*6+2]=pz+sz*w;a[k*6+3]=px-sx*w;a[k*6+4]=py-sy*w;a[k*6+5]=pz-sz*w}
 X.tr.geometry.attributes.position.needsUpdate=true;
 /* spinta: onda d'urto perpendicolare alla rotta, piccolo lampo, scossa e campo visivo che si apre */
 if(t>=P1&&!W.pun){W.pun=1;for(let k=0;k<X.N;k++)X.h.set([pos.x,pos.y,pos.z],k*3);X.ring.visible=true;X.ring.position.copy(pos);X.ring.lookAt(X.t3.copy(pos).add(fwd));flashScreen('#9fefff',.25,.25);W.sh=.06;if(SND.home)SND.home('toggle',true);HAPT.play([18,30,8])}
 if(X.ring.visible){const k=(t-P1)/.6;if(k>=1)X.ring.visible=false;else{X.ring.scale.setScalar(.05+E.outC(k)*.55);X.ring.material.opacity=(1-k)*.9}}
 W.sh=Math.max(t>=P4?.05*E.inC(Math.min(1,(t-P4)/(W.T-P4)))+.01:0,W.sh-rdt*.12);
 /* campo visivo: chiuso sul rover all'accensione, aperto in crociera, ancora piu' aperto nel tuffo */
 W.fov=t<P1?44:t<P3?72:t<P4?58:62;
 /* scudo di plasma: dall'ambra al bianco mentre scende */const hk=t<P4?0:Math.min(1,(t-P4)/.45);X.pl.visible=hk>.01&&!window.__nopl;const wh=t>W.T-.35;X.pl.material.opacity=hk*(wh?.3:.12+Math.random()*.08);X.pl.material.color.setHex(wh?0xffd890:0xff6a10);
 /* camera */
 if(t<P1){/* tre quarti davanti, la camera gli gira attorno (distanza fissa) mentre i getti si accendono */const k=E.ioC(t/P1);gxOrb(pos,X.hf,.75+2.39*k,1.25-.2*k,.2+.14*k);GX.gl.copy(pos);GX.k=6}
 else if(t<P3){GX.gp.copy(pos).addScaledVector(fwd,-1.05).y+=.34;GX.gl.copy(pos).addScaledVector(fwd,2.2);GX.k=t<P2?14:9}
 else if(t<P4){/* avvicinamento: la camera si sposta di lato e indietro, il rover passa davanti al disco del pianeta */const k=E.ioC((t-P3)/(P4-P3));const sd=X.t3.set(fwd.z,0,-fwd.x).normalize();
  GX.gp.copy(pos).addScaledVector(fwd,-1.05-.45*k).addScaledVector(sd,.15*k).y+=.34+.3*k;GX.gl.copy(pos).lerp(W.P,.1+.06*k);GX.k=6}
 else{/* tuffo: dietro e di lato, quasi in piano, per non guardare il dorso illuminato */GX.gp.copy(pos).addScaledVector(fwd,-1.1).addScaledVector(X.t3.set(fwd.z,0,-fwd.x).normalize(),.16).y+=.04;GX.gl.copy(pos).lerp(W.P,.22);GX.k=12}
 /* scie di velocita': ciano in crociera, braci ambra nel tuffo */
 const on=t>P1+.1,lv=on?Math.min(1,(t-P1-.1)*2.5)*(t>W.T-.25?0:1)*(t>=P3&&t<P4?.45:1):0;GX.spd.visible=lv>.02;GX.spd.material.color.setHex(t>=P4?0xffb060:0x9fd0f0);
 if(GX.spd.visible){const a2=GX.spd.geometry.attributes.position.array,vz=(t<P3?30:t<P4?14:46)*rdt;
  GX.sp.forEach((q,k)=>{q.z-=vz;if(q.z<.4)q.z=10+Math.random()*4;const x=Math.cos(q.a)*q.r,y=Math.sin(q.a)*q.r,l=q.l*lv*(t>=P4?2.4:1.2);a2.set([x,y,-q.z,x,y,-q.z-l],k*6)});GX.spd.geometry.attributes.position.needsUpdate=true}
 /* scheda di rotta nella banda in basso: compare in crociera, diventa INGRESSO IN ATMOSFERA nel tuffo */
 const cd=ui('gxCard');if(t>P2+.2&&W.crd===0){W.crd=1;cd.className='in'}
 if(t>=P4&&W.crd===1){W.crd=2;cd.className='in ent';cd.querySelector('small').textContent=$t('INGRESSO IN ATMOSFERA','ATMOSPHERIC ENTRY')}
 /* tinta dell'atmosfera che sale, poi lampo e nero */
 if(t>=P4){const k=Math.min(1,(t-P4)/(W.T-P4)),ac=PVC[W.i].atm;PP.tint.setRGB(1+((ac>>16&255)/255-1)*k*.55,1+((ac>>8&255)/255-1)*k*.55,1+((ac&255)/255-1)*k*.55)}
 if(t>=P4&&!W.ent){W.ent=1;SND.ar('gxEntry',0);HAPT.play([12,40,20,40,30])}
 if(t>=W.T-.55&&W.ent===1){W.ent=2;flashScreen(hex(PVC[W.i].atm),.5,.45)}
 if(t>=W.T-.5)PP.fade=Math.min(1,PP.fade+rdt*2.2);
 if(t>=W.T)gxWarpEnd()}
function gxWarpEnd(){const W=GX.warp;if(!W)return;GX.warp=null;if(GX.rv){GX.sc.remove(GX.rv);GX.rv=null}GX.spd.visible=false;if(GX.wr){GX.wr.tr.visible=GX.wr.ring.visible=false}GX.spd.material.color.setHex(0x9fd0f0);ui('gxCard').className='';cinOn(false);GX.on=false;SV.here=W.i;GX.ap=SV.planet;state='menu';startRun()}
function gxFrame(rdt){
 if(curPal!==GALPAL){setPal(GALPAL);curPal=GALPAL}PP.tint.setRGB(1,1,1);PP.sat=1.18;PP.low=0;PP.ca=damp(PP.ca,0,4,rdt);PP.fl=Math.max(0,PP.fl-rdt*PP.flD);if(!GX.warp)PP.fade=damp(PP.fade,0,5,rdt);
 GX.t+=rdt;const t=GX.t;
 GX.pl.forEach((o,i)=>{o.spin.rotation.y+=rdt*(i===GX.f?.3:.16);o.anim.forEach(f=>f(t,rdt))});
 if(GX.warp)gxWarp(rdt);else{if(GX.ov){gxOvFit();gxOvCam(GX.gp,GX.gl)}else gxCamFor(GX.f,GX.gp,GX.gl);GX.k=damp(GX.k,3.2,.8,rdt)}
 /* vista d'insieme: peso smorzato, pianeti ingranditi, contenuto alzato nella zona libera sopra la scheda */
 const ok0=GX.ovk||0;GX.ovk=GX.warp?0:damp(ok0,GX.ov?1:0,3.2,rdt);if(GX.ovk<.002&&!GX.ov)GX.ovk=0;
 if(GX.ovk!==ok0||GX.ovk>0){GX.ps=1+(GXOV.ps-1)*E.ioC(GX.ovk);GX.pl.forEach((o,i)=>o.S.scale.setScalar(GXS[i]*GX.ps))}else GX.ps=1;
 const c=GX.cam;GX.cp.x=damp(GX.cp.x,GX.gp.x,GX.k,rdt);GX.cp.y=damp(GX.cp.y,GX.gp.y,GX.k,rdt);GX.cp.z=damp(GX.cp.z,GX.gp.z,GX.k,rdt);
 GX.cl.x=damp(GX.cl.x,GX.gl.x,GX.k*1.2,rdt);GX.cl.y=damp(GX.cl.y,GX.gl.y,GX.k*1.2,rdt);GX.cl.z=damp(GX.cl.z,GX.gl.z,GX.k*1.2,rdt);
 c.position.copy(GX.cp);const Wv=GX.warp;if(Wv&&Wv.sh>0&&SV.fx!==false){c.position.x+=(Math.random()-.5)*Wv.sh;c.position.y+=(Math.random()-.5)*Wv.sh}c.lookAt(GX.cl);c.aspect=APP.w/APP.h;if(GX.ovk>0&&GX.oy)c.setViewOffset(APP.w,APP.h,0,GX.oy*E.ioC(GX.ovk),APP.w,APP.h);else if(c.view&&c.view.enabled)c.clearViewOffset();c.fov=Wv?damp(c.fov,Wv.fov,Wv.t<GXW.P2&&Wv.t>GXW.P1?9:3,rdt):damp(c.fov,50,3,rdt);c.updateProjectionMatrix();c.updateMatrixWorld();
 /* mirino, rover sulla mappa, rotta */
 const fp=GX.pl[GX.f].S.position,fr=GXS[GX.f];GX.ret.visible=!GX.warp;if(GX.ret.visible){GX.ret.position.copy(fp);GX.ret.quaternion.copy(c.quaternion);GX.ret.scale.setScalar(fr*GX.ps*(1.42+.04*Math.sin(t*3)));GX.retI.rotation.z=t*.35}
 const h=gxHere(),hp=GX.pl[h].S.position,hr=GXS[h]*GX.ps,a=t*.7;GX.ship.visible=!GX.warp;GX.ship.position.set(hp.x+Math.cos(a)*hr*1.75,hp.y+hr*.35,hp.z+Math.sin(a)*hr*1.75);GX.ship.lookAt(hp.x+Math.cos(a+.3)*hr*1.75,hp.y+hr*.35,hp.z+Math.sin(a+.3)*hr*1.75);
 const rt=!GX.warp&&GX.f!==h&&GX.f<SV.planets;GX.route.visible=rt;if(rt){const ar=GX.route.geometry.attributes.position.array,A=hp,B=fp,d=A.distanceTo(B),n=56,o=(t*.9)%1;
  for(let k=0;k<n;k++){const s=(k+o)/n,a2=(1-s)*(1-s),b2=2*(1-s)*s,c2=s*s,my=Math.max(A.y,B.y)+d*.2+1;
   if(s<.07||s>.93){ar[k*3]=0;ar[k*3+1]=-999;ar[k*3+2]=0;continue}ar[k*3]=A.x*a2+(A.x+B.x)*.5*b2+B.x*c2;ar[k*3+1]=A.y*a2+my*b2+B.y*c2;ar[k*3+2]=A.z*a2+(A.z+B.z)*.5*b2+B.z*c2}GX.route.geometry.attributes.position.needsUpdate=true}
 gxLabels();
 draw(GX.sc,c)}

/* SCHERMATA DEL TITOLO: spazio profondo animato, senza rover. Scena leggera a parte (7 draw call), costruita alla prima apertura,
   disegnata solo con la vista del titolo (30 fps del menu): strati di stelle che ruotano a velocita' diverse (parallasse), stelle che
   brillano, galassia a spirale che gira dietro la scritta TOCCA PER INIZIARE, nebulose che respirano, stelle cadenti ogni 3-7 s.
   Nessuna allocazione per fotogramma. */
const TSP={ok:false,t:0};
function tspBuild(){const sc=new THREE.Scene();sc.background=new THREE.Color(0x02030a);const cam=new THREE.PerspectiveCamera(55,1,.1,700);sc.add(cam);TSP.sc=sc;TSP.cam=cam;const rnd=pvRng(9173);
 const pts=(n,col,sz,r0,r1,flat)=>{const a=new Float32Array(n*3);for(let k=0;k<n;k++){const u=rnd()*2-1,t=rnd()*6.283,r=r0+rnd()*(r1-r0),s=Math.sqrt(1-u*u);a[k*3]=Math.cos(t)*s*r;a[k*3+1]=u*r*(flat||1);a[k*3+2]=Math.sin(t)*s*r}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));return new THREE.Points(g,new THREE.PointsMaterial({color:col,size:sz,sizeAttenuation:false,fog:false}))};
 /* strati: lontano fitto e fioco, medio, vicino brillante (brillio sul colore), accenti ciano e ambra */
 TSP.lay=[[1100,0x3a4a6a,1,380,460,.012],[420,0x8a96aa,1,300,360,.02],[130,0xffffff,2,240,290,.03],[30,0x9fd0f0,2,220,260,-.026],[22,0xffb000,2,220,260,.022]].map(([n,c,sz,r0,r1,w])=>{const p=pts(n,c,sz,r0,r1);p.userData.w=w;p.userData.c=new THREE.Color(c);sc.add(p);return p});
 /* galassia a spirale (spirale logaritmica a due bracci + bracci secondari): disco fioco, stelle dei bracci, ammassi rosa, rigonfiamento caldo
    in due Points con colori per vertice (puntini da 1 e da 2 px), alone ellittico del disco e nucleo; tutto in un gruppo inclinato che gira */
 {const A=[],Ac=[],B=[],Bc=[],C=new THREE.Color(),gs=()=>(rnd()+rnd()+rnd()-1.5)/1.5,put=(P,Q,x,y,z,h)=>{P.push(x,y,z);C.setHex(h);Q.push(C.r,C.g,C.b)};
  const arm=(r,k)=>k*Math.PI+Math.log(1+r*9)*2.35,RR=44;
  for(let k=0;k<2200;k++){const r=Math.pow(rnd(),.85),th=rnd()*6.283;put(A,Ac,Math.cos(th)*r*RR*1.05,gs()*(1.6-r),Math.sin(th)*r*RR*1.05,rnd()<.5?0x3b4c94:0x4f62b4)}
  for(let k=0;k<1500;k++){const r=.08+Math.pow(rnd(),.8)*.92,a=k%2,w=(.05+.16*r)*gs(),th=arm(r,a)+w*2.2,R=r*RR;const h=r<.3?(rnd()<.5?0xffe8c0:0xc8d4ff):(rnd()<.6?0x8fa8ff:0xd8e2ff);
   put(A,Ac,Math.cos(th)*R,gs()*.7,Math.sin(th)*R,h);if(rnd()<.09)put(B,Bc,Math.cos(th)*R,gs()*.5,Math.sin(th)*R,0xeaf0ff)}
  for(let k=0;k<500;k++){const r=.25+rnd()*.7,a=k%2,th=arm(r,a)+Math.PI*.5+gs()*.25,R=r*RR*.95;put(A,Ac,Math.cos(th)*R,gs()*.6,Math.sin(th)*R,0x6478d0)}
  for(let c=0;c<16;c++){const r=.25+rnd()*.65,a=c%2,th0=arm(r,a);for(let k=0;k<7;k++){const th=th0+gs()*.06,R=r*RR+gs()*1.2;put(B,Bc,Math.cos(th)*R,gs()*.4,Math.sin(th)*R,k<2?0xffd0e4:0xff5a9a)}}
  for(let k=0;k<420;k++){const r=Math.abs(gs())*.16,th=rnd()*6.283,R=r*RR;{const L=rnd()<.25;put(L?B:A,L?Bc:Ac,Math.cos(th)*R,gs()*R*.55,Math.sin(th)*R,rnd()<.5?0xffe2a8:0xffc070)}}
  /* polvere: puntini scuri opachi sul bordo interno dei bracci, appena davanti al disco (verso la camera): danno profondita' alla spirale */
  const D=[],Dc=[];for(let k=0;k<760;k++){const r=.12+Math.pow(rnd(),.9)*.75,a=k%2,th=arm(r,a)-.3+gs()*.07,R=r*RR;put(D,Dc,Math.cos(th)*R,.55+gs()*.25,Math.sin(th)*R,rnd()<.5?0x070912:0x0d1124)}
  const mk=(P,Q,sz)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(Q,3));return new THREE.Points(g,new THREE.PointsMaterial({size:sz,sizeAttenuation:false,vertexColors:true,fog:false}))};
  const gx=new THREE.Group();gx.position.set(6,-14,-160);gx.rotation.set(.98,0,-.34);sc.add(gx);TSP.gx=gx;TSP.gal=new THREE.Group();gx.add(TSP.gal);TSP.gal.add(mk(A,Ac,1));TSP.galB=mk(B,Bc,2);TSP.gal.add(TSP.galB);TSP.gal.add(mk(D,Dc,2));
  const sm=(c0,c1)=>new THREE.SpriteMaterial({map:gxTex(c0,c1),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false});
  const disk=new THREE.Sprite(sm('rgba(70,100,200,.55)','rgba(30,45,120,.25)'));disk.position.copy(gx.position);disk.scale.set(96,50,1);disk.material.rotation=.34;sc.add(disk);TSP.disk=disk;
  const core=new THREE.Sprite(sm('rgba(255,236,200,1)','rgba(255,150,80,.4)'));core.position.copy(gx.position);core.scale.set(22,15,1);core.material.rotation=.34;sc.add(core);TSP.core=core}
 /* nebulose */
 TSP.neb=[['rgba(60,110,220,.85)','rgba(20,40,120,.45)',-70,46,-190,170,3],['rgba(210,40,90,.7)','rgba(90,10,50,.4)',90,10,-210,150,4],['rgba(80,220,200,.45)','rgba(20,80,100,.28)',-30,-60,-230,140,5],['rgba(150,70,220,.5)','rgba(50,20,90,.3)',60,70,-250,120,6]].map(d=>{
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:gxTex(d[0],d[1],d[6]),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));sp.position.set(d[2],d[3],d[4]);sp.scale.setScalar(d[5]);sp.userData.s=d[5];sp.userData.x=d[2];sc.add(sp);return sp});
 /* galassie lontane: due macchie ellittiche inclinate (profondita' oltre la galassia principale) */
 for(const [c0,c1,x,y,z,sx,sy,ro] of [['rgba(255,230,200,.9)','rgba(160,120,200,.3)',-62,44,-300,30,9,.62],['rgba(200,220,255,.8)','rgba(80,110,200,.28)',72,-70,-320,20,7,-.42]]){
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:gxTex(c0,c1),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));sp.position.set(x,y,z);sp.scale.set(sx,sy,1);sp.material.rotation=ro;sc.add(sp)}
 /* scintille a quattro punte (texture fatta una volta), figlie della camera e piazzate in coordinate di schermo ai bordi, lontano dalle scritte */
 const s4=(()=>{const cv=document.createElement('canvas');cv.width=cv.height=32;const x=cv.getContext('2d');for(const v of[0,1]){const g=v?x.createLinearGradient(16,0,16,32):x.createLinearGradient(0,16,32,16);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;v?x.fillRect(15,0,2,32):x.fillRect(0,15,32,2)}
  const r=x.createRadialGradient(16,16,0,16,16,6);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=r;x.fillRect(0,0,32,32);const t=new THREE.CanvasTexture(cv);return t})();TSP.s4=s4;
 TSP.spk=[[-.84,.86,3.2,0xffffff],[.86,.5,2.4,0x9fd0f0],[-.8,-.06,1.8,0xffd9a0],[.78,-.42,2.8,0xffffff],[-.7,-.86,2.2,0x9fd0f0],[.44,.93,1.7,0xffd9a0],[.9,-.9,1.6,0xffffff]].map(([nx,ny,s,c],i)=>{
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:s4,color:c,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));sp.userData={nx,ny,s,ph:i*1.9,sp:.5+((i*37)%10)/14};cam.add(sp);return sp});
 /* stelle cadenti: scia affusolata (texture che sfuma verso la coda) e testa a quattro punte */
 const tr=(()=>{const cv=document.createElement('canvas');cv.width=64;cv.height=8;const x=cv.getContext('2d'),g=x.createLinearGradient(0,0,64,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.85,'rgba(255,255,255,.85)');g.addColorStop(1,'rgba(255,255,255,1)');x.fillStyle=g;x.fillRect(0,2,64,4);x.fillStyle='rgba(255,255,255,.35)';x.fillRect(40,1,24,1);x.fillRect(40,6,24,1);return new THREE.CanvasTexture(cv)})();
 TSP.met=[0,1].map(()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:tr,color:0xdff4ff,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false,side:THREE.DoubleSide}));m.visible=false;sc.add(m);
  const h=new THREE.Sprite(new THREE.SpriteMaterial({map:s4,color:0xeaf6ff,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));h.visible=false;sc.add(h);return{m,h,t:0,d:1,x:0,y:0,vx:0,vy:0,L:0}});TSP.mT=2.2;
 TSP.ok=true}
function tspFrame(rdt){if(!TSP.ok)tspBuild();
 if(curPal!==GALPAL){setPal(GALPAL);curPal=GALPAL}PP.tint.setRGB(1,1,1);PP.sat=1.18;PP.low=0;PP.ca=damp(PP.ca,0,4,rdt);PP.fl=Math.max(0,PP.fl-rdt*PP.flD);PP.fade=damp(PP.fade,0,4,rdt);
 const t=TSP.t+=rdt,still=SV.fx===false;
 TSP.lay.forEach((p,i)=>{p.rotation.z+=rdt*p.userData.w*.35;p.rotation.y+=rdt*p.userData.w*.12;if(i>=2)p.material.color.copy(p.userData.c).multiplyScalar(.72+.28*Math.sin(t*(1.7+i*.6)+i))});
 TSP.gal.rotation.y+=rdt*.05;TSP.gx.rotation.z=-.34+.025*Math.sin(t*.11);TSP.gx.rotation.x=.98+.02*Math.sin(t*.07);TSP.core.material.opacity=.82+.18*Math.sin(t*.9);TSP.disk.material.opacity=.75+.12*Math.sin(t*.37);TSP.galB.material.color.setScalar(.85+.15*Math.sin(t*1.3));
 TSP.neb.forEach((n,i)=>{n.scale.setScalar(n.userData.s*(1+.05*Math.sin(t*.23+i*1.7)));n.position.x=n.userData.x+Math.sin(t*.05+i)*6;n.material.opacity=.82+.18*Math.sin(t*.31+i*2.3)});
 /* stelle cadenti nella meta' alta, dirette in basso e di lato */
 if(!still){TSP.mT-=rdt;if(TSP.mT<=0){TSP.mT=rnd(3,7);const M=TSP.met.find(o=>!o.m.visible);if(M){const sd=Math.random()<.5?-1:1;M.x=-sd*rnd(10,60);M.y=rnd(20,70);M.vx=sd*rnd(70,110);M.vy=-rnd(25,45);M.t=0;M.d=rnd(.55,.9);M.L=rnd(16,28);M.m.visible=true}}}
 for(const M of TSP.met){if(!M.m.visible)continue;M.t+=rdt;const u=M.t/M.d;if(u>=1){M.m.visible=false;M.h.visible=false;continue}const x=M.x+M.vx*M.t,y=M.y+M.vy*M.t,a=Math.atan2(M.vy,M.vx);
  const ln=M.L*Math.min(1,u*4);M.m.position.set(x-Math.cos(a)*ln*.5,y-Math.sin(a)*ln*.5,-200);M.m.rotation.set(0,0,a);M.m.scale.set(ln,.7,1);const o=Math.sin(Math.PI*u);M.m.material.opacity=o;M.h.visible=true;M.h.position.set(x,y,-199);M.h.scale.setScalar(4.5*(.7+.3*o));M.h.material.opacity=o}
 for(const M of TSP.met)if(!M.m.visible)M.h.visible=false;
 /* scintille: posizione in coordinate di schermo (a 60 di distanza), brillio lento con un lampo ogni tanto */
 {const hh=Math.tan(27.5*Math.PI/180)*60,hw=hh*APP.w/APP.h;for(const sp of TSP.spk){const d=sp.userData,w=Math.sin(t*d.sp+d.ph),f=Math.max(0,Math.sin(t*.37*d.sp+d.ph*2.3))**24;sp.position.set(d.nx*hw,d.ny*hh,-60);sp.scale.setScalar(d.s*1.3*(.55+.3*w+.9*f));sp.material.opacity=.55+.3*w+.15*f;sp.material.rotation=f*.6}}
 /* camera: deriva lenta e respiro; al tocco (TSP.go) vola dentro la galassia e sfuma al nero, poi la base entra (tspGoEnd) */
 const c=TSP.cam;let gz=0,gf=0;if(TSP.go){TSP.go+=rdt;const u=Math.min(1,TSP.go/TSP.GO),e=E.ioC(u);gz=-108*e;gf=16*E.inC(u);if(u>=1){tspGoEnd();return}}
 c.position.set(Math.sin(t*.07)*3*(1-Math.min(1,-gz/60)),Math.sin(t*.05)*2-gz*.17,gz);c.rotation.set(Math.sin(t*.04)*.025,Math.sin(t*.06)*.035,Math.sin(t*.03)*.02);c.aspect=APP.w/APP.h;c.fov=55+gf;c.updateProjectionMatrix();c.updateMatrixWorld();
 if(TSP.go)PP.fade=Math.max(PP.fade,E.inC(Math.max(0,(TSP.go/TSP.GO-.5)/.5)));
 draw(TSP.sc,c)}
/* tocco sul titolo: il logo si allontana, la camera vola verso la galassia (.75 s), nero, poi la base entra con la camera che scende sul rover e i pannelli a cascata */
TSP.GO=.75;
function tspGo(){if(TSP.go||MV.v!=='title')return;MV.seen=true;audio();if(matchMedia('(prefers-reduced-motion: reduce)').matches||!TSP.ok){tspGoEnd();return}TSP.go=1e-4;ui('mvTitle').classList.add('out');SND.home('whoosh')}
function tspGoEnd(){TSP.go=0;ui('mvTitle').classList.remove('out');const red=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!red){PP.fade=1;MV.cd=MVCAM.hub[1]+4.5;MV.cy=MVCAM.hub[0]+1.6}
 mNav('hub');if(!red){const h=document.querySelector('.mv[data-v=hub]'),b=ui('mBar');for(const x of[h,b]){x.classList.remove('boot');void x.offsetWidth;x.classList.add('boot')}clearTimeout(TSP.bt);TSP.bt=setTimeout(()=>{h.classList.remove('boot');b.classList.remove('boot')},1100)}}

/* ================= HANGAR DELLA HOME (officina con oblo') =================
   La base e le schermate Hangar/Arsenale/Bestiario/Opzioni non mostrano il pianeta: il rover sta su una piattaforma girevole in un
   hangar-officina, davanti a un grande oblo' da cui si vede lo spazio. Scena a parte (HNG.sc) costruita alla prima apertura; finche' la
   vista e' attiva il rover (R.g) passa nella scena dell'hangar (hgSync) e si disegna coi suoi mesh originali (layer 31 acceso sulla camera
   solo per questo disegno). Statici fusi (mergeLeaves), ripetizioni in InstancedMesh, texture piccole fatte una volta, una sola ombra
   (faro principale, la proietta solo il rover), tavolozza HGPAL, riflessi del rover da una mappa d'ambiente dell'hangar (HNG.env). */
const HGPAL=[0x000000,0x0d1016,0x1b2029,0x2f3642,0x4c5563,0x7d8794,0xd8dde3,0x00e5ff,0x1f6f8a,0xffb000,0xff6a00,0x6a3a1e,0x3a2a20,0x2a4fa0,0x8ad62a,0xb0122a];
/* camera dell'hangar per vista: [altezza del punto guardato, distanza, elevazione]: il rover resta tra la barra in alto e il pannello */
const MVCAM_H={hub:[-.15,8.4,.2],ha:[-2,10.5,.34],ar:[-2,10.5,.34],bx:[-2.62,12,.42],op:[-1.67,10,.34]};
const HGW={z:-5.6,hy:2.45,hr:2.45};/* fronte del muro, centro e raggio dell'oblo' */
function hgTex(w,h,f,rep){const cv=document.createElement('canvas');cv.width=w;cv.height=h;f(cv.getContext('2d'),w,h);const t=new THREE.CanvasTexture(cv);if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1])}return t}
function hgRnd(s){return()=>(s=(s*16807)%2147483647)/2147483647}
function hgBuild(){const sc=new THREE.Scene();sc.background=new THREE.Color(0x04060a);HNG.sc=sc;const r=HNG.r={},st=new THREE.Group();sc.add(st);const rn=hgRnd(7177);
 const B=(w,h,d,x,y,z,m,p)=>P('box',m,w,h,d,x,y,z,p||st),C=(g,m,sx,sy,sz,x,y,z,p)=>P(g,m,sx,sy,sz,x,y,z,p||st);
 const {z:WZ,hy:HY,hr:HR}=HGW;
 /* --- texture (una volta) --- */
 const plateTx=(base,seam,hi,rv)=>(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);for(let i=0;i<700;i++){x.fillStyle=`rgba(${rn()<.55?'0,0,0':'255,255,255'},${(rn()*.06).toFixed(3)})`;x.fillRect(rn()*w,rn()*h,1+rn()*4,1)}
  x.fillStyle=seam;x.fillRect(0,0,w,2);x.fillRect(0,0,2,h);x.fillRect(0,h/2-1,w,2);x.fillStyle=hi;x.fillRect(0,2,w,1);x.fillRect(2,0,1,h);x.fillRect(0,h/2+1,w,1);
  x.fillStyle=rv;for(const[a,b]of[[7,7],[w-7,7],[7,h/2-7],[w-7,h/2-7],[7,h/2+7],[w-7,h/2+7],[7,h-7],[w-7,h-7]]){x.beginPath();x.arc(a,b,2.2,0,7);x.fill()}
  const g=x.createLinearGradient(0,h*.6,0,h);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(20,10,0,.18)');x.fillStyle=g;x.fillRect(0,0,w,h)};
 const floorT=hgTex(128,128,(x,w,h)=>{plateTx('#2a2f37','#111419','#3b424d','#59616d')(x,w,h);x.fillStyle='rgba(255,255,255,.05)';for(let yy=h/2+14;yy<h-10;yy+=7)for(let xx=14+((yy/7|0)%2?3:0);xx<w-12;xx+=7)x.fillRect(xx,yy,4,1)},[12,12]);
 const wallT=hgTex(128,128,plateTx('#30363f','#14171c','#434a55','#5e6672'),[.5,.5]);
 const haz=hgTex(64,16,(x,w,h)=>{x.fillStyle='#111';x.fillRect(0,0,w,h);x.fillStyle='#e0a000';for(let i=-2;i<8;i++){x.beginPath();x.moveTo(i*10,h);x.lineTo(i*10+8,h);x.lineTo(i*10+16+0,0);x.lineTo(i*10+8,0);x.fill()}});haz.wrapS=THREE.RepeatWrapping;
 const grad=hgTex(8,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.25,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,w,h)});
 const dot=hgTex(32,32,(x)=>{const g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,32,32)});HNG.dot=dot;
 const add=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false},o||{}));
 const steel=MS(0x3a414c),dark=MS(0x1c2028),mid=MS(0x59616d),amb=MS(0xd99a1a),teal=MS(0x2d5f78),rust=MS(0x6a3a1e);
 /* --- pavimento a lastre e muro con l'oblo' (estrusione con foro) --- */
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(24,24).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:floorT,roughness:.82,metalness:.18}));fl.position.z=-3;fl.receiveShadow=true;sc.add(fl);
 const ws=new THREE.Shape();ws.moveTo(-10,0);ws.lineTo(10,0);ws.lineTo(10,10);ws.lineTo(-10,10);ws.lineTo(-10,0);const ho=new THREE.Path();ho.absarc(0,HY,HR,0,Math.PI*2,true);ws.holes.push(ho);
 const wall=new THREE.Mesh(new THREE.ExtrudeGeometry(ws,{depth:.5,bevelEnabled:false,curveSegments:30}),new THREE.MeshStandardMaterial({map:wallT,roughness:.7,metalness:.35}));wall.position.z=WZ-.5;wall.receiveShadow=true;sc.add(wall);
 /* fascia di pericolo alla base del muro e zoccolo */
 for(const sd of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(6.6,.34,.06),new THREE.MeshStandardMaterial({map:haz.clone(),roughness:.6}));b.material.map.repeat.set(8,1);b.material.map.needsUpdate=true;b.position.set(sd*(HR+.55+3.3),.17,WZ+.03);sc.add(b)}
 /* --- oblo': tunnel, flangia, bulloni, corona di strisce, lamelle dell'iride, vetro con riflessi --- */
 const tun=new THREE.Mesh(new THREE.CylinderGeometry(HR,HR,.62,30,1,true).rotateX(Math.PI/2),new THREE.MeshStandardMaterial({color:0x3a414c,roughness:.55,metalness:.5,side:THREE.BackSide}));tun.position.set(0,HY,WZ-.31);sc.add(tun);
 {const t=new THREE.Mesh(new THREE.TorusGeometry(HR+.2,.2,6,36),MS(0x4d5562));t.position.set(0,HY,WZ+.04);t.scale.z=.7;st.add(t)}
 {const t=new THREE.Mesh(new THREE.TorusGeometry(HR+.05,.08,4,36),dark);t.position.set(0,HY,WZ+.12);st.add(t)}
 {const n=28,bo=new THREE.InstancedMesh(new THREE.CylinderGeometry(.06,.06,.08,6).rotateX(Math.PI/2),MS(0x7d8794),n),o=new THREE.Object3D();for(let k=0;k<n;k++){const a=k/n*6.283;o.position.set(Math.cos(a)*(HR+.2),HY+Math.sin(a)*(HR+.2),WZ+.2);o.updateMatrix();bo.setMatrixAt(k,o.matrix)}sc.add(bo)}
 {const rg=new THREE.RingGeometry(HR+.44,HR+.7,72,1),p=rg.attributes.position,uv=rg.attributes.uv;for(let k=0;k<p.count;k++){const x=p.getX(k),y=p.getY(k),a=Math.atan2(y,x);uv.setXY(k,(a/6.283+1)%1*1.0001,Math.hypot(x,y)>HR+.57?1:0)}
  const ht=haz.clone();ht.repeat.set(30,1);ht.needsUpdate=true;const m=new THREE.Mesh(rg,new THREE.MeshStandardMaterial({map:ht,roughness:.6,metalness:.1}));m.position.set(0,HY,WZ+.02);sc.add(m);
  const e=new THREE.Mesh(new THREE.TorusGeometry(HR+.72,.05,4,48),dark);e.position.set(0,HY,WZ+.03);st.add(e)}
 for(let k=0;k<12;k++){const a=k/12*6.283+.2,bl=new THREE.Group();bl.position.set(0,HY,WZ-.58);bl.rotation.z=a;st.add(bl);B(.62,.11,.04,.12,HR-.05,0,MS(0x262b33),bl);B(.62,.025,.045,.12,HR-.11,0,amb,bl)}
 {const gl=new THREE.Mesh(new THREE.CircleGeometry(HR,30),add(0x061226));gl.position.set(0,HY,WZ-.6);sc.add(gl)}
 r.refl=[];for(const [x,y,a,w,l] of[[-.95,.75,.62,.34,2.4],[-.55,.55,.62,.07,2.7]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,l),add(0x0b1422));m.position.set(x,HY+y,WZ-.57);m.rotation.z=a;sc.add(m);r.refl.push(m)}
 /* --- lo spazio oltre l'oblo' (non si vede da altre parti: il muro lo copre) --- */
 const sp=new THREE.Group();sc.add(sp);r.sp=sp;
 /* posizioni nello spazio in unita' del raggio apparente dell'oblo' visto dalla camera a riposo (cosi' pianeta e luna cadono dentro l'oblo') */
 const P0=new THREE.Vector3(0,1.5,8.2),Hc=new THREE.Vector3(0,HY,WZ),dir=Hc.clone().sub(P0),ar=HR/dir.length();dir.normalize();const rt=new THREE.Vector3().crossVectors(dir,new THREE.Vector3(0,1,0)).normalize(),up=new THREE.Vector3().crossVectors(rt,dir);
 const at=(ox,oy,D)=>P0.clone().addScaledVector(dir,D).addScaledVector(rt,ox*ar*D).addScaledVector(up,oy*ar*D);HNG.at=at;HNG.ar=ar;
 for(const [n,c,s] of[[600,0x56607a,1],[220,0xb8c4dc,1],[60,0xffffff,2],[14,0x9fd0f0,2],[9,0xffcf80,2]]){const a=new Float32Array(n*3);for(let k=0;k<n;k++){const q=at((rn()-.5)*3.4,(rn()-.5)*3.4,140+rn()*60);a[k*3]=q.x;a[k*3+1]=q.y;a[k*3+2]=q.z}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));sp.add(new THREE.Points(g,new THREE.PointsMaterial({color:c,size:s,sizeAttenuation:false,fog:false})))}
 for(const [c0,c1,x,y,s] of[['rgba(60,110,230,.85)','rgba(20,40,130,.4)',-.5,.4,1.3],['rgba(200,50,120,.55)','rgba(80,15,60,.3)',.6,-.2,1.1],['rgba(90,220,200,.3)','rgba(20,80,100,.18)',.1,.85,.9]]){const s2=new THREE.Sprite(new THREE.SpriteMaterial({map:gxTex(c0,c1),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));s2.position.copy(at(x,y,170));s2.scale.setScalar(s*ar*170*2);sp.add(s2)}
 /* gigante gassoso a fasce con terminatore e anelli (luce cotta nei colori dei vertici, nessuna luce in piu') */
 {const L=new THREE.Vector3(-.75,.35,.55).normalize(),g=new THREE.SphereGeometry(1,28,18),p=g.attributes.position,col=new Float32Array(p.count*3),c=new THREE.Color(),c1=new THREE.Color(0xe0a050),c2=new THREE.Color(0x8a4a22),c3=new THREE.Color(0xf2d6a0),n=new THREE.Vector3();
  for(let i=0;i<p.count;i++){n.fromBufferAttribute(p,i);const b=Math.sin(n.y*11+Math.sin(n.x*3)*.8)*.5+.5,b2=Math.sin(n.y*27+1.3)*.5+.5;c.copy(c1).lerp(c2,b*.7).lerp(c3,b2*.25);const d=n.dot(L),sh=THREE.MathUtils.smoothstep(d,-.18,.45);c.multiplyScalar(.05+.95*sh);const rim=Math.pow(1-Math.abs(n.z),3)*Math.max(0,d+.3);c.r+=rim*.15;c.g+=rim*.3;c.b+=rim*.6;col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b}
  g.setAttribute('color',new THREE.BufferAttribute(col,3));const pl=new THREE.Group();pl.position.copy(at(-.42,.22,110));pl.rotation.z=-.32;sp.add(pl);r.pl=pl;const ps=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,fog:false}));ps.scale.setScalar(ar*110*.3);pl.add(ps);
  const RK=ar*110*.3/7,rg=new THREE.RingGeometry(9*RK,15*RK,64,3),rp=rg.attributes.position,rc=new Float32Array(rp.count*3),v=new THREE.Vector3();for(let i=0;i<rp.count;i++){v.fromBufferAttribute(rp,i);const d=v.length()/RK,u=(d-9)/6,k=(Math.sin(u*40)*.3+.7)*(u<.08||u>.94?.2:1)*(Math.abs(u-.62)<.04?.15:1),sh=v.x<-.5*RK&&Math.abs(v.y)<7*RK?.35:1;c.setHex(0xb8a890).multiplyScalar(k*.55*sh);rc[i*3]=c.r;rc[i*3+1]=c.g;rc[i*3+2]=c.b}
  rg.setAttribute('color',new THREE.BufferAttribute(rc,3));const ri=new THREE.Mesh(rg,new THREE.MeshBasicMaterial({vertexColors:true,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,side:THREE.DoubleSide,fog:false}));ri.rotation.x=-1.25;pl.add(ri)}
 /* luna grigia e satellite che passa lampeggiando */
 {const L=new THREE.Vector3(-.75,.35,.55).normalize(),g=new THREE.IcosahedronGeometry(1,2),p=g.attributes.position,col=new Float32Array(p.count*3),n=new THREE.Vector3();for(let i=0;i<p.count;i++){n.fromBufferAttribute(p,i).normalize();const k=(.08+.92*THREE.MathUtils.smoothstep(n.dot(L),-.1,.5))*(.75+.25*Math.sin(n.x*9+n.y*7));col[i*3]=.62*k;col[i*3+1]=.64*k;col[i*3+2]=.7*k}g.setAttribute('color',new THREE.BufferAttribute(col,3));const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,fog:false}));m.position.copy(at(.6,.12,60));m.scale.setScalar(ar*60*.07);sp.add(m);r.moon=m}
 r.sat=new THREE.Sprite(new THREE.SpriteMaterial({map:dot,color:0xffc070,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));r.sat.scale.setScalar(.6);sp.add(r.sat);r.satT=0;
 /* --- muro: costoloni, tubi con valvole, manometro, bacheca degli attrezzi, monitor, quadro elettrico --- */
 for(const sd of[-1,1]){B(.42,10,.45,sd*4.15,5,WZ+.2,steel);B(.5,.3,.55,sd*4.15,.15,WZ+.24,dark);B(.46,.08,.5,sd*4.15,.42,WZ+.24,amb);
  for(const y of[.5,.82]){const L=6.2;C('cyl',sd>0?teal:rust,y>.6?.16:.22,L,y>.6?.16:.22,sd*(HR+.62+L/2),y,WZ+.18).rotation.z=Math.PI/2;C('cyl',dark,y>.6?.2:.27,.12,y>.6?.2:.27,sd*(HR+.7),y,WZ+.18).rotation.z=Math.PI/2}
  C('cyl',sd>0?teal:rust,.22,.55,.22,sd*(HR+.62),.27,WZ+.18);C('sph',sd>0?teal:rust,.24,.24,.24,sd*(HR+.62),.5,WZ+.18)}
 {const v=new THREE.Group();v.position.set(3.45,.82,WZ+.42);st.add(v);const w=new THREE.Mesh(new THREE.TorusGeometry(.22,.035,5,16),MS(0xb0122a));v.add(w);B(.06,.4,.04,0,0,0,dark,v);B(.4,.06,.04,0,0,0,dark,v)}
 {const g=new THREE.Group();g.position.set(-3.3,1.05,WZ+.06);st.add(g);B(1.3,1.65,.06,0,.75,0,MS(0x3d3326),g);for(let i=0;i<8;i++)for(let j=0;j<10;j++)B(.03,.03,.02,-.55+i*.157,.05+j*.155,.04,dark,g);
  B(.07,.7,.05,-.4,.9,.07,mid,g);C('tor',mid,.26,.26,.8,-.4,1.3,.07,g);B(.06,.55,.05,-.15,.85,.07,amb,g);B(.24,.12,.07,-.15,1.15,.07,steel,g);B(.05,.62,.05,.1,.8,.07,teal,g);B(.05,.5,.05,.28,.85,.07,mid,g);C('cyl',dark,.14,.06,.14,.28,1.12,.07,g).rotation.x=Math.PI/2;B(.5,.12,.05,.25,.25,.07,amb,g)}
 {const g=new THREE.Group();g.position.set(3.35,2.25,WZ+.08);st.add(g);B(1.05,.78,.12,0,0,0,dark,g);B(.2,.4,.06,0,-.55,0,dark,g);
  r.scrT=hgTex(64,48,(x,w,h)=>{x.fillStyle='#02161c';x.fillRect(0,0,w,h);x.strokeStyle='#00e5ff';x.lineWidth=1;x.beginPath();for(let i=0;i<w;i++){const y=26+Math.sin(i*.35)*6+Math.sin(i*.11)*5;i?x.lineTo(i,y):x.moveTo(i,y)}x.stroke();x.fillStyle='#ffb000';x.fillRect(4,4,18,3);x.fillRect(4,9,10,3);x.fillStyle='#00e5ff';for(let i=0;i<6;i++)x.fillRect(40+i*4,42-i*3,2,i*3+2);x.fillStyle='rgba(0,229,255,.25)';for(let y=0;y<h;y+=2)x.fillRect(0,y,w,1)});r.scrT.wrapS=THREE.RepeatWrapping;
  const s=new THREE.Mesh(new THREE.PlaneGeometry(.9,.62),new THREE.MeshBasicMaterial({map:r.scrT,color:0xa0ffff,fog:false}));s.position.z=.065;g.add(s)}
 {const g=new THREE.Group();g.position.set(3.2,1.05,WZ+.1);st.add(g);B(.62,.78,.18,0,0,0,MS(0x4a5060),g);B(.64,.06,.2,0,.4,0,amb,g);B(.5,.08,.02,0,-.25,.1,dark,g);
  r.led=[];for(let k=0;k<5;k++){const m=new THREE.Mesh(GEO.box,new THREE.MeshBasicMaterial({color:k%2?0xffb000:0x00e5ff,fog:false}));m.scale.set(.06,.04,.02);m.position.set(-.2+k*.1,.22,.1);g.add(m);r.led.push(m)}
  for(let k=0;k<3;k++)B(.1,.18,.05,-.15+k*.15,0,.11,dark,g)}
 /* due cavi che scendono ad arco davanti all'oblo' */
 for(const [a,b,c,col] of[[[-10,7.5,WZ+1.2],[-1.2,5.4,WZ+1.4],[6,8.8,WZ+1.1],0x15181e],[[-6,9,WZ+1.8],[1.8,6.6,WZ+2],[10,8,WZ+1.6],0x2a2014]]){const cu=new THREE.QuadraticBezierCurve3(new THREE.Vector3(...a),new THREE.Vector3(...b),new THREE.Vector3(...c));st.add(new THREE.Mesh(new THREE.TubeGeometry(cu,24,.035,4),MS(col)))}
 /* --- piattaforma girevole: fossa con luci a inseguimento, corpo, fascia a strisce, piano a lastre, anello ciano, tacche --- */
 C('cyl',MS(0x0e1116),4.2,.04,4.2,0,.02,0);C('cyl',dark,3.5,.15,3.5,0,.075,0);
 {const n=24;r.chase=new THREE.InstancedMesh(new THREE.BoxGeometry(.1,.03,.05),new THREE.MeshBasicMaterial({fog:false}),n);const o=new THREE.Object3D();for(let k=0;k<n;k++){const a=k/n*6.283;o.position.set(Math.cos(a)*1.93,.045,Math.sin(a)*1.93);o.rotation.y=-a;o.updateMatrix();r.chase.setMatrixAt(k,o.matrix);r.chase.setColorAt(k,new THREE.Color(0))}sc.add(r.chase)}
 const tt=new THREE.Group();sc.add(tt);r.tt=tt;
 {const m=new THREE.MeshStandardMaterial({map:haz.clone(),roughness:.6,metalness:.2});m.map.repeat.set(22,1);m.map.needsUpdate=true;const b=new THREE.Mesh(new THREE.CylinderGeometry(1.76,1.76,.11,48,1,true),m);b.position.y=.075;tt.add(b)}
 {const topT=hgTex(128,128,(x,w,h)=>{x.fillStyle='#2b3038';x.fillRect(0,0,w,h);x.strokeStyle='#15181d';x.lineWidth=2;for(const rr of[20,40,58]){x.beginPath();x.arc(64,64,rr,0,7);x.stroke()}for(let k=0;k<8;k++){const a=k/8*6.283;x.beginPath();x.moveTo(64+Math.cos(a)*20,64+Math.sin(a)*20);x.lineTo(64+Math.cos(a)*62,64+Math.sin(a)*62);x.stroke()}
   x.fillStyle='#5a626e';for(let k=0;k<16;k++){const a=k/16*6.283;x.beginPath();x.arc(64+Math.cos(a)*52,64+Math.sin(a)*52,1.6,0,7);x.fill()}for(let i=0;i<400;i++){x.fillStyle=`rgba(255,255,255,${(rn()*.04).toFixed(3)})`;x.fillRect(rn()*w,rn()*h,2,1)}});
  const top=new THREE.Mesh(new THREE.CircleGeometry(1.72,48).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:topT,roughness:.78,metalness:.25}));top.position.y=.151;top.receiveShadow=true;tt.add(top)}
 r.ringM=new THREE.MeshBasicMaterial({color:0x00e5ff,fog:false});{const t=new THREE.Mesh(new THREE.TorusGeometry(1.55,.026,4,64).rotateX(Math.PI/2),r.ringM);t.position.y=.155;tt.add(t)}
 r.ntM=new THREE.MeshBasicMaterial({color:0xffb000,fog:false});for(let k=0;k<12;k++){const a=k/12*6.283,m=new THREE.Mesh(GEO.box,r.ntM);m.scale.set(.12,.02,.04);m.position.set(Math.cos(a)*1.65,.16,Math.sin(a)*1.65);m.rotation.y=-a;tt.add(m)}
 r.pc=new THREE.Color(0x00e5ff);r.pulse=0;
 /* --- banco di saldatura a sinistra: braccio robotico ambra che salda un cingolo di ricambio --- */
 {const wp=new THREE.Group();wp.position.set(-2.25,0,-2.55);st.add(wp);B(.75,.62,.5,0,.31,0,dark,wp);B(.8,.05,.55,0,.64,0,mid,wp);for(let k=0;k<5;k++)B(.14,.08,.42,-.3+k*.15,.71,0,MS(0x3a3026),wp);C('cyl',steel,.34,.14,.34,.24,.74,0,wp).rotation.x=Math.PI/2;C('cyl',dark,.36,.18,.36,-.22,.74,.06,wp).rotation.z=Math.PI/2}
 {const ab=new THREE.Group();ab.position.set(-2.75,0,-3.55);sc.add(ab);P('cyl6',amb,.8,.1,.8,0,.05,0,ab);P('cyl',dark,.44,.5,.44,0,.35,0,ab);
  const y=new THREE.Group();y.position.y=.62;ab.add(y);r.aY=y;P('box',amb,.5,.28,.5,0,.1,0,y);P('cyl',dark,.3,.36,.3,0,.26,0,y).rotation.x=Math.PI/2;
  const s=new THREE.Group();s.position.y=.26;y.add(s);r.aS=s;P('box',amb,.2,1.2,.22,0,.6,0,s);P('box',dark,.22,.08,.24,0,.95,0,s);
  const e=new THREE.Group();e.position.y=1.2;s.add(e);r.aE=e;P('cyl',dark,.24,.3,.24,0,0,0,e).rotation.x=Math.PI/2;P('box',amb,.16,.95,.18,0,.48,0,e);
  const w=new THREE.Group();w.position.y=.96;e.add(w);r.aW=w;P('cyl',dark,.14,.2,.14,0,.05,0,w);P('cone',mid,.1,.28,.1,0,.28,0,w);const tp=new THREE.Object3D();tp.position.y=.44;w.add(tp);r.tip=tp;
  /* cavo e luce rotante sulla base */
  r.bcn=new THREE.MeshBasicMaterial({color:0xffb000,fog:false});P('cyl',r.bcn,.12,.1,.12,.26,.15,.26,ab);r.bcnA=0}
 r.tipG=new THREE.Sprite(new THREE.SpriteMaterial({map:dot,color:0xbfe8ff,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));r.tipG.scale.setScalar(.01);sc.add(r.tipG);
 {const n=90,a=new Float32Array(n*3),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));const m=new THREE.Points(g,new THREE.PointsMaterial({color:0xffd27a,size:2,sizeAttenuation:false,fog:false,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}));m.frustumCulled=false;sc.add(m);r.spk={m,a,v:new Float32Array(n*3),l:new Float32Array(n),i:0,n}}
 /* --- a destra: carrello degli attrezzi e bombole --- */
 {const g=new THREE.Group();g.position.set(2.35,0,-2.7);g.rotation.y=-.35;st.add(g);B(.9,.9,.55,0,.55,0,MS(0x1f6f8a),g);for(let k=0;k<4;k++){B(.84,.02,.02,0,.27+k*.2,.28,dark,g);B(.3,.03,.03,0,.36+k*.2,.29,mid,g)}B(.94,.05,.58,0,1.02,0,dark,g);for(const sx of[-.38,.38])for(const sz of[-.22,.22])C('cyl',dark,.1,.08,.1,sx,.05,sz,g).rotation.x=Math.PI/2;
  B(.07,.4,.05,-.25,1.06,0,mid,g).rotation.z=1.45;C('tor',mid,.18,.18,.6,-.05,1.07,0,g).rotation.x=Math.PI/2;B(.3,.12,.2,.25,1.1,.05,amb,g);C('cyl',teal,.12,.22,.12,.05,1.16,-.15,g)}
 for(const [x,z,c] of[[2.95,-4.3,0x2d5f78],[3.35,-4.55,0xd99a1a],[2.62,-4.65,0x4c5563]]){C('cyl',MS(c),.36,1.45,.36,x,.725,z);C('sph',MS(c),.36,.3,.36,x,1.45,z);C('cyl',dark,.1,.16,.1,x,1.62,z);C('tor',mid,.14,.14,.4,x,1.7,z).rotation.x=Math.PI/2}
 B(.08,.06,1.1,2.98,1.1,-4.45,dark);
 /* rulli di cingolo di ricambio impilati, cavo a terra dal braccio al muro, macchie d'olio */
 for(let k=0;k<3;k++){const c=C('cyl',k===1?amb:dark,.62,.2,.62,2.05+k*.03,.1+k*.2,-1.55);C('cyl',mid,.2,.22,.2,2.05+k*.03,.1+k*.2,-1.55);c.rotation.y=k}
 {const cu=new THREE.CatmullRomCurve3([new THREE.Vector3(-2.6,.03,-3.4),new THREE.Vector3(-2.2,.03,-3.9),new THREE.Vector3(-2.7,.03,-4.6),new THREE.Vector3(-2.3,.03,WZ+.05)]);st.add(new THREE.Mesh(new THREE.TubeGeometry(cu,20,.03,4),MS(0x15181e)))}
 for(const [x,z,s] of[[-1.9,-3.6,.7],[2.6,-3.3,.5],[1.2,-4.6,.4]]){const m=new THREE.Mesh(new THREE.CircleGeometry(s,12).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.3,depthWrite:false,fog:false}));m.position.set(x,.006,z);m.scale.z=.6;sc.add(m)}
 /* segni a terra: linee tratteggiate ambra attorno alla baia e numero della baia dietro la piattaforma */
 {const lm=MS(0xc08a10);for(let k=-6;k<=6;k++){B(.28,.006,.07,k*.42,.003,-3.1,lm);if(Math.abs(k)<=5){B(.07,.006,.28,-2.55,.003,-3.1+(k+6)*.42*.5+.2,lm);B(.07,.006,.28,2.55,.003,-3.1+(k+6)*.42*.5+.2,lm)}}
  const nt=hgTex(128,64,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='rgba(220,150,20,.85)';x.font='bold 56px monospace';x.textAlign='center';x.textBaseline='middle';x.fillText('07',w/2,h/2+3)});const nm=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.7).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:nt,transparent:true,roughness:.8}));nm.position.set(0,.004,-4.2);sc.add(nm)}
 /* pulviscolo nella luce */
 {const n=110,a=new Float32Array(n*3),b=new Float32Array(n*3);for(let k=0;k<n;k++){b[k*3]=(rn()-.5)*6;b[k*3+1]=rn()*4.2+.2;b[k*3+2]=-rn()*6.2+.5}a.set(b);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));const m=new THREE.Points(g,new THREE.PointsMaterial({color:0x7c8fb0,size:1,sizeAttenuation:false,fog:false,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,opacity:.8}));m.frustumCulled=false;sc.add(m);r.dust={m,a,b,n}}
 /* --- luci: emisfera calda e scura, faro principale con ombra (solo il rover la proietta), controluce fredda dall'oblo', lampada ambra, lampo della saldatura --- */
 sc.add(new THREE.HemisphereLight(0x7a86a0,0x3a3028,1));/* luce diffusa senza riflessi: schiarisce il rover senza lucidarlo */
 const key=new THREE.SpotLight(0xffeedd,1.2,30,.42,.75,1);key.position.set(5,8.5,2.2);key.target.position.set(0,.6,-.3);/* di lato e alto: il riflesso dei piani orizzontali del rover non torna verso la camera (niente teste bianche) */
 {const f=new THREE.DirectionalLight(0xc4d2f0,.75);f.position.set(-9,1.6,3.5);sc.add(f)}/* riempimento radente da sinistra: mai dalla direzione della camera, altrimenti le facce piatte rivolte alla camera la riflettono in pieno (scocca bianca) */key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.near=4;key.shadow.camera.far=18;key.shadow.bias=-.0015;sc.add(key,key.target);r.key=key;
 const bl=new THREE.DirectionalLight(0x5f8ae8,.38);bl.position.set(0,1.2,-9);bl.target.position.set(0,1,0);/* controluce quasi orizzontale e tenue: se viene dall'alto i piani superiori la riflettono verso la camera alta (scocca bianca) */sc.add(bl,bl.target);
 for(const sd of[-1,1]){const lp=new THREE.PointLight(sd<0?0xffa64d:0xffc98a,2.2,5.6,1.5);/* portata limitata al muro: non arriva al rover */lp.position.set(sd*3.3,3.6,WZ+1.6);sc.add(lp)}/* lampade da officina che illuminano il muro ai lati dell'oblo' */
 r.wl=new THREE.PointLight(0x9fd8ff,0,2.6,2);sc.add(r.wl);/* portata corta: il lampo della saldatura non arriva al rover */
 /* statici fusi (stesso materiale = una sola mesh) */
 mergeLeaves(st);
 /* mappa d'ambiente per i riflessi del rover: interno scuro e caldo, oblo' blu alle spalle, fari in alto */
 try{if(!HERO.pm)HERO.pm=new THREE.PMREMGenerator(renderer);const es=new THREE.Scene(),mt=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,
   vertexShader:'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec3 vD;void main(){vec3 d=normalize(vD);float h=d.y;vec3 c=mix(vec3(.05,.045,.04),vec3(.16,.17,.2),smoothstep(-.25,.35,h));float w=max(dot(d,normalize(vec3(0.,.15,-1.))),0.);c+=vec3(.2,.38,.9)*smoothstep(.86,.97,w)*.7;float l=max(dot(d,normalize(vec3(.25,1.,.45))),0.);c+=vec3(1.,.9,.75)*(pow(l,60.)*.9+pow(l,6.)*.06);float a=max(dot(d,normalize(vec3(-.6,.4,.3))),0.);c+=vec3(1.,.6,.25)*pow(a,30.)*1.2;c+=vec3(.05,.6,.7)*smoothstep(.04,0.,abs(h+.08))*.25;gl_FragColor=linearToOutputTexel(vec4(c,1.));}'});
  es.add(new THREE.Mesh(new THREE.SphereGeometry(10,32,16),mt));const rt=HERO.pm.fromScene(es,.02,.1,50);HNG.env=rt.texture;mt.dispose()}catch(e){HNG.env=null}
 HNG.fx=[IFX.flash.m,IFX.ring.m,FXG.m,SG.m].filter(Boolean);
 HNG.ok=true}
/* il rover entra ed esce dall'hangar */
function hgSync(){const want=state==='menu'&&MV.v!=='title'&&MV.v!=='pl'&&!GX.on;if(want===HNG.on)return;
 if(want){if(!HNG.ok)hgBuild();HNG.sc.add(R.g);HNG.on=true;hgEnv(true)}else{scene.add(R.g);HNG.on=false;hgEnv(false)}}
function hgEnv(on){if(!HNG.env)return;const env=on?HNG.env:HERO.env;if(!env)return;for(const m of HERO.mats){m.envMap=env;m.envMapIntensity=(m.userData.envBase||1)*(on?HNG.envK:HERO.k);if(on){if(m.userData.r0==null){m.userData.r0=m.roughness;m.userData.m0=m.metalness}m.roughness=Math.max(m.userData.r0,.72);m.metalness=m.userData.m0*.55}else if(m.userData.r0!=null){m.roughness=m.userData.r0;m.metalness=m.userData.m0}m.needsUpdate=true}/* nell'hangar finitura piu' opaca: niente punti di luce bruciati sulla scocca */
 if(on){HNG.rc=HNG.rc||new THREE.Color();HNG.rc.copy(HERO.U.uRimCol.value);HNG.rk=HERO.U.uRimK.value;HERO.U.uRimCol.value.setHex(0x7fa6e8);HERO.U.uRimK.value=.2}else if(HNG.rc){HERO.U.uRimCol.value.copy(HNG.rc);HERO.U.uRimK.value=HNG.rk}}
/* braccio saldatore: spalla fissa in (-2.75,.88,-3.55), braccio 1,2, avambraccio .96, torcia .44 sempre verticale verso il basso */
const HGSH=new THREE.Vector3(-2.75,.88,-3.55);
function hgIK(T){const r=HNG.r,dx=T.x-HGSH.x,dz=T.z-HGSH.z,X=Math.hypot(dx,dz),Y=T.y+.44-HGSH.y,L1=1.2,L2=.96,D=clamp(Math.hypot(X,Y),.35,L1+L2-.02);
 const phi=Math.atan2(X,Y),al=Math.acos(clamp((L1*L1+D*D-L2*L2)/(2*L1*D),-1,1)),ga=Math.acos(clamp((L1*L1+L2*L2-D*D)/(2*L1*L2),-1,1)),t1=phi-al,e=Math.PI-ga;
 r.aY.rotation.y=Math.atan2(dz,-dx);r.aS.rotation.z=t1;r.aE.rotation.z=e;r.aW.rotation.set(0,0,Math.PI-t1-e)}
function hgArmSeq(){const V=(x,y,z)=>new THREE.Vector3(x,y,z),q=[];
 /* due cucine sul banco: lungo le piastre del cingolo, oppure sopra il rullo */
 const s=Math.random()<.55?[V(-2.52,.77,-2.47),V(-2.0,.77,-2.47)]:[V(-2.01,.93,-2.7),V(-2.01,.93,-2.4)];if(Math.random()<.5)s.reverse();
 const up=p=>p.clone().add(V(0,.32,0));
 q.push({to:up(s[0]),d:1.15},{to:s[0],d:.45},{to:null,d:.25},{to:s[1],d:rnd(2,2.8),w:1},{to:null,d:.2},{to:up(s[1]),d:.45});
 if(Math.random()<.6)q.push({to:V(-2.25,1.45,-2.25),d:.9},{to:null,d:rnd(.8,1.4)});
 q.push({to:V(-2.6,1.95,-3.05),d:1.1},{to:null,d:rnd(1,2.4)});return q}
/* armi montate e armature indossate: la piattaforma lampeggia del colore scelto */
function hgPulse(col){if(!HNG.ok)return;HNG.r.pc.setHex(col);HNG.r.pulse=1}
const HGC=new THREE.Color(),HGT=new THREE.Color(),HGV=new THREE.Vector3();
function hgFrame(rdt){const r=HNG.r,t=HNG.t+=rdt,fx=SV.fx!==false;
 /* piattaforma: gira col rover, anello ciano che respira, luci a inseguimento nella fossa */
 r.tt.rotation.y=R.g.rotation.y;r.pulse=Math.max(0,r.pulse-rdt*1.6);const pk=r.pulse*r.pulse;
 HGC.setHex(0x00e5ff).multiplyScalar(.75+.25*Math.sin(t*2.2)).lerp(HGT.copy(r.pc).multiplyScalar(1.6),pk);r.ringM.color.copy(HGC);r.ntM.color.setHex(0xffb000).multiplyScalar(.7+.3*Math.sin(t*3)).lerp(HGT,pk);
 {const n=r.chase.count,h=(t*7)%n;for(let k=0;k<n;k++){const d=(k-h+n)%n,v=d<1?1:d<4?Math.pow(.45,d):.05;HGC.setHex(k%6===0?0xffb000:0x00e5ff).multiplyScalar(v*(1+pk*2));r.chase.setColorAt(k,HGC)}r.chase.instanceColor.needsUpdate=true}
 /* braccio robotico: la punta della torcia segue un percorso a tappe (hgArmSeq) e la posa si calcola con la cinematica inversa (hgIK):
    avvicinamento sopra il giunto, discesa, saldatura lungo la cucitura con leggera oscillazione, risalita, controllo, riposo */
 {const A=HNG.arm||(HNG.arm={i:0,t:0,p:new THREE.Vector3(-2.55,2,-3),a:new THREE.Vector3(-2.55,2,-3),seq:null});
  if(!A.seq||A.i>=A.seq.length){A.seq=hgArmSeq();A.i=0;A.t=0;A.a.copy(A.p)}
  const s=A.seq[A.i];A.t+=rdt;const u=Math.min(1,A.t/s.d);if(s.to){A.p.lerpVectors(A.a,s.to,s.w?u:E.ioC(u))}
  HGV.copy(A.p);if(s.w){HGV.z+=Math.sin(A.t*16)*.014;HGV.x+=Math.sin(A.t*31)*.004}hgIK(HGV);
  if(u>=1){if(s.to)A.a.copy(s.to);A.i++;A.t=0}
  const weld=!!s.w&&u>.04&&u<.98;
  r.tip.getWorldPosition(HGV);const on=weld&&Math.random()<.85;const fl=on?.6+Math.random()*.8:0;r.wl.position.copy(HGV);r.wl.intensity=fl*1.1;r.tipG.position.copy(HGV);r.tipG.scale.setScalar(on?.25+Math.random()*.35:.001);
  const S=r.spk;if(on&&fx)for(let k=0;k<3;k++){const i=S.i;S.i=(S.i+1)%S.n;S.a[i*3]=HGV.x;S.a[i*3+1]=HGV.y;S.a[i*3+2]=HGV.z;S.v[i*3]=rnd(-1.6,1.6);S.v[i*3+1]=rnd(.2,2.4);S.v[i*3+2]=rnd(-1.2,1.8);S.l[i]=rnd(.35,.8)}
  for(let i=0;i<S.n;i++){if(S.l[i]<=0){S.a[i*3+1]=-9;continue}S.l[i]-=rdt;S.v[i*3+1]-=9*rdt;S.a[i*3]+=S.v[i*3]*rdt;S.a[i*3+1]+=S.v[i*3+1]*rdt;S.a[i*3+2]+=S.v[i*3+2]*rdt;if(S.a[i*3+1]<.72&&S.v[i*3+1]<0&&Math.abs(S.a[i*3]+2.25)<.4&&Math.abs(S.a[i*3+2]+2.55)<.28){S.a[i*3+1]=.72;S.v[i*3+1]*=-.3}else if(S.a[i*3+1]<.01){S.a[i*3+1]=.01;S.v[i*3+1]*=-.25;S.v[i*3]*=.6;S.v[i*3+2]*=.6}}S.m.geometry.attributes.position.needsUpdate=true;
  r.bcnA+=rdt*5;r.bcn.color.setHex(0xffb000).multiplyScalar(.35+.65*Math.max(0,Math.sin(r.bcnA)))}
 /* spazio: la stazione orbita piano, il satellite passa lampeggiando */
 r.sp.rotation.z=Math.sin(t*.02)*.05;r.pl.rotation.y+=rdt*.01;r.moon.rotation.y+=rdt*.05;
 r.satT-=rdt;if(r.satT<=0){r.satT=rnd(9,16);r.satX=-1.3;r.satY=rnd(-.1,.7)}r.satX+=rdt*.09;r.sat.position.copy(HNG.at(r.satX,r.satY+r.satX*.15,50));r.sat.material.opacity=r.satX<1.3?(Math.sin(t*9)>.6?1:.15):0;
 for(const m of r.refl)m.material.color.setHex(0x0b1422).multiplyScalar(.85+.15*Math.sin(t*.3+m.position.x));
 /* monitor che scorre, led del quadro */
r.scrT.offset.x=(t*.05)%1;
 r.led.forEach((m,k)=>{m.visible=Math.sin(t*(1.3+k*.7)+k*2)>-.3});
 /* pulviscolo che fluttua */
 {const D=r.dust;if(fx){for(let k=0;k<D.n;k++){D.a[k*3]=D.b[k*3]+Math.sin(t*.13+k)*.35;D.a[k*3+1]=D.b[k*3+1]+((t*.06+k*.37)%1.2)-.6;D.a[k*3+2]=D.b[k*3+2]+Math.cos(t*.11+k*1.7)*.3}D.m.geometry.attributes.position.needsUpdate=true}D.m.visible=fx}
 /* disegno: tavolozza dell'hangar, layer 31 (mesh originali del rover) e effetti globali spostati qui per questo fotogramma */
 if(curPal!==HGPAL){setPal(HGPAL);curPal=HGPAL}
 for(const o of HNG.fx)HNG.sc.add(o);camera.layers.enable(31);HNG.sc.updateMatrixWorld();
 HGT.copy(PP.tint);const s0=PP.sat,l0=PP.low,th0=PP.th;PP.tint.setRGB(1,1,1);PP.sat=1.12;PP.low=0;PP.th=th0*1.7;/* bagliore solo sulle parti luminose, non sulle superfici illuminate */
 draw(HNG.sc,camera);
 PP.tint.copy(HGT);PP.sat=s0;PP.low=l0;PP.th=th0;camera.layers.disable(31);for(const o of HNG.fx)scene.add(o)}

/* stato a destra di ogni riga dell'arsenale */
function arsChip(id){if(id==='drone')return `<span class="ach sp">${$t('IN CORSA','IN RUNS')}</span>`;if(SV.sel===id)return `<span class="ach on">${$t('IN USO','EQUIPPED')}</span>`;if(broken(id))return `<span class="ach dr">${$t('SCARICA','EMPTY')}</span>`;return `<span class="ach">${$t('MONTA','EQUIP')}</span>`}
/* scelta dell'arma dalla home: si monta subito sul rover in vista e la partita parte con quella */
function arsPick(id,row){const W=WEAPONS[id],w=SV.weapons[id];if(!w)return;audio();
 if(id==='drone'){retrig(row,'no');SND.home('deny');toast($t('Il drone si lancia durante la corsa, dalla tendina delle armi','The drone launches during a run, from the weapons drawer'),null);return}
 if(broken(id)){retrig(row,'no');SND.home('deny');toast($t(`${W.name} è scarica: la ricarichi da Zarko durante la corsa`,`${W.name} is empty: reload it at Zarko’s during a run`),'bad');return}
 ROT.foc=Math.PI-.55;ROT.v=0;ROT.idle=0;
 if(SV.sel===id){R.hop=1;SND.home('tick');return}
 SV.sel=id;save();mountWeapon();updateDrones();R.rc.v-=4;R.hop=1;SND.home('weapon');HAPT.play([7],1);
 fx.ring(0,.08,0,W.col,2.2,.4);fx.flash(0,1.1,0,W.col,1.3,.18);hgPulse(W.col);
 ui('mArs').querySelectorAll('.wr[data-w]').forEach(r=>{const k=r.dataset.w,on=k===id;r.classList.toggle('on',on);if(r.classList.contains('pk')){r.setAttribute('aria-pressed',on);r.lastElementChild.outerHTML=arsChip(k)}});
 retrig(row,'pick');renderHub()}
{const ma=ui('mArs');ma.addEventListener('click',e=>{const r=e.target.closest('.wr[data-w]');if(r&&state==='menu')arsPick(r.dataset.w,r)});
 ma.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const r=e.target.closest('.wr.pk');if(r){e.preventDefault();arsPick(r.dataset.w,r)}})}
function renderMenu(){
 renderRunSpeed();if(SV.rs&&SV.rs.dead&&state!=='over')runEnd();ui('mC').textContent=NF(bankC());shownCoins=SV.coins;
 {const dp=Math.round(defense()*100);ui('mStat').innerHTML=`<span class="tc lv"><small>${$t('LIVELLO','LEVEL')}</small><b>Lv.${rLvl()}</b></span><span class="tc"><small>${$t('PV','HP')}</small><b>${maxHP()}</b></span><span class="tc"><small>${$t('DIFESA','DEFENSE')}</small><b>${dp}<em>%</em></b></span><span class="tc"><small>${$t('ARMI','GUNS')}</small><b>${Object.keys(SV.weapons).length}<em>/20</em></b></span>`}
 gxInfo();ui('rotH').classList.toggle('gone',!!SV.rotHint);
 ui('mArm').innerHTML=armCards();renderBX();renderHub();
 ui('mArs').innerHTML=WORDER.map(id=>{const W=WEAPONS[id],w=SV.weapons[id];
  if(!w)return `<div class="wr px lk" style="--ic:${hex(W.col)}"><span class="ic">${ICON[id]}</span><div><b>${W.name}</b><small>${W.pl<SV.planets?$t('Si compra dal mercante','Sold by the merchant'):$t('Arriva con ','Comes with ')+PLANETS[W.pl].name}</small></div><span></span></div>`;
  const c=Math.round(w.cond),pct=w.lvl>=10?100:Math.round(w.xp/need(w.lvl)*100),dr=id==='drone',on=SV.sel===id,br=broken(id);
  /* righe possedute: si toccano per montare l'arma sul rover (il drone e' un supporto: si lancia in corsa) */
  return `<div class="wr px${dr?' sup':' pk'}${on?' on':''}${br&&!dr?' dry':''}" data-w="${id}" style="--ic:${hex(W.col)}"${dr?'':` role="button" tabindex="0" aria-pressed="${on}" aria-label="${W.name} Lv.${w.lvl}${on?$t(', in uso',', equipped'):''}"`}><span class="ic">${ICON[id]}</span><div><b>${W.name}<em>Lv.${w.lvl}</em></b><div class="m2"><span>${$t('ESP','XP')}</span><span class="tr"><i style="transform:scaleX(${pct/100});background:${hex(W.col)}"></i></span><span>${w.lvl>=10?'MAX':pct+'%'}</span></div><div class="m2"><span>${$t('MUNIZ.','AMMO')}</span><span class="tr"><i style="transform:scaleX(${c/100});background:${condCol(c)}"></i></span><span style="color:${condCol(c)}">${c}%</span></div></div>${arsChip(id)}</div>`}).join('');
 ui('muteB').classList.toggle('off',!SV.sfx&&!SV.mus);ui('visB').classList.toggle('on',SV.vis==='nitida');ui('muteB').classList.toggle('half',SV.sfx&&!SV.mus);
}
/* ================= BESTIARIO (home) =================
   Avvistare una specie sblocca nome, ruolo e descrizione; abbatterne k esemplari sblocca il dossier completo. */
const BXIC={Volatore:'<path d="M12 9C9 5 4 4 2 6c2 4 6 5 10 5s8-1 10-5c-2-2-7-1-10 3z"/><rect x="11" y="8" width="2" height="9"/>',
 Sciame:'<circle cx="7" cy="8" r="2"/><circle cx="16" cy="7" r="2"/><circle cx="12" cy="13" r="2.4"/><circle cx="6" cy="16" r="1.6"/><circle cx="18" cy="15" r="1.8"/>',
 Corazzato:'<rect x="3" y="13" width="18" height="6"/><rect x="6" y="8" width="9" height="5"/><rect x="15" y="9.5" width="7" height="2"/>',
 Sentinella:'<rect x="5" y="16" width="14" height="4"/><path d="M8 16a4 4 0 0 1 8 0z"/><rect x="11" y="6" width="2" height="7"/>',
 Bombardiere:'<ellipse cx="12" cy="9" rx="9" ry="4"/><rect x="10" y="13" width="4" height="2"/><circle cx="12" cy="19" r="2"/>',
 Boss:'<path d="M3 18h18l-2-10-4 4-3-6-3 6-4-4z"/>',_:'<path d="M12 3l8 9-8 9-8-9z"/>'};
const bxIcon=role=>`<svg viewBox="0 0 24 24" fill="currentColor">${BXIC[role]||BXIC._}</svg>`;
let bxPl=null;
function bxPips(v,th){let n=1;for(const t of th)if(v>t)n++;return Math.min(5,n)}
function renderBX(){if(DEV_BX&&!SV.devBx){SV.devBx=1;for(let p=0;p<5;p++)for(const id of bxList(p))SV.bx[id]={k:1e6};save()}
 if(DEV_BX&&!SV.devBxv){SV.devBxv=1;SV.bxv=SV.bxv||{};for(let p=0;p<5;p++){const o=SV.bxv['boss'+p]||(SV.bxv['boss'+p]={});for(const k of BXVO)o[k]=1;o.imp=1}save()}
 if(bxPl==null)bxPl=SV.planet;const pl=bxPl,P0=PLANETS[pl],list=bxList(pl);
 const chips=PLANETS.map((p,i)=>{const un=i<SV.planets,L=bxList(i),sn=L.filter(id=>SV.bx[id]).length,dn=L.filter(id=>{const r=SV.bx[id],q=bxInfo(id);return r&&r.k>=q.k}).length;
  return `<button class="bxc${i===pl?' on':''}${un&&dn===L.length?' ok':''}" data-pl="${i}"${un?'':' disabled'} aria-label="${un?p.name+' '+sn+'/'+L.length:'???'}">${un?p.name.toUpperCase():'???'}<span class="bp"><i style="width:${un?Math.round(sn/L.length*100):0}%"></i></span></button>`}).join('');
 const seen=list.filter(id=>SV.bx[id]).length;
 const cards=list.map(id=>{const i=bxInfo(id),rec=SV.bx[id],boss=id.startsWith('boss'),c=hex(i.d.acc);
  if(!rec)return `<button class="bc un${boss?' boss':''}" disabled><span class="ic">${bxIcon(boss?'Boss':'_')}</span><b>???</b><small>${$t('Non ancora avvistato','Not yet sighted')}</small></button>`;
  const full=rec.k>=i.k,pct=Math.min(100,Math.round(rec.k/i.k*100));
  return `<button class="bc${full?' ok':''}${boss?' boss':''}" data-id="${id}" style="--c:${c}"><span class="ic">${bxIcon(i.role)}</span><b>${i.name}</b><small>${roleT(i.role)}</small><span class="pg"><i style="width:${pct}%"></i></span></button>`}).join('');
 const dots=SV.planets>1?`<div class="bxSw" aria-hidden="true">${PLANETS.slice(0,SV.planets).map((p,i)=>`<i class="${i===pl?'on':''}"></i>`).join('')}<span>${$t('SCORRI PER CAMBIARE PIANETA','SWIPE TO CHANGE PLANET')}</span></div>`:'';
 ui('bxV').innerHTML=`<div class="bxPl">${chips}</div>${dots}<div class="bxLore"><b>${P0.name} · ${$t('come si vive','life here')}</b>${PLORE[pl]}<span class="bxCnt">${seen} / ${list.length} ${$t('specie avvistate','species sighted')}</span></div><div class="bxG">${cards}</div>`;
}
/* cambio pianeta: scheda in alto o scorrimento orizzontale sulla lista (con scivolata nel verso del gesto; ai bordi un piccolo urto) */
function bxGoPl(j,dir){const v=ui('bxV');if(j<0||j>=SV.planets||j===bxPl){v.style.setProperty('--bx',(dir>0?-10:10)+'px');retrig(v,'bump');return false}
 audio();SND.home('planet',j);dir=dir||(j>bxPl?1:-1);bxPl=j;renderBX();v.classList.remove('sl-l','sl-r');void v.offsetWidth;v.classList.add(dir>0?'sl-l':'sl-r');
 const sc=v.closest('.tp');if(sc)sc.scrollTop=0;return true}
{let sx=0,sy=0,st=0,on=false,sw=false;const v=ui('bxV');
 v.addEventListener('pointerdown',e=>{if(e.target.closest('.bxPl'))return;sx=e.clientX;sy=e.clientY;st=performance.now();on=true;sw=false});
 v.addEventListener('pointermove',e=>{if(!on)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(!sw&&Math.abs(dy)>14&&Math.abs(dy)>Math.abs(dx))on=false;else if(Math.abs(dx)>16&&Math.abs(dx)>Math.abs(dy)*1.4)sw=true});
 const end=e=>{if(!on)return;on=false;const dx=e.clientX-sx,dy=e.clientY-sy;if(sw&&Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4){bxSwiped=performance.now();bxGoPl(bxPl+(dx<0?1:-1),dx<0?1:-1)}};
 v.addEventListener('pointerup',end);v.addEventListener('pointercancel',()=>{on=false})}
let bxSwiped=0;
ui('bxV').addEventListener('click',e=>{if(performance.now()-bxSwiped<350)return;const c=e.target.closest('.bxc');if(c&&!c.disabled){bxGoPl(+c.dataset.pl);return}
 const b=e.target.closest('.bc');if(b&&b.dataset.id){audio();SND.home('dossier');bxOpen(b.dataset.id)}});
/* dossier sfogliabile: creature avvistate dello stesso pianeta, nell'ordine della lista (frecce sul riquadro 3D, scorrimento sul testo, frecce da tastiera) */
let bxCur=null;const bxNav=pl=>bxList(pl).filter(id=>SV.bx[id]);
function bxStep(d){if(!bxCur)return;const L=bxNav(bxInfo(bxCur).pl),k=L.indexOf(bxCur);if(L.length<2)return;audio();SND.home('dossier');bxOpen(L[(k+d+L.length)%L.length],d)}
/* varianti dei boss: descrizioni e anteprima sul modello 3D (gruppi xPl/xOrb/xHorn/xSpk/xImp di bsExtras) */
const BXVD={blindato:['Quattro placche assorbono il 40% dei danni fino a esaurire una riserva pari al 18% della vita. Continua a colpire il boss: la corazza si spezza progressivamente e non si rigenera.','Four plates absorb 40% of incoming damage until their reserve (18% of boss health) is depleted. Keep attacking the boss: the armor breaks progressively and never regenerates.'],
 vorticoso:['Raffiche a spirale in tutte le direzioni: muoviti seguendo il giro dei colpi.','Spiral volleys in every direction: move with the rotation of the shots.'],
 evocatore:['I rinforzi che chiama sono d’élite, con piu’ del doppio della vita.','The reinforcements it calls are elite, with more than double health.'],
 tempestoso:['La pioggia di colpi dall’alto e’ raddoppiata, con un colpo in piu’ sulla tua corsia.','Twice the rain from above, with an extra hit on your lane.'],
 martellante:['Piu’ grande e pesante: colpisce a ondate.','Bigger and heavier: it strikes in waves.'],
 impetuoso:['Piu’ piccolo e rapido: carica di lato.','Smaller and faster: it charges sideways.'],
 rabbioso:['Entra in furia prima, gia’ a due terzi della vita.','Goes into rage early, at two thirds of its health.'],
 imp:['Ogni 5 giri. Vita x1,7, sempre rabbioso, attacco Nova e colpi dell’abisso che accecano. Battuto la prima volta, apre il pianeta successivo.','Every 5 loops. Health x1.7, always enraged, Nova attack and abyss shots that blind. Beat it once to open the next planet.']};
const BXVO=['blindato','vorticoso','evocatore','tempestoso','martellante','impetuoso','rabbioso'];
function bxVarLook(key){const m=BXV.m,r=m&&m.userData.r;if(!r||!r.xImp)return;const d=BXV.e.d;
 for(const k of['xSpk','xPl','xOrb','xHorn','xImp'])r[k].visible=false;r.bM.color.setHex(d.col);r.accM.color.setHex(d.acc).multiplyScalar(HG);r.g.scale.setScalar(1.45);
 if(key==='imp'){r.xImp.visible=true;r.xImp.position.set(0,BSAN[+BXV.id.slice(4)].top+.8,0);r.impT.rotation.x=.22;r.xImp.scale.setScalar(.85);r.bM.color.multiplyScalar(.5);r.accM.color.setHex(0xc0001a).multiplyScalar(HG)}
 else if(key&&BSMOD[key]){const M2=BSMOD[key];if(M2.look)r[M2.look].visible=true;if(M2.sc)r.g.scale.setScalar(1.45*M2.sc);if(key==='blindato')bsArmorLook(r,BA_N)}
 BXV.piv.scale.setScalar(BXV.f.k*(key==='imp'?.8:key==='martellante'?.92:1));/* l'aureola dell'Ascesa resta dentro il riquadro */BXV.drawn=0;const t=ui('bxVt');t.textContent=key?(key==='imp'?$t('ASCESO','ASCENDED'):bsModName(key).toUpperCase()):''}
function bxVars(id){const o=(SV.bxv||{})[id]||{},n=BXVO.filter(k=>o[k]).length+(o.imp?1:0);
 const b=(k,cls)=>{const seen=!!o[k],nm=k==='imp'?$t('Asceso','Ascended'):bsModName(k),ds=BXVD[k];
  return seen?`<button type="button" class="bxVb ${cls||''}" data-var="${k}"><b>${nm}</b><small>${$t(ds[0],ds[1])}</small></button>`
   :`<button type="button" class="bxVb lk ${cls||''}" disabled><b>???</b><small>${k==='imp'?$t('Compare al giro 5','Appears on loop 5'):$t('Non ancora incontrata · dal giro 2','Not met yet · from loop 2')}</small></button>`};
 return `<div class="bxSec"><h4>${$t('Varianti','Variants')} · ${n} / ${BXVO.length+1}</h4><p>${$t('Dal giro 2 il boss arriva con 1-3 modifiche, colori e pezzi nuovi. Tocca una variante vista per mostrarla sul modello.','From loop 2 the boss comes with 1-3 modifiers, new colours and parts. Tap a variant you have met to show it on the model.')}</p><div class="bxVar"><button type="button" class="bxVb base on" data-var=""><b>${$t('Forma base','Base form')}</b><small>${$t('Come appare al primo giro.','As it appears on loop 1.')}</small></button>${BXVO.map(k=>b(k)).join('')}${b('imp','imp')}</div></div>`}
function bxOpen(id,dir){const i=bxInfo(id),rec=SV.bx[id];if(!i||!rec)return;bxCur=id;const full=rec.k>=i.k,c=hex(i.d.acc),boss=id.startsWith('boss');const NL=bxNav(i.pl),nk=NL.indexOf(id);
 const d=i.d,st=[[$t('Resistenza','Toughness'),boss?5:bxPips(d.hp,[12,30,70,150])],[$t('Danno','Damage'),bxPips(d.dmg,[10,16,22,28])],[$t('Velocità','Speed'),boss?2:bxPips(d.spd+(d.zig?3:0),[.5,2.5,4,6])]];
 const pane=ui('bxD').querySelector('.pn');pane.style.setProperty('--c',c);
 ui('bxT').innerHTML=`<div class="bxH"><span class="bxTag">${PLANETS[i.pl].name} · ${roleT(i.role)}<em>${nk+1} / ${NL.length}</em></span><h3>${i.name}</h3></div><p class="bxS">${i.short}</p>`+
  (full?`<div class="bxSt">${st.map(s=>`<div><span>${s[0]}</span><span class="pp">${[1,2,3,4,5].map(n=>`<i class="${n<=s[1]?'on':''}"></i>`).join('')}</span></div>`).join('')}</div>${bxAtk(d)}${boss?bxVars(id):''}<div class="bxSec"><h4>${$t('Origine','Origin')}</h4><p>${i.lore}</p></div><div class="bxSec"><h4>${$t('Come affrontarlo','How to beat it')}</h4><p>${i.tip}</p></div><p class="bxKc">${rec.k} ${$t('esemplari abbattuti','taken down')}</p>`
   :`<div class="bxLk"><b>${$t('Dossier incompleto','Incomplete dossier')}</b>${$t(`Abbatti ancora ${i.k-rec.k} ${i.k-rec.k===1?'esemplare':'esemplari'} per scoprire origine, statistiche e come affrontarlo.`,`Take down ${i.k-rec.k} more to unlock its origin, stats and how to beat it.`)}<span class="pg"><i style="width:${Math.round(rec.k/i.k*100)}%"></i></span><small>${rec.k} / ${i.k}</small></div>`);
 const wasOpen=!ui('bxD').hidden;ui('bxD').hidden=false;if(dir&&wasOpen){const t=ui('bxT');t.classList.remove('sw-l','sw-r');void t.offsetWidth;t.classList.add(dir>0?'sw-l':'sw-r');pane.scrollTop=0}else retrig(pane,'in');
 for(const b of[ui('bxPrev'),ui('bxNext')])b.hidden=NL.length<2;bxvShow(id);BXV.id=id;if(boss)bxVarLook('');ui('bxVt').textContent=''}
ui('bxPrev').addEventListener('click',e=>{e.stopPropagation();bxStep(-1)});ui('bxNext').addEventListener('click',e=>{e.stopPropagation();bxStep(1)});
ui('bxT').addEventListener('click',e=>{const v=e.target.closest('.bxVb');if(!v||v.disabled)return;audio();SND.home('toggle',1);ui('bxT').querySelectorAll('.bxVb').forEach(x=>x.classList.toggle('on',x===v));bxVarLook(v.dataset.var);
 const st=ui('bxStage');if(st&&v.dataset.var){const pn=ui('bxD').querySelector('.pn');pn.scrollTo({top:0,behavior:'smooth'})}});
{let sx=0,sy=0,st=0,on=false;const t=ui('bxT');t.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;sx=e.clientX;sy=e.clientY;st=performance.now();on=true});
 t.addEventListener('pointerup',e=>{if(!on)return;on=false;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)bxStep(dx<0?1:-1)});
 t.addEventListener('pointercancel',()=>{on=false})}
/* dossier: il colpo dedicato del nemico e il suo effetto sul rover */
const ESEF={nota:'torpore',lacrima:'buio',grido:'fuoco',baccello:'spine',inchiostro:'acido',ferraglia:'spinta',abisso:'buio',gemma:'gelo',bullone:'spinta',tracciante:'emp',colata:'fuoco',zanna:'gelo',fiocco:'gelarma',aurora:'abbaglio',seme:'veleno',aculeo:'spine',bolla:'acido',linfa:'visco',masso:'spinta',lapillo:'fuoco',cenere:'cenere',meteora:'fuoco',gravita:'buio',rifrazione:'abbaglio',ombra:'risucchio',lamento:'torpore',pungiglione:'veleno',grandine:'gelo',sporamadre:'acido',fuocodrago:'fuoco',frammento:'buio'};
function bxAtk(d){const f=d&&d.sk&&ES[d.sk];if(!f)return '';const k=ESEF[d.sk],st=STX[k];
 const chip=st?`<span class="bxEf" style="--e:${hex(st.c)}"><svg viewBox="0 0 8 8" shape-rendering="crispEdges" fill="currentColor">${STIC[st.ic]}</svg>${st.n}</span>`:k==='spinta'?`<span class="bxEf" style="--e:#ffb000">${$t('SPINTA','KNOCKBACK')}</span>`:'';
 return `<div class="bxSec"><h4>${$t('Attacco','Attack')} · ${f.n}</h4><p>${f.d}</p>${chip}</div>`}
function bxClose(){ui('bxD').hidden=true;bxCur=null;audio();SND.home('close')}
ui('bxD').addEventListener('click',e=>{if(e.target.closest('#bxX')||e.target.classList.contains('bk'))bxClose()});
/* USCIRE SENZA LA X: le schede (dossier del bestiario, scheda dell'armatura) si chiudono anche toccando fuori (velo .bk, gia' sopra),
   trascinando il pannello verso il basso dalla cima (il pannello segue il dito e torna su se il gesto e' corto) e con Esc.
   Il canvas 3D del bestiario e i controlli dentro il pannello non avviano il gesto. */
function sheetSwipe(root,close){const pn=root.querySelector('.pn');let y0=null,x0=0,dy=0,id=null,t0=0,on=false;
 pn.addEventListener('pointerdown',e=>{const g=!!e.target.closest('.grab');if(!g&&(e.target.closest('canvas,input,button')||pn.scrollTop>2))return;y0=e.clientY;x0=e.clientX;dy=0;id=e.pointerId;t0=performance.now();on=false});
 pn.addEventListener('pointermove',e=>{if(e.pointerId!==id||y0==null)return;const d=e.clientY-y0;
  if(!on){if(Math.abs(e.clientX-x0)>14&&Math.abs(e.clientX-x0)>Math.abs(d)){y0=null;return}if(d>10&&(pn.scrollTop<=2||e.target.closest('.grab'))){on=true;try{pn.setPointerCapture(id)}catch(_){}pn.style.transition='none'}else return}
  dy=Math.max(0,d);pn.style.transform=`translateY(${dy}px)`;const bk=root.querySelector('.bk');if(bk)bk.style.opacity=String(Math.max(.25,1-dy/400))});
 const end=e=>{if(e.pointerId!==id)return;id=null;if(!on){y0=null;return}on=false;y0=null;const fast=dy>40&&performance.now()-t0<260,bk=root.querySelector('.bk');
  pn.style.transition='transform .16s steps(4)';if(dy>110||fast){pn.style.transform=`translateY(${Math.max(dy,pn.offsetHeight)}px)`;setTimeout(()=>{close();pn.style.transform='';pn.style.transition='';if(bk)bk.style.opacity=''},140)}else{pn.style.transform='';if(bk)bk.style.opacity='';setTimeout(()=>{pn.style.transition=''},170)}};
 pn.addEventListener('pointerup',end);pn.addEventListener('pointercancel',end)}
sheetSwipe(ui('bxD'),bxClose);sheetSwipe(ui('arD'),()=>{audio();if(state==='menu')SND.home('close');else SND.tab();arClose()});

/* anteprima 3D della creatura (giradischi): retinatura e tavolozza del suo pianeta, si ruota col dito.
   Tutte le creature hanno la stessa grandezza apparente (area media della sagoma misurata sulla GPU una volta
   sola), con un piccolo scarto (BXSZ) che dice quale e' piu' grande; un controllo sul cilindro che le contiene
   garantisce che non escano mai dal riquadro, da qualunque lato e inclinazione le si guardi. */
const BXV={ok:false,W:200,H:150,t:0,acc:0,cache:{},yaw:-.5,pitch:.2,vy:0,dir:1,idle:9,drag:null,raf:0,rl:0,frz:0,
 P0:.2,PMIN:.02,PMAX:.78,D:6.4,FOV:30,T:1.42};
/* scarto di grandezza: dalla stazza reale (unita' di gioco) a un fattore tra .85 e 1.15, in scala logaritmica */
const BXSZ={m0:.45,m1:9,f0:.85,f1:1.15,cls:[[.75,'XS'],[1.25,'S'],[2,'M'],[3.4,'L'],[1/0,'XL']]};
function bxSzF(mr){return lerp(BXSZ.f0,BXSZ.f1,sat(Math.log(mr/BXSZ.m0)/Math.log(BXSZ.m1/BXSZ.m0)))}
function bxSzC(mr){const c=BXSZ.cls;for(let i=0;i<c.length;i++)if(mr<c[i][0])return i;return c.length-1}
function bxvInit(){if(BXV.ok||BXV.fail)return;
 try{BXV.r=new THREE.WebGLRenderer({canvas:ui('bxC'),antialias:false,alpha:false,powerPreference:'low-power'});BXV.r.setPixelRatio(1);BXV.r.setSize(BXV.W,BXV.H,false);
  const sc=BXV.sc=new THREE.Scene();sc.background=new THREE.Color(0x05070b);sc.add(new THREE.HemisphereLight(0xffffff,0x334455,1.05));const l=new THREE.DirectionalLight(0xffffff,1.25);l.position.set(3,5,4);sc.add(l);BXV.rim=new THREE.PointLight(0xffffff,1.2,12);BXV.rim.position.set(-2.5,2,-2.5);sc.add(BXV.rim);
  BXV.cam=new THREE.PerspectiveCamera(BXV.FOV,BXV.W/BXV.H,.1,80);
  /* pedana girevole: disco, anello del colore della creatura e tacche che ruotano col modello (si vede il giro anche sulle forme simmetriche) */
  const tn=BXV.turn=new THREE.Group();sc.add(tn);
  const ped=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.28,.1,40),MS(0x151b24));ped.position.y=-.05;tn.add(ped);
  BXV.ring=new THREE.Mesh(new THREE.TorusGeometry(1.2,.02,4,64),new THREE.MeshBasicMaterial({color:0x00e5ff}));BXV.ring.rotation.x=Math.PI/2;BXV.ring.position.y=.01;tn.add(BXV.ring);
  const NT=24,nt=BXV.notch=new THREE.InstancedMesh(new THREE.BoxGeometry(.035,.012,.13),new THREE.MeshBasicMaterial({color:0x334455}),NT),o3=new THREE.Object3D();
  for(let i=0;i<NT;i++){const a=i/NT*Math.PI*2,r=i?1.07:1.02;o3.position.set(Math.sin(a)*r,.006,Math.cos(a)*r);o3.rotation.set(0,a,0);o3.scale.set(i?1:1.6,1,i?1:1.9);o3.updateMatrix();nt.setMatrixAt(i,o3.matrix)}
  tn.add(nt);
  BXV.piv=new THREE.Group();sc.add(BXV.piv);
  if(!PVW.ok)pvInit();
  if(PVW.ok){BXV.rt=new THREE.WebGLRenderTarget(BXV.W,BXV.H,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});
   BXV.mat=new THREE.ShaderMaterial({uniforms:{t:{value:BXV.rt.texture},pal:{value:[...Array(16)].map(()=>new THREE.Color())},sig:{value:1},time:{value:0},res:{value:new THREE.Vector2(BXV.W,BXV.H)}},vertexShader:PVW.mat.vertexShader,fragmentShader:PVW.mat.fragmentShader,depthTest:false,depthWrite:false});
   BXV.qs=new THREE.Scene();BXV.qs.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),BXV.mat));BXV.qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1)}
  bxvInput();BXV.vis=true;
  /* anteprima fuori vista (scheda scorsa per leggere la lore): niente disegno */
  if(window.IntersectionObserver)new IntersectionObserver(en=>{BXV.vis=en[0].isIntersecting},{root:ui('bxD').querySelector('.pn')}).observe(ui('bxC'));
  BXV.ok=true}catch(err){BXV.fail=true}}
/* parti che non contano per la grandezza: nascoste, additive (aloni, cariche) o quasi trasparenti */
function bxSkip(o,root){for(let p=o;p;p=p.parent){if(!p.visible)return true;if(p===root)break}const mt=o.material;return !!(mt&&(mt.blending===THREE.AdditiveBlending||(mt.transparent&&mt.opacity<.3)))}
/* misura una volta per modello (in userData.bxm): cilindro verticale che lo contiene (centro, raggio, altezze)
   e area media della sagoma vista da 4 lati, in unita' di gioco */
function bxMeas(m,an){if(m.userData.bxm)return m.userData.bxm;
 const par=m.parent,p=m.position.clone(),r=m.rotation.clone(),s=m.scale.clone();if(par)par.remove(m);m.position.set(0,0,0);m.rotation.set(0,0,0);m.scale.setScalar(1);m.visible=true;
 const v=new V3(),im=new THREE.Matrix4(),wm=new THREE.Matrix4(),pts=[],skip=[];let x0=1/0,x1=-1/0,y0=1/0,y1=-1/0,z0=1/0,z1=-1/0;
 /* ingombro: posa di riposo + 12 pose dell'animazione (sciami e parti che si allargano), compreso il sobbalzo verticale */
 const pose=yy=>{m.updateMatrixWorld(true);m.traverse(o=>{if(!o.isMesh)return;if(bxSkip(o,m)){if(o.visible){o.visible=false;skip.push(o)}return}
  const pa=o.geometry.attributes.position,n=o.isInstancedMesh?o.count:1;
  for(let k=0;k<n;k++){if(o.isInstancedMesh){o.getMatrixAt(k,im);wm.multiplyMatrices(o.matrixWorld,im)}else wm.copy(o.matrixWorld);
   for(let i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i).applyMatrix4(wm);v.y+=yy;pts.push(v.x,v.z);
    if(v.x<x0)x0=v.x;if(v.x>x1)x1=v.x;if(v.y<y0)y0=v.y;if(v.y>y1)y1=v.y;if(v.z<z0)z0=v.z;if(v.z>z1)z1=v.z}}})};
 pose(0);if(an)for(let q=0;q<12;q++){const yy=an(.2);for(const o of skip)o.visible=true;skip.length=0;pose(yy||0)}
 m.rotation.set(0,0,0);m.updateMatrixWorld(true);
 if(!pts.length){x0=y0=z0=-.5;x1=y1=z1=.5}
 const cx=(x0+x1)/2,cz=(z0+z1)/2;let rh=.05;for(let i=0;i<pts.length;i+=2){const d=Math.hypot(pts[i]-cx,pts[i+1]-cz);if(d>rh)rh=d}
 const h=Math.max(.05,y1-y0);
 /* sagoma: 4 viste ortografiche (inclinazione 20 gradi) in un bersaglio 128x128, una sola lettura */
 let A=0;try{const S=128,Q=64,rt=BXV.srt||(BXV.srt=new THREE.WebGLRenderTarget(S,S,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:true})),
   ss=BXV.ss||(BXV.ss=new THREE.Scene()),R0=Math.hypot(rh,h/2)*1.03,oc=new THREE.OrthographicCamera(-R0,R0,R0,-R0,.01,R0*8),
   c=new V3(cx,(y0+y1)/2,cz),buf=BXV.sbuf||(BXV.sbuf=new Uint8Array(S*S*4)),rr=BXV.r,ac=rr.autoClear;
  ss.overrideMaterial=BXV.smat||(BXV.smat=new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide}));ss.add(m);
  rt.scissorTest=false;rt.viewport.set(0,0,S,S);rr.setRenderTarget(rt);rr.setClearColor(0x000000,1);rr.clear();rr.autoClear=false;rt.scissorTest=true;
  for(let q=0;q<4;q++){const a=q*Math.PI/4,el=.35;oc.position.set(c.x+Math.sin(a)*Math.cos(el)*R0*3,c.y+Math.sin(el)*R0*3,c.z+Math.cos(a)*Math.cos(el)*R0*3);oc.lookAt(c);oc.updateMatrixWorld();
   rt.viewport.set((q&1)*Q,(q>>1)*Q,Q,Q);rt.scissor.copy(rt.viewport);rr.setRenderTarget(rt);rr.render(ss,oc)}
  rr.autoClear=ac;rt.scissorTest=false;rr.readRenderTargetPixels(rt,0,0,S,S,buf);rr.setRenderTarget(null);ss.remove(m);
  const cnt=[0,0,0,0];for(let y=0;y<S;y++)for(let x=0;x<S;x++)if(buf[(y*S+x)*4]>127)cnt[(x>=Q?1:0)+(y>=Q?2:0)]++;
  A=cnt.reduce((a,b)=>a+b,0)/4/(Q*Q)*(2*R0)*(2*R0)}catch(err){A=0}
 if(!(A>0))A=2*rh*h*.6;
 for(const o of skip)o.visible=true;if(m.parent)m.parent.remove(m);m.position.copy(p);m.rotation.copy(r);m.scale.copy(s);if(par)par.add(m);
 /* stazza: media geometrica tra sagoma (pieno) e ingombro (cilindro), cosi' le forme rade non diventano giganti */
 const E=Math.sqrt(2*rh*h),Sa=Math.sqrt(A),mr=Math.sqrt(Sa*E);
 return m.userData.bxm={cx,cz,y0,h,rh,A,E,mr}}
/* fattore di scala: grandezza apparente comune x scarto per stazza, limitato perche' il cilindro (con margine
   per le animazioni) resti nel riquadro a ogni inclinazione permessa */
function bxFit(m,fly,an){const b=bxMeas(m,an),lift=fly?.3:0,want=BXV.T/b.mr*bxSzF(b.mr),cam=BXV.fc||(BXV.fc=new THREE.PerspectiveCamera(BXV.FOV,BXV.W/BXV.H,.1,80)),v=new V3();
 const ok=k=>{const rh=b.rh*k*1.06,ya=lift-b.h*k*.04,yb=lift+b.h*k*1.06,ty=lift+b.h*k/2;
  for(const pt of[BXV.PMIN,BXV.P0,(BXV.P0+BXV.PMAX)/2,BXV.PMAX]){bxCamAt(cam,pt,ty);
   for(let j=0;j<20;j++){const a=j/20*Math.PI*2;for(const y of[ya,yb]){v.set(Math.sin(a)*rh,y,Math.cos(a)*rh).project(cam);if(v.x<-.92||v.x>.92||v.y>.86||v.y<-.9)return false}}}return true};
 let k=want;if(!ok(k)){let lo=0,hi=k;for(let i=0;i<22;i++){const md=(lo+hi)/2;if(ok(md))lo=md;else hi=md}k=lo}
 return{k,want,cx:b.cx,cz:b.cz,oy:-b.y0+lift/k,ty:lift+b.h*k/2,lift,mr:b.mr,cls:bxSzC(b.mr)}}
function bxCamAt(c,pt,ty){c.position.set(0,ty+Math.sin(pt)*BXV.D,Math.cos(pt)*BXV.D);c.lookAt(0,ty,0);c.updateMatrixWorld();c.updateProjectionMatrix()}
function bxvShow(id){bxvInit();if(!BXV.ok)return;const i=bxInfo(id),s=SPEC[id];
 if(BXV.m)BXV.piv.remove(BXV.m);
 let m=BXV.cache[id];if(!m){m=s?buildSpecies(s):buildEnemy(id);BXV.cache[id]=m}
 m.visible=true;m.position.set(0,0,0);m.rotation.set(0,0,0);m.scale.setScalar(1);if(m.userData.b&&m.userData.b.emissive)m.userData.b.emissive.setHex(0);
 const e=BXV.e={t:0,r:m.userData.r,m,d:i.d,vx:0,chg:0,rc:{x:0,v:0},yaw:0,x:0,z:-12,pv:1};
 const f=bxFit(m,i.d.y>.3,s?(dt=>{e.t+=dt;return s.an(e,dt,0,2.5)}):null);e.t=0;BXV.piv.add(m);BXV.m=m;BXV.f=f;BXV.piv.scale.setScalar(f.k);m.position.set(-f.cx,f.oy,-f.cz);BXV.oy=f.oy;
 BXV.yaw=-.5;BXV.pitch=BXV.P0;BXV.vy=0;BXV.dir=1;BXV.idle=9;BXV.drawn=0;BXV.rst=0;BXV.drag=null;BXV.frz=0;
 BXV.ring.material.color.setHex(i.d.acc);BXV.notch.material.color.setHex(i.d.acc).lerp(CC(0x151b24),.62);BXV.rim.color.setHex(i.d.acc);BXV.pal=PLANETS[i.pl].pal;
 const sz=ui('bxSz'),ci=f.cls;sz.querySelectorAll('i').forEach((e,j)=>e.classList.toggle('on',j<=ci));sz.querySelector('b').textContent=BXSZ.cls[ci][1];
 sz.setAttribute('aria-label',$t('Taglia ','Size ')+BXSZ.cls[ci][1]);ui('bxC').setAttribute('aria-label',i.name+$t(', modello 3D: trascina per ruotarlo',', 3D model: drag to rotate'));
 const hn=ui('bxHint');hn.classList.remove('off');clearTimeout(BXV.hT);BXV.hT=setTimeout(()=>hn.classList.add('off'),3200);
 BXV.s=s;BXV.t=0;BXV.acc=0;bxvStep(0)}
/* comandi: trascina = ruota (orizzontale) e inclina (verticale), lancio con inerzia, dopo 2,2 s riprende il giro
   da solo nel verso dell'ultimo lancio, doppio tocco = vista iniziale; frecce da tastiera */
function bxvInput(){const cv=ui('bxC');let tap=0,tx=0,ty=0;
 const hot=()=>{if(!BXV.raf){BXV.rl=performance.now();BXV.raf=requestAnimationFrame(bxvRaf)}};
 cv.addEventListener('pointerdown',e=>{if(BXV.drag!=null)return;const now=performance.now();
  if(now-tap<320&&Math.hypot(e.clientX-tx,e.clientY-ty)<24){BXV.rst=1;BXV.vy=0;tap=0}else{tap=now;tx=e.clientX;ty=e.clientY}
  BXV.drag=e.pointerId;BXV.lx=e.clientX;BXV.ly=e.clientY;BXV.lt=now;BXV.vy=0;BXV.idle=0;ui('bxHint').classList.add('off');
  try{cv.setPointerCapture(e.pointerId)}catch(_){}hot()});
 cv.addEventListener('pointermove',e=>{if(e.pointerId!==BXV.drag)return;const now=performance.now(),dx=e.clientX-BXV.lx,dy=e.clientY-BXV.ly,dts=Math.max(8,now-BXV.lt)/1000,k=5.4/Math.max(160,cv.clientWidth);
  if(Math.abs(dx)+Math.abs(dy)>2)BXV.rst=0;BXV.yaw+=dx*k;BXV.pitch=clamp(BXV.pitch+dy*k*.8,BXV.PMIN,BXV.PMAX);BXV.dirty=1;BXV.vy=lerp(BXV.vy,dx*k/dts,.5);if(Math.abs(dx)>.5)BXV.dir=Math.sign(dx);BXV.lx=e.clientX;BXV.ly=e.clientY;BXV.lt=now;BXV.idle=0});
 const end=e=>{if(e.pointerId!==BXV.drag)return;BXV.drag=null;BXV.idle=0;if(performance.now()-BXV.lt>90)BXV.vy=0;BXV.vy=clamp(BXV.vy,-12,12)};
 cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);cv.addEventListener('lostpointercapture',end);
 cv.addEventListener('keydown',e=>{const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!k)return;e.preventDefault();
  BXV.vy=k[0]*3.2;if(k[0])BXV.dir=k[0];BXV.pitch=clamp(BXV.pitch+k[1]*.12,BXV.PMIN,BXV.PMAX);BXV.idle=0;ui('bxHint').classList.add('off');hot()})}
/* finche' il dito trascina o il modello gira per inerzia: disegno a ritmo di schermo (max 60) solo della piccola anteprima;
   il resto del tempo la anima il ciclo principale a 30 fps */
function bxvRaf(now){const hot=BXV.drag!=null||Math.abs(BXV.vy)>.35||BXV.rst;
 if(!hot||ui('bxD').hidden){BXV.raf=0;return}BXV.raf=requestAnimationFrame(bxvRaf);
 /* dito fermo: basta il ritmo dell'animazione (30); si ridisegna a 60 solo quando la vista cambia */
 const ms=now-BXV.rl;if(ms<14||(BXV.drag!=null&&!BXV.dirty&&ms<32))return;BXV.rl=now;BXV.dirty=0;bxvStep(Math.min(.05,ms/1000))}
function bxvDraw(dt){if(!BXV.ok||!BXV.m||BXV.raf||!BXV.vis)return;BXV.acc+=dt;if(BXV.acc<1/30-.004)return;const d=Math.min(.05,BXV.acc);BXV.acc=0;bxvStep(d)}
function bxvStep(d){if(!BXV.ok||!BXV.m)return;BXV.t+=d;
 if(BXV.drag==null){BXV.idle+=d;
  if(BXV.rst){const g=-.5+Math.round((BXV.yaw+.5)/(Math.PI*2))*Math.PI*2;BXV.yaw=damp(BXV.yaw,g,9,d);BXV.pitch=damp(BXV.pitch,BXV.P0,9,d);BXV.idle=0;if(Math.abs(BXV.yaw-g)<.004&&Math.abs(BXV.pitch-BXV.P0)<.004){BXV.yaw=g;BXV.pitch=BXV.P0;BXV.rst=0}}
  else{const au=sat((BXV.idle-2.2)/1.4),sp=.45*BXV.dir*au;BXV.vy*=Math.exp(-2.6*d);if(Math.abs(BXV.vy)<Math.abs(sp)&&au>0)BXV.vy=sp;BXV.yaw+=BXV.vy*d;
   if(au>0)BXV.pitch=damp(BXV.pitch,BXV.P0,1.2,d)}}
 if(BXV.frz){BXV.yaw=BXV.frz.y;BXV.pitch=BXV.frz.p}
 const e=BXV.e,r=e.r;e.t+=d;e.chg=Math.pow(Math.max(0,Math.sin(BXV.t*1.3)),4);let yy=0;
 if(BXV.s)yy=BXV.s.an(e,d,0,2.5);else yy=Math.sin(BXV.t*2)*.08;
 
 BXV.m.position.y=BXV.oy+yy;BXV.piv.rotation.y=BXV.yaw;BXV.turn.rotation.y=BXV.yaw;BXV.ring.scale.setScalar(1+.04*Math.sin(BXV.t*3));
 bxCamAt(BXV.cam,BXV.pitch,BXV.f.ty);
 if(BXV.mat){BXV.r.setRenderTarget(BXV.rt);BXV.r.render(BXV.sc,BXV.cam);BXV.r.setRenderTarget(null);BXV.mat.uniforms.pal.value.forEach((c,j)=>c.setHex(BXV.pal[j]));BXV.mat.uniforms.time.value=BXV.t;BXV.r.render(BXV.qs,BXV.qc)}
 else BXV.r.render(BXV.sc,BXV.cam);BXV.drawn=(BXV.drawn||0)+1}

/* mappa stellare: frecce, tacche, tocco e trascinamento sulla mappa, tastiera; durante il volo un tocco salta alla fine */
ui('gxP').addEventListener('click',()=>{audio();gxStep(-1)});ui('gxX').addEventListener('click',()=>{audio();gxStep(1)});
ui('gxPips').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b){audio();gxFocus(+b.dataset.g)}});
{let px=0,py=0,on=false,dt0=0;const t=ui('gxTap'),pt=new Map();let pd0=0;
 /* pizzico: dita che si avvicinano = vista d'insieme, che si allontanano = pianeta; rotella del mouse uguale */
 t.addEventListener('pointerdown',e=>{pt.set(e.pointerId,[e.clientX,e.clientY]);if(pt.size===2){const[a,b]=[...pt.values()];pd0=Math.hypot(a[0]-b[0],a[1]-b[1]);on=false}});
 t.addEventListener('pointermove',e=>{if(!pt.has(e.pointerId))return;pt.set(e.pointerId,[e.clientX,e.clientY]);if(pt.size===2&&pd0>0){const[a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d<pd0*.72){gxOv(true);pd0=0}else if(d>pd0*1.35){gxOv(false);pd0=0}}});
 const pe=e=>{pt.delete(e.pointerId);if(pt.size<2)pd0=0};addEventListener('pointerup',pe);addEventListener('pointercancel',pe);
 t.addEventListener('wheel',e=>{if(!GX.on||GX.warp)return;e.preventDefault();if(Math.abs(e.deltaY)>4)gxOv(e.deltaY>0)},{passive:false});
 ui('gxOv').addEventListener('click',()=>{audio();gxOv(!GX.ov)});
 t.addEventListener('pointerdown',e=>{if(pt.size>1)return;px=e.clientX;py=e.clientY;on=true});
 addEventListener('pointerup',e=>{if(!on||state!=='menu'||!GX.on)return;/* sulla finestra: la rotazione del rover della home cattura il puntatore */on=false;audio();const dx=e.clientX-px,dy=e.clientY-py;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){gxStep(dx<0?1:-1);return}if(Math.hypot(dx,dy)>14)return;
  const r=ui('app').getBoundingClientRect(),k=APP.w/r.width,i=gxHit((e.clientX-r.left)*k,(e.clientY-r.top)*k);
  if(i>=0){if(GX.ov){gxOv(false,true);gxFocus(i,true);SND.home(i<SV.planets?'planet':'tick',i)}else if(i!==GX.f)gxFocus(i);return}
  /* doppio tocco sullo spazio vuoto: vista d'insieme / pianeta */const n=performance.now();if(n-dt0<320){dt0=0;gxOv(!GX.ov)}else dt0=n});
 addEventListener('pointercancel',()=>{on=false})}
addEventListener('keydown',e=>{if(state==='menu'&&GX.on&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();gxStep(e.key==='ArrowLeft'?-1:1)}});
ui('app').addEventListener('pointerdown',()=>{const W=GX.warp;if(state==='warp'&&W&&W.t>.6&&W.t<W.T-.6)W.t=W.T-.6});/* un tocco salta al lampo finale */
ui('muteB').addEventListener('click',()=>{audio();/* audio rapido: tutto muto / ripristina gli ultimi volumi */if(SV.mvol||SV.svol){SV.lastVol=[SV.mvol,SV.svol];SV.mvol=SV.svol=0}else{const l=SV.lastVol||[80,100];SV.mvol=l[0]||80;SV.svol=l[1]||100}volSync();save();renderMenu();renderOpts();if(SV.svol)SND.home('toggle',1);toast(SV.svol||SV.mvol?$t(`Audio attivo · musica ${SV.mvol} · effetti ${SV.svol}`,`Audio on · music ${SV.mvol} · effects ${SV.svol}`):$t('Audio spento','Audio off'))});
ui('startAt').addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(!b||state!=='menu')return;audio();SV.adv=SV.adv||{};SV.adv[SV.planet]=b.dataset.st==='1';save();renderStartAt(true);SND.home('toggle',SV.adv[SV.planet])});
ui('runSpeed').addEventListener('click',e=>{const b=e.target.closest('[data-speed]');if(!b||state!=='menu'||b.disabled)return;const v=+b.dataset.speed;if(v!==1&&v!==1.5||v===1.5&&!canFast(SV.planet)||v===selectedSpeed(SV.planet))return;audio();SV.runSpeeds[SV.planet]=v;save();renderRunSpeed();SND.home('toggle',v===1.5)});
ui('goB').addEventListener('click',()=>{if(state!=='menu'||!GX.on)return;gxLaunch()});
/* ================= HOME A SCHERMATE =================
 title (tocca per iniziare) -> hub (base: rover, statistiche, GIOCA e 4 sezioni) -> pianeti / hangar / arsenale / bestiario / opzioni.
 Ogni sezione ha la barra con indietro, titolo e monete; la camera inquadra il rover in modo diverso per schermata (MV.cy). */
const MV={v:'title',cy:1.15,cd:8.6},MVT={pl:'MAPPA STELLARE',ha:'HANGAR',ar:'ARSENALE',bx:'BESTIARIO',op:'OPZIONI'},MVN={pl:'01',ha:'02',ar:'03',bx:'04',op:'05'},MVT_EN={pl:'STAR MAP',ha:'HANGAR',ar:'ARSENAL',bx:'BESTIARY',op:'OPTIONS'},MVCAM={title:[1.15,8.6],hub:[-.95,8.6],pl:[-2.05,10.4],ha:[-1.85,9.6],ar:[-1.85,9.6],bx:[-1.7,9],op:[-1.6,8.3]};
/* titolo: una tacca per mondo sbloccato, tutte bianche a gioco completato; sottotitolo che cambia a fine gioco */
function tPips(){const p=ui('tPips');if(!p)return;p.classList.toggle('fin',!!SV.fin);[...p.children].forEach((e,i)=>e.classList.toggle('on',i<SV.planets));
 /* sottotitolo: "creature tra le stelle"; a gioco finito l'occhio si chiude e il cielo tace */
 const t=ui('tTag');t.classList.toggle('fin',!!SV.fin);if(SV.fin){const b=t.querySelector('b'),e=t.querySelector('em');b.dataset.it='IL CIELO';b.dataset.en='THE SKY';b.textContent=$t(b.dataset.it,b.dataset.en);e.dataset.it='TACE';e.dataset.en='FALLS SILENT';e.textContent=$t(e.dataset.it,e.dataset.en)}}
function mNav(v,silent){const prev=MV.v;MV.v=v;SND.homeMix(v);if(v==='pl')gxOpen();else if(prev==='pl')gxClose();const mn=ui('menu');mn.dataset.v=v;
 mn.querySelectorAll('.mv').forEach(e=>{const on=e.dataset.v===v;e.hidden=!on;if(on&&!silent){e.classList.remove('in');void e.offsetWidth;e.classList.add('in')}});
 ui('mBar').hidden=v==='title';ui('mBack').hidden=false;ui('mBack').setAttribute('aria-label',v==='hub'?$t('Schermata del titolo','Title screen'):$t('Indietro','Back'));{const t=ui('mTitle');t.classList.toggle('lg',v==='hub');if(v==='hub'){if(!t.querySelector('.lgs'))t.replaceChildren(ui('lgSm').content.cloneNode(true))}else t.textContent=(EN?MVT_EN[v]:MVT[v])||'';if(MVN[v])t.dataset.n=MVN[v]+' //';else delete t.dataset.n}
 if(v==='bx'){bxPl=SV.planet;if(SV.bxNew){SV.bxNew=0;save()}renderBX();renderHub()}
 if(v==='op'){renderOpts();infoRender()}

 if(!silent&&prev!==v){audio();SND.home(prev==='title'&&v==='hub'?'boot':v)}}
function renderHub(){const P=PLANETS[SV.planet],A=ARMORS[SV.worn],nW=Object.keys(SV.weapons).length;let seen=0,tot=0;for(let i=0;i<SV.planets;i++)for(const id of bxList(i)){tot++;if(SV.bx[id])seen++}
 {const rs=SV.rs&&!SV.rs.dead?SV.rs:null,pb=document.querySelector('.hplay .hpL b');if(pb){const tx=rs?$t('RIPRENDI','RESUME'):$t('GIOCA','PLAY');if(pb.textContent!==tx)pb.textContent=tx}
  ui('hPl').textContent=rs?`${PLANETS[rs.pl].name.toUpperCase()} · ${$t('GIRO','LOOP')} ${rs.cyc+1}`:`${P.name.toUpperCase()} · ${$t('PIANETA','PLANET')} ${SV.planet+1}`}ui('hHa').textContent=A.name+(SV.worn!=='telaio'?` · Lv.${SV.armors[SV.worn]||0}`:'');ui('hAr').textContent=$t(`${(WEAPONS[SV.sel]||WEAPONS.blaster).name} in uso · ${nW}/20`,`${(WEAPONS[SV.sel]||WEAPONS.blaster).name} equipped · ${nW}/20`);ui('hBx').textContent=$t(`${seen} su ${tot} specie`,`${seen} of ${tot} species`);
 objRender();
 /* C7: tacche dell'Ascesa del pianeta e prossimo acquisto sul pulsante GIOCA */
 {const b=Math.min(5,SV.best[SV.planet]||0),dn=SV.imp&&SV.imp[SV.planet];ui('hAsc').innerHTML=`<span>${dn?$t('ASCESA ✓','ASCENT ✓'):$t('ASCESA','ASCENT')}</span>`+[0,1,2,3,4].map(i=>`<i class="${i<b||dn?'f':''}"></i>`).join('')}
 const bt=ui('bxTab');let dt=bt.querySelector('.dot');if(SV.bxNew&&!dt)bt.insertAdjacentHTML('beforeend','<i class="dot"></i>');else if(!SV.bxNew&&dt)dt.remove()}
ui('menu').addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g&&state==='menu'){mNav(g.dataset.go);return}});
/* B6: scorrere dal bordo sinistro torna alla base (indietro raggiungibile col pollice) */
{let ex=null,ey=0;const mn=ui('menu');
 mn.addEventListener('pointerdown',e=>{const x=e.clientX-APP.x;ex=(state==='menu'&&MV.v!=='title'&&x<28)?e.clientX:null;ey=e.clientY},true);
 mn.addEventListener('pointermove',e=>{if(ex==null)return;if(e.clientX-ex>70&&Math.abs(e.clientY-ey)<50){ex=null;if(!ui('bxD').hidden||!ui('arD').hidden)return;mNav(MV.v==='hub'?'title':'hub')}},true);
 mn.addEventListener('pointerup',()=>{ex=null},true)}
ui('mBack').addEventListener('click',()=>{if(state==='menu')mNav(MV.v==='hub'?'title':'hub')});
{let tx=0,ty=0;const t=ui('mvTitle');t.addEventListener('pointerdown',e=>{tx=e.clientX;ty=e.clientY});t.addEventListener('click',e=>{if(state!=='menu'||Math.hypot(e.clientX-tx,e.clientY-ty)>12)return;
 /* Anche al primo avvio, il titolo porta sempre alla base; la corsa parte solo dalla scelta del pianeta. */
 tspGo()})}

function toMenu(){if(state==='over')runEnd();ui('stCard').hidden=true;tutHint(-1);TUT.on=false;PP.fade=1;PP.fadeG=0;state='menu';droneStop();clearWorld();WV=WV0;applyPlanet(SV.planet);applyLook();mountWeapon();R.g.visible=true;R.x=R.tx=0;timeScale=1;runSpeed=1;syncRunSpeedHUD();dying=0;drones.forEach(d=>{d.mode='off';d.m.visible=false});renderMenu();mNav(MV.seen?'hub':'title',true);show('menu');ui('hud').hidden=true;S=0;camMode='menu';camK=3;ui('lowV').classList.remove('on')}
function countUp(el,to,pre){const t0=performance.now();const f=now=>{const u=Math.min(1,(now-t0)/700);el.textContent=(pre||'')+NF(to*E.outC(u));if(u<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
/* done = corsa chiusa dal giocatore (pausa, sosta da Zarko, rotta per il pianeta successivo): monete incassate subito, niente causa di morte ne' seconda possibilita' */
function gameOver(done){ui('stCard').hidden=true;tutHint(-1);TUT.on=false;ui('ask').hidden=true;const paid=SV.rc||0;if(done)runEnd();else if(SV.rs)SV.rs.dead=1;
 ui('oT').textContent=done?$t('CORSA CONCLUSA','RUN COMPLETE'):$t('CORSA FINITA','RUN OVER');
 state='over';if(!done)SND.overTheme();timeScale=1;runSpeed=1;syncRunSpeedHUD();PP.fadeG=.55;const c=cycle+1;const rec=c>(SV.best[SV.planet]||0);SV.best[SV.planet]=Math.max(SV.best[SV.planet]||0,c);save();
 ui('oSub').textContent=done?$t(`${PL.name} · giro ${c} · ${NF(paid)} monete incassate${rec?' · NUOVO RECORD':''}`,`${PL.name} · loop ${c} · ${NF(paid)} coins cashed in${rec?' · NEW RECORD':''}`):$t(`${PL.name} · arrivato al giro ${c}${rec?' · NUOVO RECORD':''}`,`${PL.name} · reached loop ${c}${rec?' · NEW RECORD':''}`);
 const st=[[$t('MONETE RACCOLTE','COINS COLLECTED'),run.coins,1],[$t('NEMICI DISTRUTTI','ENEMIES DESTROYED'),run.kills],[$t('GIRI COMPLETATI','LOOPS COMPLETED'),cycle],[$t('RECORD PIANETA','PLANET RECORD'),SV.best[SV.planet],0,$t('giro ','loop ')]];
 ui('oStats').innerHTML=st.map((s,i)=>`<div class="px" style="animation-delay:${.15+i*.08}s"><small>${s[0]}</small>${s[2]?'<i class="cn"></i>':''}<b>0</b></div>`).join('');
 ui('oStats').querySelectorAll('b').forEach((b,i)=>setTimeout(()=>countUp(b,st[i][1],st[i][3]),200+i*90));
 const np=PLANETS[SV.planets];
 const bq=SV.best[SV.planets-1]||0;ui('oNext').innerHTML=np?`${$t('Prossimo pianeta','Next planet')}: <b>${np.name}</b> · ${$t(`batti il boss del giro 5 su ${PLANETS[SV.planets-1].name}`,`beat the loop 5 boss on ${PLANETS[SV.planets-1].name}`)} · ${$t('record giro','best loop')} ${Math.min(bq,5)}/5<div class="tr"><i style="transform:scaleX(0)"></i></div>`:$t('Tutti i pianeti sbloccati: completa l’arsenale e porta ogni armatura a Lv.3.','Every planet unlocked: complete the arsenal and bring every armor to Lv.3.');
 if(np)setTimeout(()=>{const i=ui('oNext').querySelector('.tr i');if(i)i.style.transform=`scaleX(${clamp(bq/5,0,1)})`},80);
 overExtras(c,rec,done);
 show('over');ui('hud').hidden=true;ui('lowV').classList.remove('on');if(done)SND.unlock();else SND.over();if(rec)SND.record();
}
function overExtras(c,rec,fin){
 /* F4: sconfitte di fila allo stesso giro */
 SV.fl=SV.fl||{};const f=SV.fl[SV.planet];if(fin)delete SV.fl[SV.planet];else if(f&&f.c===cycle)f.n++;else SV.fl[SV.planet]={c:cycle,n:1};
 /* C3: un solo obiettivo grande (Ascesa del pianeta) + la ricompensa piu' vicina */
 const best=Math.min(5,SV.best[SV.planet]||0),done=SV.imp&&SV.imp[SV.planet];
 const nx=WORDER.filter(id=>!SV.weapons[id]&&WEAPONS[id].pl<=SV.planets-1).sort((a,b)=>WEAPONS[a].price-WEAPONS[b].price)[0];
 const rw=nx?(SV.coins>=WEAPONS[nx].price?$t(`Hai le monete per <em>${WEAPONS[nx].name}</em>: comprala da Zarko`,`You can afford <em>${WEAPONS[nx].name}</em>: buy it at Zarko’s`):$t(`Mancano <em>${NF(WEAPONS[nx].price-SV.coins)}</em> monete per ${WEAPONS[nx].name}`,`<em>${NF(WEAPONS[nx].price-SV.coins)}</em> coins to go for the ${WEAPONS[nx].name}`)):'';
 ui('oGoal').innerHTML=`<small>${done?$t('ASCESA SUPERATA','ASCENT CLEARED'):$t('ASCESA','ASCENT')} · ${PL.name.toUpperCase()}</small><b>${done?$t(`Record: giro ${SV.best[SV.planet]}`,`Best: loop ${SV.best[SV.planet]}`):$t(`Giro ${best} su 5`,`Loop ${best} of 5`)}</b><div class="gp">${[0,1,2,3,4].map(i=>`<i class="${i<best?'f':''}${rec&&i===best-1?' n':''}"></i>`).join('')}</div>${rw?`<p>${rw}</p>`:''}`;
 /* G3: causa della sconfitta + consiglio del bestiario */
 const k=fin?null:hitName(lastHit),od=ui('oDeath');od.hidden=!k;if(k)od.innerHTML=`<div><small>${$t('DISTRUTTO DA','DESTROYED BY')}</small><b>${k.n}</b>${k.tip?`<p>${k.tip}</p>`:''}</div>`;
 /* C5: seconda possibilita' una volta per partita (mai durante l'Ascesa), costa il 10% delle monete della corsa (minimo 50) */
 const cost=Math.max(50,Math.ceil(run.coins*.1)),rb=ui('revB'),ok=!fin&&!run.rev&&!impCyc()&&SV.coins>=cost;rb.hidden=!ok;
 if(ok){rb.innerHTML=`${$t('RIPARTI DA QUI','CONTINUE FROM HERE')} · <i class="cn"></i>${NF(cost)}`;rb.dataset.c=cost}
 save()}
function reviveRun(){const cost=+ui('revB').dataset.c||50;if(SV.coins<cost||run.rev)return;spendC(cost);shownCoins=SV.coins;run.rev=1;if(SV.rs)SV.rs.dead=0;
 /* si torna in corsa: il giro riparte dal punto in cui si era, strada sgombra davanti, mezza salute e 2 s di invulnerabilita' */
 const f=SV.fl&&SV.fl[SV.planet];if(f&&f.c===cycle&&f.n>0)f.n--;
 for(const e of enemies)if(!e.dead&&!e.d.boss&&e.z>-24){e.dead=true;fx.spark(e.x,e.y+.4,e.z,0x7dffb0,6,4)}
 esClear();dying=0;timeScale=1;hp=Math.round(maxHP()*.5);lastHp=hp;R.inv=2;R.g.visible=true;camMode='game';camK=2.5;PP.fadeG=0;
 show(null);ui('hud').hidden=false;R.hop=1;fx.ring(R.x,.05,0,0x7dffb0,3,.6);flashScreen('#7dffb0',.4,.5);SND.unlock();save();toWait('per riprendere','to resume')}
ui('revB').addEventListener('click',()=>{audio();reviveRun()});
ui('againB').addEventListener('click',startRun);
ui('menuB').addEventListener('click',toMenu);
/* pausa: si apre al primo contatto (pointerdown), anche mentre l'altro dito tiene premuto per sparare:
   con due dita il browser non genera il click, per questo prima il tasto in alto a destra non rispondeva */
let pauseT0=0;
function pauseGame(){if(state!=='play'&&state!=='count')return;if(armOpen)armSet(false);pauseT0=performance.now();
 if(dragId!=null){try{canvas.releasePointerCapture(dragId)}catch(_){}}renderOpts();SND.pause(true);state='pause';touching=false;dragId=null;keys[' ']=false;show('pause');ui('hud').hidden=true}
ui('pauseB').addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();audio();pauseGame()});
ui('pauseB').addEventListener('click',pauseGame);
ui('resB').addEventListener('click',()=>{SND.pause(false);toWait('per riprendere','to resume')});
ui('quitB').addEventListener('click',()=>{save();toMenu()});
/* scelta esplicita a due pulsanti (#ask) */
const ASK={y:null,n:null};
function ask(o){ui('askK').textContent=o.k||'';ui('askT').textContent=o.t;ui('askP').innerHTML=o.p;ui('askY').innerHTML=o.y;ui('askN').innerHTML=o.n;
 const a=ui('ask');a.className='ask'+(o.cls?' '+o.cls:'');a.hidden=false;ASK.y=o.onY;ASK.n=o.onN||null;SND.tab&&SND.tab()}
function askEnd(w){const a=ui('ask');if(a.hidden)return;a.hidden=true;const f=w?ASK.y:ASK.n;ASK.y=ASK.n=null;f&&f()}
ui('askY').addEventListener('click',()=>{audio();askEnd(1)});ui('askN').addEventListener('click',()=>{audio();askEnd(0)});
/* chiudere la corsa senza morire (richiesta utente): dalla pausa o dalla sosta di Zarko, con conferma; le monete della corsa vengono incassate */
function endAsk(){ask({k:$t('CHIUDI LA CORSA','END THE RUN'),t:$t(`Chiudere la corsa su ${PL.name}?`,`End the run on ${PL.name}?`),
 p:$t(`Incassi subito <em>${NF(SV.rc||0)}</em> monete raccolte e il record del pianeta resta. La prossima corsa ripartirà dal giro 1.`,`You cash in the <em>${NF(SV.rc||0)}</em> coins you collected right away and keep your planet record. Your next run starts again from loop 1.`),
 y:$t('CHIUDI E INCASSA','END AND CASH OUT'),n:$t('ANNULLA','CANCEL'),onY:()=>gameOver(true)})}
ui('endRunB').addEventListener('click',()=>{audio();endAsk()});
ui('endB').addEventListener('click',()=>{audio();if(state==='shop')endAsk()});
/* dopo il boss dell'Ascesa, se il pianeta dopo e' aperto, Zarko non basta: si dice chiaro che si puo' partire per il pianeta successivo */
let nxAsked=-1;
function nxOffer(){const nx=SV.planet+1;if(nxAsked===cycle||!impCyc()||nx>=SV.planets||nx>=PLANETS.length)return false;nxAsked=cycle;const P2=PLANETS[nx];
 ask({cls:'nx',k:$t('ROTTA APERTA','ROUTE OPEN'),t:$t(`Puoi partire per ${P2.name}`,`You can head to ${P2.name}`),
  p:$t(`Hai battuto il boss dell'Ascesa: la rotta per <em>${P2.name}</em> è aperta. Puoi chiudere qui la corsa su ${PL.name}, incassare <em>${NF(SV.rc||0)}</em> monete e volare subito su ${P2.name}, oppure continuare su ${PL.name} coi giri sempre più duri.`,
   `You beat the Ascent boss: the route to <em>${P2.name}</em> is open. You can end this run on ${PL.name}, cash in <em>${NF(SV.rc||0)}</em> coins and fly to ${P2.name} right now, or keep going on ${PL.name} with ever harder loops.`),
  y:$t(`VAI SU ${P2.name.toUpperCase()} ▶`,`GO TO ${P2.name.toUpperCase()} ▶`),n:$t(`CONTINUA SU ${PL.name.toUpperCase()}`,`STAY ON ${PL.name.toUpperCase()}`),
  onY:()=>nxGo(nx),onN:()=>{if(state==='shop')ui('leaveB').click()}});return true}
function nxGo(nx){runEnd();SV.planet=nx;save();toMenu();mNav('pl');setTimeout(()=>{if(state==='menu'&&MV.v==='pl'){gxFocus(nx,1);gxLaunch()}},650)}
/* pausa: un tocco fuori dal pannello riprende la corsa come RIPRENDI (pressione e rilascio entrambi fuori, e non il tocco che l'ha aperta) */
{let dn=false;const pz=ui('pause');pz.addEventListener('pointerdown',e=>{dn=state==='pause'&&!e.target.closest('.sheet')&&performance.now()-pauseT0>300});
 pz.addEventListener('click',e=>{if(!dn||state!=='pause'||e.target.closest('.sheet'))return;dn=false;audio();SND.tab();ui('resB').click()})}
document.addEventListener('visibilitychange',()=>{if(document.hidden)SND.suspend();if(document.hidden&&state==='play'){state='pause';touching=false;dragId=null;show('pause');ui('hud').hidden=true}save()});

/*AX_CODE*/
/* ================= ARSENALE ESTESO ================= */
const AX={spin:0,spinT:0,alt:false,gn:0,pc:0,zones:[],zpool:[]};
Object.assign(ICON,{
 criogeno:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/></svg>',
 fulmine:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M13 2 5 13h6l-1 9 8-11h-6z"/></svg>',
 acido:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3c3 4.5 5 7.3 5 10a5 5 0 0 1-10 0c0-2.7 2-5.5 5-10z"/><circle cx="19" cy="5" r="1.5"/><circle cx="5.5" cy="6" r="1"/></svg>',
 boomerang:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M9 5h6l3 5v8l-3 3H9l-3-3v-8zM9 5V2M15 5V2M6 14h12"/><path d="M10 10h4"/></svg>',
 aculei:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20 17 7M9 21 20 10M3 15 14 4"/><path d="m17 7 3-3M20 10l2-2M14 4l2-2"/></svg>',
 mine:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="14" r="5"/><path d="M12 9V6M7 14H4M20 14h-3M8.5 10.5l-2-2M15.5 10.5l2-2"/><circle cx="12" cy="4" r="1"/></svg>',
 fiamma:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 21c-4 0-6-3-6-6 0-4 4-6 4-11 3 2 5 5 5 8 1-1 1.5-2 1.5-3 1.5 1.5 1.5 3.5 1.5 6 0 3-2 6-6 6z"/></svg>',
 meteora:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="15" cy="15" r="4.5"/><path d="M11.5 11.5 4 4M14 10 9.5 3M10 14 3 9.5"/></svg>',
 doppietta:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="8" width="12" height="3.5" rx="1"/><rect x="3" y="13" width="12" height="3.5" rx="1"/><path d="M18 7.5h.5M19.5 12h.5M18 16.5h.5"/></svg>',
 gatling:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="12" r="5.5"/><circle cx="9" cy="9.3" r=".9"/><circle cx="9" cy="14.7" r=".9"/><circle cx="6.3" cy="12" r=".9"/><circle cx="11.7" cy="12" r=".9"/><path d="M15 12h6"/></svg>',
 buconero:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3.5" fill="currentColor"/><path d="M3 12c2-5 7-7 12-5M21 12c-2 5-7 7-12 5"/></svg>',
 prisma:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 18 18H4z"/><path d="M1 12h6M15 11l7-4M15.5 13l6.5 1M16 15l5 5"/></svg>',
 sonico:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 12h2M8 7c2 3 2 7 0 10M12 5c3 4 3 10 0 14M16 3c4 5 4 13 0 18"/></svg>',
 cristallo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 2 17 9 12 22 7 9z"/><path d="M7 9h10M12 2v20"/></svg>',
});
Object.assign(EVOTXT,{
 criogeno:{5:'Cono più ampio: cinque schegge',10:'I nemici congelati esplodono in frammenti'},
 fulmine:{5:'La scarica rimbalza su cinque nemici',10:'Sette rimbalzi e nemici storditi'},
 acido:{5:'Pozze più grandi e durature',10:'Due globi per lancio'},
 boomerang:{5:'Mini-nuke: esplosione più ampia',10:'Nuke: fungo atomico e due onde su cinque corsie'},
 aculei:{5:'Doppia fila di spine',10:'Spine velenose'},
 mine:{5:'Due mine per lancio',10:'Mine a grappolo'},
 fiamma:{5:'Getto più lungo',10:'Fiamma più larga, bruciatura raddoppiata'},
 meteora:{5:'Tre meteore per richiamo',10:'Quattro meteore che lasciano lava'},
 doppietta:{5:'Nove pallettoni',10:'Pallettoni incendiari'},
 gatling:{5:'Doppia canna rotante',10:'Traccianti esplosivi'},
 buconero:{5:'Risucchio più ampio e lungo',10:'Collasso devastante'},
 prisma:{5:'Il raggio si divide in due',10:'Il raggio si divide in tre'},
 sonico:{5:'Onda più larga',10:'Onda su tutta la carreggiata'},
 cristallo:{5:'Cinque frammenti per impatto',10:'I frammenti si spezzano ancora'},
});
const axLv=id=>(SV.weapons[id]||{lvl:1}).lvl;
const axOk=e=>!e.dead&&!e.inv&&e.w>=.5;
function axTargets(n,zmin,zmax){return enemies.filter(e=>axOk(e)&&!e.d.crate&&e.z>(zmin||-30)&&e.z<(zmax||-3)).sort((a,b)=>b.z-a.z).slice(0,n)}
function axSeg(x1,y1,z1,x2,y2,z2,col,w,life){const m=efxNew('beam',col),l=Math.hypot(x2-x1,y2-y1,z2-z1)||.01;m.position.set((x1+x2)/2,(y1+y2)/2,(z1+z2)/2);m.lookAt(x2,y2,z2);efxAdd(m,life,(m,u)=>{const k=1-u;m.scale.set(w*k+.004,w*k+.004,l);m.material.opacity=k},false)}
function axBolt(x1,y1,z1,x2,y2,z2,col,w){
 const n=6,pts=[[x1,y1,z1]];for(let i=1;i<n;i++){const u=i/n,j=.42*Math.sin(u*Math.PI);pts.push([lerp(x1,x2,u)+rnd(-j,j),lerp(y1,y2,u)+rnd(-j,j)*.7,lerp(z1,z2,u)+rnd(-.2,.2)])}pts.push([x2,y2,z2]);
 for(let i=0;i<n;i++){const a=pts[i],b=pts[i+1];axSeg(a[0],a[1],a[2],b[0],b[1],b[2],col,.16*w,.16);axSeg(a[0],a[1],a[2],b[0],b[1],b[2],0xffffff,.05*w,.1)}
 if(Math.random()<.7){const k=rint(1,n-1),a=pts[k];axSeg(a[0],a[1],a[2],a[0]+rnd(-1,1),a[1]+rnd(-.3,.6),a[2]+rnd(-1,1),col,.06*w,.12)}}
function axDot(e,dps,t,col,wid){if(e.dead)return;if(!e.dot||e.dot.dps<=dps)e.dot={dps,t,col,wid,acc:e.dot?e.dot.acc:0};else e.dot.t=Math.max(e.dot.t,t)}
function axStatus(e,dt,vz){
 if(e.slow>0){e.slow-=dt;vz*=.4;if(Math.random()<dt*9)FXG.add({x:e.x+rnd(-.4,.4),y:e.y+rnd(0,.8),z:e.z+rnd(-.3,.3),vx:0,vy:-.4,vz:0,life:.5,s0:.08,s1:0,c:CC(0xdff6ff),scroll:1})}
 if(e.dot){const d=e.dot;d.t-=dt;d.acc+=dt;if(Math.random()<dt*16)FXG.add({x:e.x+rnd(-.35,.35),y:e.y+rnd(0,.7),z:e.z+rnd(-.3,.3),vx:0,vy:rnd(1,2.2),vz:0,drag:1,life:rnd(.25,.45),s0:.1,s1:0,c:CC(Math.random()<.5?d.col:0xffffff),scroll:1});
  if(d.acc>=.25){d.acc-=.25;hitE(e,d.dps*.25,d.wid)}if(d.t<=0)e.dot=null}
 if(e.zcd>0)e.zcd-=dt;
 if(e.kb>.05){e.z-=e.kb*dt;e.kb=damp(e.kb,0,5,dt)}
 return vz;
}
function axTint(e,m){const b=m.userData.b.emissive;if(e.fl>0)b.setRGB(.9,.85,.8);else if(e.slow>0)b.setRGB(.06,.24,.34);else if(e.dot){const c=CC(e.dot.col);b.setRGB(c.r*.3,c.g*.3,c.b*.3)}else if(e.sh)b.setRGB(.18,.02,.3);else if(e.elite)b.setRGB(.28,.2,0);else b.setRGB(0,0,0)}
/* zone a terra: pozze acide e lava */
const AXZG=new THREE.CylinderGeometry(1,1,.04,20);
function axZone(kind,x,z,r,life,dps,col,wid){let m=AX.zpool.pop();if(!m){m=new THREE.Group();const a=new THREE.Mesh(AXZG,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));const b=new THREE.Mesh(GEO.ring,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide}));b.rotation.x=-Math.PI/2;m.add(a,b);scene.add(m)}
 m.visible=true;m.children[0].material.color.setHex(col).multiplyScalar(.55);m.children[1].material.color.setHex(col).multiplyScalar(HDR);m.position.set(x,.03,z);
 AX.zones.push({kind,x,z,r,life,t:0,dps,col,wid,m,acc:0})}
function axZonesUpd(dt){const sc=phase==='run'||phase==='toArena'?S:0;
 for(let i=AX.zones.length-1;i>=0;i--){const q=AX.zones[i];q.t+=dt;q.z+=sc*dt;q.acc+=dt;const u=q.t/q.life,k=u<.12?E.outB(u/.12):1;
  q.m.position.z=q.z;q.m.children[0].scale.set(q.r*k,1,q.r*k);q.m.children[0].material.opacity=.75*(1-E.inC(u));q.m.children[1].scale.setScalar(q.r*k*(1+.06*Math.sin(q.t*9)));q.m.children[1].material.opacity=.9*(1-u);
  if(Math.random()<dt*q.r*14){const a=rnd(0,6.28),rr=Math.sqrt(Math.random())*q.r;FXG.add({x:q.x+Math.cos(a)*rr,y:.05,z:q.z+Math.sin(a)*rr,vx:0,vy:rnd(.6,1.6),vz:0,life:rnd(.3,.6),s0:rnd(.06,.12),s1:0,c:CC(Math.random()<.3?0xffffff:q.col),scroll:1})}
  if(q.acc>=.2){q.acc-=.2;for(const e of enemies)if(axOk(e)&&!e.d.crate&&e.y<1.6&&!(e.zcd>0)&&Math.hypot(e.x-q.x,e.z-q.z)<q.r+e.d.r*.5){e.zcd=.19;hitE(e,q.dps*.2,q.wid);if(q.kind==='lava')axDot(e,q.dps*.5,1.2,0xff6a00,q.wid)}}
  if(q.t>=q.life||q.z>8){q.m.visible=false;AX.zpool.push(q.m);AX.zones.splice(i,1)}}}
function axTick(dt){
 if(AX.spinT>0)AX.spinT-=dt;else AX.spin=Math.max(0,AX.spin-dt*1.1);
 if(R.wm&&R.wm.children[0]&&R.wm.children[0].userData.spin)R.wm.children[0].userData.spin.rotation.z+=dt*(2+AX.spin*46);
 axZonesUpd(dt);
}
function axClear(sh){if(sh)for(const s of sh)if(s.mk){s.mk.parent&&s.mk.parent.remove(s.mk);(efxPool.ring||(efxPool.ring=[])).push(s.mk);s.mk=null}for(const q of AX.zones){q.m.visible=false;AX.zpool.push(q.m)}AX.zones.length=0;AX.spin=0;AX.spinT=0}
/* proiettili: forme */
const AXB={
 /* scheggia di ghiaccio: punta centrale + due schegge laterali, guaina e scia */
 i(g,col){P('oct',SHOT.hot(0xdff6ff),.12,.12,.62,0,0,0,g);for(const s of[-1,1])P('oct',GL(0xdff6ff),.06,.06,.3,s*.08,0,.12,g).rotation.y=s*.4;P('oct',ADDM(col),.3,.3,.86,0,0,0,g);SHOT.tail(g,col,.18,.7,.35)},
 /* globo acido: gelatina con riflesso e tre gocce che gli orbitano attorno */
 g(g,col){P('sph',GL(col),.34,.34,.34,0,0,0,g);P('sph',ADDM(col),.62,.62,.62,0,0,0,g);P('sph',GL(0xffffff),.1,.1,.1,.08,.1,-.08,g);const o=new THREE.Group();g.add(o);for(let i=0;i<3;i++){const a=i*2.094;P('sph',GL(col),.1,.1,.1,Math.cos(a)*.3,Math.sin(a)*.3,0,o)}g.userData.rz=o;g.userData.rzs=9},
 nb(g,col){const dk=MS(0x30363c);P('cyl6',dk,.42,.62,.42,0,0,0,g).rotation.x=Math.PI/2;P('cone',M(0x79824a),.42,.3,.42,0,0,-.43,g).rotation.x=-Math.PI/2;P('cyl6',GL(col),.46,.08,.46,0,0,-.18,g).rotation.x=Math.PI/2;for(let i=0;i<4;i++){const t=i*Math.PI/2;P('box',dk,.18,.05,.22,Math.cos(t)*.23,Math.sin(t)*.23,.27,g).rotation.z=t}g.userData.bl=P('ico',GL(0xfff0a0),.12,.12,.12,0,0,-.59,g)},
 /* aculeo: stelo e punta conica, guaina sottile, scia */
 n(g,col){P('box',SHOT.hot(col),.04,.04,.5,0,0,0,g);P('cone',SHOT.hot(col),.07,.22,.07,0,0,-.36,g).rotation.x=-Math.PI/2;P('box',ADDM(col),.11,.11,.7,0,0,0,g);SHOT.tail(g,col,.09,.6,.3)},
 mn(g,col){P('cyl6',MS(0x23262d),.62,.16,.62,0,0,0,g);P('cyl6',M(col),.5,.06,.5,0,.1,0,g);g.userData.light=P('sph',ADDM(0xff2a2a),.18,.18,.18,0,.18,0,g);for(let i=0;i<4;i++){const a=i*1.571;P('box',MS(0x5a5d66),.06,.12,.06,Math.cos(a)*.3,.12,Math.sin(a)*.3,g)}},
 /* fiamma: nucleo bianco caldo dentro due lingue additive */
 fl(g,col){P('ico',ADDM(0xff6a00),.55,.55,.55,0,0,0,g);P('ico',ADDM(0xffb000),.32,.32,.32,0,0,0,g);P('sph',GL(0xfff2b0),.13,.13,.13,0,0,0,g)},
 mt(g,col){P('dode',MS(0x2a1a17),.62,.62,.62,0,0,0,g);P('ico',ADDM(0xff6a00),.86,.86,.86,0,0,.05,g);P('ico',ADDM(0xffb000),.5,.5,.5,0,0,0,g)},
 /* pallettone: sfera incandescente con scia corta */
 k(g,col){P('sph',SHOT.hot(col),.14,.14,.14,0,0,0,g);P('sph',ADDM(col),.3,.3,.3,0,0,0,g);SHOT.tail(g,col,.12,.55,.08)},
 h(g,col){P('sph',new THREE.MeshBasicMaterial({color:0x000000}),1.1,1.1,1.1,0,0,0,g);const r=new THREE.Group();g.add(r);const a=P('tor',new THREE.MeshBasicMaterial({color:col}),2.1,2.1,.6,0,0,0,r);a.rotation.x=Math.PI/2.4;P('tor',new THREE.MeshBasicMaterial({color:0xff7ae0}),1.5,1.5,.6,0,0,0,r).rotation.x=Math.PI/2.4;P('tor',GL(0xff00d8),2.6,2.6,.4,0,0,0,r).rotation.set(Math.PI/2,0,.6);g.userData.spin=r},
 w(g,col){if(!GEO.arc){GEO.arc=new THREE.TorusGeometry(1,.07,4,28,Math.PI*.62);GEO.arc.rotateZ(Math.PI/2-Math.PI*.31);GEO.arc.rotateX(-Math.PI/2);GEO.arc.translate(0,0,1)}
  const a=new THREE.Mesh(GEO.arc,ADDM(col));g.add(a);const b=new THREE.Mesh(GEO.arc,ADDM(0xffffff));b.scale.set(.96,.5,.96);b.position.z=.12;g.add(b);const c=new THREE.Mesh(GEO.arc,ADDM(col));c.scale.set(1.04,1.6,1.04);c.position.z=-.25;g.add(c)},
 /* cristallo: prisma con cuore bianco, tre frammenti che gli girano attorno, scia */
 c(g,col){P('oct',GL(col),.24,.24,.72,0,0,0,g);P('oct',SHOT.hot(col),.1,.1,.5,0,0,-.05,g);P('oct',ADDM(col),.46,.46,1.05,0,0,0,g);const o=new THREE.Group();g.add(o);for(let i=0;i<3;i++){const a=i*2.094;P('oct',GL(0xffffff),.05,.05,.16,Math.cos(a)*.24,Math.sin(a)*.24,.1,o)}g.userData.rz=o;g.userData.rzs=6;SHOT.tail(g,col,.26,.9,.4)},
 c2(g,col){P('oct',GL(col),.13,.13,.38,0,0,0,g);P('box',ADDM(col),.2,.2,.5,0,0,0,g);SHOT.tail(g,col,.12,.45,.2)},
};
/* traiettoria a parabola condivisa (acido, mine) */
function axLob(s,dt){s.u+=dt/s.dur;const u=Math.min(1,s.u);s.x=lerp(s.sx,s.tx,u);s.z=lerp(s.sz,s.tz,u);s.y=lerp(s.y0||.8,.15,u)+s.h*Math.sin(Math.PI*u);s.m.rotation.x+=dt*9;s.m.rotation.z+=dt*5;
 if(Math.random()<.8)FXG.add({x:s.x,y:s.y,z:s.z,vx:rnd(-.3,.3),vy:rnd(-.3,.3),vz:0,life:.25,s0:.12,s1:0,c:CC(s.col),scroll:0});
 if(u>=1)return s.land(s)!==false;return false}
function axAcidLand(s){const L=s.L,r=L>=5?1.6:1.15;
 for(const e of enemies)if(axOk(e)&&Math.hypot(e.x-s.x,e.z-s.z)<r+e.d.r)hitE(e,s.dmg,s.wid);
 axZone('acid',s.x,s.z,r,L>=5?3.4:2.5,s.dmg*1.7,s.col,s.wid);
 fx.flash(s.x,.4,s.z,s.col,2,.2);fx.ring(s.x,.06,s.z,s.col,r*1.3,.35);fx.spark(s.x,.3,s.z,s.col,14,6);for(let i=0;i<10;i++)FXG.add({x:s.x,y:.2,z:s.z,vx:rnd(-3,3),vy:rnd(3,6),vz:rnd(-3,3),g:16,life:rnd(.4,.7),s0:.14,s1:0,c:CC(s.col),scroll:1});
 SND.ax('acid',s.x,s.z)}
function axMineLand(s){s.fn=axMine;s.arm=.35;s.life=7.5;s.y=.1;s.m.rotation.set(0,rnd(0,6),0);fx.ring(s.x,.06,s.z,0xff2a2a,1.2,.3);fx.smoke(s.x,.2,s.z,PL.dust,3,.4);SND.ax('mineSet',s.x,s.z);return false}
function axMine(s,dt){if(phase==='run'||phase==='toArena')s.z+=S*dt;s.arm-=dt;s.t2=(s.t2||0)+dt;const L=s.m.userData.light;if(L)L.scale.setScalar(s.arm>0?.08:(Math.sin(s.t2*(s.life<2?30:10))>0?.26:.08));
 let go=s.life<.05||s.z>3;if(s.arm<=0&&!go)for(const e of enemies)if(axOk(e)&&!e.d.crate&&e.y<1.8&&Math.hypot(e.x-s.x,e.z-s.z)<1.1+e.d.r){go=true;break}
 if(!go)return false;
 const r=2+.06*s.L;explode(s.x,.3,s.z,0xff2a2a,1.1,{debris:[0x23262d,0xff2a2a,PL.edge]});fx.ring(s.x,.06,s.z,0xffffff,r,.3);fx.decal(s.x,s.z,r*.8,4);shake(.12);SND.boom(s.x,s.z,1);
 for(const e of enemies)if(axOk(e)&&Math.hypot(e.x-s.x,e.z-s.z)<r+e.d.r)hitE(e,s.dmg,s.wid);
 if(s.L>=10){const sx=s.x,sz=s.z,dm=s.dmg*.35,wid=s.wid;for(let i=0;i<4;i++){const a=i*1.571+rnd(-.3,.3),bx=sx+Math.cos(a)*1.9,bz=sz+Math.sin(a)*1.9;setTimeout(()=>{if(state!=='play')return;explode(bx,.25,bz,0xff6a00,.55);SND.boom(bx,bz,.5);for(const e of enemies)if(axOk(e)&&Math.hypot(e.x-bx,e.z-bz)<1.2+e.d.r)hitE(e,dm,wid)},120+i*70)}}
 return true}
function axFlame(s,dt){const k=1-s.life/s.l0;s.vx*=Math.exp(-1.2*dt);s.vz*=Math.exp(-1.2*dt);s.x+=s.vx*dt;s.z+=s.vz*dt;s.y+=dt*.7;s.m.scale.setScalar(.3+k*(s.wide?1.7:1.3));s.m.rotation.x+=dt*4;s.m.rotation.y+=dt*6;
 if(Math.random()<.55)FXG.add({x:s.x+rnd(-.2,.2),y:s.y+rnd(-.2,.2),z:s.z,vx:rnd(-.5,.5),vy:rnd(.5,1.6),vz:s.vz*.3,drag:2,life:rnd(.15,.3),s0:.14+k*.1,s1:0,c:CC(k<.4?0xffee55:k<.75?0xff6a00:0xff2a2a),scroll:0});
 if(k>.6&&Math.random()<.18)FXS.add({x:s.x,y:s.y+.2,z:s.z,vx:0,vy:1.2,vz:0,drag:1,life:.6,s0:0,s1:.3,ease:E.bell,vr:2,c:CC(0x3d3f46),scroll:1});
 const rr=.25+k*.6;for(const e of enemies){if(!axOk(e)||s.hit.has(e))continue;if(Math.abs(e.x-s.x)<e.d.r+rr&&Math.abs(e.z-s.z)<e.d.r+rr){s.hit.add(e);hitE(e,s.dmg,s.wid);if(!e.d.crate)axDot(e,s.burn,2.2,0xff6a00,s.wid)}}
 return false}
/* Lanciatestate: VFX low poly dal pool, un solo danno per nemico per esplosione. */
function axNukeCloud(x,z,L){
 const big=L>=10,k=big?1.35:.82,life=big?1.12:.84;
 const puff=(dx,y,dz,sx,sy,sz,col)=>{const m=efxNew('fire',col);m.position.set(x+dx*k,.16,z+dz*k);m.rotation.set(0,rnd(0,6.28),0);
  efxAdd(m,life,(m,u)=>{const g=E.outC(Math.min(1,u*2.7)),grow=.2+.8*g;m.position.y=.16+y*k*g;m.scale.set(sx*k*grow,sy*k*grow,sz*k*grow);m.material.opacity=(1-E.inC(u))*.82;m.material.color.setRGB(lerp(1,.26,u)*HDR,lerp(.8,.19,u)*HDR,lerp(.28,.12,u)*HDR)},true)};
 puff(0,.65,0,.68,1.35,.68,0xff9a32);puff(0,1.55,0,.72,1.75,.72,0xffb43d);puff(0,2.4,0,1.1,1.3,1.1,0xffd05a);
 puff(0,3.05,0,2.25,1.3,2.25,0xffc15a);
 for(let i=0;i<6;i++){const t=i*Math.PI/3;puff(Math.cos(t)*.83,2.85,Math.sin(t)*.83,1.25,.95,1.25,0xff9b3b)}
}
function axNukeLand(s){
 const big=s.L>=10,mini=s.L>=5,r=s.rad,col=mini?0xffbe53:0xff8738;
 explode(s.x,.28,s.z,col,big?1.65:mini?1.3:.85,{ring:false,debris:[PL.ground,PL.edge,0x434047]});
 fx.ring(s.x,.06,s.z,0xffe6a0,r,big?.29:.34);
 if(big){const m=efxNew('ring',0xff8a32);m.position.set(s.x,.09,s.z);m.rotation.x=-Math.PI/2;efxAdd(m,.43,(m,u)=>{const v=clamp((u-.22)/.78,0,1);m.scale.setScalar(.05+r*E.outC(v));m.material.opacity=u<.22?0:.9*(1-v)},true)}
 if(mini)axNukeCloud(s.x,s.z,s.L);
 fx.decal(s.x,s.z,r*.66,4);shake(big?.24:mini?.16:.09);fovKick=big?1.8:1;SND.boom(s.x,s.z,big?1.55:mini?1.15:.8,big);
 for(const e of enemies){if(!axOk(e))continue;const d=Math.hypot(e.x-s.x,e.z-s.z);if(d>r+e.d.r*.5)continue;const f=clamp(1-d/r,0,1);hitE(e,s.dmg*(mini?1.18:1)*(.58+.42*f),s.wid)}
}
function axMeteor(s,dt){
 if(s.dl>0){s.dl-=dt;s.m.visible=false;if(s.dl<=0){s.m.visible=true;SND.ax('meteorFall',s.tx,s.tz)}return false}
 const t=s.tg;if(t&&!t.dead){s.tx=t.x;s.tz=t.z}
 s.u+=dt/s.dur;const u=Math.min(1,s.u),e2=u*u;s.x=lerp(s.sx,s.tx,e2);s.z=lerp(s.sz,s.tz,e2);s.y=lerp(16,.3,e2);s.m.rotation.x+=dt*7;s.m.rotation.y+=dt*5;
 if(s.mk){s.mk.position.set(s.tx,.06,s.tz);s.mk.scale.setScalar(1.6*(1.15-.35*u));s.mk.material.opacity=.45+.45*Math.abs(Math.sin(u*Math.PI*5))}
 for(let i=0;i<2;i++)FXG.add({x:s.x+rnd(-.2,.2),y:s.y+rnd(0,.4),z:s.z+rnd(-.2,.2),vx:rnd(-.6,.6),vy:rnd(1,3),vz:rnd(-.6,.6),drag:2,life:rnd(.3,.5),s0:.2,s1:0,c:CC(pick([0xff6a00,0xffb000,0xff2a2a])),scroll:0});
 if(Math.random()<.5)FXS.add({x:s.x,y:s.y+.3,z:s.z,vx:0,vy:.6,vz:0,drag:1,life:.9,s0:0,s1:.5,ease:E.bell,vr:2,c:CC(0x3d3f46),scroll:1});
 if(u<1)return false;
 const r=1.8;if(s.mk){const mk=s.mk;s.mk=null;efxAdd(mk,.15,(m,u)=>{m.material.opacity=1-u},true)}
 explode(s.x,.4,s.z,0xff6a00,1.25,{debris:[0x2a1a17,0xff6a00,PL.edge]});fx.ring(s.x,.06,s.z,0xffffff,r*1.4,.35);fx.decal(s.x,s.z,r,5);shake(.16);fovKick=1.2;SND.boom(s.x,s.z,1.2,true);
 for(const e of enemies)if(axOk(e)&&Math.hypot(e.x-s.x,e.z-s.z)<r+e.d.r)hitE(e,s.dmg,s.wid);
 if(s.L>=10)axZone('lava',s.x,s.z,1.3,2.4,s.dmg*.5,0xff6a00,s.wid);
 return true}
function axHole(s,dt){
 s.t2=(s.t2||0)+dt;s.vz=damp(s.vz,-2,1.4,dt);s.z+=s.vz*dt;s.y=damp(s.y,1.1,3,dt);const g=Math.min(1,s.t2*3.5),k=E.outB(g)*(1+.06*Math.sin(s.t2*20))*(s.big?1.2:1);s.m.scale.setScalar(Math.max(.01,k));if(s.m.userData.spin)s.m.userData.spin.rotation.y+=dt*5
 s.acc=(s.acc||0)+dt;const tick=s.acc>=.2;if(tick)s.acc-=.2;
 for(const e of enemies){if(!axOk(e))continue;const dx=s.x-e.x,dz=s.z-e.z,d=Math.hypot(dx,dz);if(d>s.pr)continue;const f=(1-d/s.pr)*(e.d.r>.85?.5:1);
  if(!e.d.crate){const px=dx*dt*2.6*f,pz=dz*dt*2.2*f;e.x+=px;e.bx=(e.bx||e.x)+px;e.z+=pz}if(tick)hitE(e,s.dmg*.5,s.wid)}
 for(let i=0;i<3;i++){const a=rnd(0,6.28),r=s.pr*rnd(.5,1);FXG.add({x:s.x+Math.cos(a)*r,y:s.y+rnd(-.6,.6),z:s.z+Math.sin(a)*r,vx:-Math.cos(a)*r*2.6+Math.sin(a)*3,vy:0,vz:-Math.sin(a)*r*2.6-Math.cos(a)*3,life:.38,s0:.08,s1:.02,c:CC(Math.random()<.5?s.col:0xff00d8),scroll:0})}
 if(s.life>dt*1.5)return false;
 const R2=s.pr*.85,dm=s.dmg*(s.big?6:3.5);explode(s.x,s.y,s.z,s.col,1.4,{ring:false});fx.ring(s.x,.06,s.z,s.col,R2*1.5,.5);fx.ring(s.x,s.y,s.z,0xffffff,R2,.3);fx.flash(s.x,s.y,s.z,0xffffff,4,.18);shake(.22);hitstop=Math.max(hitstop,.04);PP.ca=Math.max(PP.ca,.8);SND.ax('collapse',s.x,s.z);
 for(const e of enemies)if(axOk(e)&&Math.hypot(e.x-s.x,e.z-s.z)<R2+e.d.r){hitE(e,dm,s.wid);e.kb=6}
 return true}
function axWave(s,dt){s.z+=s.vz*dt;s.kt+=dt;const g=Math.min(1,s.kt*5),sx=s.w/1.7*(.55+.45*g);s.m.scale.set(sx,1+s.kt*.8,1.1);s.y=damp(s.y,.9,4,dt);
 if(Math.random()<.9)for(let i=0;i<2;i++){const a=rnd(-.31,.31)*Math.PI;FXG.add({x:s.x+Math.sin(a)*sx,y:s.y+rnd(-.2,.2),z:s.z+1-Math.cos(a)*1.1,vx:0,vy:0,vz:0,life:.22,s0:.12,s1:0,c:CC(Math.random()<.4?0xffffff:s.col),scroll:0})}
 for(const e of enemies){if(!axOk(e)||s.hit.has(e))continue;if(Math.abs(e.x-s.x)<s.w/2+e.d.r*.5&&Math.abs(e.z-s.z)<.8+e.d.r){s.hit.add(e);hitE(e,s.dmg,s.wid);if(!e.d.crate)e.kb=Math.max(e.kb||0,9/(1+e.d.r));fx.spark(e.x,e.y+.4,e.z,s.col,6,6)}}
 for(let i=eshots.length-1;i>=0;i--){const q=eshots[i];if(Math.abs(q.x-s.x)<s.w/2+.3&&Math.abs(q.z-s.z)<1.1){fx.flash(q.x,q.y,q.z,s.col,1,.15);fx.spark(q.x,q.y,q.z,0xffffff,5,4);put(q.k,q.m);eshots.splice(i,1);SND.ax('cancel',q.x,q.z)}}
 return s.z<-52}
function axFreeze(s,e){if(e.dead||e.d.crate)return;e.slow=Math.max(e.slow||0,1.4);e.frz=(e.frz||0)+1;
 if(e.frz>=7){e.frz=0;hitE(e,s.dmg*4,s.wid);fx.debris(e.x,e.y+.4,e.z,[0xdff6ff,0x9ff3ff,0xffffff],10,4,.12);fx.flash(e.x,e.y+.4,e.z,0x9ff3ff,1.6,.2);SND.ax('shatter',e.x,e.z);
  if(axLv('criogeno')>=10){for(const o of enemies)if(o!==e&&axOk(o)&&Math.hypot(o.x-e.x,o.z-e.z)<2.2){hitE(o,s.dmg*2.5,s.wid);o.slow=2}fx.ring(e.x,.06,e.z,0x9ff3ff,2.4,.35);for(let i=0;i<8;i++){const a=i*.785;axSeg(e.x,e.y+.4,e.z,e.x+Math.cos(a)*1.8,e.y+.3,e.z+Math.sin(a)*1.8,0xdff6ff,.08,.18)}}}}
function axPoison(s,e){if(!e.d.crate)axDot(e,s.dmg*1.3,2,0x8ad62a,s.wid)}
function axKnock(s,e){if(e.d.crate)return;e.kb=Math.max(e.kb||0,7/(1+e.d.r));if(s.inc)axDot(e,s.dmg*1.6,2,0xff6a00,s.wid)}
function axShatter(s,e){const max=s.L>=10?2:1;fx.flash(s.x,s.y,e.z,0xffffff,.9,.12);SND.ax('crystal',s.x,e.z);if(s.gen>=max)return;
 const n=s.gen?2:(s.L>=5?5:3),z0=e.z-e.d.r-.15;for(let i=0;i<n;i++){const a=n===1?0:(i/(n-1)-.5)*1.1+rnd(-.08,.08),v=24;addShot('c2',s.col,s.x,s.y,z0,Math.sin(a)*v,-Math.cos(a)*v,s.dmg*(s.gen?.5:.42),s.wid,{onHit:axShatter,gen:s.gen+1,L:s.L,skip:e,life:.55})}
 for(let i=0;i<6;i++)FXG.add({x:s.x,y:s.y,z:z0,vx:rnd(-4,4),vy:rnd(-1,3),vz:rnd(-4,1),g:8,life:.35,s0:.1,s1:0,str:2,c:CC(s.col),scroll:1})}
function axLaneHit(x,z0,skip){let b=null;for(const e of enemies){if(!axOk(e)||e===skip||e.z>z0||e.z<-46)continue;if(Math.abs(e.x-x)<e.d.r+.22&&(!b||e.z>b.z))b=e}return b}
function axRay(px,pz,dx,dz,skip,maxT){let b=null,bt=maxT;for(const e of enemies){if(!axOk(e)||e===skip)continue;const ex=e.x-px,ez=e.z-pz,t=ex*dx+ez*dz;if(t<=0||t>=bt)continue;if(Math.abs(ex*dz-ez*dx)<e.d.r+.25){bt=t;b=e}}return[b,bt]}
/* FULMINE: scariche a nastro rivolte alla camera (anima chiara + alone del colore dell'arma), percorso spezzato rifatto
   ogni 40 ms (crepitio). Tutte le scariche in DUE mesh dinamiche (2 draw call), pool fisso, niente allocazioni per fotogramma.
   amp>0 = scarica di corsia: ampiezza costante (resta nella corsia), larghezza che cresce un po' in lontananza (si legge fino in fondo). */
const ZAP=(()=>{/* + contorno scuro sotto (fusione normale, mezza opacita'): la scarica si legge anche sulla neve */const N=24,P=40,B=[],tn=new V3(),vw=new V3(),sd=new V3(),cc=new THREE.Color(),cg=new THREE.Color(),u=new V3(),v=new V3(),d=new V3(),WH=new THREE.Color(0xffffff);
 const idx=[];for(let b=0;b<N;b++)for(let i=0;i<P-1;i++){const a=(b*P+i)*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}
 let glow=null,core=null,shade=null,live=0,dirty=false;const DK=new THREE.Color(0x140f26);
 const mk=sh=>{const g=new THREE.BufferGeometry(),n=N*P*2*3;g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n),3).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(n),3).setUsage(THREE.DynamicDrawUsage));g.setIndex(idx);
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:sh?.5:1,blending:sh?THREE.NormalBlending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));
  m.frustumCulled=false;m.renderOrder=sh?1:2;m.visible=false;scene.add(m);return m};
 for(let i=0;i<N;i++)B.push({on:false,pts:Array.from({length:P},()=>new V3()),A:new V3(),B:new V3(),n:P,jag:.3,amp:0,w:.1,life:.2,t:0,rt:0,col:new THREE.Color(),sc:1});
 function path(b){const n=b.n;d.subVectors(b.B,b.A);const L=d.length()||1;u.set(-d.z,0,d.x);if(u.lengthSq()<1e-6)u.set(1,0,0);u.normalize();v.crossVectors(d,u).normalize();
  const amp=b.amp||b.jag*L*.5;let ou=0,ov=0;
  for(let i=0;i<P;i++){if(i>=n){b.pts[i].copy(b.B);continue}const k=i/(n-1),ta=b.amp?Math.min(1,k*16,(1-k)*16):Math.sin(k*Math.PI);ou=ou*.55+rnd(-1,1);ov=ov*.55+rnd(-1,1);
   b.pts[i].copy(b.A).addScaledVector(d,k).addScaledVector(u,ou*amp*ta).addScaledVector(v,ov*amp*ta*.7)}}
 function ribbon(m,bi,b,wk,col,f){const pa=m.geometry.attributes.position,ca=m.geometry.attributes.color,cp=camera.position,o=bi*P*2,n=b.n;
  for(let i=0;i<P;i++){const j=o+i*2;if(!b.on||i>=n){pa.setXYZ(j,0,-50,0);pa.setXYZ(j+1,0,-50,0);ca.setXYZ(j,0,0,0);ca.setXYZ(j+1,0,0,0);continue}
   const p=b.pts[i],pa0=b.pts[Math.max(0,i-1)],pb=b.pts[Math.min(n-1,i+1)];tn.subVectors(pb,pa0);vw.subVectors(cp,p);sd.crossVectors(tn,vw);
   const L=sd.length()||1,k=i/(n-1),ww=b.w*wk*(b.amp?(.45+.55*Math.min(1,k*12))*(1+.5*k):(.35+.65*Math.min(1,k*5))*(1-.5*k*k));sd.multiplyScalar(ww/L);
   pa.setXYZ(j,p.x+sd.x,p.y+sd.y,p.z+sd.z);pa.setXYZ(j+1,p.x-sd.x,p.y-sd.y,p.z-sd.z);ca.setXYZ(j,col.r*f,col.g*f,col.b*f);ca.setXYZ(j+1,col.r*f,col.g*f,col.b*f)}}
 return{
  bolt(ax,ay,az,bx,by,bz,col,o){let b=null;for(const x of B)if(!x.on){b=x;break}if(!b){b=B[0];for(const x of B)if(x.t/x.life>b.t/b.life)b=x}
   b.on=true;b.A.set(ax,ay,az);b.B.set(bx,by,bz);b.col.setHex(col);b.w=o.w||.08;b.life=o.life||.2;b.jag=o.jag||.3;b.amp=o.amp||0;b.n=Math.max(2,Math.min(P,o.n||12));b.sc=o.sc==null?1:o.sc;b.t=0;b.rt=.04;path(b);live++;return b},
  update(dt,S){if(!live)return;live=0;for(const b of B){if(!b.on)continue;b.t+=dt;if(b.t>=b.life){b.on=false;dirty=true;continue}live++;
   const dz=S*dt*b.sc;if(dz){b.A.z+=dz;b.B.z+=dz;for(const p of b.pts)p.z+=dz}b.rt-=dt;if(b.rt<=0){b.rt=.04;path(b)}}},
  sync(){if(!live&&!dirty)return;if(!glow){shade=mk(1);glow=mk();core=mk()}dirty=false;
   for(let i=0;i<N;i++){const b=B[i];let f=0;if(b.on){const q=b.t/b.life;f=(Math.random()<.16?.45:1)*(1-q*q)}
    cg.copy(b.col).multiplyScalar(HG*.24);cc.copy(WH).lerp(b.col,.45).multiplyScalar(HG*.95);ribbon(shade,i,b,1.9*f,DK,1);ribbon(glow,i,b,2.8,cg,f);ribbon(core,i,b,1,cc,f)}
   for(const m of[shade,glow,core]){m.geometry.attributes.position.needsUpdate=true;m.geometry.attributes.color.needsUpdate=true;m.visible=live>0}},
  clear(){for(const b of B)b.on=false;dirty=live>0;live=0},
  get n(){return live},hit:new Set(),ln:[],st:[]}})();
/* fuoco */
const AXF={
 criogeno(o){const n=o.L>=5?5:3,sp=o.L>=5?.3:.2;for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*2*sp+rnd(-.05,.05),v=rnd(22,27);addShot('i',o.W.col,o.x,o.y,o.z,Math.sin(a)*v,-Math.cos(a)*v,o.st.dmg,o.id,{life:rnd(.4,.5),onHit:axFreeze})}
  for(let i=0;i<3;i++)FXG.add({x:o.x,y:o.y,z:o.z-.3,vx:rnd(-3,3),vy:rnd(-.5,1),vz:-rnd(8,16),drag:3,life:.35,s0:.12,s1:0,c:CC(i?0xdff6ff:0x9ff3ff),scroll:0});SND.shot('criogeno',o.x,o.L)},
 fulmine(o){/* scarica di corsia: corre lungo la corsia fino in fondo e colpisce chi incontra, poi salta ai vicini (stessi bersagli totali e stesso calo di danno di prima) */
  const hops=o.L>=10?7:o.L>=5?5:3,X=clamp(o.x,-XMAX,XMAX),y0=o.y,z0=o.z-.55,ZE=-46,col=o.W.col,hit=ZAP.hit,ln=ZAP.ln,st=ZAP.st;hit.clear();ln.length=0;st.length=0;let dmg=o.st.dmg,left=hops;
  for(const e of enemies){if(!axOk(e)||e.inv||e.z>z0||e.z<ZE+1)continue;if(Math.abs(e.x-X)<(e.d.r||.5)+.42)ln.push(e)}ln.sort((a,b)=>b.z-a.z);
  /* due filamenti intrecciati lungo la corsia + traccia luminosa sul fondo stradale + scintille che restano a terra */
  ZAP.bolt(X,y0,z0,X,.8,ZE,col,{w:.075,life:.3,amp:.26,n:40,sc:0});ZAP.bolt(X,y0,z0,X,.8,ZE,col,{w:.03,life:.22,amp:.5,n:40,sc:0});
  SG.beam(X,.05,z0-.4,X,.05,ZE,col,.16,.3,.3);
  for(let z=z0-2;z>ZE+2;z-=rnd(2.2,3.6))SG.add({x:X+rnd(-.25,.25),y:.07,z,vx:rnd(-.6,.6),vy:rnd(.6,2.2),vz:0,g:7,drag:1,life:rnd(.18,.34),s0:rnd(.05,.09),s1:0,c:CC(col),k:.9,scroll:1});
  for(let i=0;i<3;i++){const z=rnd(ZE+6,z0-3),y=lerp(y0,.8,(z0-z)/(z0-ZE));ZAP.bolt(X,y,z,X+rnd(-1.3,1.3),y+rnd(-.5,1.1),z+rnd(-1.6,1.6),col,{w:.035,life:.14,jag:.55,n:8,sc:0})}
  /* bocca: croce di luce e lampo; in fondo alla corsia: la scarica si schianta all'orizzonte */
  SG.cross(o.x,y0,z0,0xffffff,.8,.16,.14,1);SG.flash(o.x,y0,z0,col,1.1,.12);SG.flash(X,.8,ZE,col,2.4,.26);SG.cross(X,.8,ZE,col,2.4,.28,.28,.7);
  const strike=e=>{hit.add(e);const ty=e.y+.45;SG.flash(e.x,ty,e.z,col,1.2,.14);sgSpark(e.x,ty,e.z,col,6,5);
   ZAP.bolt(e.x+rnd(-.5,.5),ty+rnd(.2,.6),e.z+rnd(-.4,.4),e.x+rnd(-.5,.5),ty-rnd(.2,.5),e.z+rnd(-.4,.4),0xffffff,{w:.03,life:.12,jag:.6,n:6});
   hitE(e,dmg,o.id);if(o.L>=10)e.slow=Math.max(e.slow||0,.8);dmg*=.86;left--};
  for(const e of ln){if(left<=0)break;strike(e);if(!e.d.crate)st.push(e)}
  /* corsia vuota: un ramo parte dalla scarica e va a prendere il nemico piu' vicino */
  if(!st.length&&left>0){const t=nearest(X,o.z,-1);if(t&&t.z>-30&&!hit.has(t)){const bz=Math.min(z0-.5,t.z+1.4),by=lerp(y0,.8,(z0-bz)/(z0-ZE));ZAP.bolt(X,by,bz,t.x,t.y+.45,t.z,col,{w:.09,life:.24,jag:.3,n:14});strike(t);st.push(t)}}
  /* salti: dal nemico gia' colpito piu' vicino a quello nuovo (rete che si allarga) */
  while(left>0&&st.length){let bs=null,bt=null,bd=5.5;for(const e of enemies){if(!axOk(e)||e.inv||hit.has(e)||e.d.crate)continue;for(const s of st){const dd=Math.hypot(e.x-s.x,e.z-s.z);if(dd<bd){bd=dd;bs=s;bt=e}}}
   if(!bt)break;ZAP.bolt(bs.x,bs.y+.45,bs.z,bt.x,bt.y+.45,bt.z,col,{w:.08,life:.22,jag:.32,n:14});strike(bt);st.push(bt)}
  lightX(X,1.4,-4,col,2.6);PP.ca=Math.max(PP.ca,.3);SND.shot('fulmine',o.x,o.L)},
 acido(o){const n=o.L>=10?2:1,ts=axTargets(n,-22,-5);for(let i=0;i<n;i++){const tg=ts[i];const tx=tg?clamp(tg.x,-XMAX,XMAX):clamp(o.x+(i?rnd(-1.6,1.6):0),-XMAX,XMAX),tz=tg?clamp(tg.z+(tg.d.ground?S*.3:0),-21,-5):-12;
   addShot('g',o.W.col,o.x,o.y,o.z,0,0,o.st.dmg,o.id,{fn:axLob,sx:o.x,sz:o.z,tx,tz,u:0,dur:.5,h:2.6,y0:o.y,life:4,land:axAcidLand,L:o.L})}
  SND.shot('acido',o.x,o.L)},
 boomerang(o){const big=o.L>=10,mini=o.L>=5,tg=nearest(o.x,-13,-5),dur=big?.74:mini?.64:.52,rad=big?4.65:mini?2.75+.09*(o.L-5):1.55+.12*(o.L-1);
  const tx=big?0:tg?clamp(tg.x,-XMAX,XMAX):o.x,tz=tg?clamp(tg.z+(tg.d.ground?S*dur*.55:0),-24,-5):-12;
  const s=addShot('nb',o.W.col,o.x,o.y,o.z,0,0,o.st.dmg*o.cm,o.id,{fn:axLob,sx:o.x,sz:o.z,tx,tz,u:0,dur,h:big?4.1:3.1,y0:o.y,life:2,land:axNukeLand,L:o.L,rad});s.m.scale.setScalar(big?1.65:mini?1.3:1);
  fx.marker(tx,tz,o.W.col,rad,dur);fx.smoke(o.x,o.y,o.z,0x74706b,3,.32);R.rc.v+=5;SND.shot(o.id,o.x,o.L);return o.st.rate*(big?1.85:mini?1.42:1)},
 aculei(o){AX.alt=!AX.alt;const xs=o.L>=5?[o.x-.15,o.x+.15]:[o.x+(AX.alt?.08:-.08)];for(const x of xs){const a=rnd(-.05,.05);addShot('n',o.W.col,x,o.y,o.z,Math.sin(a)*36,-Math.cos(a)*36,o.st.dmg,o.id,{life:1.4,onHit:o.L>=10?axPoison:null})}SND.shot('aculei',o.x,o.L);if(Math.random()<.25)casing()},
 mine(o){const n=o.L>=5?2:1,li=LANES.reduce((b,v,i)=>Math.abs(v-o.x)<Math.abs(LANES[b]-o.x)?i:b,0);for(let i=0;i<n;i++){const l=clamp(li+(n>1?(i?1:-1):0)+(n>1&&li===0?1:0)-(n>1&&li===4?1:0),0,4);
   addShot('mn',o.W.col,o.x,o.y,o.z,0,0,o.st.dmg,o.id,{fn:axLob,sx:o.x,sz:o.z,tx:LANES[l],tz:rnd(-13,-9),u:0,dur:.45,h:2,y0:o.y,life:9,land:axMineLand,L:o.L})}SND.shot('mine',o.x,o.L)},
 fiamma(o){const sp=o.L>=10?.2:.13,life=o.L>=5?.62:.5;for(let i=0;i<2;i++){const a=rnd(-sp,sp),v=rnd(22,26);addShot('fl',0xff6a00,o.x,o.y-.05,o.z-.2,Math.sin(a)*v,-Math.cos(a)*v,o.st.dmg,o.id,{fn:axFlame,life,l0:life,hit:new Set(),burn:o.st.dmg*(o.L>=10?8:4),wide:o.L>=10})}
  LM.intensity=1.2;SND.shot('fiamma',o.x,o.L)},
 meteora(o){const n=o.L>=10?4:o.L>=5?3:2,ts=axTargets(n,-28,-4);for(let i=0;i<n;i++){const tg=ts[i]||null,tx=tg?tg.x:LANES[rint(0,4)],tz=tg?tg.z:rnd(-20,-10),mk=efxNew('ring',0xff3c1a);mk.rotation.x=-Math.PI/2;mk.position.set(tx,.06,tz);
   addShot('mt',o.W.col,tx-5+rnd(-2,2),16,tz-9,0,0,o.st.dmg,o.id,{fn:axMeteor,tg,tx,tz,sx:tx-5+rnd(-2,2),sz:tz-9,u:0,dur:.6,dl:.2+i*.16,life:4,mk,L:o.L})}
  fx.flash(o.x,o.y+.6,o.z,o.W.col,1.6,.25);for(let i=0;i<8;i++)FXG.add({x:o.x,y:o.y+.4,z:o.z,vx:rnd(-1,1),vy:rnd(8,12),vz:rnd(-1,0),life:.5,s0:.14,s1:0,str:2,c:CC(0xff6a00),scroll:0});SND.shot('meteora',o.x,o.L)},
 doppietta(o){const n=o.L>=5?9:7;for(let i=0;i<n;i++){const a=rnd(-.26,.26),v=rnd(27,33);addShot('k',o.W.col,o.x+rnd(-.1,.1),o.y,o.z,Math.sin(a)*v,-Math.cos(a)*v,o.st.dmg,o.id,{life:rnd(.38,.5),onHit:axKnock,inc:o.L>=10})}
  R.rc.v+=9;shake(.08);fovKick=2;LM.intensity=1.8;fx.smoke(o.x,o.y,o.z-.6,0xcfd5dc,4,.45,{scroll:0});casing();casing();SND.shot('doppietta',o.x,o.L)},
 gatling(o){AX.spin=Math.min(1,AX.spin+.07);AX.spinT=.22;AX.alt=!AX.alt;AX.gn++;const x=o.x+(o.L>=5?(AX.alt?.14:-.14):0),a=rnd(-.035,.035)*(1+AX.spin),tr=o.L>=10&&AX.gn%5===0;
  addShot('b',tr?0xff6a00:o.W.col,x,o.y,o.z,Math.sin(a)*34,-Math.cos(a)*34,o.st.dmg*(tr?2:1),o.id,tr?{ex:1.3}:null);if(Math.random()<.6)casing();SND.shot('gatling',o.x,o.L,AX.spin);
  return lerp(o.st.rate,o.st.rate*.27,AX.spin)},
 buconero(o){addShot('h',o.W.col,o.x,o.y+.3,o.z-.6,0,-13,o.st.dmg,o.id,{fn:axHole,life:o.L>=5?2.8:2.3,pr:o.L>=5?4.2:3.2,big:o.L>=10});R.rc.v+=8;shake(.06);PP.ca=Math.max(PP.ca,.4);SND.shot('buconero',o.x,o.L)},
 prisma(o){const cols=[0xff7ae0,0x00e5ff,0xffee55];AX.pc=(AX.pc+1)%3;const col=cols[AX.pc],tg=axLaneHit(o.x,-1,null),z1=tg?tg.z:-46,w=o.L>=10?.3:.22;
  fx.beam(o.x,o.y,o.z-.3,z1,col,w*1.5,.1);fx.beam(o.x,o.y,o.z-.3,z1,0xffffff,w*.5,.09);
  if(tg){hitE(tg,o.st.dmg,o.id);fx.flash(tg.x,o.y,tg.z,col,1.1,.08);if(Math.random()<.5)fx.spark(tg.x,o.y,tg.z+.3,col,3,4);
   const ns=o.L>=10?3:o.L>=5?2:0;for(let k=0;k<ns;k++){const a=ns===2?(k?.36:-.36):(k-1)*.42,dx=Math.sin(a),dz=-Math.cos(a),[e2,t]=axRay(tg.x,tg.z,dx,dz,tg,18),c2=cols[(AX.pc+k+1)%3];
    axSeg(tg.x,o.y,tg.z,tg.x+dx*t,o.y,tg.z+dz*t,c2,w*.7,.1);if(e2){hitE(e2,o.st.dmg*.55,o.id);fx.flash(e2.x,o.y,e2.z,c2,.8,.08)}}}
  SND.shot('prisma',o.x,o.L)},
 sonico(o){const w=o.L>=10?8.6:o.L>=5?4.4:2.8;addShot('w',o.W.col,o.L>=10?0:o.x,o.y-.1,o.z-.4,0,-24,o.st.dmg,o.id,{fn:axWave,life:1.3,hit:new Set(),w,kt:0});R.rc.v+=7;shake(.08);fovKick=2.2;PP.ca=Math.max(PP.ca,.35);fx.ring(o.x,.06,-.5,o.W.col,2.5,.35);SND.shot('sonico',o.x,o.L)},
 cristallo(o){addShot('c',o.W.col,o.x,o.y,o.z,0,-31,o.st.dmg,o.id,{onHit:axShatter,gen:0,L:o.L});SND.shot('cristallo',o.x,o.L)},
};
/* modelli 3D delle armi */
const AXM={
 criogeno(g,m){P('box',m.body,.7,.48,1,0,0,0,g);const t=P('cyl',m.glow,.32,.78,.32,0,.42,.12,g);t.rotation.x=Math.PI/2;for(const z of[-.2,.44])P('cyl',m.dark,.38,.07,.38,0,.42,z,g).rotation.x=Math.PI/2;
  P('cyl',m.dark,.2,.5,.2,0,0,-.7,g).rotation.x=Math.PI/2;P('cone',m.acc,.44,.36,.44,0,0,-1.05,g).rotation.x=Math.PI/2;for(let i=0;i<4;i++){const a=i*1.571+.785;P('box',m.acc,.04,.2,.26,Math.cos(a)*.28,Math.sin(a)*.28,-.55,g).rotation.z=a}P('box',m.dark,.22,.45,.3,0,-.4,.25,g)},
 fulmine(g,m){P('box',m.body,.62,.5,1.1,0,0,0,g);P('cyl',m.dark,.12,1.2,.12,0,.05,-.7,g).rotation.x=Math.PI/2;for(let i=0;i<4;i++)P('tor',m.glow,.4,.4,.4,0,.05,-.25-i*.2,g);
  for(const s of[-1,1]){P('box',m.dark,.08,.1,.7,s*.24,.05,-1.05,g);P('sph',m.glow,.13,.13,.13,s*.24,.05,-1.42,g)}P('box',m.dark,.22,.45,.3,0,-.4,.3,g);P('box',m.acc,.5,.08,.5,0,.3,.1,g)},
 acido(g,m){P('box',m.body,.8,.45,.9,0,0,0,g);P('sph',m.glow,.62,.62,.62,0,.48,.12,g);P('tor',m.dark,.66,.66,.66,0,.48,.12,g).rotation.x=Math.PI/2;P('cyl',m.dark,.34,.6,.34,0,0,-.7,g).rotation.x=Math.PI/2;P('cyl',m.acc,.42,.1,.42,0,0,-1,g).rotation.x=Math.PI/2;
  P('box',m.glow,.06,.14,.06,.1,-.12,-1.02,g);P('box',m.dark,.22,.45,.3,0,-.4,.25,g)},
 boomerang(g,m){WDES.boomerang(g,m,m.L||1)},
 aculei(g,m){P('box',m.body,.6,.46,.9,0,0,0,g);for(let i=0;i<3;i++){const a=i*2.094;P('cyl',m.dark,.08,1.2,.08,Math.cos(a)*.11,Math.sin(a)*.11+.04,-.85,g).rotation.x=Math.PI/2}P('cyl6',m.acc,.34,.16,.34,0,.04,-.4,g).rotation.x=Math.PI/2;
  for(let i=0;i<6;i++){const a=i*1.047;P('cone',m.glow,.08,.18,.08,Math.cos(a)*.3,Math.sin(a)*.3,.05,g).rotation.z=a-Math.PI/2}P('box',m.dark,.22,.45,.3,0,-.4,.25,g)},
 mine(g,m){P('box',m.body,.9,.55,.9,0,0,0,g);P('cyl',m.dark,.5,.7,.5,0,.15,-.55,g).rotation.x=-.25;for(let i=0;i<3;i++)P('cyl6',m.acc,.44,.08,.44,0,.36+i*.1,.2,g);P('sph',m.glow,.12,.12,.12,0,.58,.2,g);for(const s of[-1,1])P('box',m.dark,.1,.4,.1,s*.36,-.45,.3,g)},
 fiamma(g,m){P('box',m.body,.6,.42,.9,0,.05,0,g);for(const s of[-1,1])P('cyl',m.acc,.26,.9,.26,s*.26,-.28,.1,g).rotation.x=Math.PI/2;P('cyl',m.dark,.16,1.1,.16,0,.08,-.9,g).rotation.x=Math.PI/2;P('cyl',m.dark,.26,.14,.26,0,.08,-1.42,g).rotation.x=Math.PI/2;
  P('sph',m.glow,.1,.1,.1,0,-.06,-1.4,g);P('box',m.dark,.06,.18,.4,0,.32,-.2,g)},
 meteora(g,m){P('box',m.body,.8,.4,.8,0,0,0,g);P('cyl',m.dark,.08,.8,.08,0,.5,0,g);const d=P('cone',m.acc,.9,.3,.9,0,.95,-.1,g);d.rotation.x=Math.PI+.4;P('sph',m.glow,.16,.16,.16,0,.88,-.25,g);P('box',m.dark,.14,.14,.7,0,0,-.6,g);P('box',m.glow,.06,.06,.2,0,0,-.98,g)},
 doppietta(g,m){P('box',m.body,.7,.45,.8,0,0,.15,g);for(const s of[-1,1])P('cyl',m.dark,.2,1.5,.2,s*.13,.06,-.75,g).rotation.x=Math.PI/2;P('box',m.acc,.5,.22,.36,0,-.1,-.6,g);P('box',m.dark,.24,.5,.3,0,-.42,.4,g);P('box',m.glow,.36,.04,.04,0,.2,-1.48,g)},
 gatling(g,m){P('box',m.body,.8,.55,.8,0,0,.2,g);const sp=new THREE.Group();sp.position.z=-.55;g.add(sp);for(let i=0;i<6;i++){const a=i*1.047;P('cyl',m.dark,.1,1.3,.1,Math.cos(a)*.17,Math.sin(a)*.17,-.2,sp).rotation.x=Math.PI/2}for(const z of[-.1,-.75])P('cyl6',m.acc,.5,.08,.5,0,0,z,sp).rotation.x=Math.PI/2;
  g.userData.spin=sp;P('box',m.dark,.3,.3,.5,0,.4,.25,g);P('box',m.glow,.2,.05,.3,0,.56,.25,g)},
 buconero(g,m){P('box',m.body,.7,.5,.9,0,0,.15,g);const r=P('tor',m.glow,1.1,1.1,1.1,0,.05,-.6,g);P('tor',m.acc,.8,.8,.8,0,.05,-.6,g).rotation.y=Math.PI/2;P('sph',new THREE.MeshBasicMaterial({color:0x000000}),.42,.42,.42,0,.05,-.6,g);
  for(const s of[-1,1])P('box',m.dark,.08,.08,.7,s*.4,.05,-.35,g);P('box',m.dark,.22,.45,.3,0,-.4,.35,g)},
 prisma(g,m){if(!GEO.cyl3)GEO.cyl3=new THREE.CylinderGeometry(.5,.5,1,3);P('box',m.body,.6,.42,1,0,0,0,g);const c=P('cyl3',m.glow,.56,1.1,.56,0,.38,-.25,g);c.rotation.x=Math.PI/2;for(const z of[-.7,-.95])P('tor',m.acc,.36,.36,.36,0,.05,z,g);P('sph',m.glow,.16,.16,.16,0,.05,-1.05,g);P('box',m.dark,.22,.45,.3,0,-.4,.25,g)},
 sonico(g,m){P('box',m.body,.7,.6,.8,0,0,.2,g);const h=P('cone',m.dark,1.2,.9,1.2,0,.05,-.55,g);h.rotation.x=Math.PI/2;for(let i=0;i<3;i++)P('tor',m.glow,.5+i*.3,.5+i*.3,.5+i*.3,0,.05,-.25-i*.22,g);P('sph',m.acc,.3,.3,.3,0,.05,-.2,g);P('box',m.dark,.22,.45,.3,0,-.45,.35,g)},
 cristallo(g,m){P('box',m.body,.6,.4,.9,0,0,.1,g);P('oct',m.glow,.4,.4,1.3,0,.1,-.7,g);for(const s of[-1,1]){const o=P('oct',m.acc,.18,.18,.6,s*.32,.2,-.4,g);o.rotation.z=s*.3}P('oct',m.glow,.2,.5,.2,0,.5,.05,g);P('box',m.dark,.22,.45,.3,0,-.4,.3,g)},
};
/*AX_CODE_END*/
/*AR_CODE*/
/* ================= ARENE: scenografie, pericoli, boss ================= */
const BOSS=[
 {name:'Divoraferro',sub:'Tiranno di Ferrox',minion:['scarabeo','sciame'],lane:[0xff6a00,0xffe23a],deb:[0x8a3a1a,0x5a2a12,0x2b2f36]},
 {name:'Serafino di Cristallo',sub:'Custode di Nivalis',minion:['sciame','scarabeo'],lane:[0x9ff3ff,0xffffff],deb:[0xdff6ff,0x9fd0f0,0x3f7ae0]},
 {name:'Strangoliana',sub:'Cuore di Viridia',minion:['mantide','sporina'],lane:[0xd8ff3c,0xff3cac],deb:[0xff3cac,0x2a3a20,0xd8ff3c]},
 {name:'Drago Scuoiato',sub:'Signore di Pyros',minion:['magmite','fenice'],lane:[0xff6a00,0xffee55],deb:[0x2a1a17,0xff6a00,0x4a3a3a]},
 {name:'Vespera',sub:'La stella che ricade',minion:['spettro','scarabeo'],lane:[0xff9a4a,0xd8fff0],deb:[0xe8dcd0,0xff9a4a,0x7fffd0]},
];
const ARACC=[0xff6a00,0x9ff3ff,0xff3cac,0xffb000,0xffb08a];
const AR={hz:[],hzT:4,boss:null,warn:[],chain:null,slowT:0,tip:false,objPool:{},theme:-1};
/* --- scenografia: piloni a tema per ogni pianeta --- */
function arPillar(pl,s,i){const g=new THREE.Group(),lm=new THREE.MeshBasicMaterial({color:0xffffff}),inX=-s*.32,o={g,lm,lc:new THREE.Color(ARACC[pl])};
 if(pl===0){const r1=MS(0x8a3a1a),r2=MS(0x5a2a12),dk=MS(0x2b2f36);P('box',r2,.9,.3,.9,0,.15,0,g);P('box',r1,.62,1.1,.62,0,.85,0,g).rotation.y=.2;P('box',r2,.7,.7,.5,.06,1.7,.05,g).rotation.y=-.3;P('box',r1,.5,.6,.56,-.05,2.3,0,g).rotation.z=.12;
  for(let k=0;k<4;k++)P('box',k%2?MS(0xffe23a):dk,.66,.12,.08,0,.62+k*.0,.33+k*.001,g).position.y=.5+k*.13;P('box',lm,.08,1.4,.08,inX,1.3,0,g);
  const lamp=new THREE.Group();lamp.position.y=2.75;g.add(lamp);P('cyl',dk,.3,.16,.3,0,0,0,lamp);P('box',lm,.36,.12,.12,0,.14,0,lamp);o.spin=lamp;P('box',dk,.04,.7,.04,.2,3,0,g).rotation.z=.3}
 else if(pl===1){P('cyl6',MS(0x6a8ab0),.95,.3,.95,0,.15,0,g);P('oct',MS(0xcfe2f0),.7,3,.7,0,1.55,0,g);P('oct',MS(0x9fd0f0),.32,1.3,.32,s*.3,.75,.25,g).rotation.z=-s*.35;P('oct',MS(0xdff6ff),.26,1,.26,-s*.1,.6,-.32,g).rotation.x=.3;
  P('box',lm,.06,2.2,.06,inX*.7,1.4,0,g);P('oct',lm,.2,.36,.2,0,2.95,0,g)}
 else if(pl===2){const vm=MS(0x2a3a20),br=MS(0x7a4a1a);P('cyl6',br,.9,.3,.9,0,.15,0,g);for(let k=0;k<4;k++){const c=P('cyl',k%2?vm:br,.32-k*.04,.8,.32-k*.04,Math.sin(k*1.7)*.15,.55+k*.65,Math.cos(k*1.7)*.12,g);c.rotation.z=Math.sin(k*2)*.25}
  for(let k=0;k<3;k++)P('box',MS(0x3c9a2a),.5,.04,.22,s*.25,.9+k*.6,0,g).rotation.z=s*(.4+k*.1);
  const fl=new THREE.Group();fl.position.y=2.8;g.add(fl);for(let k=0;k<5;k++){const a=k*1.257,p=P('box',MS(0xff3cac),.24,.05,.42,Math.cos(a)*.24,0,Math.sin(a)*.24,fl);p.rotation.y=-a+Math.PI/2;p.rotation.x=-.5}P('sph',lm,.2,.2,.2,0,.04,0,fl);o.spin=fl}
 else if(pl===3){const ob=MS(0x2a1a17);P('box',MS(0x4a3a3a),1,.3,1,0,.15,0,g);P('box',ob,.6,2.5,.6,0,1.5,0,g);P('box',ob,.46,.4,.46,0,2.9,0,g).rotation.y=.785;
  for(let k=0;k<3;k++)P('box',lm,.05,.7,.05,inX*.95,.8+k*.7,(k-1)*.15,g).rotation.z=(k-1)*.4;P('box',lm,.3,.04,.3,0,3.12,0,g);o.fl=flame(g,0,3.15,0,.24,-.6,0xffb000);o.fl.rotation.x=Math.PI}
 else{P('cyl6',MS(0x100620),.9,.2,.9,0,.1,0,g);for(let k=0;k<3;k++){const a=k*2.094;P('oct',MS(0x2a0a5a),.22,.6,.22,Math.cos(a)*.38,.35,Math.sin(a)*.38,g).rotation.z=Math.cos(a)*.4}
  const fm=new THREE.Group();fm.position.y=1.75;g.add(fm);P('oct',MS(0x1a1040),.55,2.2,.55,0,0,0,fm);P('box',lm,.05,1.6,.05,inX*.55,0,0,fm);P('tor',lm,1.1,1.1,1.1,0,.2,0,fm).rotation.x=Math.PI/2;o.float=fm}
 castAll(g);return o}
/* ===== Arene: scenografia di fondo per pianeta (dietro il boss), emblema a terra per pianeta, furia del boss =====
   Ogni scenografia e' costruita una volta (pigra), vive nel gruppo walls (visibile solo in arena), sale dal terreno con i pilastri
   e ha poche parti animate (an: spin/sway/bob/flick). Registrata nel batcher. */
/* scenografie di fondo dell'arena (arSet/ARSET) tolte su richiesta dell'utente: coprivano nemici e boss */
function arEmblem(pl,mt){const em=new THREE.Group(),B=(sx,sz,x,z,ry)=>{const m=new THREE.Mesh(GEO.box,mt);m.scale.set(sx,.01,sz);m.position.set(x,0,z);m.rotation.y=ry||0;em.add(m);return m},
  Rg=(r,w)=>{const m=new THREE.Mesh(new THREE.RingGeometry(r-w,r,64),mt);m.rotation.x=-Math.PI/2;em.add(m)};
 if(pl===0){Rg(3.4,.08);Rg(2.2,.06);for(let k=0;k<12;k++){const a=k/12*Math.PI*2;B(.5,.45,Math.cos(a)*3.62,Math.sin(a)*3.62,-a)}for(let k=0;k<6;k++){const a=k/6*Math.PI*2;B(.08,1.1,Math.cos(a)*2.8,Math.sin(a)*2.8,-a+Math.PI/2)}}
 else if(pl===1){for(let k=0;k<6;k++){const a=k/6*Math.PI*2,am=a+Math.PI/6;B(3.4,.07,Math.cos(am)*2.95,Math.sin(am)*2.95,-am+Math.PI/2);B(.07,3.3,Math.cos(a)*1.65,Math.sin(a)*1.65,-a+Math.PI/2);for(const q of[-1,1])B(.06,.8,Math.cos(a)*2.2+Math.cos(a+q*1.2)*.3,Math.sin(a)*2.2+Math.sin(a+q*1.2)*.3,-(a+q*.6)+Math.PI/2)}}
 else if(pl===2){Rg(3.5,.07);for(let k=0;k<10;k++){const a=k*.9,r=.6+k*.29,m=new THREE.Mesh(GEO.oct,mt);m.scale.set(.32,.01,.9);m.position.set(Math.cos(a)*r,0,Math.sin(a)*r);m.rotation.y=-a;em.add(m)}}
 else if(pl===3){Rg(2.9,.09);Rg(1.6,.05);for(let k=0;k<16;k++){const a=k/16*Math.PI*2,L=k%2?.7:1.3;B(.1,L,Math.cos(a)*(3.1+L/2),Math.sin(a)*(3.1+L/2),-a+Math.PI/2)}}
 else{Rg(3.6,.06);Rg(2.4,.04);for(let k=0;k<4;k++){const a=k*Math.PI/2,m=new THREE.Mesh(GEO.oct,mt);m.scale.set(.5,.01,3.4);m.position.set(Math.cos(a)*1.7,0,Math.sin(a)*1.7);m.rotation.y=-a+Math.PI/2;em.add(m)}for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;B(.08,1.4,Math.cos(a)*1.1,Math.sin(a)*1.1,-a+Math.PI/2)}}
 em.position.set(0,.035,-9);return em}
function arTheme(pl){if(AR.theme===pl)return;AR.theme=pl;
 for(const w of wallP){if(!w.base){w.base=[...w.p.children];w.th={}}w.base.forEach(c=>c.visible=false);for(const k in w.th)w.th[k].g.visible=false;
  if(!w.th[pl]){w.th[pl]=arPillar(pl,w.s,w.i);w.p.add(w.th[pl].g)}const t=w.th[pl];t.g.visible=true;w.lm=t.lm;w.lc=t.lc;w.tt=t}
 if(!walls.userData.emm){walls.userData.emm=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide});walls.userData.ems={}}
 const ems=walls.userData.ems;for(const k in ems)ems[k].visible=false;if(!ems[pl]){ems[pl]=arEmblem(pl,walls.userData.emm);walls.add(ems[pl])}ems[pl].visible=true;walls.userData.em=ems[pl];
 walls.userData.emm.color.setHex(ARACC[pl]).multiplyScalar(.7)}
const ARRAGE=new THREE.Color(0xff2a2a);
function arWallsAnim(dt){const rage=AR.boss&&AR.boss.bs.ph>1?1:0;AR.rage=damp(AR.rage||0,rage,2,dt);
 for(const w of wallP){const t=w.tt;if(!t)continue;if(t.spin)t.spin.rotation.y+=dt*(t.fl?1:2.2);if(t.float){t.float.position.y=1.75+Math.sin(T*1.6+w.i)*.18;t.float.rotation.y+=dt*.6}if(t.fl)t.fl.scale.y=-(.5+Math.random()*.3);
  /* furia del boss: le luci dei pilastri pulsano rosse, veloci */if(AR.rage>.02&&w.lm)w.lm.color.lerp(ARRAGE,AR.rage*(.45+.45*Math.sin(T*11-w.i*.7)))}
 if(walls.userData.emm){walls.userData.emm.opacity=walls.userData.fm.opacity*(.55+.35*AR.rage);const em=walls.userData.em;if(em)em.rotation.y+=dt*(.12+AR.rage*.9)}}
/* --- pericoli d'arena: cerchio rosso, poi colpo --- */
function arObj(k){const p=AR.objPool[k]||(AR.objPool[k]=[]);let g=p.pop();if(!g){g=new THREE.Group();
  if(k===0){P('box',MS(0x5a2a12),.7,.5,.9,0,0,0,g).rotation.set(.3,.5,.2);P('box',MS(0x8a3a1a),.5,.4,.5,.2,.3,.1,g).rotation.set(-.2,.3,.6);P('box',MS(0x2b2f36),.12,.7,.12,-.2,.1,.2,g).rotation.z=.8}
  else if(k===1){const c=P('cone',MS(0xdff6ff),.5,1.8,.5,0,0,0,g);c.rotation.x=Math.PI;P('cone',GL(0x9ff3ff),.2,1,.2,0,.2,0,g).rotation.x=Math.PI}
  else if(k===2){P('cyl',ADDM(0xd8ff3c),.9,1,.9,0,0,0,g);P('cyl',ADDM(0xff3cac),.5,1,.5,0,0,0,g)}
  else if(k===3){P('cyl',ADDM(0xff6a00),.95,1,.95,0,0,0,g);P('cyl',ADDM(0xffee55),.45,1,.45,0,0,0,g)}
  else{P('box',ADDM(0xa020ff),.7,1,.7,0,0,0,g);P('box',ADDM(0xffffff),.18,1,.18,0,0,0,g)}
  castAll(g);scene.add(g)}g.visible=true;return g}
function arHazard(x,delay,src){AR.hz.push({k:SV.planet,x:clamp(x,-XMAX,XMAX),z:-.2,t:-(delay||0),dur:1.15,src})}
function arHzUpd(dt){for(let i=AR.hz.length-1;i>=0;i--){const h=AR.hz[i];h.t+=dt;if(h.t<0)continue;
  if(!h.on){h.on=1;SND.ar('warn',h.x);
   if(!AR.tip&&!SV.hzTip){AR.tip=true;SV.hzTip=1;toast($t('Cerchio rosso sotto di te: cambia corsia!','Red circle under you: switch lanes!'),'warn')}}
  const u=Math.min(1,h.t/h.dur),k=h.k;h.u=u;
  if(k<=1){const v=sat((u-.5)/.5);if(v>0){if(!h.obj)h.obj=arObj(k);h.obj.position.set(h.x,lerp(13,k?1:.4,E.inC(v)),h.z);h.obj.rotation.y+=dt*(k?0:4);if(k===0&&Math.random()<.5)fx.smoke(h.x,h.obj.position.y+.4,h.z,0x3d3f46,1,.4,{scroll:0})}shadow(h.x,h.z,.4+.6*u,0)}
  else if(Math.random()<dt*(6+20*u))FXG.add({x:h.x+rnd(-.5,.5),y:.05,z:h.z+rnd(-.4,.4),vx:0,vy:rnd(1,2.5+3*u),vz:0,life:.4,s0:.1,s1:0,c:CC(pick(BOSS[k].lane)),scroll:0});
  if(u<1)continue;
  const c=BOSS[k].lane;
  if(k===0){explode(h.x,.4,h.z,0xff6a00,.9,{debris:BOSS[0].deb});fx.decal(h.x,h.z,1,4);SND.boom(h.x,h.z,1,true)}
  else if(k===1){fx.debris(h.x,.6,h.z,BOSS[1].deb,14,5,.16);fx.flash(h.x,.8,h.z,0x9ff3ff,2.4,.2);fx.ring(h.x,.06,h.z,0xffffff,1.8,.3);SND.ax('shatter',h.x,h.z)}
  else{const o=arObj(k);o.position.set(h.x,2.4,h.z);o.scale.set(1,.01,1);let t0=0;const col=o;emit(.55,(dt,u)=>{u=Math.min(1,u);col.scale.set(1-u*.6,Math.max(.01,4.8*E.outB(Math.min(1,u*4))*(1-E.inC(u))),1-u*.6);if(u>=.98&&col.visible){col.visible=false;AR.objPool[k].push(col);col.scale.set(1,1,1)}});
   fx.flash(h.x,1.2,h.z,c[0],3,.25);fx.spark(h.x,.5,h.z,c[0],14,7,{vy:8});fx.ring(h.x,.06,h.z,c[0],2,.35);if(k===3){fx.fire(h.x,.6,h.z,.9);fx.decal(h.x,h.z,.9,4)}SND.ar('column'+k,h.x)}
  if(h.obj){h.obj.visible=false;AR.objPool[k].push(h.obj);h.obj=null}
  shake(.14);if(!dying&&Math.abs(R.x-h.x)<1)hurt(h.src?ENEMY[h.src].dmg*.8:15,k===0||k===3);
  for(const e of enemies)if(!e.dead&&!e.d.boss&&!e.inv&&e.w>=.5&&Math.abs(e.x-h.x)<1.3&&Math.abs(e.z-h.z)<1.3)hitE(e,e.hp0*.35,null);
  AR.hz.splice(i,1)}}
/* --- strisce di allerta sulle corsie (boss) --- */
function arWarn(i){let w=AR.warn[i];if(!w){w=new THREE.Group();const wm=new THREE.MeshBasicMaterial({color:0xff2a2a,transparent:true,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-3}),we=new THREE.MeshBasicMaterial({color:0xff2a2a,fog:false});w.add(new THREE.Mesh(GEO.box,wm));for(const s of[-.5,.5]){const l=new THREE.Mesh(GEO.box,we);l.position.x=s;l.scale.x=.07;w.add(l)}w.userData.mat=wm;scene.add(w);AR.warn[i]=w}return w}
function arWarnHide(){for(const w of AR.warn)w.visible=false}
/* --- boss --- */
/* --- Vespera (boss finale di Umbra): aiuti senza allocazioni per fotogramma --- */
const VSA=new THREE.Vector3(),VSB=new THREE.Vector3(),VSC=new THREE.Vector3(),VSU=new THREE.Vector3(0,1,0),VSM=new THREE.Matrix4(),VF=[];
/* cilindro m (alto 1 lungo y) steso tra i punti a e c */
function vsSeg(m,a,c){VSC.subVectors(c,a);const L=VSC.length()||1e-3;m.position.addVectors(a,c).multiplyScalar(.5);m.scale.y=L;m.quaternion.setFromUnitVectors(VSU,VSC.multiplyScalar(1/L))}
/* braccio di sotto: spalla S, mano H, gomito alzato tanto piu' quanto il braccio e' steso (hw) */
function vsArm(a,hw){VSB.addVectors(a.S,a.H).multiplyScalar(.5);VSB.x+=a.sd*(.35+hw*.4);VSB.y+=.15+hw*1.4;VSB.z-=.1;vsSeg(a.up,a.S,VSB);vsSeg(a.fo,VSB,a.H);a.h.position.copy(a.H)}
/* i filamenti del cielo di Umbra si spengono mentre Vespera scende (sono lei) */
function vsSky(k){if(!SKYF.h)return;for(const m of[SKYF.h,SKYF.c]){const t=m.material;if(!t.userData.c0)t.userData.c0=t.color.clone();t.color.copy(t.userData.c0).multiplyScalar(k)}SKYF.g.visible=k>.01}
/* ===== ingresso di Vespera: la stella si stacca dal cielo e si fionda sul pianeta (cinematica prima della lotta) =====
   lassu' la stella batte sempre piu' in fretta e i filamenti si accendono; il cielo tace di colpo; la stella precipita come un meteorite
   con una scia di luce; impatto sul mare cremisi; si rialza, si apre, gli occhi si aprono uno alla volta, poi la scheda col nome.
   Completa la prima volta e nelle Ascese, breve negli altri giri (SV.vsN = volte in cui e' stata vista). */
const VSI={L:[['Hai mai guardato le stelle troppo a lungo?','Have you ever looked at the stars for too long?'],['Una di loro ha guardato te.','One of them was looking back.'],['Ora scende a cancellarti.','Now it descends to unmake you.']],
 F:[["Nessuno l'ha mai vista due volte.",'No one has ever seen her twice.'],['Si ricorda di te.','She remembers you.'],['Ha contato ogni tua corsa.','She has counted every one of your runs.'],['Stavolta non chiude gli occhi.','This time she will not close her eyes.']],
 FI:['Ha aperto tutti gli occhi.','She has opened every eye.']};
function cinOn(v){const c=ui('cin');if(v){c.hidden=false;void c.offsetWidth;c.classList.add('on');ui('app').classList.add('cinO')}
 else{if(c.hidden)return;c.classList.remove('on','card','sk');ui('app').classList.remove('cinO');ui('cinL').innerHTML='';setTimeout(()=>{if(!c.classList.contains('on'))c.hidden=true},600)}}
/* testo lettera per lettera (ogni parola intera su una riga); restituisce i tempi di ogni lettera per il suono dedicato (vsType) */
function cinLine(it,en,snd){const el=ui('cinL');el.classList.remove('out','all');let h='',d=0;const ds=[],js=[];for(const w of $t(it,en).split(' ')){h+='<span class="w">';for(const ch of w){d+=.045+Math.random()*.06;const j=Math.random()<.14;ds.push(d);js.push(j);h+=`<i style="animation-delay:${d.toFixed(2)}s"${j?' class="j"':''}>${ch}</i>`}h+='</span> ';d+=.16}el.innerHTML=h;if(snd!==false)SND.ar('vsType',0,{d:ds,j:js});const e=AR.boss;if(e&&e.bs)e.bs.lnEnd=performance.now()+(d+.35)*1000;return d}
function cinCard(e,on){const c=ui('cin');if(!on){c.classList.remove('card');return}const b=e.bs,f=b.imp?VSI.FI:VSI.F[Math.min(SV.vsN||0,VSI.F.length-1)];
 ui('cinK').textContent=b.imp?$t('ASCESA · BOSS FINALE','ASCENSION · FINAL BOSS'):$t('BOSS FINALE · UMBRA','FINAL BOSS · UMBRA');ui('cinN').textContent=BOSS[4].name;ui('cinS').textContent=b.vt||BOSS[4].sub;ui('cinF').textContent=$t(f[0],f[1]);c.classList.add('card')}
/* LA DISCESA — sceneggiatura dell'ingresso di Vespera (tempi di fine di ogni scena; orologio proprio b.ct in tempo reale, il mondo intanto va al rallentatore).
   0 SILENZIO: la musica e' gia' muta (arena di Umbra), il mondo rallenta, le bande si chiudono, calo di pressione; camera bassa dietro il rover.
   1 LO SGUARDO: la camera alza lentamente gli occhi dalla strada al cielo, fino alla stella. Prima frase.
   2 IL RICHIAMO: zoom lento sulla stella; batte come un cuore, sempre piu' in fretta, e i filamenti del cielo si accendono a ogni battito. Seconda frase. Coro che si gonfia.
   3 IL CIELO TACE: stacco netto su un campo lungo, rover minuscolo sotto il cielo spento. Silenzio totale: si sentono solo le lettere della terza frase.
   4 LA CADUTA: la stella precipita (prima piano, poi come un meteorite), la camera la segue fino al mare.
   5 L'IMPATTO: lampo, onde, scossa; un attimo sospeso con le orecchie che fischiano.
   6 SI RIALZA: inquadratura dal basso, come davanti a un idolo; gli occhi si aprono uno alla volta, ognuno col suo schiocco.
   7 LO SGUARDO DI LEI: carrello sul grande occhio, che si apre e ti fissa; respiro enorme.
   8 IL NOME: la camera arretra, scheda col nome; poi si combatte (senza musica).
   Completa la prima volta e nelle Ascese (dalla seconda volta si puo' saltare con un tocco), breve e senza testi negli altri giri. */
const VSQ={full:{L0:1.1,LK:4.6,CL:8.2,HU:9.7,FA:11.8,FZ:.4,RI:14.3,GZ:16.2,CD:19.2},short:{L0:.3,LK:1.1,CL:1.7,HU:1.95,FA:2.95,FZ:.18,RI:4,GZ:4.6,CD:6.2}};
const VSV=new THREE.Vector3(),VSP=new THREE.Vector3(),VSL=new THREE.Vector3();
/* il testo avanza solo col tocco: alla fine di ogni frase la scena si ferma (b.hk = frase attesa) finche' il giocatore non tocca; un tocco mentre la frase si scrive la mostra intera */
function vsTap(){const e=AR.boss;if(!e||!e.bs||e.bs.st!=='enter')return;const b=e.bs,q=b.iq;if(!q.full)return;const el=ui('cinL');
 if(b.wait){b.wait=0;b.hk++;ui('cin').classList.remove('sk');SND.ar('vsNext',0);return}
 if(performance.now()<b.lnEnd){el.classList.add('all');b.lnEnd=performance.now()+350}}
function vsIntroStart(e){const b=e.bs,full=!SV.vsN||!!b.imp;
 b.iq=Object.assign({full,s:{}},full?VSQ.full:VSQ.short);b.ct=0;b.hk=0;b.wait=0;b.lnEnd=0;b.hph=0;b.hbk=0;b.eyN=0;
 e.z=-72;b.iy=34;b.isk=1;b.istar=.5;b.isc=1;b.ilift=0;b.ieye=0;b.ceO=0;b.ilegs=0;e.r.legK=0;ui('bossH').hidden=true;CIN.k=0;CIN.lk=0;
 cinOn(true);AR.dk=full?.5:.4;timeScale=.2;esClear();R.inv=Math.max(R.inv||0,1);SND.ar('vsHushIn',0);
 if(full)window.addEventListener('pointerdown',vsTap)}
function vsIntro(e,dt){const b=e.bs,q=b.iq,s=q.s,once=k=>!s[k]&&(s[k]=1),Z0=-72,Y0=34,ss=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
 const rd=dt/Math.max(.05,timeScale);
 /* fermate del testo: fine dello sguardo, del richiamo e del silenzio */if(q.full&&b.hk<3){const H=[q.LK,q.CL,q.HU][b.hk];if(b.ct+rd>=H){b.ct=H-1e-4;if(!b.wait&&performance.now()>=b.lnEnd){b.wait=1;ui('cin').classList.add('sk')}}else b.ct+=rd}else b.ct+=rd;
 const t=b.ct;R.inv=Math.max(R.inv||0,.5);
 const SY=Y0+3.2;/* la stella */
 if(t<q.HU){e.z=Z0;b.iy=Y0+Math.sin(t*1.3)*.35;b.isc=1;b.ilift=0}
 if(t<q.L0){/* 0 SILENZIO */const u=ss(t/q.L0);CIN.k=u;CIN.lk=u*.6;
  CIN.p.set(R.x*.3,1.5,5.4);CIN.l.set(R.x*.2,1.9,-12);CIN.f=60}
 else if(t<q.LK){/* 1 LO SGUARDO: dalla strada al cielo */const u=ss((t-q.L0)/(q.LK-q.L0));CIN.k=1;CIN.lk=Math.min(1,CIN.lk+rd*.8);
  if(q.full&&t>q.L0+.25&&once('l1'))cinLine(VSI.L[0][0],VSI.L[0][1]);
  CIN.p.set(R.x*.3,lerp(1.5,1.05,u),lerp(5.4,4.7,u));CIN.l.set(lerp(R.x*.2,e.x,u),lerp(1.9,SY,u*u),lerp(-12,Z0,u));CIN.f=lerp(60,55,u);
  b.istar=.5+u*.3;b.isk=1+u*.2}
 else if(t<q.CL){/* 2 IL RICHIAMO: zoom sulla stella che batte come un cuore */const u=(t-q.LK)/(q.CL-q.LK),ue=ss(u);CIN.lk=1;
  if(once('call')){SND.ar('vsCall',0,q.CL-q.LK);AR.dk=q.full?.45:.35}
  if(q.full&&t>q.LK+.5&&once('l2')){ui('cinL').classList.add('out');setTimeout(()=>{if(AR.boss===e&&b.st==='enter')cinLine(VSI.L[1][0],VSI.L[1][1])},420)}
  b.hph+=rd*(q.full?.85+u*u*3.6:2.2);if(b.hph>=1){b.hph-=1;b.hbk=1;SND.ar('vsBeat',0,.45+u*.75);if(u>.55)trauma=Math.max(trauma,.12+u*.18)}
  b.hbk=Math.max(0,b.hbk-rd*4.5);b.istar=.8+ue*.55+b.hbk*1;b.isk=1.2+ue*.75+b.hbk*.35;
  const sw=.06*ue;CIN.p.set(R.x*.3,1.05,4.7);CIN.l.set(e.x+Math.sin(t*1.7)*sw*6,SY+Math.sin(t*2.3)*sw*4,Z0);CIN.f=lerp(55,q.full?27:36,ue)}
 else if(t<q.HU){/* 3 IL CIELO TACE: stacco su un campo lungo, silenzio */const u=(t-q.CL)/(q.HU-q.CL);
  if(once('snap')){b.isk=0;b.istar=.12;SND.ar('vsSnap',0);AR.dk=0;SND.dread(0,1);flashScreen('#d8fff0',.22,.2);CIN.cut=1;ui('cinL').classList.add('out')}
  if(q.full&&t>q.CL+.55&&once('l3'))cinLine(VSI.L[2][0],VSI.L[2][1]);
  b.istar=.12+Math.max(0,u-.7)*1.2;/* la stella si riaccende appena prima di cadere */
  CIN.p.set(R.x*.15,2.4+u*.5,10.8);CIN.l.set(0,13+u*1.5,-40);CIN.f=63}
 else if(t<q.FA){/* 4 LA CADUTA */const d=q.FA-q.HU,u=(t-q.HU)/d,k=u<.3?.035*u/.3:.035+.965*Math.pow((u-.3)/.7,2.6);
  if(once('pl')){SND.ar('vsPlunge',0,d);b.ipx=e.x;b.ipy=b.iy;b.ipz=e.z;b.itr=0;ui('cinL').classList.add('out')}
  e.z=lerp(Z0,-16,k);b.iy=lerp(Y0,0,k);b.isc=1+.35*Math.min(1,u*2);b.ilift=1;b.istar=1.3;
  const wy=b.iy+3.2;b.itr-=rd;if(b.itr<=0){b.itr=.03;SG.beam(e.x,b.ipy+3.2,b.ipz,e.x,wy,e.z,0xff7a2a,1.1,.45,1);SG.beam(e.x,b.ipy+3.2,b.ipz,e.x,wy,e.z,0xfff4e0,.26,.35,1.25);b.ipy=b.iy;b.ipz=e.z}
  for(let i=0;i<(SV.fx?4:2);i++)SG.add({x:e.x+rnd(-1.2,1.2),y:wy+rnd(-1,1.5),z:e.z+rnd(-1,1),vx:rnd(-.8,.8),vy:rnd(2,6),vz:rnd(-1.5,0),g:0,life:rnd(.4,.8),s0:rnd(.1,.22),s1:0,c:CC(Math.random()<.5?0xff9a2f:0x6ae0c0),k:1,scroll:0});
  trauma=Math.max(trauma,k*.55);
  CIN.p.set(R.x*.1,lerp(2.9,4.6,k),lerp(11,9,k));CIN.l.set(e.x,lerp(wy,3.6,Math.sqrt(k)),e.z);CIN.f=lerp(63,52,k)}
 else{/* 5 IMPATTO, 6 SI RIALZA, 7 LO SGUARDO DI LEI, 8 IL NOME */
  if(once('imp')){e.z=-16;b.ilegs=1;shake(1);fovKick=9;flashScreen('#fff4e0',.9,.55);SND.ar('vsImpact',0);SND.ar('vsRing',0);HAPT.bossFinal();AR.dk=0;
   for(let i=0;i<4;i++)setTimeout(()=>{if(AR.boss===e)fx.ring(e.x,.08,e.z,i%2?0x6ae0c0:0xfff4e0,7+i*4.5,.9)},i*110);
   SG.cross(e.x,3.2,e.z+.4,0xfff4e0,10,.55,.85,1.4);SG.cross(e.x,3.2,e.z+.4,0xff7a2a,6,.3,.7,1.2);fx.flash(e.x,1.5,e.z,0xfff4e0,9,.4);
   for(let i=0;i<(SV.fx?64:32);i++){const a=rnd(0,6.28),v=rnd(3,11);SG.add({x:e.x+Math.cos(a)*1.4,y:.3,z:e.z+Math.sin(a)*1.4,vx:Math.cos(a)*v,vy:rnd(3,9),vz:Math.sin(a)*v*.6,g:-14,dr:1.2,life:rnd(.7,1.4),s0:rnd(.1,.24),s1:0,c:CC(Math.random()<.6?0x8a1420:0xff7a2a),k:1,scroll:0})}}
  const r0=q.FA+q.FZ,v=Math.max(0,(t-r0)/(q.RI-r0)),vc=Math.min(1,v);
  b.iy=-2.4*(1-E.outB(vc));b.isc=1-.45*Math.exp(-4*vc)*Math.cos(9*vc);b.ilift=Math.max(0,1-vc*1.5);b.istar=.15+vc*.35;b.ieye=vc*1.25;
  if(t>r0)AR.dk=Math.min(.75,(t-r0)*.35);
  const N=e.r.weyes?e.r.weyes.length:0,no=Math.min(N,Math.floor(Math.min(1,b.ieye)*N+.5));if(no>b.eyN){b.eyN=no;SND.ar('vsEye',0,no)}
  if(t<q.RI){/* 6 dal basso, come davanti a un idolo */const k2=ss(Math.min(1,(t-q.FA)/1.2));CIN.p.set(lerp(R.x*.1,R.x*.1+2.6,k2),lerp(4.6,1.1,k2),lerp(9,6.4,k2));CIN.l.set(e.x,lerp(3.6,4.9,k2),-16);CIN.f=lerp(52,58,k2)}
  else if(t<q.GZ){/* 7 carrello sul grande occhio */const g=ss((t-q.RI)/(q.GZ-q.RI));
   if(once('eye')){b.ceO=1;SND.ar('vsOpen',0);SND.ar('vsGaze',0);AR.dk=.9}
   e.r.ce.getWorldPosition(VSV);VSP.set(R.x*.1+2.6,1.1,6.4);VSL.set(e.x,4.9,-16);
   CIN.p.set(lerp(VSP.x,VSV.x,g*.85),lerp(VSP.y,VSV.y-.25,g),lerp(VSP.z,VSV.z+5.4,g));CIN.l.set(lerp(VSL.x,VSV.x,g),lerp(VSL.y,VSV.y,g),lerp(VSL.z,VSV.z,g));CIN.f=lerp(58,36,g);trauma=Math.max(trauma,.05+g*.05)}
  else{/* 8 il nome: la camera arretra */const g=ss(Math.min(1,(t-q.GZ)/.9));
   if(once('card')){cinCard(e,true);SND.ar('vsName',0);setTimeout(()=>{if(AR.boss===e)SND.ar('bossRoar',0)},420);shake(.35);AR.dk=1}
   e.r.ce.getWorldPosition(VSV);CIN.p.set(lerp(VSV.x,R.x*.1,g),lerp(VSV.y-.25,2.1,g),lerp(VSV.z+5.4,7.6,g));CIN.l.set(lerp(VSV.x,e.x,g),lerp(VSV.y,4.4,g),-16);CIN.f=lerp(36,60,g);
   if(t>=q.CD){cinCard(e,false);vsIntroEnd(e)}}}
 return 0}
function vsIntroEnd(e){const b=e.bs;b.st='idle';e.inv=false;b.cd=1.2;b.iy=0;b.isc=1;b.ilift=0;b.ceO=0;b.istar=0;CIN.k=0;CIN.lk=0;AR.dk=null;if(!dying)timeScale=1;window.removeEventListener('pointerdown',vsTap);cinOn(false);bhArm(.3);b.cd=Math.max(b.cd,bhDur(b.imp)+.3);SV.vsN=(SV.vsN||0)+1;save();
 if(b.vt)setTimeout(()=>{if(AR.boss===e)toast(b.mods.map(m=>bsModName(m)+': '+bsModText(m)).join(' · '),'warn')},600)}
/* IL RISVEGLIO — ingresso del Divoraferro (Ferrox), senza testo. Orologio proprio b.ct in tempo reale; il mondo non rallenta, ma il rover non spara (AR.cin) ed e' invulnerabile.
   0 TREMORE: bande che si chiudono, musica che si spegne; camera bassa dietro il rover. Tre colpi sotto la sabbia, sempre piu' vicini: il suolo sobbalza, i sassi saltano.
   1 LA SCIA: stacco su una gru alta. Una gobba di sabbia con le pinne di lamiera arriva da lontano, gira attorno al rover come uno squalo (passa a un soffio, sabbia addosso) e va al centro dell'arena.
   2 SILENZIO: stacco a filo di sabbia. La gobba si ferma e si gonfia in una duna; silenzio totale, solo sabbia che scivola e due rintocchi di metallo con un bagliore rosso sotto la sabbia.
   3 ERUZIONE: la duna esplode, il verme sale di colpo e la camera alza gli occhi e arretra per contenerlo; piove ferraglia.
   4 LA TRIVELLA: la testa si abbassa verso il rover, i quattro sensori si accendono uno alla volta, la trivella accelera fino a urlare; la camera stringe sulla bocca.
   5 RUGGITO: la testa scatta in avanti, onda di sabbia, la musica rientra, la camera torna in gioco e si accende la barra della vita.
   Completo la prima volta e nelle Ascese; breve (senza il giro attorno al rover) negli altri giri, e lo si puo' saltare con un tocco (salta alla duna che esplode). */
const WFQ={full:{TR:1.65,SC:4.1,SI:5.35,ER:6.4,DR:7.95,RO:9.3},short:{TR:.55,SC:1.85,SI:2.3,ER:3.1,DR:3.8,RO:4.95}};
const WFV=new THREE.Vector3(),WFA=new THREE.Vector3(),WFS=[0xc47a40,0xa8622f,0x8a5a3a,0x6b4428],WFM=[0x5a2a12,0x2b2f36,0x8a3a1a,0x5a5f68];
const wfCR=(p0,p1,p2,p3,s)=>.5*(2*p1+(-p0+p2)*s+(2*p0-5*p1+4*p2-p3)*s*s+(-p0+3*p1-3*p2+p3)*s*s*s);
function wfPath(q,u,o){const P=q.P,Tm=q.Tm,n=P.length;let i=0;while(i<n-2&&u>Tm[i+1])i++;const s=clamp((u-Tm[i])/(Tm[i+1]-Tm[i]),0,1),a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(n-1,i+2)];
 return o.set(wfCR(a[0],b[0],c[0],d[0],s),0,wfCR(a[1],b[1],c[1],d[1],s))}
/* richiesta utente: al giro 1 e nei giri dell'Ascesa (5, 10, 15...) l'ingresso del boss non si salta */
const bsNoSkip=()=>cycle===0||impCyc();
function wfTap(){const e=AR.boss;if(!e||!e.bs||e.bs.st!=='enter'||!e.bs.iq||e.bs.iq.full||bsNoSkip())return;const b=e.bs;if(b.ct<b.iq.SI-.05){b.ct=b.iq.SI-.03;b.skip=1}}
function wfIntroStart(e){const b=e.bs,full=!SV.wfN||!!b.imp,q=Object.assign({full,s:{}},full?WFQ.full:WFQ.short),sx=R.x>.3?-1:R.x<-.3?1:(Math.random()<.5?-1:1),rx=clamp(R.x,-3.2,3.2),cx=x=>clamp(x,-4.2,4.2);
 q.P=(full?[[sx*3.6,-66],[sx*3.1,-26],[rx+sx*2.5,-3.2],[rx+sx*1.2,2.3],[rx-sx*1.9,-1.1],[-sx*2.2,-9],[0,-16]]:[[sx*2.8,-64],[sx*2,-36],[-sx*.7,-22],[0,-16]]).map(p=>[cx(p[0]),p[1]]);
 q.Tm=full?[0,.55,1.02,1.4,1.74,2.12,2.45]:[0,.5,.95,1.3];
 b.iq=q;b.sx=sx;b.ct=0;b.ivis=0;b.idv=1;b.isw=1;b.irear=0;b.ilg=0;b.idr=0;b.eyN=0;b.icore=0;b.gT=0;b.mo=null;b.skip=0;
 e.z=-16;e.x=e.bx=0;ui('bossH').hidden=true;CIN.k=0;CIN.lk=0;cinOn(true);AR.cin=1;AR.mk=1;esClear();R.inv=Math.max(R.inv||0,1);
 SND.ar('wfRumble',0,q.TR+.6);if(!full)window.addEventListener('pointerdown',wfTap)}
function wfIntro(e,dt){const b=e.bs,q=b.iq,s=q.s,once=k=>!s[k]&&(s[k]=1),ss=u=>u<=0?0:u>=1?1:u*u*(3-2*u),r=e.r,imp=!!b.imp;
 const rd=dt/Math.max(.05,timeScale*(timeScale===1?runSpeed:1));b.ct+=rd;if(window.__wfT!=null)b.ct=window.__wfT;const t=b.ct;R.inv=Math.max(R.inv||0,.5);
 if(t<q.TR){/* 0 TREMORE */CIN.k=ss(Math.min(1,t/.8));CIN.lk=.55*CIN.k;AR.mk=Math.max(0,1-t/.75);
  CIN.p.set(R.x*.4,2.2,7.6);CIN.l.set(R.x*.15,.7,-14);CIN.f=56;
  const TH=q.full?[.3,.84,1.3]:[.22];for(let i=0;i<TH.length;i++)if(t>=TH[i]&&once('th'+i)){const k=q.full?(i+1)/TH.length:.8,z=q.full?-34+i*8:-20;
   SND.ar('wfThud',0,k);trauma=Math.max(trauma,.16+k*.24);HAPT.play([Math.round(16+k*34)]);
   fx.smoke(rnd(-1.5,1.5),.2,z,PL.dust,Math.round(4+k*8),1.1+k*.8,{vy:rnd(1,2.5),scroll:0});fx.ring(0,.05,z,0xc47a40,2+k*3,.6);
   fx.debris(R.x,.05,-2,WFS,Math.round(6+k*10),1.4,.05,{scroll:0});fx.debris(rnd(-2,2),.05,z+4,WFS,Math.round(4+k*8),2,.08,{scroll:0})}}
 else if(t<q.SC){/* 1 LA SCIA: la gobba gira attorno al rover come uno squalo */const u=t-q.TR;
  if(once('sc')){CIN.cut=1;b.mo=get('wmnd',wmMk);b.mo.scale.setScalar(1.55);wfPath(q,0,WFA);b.mpx=WFA.x;b.mpz=WFA.z-1;b.clx=WFA.x;b.clz=WFA.z;SND.ar('wfSurge',0)}
  wfPath(q,u,WFA);const vx=WFA.x-b.mpx,vz=WFA.z-b.mpz,sp=Math.hypot(vx,vz)/Math.max(1e-3,rd);b.mpx=WFA.x;b.mpz=WFA.z;
  const m=b.mo;if(m){m.position.set(WFA.x+Math.sin(t*19)*.04,-.14+Math.sin(t*9)*.05,WFA.z);if(sp>.5)m.rotation.y=Math.atan2(vx,vz);m.userData.f.rotation.z=Math.sin(t*7)*.16}
  const dR=Math.hypot(WFA.x-R.x,WFA.z),k=clamp(1-dR/26,.12,1);
  if(Math.random()<rd*(14+sp*.3))fx.smoke(WFA.x+rnd(-.7,.7),.15,WFA.z+rnd(-.5,.5),0x8a5a3a,1,.32+k*.2,{vx:-vx/rd*.12+rnd(-.8,.8),vy:rnd(.6,1.6),vz:-vz/rd*.12+rnd(-.4,.4),life:.6,scroll:0});
  if(Math.random()<rd*14*k)fx.debris(WFA.x,.1,WFA.z,WFS,2,2.2,.06,{scroll:0});
  b.gT-=rd;if(b.gT<=0){b.gT=.08;SND.ar('wfGrind',clamp((WFA.x-R.x)/5,-1,1),k)}
  if(dR<3.4&&once('pass')){SND.ar('wfPass',clamp((WFA.x-R.x)/3,-1,1));trauma=Math.max(trauma,.5);HAPT.play([24,30,50]);fx.debris(R.x,.3,.2,WFS,14,3.5,.05,{scroll:0});for(let i=0;i<5;i++)fx.smoke(R.x+rnd(-1,1),.3,rnd(-.5,1.5),0x8a5a3a,1,.45,{vx:(R.x-WFA.x)*1.5,vy:rnd(.6,1.4),life:.7,scroll:0})}
  trauma=Math.max(trauma,.04+.22*(1-Math.min(1,dR/9)));
  b.clx=damp(b.clx,WFA.x,3.5,rd);b.clz=damp(b.clz,WFA.z,3.5,rd);CIN.k=1;CIN.lk=.35;
  CIN.p.set(R.x*.3-b.sx*1.7,q.full?6.6:5.2,q.full?8.8:7.6);CIN.l.set(b.clx*.85,.2,Math.min(b.clz,-1.5)*.92);CIN.f=q.full?60:57}
 else if(t<q.SI){/* 2 SILENZIO: la gobba si ferma e si gonfia in una duna; due rintocchi sotto la sabbia */const u=(t-q.SC)/(q.SI-q.SC);
  if(once('si')){if(b.mo){put('wmnd',b.mo);b.mo=null}b.ivis=1;b.isw=0;CIN.cut=1;AR.mk=0;SND.ar('wfSettle',0);fx.smoke(0,.3,-16,PL.dust,b.skip?4:10,1.2,{vy:rnd(.4,1.2),scroll:0});fx.debris(0,.4,-16,WFS,8,1.6,.07,{scroll:0})}
  b.isw=E.outB(Math.min(1,u*2.4));
  /* a ogni rintocco la trivella buca la duna per un attimo e ricade sotto */{let pk=0;for(const c of(q.full?[.42,.74]:[.35])){const v=(u-c)*(q.SI-q.SC)/.32;if(v>0&&v<1)pk=Math.max(pk,Math.sin(v*Math.PI)*(1-v*.3))}b.idv=1-.46*pk;b.idr=pk>0?6:0;b.eyN=pk>.6?1:0;if(pk>.2&&Math.random()<rd*40)fx.debris(rnd(-.6,.6),.7,-16+rnd(-.5,.5),WFS,1,2.4,.05,{scroll:0})}
  if(Math.random()<rd*7){const a=rnd(0,6.28);fx.debris(Math.cos(a)*2.3,.5,-16+Math.sin(a)*1.6,WFS,1,.6,.045,{scroll:0})}
  if(q.full){for(const[k,i]of[[.42,0],[.74,1]])if(u>k&&once('clk'+i)){SND.ar('wfClank',0,i);trauma=Math.max(trauma,.05+i*.04);SG.add({x:rnd(-.4,.4),y:.55,z:-14.9,vx:0,vy:.25,vz:0,life:.6,s0:.9+i*.35,s1:.15,c:CC(imp?0x8a0010:0xff2a2a),k:.9,scroll:0});fx.debris(0,.9,-16,WFS,3+i*3,1,.05,{scroll:0})}}
  else if(u>.35&&once('clk0')){SND.ar('wfClank',0,1);SG.add({x:0,y:.55,z:-14.9,vx:0,vy:.25,vz:0,life:.5,s0:1,s1:.15,c:CC(imp?0x8a0010:0xff2a2a),k:.9,scroll:0})}
  CIN.k=1;CIN.lk=1;CIN.p.set(lerp(3.5,2.5,u),lerp(3.4,2.5,u),lerp(-8.2,-10.4,u));CIN.l.set(0,.3,-16);CIN.f=lerp(44,40,u)}
 else if(t<q.ER){/* 3 ERUZIONE */const u=(t-q.SI)/(q.ER-q.SI),col=imp?0x8a0010:0xff6a00;
  if(once('er')){b.ivis=1;b.eyN=0;b.isw=1;AR.mk=0;explode(0,.9,-15.2,col,2.2,{debris:WFM});fx.debris(0,.5,-16,WFS,SV.fx?44:22,9,.15,{scroll:0});fx.debris(0,1.2,-16,WFM,10,7,.14,{scroll:0});
   for(let i=0;i<16;i++)fx.smoke(rnd(-2.6,2.6),rnd(.3,2.5),-16+rnd(-1.6,1.6),PL.dust,1,1.6,{vy:rnd(1.5,5),life:rnd(1,1.6),scroll:0});
   fx.ring(0,.06,-16,imp?0x8a0010:0xffb000,9,.7);fx.ring(0,.06,-16,0xc47a40,13,1);flashScreen(imp?'#5a0008':'#ffb060',.5,.35);
   shake(1);fovKick=8;trauma=Math.max(trauma,.9);HAPT.play([70,30,90,40,30]);SND.ar('wfErupt',0)}
  const v=Math.min(1,u/.36);b.idv=1-E.outB(v);b.irear=-.26*(1-ss((u-.45)/.55)*.5);b.icore=.3*v;b.idr=lerp(0,3,v);
  if(Math.random()<rd*26){r.head.getWorldPosition(WFV);fx.smoke(WFV.x+rnd(-1.4,1.4),WFV.y-rnd(0,2.5),WFV.z+rnd(-.4,.6),PL.dust,1,.55,{vy:-1.6,life:.8,scroll:0})}
  r.head.getWorldPosition(WFV);const g=ss(Math.min(1,u/.7));CIN.k=1;CIN.lk=.75;
  CIN.p.set(lerp(2.5,2.8,g),lerp(2.5,1.5,g),lerp(-10.4,-4.2,g));CIN.l.set(lerp(0,WFV.x,g),lerp(.3,WFV.y*.86,ss(Math.min(1,u/.28))),lerp(-16,WFV.z,g));CIN.f=lerp(40,57,g)}
 else if(t<q.DR){/* 4 LA TRIVELLA: la testa si abbassa, i sensori si accendono, la trivella urla */const u=(t-q.ER)/(q.DR-q.ER);
  if(once('dr')){SND.ar('wfDrill',0,q.DR-q.ER+.5);b.cp=CIN.p.clone();b.cl=CIN.l.clone()}
  b.idv=0;b.irear=lerp(-.13,.12,ss(u*1.4));b.idr=3+22*u*u;b.icore=.3+.7*u;
  const n=Math.min(4,Math.floor(u/.6*4+.001));if(n>b.eyN){b.eyN=n;SND.ar('wfEye',0,n)}
  r.head.getWorldPosition(WFV);
  if(u>.3&&once('vent')){SND.ar('wfVent',0);for(const i of[2,4]){r.segs[i].getWorldPosition(WFA);for(let j=0;j<5;j++)fx.smoke(WFA.x+.6,WFA.y+.5,WFA.z-.8,0xd8d0c8,1,.5,{vx:rnd(1,2.5),vy:rnd(.5,1.5),vz:-rnd(.5,1.5),life:.7,scroll:0})}}
  if(b.idr>9&&Math.random()<rd*b.idr*1.2){r.cut.getWorldPosition(WFA);fx.spark(WFA.x+rnd(-1.4,1.4),WFA.y+rnd(-.3,.3),WFA.z+rnd(0,.8),0xffb000,3,5,{scroll:0})}
  trauma=Math.max(trauma,.05+u*.14);
  const g=ss(u);CIN.k=1;CIN.lk=.6;CIN.p.set(lerp(b.cp.x,WFV.x+.5,g),lerp(b.cp.y,WFV.y-.9,g),lerp(b.cp.z,WFV.z+(q.full?7:8),g));CIN.l.set(lerp(b.cl.x,WFV.x,g),lerp(b.cl.y,WFV.y+.1,g),lerp(b.cl.z,WFV.z,g));CIN.f=lerp(57,q.full?40:46,g)}
 else{/* 5 RUGGITO: la testa scatta in avanti, onda di sabbia, si torna a giocare */const u=(t-q.DR)/(q.RO-q.DR);
  if(once('ro')){SND.ar('bossRoar',0);SND.ar('wfRoar',0);shake(.6);fovKick=6;HAPT.play([40,20,80]);fx.ring(0,.06,-14.5,imp?0x8a0010:0xffb000,10,.8);fx.ring(0,.06,-14.5,0xc47a40,15,1.1);
   for(let i=0;i<(SV.fx?26:13);i++)fx.smoke(rnd(-4.2,4.2),.3,-13+rnd(-1,1),PL.dust,1,1.4,{vx:rnd(-1,1),vy:rnd(.3,1.2),vz:rnd(9,15),drag:1.6,life:1.1,scroll:0});
   r.head.getWorldPosition(WFV);fx.flash(WFV.x,WFV.y,WFV.z+.8,imp?0x8a0010:0xff6a00,4,.3)}
  b.idv=0;b.ilg=Math.sin(Math.min(1,u/.4)*Math.PI);b.irear=.12;b.idr=25;b.icore=1;AR.mk=Math.min(1,Math.max(0,u-.1)*1.8);
  if(Math.random()<rd*20){r.cut.getWorldPosition(WFA);fx.spark(WFA.x+rnd(-1.4,1.4),WFA.y,WFA.z+.5,0xffb000,2,5,{scroll:0})}
  CIN.p.z+=b.ilg*rd*6;CIN.k=1-ss(Math.min(1,Math.max(0,u-.18)/.82));CIN.lk=CIN.k*.55;
  if(u>.55&&once('band'))cinOn(false);
  if(t>=q.RO)wfIntroEnd(e)}
 return 0}
function wfIntroEnd(e){const b=e.bs;b.st='idle';e.inv=false;b.idv=0;b.irear=0;b.ilg=0;b.ivis=1;b.isw=1;b.eyN=4;b.icore=1;if(b.mo){put('wmnd',b.mo);b.mo=null}e.m.visible=true;
 CIN.k=0;CIN.lk=0;AR.cin=0;AR.mk=null;window.removeEventListener('pointerdown',wfTap);cinOn(false);bhArm(.1);b.cd=bhDur(b.imp)+.3;SV.wfN=(SV.wfN||0)+1;save();b.iq=null;
 if(b.vt)setTimeout(()=>{if(AR.boss===e)toast(b.mods.map(m=>bsModName(m)+': '+bsModText(m)).join(' · '),'warn')},900)}
/* IL CANTO DEL GHIACCIO — ingresso del Serafino di Cristallo (Nivalis), senza testo. Tono sacro e solenne; orologio proprio b.ct in tempo reale.
   0 QUIETE: bande, la musica si spegne, il vento cade; la neve rallenta e resta sospesa nell'aria (il freddo ferma tutto). Camera bassa dietro il rover.
   1 IL RICHIAMO: la neve si avvita in un vortice che converge sopra il centro dell'arena, campanelle che salgono e un coro che si gonfia; gru lenta che sale e scopre l'arena.
   2 CRISTALLIZZAZIONE: stacco su un'orbita di tre quarti. Le schegge della base salgono dal ghiaccio, i 12 petali arrivano in volo uno alla volta (prima la corona di sotto, poi quella di sopra) e si incastrano, ognuno con la sua nota; per ultima scende l'aureola come una corona.
   3 SILENZIO: il cristallo chiuso e spento sospeso nel vuoto, inquadratura frontale; un solo battito di luce dentro.
   4 L'APERTURA: il loto si apre, il nucleo si accende, lampo freddo, anelli di brina, la base gira; inquadratura dal basso come davanti a un altare.
   5 IL CANTO: il cristallo si richiude mentre un'onda di gelo corre verso il rover; la musica rientra, la camera torna in gioco, barra della vita.
   Completo la prima volta (SV.niN) e nelle Ascese; breve negli altri giri (un tocco salta al silenzio). */
const NIQ={full:{QU:1.6,RI:3.9,CR:6.5,SI:7.3,AP:8.9,CA:10.2},short:{QU:.5,RI:1.5,CR:2.85,SI:3.2,AP:4.1,CA:5.2}};
const NIV=new THREE.Vector3(),NIO=[1,3,5,7,9,11,0,2,4,6,8,10];
function niTap(){const e=AR.boss;if(!e||!e.bs||e.bs.st!=='enter'||!e.bs.iq||e.bs.iq.full||bsNoSkip()||e.bs.pl!==1)return;const b=e.bs;if(b.ct<b.iq.CR-.05){b.ct=b.iq.CR+.01;b.skip=1}}
function niIntroStart(e){const b=e.bs,full=!SV.niN||!!b.imp,q=Object.assign({full,s:{}},full?NIQ.full:NIQ.short);
 b.iq=q;b.ct=0;b.ivis=0;b.iop=0;b.icore=0;b.ich=0;b.ibase=0;b.iorb=0;b.ispin=.3;b.ibob=1;b.lockN=0;b.skip=0;b.cy=2.6*1.45;
 const st=q.full?.11:.055,D=q.full?.42:.26,t0=q.RI+(q.full?.3:.15);b.pa=[];NIO.forEach((k,n)=>{b.pa[k]={t0:t0+n*st,d:D,x:rnd(3.5,5.5),y:e.r.pet[k].s*rnd(1.5,3.5),z:rnd(-2,2),rx:rnd(-4,4),ry:rnd(-4,4),rz:rnd(-4,4)}});
 b.tc=t0+11*st+D+.08;e.z=-16;e.x=e.bx=0;ui('bossH').hidden=true;CIN.k=0;CIN.lk=0;cinOn(true);AR.cin=1;AR.mk=1;esClear();R.inv=Math.max(R.inv||0,1);
 if(!full)window.addEventListener('pointerdown',niTap)}
function niIntro(e,dt){const b=e.bs,q=b.iq,s=q.s,once=k=>!s[k]&&(s[k]=1),ss=u=>u<=0?0:u>=1?1:u*u*(3-2*u),imp=!!b.imp,col=imp?0x8a0010:0x9ff3ff,CY=b.cy;
 const rd=dt/Math.max(.05,timeScale*(timeScale===1?runSpeed:1));b.ct+=rd;if(window.__niT!=null)b.ct=window.__niT;const t=b.ct;R.inv=Math.max(R.inv||0,.5);
 if(t<q.QU){/* 0 QUIETE: la neve si ferma a mezz'aria */const u=t/q.QU;CIN.k=ss(Math.min(1,t/.8));CIN.lk=.55*CIN.k;AR.mk=Math.max(0,1-t/.8);
  CIN.p.set(R.x*.4,2,7.4);CIN.l.set(R.x*.15,1.7,-14);CIN.f=56;
  if(u<.6&&Math.random()<rd*(SV.fx?110:55))SG.add({x:R.x+rnd(-6,6),y:rnd(.6,6.5),z:rnd(-20,4),vx:rnd(-.4,.4),vy:rnd(-1.6,-.7),vz:rnd(-.2,.2),drag:2.4,life:rnd(2.6,4),s0:rnd(.04,.08),s1:rnd(.03,.06),c:CC(0xeaf6ff),k:.8,scroll:0});
  if(u>.5&&once('fz'))SND.ar('niFreeze',0)}
 else if(t<q.RI){/* 1 IL RICHIAMO: vortice di neve verso il centro dell'arena */const u=(t-q.QU)/(q.RI-q.QU),g=ss(u);
  if(once('ri'))SND.ar('niCall',0,q.RI-q.QU+.5);
  const n=rd*(45+150*u)*(SV.fx?1:.5);for(let i=0;i<n||Math.random()<n-i;i++){if(i>=n)break;const a=rnd(0,6.28),rr=lerp(7.5,2.4,u)*rnd(.55,1),y=CY+rnd(-3,3)*(1-u*.6),x=Math.cos(a)*rr,z=-16+Math.sin(a)*rr*.8,L=rnd(.45,.75);
   SG.add({x,y,z,vx:-x/L*.9-Math.sin(a)*rr*1.6,vy:(CY-y)/L*.9,vz:(-16-z)/L*.9+Math.cos(a)*rr*1.3,life:L,s0:rnd(.09,.17),s1:.03,c:CC(Math.random()<.72?0xdff6ff:col),k:1,scroll:0})}
  b.gT=(b.gT||0)-rd;if(b.gT<=0){b.gT=.06;SG.add({x:0,y:CY,z:-16,life:.14,s0:.2+u*1.1,s1:.15+u*.9,c:CC(0xdff6ff),k:.4+u*.45,scroll:0})}
  CIN.k=1;CIN.lk=.5;CIN.p.set(lerp(R.x*.4,-2.4,g),lerp(2,6.2,g),lerp(7.4,3.2,g));CIN.l.set(lerp(R.x*.15,0,g),lerp(1.7,CY,g),lerp(-14,-16,g));CIN.f=lerp(56,50,g)}
 else if(t<q.CR){/* 2 CRISTALLIZZAZIONE */const u=(t-q.RI)/(q.CR-q.RI);
  if(once('cr')){CIN.cut=1;b.ivis=1;b.ich=.02;flashScreen('#dff6ff',.3,.25);SND.ar('niForm',0);SND.ar('niBase',0)}
  b.ibase=E.outB(Math.min(1,(t-q.RI)/.45));b.ispin=lerp(.9,.35,u);
  let n=0;for(const a of b.pa)if(t>=a.t0+a.d)n++;while(b.lockN<n){SND.ar('niShard',0,b.lockN);b.lockN++;SG.add({x:rnd(-.3,.3),y:CY+rnd(-.8,.8),z:-15.6,life:.22,s0:.9,s1:.2,c:CC(0xffffff),k:1,scroll:0});trauma=Math.max(trauma,.04)}
  if(t>b.tc){if(once('crown')){SND.ar('niCrown',0);fx.ring(0,.06,-16,0xdff6ff,6,.6)}b.iorb=E.outB(Math.min(1,(t-b.tc)/.42))}
  if(Math.random()<rd*30)SG.add({x:rnd(-2,2),y:CY+rnd(-2,2),z:-16+rnd(-1.5,1.5),vy:.3,life:.5,s0:.06,s1:0,c:CC(0xdff6ff),k:.9,scroll:0});
  const ang=lerp(-.6,-.14,ss(u)),rr=lerp(14,12.8,u);CIN.k=1;CIN.lk=1;CIN.p.set(Math.sin(ang)*rr,lerp(4.8,4.3,u),-16+Math.cos(ang)*rr);CIN.l.set(0,CY+.2,-16);CIN.f=46}
 else if(t<q.SI){/* 3 SILENZIO: il cristallo chiuso e spento; un battito di luce */const u=(t-q.CR)/(q.SI-q.CR);
  if(once('si')){CIN.cut=1;AR.mk=0;b.ivis=1;b.ibase=1;b.iorb=1;b.lockN=12}
  b.ispin=damp(b.ispin,.12,3,rd);const hb=q.CR+(q.SI-q.CR)*.45,pk=t>hb?Math.exp(-(t-hb)*6):0;if(t>hb&&once('hb'))SND.ar('niPulse',0);b.ich=.03+pk*.75;b.icore=pk*.5;
  CIN.k=1;CIN.lk=1;CIN.p.set(0,lerp(3.6,3.8,u),lerp(-4.4,-5.3,u));CIN.l.set(0,CY+.1,-16);CIN.f=44}
 else if(t<q.AP){/* 4 L'APERTURA: il loto si apre, il nucleo si accende */const u=(t-q.SI)/(q.AP-q.SI),g=ss(u);
  if(once('ap')){SND.ar('niOpen',0);flashScreen(imp?'#5a0008':'#dff6ff',.45,.4);shake(.45);fovKick=6;trauma=Math.max(trauma,.45);HAPT.play([40,30,60]);
   fx.ring(0,.06,-16,0xdff6ff,9,.9);fx.ring(0,.06,-16,col,13,1.2);for(let i=0;i<(SV.fx?56:28);i++){const a=rnd(0,6.28),v=rnd(4,10),el=rnd(-.6,.6);SG.add({x:0,y:CY,z:-16,vx:Math.cos(a)*v,vy:el*v,vz:Math.sin(a)*v*.7,drag:1.4,life:rnd(.7,1.3),s0:rnd(.08,.16),s1:0,c:CC(Math.random()<.6?0xdff6ff:col),k:1.1,scroll:0})}}
  b.iop=ss(Math.min(1,u/.55));b.icore=Math.min(1,u*2.5);b.ich=.05+.85*Math.min(1,u*2);b.ispin=lerp(.12,2.2,g);
  if(Math.random()<rd*36){const a=rnd(0,6.28);SG.add({x:Math.cos(a)*.6,y:CY+rnd(-.4,.4),z:-16+Math.sin(a)*.6,vx:Math.cos(a)*3,vy:rnd(-1,1),vz:Math.sin(a)*2,drag:1,life:.7,s0:.1,s1:0,c:CC(0xdff6ff),k:1,scroll:0})}
  CIN.k=1;CIN.lk=.8;CIN.p.set(lerp(0,2.6,g),lerp(3.8,.9,g),lerp(-5.3,-3.6,g));CIN.l.set(0,lerp(CY+.1,CY+1.1,g),-16);CIN.f=lerp(44,58,g);trauma=Math.max(trauma,.04*(1-u))}
 else{/* 5 IL CANTO: si richiude, onda di gelo, si torna a giocare */const u=(t-q.AP)/(q.CA-q.AP);
  if(once('ca')){SND.ar('niHymn',0);SND.ar('bossRoar',0);shake(.4);fovKick=4;HAPT.play([30,20,60]);fx.ring(0,.06,-15,0xffffff,14,1);fx.ring(0,.06,-15,col,10,.8);flashScreen('#eaf6ff',.25,.3);
   for(let i=0;i<(SV.fx?26:13);i++)fx.smoke(rnd(-4.2,4.2),.3,-14+rnd(-1,1),0xeaf6ff,1,1.2,{vx:rnd(-1,1),vy:rnd(.3,1),vz:rnd(9,14),drag:1.6,life:1,scroll:0})}
  b.iop=1-ss(Math.max(0,(u-.3)/.6));b.ispin=damp(b.ispin,.45,2,rd);b.ich=.04+b.iop*.8;b.icore=.25+.95*b.iop;AR.mk=Math.min(1,Math.max(0,u-.1)*1.8);
  CIN.k=1-ss(Math.min(1,Math.max(0,u-.2)/.8));CIN.lk=CIN.k*.55;
  if(u>.55&&once('band'))cinOn(false);
  if(t>=q.CA)niIntroEnd(e)}
 return 0}
function niIntroEnd(e){const b=e.bs,r=e.r;b.st='idle';e.inv=false;b.ivis=1;e.m.visible=true;for(const q of r.pet)q.p.scale.setScalar(1);r.orb.scale.setScalar(1);r.base.scale.setScalar(1);r.op=0;b.pa=null;
 CIN.k=0;CIN.lk=0;AR.cin=0;AR.mk=null;window.removeEventListener('pointerdown',niTap);cinOn(false);bhArm(.1);b.cd=bhDur(b.imp)+.3;SV.niN=(SV.niN||0)+1;save();b.iq=null;
 if(b.vt)setTimeout(()=>{if(AR.boss===e)toast(b.mods.map(m=>bsModName(m)+': '+bsModText(m)).join(' · '),'warn')},900)}
/* IL RITO DELLA PALUDE — ingresso della Strangoliana (Viridia), senza testo. Tono rituale, tribale; orologio proprio b.ct in tempo reale.
   0 LA GIUNGLA TACE: bande, la musica si spegne; dagli alberi si alzano in volo gli uccelli, gridano e spariscono, poi silenzio. Camera bassa dietro il rover.
   1 I TAMBURI: stacco su un campo alto. Tamburi rituali sempre piu' in fretta: a ogni colpo una frusta di liana sfonda la palude e si drizza verso il cielo.
   2 LA DANZA: stacco basso tra le liane, che ondeggiano tutte insieme come in una danza; la palude ribolle, un sonaglio di semi.
   3 L'EMERSIONE: il mantello di foglie sale dall'acqua grondando, con un richiamo di conchiglia; la camera alza lo sguardo.
   4 L'OCCHIO: carrello sull'occhio chiuso, le palpebre di foglia si aprono sulla fessura gialla, fischio della morte.
   5 IL GRIDO: il mantello si gonfia, il sifone sputa spore, le liane si abbattono sulla palude una dopo l'altra, onda d'acqua; la musica rientra, si torna a giocare.
   Completo la prima volta (SV.vrN) e nelle Ascese; breve negli altri giri (un tocco salta all'emersione). */
const VRQ={full:{GT:1.6,TA:4.3,AT:5.3,EM:6.7,OC:7.9,GR:9.3},short:{GT:.45,TA:1.75,AT:2.05,EM:3.0,OC:3.55,GR:4.85}};
const VRV=new THREE.Vector3(),VRO=[0,4,2,6,1,5,3,7],VRD=6.2;
function vrTap(){const e=AR.boss;if(!e||!e.bs||e.bs.st!=='enter'||!e.bs.iq||e.bs.iq.full||bsNoSkip()||e.bs.pl!==2)return;const b=e.bs;if(b.ct<b.iq.AT-.05){b.ct=b.iq.AT+.01;b.skip=1}}
function vrIntroStart(e){const b=e.bs,full=!SV.vrN||!!b.imp,q=Object.assign({full,s:{}},full?VRQ.full:VRQ.short);
 b.iq=q;b.ct=0;b.ivis=0;b.ibow=0;b.idep=4.6;b.ilid=0;b.iinf=0;b.iup=1;b.skip=0;b.beatN=0;
 /* colpi di tamburo che accelerano: a ogni colpo sale una liana */const n=8,T0=q.GT+(q.full?.25:.1),T1=q.TA-(q.full?.35:.15);b.tb=[];let w=0;for(let i=0;i<n;i++)w+=1/(1+i*.22);let acc=T0;for(let i=0;i<n;i++){b.tb.push(acc);acc+=(T1-T0)/w/(1+i*.22)}
 b.ta=[];VRO.forEach((k,i)=>{b.ta[k]={t0:b.tb[i],d:q.full?.42:.3,sl:q.OC+(q.full?.3:.15)+i*(q.full?.075:.05)}});
 e.z=-16;e.x=e.bx=0;ui('bossH').hidden=true;CIN.k=0;CIN.lk=0;cinOn(true);AR.cin=1;AR.mk=1;esClear();R.inv=Math.max(R.inv||0,1);
 if(!full)window.addEventListener('pointerdown',vrTap)}
function vrIntro(e,dt){const b=e.bs,q=b.iq,s=q.s,once=k=>!s[k]&&(s[k]=1),ss=u=>u<=0?0:u>=1?1:u*u*(3-2*u),r=e.r,imp=!!b.imp;
 const rd=dt/Math.max(.05,timeScale*(timeScale===1?runSpeed:1));b.ct+=rd;if(window.__vrT!=null)b.ct=window.__vrT;const t=b.ct;R.inv=Math.max(R.inv||0,.5);
 const sap=imp?0x8a0010:0xd8ff3c,mud=0x2a4a14;
 /* colpi di tamburo: una liana sfonda la palude */while(b.beatN<8&&t>=b.tb[b.beatN]){const i=b.beatN++;b.ivis=1;SND.ar('vrDrum',0,i);trauma=Math.max(trauma,.1+i*.025);
  const k=VRO[i],a=r.ten[k].a,x=Math.sin(a)*1.5,z=-16+Math.cos(a)*1.45;fx.smoke(x,.2,z,0x3a5a1a,6,.9,{vy:rnd(1.5,3.5),life:.8,scroll:0});
  for(let j=0;j<(SV.fx?14:7);j++)SG.add({x:x+rnd(-.4,.4),y:.3,z:z+rnd(-.4,.4),vx:rnd(-2,2),vy:rnd(4,8),vz:rnd(-2,2),g:-16,life:rnd(.5,.8),s0:rnd(.05,.1),s1:0,c:CC(Math.random()<.5?sap:0x9fe060),k:.9,scroll:0});fx.ring(x,.05,z,0x9fe060,1.6,.5)}
 if(t<q.GT){/* 0 LA GIUNGLA TACE */const u=t/q.GT;CIN.k=ss(Math.min(1,t/.8));CIN.lk=.55*CIN.k;AR.mk=Math.max(0,1-t/.7);
  CIN.p.set(R.x*.4,1.9,7.4);CIN.l.set(R.x*.15,2.6,-14);CIN.f=58;
  if(t>.2&&once('birds')){SND.ar('vrHush',0);for(let i=0;i<(SV.fx?44:22);i++){const sd=Math.random()<.5?-1:1;fx.debris(sd*rnd(3.4,6),rnd(2.4,5),rnd(-30,-9),[0x6a8a2a,0x9fe060,0x3c9a2a],1,3,.17,{g:-3.5,vx:sd*rnd(1,3),vr:rnd(-20,20),life:rnd(1.4,2),bounce:0,scroll:0,sq:[1.8,.25,.7]})}
   for(let i=0;i<(SV.fx?60:30);i++){const sd=Math.random()<.5?-1:1;SG.add({x:sd*rnd(3.2,6),y:rnd(1,4.5),z:rnd(-30,-8),vx:sd*rnd(1.5,4),vy:rnd(.8,2.6),vz:rnd(-1.5,1.5),drag:.4,life:rnd(1.2,2),s0:rnd(.1,.17),s1:0,c:CC(Math.random()<.7?0xd8ff3c:0xff3cac),k:1,scroll:0})}}}
 else if(t<q.TA){/* 1 I TAMBURI: campo alto sull'arena, le liane sfondano la palude a tempo */const u=(t-q.GT)/(q.TA-q.GT);
  if(once('ta')){CIN.cut=1;AR.mk=0}
  CIN.k=1;CIN.lk=.6;CIN.p.set(lerp(-3.2,-1.6,u),lerp(7.6,6.6,u),lerp(2,-.2,u));CIN.l.set(0,lerp(.8,1.6,u),-16);CIN.f=54}
 else if(t<q.AT){/* 2 LA DANZA: stacco basso tra le liane */const u=(t-q.TA)/(q.AT-q.TA);
  if(once('at')){CIN.cut=1;SND.ar('vrBubble',0);SND.ar('vrRattle',0);b.ivis=1;b.beatN=8}
  if(Math.random()<rd*18)SG.add({x:rnd(-1.6,1.6),y:.15,z:-16+rnd(-1.4,1.4),vy:rnd(.4,1),life:.4,s0:.08,s1:.14,c:CC(0x6a8a2a),k:.35,scroll:0});
  CIN.k=1;CIN.lk=1;CIN.p.set(lerp(2.6,1.9,u),lerp(1.1,.85,u),lerp(-5.8,-7.4,u));CIN.l.set(0,1.3,-16);CIN.f=52}
 else if(t<q.EM){/* 3 L'EMERSIONE: il mantello sale grondando */const u=(t-q.AT)/(q.EM-q.AT),g=ss(u);
  if(once('em')){SND.ar('vrRise',0,q.EM-q.AT);trauma=Math.max(trauma,.25);b.ivis=1;b.beatN=8}
  b.idep=4.6*(1-(u<.35?u*.25/.35:.25+.75*E.outB(Math.min(1,(u-.35)/.65))));
  if(Math.random()<rd*40){r.mant.getWorldPosition(VRV);const a=rnd(0,6.28);SG.add({x:Math.cos(a)*1.7,y:Math.max(.3,VRV.y+rnd(.5,3)),z:-16+Math.sin(a)*1.6,vx:Math.cos(a)*.6,vy:-rnd(1,3),vz:Math.sin(a)*.5,g:-10,life:.6,s0:.07,s1:0,c:CC(0x9fe060),k:.8,scroll:0})}
  if(Math.random()<rd*14)fx.smoke(rnd(-2,2),.2,-16+rnd(-1.5,1.5),0x3a5a1a,1,1,{vy:rnd(1,2),life:.7,scroll:0});
  CIN.k=1;CIN.lk=.85;CIN.p.set(lerp(1.9,2.4,g),lerp(.85,1.05,g),lerp(-7.4,-5.2,g));CIN.l.set(0,lerp(1.3,3.3,g),-16);CIN.f=lerp(52,58,g)}
 else if(t<q.OC){/* 4 L'OCCHIO: le palpebre di foglia si aprono */const u=(t-q.EM)/(q.OC-q.EM),g=ss(u);
  if(once('oc')){SND.ar('vrEye',0);b.idep=0;b.cp=CIN.p.clone();b.cl=CIN.l.clone()}
  b.idep=0;b.ibow=ss(Math.min(1,u/.4));b.ilid=ss(Math.max(0,(u-.3)/.55));if(u>.08&&once('bow'))SND.ar('vrBow',0);r.eye.getWorldPosition(VRV);
  CIN.k=1;CIN.lk=.7;CIN.p.set(lerp(b.cp.x,VRV.x+.3,g),lerp(b.cp.y,VRV.y+.1,g),lerp(b.cp.z,VRV.z+6.2,g));CIN.l.set(lerp(b.cl.x,VRV.x,g),lerp(b.cl.y,VRV.y-.15,g),lerp(b.cl.z,VRV.z,g));CIN.f=lerp(58,40,g);trauma=Math.max(trauma,.03)}
 else{/* 5 IL GRIDO: si gonfia, spore, le liane si abbattono, onda d'acqua */const u=(t-q.OC)/(q.GR-q.OC);
  if(once('gr')){SND.ar('vrScream',0);SND.ar('bossRoar',0);shake(.5);fovKick=5;HAPT.play([40,20,70])}
  b.idep=0;b.ilid=1;b.iinf=Math.sin(Math.min(1,u/.55)*Math.PI);
  if(u<.5&&Math.random()<rd*60){r.siph.getWorldPosition(VRV);SG.add({x:VRV.x,y:VRV.y,z:VRV.z,vx:rnd(.5,2.5),vy:rnd(5,9),vz:rnd(-1,1.5),g:-7,drag:.6,life:rnd(.9,1.4),s0:rnd(.08,.16),s1:.04,c:CC(Math.random()<.6?0xff3cac:sap),k:1,scroll:0})}
  for(let i=0;i<8;i++){const k=VRO[i],a=b.ta[k];if(t>=a.sl+.16&&!a.hit){a.hit=1;const an=r.ten[k].a,x=Math.sin(an)*4.6,z=-16+Math.cos(an)*4.4;fx.ring(x,.05,z,0x9fe060,2.2,.5);fx.smoke(x,.2,z,0x3a5a1a,4,1,{vy:rnd(1,2.5),life:.7,scroll:0});trauma=Math.max(trauma,.18)}}
  if(once('wave'))setTimeout(()=>{if(AR.boss===e){fx.ring(0,.06,-15,0x9fe060,14,1);for(let i=0;i<(SV.fx?24:12);i++)fx.smoke(rnd(-4.2,4.2),.3,-13+rnd(-1,1),0x3a5a1a,1,1.3,{vx:rnd(-1,1),vy:rnd(.3,1.2),vz:rnd(9,14),drag:1.6,life:1,scroll:0})}},420);
  AR.mk=Math.min(1,Math.max(0,u-.15)*1.8);
  if(u<.3){r.eye.getWorldPosition(VRV);CIN.p.z+=rd*4}
  CIN.k=1-ss(Math.min(1,Math.max(0,u-.25)/.75));CIN.lk=CIN.k*.55;
  if(u>.55&&once('band'))cinOn(false);
  if(t>=q.GR)vrIntroEnd(e)}
 return 0}
function vrIntroEnd(e){const b=e.bs,r=e.r;b.st='idle';e.inv=false;b.ivis=1;e.m.visible=true;r.mant.position.y=1.15;r.mant.scale.setScalar(1);for(const tn of r.ten)tn.segs[0].parent.position.y=.3;b.ta=null;
 CIN.k=0;CIN.lk=0;AR.cin=0;AR.mk=null;window.removeEventListener('pointerdown',vrTap);cinOn(false);bhArm(.1);b.cd=bhDur(b.imp)+.3;SV.vrN=(SV.vrN||0)+1;save();b.iq=null;
 if(b.vt)setTimeout(()=>{if(AR.boss===e)toast(b.mods.map(m=>bsModName(m)+': '+bsModText(m)).join(' · '),'warn')},900)}
/* LA CARCASSA — ingresso del Drago Scuoiato (Pyros), senza testo. Horror: attese lunghe, scatti improvvisi, movimenti a passo uno; niente voci ne' cori.
   0 IL POZZO: bande, la musica si spegne; davanti al rover si apre il pozzo di lava che ribolle. Camera bassa dietro il rover.
   1 IL BATTITO: stacco a filo della lava. Un cuore batte sotto la superficie (lub-dub), ogni battito accende il pozzo e fa sobbalzare il suolo; tra un battito e l'altro silenzio.
   2 LA MANO: dopo il terzo battito, una pausa... e un braccio da ragno sfonda la lava; poco dopo il secondo; si abbattono sul bordo.
   3 LA RISALITA: inquadratura larga e ferma. La carcassa si tira fuori a strappi (passo uno), testa che penzola, lava che gocciola dalle ossa.
   4 GLI OCCHI: immobile. Gli occhi del collo si aprono uno alla volta, fuori tempo; poi la testa scatta verso la camera e si piega di lato.
   5 L'URLO: la mandibola si divide e scopre il volto pallido, le costole si aprono sul cuore, le ali si spiegano; onda di braci, la musica rientra, si torna a giocare.
   Completo la prima volta (SV.dsN) e nelle Ascese; breve negli altri giri (un tocco salta alla risalita). */
const DSQ={full:{PO:1.5,BT:3.75,MA:5.15,RS:6.95,VO:8.45,UR:10},short:{PO:.45,BT:1.25,MA:1.85,RS:3.05,VO:3.75,UR:5.3}};
const DSV=new THREE.Vector3(),DSD=2.7;let DSL=null;/* lava del pozzo durante l'ingresso: un disco luminoso, costruito una volta */
function dsLava(v,k){if(!DSL){DSL=new THREE.Mesh(GEO.cyl6,new THREE.MeshBasicMaterial({color:0xff6a00,fog:false}));DSL.scale.set(5.8,.02,5.8);DSL.position.set(0,.2,-16);scene.add(DSL)}DSL.visible=v;if(v){DSL.material.color.setHex(AR.boss&&AR.boss.bs&&AR.boss.bs.imp?0x8a0010:0xff6a00).multiplyScalar(k);}}
function dsTap(){const e=AR.boss;if(!e||!e.bs||e.bs.st!=='enter'||!e.bs.iq||e.bs.iq.full||bsNoSkip()||e.bs.pl!==3)return;const b=e.bs;if(b.ct<b.iq.RS-.05){b.ct=b.iq.RS+.01;b.skip=1}}
function dsIntroStart(e){const b=e.bs,full=!SV.dsN||!!b.imp,q=Object.assign({full,s:{}},full?DSQ.full:DSQ.short);
 b.iq=q;b.ct=0;b.ipit=.001;b.idep=DSD;b.iar=[0,0];b.ihang=1;b.ihx=0;b.itz=0;b.ijaw=0;b.irib=0;b.iwg=1;b.ihb=0;b.eyN=0;b.skip=0;b.pullN=0;
 b.bt=q.full?[q.PO+.45,q.PO+1.25,q.PO+1.85]:[q.PO+.25];b.btN=0;
 e.z=-16;e.x=e.bx=0;ui('bossH').hidden=true;CIN.k=0;CIN.lk=0;cinOn(true);AR.cin=1;AR.mk=1;esClear();R.inv=Math.max(R.inv||0,1);
 if(!full)window.addEventListener('pointerdown',dsTap)}
function dsIntro(e,dt){const b=e.bs,q=b.iq,s=q.s,once=k=>!s[k]&&(s[k]=1),ss=u=>u<=0?0:u>=1?1:u*u*(3-2*u),r=e.r,imp=!!b.imp,lava=imp?0x8a0010:0xff6a00,emb=imp?0xb0001a:0xff9a2f;
 const rd=dt/Math.max(.05,timeScale*(timeScale===1?runSpeed:1));b.ct+=rd;if(window.__dsT!=null)b.ct=window.__dsT;const t=b.ct;R.inv=Math.max(R.inv||0,.5);
 b.ihb=Math.max(0,b.ihb-rd*3.5);dsLava(b.ipit>.05&&t<q.VO,(1+b.ihb*1.2)*Math.min(1,b.ipit)*(t<q.RS?1:Math.max(.25,1-(t-q.RS)/(q.VO-q.RS))));if(DSL&&DSL.visible)DSL.scale.set(5*b.ipit,.02,5*b.ipit);
 /* battiti del cuore sotto la lava */while(b.btN<b.bt.length&&t>=b.bt[b.btN]){const i=b.btN++;SND.ar('dsBeat',0,i);b.ihb=1;trauma=Math.max(trauma,.14+i*.06);HAPT.play([30,90,20]);
  fx.ring(0,.08,-16,lava,4+i*1.2,.5);fx.flash(0,.5,-16,lava,3+i,.3);for(let j=0;j<(SV.fx?18:9);j++)SG.add({x:rnd(-2,2),y:.2,z:-16+rnd(-1.6,1.6),vx:rnd(-1,1),vy:rnd(3,7),vz:rnd(-1,1),g:-12,life:rnd(.5,.9),s0:rnd(.05,.1),s1:0,c:CC(emb),k:1,scroll:0})}
 if(Math.random()<rd*(t<q.RS?10:4)&&b.ipit>.5)SG.add({x:rnd(-1.8,1.8),y:.12,z:-16+rnd(-1.5,1.5),vy:rnd(.3,.8),life:.4,s0:.1,s1:.25,c:CC(lava),k:.5,scroll:0});
 if(t<q.PO){/* 0 IL POZZO */const u=t/q.PO;CIN.k=ss(Math.min(1,t/.8));CIN.lk=.55*CIN.k;AR.mk=Math.max(0,1-t/.7);
  CIN.p.set(R.x*.4,1.9,7.4);CIN.l.set(R.x*.15,.9,-14);CIN.f=56;
  const o=Math.min(1,Math.max(0,(t-.2)/.5));b.ipit=Math.max(.001,E.outB(o));if(t>.2&&once('pit')){SND.ar('dsBoil',0,q.UR);fx.flash(0,.4,-16,lava,4,.3);fx.smoke(0,.3,-16,0x2a1a17,8,1.2,{vy:rnd(1,2.5),life:1,scroll:0});trauma=Math.max(trauma,.2)}}
 else if(t<q.BT){/* 1 IL BATTITO: a filo della lava */const u=(t-q.PO)/(q.BT-q.PO);
  if(once('bt')){CIN.cut=1;AR.mk=0;b.ipit=1}
  CIN.k=1;CIN.lk=1;CIN.p.set(lerp(-.8,-.5,u),lerp(5,4.5,u),lerp(-10.6,-11.3,u));CIN.l.set(0,0,-16.1);CIN.f=50}
 else if(t<q.MA){/* 2 LA MANO: pausa, poi i bracci sfondano la lava e si abbattono sul bordo */const u=t-q.BT,f=q.full,A0=f?.38:.05,A1=f?.78:.05,SL=f?1.15:.4;
  b.ipit=1;for(const[i,ta]of[[0,A0],[1,A1]]){if(u>=ta&&once('ar'+i)){SND.ar('dsBurst',0);flashScreen(imp?'#5a0008':'#ff7a2a',.18,.15);trauma=Math.max(trauma,.55);HAPT.play([60,20,30]);
    const x=(i?1:-1)*1.5;fx.smoke(x,.3,-15.2,0x2a1a17,6,1,{vy:rnd(1.5,3),life:.8,scroll:0});for(let j=0;j<(SV.fx?24:12);j++)SG.add({x:x+rnd(-.4,.4),y:.3,z:-15.2+rnd(-.4,.4),vx:rnd(-2,2),vy:rnd(5,10),vz:rnd(-1,2),g:-16,life:rnd(.6,1),s0:rnd(.06,.12),s1:0,c:CC(Math.random()<.6?lava:emb),k:1,scroll:0})}
   const v=(u-ta)/.14;b.iar[i]=u<ta?0:v<1?-2.2*E.outB(v):-2.2+Math.sin(t*30+i)*.04}
  if(u>=SL){const v=Math.min(1,(u-SL)/.12);for(let i=0;i<2;i++)b.iar[i]=lerp(-2.2,-.85,v*v);if(once('slam')){SND.ar('dsSlam',0);trauma=Math.max(trauma,.45);shake(.4);HAPT.play([50,30,40]);for(const x of[-1,1])fx.debris(x*2.3,.3,-14.6,[0x8a7a68,0x2a1a17,0x4a3a3a],8,3,.1,{scroll:0})}}
  /* inquadratura: il primo braccio esce davanti alla camera, il secondo arriva alle spalle (panoramica a schiaffo), poi campo largo frontale sull'abbattuta */
  const wp=ss(Math.min(1,Math.max(0,(u-A1)/.16))),bk=ss(Math.min(1,Math.max(0,(u-SL+.05)/.3)));CIN.k=1;CIN.lk=1;
  CIN.p.set(lerp(lerp(-.6,.6,wp),0,bk),lerp(.9,1.9,bk),lerp(-9.6,-5.6,bk));CIN.l.set(lerp(lerp(-3.3,3.3,wp),0,bk),lerp(1.1,1,bk),lerp(-14.8,-15.6,bk));CIN.f=lerp(52,60,bk)}
 else if(t<q.RS){/* 3 LA RISALITA: a strappi, inquadratura larga e ferma */const u=t-q.MA,f=q.full,N=f?4:2,step=f?.42:.5;
  if(once('rs')){CIN.cut=1;b.pullN=0}
  const k=Math.min(N,Math.floor(u/step)),fr=Math.min(1,(u-k*step)/.16),done=(k+(k<N?E.outB(fr):0))/N;
  if(k>b.pullN-1&&k<N&&once('pl'+k)){SND.ar('dsPull',0,k);trauma=Math.max(trauma,.22);b.pullN=k+1}
  b.idep=DSD*(1-Math.min(1,done));b.ihang=1;b.iwg=1-.6*Math.min(1,done);for(let i=0;i<2;i++)b.iar[i]=-.85*(b.idep/DSD)+Math.sin(t*40+i*2)*.03*(fr<1?1:0);
  if(Math.random()<rd*30){r.tor.getWorldPosition(DSV);SG.add({x:rnd(-1.6,1.6),y:Math.max(.3,DSV.y+rnd(1,4)),z:-16+rnd(-.8,1.2),vy:-rnd(.5,2),g:-9,life:.7,s0:.08,s1:0,c:CC(lava),k:1,scroll:0})}
  CIN.k=1;CIN.lk=1;CIN.p.set(2.2,1.5,-5.4);CIN.l.set(0,1.9,-16);CIN.f=60}
 else if(t<q.VO){/* 4 GLI OCCHI: immobile, gli occhi si aprono fuori tempo, poi la testa scatta */const u=t-q.RS,f=q.full,E5=f?[.2,.36,.43,.74,.83]:[.05,.1,.15,.2,.25],SN=f?1.08:.38;
  if(once('vo')){b.idep=0;b.iar[0]=b.iar[1]=0;b.iwg=.4;b.cp=CIN.p.clone();b.cl=CIN.l.clone();AR.mk=0}
  let n=0;for(const x of E5)if(u>=x)n++;if(n>b.eyN){b.eyN=n;SND.ar('dsEye',0,n)}
  if(u>=SN){if(once('snap')){SND.ar('dsSnap',0);trauma=Math.max(trauma,.3);HAPT.play([25])}b.ihang=0;b.ihx=.06;b.itz=.42}else b.ihang=1;
  r.head.getWorldPosition(DSV);const g=ss(Math.min(1,u/(q.VO-q.RS)));
  CIN.k=1;CIN.lk=1;CIN.p.set(lerp(b.cp.x,DSV.x+.9,g),lerp(b.cp.y,DSV.y-.35,g),lerp(b.cp.z,DSV.z+4.6,g));CIN.l.set(lerp(b.cl.x,DSV.x,g),lerp(b.cl.y,DSV.y,g),lerp(b.cl.z,DSV.z,g));CIN.f=lerp(54,42,g)}
 else{/* 5 L'URLO */const u=(t-q.VO)/(q.UR-q.VO);
  if(once('ur')){SND.ar('dsScream',0);SND.ar('bossRoar',0);shake(.6);fovKick=6;HAPT.play([50,20,80]);flashScreen(imp?'#5a0008':'#ff7a2a',.3,.3);fx.ring(0,.08,-15,lava,12,.9);fx.ring(0,.08,-15,emb,16,1.2);
   for(let i=0;i<(SV.fx?60:30);i++){const a=rnd(-.4,3.54),v=rnd(5,12);SG.add({x:0,y:2.5,z:-15,vx:Math.cos(a)*v,vy:rnd(1,6),vz:Math.abs(Math.sin(a))*v*.8+2,g:-8,drag:.8,life:rnd(.8,1.4),s0:rnd(.06,.13),s1:0,c:CC(Math.random()<.6?emb:lava),k:1,scroll:0})}}
  b.ijaw=Math.min(1,u/.15)*(u<.7?1:1-(u-.7)/.3*.85);b.irib=Math.min(1,u/.2)*(u<.6?1:Math.max(0,1-(u-.6)/.4));b.iwg=-.35*Math.min(1,u/.2)*(u<.6?1:Math.max(0,1-(u-.6)/.4));b.ihb=Math.max(b.ihb,(Math.sin(t*22)>.4?1:0)*(1-u));b.itz=.42*(1-ss(u));
  AR.mk=Math.min(1,Math.max(0,u-.15)*1.8);CIN.p.z+=rd*(u<.3?5:0);
  CIN.k=1-ss(Math.min(1,Math.max(0,u-.25)/.75));CIN.lk=CIN.k*.55;
  if(u>.55&&once('band'))cinOn(false);
  if(t>=q.UR)dsIntroEnd(e)}
 return 0}
function dsIntroEnd(e){const b=e.bs,r=e.r;b.st='idle';dsLava(false);for(const sg of r.neck)sg.rotation.z=0;e.inv=false;r.tor.position.y=-.3;r.face.scale.setScalar(.01);b.iar=null;
 CIN.k=0;CIN.lk=0;AR.cin=0;AR.mk=null;window.removeEventListener('pointerdown',dsTap);cinOn(false);bhArm(.1);b.cd=bhDur(b.imp)+.3;SV.dsN=(SV.dsN||0)+1;save();b.iq=null;
 if(b.vt)setTimeout(()=>{if(AR.boss===e)toast(b.mods.map(m=>bsModName(m)+': '+bsModText(m)).join(' · '),'warn')},900)}
/* filamento che ricade: anello rosso di preavviso, poi una curva di luce dalla stella fino a terra (8 tratti SG disegnati in .22 s), croce di luce all'impatto */
function vfTick(dt){for(let i=VF.length-1;i>=0;i--){const f=VF[i];f.t+=dt;if(f.t<f.W-.24)continue;
  if(!f.S){const st=f.e&&!f.e.dead&&f.e.r.star;if(st){const w=st.matrixWorld.elements;f.S=[w[12],w[13],w[14]]}else f.S=[f.x,14,-30];f.C=[f.S[0]+f.sd*rnd(3,5.5),f.S[1]+rnd(2,3.5),lerp(f.S[2],f.z,.3)];SND.ar('vsFall',f.x)}
  const N=8,p=Math.min(1,(f.t-(f.W-.24))/.22),S=f.S,C=f.C,q=(u,k)=>(1-u)*(1-u)*S[k]+2*(1-u)*u*C[k]+u*u*(k===0?f.x:k===1?.25:f.z);
  while(f.si<N&&f.si<=p*N){const u0=f.si/N,u1=(f.si+1)/N,ax=q(u0,0),ay=q(u0,1),az=q(u0,2),bx=q(u1,0),by=q(u1,1),bz=q(u1,2);
   SG.beam(ax,ay,az,bx,by,bz,0xff5a1a,.55,.55,.9);SG.beam(ax,ay,az,bx,by,bz,0xffd2b0,.13,.5,1.15);
   if(f.si===3||f.si===5)SG.beam(bx,by,bz,bx+f.sd*rnd(.6,1.2),by-rnd(.8,1.4),bz,0xff7a3a,.25,.45,.8);f.si++}
  if(f.t>=f.W&&!f.hit){f.hit=1;SG.cross(f.x,.7,f.z,0x7fffd0,2.4,.18,.9,1.2);SG.cross(f.x,.9,f.z,0x7fffd0,1.2,.07,1.8,.7);eFlash(f.x,.4,f.z,0xff9a5a,2,.2);sgSpark(f.x,.4,f.z,0xffb08a,8,5);fx.ring(f.x,.06,f.z,0xffb08a,2.4,.4);
   if(!dying&&Math.abs(R.x-f.x)<.75&&Math.abs(f.z)<.95){if(hurt(f.dmg,false)>0)stApply('fuoco',1.6,{dps:f.dmg*.05})}}
  if(f.hit&&f.si>=N)VF.splice(i,1)}}
function vfClear(){VF.length=0}
/* costellazione: due catene a zigzag di stelle a terra attorno al rover, separate da un varco (sx); xc = punti dove le linee tagliano la riga del rover */
function vsCons(W){const pli=LANES.reduce((bi,v,i)=>Math.abs(v-R.x)<Math.abs(LANES[bi]-R.x)?i:bi,0);let si=clamp(pli+rint(-2,2),0,4);if(si===pli&&Math.random()<.7)si=clamp(pli+(Math.random()<.5?-1:1),0,4);
 const sx=LANES[si],pts=[],segs=[],xc=[];
 const chain=(x0,x1)=>{if(x1-x0<.3)return;const n=Math.max(2,Math.ceil((x1-x0)/.7)+1);let pv=null;for(let i=0;i<n;i++){const x=lerp(x0,x1,i/(n-1)),z=i%2?rnd(1.1,1.7):-rnd(2.6,4.4);pts.push([x,z]);
   if(pv){segs.push([pv[0],pv[1],x,z]);xc.push(pv[0]+(x-pv[0])*(-pv[1])/(z-pv[1]))}pv=[x,z]}};
 chain(-XMAX-.6,sx-1.15);chain(sx+1.15,XMAX+.6);return{pts,segs,xc,t:0,W,f:0,et:0}}
/* anelli rossi dei preavvisi di Vespera (chiamata da arRings) */
function vsRings(){for(const f of VF)if(!f.hit&&f.t>-.35){const u=clamp(f.t/f.W,0,1);ring(f.x,f.z,.85*(1.15-.15*u)*(1+.08*Math.sin(T*(10+12*u))),0xff2a2a);if(u>.55)ring(f.x,f.z,Math.max(.08,.6*u),0xff2a2a)}
 const e=AR.boss;if(!e||e.bs.pl!==4)return;const b=e.bs;
 if(b.atk==='hug'&&b.hw&&!b.hc&&b.hgX!=null){ring(b.hgX,0,.95*(1+.06*Math.sin(T*12)),0xff2a2a);ring(b.hgX,0,.55,0xff2a2a)}
 if(b.cs&&!b.cs.f)for(const x of b.cs.xc)ring(x,0,.5*(1+.1*Math.sin(T*14)),0xff2a2a)}
function bsBuild(t,g0,b,dk,mid,r,d){const pl=+t.slice(4),acc=GL(d.acc).clone(),g=new THREE.Group();g.scale.setScalar(1.45);g0.add(g);r.g=g;r.accM=acc;r.bM=b;bsExtras(pl,g,r);
 if(pl===0){
  /* Divoraferro: verme di ferraglia che esce dalla duna. r.wb radice (si inabissa con r.dv), r.segs anelli di lamiera a catena (onda),
     r.head testa con collare, r.cut trivella rotante (denti), r.roll rulli nella bocca, r.core magma in fondo alla gola, r.eyes sensori rossi */
  let sd=7;const rr=()=>(sd=(sd*16807)%2147483647)/2147483647,rust=[b,MS(0x5a2a12),MS(0x8a3a1a)],steel=MS(0x2b2f36),yel=MS(0xffe23a),sand=MS(0xa8622f);
  P('sph',sand,3.6,.7,3.2,0,-.05,-.6,g);for(let k=0;k<9;k++){const a=k*.7+.3,rd=1.5+rr()*.6;P('box',rust[k%3],.3+rr()*.4,.1,.25+rr()*.3,Math.cos(a)*rd,.12,Math.sin(a)*rd*.8-.6,g).rotation.set(rr()*.6,rr()*3,rr()*.6)}
  r.wb=new THREE.Group();g.add(r.wb);r.dv=0;r.segs=[];let par=r.wb;const N=6,L=.62;
  for(let k=0;k<N;k++){const sg=new THREE.Group();if(k){sg.position.y=L}else sg.position.set(0,-.35,-1.25);sg.userData.b0=k?.28:-.1;sg.rotation.x=sg.userData.b0;par.add(sg);
   const rad=1.02-k*.02;P('cyl',rust[k%3],rad*2,L*.78,rad*2,0,L*.42,0,sg);P('cyl',steel,rad*1.84,L*.26,rad*1.84,0,L*.9,0,sg);
   const rv=P('tor',steel,rad*2.04,rad*2.04,1.6,0,L*.06,0,sg);rv.rotation.x=Math.PI/2;if(k%2)P('cyl',yel,rad*2.03,.06,rad*2.03,0,L*.62,0,sg);
   for(let j=0;j<3;j++){const a=rr()*6.28;const pn=P('box',rust[(k+j)%3],.55+rr()*.35,L*.5,.08,Math.sin(a)*rad*1.02,L*.4,Math.cos(a)*rad*1.02,sg);pn.rotation.y=a}
   const fin=P('box',rust[(k+1)%3],.1,.5,.55,0,L*.5,-rad*1.05,sg);fin.rotation.x=-.5;
   if(k===2||k===4){P('cyl6',steel,.18,.6,.18,.45,L*.4,-rad*.9,sg).rotation.x=-.9;P('cyl6',GL(0xff6a00),.12,.06,.12,.45,L*.72,-rad*1.18,sg).rotation.x=-.9}
   r.segs.push(sg);par=sg}
  r.head=new THREE.Group();r.head.position.y=L;r.head.rotation.x=.25;par.add(r.head);
  P('cyl',b,2.5,.5,2.5,0,.25,0,r.head);P('cyl',steel,2.62,.12,2.62,0,.52,0,r.head);for(let k=0;k<8;k++){const a=k*Math.PI/4;P('box',k%2?yel:steel,.3,.14,.1,Math.cos(a)*1.3,.5,Math.sin(a)*1.3,r.head).rotation.y=-a}
  for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4,pi=P('cyl6',steel,.14,.9,.14,Math.cos(a)*1.15,-.1,Math.sin(a)*1.15,r.head);pi.rotation.set(Math.sin(a)*.25,0,-Math.cos(a)*.25);P('cyl6',yel,.18,.2,.18,Math.cos(a)*1.2,.25,Math.sin(a)*1.2,r.head)}
  r.eyes=[];for(const a of[.55,-.55,Math.PI-.55,Math.PI+.55])r.eyes.push(P('box',GL(0xff2a2a),.16,.08,.1,Math.sin(a)*1.22,.36,Math.cos(a)*1.22,r.head));
  P('cyl',MS(0x0a0605),1.9,.08,1.9,0,.58,0,r.head);r.core=P('sph',acc,.9,.3,.9,0,.42,0,r.head);
  r.roll=[-1,1].map(sd2=>{const c=P('cyl6',steel,.32,1.3,.32,sd2*.28,.5,0,r.head);c.rotation.z=Math.PI/2;return c});
  r.cut=new THREE.Group();r.cut.position.y=.62;r.head.add(r.cut);const tr=P('tor',steel,2.1,2.1,3,0,0,0,r.cut);tr.rotation.x=Math.PI/2;
  for(let k=0;k<3;k++){const sp=P('box',steel,1.9,.1,.16,0,.02,0,r.cut);sp.rotation.y=k*Math.PI/3}
  for(let k=0;k<12;k++){const a=k*Math.PI/6,t=P('cone',k%2?steel:MS(0x5a5f68),.2,.42,.2,Math.cos(a)*1.0,.14,Math.sin(a)*1.0,r.cut);t.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5);P('cone',GL(0xffb000),.08,.12,.08,Math.cos(a)*1.08,.36,Math.sin(a)*1.08,r.cut).rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5)}
  for(let k=0;k<6;k++){const a=k*Math.PI/3+.5;P('cone',steel,.14,.3,.14,Math.cos(a)*.5,.1,Math.sin(a)*.5,r.cut).rotation.set(Math.sin(a)*.8,0,-Math.cos(a)*.8)}}
 else if(pl===1){
  /* Serafino di Cristallo: bipiramide esagonale di ghiaccio sospesa, fatta di 12 petali (6 sopra, 6 sotto) che si aprono come un loto
     scoprendo le facce interne luminose e il nucleo. r.pet = [{p,s}] petali, r.op apertura 0..1, r.body corpo (gira), r.orb aureola di schegge,
     r.base schegge che girano a terra, r.coreH luce SG del nucleo (in SG.ext) */
  const H=1.6,R=1.25,c=Math.cos(Math.PI/6)*R,sn=Math.sin(Math.PI/6)*R;
  if(!GEO.serO){const T=[0,H,0],C=[0,0,0],P0=[c,0,-sn],P1=[c,0,sn],mk=(tris,low)=>{const a=[];for(const t of tris){const q=low?[t[0],t[2],t[1]]:t;for(const v of q)a.push(v[0],low&&v===T?-H:v[1],v[2])}
    const g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.Float32BufferAttribute(a,3));g2.computeVertexNormals();return g2};
   GEO.serO=mk([[T,P1,P0]],0);GEO.serOl=mk([[T,P1,P0]],1);GEO.serI=mk([[T,P0,C],[T,C,P1],[C,P0,P1]],0);GEO.serIl=mk([[T,P0,C],[T,C,P1],[C,P0,P1]],1)}
  r.body=new THREE.Group();r.body.position.y=2.6;g.add(r.body);r.op=0;r.spin=0;
  const pale=MS(0xe6f6ff),deep=MS(0x2f62c0),inn=GL(0x7a5cff);
  r.pet=[];for(let i=0;i<6;i++)for(const sd of[1,-1]){const pv=new THREE.Group();pv.rotation.y=i*Math.PI/3;r.body.add(pv);const p=new THREE.Group();pv.add(p);
   const om=sd>0?(i%2?pale:b):(i%2?b:deep),o=new THREE.Mesh(sd>0?GEO.serO:GEO.serOl,om),n2=new THREE.Mesh(sd>0?GEO.serI:GEO.serIl,inn);o.castShadow=true;p.add(o);p.add(n2);r.pet.push({p,s:sd})}
  r.core=P('ico',acc,.62,.62,.62,0,0,0,r.body);P('ico',GL(0xffffff),.3,.3,.3,0,0,0,r.body);
  for(const sd of[1,-1])P('oct',GL(0xdff6ff),.12,.5,.12,0,sd*(H+.35),0,r.body);
  r.orb=new THREE.Group();r.orb.position.y=H+.95;r.body.add(r.orb);P('tor',MS(0xdff6ff),2.1,2.1,1.2,0,0,0,r.orb).rotation.x=Math.PI/2;
  for(let k=0;k<8;k++){const a=k*Math.PI/4;P('oct',k%2?GL(0x9ff3ff):MS(0xe6f6ff),.16,.42,.16,Math.cos(a)*1.05,0,Math.sin(a)*1.05,r.orb)}
  r.base=new THREE.Group();r.base.position.y=.35;g.add(r.base);P('cyl6',ADDM(0x2a5a8a),3.2,.03,3.2,0,-.3,0,r.base);
  for(let k=0;k<6;k++){const a=k*Math.PI/3;P('oct',k%2?MS(0x9fd0f0):MS(0xe6f6ff),.3,.8,.3,Math.cos(a)*1.7,0,Math.sin(a)*1.7,r.base).rotation.z=.25}
  r.coreH=esHalo(r.body,0x9ff3ff,.6,1.9,1.9,1.9,0,0,0,0);r.coreH.userData.i=.05;delete r.body.userData.sgl;SG.ext.push(r.coreH)}
 else if(pl===2){
  /* Strangoliana: polpo vegetale nella palude. r.mant mantello a bulbo di foglie (respira, si gonfia), r.eye occhio a fessura con palpebre di foglia
     (r.lids), r.siph sifone, r.ten 8 fruste di liana (catene di 7 segmenti con foglie e ventose rosa), r.core occhio luminoso */
  const vine=MS(0x6a8a2a),vdk=MS(0x3a5a1a),leaf=M(0x3c9a2a),lf2=M(0x1f5a18),pink=MS(0xff3cac);
  P('cyl',M(0x2a4a14),5.4,.03,5.4,0,.015,0,g);P('cyl',MS(0x1a2a12),4.2,.04,4.2,0,.02,0,g);for(let k=0;k<6;k++){const a=k*1.05+.4;P('cyl',leaf,.7,.03,.7,Math.cos(a)*2.4,.04,Math.sin(a)*2.2,g)}
  r.mant=new THREE.Group();r.mant.position.y=1.15;g.add(r.mant);
  P('sph',b,2.3,2.5,2.2,0,1.1,-.15,r.mant);P('sph',vdk,2.4,1.1,2.3,0,.2,-.1,r.mant);
  for(let k=0;k<10;k++){const a=k*.628,y=.5+(k%2)*.75;const l=P('oct',k%3?leaf:lf2,.9,.08,1.7,Math.cos(a)*1.02,y,Math.sin(a)*.98,r.mant);l.rotation.set(0,-a+Math.PI/2,0);l.rotateX(-1.05)}
  for(let k=0;k<5;k++){const a=k*1.257;const l=P('oct',k%2?leaf:pink,.45,.06,1.1,Math.cos(a)*.35,2.35,Math.sin(a)*.35-.15,r.mant);l.rotation.set(0,-a+Math.PI/2,0);l.rotateX(-.5)}
  for(let k=0;k<4;k++){const a=k*1.57+.8;P('box',MS(0xff3cac),.05,1.3,.05,Math.cos(a)*1.13,1.3,Math.sin(a)*1.08-.15,r.mant).rotation.z=Math.cos(a)*.35}
  r.eye=new THREE.Group();r.eye.position.set(0,1.05,.95);r.mant.add(r.eye);P('sph',MS(0xb8c870),.95,.7,.5,0,0,0,r.eye);r.core=P('sph',MS(0xd8ff3c),.62,.5,.32,0,0,.1,r.eye);P('box',MS(0x0a0605),.5,.13,.1,0,0,.26,r.eye);P('sph',MS(0x0a0605),.12,.12,.08,0,0,.27,r.eye);
  r.lids=[1,-1].map(sd=>{const l=P('oct',lf2,1.15,.12,.75,0,sd*.3,.05,r.eye);l.rotation.x=sd*.2;return l});
  r.siph=P('cyl6',vdk,.32,.7,.32,.85,.75,.55,r.mant);r.siph.rotation.set(1.1,0,-.5);P('cyl6',pink,.22,.08,.22,1.03,.98,.82,r.mant).rotation.set(1.1,0,-.5);
  r.ten=[];for(let k=0;k<8;k++){const a=k*.785+.39,tg=new THREE.Group();tg.position.set(Math.sin(a)*1.05,.3,Math.cos(a)*1.0);tg.rotation.y=a;g.add(tg);let par=tg;const segs=[];
   for(let j=0;j<7;j++){const sg=new THREE.Group();sg.position.z=j?.56:0;sg.userData.b0=j?(j>4?-.38:.1):-.4;/* stese sulla palude, punta arricciata */sg.rotation.x=sg.userData.b0;par.add(sg);const w=.46-j*.05;
    P('cyl6',j%2?vine:vdk,w,.6,w,0,0,.28,sg).rotation.x=Math.PI/2;if(j%2===0&&j<6)P('sph',pink,w*.45,w*.3,w*.45,0,-w*.42,.22,sg);
    if(j%2===1){const l=P('oct',j%4===1?leaf:lf2,.42,.05,.7,(k%2?.22:-.22),.06,.24,sg);l.rotation.set(0,k%2?.5:-.5,k%2?-.6:.6)}segs.push(sg);par=sg}
   P('cone',pink,.12,.36,.12,0,0,.56,par).rotation.x=Math.PI/2;r.ten.push({segs,a,front:Math.abs(Math.sin(a))<.6&&Math.cos(a)>0})}}
 else if(pl===3){
  /* Drago Scuoiato (rifatto, dicembre 2026). Idea: un drago morto da secoli che il NUCLEO di Pyros ha riportato in vita. E' mozzato in vita
     (niente zampe posteriori ne' coda: dietro c'e' un moncone strappato con la colonna spezzata), scuoiato (muscoli scoperti, brandelli di pelle
     che pendono), e resta attaccato al pianeta da cordoni ombelicali di magma che escono dal moncone e dal ventre aperto e affondano nella lava.
     Il cuore e' un pezzo del nucleo incastrato nel petto (r.core): magma vivo in un guscio di crosta crepata, con aorte di lava che salgono lungo
     il collo fino al cranio e scendono nei cordoni; tutte le vene pulsano col battito (r.veinM) e l'onda risale il collo (r.nvm, una per vertebra).
     Le ali sono da pipistrello, leggibili (omero, avambraccio, quattro dita, artiglio del pollice) ma inutili: la destra e' a brandelli, la sinistra
     e' spezzata e si trascina a terra con l'osso che buca la membrana. Il collo e' una colonna di vertebre scuoiate con i fasci muscolari ai lati e
     le due arterie di magma davanti: gli occhi (r.neyes) sono vesciche di lava sulle arterie, gli occhi del nucleo, che si aprono fuori tempo.
     Si trascina con le braccia (r.arms, invariate): sotto le mani i solchi degli artigli, attorno al pozzo le crepe del suolo da cui e' uscito. */
  /* luce del magma dal basso: emissivo caldo sulle parti grandi, altrimenti con la luce alle spalle il davanti diventa una macchia nera */
  const EM=(c,e,k)=>M(c,{emissive:e,emissiveIntensity:k,roughness:.85,metalness:.04});
  const ob=EM(0x3a2420,0x2a0c06,.6),bone=EM(0xc8b89a,0x5a2a12,.3),bdk=EM(0x8a7462,0x4a200c,.4),meat=EM(0x9a2418,0x6a0e06,.7),meat2=EM(0xb8402a,0x7a1a0a,.6),hide=EM(0xa88270,0x4a2416,.55),pale=MS(0xfff07a),blk=MS(0x0a0605),
   lav=GL(0xff6a00),V=THREE.Vector3,vm=GL(0xff6a00).clone();vm.userData.c0=vm.color.clone();r.veinM=vm;
  if(!GEO.tri3)GEO.tri3=new THREE.ConeGeometry(.5,1,3);
  const sgm=(a,c,rr,m,par)=>{const d=new V(c[0]-a[0],c[1]-a[1],c[2]-a[2]),L=d.length(),o=P('cyl6',m,rr,L,rr,(a[0]+c[0])/2,(a[1]+c[1])/2,(a[2]+c[2])/2,par);o.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize());return o};
  const memb=(T,A,B,m,par,k)=>{const t=new V(...T),a=new V(...A),c=new V(...B),mid=a.clone().add(c).multiplyScalar(.5),y=t.clone().sub(mid),h=y.length();y.normalize();const x=c.clone().sub(a),w=x.length();x.addScaledVector(y,-x.dot(y)).normalize();const z=new V().crossVectors(x,y);
   const o=P('tri3',m,w/.87*k,h,.05,(t.x+mid.x)/2,(t.y+mid.y)/2,(t.z+mid.z)/2,par);o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z));return o};
  const L3=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u];
  let sd0=11;const rr=()=>(sd0=(sd0*16807)%2147483647)/2147483647;
  /* cordone di magma: curva per 4 punti (Catmull-Rom), tratti alternati crosta / magma pulsante, si assottiglia verso il fondo */
  const cord=(pts,r0,r1,par,n)=>{const cv=new THREE.CatmullRomCurve3(pts.map(p=>new V(...p))),N=n||9;let pa=cv.getPoint(0);for(let i=1;i<=N;i++){const pb=cv.getPoint(i/N),rad=r0+(r1-r0)*i/N;sgm([pa.x,pa.y,pa.z],[pb.x,pb.y,pb.z],i%2?rad:rad*1.12,i%2?vm:ob,par);pa=pb}};
  /* il pozzo: bordo basso, lava, crepe del suolo che si irradiano (niente sassi: il suolo si e' spaccato quando e' uscito) */
  P('cyl6',ob,5,.16,5,0,.02,0,g);P('cyl6',GL(0x9a2a06),3.9,.06,3.9,0,.07,0,g);P('cyl6',lav,4.15,.04,4.15,0,.06,0,g);P('cyl6',MS(0x1a0d0a),5.3,.04,5.3,0,.005,0,g);
  for(let k=0;k<13;k++){const a=k/13*Math.PI*2+rr()*.3,r0=2.5,Lc=.7+rr()*1.3,mx=Math.cos(a),mz=Math.sin(a);const c=P('box',lav,.05,.02,Lc,mx*(r0+Lc/2),.03,mz*(r0+Lc/2),g);c.rotation.y=Math.atan2(mx,mz);
   if(k%3===0){const a2=a+.25,L2=Lc*.6,x0=mx*(r0+Lc*.55),z0=mz*(r0+Lc*.55);const c2=P('box',lav,.035,.02,L2,x0+Math.cos(a2)*L2/2,.03,z0+Math.sin(a2)*L2/2,g);c2.rotation.y=Math.atan2(Math.cos(a2),Math.sin(a2))}}
  r.tor=new THREE.Group();r.tor.position.y=-.3;r.tor.scale.setScalar(1.2);g.add(r.tor);const T0=r.tor;
  /* solchi degli artigli: dalle mani verso il pozzo (si e' tirato avanti), con la lava che trasuda */
  for(const sd of[-1,1]){const hx=sd*2.4,hz=2.05,dx=-hx,dz=-hz,dl=Math.hypot(dx,dz),ux=dx/dl,uz=dz/dl,px=-uz,pz=ux;for(let f=-1;f<=1;f++){const L=1.05-Math.abs(f)*.2,cx=hx+ux*L/2+px*f*.16,cz=hz+uz*L/2+pz*f*.16;
   const s=P('box',blk,.1,.03,L,cx,.035,cz,g);s.rotation.y=Math.atan2(ux,uz);const s2=P('box',lav,.03,.035,L*.8,cx,.04,cz,g);s2.rotation.y=s.rotation.y}}
  /* colonna sul dorso: vertebre con spine, l'ultima spezzata nel moncone */
  for(let k=0;k<6;k++){const z=-1.0+k*.38,y=1.95+Math.sin(k/5*Math.PI)*.12;P('cyl6',k%2?bone:bdk,.26,.22,.3,0,y,z,T0).rotation.x=Math.PI/2;P('cone',bone,.08,.44,.08,0,y+.3,z-.05,T0).rotation.x=-.55;
   for(const sd of[-1,1])P('cone',bdk,.05,.26,.05,sd*.17,y-.02,z,T0).rotation.z=-sd*1.25;P('cyl6',meat,.42,.14,.34,0,y-.14,z,T0).rotation.x=Math.PI/2}
  sgm([0,1.92,-1.15],[0,1.85,-1.62],.13,bone,T0);P('cone',pale,.12,.3,.12,0,1.83,-1.78,T0).rotation.x=-Math.PI/2;P('cone',pale,.06,.18,.06,.07,1.9,-1.72,T0).rotation.set(-1.4,0,.5);
  /* moncone: anello di carne strappata dietro il torace, brandelli che pendono, cordoni di magma che scendono nella lava */
  const st=new THREE.Group();st.position.set(0,1.15,-1.32);T0.add(st);P('sph',meat,1.25,1.05,.45,0,0,0,st);P('sph',lav,.7,.55,.3,0,-.05,-.12,st);P('tor',meat2,1.5,1.25,2.2,0,0,-.08,st);
  for(let k=0;k<9;k++){const a=k/9*Math.PI*2,rad=.62;const t=P('tri3',k%3?meat:hide,.2,.3+rr()*.35,.06,Math.cos(a)*rad,Math.sin(a)*rad*.85,-.18,st);t.rotation.set(-Math.PI/2+.3,0,a-Math.PI/2)}
  r.cords=[];[[-.45,-.1,.95],[.4,-.2,1.05],[-.1,-.35,1.2],[.2,.25,.85]].forEach(([x,y,s],i)=>{const sx=x*1.0;cord([[sx,1.15+y,-1.42],[sx*1.5,.95+y*.5,-1.85],[sx*1.7,.55,-1.95],[sx*1.4,.28,-1.6]],.12*s,.07*s,T0,8)});
  /* cuore: frammento del nucleo. Magma vivo (colore della variante) in un guscio di crosta crepata, due atri, aorta e cordone che lo tiene piantato nel pianeta */
  r.core=new THREE.Group();r.core.position.set(0,1.05,-.2);T0.add(r.core);P('sph',acc,.72,.84,.68,0,0,0,r.core);
  /* guscio di crosta: piastre su una sfera di Fibonacci (coprono quasi tutto, il magma si vede dalle crepe) */
  for(let k=0;k<14;k++){const u=1-2*(k+.5)/14,a=k*2.39996,q=Math.sqrt(1-u*u),x=q*Math.cos(a)*.4,y=u*.46,z=q*Math.sin(a)*.38;const pz=P('dode',k%4?ob:bdk,.3,.27,.14,x,y,z,r.core);pz.quaternion.setFromUnitVectors(new V(0,0,1),new V(x,y,z).normalize())}
  for(const sd of[-1,1]){P('sph',ob,.32,.3,.3,sd*.18,.42,-.05,r.core);P('sph',acc,.14,.12,.14,sd*.18,.5,.06,r.core)}
  P('tor',ob,.62,.62,1.4,0,.05,0,r.core).rotation.x=Math.PI/2;
  r.coreH=esHalo(T0,0xff6a00,.6,2.6,2.6,2.6,0,1.05,-.2,0);delete T0.userData.sgl;r.coreH.userData.i=.2;SG.ext.push(r.coreH);
  cord([[0,1.3,-.25],[0,1.75,.05],[0,1.95,.4],[0,2.0,.62]],.11,.09,T0,6);/* aorta verso il collo */
  for(const sd of[-1,1])cord([[sd*.1,1.3,-.3],[sd*.35,1.75,-.55],[sd*.42,2.0,-.72],[sd*.45,2.05,-.75]],.07,.05,T0,5);/* arterie delle ali */
  cord([[-.12,.6,-.2],[-.2,.45,-.1],[-.15,.32,.05],[-.05,.28,.15]],.15,.12,T0,5);cord([[.15,.6,-.3],[.3,.42,-.45],[.32,.3,-.4],[.25,.28,-.25]],.12,.1,T0,5);/* cordoni nel ventre aperto */
  /* gabbia toracica: costole con muscoli strappati e lembi di pelle */
  r.ribs=[];for(let k=0;k<5;k++)for(const sd of[-1,1]){const rb=new THREE.Group(),z=-.95+k*.4,sp=1-Math.abs(k-1.8)*.12;rb.position.set(sd*.1,1.9,z);T0.add(rb);
   const A=[0,0,0],B=[sd*.75*sp,-.3,.05],C=[sd*.92*sp,-.95,.1],D=[sd*.5*sp,-1.5,.12];sgm(A,B,.1,bone,rb);sgm(B,C,.085,bone,rb);sgm(C,D,.065,bdk,rb);P('cone',pale,.055,.2,.055,D[0]-sd*.06,D[1]-.08,D[2],rb).rotation.z=Math.PI-sd*.9;
   if((k+(sd>0?1:0))%2===0)sgm(L3(B,C,.2),[B[0]*.9,-.9-rr()*.35,.2],.05,meat,rb);
   if(k%2===1&&sd>0||k===2&&sd<0){const fl=P('tri3',hide,.22,.55+rr()*.35,.05,C[0]+sd*.05,C[1]-.25,C[2]+.05,rb);fl.rotation.z=Math.PI+sd*.15}
   rb.userData.sd=sd;rb.userData.z0=0;r.ribs.push(rb)}
  /* ali da pipistrello: omero, avambraccio, artiglio del pollice, quattro dita, membrana a brandelli (bordo strappato a denti) con vene di brace.
     La destra e' mezza alzata e lacera, la sinistra e' spezzata al polso, l'osso esce dalla membrana e le dita strisciano a terra */
  r.wstr=[];
  const rag=(T,A,B,par,n,lo)=>{for(let i=0;i<n;i++){const u0=i/n,u1=(i+1)/n,f=lo+(1-lo)*rr();if(rr()<.07)continue;memb(T,L3(T,L3(A,B,u0),f),L3(T,L3(A,B,u1),f*(.8+rr()*.2)),i%2?meat:meat2,par,.98)}};
  const strip=(p,par,len)=>{const s=new THREE.Group();s.position.set(...p);par.add(s);P('tri3',i3%2?meat:hide,.12,len,.04,0,-len/2,0,s).rotation.z=Math.PI;s.userData.ph=rr()*6;r.wstr.push(s);i3++};let i3=0;
  r.wings=[-1,1].map(sd=>{const w=new THREE.Group();w.position.set(sd*.45,2.0,-.72);T0.add(w);const brk=sd<0;
   const E=brk?[sd*1.35,1.15,-.35]:[sd*1.25,.95,-.35],T=brk?[sd*2.35,.15,-.6]:[sd*2.7,2.1,-.65];
   const F=brk?[[sd*3.3,-1.55,-.9],[sd*2.85,-1.65,-.7],[sd*2.3,-1.65,-.5],[sd*1.7,-1.35,-.35]]:[[sd*4.15,1.0,-.95],[sd*3.9,-.15,-.85],[sd*3.0,-.8,-.7],[sd*1.95,-.6,-.5]];
   sgm([0,0,0],E,.13,bone,w);P('sph',bdk,.24,.22,.24,...E,w);sgm(E,T,.1,bone,w);P('sph',bdk,.2,.2,.2,...T,w);
   P('cone',pale,.09,.42,.09,T[0]+sd*.05,T[1]+.24,T[2]+.12,w).rotation.set(.4,0,-sd*.5);/* artiglio del pollice */
   if(brk){const m=L3(E,T,.45);P('cone',pale,.09,.45,.09,m[0]+sd*.18,m[1]+.12,m[2]+.05,w).rotation.set(-.3,0,-sd*.9);P('cone',pale,.05,.22,.05,m[0]+sd*.05,m[1]+.18,m[2]+.12,w).rotation.set(.2,0,-sd*.5);P('sph',meat,.16,.12,.16,...m,w)}/* osso spezzato che buca la membrana */
   F.forEach((f,i)=>{const kn=L3(T,f,.45);sgm(T,kn,.06-i*.006,bone,w);sgm(kn,f,.05-i*.006,bdk,w);P('sph',bdk,.1,.1,.1,...kn,w);P('cone',pale,.05,.18,.05,f[0],f[1]-.07,f[2],w).rotation.z=Math.PI;sgm(L3(T,f,.05),L3(T,f,.85),.018,vm,w)});
   rag(T,F[0],F[1],w,4,brk?.6:.55);rag(T,F[1],F[2],w,4,.6);rag(T,F[2],F[3],w,3,brk?.7:.68);rag(E,T,F[3],w,3,.8);rag([0,0,0],E,F[3],w,2,.7);
   [[F[0],F[1],.3],[F[1],F[2],.5],[F[2],F[3],.4]].forEach(([a,b2,u],i)=>{if(brk&&i===0)return;strip(L3(T,L3(a,b2,u),.6),w,.35+rr()*.45)});
   return w});
  /* braccia da ragno aggrappate al bordo (invariate) */
  r.arms=[-1,1].map(sd=>{const a=new THREE.Group();a.position.set(sd*.7,1.55,.4);T0.add(a);const E=[sd*.95,.75,.45],W=[sd*1.35,-1.35,1.25];sgm([0,0,0],E,.15,bdk,a);sgm(E,W,.11,bone,a);P('cone',bone,.1,.45,.1,E[0]+sd*.1,E[1]+.25,E[2]-.1,a).rotation.z=-sd*.4;
   sgm(L3([0,0,0],E,.1),L3(E,W,.35),.07,meat,a);
   const h=new THREE.Group();h.position.set(...W);a.add(h);for(let f=0;f<4;f++){const an=(f-1.5)*.45+sd*.2,F=[Math.sin(an)*.75,-.15,Math.cos(an)*.75];sgm([0,0,0],F,.05,bone,h);P('cone',pale,.05,.22,.05,F[0]*1.12,F[1]-.06,F[2]*1.12,h).rotation.x=2.2}a.userData.h=h;return a});
  /* collo: vertebre scuoiate (corpo, disco, apofisi), fasci muscolari ai lati (uno strappato che pende), due arterie di magma davanti con l'onda del
     battito che risale (r.nvm), occhi = vesciche di lava sulle arterie (r.neyes), lembi di pelle che pendono */
  r.neck=[];r.neyes=[];r.nvm=[];const nb=[.35,.3,.2,.05,-.15,-.3];let par=T0;for(let k=0;k<6;k++){const sg=new THREE.Group();if(k)sg.position.y=.32;else sg.position.set(0,1.95,.6);sg.userData.b0=nb[k];sg.rotation.x=nb[k];par.add(sg);
   const w=1-k*.06,am=GL(0xff6a00).clone();am.userData.c0=am.color.clone();r.nvm.push(am);
   P('cyl6',k%2?bone:bdk,.22*w,.22,.22*w,0,.13,0,sg);P('cyl6',meat2,.25*w,.06,.25*w,0,.27,0,sg);P('cone',bone,.06,.3,.06,0,.27,-.15,sg).rotation.x=-.85;
   for(const sd of[-1,1]){P('cone',bdk,.045,.2,.045,sd*.15,.13,-.02,sg).rotation.z=-sd*1.3;if(!(k===3&&sd>0))P('cyl6',meat,.075*w,.34,.075*w,sd*.13,.17,.06,sg).rotation.x=.06;P('cyl6',am,.055*w,.34,.055*w,sd*.065,.17,.15,sg)}
   if(k===3){const t=new THREE.Group();t.position.set(.14,.32,.06);sg.add(t);P('cyl6',meat,.07,.42,.07,0,-.21,0,t);t.rotation.z=.5;t.userData.ph=1;r.wstr.push(t)}
   if(k===1||k===4){const s=new THREE.Group();s.position.set(k===1?-.17:.17,.25,-.04);sg.add(s);P('tri3',hide,.16,.45,.04,0,-.22,0,s).rotation.z=Math.PI;s.userData.ph=k;r.wstr.push(s)}
   if(k>0){const sd=k%2?1:-1,ey=new THREE.Group();ey.position.set(sd*.075,.18,.22);ey.rotation.y=sd*.25;sg.add(ey);P('sph',ob,.25,.25,.16,0,0,-.03,ey);P('sph',pale,.19,.17,.12,0,0,0,ey);const pu=P('sph',blk,.05,.15,.05,0,0,.05,ey);const lid=P('sph',ob,.23,.21,.15,0,.02,.005,ey);
    const gl=esHalo(ey,0xfff07a,.5,.5,.5,.5,0,0,.1,0);delete ey.userData.sgl;gl.userData.i=0;SG.ext.push(gl);lid.userData.s0=lid.scale.clone();pu.userData.s0=pu.scale.clone();r.neyes.push({gl,ey,pu,lid,ph:rnd(0,9),sp:rnd(.18,.42)})}r.neck.push(sg);par=sg}
  /* cranio scuoiato: osso scoperto sopra, orbite vuote con una brace rossa, corna, grappolo di occhietti, arterie che entrano alla base */
  r.head=new THREE.Group();r.head.position.set(0,.38,.05);r.head.rotation.x=-.25;par.add(r.head);
  P('sph',bdk,.72,.58,.82,0,.05,0,r.head);P('sph',bone,.62,.36,.7,0,.2,-.02,r.head);P('cone',bdk,.44,1.05,.28,0,-.02,.72,r.head).rotation.x=Math.PI/2;P('box',bone,.1,.08,1.15,0,.17,.55,r.head);P('box',bone,.78,.1,.18,0,.26,.22,r.head).rotation.x=-.3;
  P('sph',meat,.5,.34,.4,0,-.16,-.22,r.head);for(const sd of[-1,1])sgm([sd*.07,-.36,-.3],[sd*.12,-.05,-.28],.06,vm,r.head);
  for(const sd of[-1,1]){P('sph',blk,.22,.17,.17,sd*.23,.1,.38,r.head);P('sph',GL(0xff2a2a),.05,.05,.05,sd*.23,.1,.46,r.head);P('cone',bone,.13,.95,.13,sd*.26,.32,-.42,r.head).rotation.set(-1.15,0,sd*.35);P('cone',bdk,.08,.5,.08,sd*.36,.12,-.38,r.head).rotation.set(-1.3,0,sd*.8)}
  [[-.13,.3,.2],[.02,.36,.14],[.15,.31,.22],[-.05,.27,.32],[.09,.25,.36]].forEach(q=>P('sph',pale,.08,.08,.06,q[0],q[1],q[2],r.head));
  for(let k=0;k<6;k++)for(const sd of[-1,1])P('cone',pale,.045,.24-k*.02,.045,sd*.16,-.2,.35+k*.16,r.head).rotation.x=Math.PI;
  r.jaw=new THREE.Group();r.jaw.position.set(0,-.18,.15);r.head.add(r.jaw);
  r.mand=[-1,1].map(sd=>{const m=new THREE.Group();m.position.x=sd*.15;r.jaw.add(m);P('box',bdk,.12,.1,1.15,0,0,.55,m);for(let t=0;t<5;t++)P('cone',pale,.04,.24,.04,-sd*.03,.14,.2+t*.2,m);return m});
  r.face=new THREE.Group();r.face.position.set(0,-.06,.5);r.head.add(r.face);P('sph',MS(0xd8d0c8),.34,.42,.12,0,0,0,r.face);for(const sd of[-1,1])P('sph',blk,.07,.09,.04,sd*.08,.06,.07,r.face);P('box',blk,.14,.025,.04,0,-.1,.07,r.face);P('box',blk,.03,.03,.04,-.075,-.085,.07,r.face);P('box',blk,.03,.03,.04,.075,-.085,.07,r.face);r.face.scale.setScalar(.01)}
 else{
  /* Vespera, la stella che ricade (boss finale di Umbra), dal concept dell'utente: tre anelli a mandorla di pietra pallida che salgono da un punto comune
     (r.pet, petali con tagli a sfaccettature) e un grande anello orizzontale (r.ring) che gira piano, tutti pieni di occhi (r.weyes {lid,ph,sp}: si chiudono
     schiacciandosi); grande occhio a rombo sul davanti dell'anello (r.ceF/r.ce, pupilla r.pup, stella interna r.inner in furia); in alto la stella del cielo
     (r.star + alone r.starH) da cui si aprono a ventaglio sedici lame di fuoco con venature gialle (r.fil {root,sd,a0,ph}); due lunghe zampe a lancia
     (r.hug) piantate nel mare ai lati, che si alzano e chiudono come una tenaglia sull'attacco "artiglio"; r.rip increspature sul mare */
  const V=THREE.Vector3,pr=b,kin=acc,blk=MS(0x0a0605),wh=GL(0xfff4e0),scl=GLE(0xfff0d8),rim=MS(0x3a0a08),iri=GLE(0xff5a1a),bod=GLE(0xff6a14),vein=GL(0xffd24a);
  g0.userData.em0=new THREE.Color(.56,.48,.42);/* pietra pallida che risplende appena da sola: resta leggibile sotto la luce cremisi (axTint) */
  if(!GEO.tri3)GEO.tri3=new THREE.ConeGeometry(.5,1,3);
  const G=new THREE.Group();G.scale.setScalar(.86);G.position.y=-.55;g.add(G);r.vg=G;
  r.rip=[0,1,2].map(k=>{const m=P('tor',ADDM(0xffb08a).clone(),2,2,1,0,.06,0,g);m.rotation.x=Math.PI/2;return m});
  r.cord=[];r.weyes=[];
  const C=new THREE.Group();G.add(C);r.cen=C;
  /* occhio a mandorla appoggiato su una fascia: guarda verso +z del suo gruppo */
  const eye=(par,x,y,z,sz,rz)=>{const e2=new THREE.Group();e2.position.set(x,y,z);e2.rotation.z=rz||0;par.add(e2);P('tor',rim,.8*sz,.42*sz,.4,0,0,0,e2);P('sph',scl,.36*sz,.19*sz,.05,0,0,0,e2);P('cyl',iri,.15*sz,.02,.15*sz,0,0,.025,e2).rotation.x=Math.PI/2;P('sph',blk,.05*sz,.08*sz,.03,0,0,.035,e2);
   r.weyes.push({lid:e2,ph:rnd(0,9),sp:rnd(.15,.4)});return e2};
  /* fascia piatta lungo un percorso chiuso nel piano XY del gruppo (larghezza nel piano, spessore verso z): sfaccettata come nel concept */
  const band=(par,pts,w)=>{for(let i=0;i<pts.length;i++){const p0=pts[i],p1=pts[(i+1)%pts.length],dx=p1[0]-p0[0],dy=p1[1]-p0[1],L=Math.hypot(dx,dy);const o=P('box',pr,w,L*1.06,.07,(p0[0]+p1[0])/2,(p0[1]+p1[1])/2,0,par);o.rotation.z=Math.atan2(dy,dx)-Math.PI/2}};
  /* mandorla (vesica): punte in (0,0) e (0,H), mezza larghezza a; due archi di cerchio */
  const vesica=(H,a,n)=>{const b2=H/2,R2=(a*a+b2*b2)/(2*a),cx=R2-a,ph=Math.asin(b2/R2),pts=[];for(const sd of[1,-1])for(let i=0;i<n;i++){const t=sd>0?-ph+2*ph*i/n:ph-2*ph*i/n,aa=sd>0?t:Math.PI-t;pts.push([Math.cos(aa)*R2-sd*cx,b2+Math.sin(aa)*R2])}
   return pts};
  const yb=.85;r.pet=[];
  [[0,0,3.65,.78,4],[.6,.32,3.05,.66,3],[-.6,-.32,3.05,.66,3]].forEach(([rz,ry,H,aw,ne],j)=>{const pg=new THREE.Group();pg.position.set(0,yb,0);pg.rotation.set(0,ry,rz);C.add(pg);
   const pts=vesica(H,aw,10);band(pg,pts,.3);
   /* occhi sulla fascia: meta' sui due archi */
   for(let i=0;i<ne;i++){const k=Math.round((i+.5)/ne*pts.length)%pts.length,q=pts[k],q2=pts[(k+1)%pts.length];eye(pg,q[0],q[1],.05,1,Math.atan2(q2[1]-q[1],q2[0]-q[0]))}
   r.pet.push(pg)});
  /* anello orizzontale */
  r.ring=new THREE.Group();r.ring.position.set(0,2.15,0);r.ring.rotation.x=Math.PI/2-.28;C.add(r.ring);{const n=28,R2=1.95,pts=[];for(let i=0;i<n;i++){const a2=i/n*Math.PI*2;pts.push([Math.cos(a2)*R2,Math.sin(a2)*R2])}band(r.ring,pts,.34);
   for(let i=0;i<8;i++){const a2=(i+.5)/8*Math.PI*2,e2=eye(r.ring,Math.cos(a2)*R2,Math.sin(a2)*R2,-.05,.95,a2+Math.PI/2);e2.rotation.x=Math.PI}}
  /* grande occhio a rombo sul davanti dell'anello */
  r.ceF=new THREE.Group();r.ceF.position.set(0,2.15+Math.sin(.28)*0,1.95*Math.cos(.28)+.12);C.add(r.ceF);P('oct',rim,1.25,.62,.16,0,0,0,r.ceF);
  r.ce=new THREE.Group();r.ce.position.z=.05;r.ceF.add(r.ce);P('oct',scl,1.0,.46,.12,0,0,0,r.ce);P('cyl',iri,.3,.02,.3,0,0,.07,r.ce).rotation.x=Math.PI/2;P('tor',rim,.42,.42,.5,0,0,.08,r.ce);r.pup=P('sph',blk,.07,.2,.04,0,0,.09,r.ce);
  r.inner=new THREE.Group();r.inner.position.z=.1;r.ce.add(r.inner);P('sph',wh,.08,.08,.04,0,0,0,r.inner);P('box',wh,.34,.02,.02,0,0,0,r.inner);P('box',wh,.02,.4,.02,0,0,0,r.inner);r.inner.scale.setScalar(.01);
  /* stella e ali di fuoco */
  r.star=new THREE.Group();r.star.position.set(0,3.25,.25);C.add(r.star);const sr=GLE(0xfff4e0);P('sph',wh,.16,.16,.16,0,0,0,r.star);P('tri3',sr,.12,.7,.02,0,.35,0,r.star);P('tri3',sr,.12,.7,.02,0,-.35,0,r.star).rotation.z=Math.PI;P('tri3',sr,.12,.7,.02,.35,0,0,r.star).rotation.z=-Math.PI/2;P('tri3',sr,.12,.7,.02,-.35,0,0,r.star).rotation.z=Math.PI/2;
  r.starH=esHalo(r.star,0xffd8b0,.45,1.3,1.3,1.3,0,0,0,0);delete r.star.userData.sgl;r.starH.userData.i=.3;SG.ext.push(r.starH);
  r.fil=[];for(let j=0;j<8;j++)for(const sd of[-1,1]){const a0=.72+j*.2+rnd(-.03,.03),Lb=5.2-Math.abs(j-2.5)*.2+rnd(-.25,.25),root=new THREE.Group();root.rotation.set(rnd(-.12,.12),0,-sd*a0);r.star.add(root);
   /* lama in due pezzi leggermente piegati: base larga verso la stella, punta sottile */
   const L1=Lb*.42,L2=Lb*.62,w=.72-j*.03;P('tri3',bod,w,L1,.05,0,L1/2,0,root).rotation.set(0,Math.PI/6,Math.PI);P('tri3',vein,w*.3,L1*.9,.03,0,L1*.5,.03,root).rotation.set(0,Math.PI/6,Math.PI);/* base stretta sulla stella, larga a meta' lama: penna di fuoco */
   const t2=new THREE.Group();t2.position.y=L1*.55;t2.rotation.z=sd*.1;root.add(t2);P('tri3',bod,w*.75,L2,.05,0,L2/2,0,t2).rotation.y=Math.PI/6;P('tri3',vein,w*.22,L2*.85,.03,sd*.02,L2*.45,.03,t2).rotation.y=Math.PI/6;
   r.fil.push({root,sd,a0,ph:rnd(0,6.28)})}
  /* due zampe a lancia piantate nel mare (stesso sistema dell'artiglio: vsArm) */
  const seg=(tip)=>{const s2=new THREE.Group();G.add(s2);if(tip){P('cone',bod,.2,1,.2,0,0,0,s2);P('cone',vein,.08,.95,.08,0,0,.02,s2)}else{P('box',bod,.18,1,.08,0,0,0,s2);P('box',vein,.06,1,.09,0,0,0,s2)}return s2};
  r.hug=[-1,1].map(sd=>{const up=seg(0),fo=seg(1),hp=new THREE.Group();G.add(hp);P('sph',wh,.1,.1,.1,0,0,0,hp);for(const k of[-1,1]){P('cone',vein,.05,.32,.05,k*.06,-.14,0,hp).rotation.z=Math.PI+k*.35}
   const qR=new THREE.Quaternion(),qC=new THREE.Quaternion().setFromEuler(new THREE.Euler(0,0,-sd*Math.PI/2));
   const a2={sd,S:new V(sd*.22,3.05,.1),H:new V(sd*3.7,.75,.6),up,fo,h:hp,qR,qC};vsArm(a2,0);return a2})}
 bsArmorBuild(pl,r);
}

/* Blindato: corazza ablativa, distinta per specie. Quattro sezioni, nessun bersaglio aggiuntivo.
   Geometrie condivise, gruppi solidali con i veri snodi del boss; nessun nuovo shader o luce. */
const BA_ART=[
 {body:0x4b3930,edge:0xa16b36,light:0xffc258},
 {body:0x244b85,edge:0xc2e6f5,light:0x9ff3ff},
 {body:0x244c24,edge:0xc5dd9c,light:0xd8ff3c},
 {body:0x34262a,edge:0xbba18b,light:0xffa43a},
 {body:0x4a354d,edge:0xd9cec0,light:0xffcc8e}
];
const BA_FRAC=.18,BA_SHARE=.4,BA_N=4;
const baAbsorb=(armor,dmg)=>Math.min(Math.max(0,armor),Math.max(0,dmg)*BA_SHARE);
const baParts=f=>Math.max(0,Math.min(BA_N,Math.ceil(f*BA_N-1e-8)));
function bsArmorBuild(pl,r){
 const art=BA_ART[pl],mt=MS(art.body),edge=MS(art.edge),lit=GL(art.light),dk=MS(0x201c24);
 const parent=[r.head,r.body,r.mant,r.tor,r.cen][pl],root=new THREE.Group();parent.add(root);r.xPl=root;r.baParts=[];
 const part=(x,y,z,ry=0,rz=0)=>{const p=new THREE.Group();p.position.set(x,y,z);p.rotation.set(0,ry,rz);root.add(p);r.baParts.push(p);return p};
 const m=(p,k,c,sx,sy,sz,x=0,y=0,z=0)=>P(k,c,sx,sy,sz,x,y,z,p);
 const flank=(p,w,h,d)=>{m(p,'oct',dk,w*1.1,h*1.03,d,0,0,-.035);m(p,'oct',mt,w,h,d,0,0,.045);m(p,'oct',edge,w*.81,h*.85,d*.42,0,.015,d*.42);m(p,'oct',lit,w*.16,h*.68,.055,0,0,d*.66)};
 for(let i=0;i<4;i++){
  const side=i%2?1:-1,row=i<2?0:1;
  if(pl===0){
   const ang=[-.74,.74,-2.36,2.36][i],p=part(Math.sin(ang)*1.32,.19,Math.cos(ang)*1.32,ang);
   m(p,'box',dk,.74,.57,.21);m(p,'oct',mt,.86,.63,.40,0,.02,.08);
   m(p,'box',edge,.63,.12,.26,0,.23,.08);m(p,'box',edge,.63,.1,.25,0,-.22,.08);
   for(const x of[-.22,.22])m(p,'cyl6',dk,.09,.045,.09,x,.13,.245).rotation.x=Math.PI/2;
   m(p,'box',lit,.38,.045,.04,0,-.09,.29);
  }else if(pl===1){
   const ang=[-.9,.9,-2.24,2.24][i],p=part(Math.sin(ang)*1.37,0,Math.cos(ang)*1.37,ang);
   m(p,'oct',mt,.83,1.10,.44);m(p,'oct',edge,.68,.92,.27,0,0,.22);
   m(p,'oct',lit,.16,.68,.085,0,0,.38);m(p,'oct',edge,.23,.31,.16,0,.54,.04);
  }else if(pl===2){
   const ang=[-1.08,1.08,-2.42,2.42][i],p=part(Math.sin(ang)*1.20,1.04,Math.cos(ang)*1.13-.15,ang,side*.12);
   flank(p,.78,1.36,.40);
   m(p,'oct',lit,.12,.44,.05,-.18,.12,.23).rotation.z=.22;
   m(p,'oct',MS(0xff3cac),.11,.18,.07,.17,-.35,.24);
  }else if(pl===3){
   const p=part(side*.97,1.32,row?-.67:.48,side*Math.PI/2,-side*.22);
   flank(p,.82,1.08,.38);m(p,'cone',edge,.22,.52,.24,0,.59,.08).rotation.z=-side*.16;
   m(p,'box',lit,.30,.055,.05,0,-.26,.27);
  }else{
   const p=part(side*(row?1.47:1.75),row?2.77:1.42,.34,side*.28,-side*(row?.32:.48));
   m(p,'oct',mt,.64,1.24,.26);m(p,'oct',edge,.58,1.10,.18,0,0,.15);
   m(p,'oct',dk,.35,.60,.09,0,0,.27);m(p,'oct',lit,.12,.36,.065,0,0,.34);
   m(p,'box',edge,.045,.38,.045,side*.19,0,.24).rotation.z=side*.28;
  }
 }
 root.visible=false;
}
function bsArmorLook(r,n){r.xPl.visible=n>0;for(let i=0;i<BA_N;i++)r.baParts[i].visible=i<n}
function bsArmorInit(e){const b=e.bs;b.armorMax=bsHas(b,'blindato')?e.hp0*BA_FRAC:0;b.armor=b.armorMax;b.armorN=b.armorMax?BA_N:0;b.armorHitT=-1e9;b.armorBreakT=0;bsArmorLook(e.r,b.armorN);baHUD(e)}
function bsArmorDamage(e,dmg){
 const b=e.bs;if(!b||!(b.armor>0)||!(dmg>0))return dmg;
 const absorb=baAbsorb(b.armor,dmg);b.armor=Math.max(0,b.armor-absorb);
 if(b.armor<b.armorMax*1e-8)b.armor=0;
 const n=baParts(b.armor/b.armorMax),art=BA_ART[b.pl],parts=e.r.baParts;
 if(n<b.armorN){
  for(let i=n;i<b.armorN;i++){const pos=parts[i].getWorldPosition(new V3());fx.debris(pos.x,pos.y,pos.z,[art.body,art.edge,art.light],SV.fx?6:3,3.8,.14);fx.spark(pos.x,pos.y,pos.z,art.light,4,3.4)}
  bsArmorLook(e.r,n);b.armorN=n;b.armorHitT=T;SND.bossPlate(b.pl,e.x,n===0);
  if(!n){b.armor=0;b.armorBreakT=1.6;fx.ring(e.x,BSAN[b.pl].y*.8,e.z,art.light,3.2,.35);fx.flash(e.x,BSAN[b.pl].y*.8,e.z,art.light,1.7,.16);shake(.10)}
 }else if(T-b.armorHitT>.14){b.armorHitT=T;const pos=parts[n-1].getWorldPosition(new V3());fx.spark(pos.x,pos.y,pos.z,art.light,2,2.6)}
 return dmg-absorb;
}
function baHUD(e){
 const el=ui('bossArmor'),b=e&&e.bs,on=!!(b&&b.armorMax&&(b.armor>0||b.armorBreakT>0));
 if(el.hidden===on)el.hidden=!on;if(!on)return;
 const fraction=clamp(b.armor/b.armorMax,0,1),v=Math.round(fraction*100),broken=b.armor<=0;
 if(el.dataset.v!==String(v)){el.dataset.v=String(v);el.querySelectorAll('.baSeg i').forEach((p,i)=>{p.style.transform='scaleX('+clamp(fraction*BA_N-i,0,1).toFixed(2)+')'})}
 const label=broken?$t('CORAZZA INFRANTA','ARMOR BROKEN'):$t('CORAZZA','ARMOR');
 if(ui('bossArmorT').textContent!==label)ui('bossArmorT').textContent=label;
 if(ui('bossArmorP').textContent!==v+'%')ui('bossArmorP').textContent=v+'%';
 el.classList.toggle('broken',broken);
}

/* --- varianti procedurali dal secondo ciclo --- */
const BSAN=[{y:1.7,w:1.15,d:1.1,top:3.4},{y:2.6,w:1.35,d:.8,top:4.35},{y:2.2,w:1.3,d:1.1,top:3.6},{y:2.8,w:1,d:.9,top:4.8},{y:2.6,w:1.2,d:.9,top:4.8}];
const BSCOL=[[0x5a2a12,0x2b2f36,0xc45a1a,0x7a5a3a],[0x5f98d8,0x8a7cf0,0x4fb8c8,0x7fb0e8],[0xff8800,0x7a4a1a,0xd8ff3c,0xc0308a],[0x2a1a17,0x7a2a10,0x4a3a3a,0x5a1a10],[0x968ca4,0xa49c8a,0x8c9c96,0xa08e8c]];
const BSACC=[[0xffe23a,0x00e5ff,0xff2a2a],[0xff6ec7,0xffffff,0x7dffb0],[0xff3cac,0xffe23a,0x00e5ff],[0xffee55,0xff2a2a,0x00e5ff],[0xffd060,0x7fffd0,0xff7a3a]];
const BSMOD={
 blindato:{adj:'Blindato',look:'xPl',txt:'corazza ablativa'},vorticoso:{adj:'Vorticoso',look:'xOrb',txt:'raffiche a spirale'},evocatore:{adj:'Evocatore',look:'xHorn',txt:'rinforzi d’élite'},
 tempestoso:{adj:'Tempestoso',look:'xSpk',txt:'pioggia raddoppiata'},martellante:{adj:'Martellante',sc:1.12,txt:'colpi a ondata'},impetuoso:{adj:'Impetuoso',sc:.92,txt:'cariche laterali'},rabbioso:{adj:'Rabbioso',txt:'furia anticipata'}};
function bsExtras(pl,g,r){const a=BSAN[pl],ac=r.accM,mt=MS(0x8b93a1),dk=MS(0x2b2f36);
 r.xSpk=new THREE.Group();g.add(r.xSpk);for(let k=0;k<5;k++){const z=lerp(-a.d,a.d,k/4),h=.5+.35*Math.sin(k/4*Math.PI);P('cone',dk,.26,h,.26,0,a.top+h/2-.05,z,r.xSpk);P('cone',ac,.1,.22,.1,0,a.top+h-.02,z,r.xSpk)}
 r.xOrb=new THREE.Group();r.xOrb.position.y=a.y;g.add(r.xOrb);for(let k=0;k<4;k++){const an=k*1.571;P('oct',ac,.22,.42,.22,Math.cos(an)*(a.w+.9),0,Math.sin(an)*(a.w+.9),r.xOrb)}
 r.xHorn=new THREE.Group();g.add(r.xHorn);for(const s of[-1,1]){const h=P('cone',dk,.24,1.1,.24,s*.45,a.top+.4,0,r.xHorn);h.rotation.z=-s*.55;P('sph',ac,.12,.12,.12,s*.95,a.top+.85,0,r.xHorn)}
 /* aureola dell'Ascesa (boss del giro 5): anello rosso scuro tra due bordi neri che pulsa rosso/nero, tre anelli cinetici a tratti
    che girano orizzontali a velocita' diverse e una luce morbida SG al centro (r.impM colore che pulsa, r.impK anelli, r.impH luce) */
 const xo=new THREE.Group();r.impY=Math.min(a.top+1.5,3.7);xo.position.set(0,r.impY,a.top+1.5>3.7?-.9:0);/* tetto: sopra ~5,4 m la barra del boss la coprirebbe; sui boss alti sta dietro la testa */g.add(xo);r.xImp=xo;const xi=new THREE.Group();xi.rotation.x=.3;xo.add(xi);r.impT=xi;/* aureola inclinata verso la camera (si legge come anello), anelli cinetici orizzontali */r.impM=new THREE.MeshBasicMaterial({color:0x5a0008});const bk=MS(0x080003);
 const tr=(rad,th,mt)=>{const t=P('tor',mt,rad*2,rad*2,th,0,0,0,xi);t.rotation.x=Math.PI/2;return t};
 tr(1.25,3.2,r.impM);tr(1.47,1.3,bk);tr(1.04,1.3,bk);
 r.impK=[[1.85,22,GL(0x8a0010),.06,.55,.07],[2.3,16,bk,-.14,-.38,-.05],[2.8,30,ADDM(0x5a0008),.12,.9,.03]].map(([rad,n,mt,y,sp,tx])=>{const k=new THREE.Group();k.position.y=y;k.rotation.x=tx;xo.add(k);
  for(let i=0;i<n;i++){const an=i/n*Math.PI*2;P('box',mt,rad*Math.PI*2/n*.55,.06,.1,Math.cos(an)*rad,0,Math.sin(an)*rad,k).rotation.y=-an+Math.PI/2}k.userData.sp=sp;return k});
 
 for(const k of['xSpk','xOrb','xHorn','xImp'])r[k].visible=false}
function bsVariant(e){const b=e.bs,r=e.r,d=e.d,pl=b.pl;b.mods=[];b.vs=1;b.imp=0;
 for(const k of['xSpk','xPl','xOrb','xHorn','xImp'])r[k].visible=false;r.bM.color.setHex(d.col);r.accM.color.setHex(d.acc).multiplyScalar(HG);
 if(cycle<1)return'';
 const n=cycle>=4?3:cycle>=2?2:1,keys=Object.keys(BSMOD).sort(()=>Math.random()-.5);b.mods=keys.slice(0,n);
 r.bM.color.setHex(pick(BSCOL[pl]));const ac=pick(BSACC[pl]);r.accM.color.setHex(ac).multiplyScalar(HG);b.ac=ac;
 b.vs=rnd(.94,1.08);for(const m of b.mods){const M2=BSMOD[m];if(M2.look)r[M2.look].visible=true;if(M2.sc)b.vs*=M2.sc}
 if(Math.random()<.5){const ex=pick(['xSpk','xOrb','xHorn']);r[ex].visible=true}
 /* Ascesa: corpo scurito, accenti rosso scuro, aureola, sempre Rabbioso */
 if(impCyc()){b.imp=1;r.xImp.visible=true;{/* boss bassi: aureola sopra la testa; boss alti (la testa finirebbe sotto la barra del boss): nimbo inclinato verso la camera dietro la parte alta del corpo */
  /* sempre un'aureola: anello orizzontale (appena inclinato verso la camera) sospeso sopra la testa, mai attraverso il corpo */r.impY=BSAN[pl].top+.8;r.xImp.position.set(0,r.impY,0);r.impT.rotation.x=.22;r.xImp.scale.setScalar(.85)}r.bM.color.multiplyScalar(.5);r.accM.color.setHex(0xc0001a).multiplyScalar(HG);b.ac=0xc0001a;if(!b.mods.includes('rabbioso'))b.mods.push('rabbioso')}
 r.g.scale.setScalar(1.45*b.vs);return b.mods.map(bsModName).join(' · ')}
const bsHas=(b,m)=>b.mods&&b.mods.includes(m);
const bsModName=k=>k==='blindato'?$t('Blindato','Armored'):BSMOD[k].adj,bsModText=k=>k==='blindato'?$t('corazza ablativa','ablative armor'):BSMOD[k].txt;
function nuBuild(g,r,d){P('oct',GL(0x00e5ff),.5,.8,.5,0,0,0,g);P('oct',MS(0x2b2f36),.7,.4,.7,0,0,0,g);r.ring=P('tor',GL(0xffffff),1,1,1,0,0,0,g);r.ring.rotation.x=Math.PI/2;r.beam=P('box',ADDM(0x00e5ff),.06,.06,1,0,0,0,g)}
function nuBeh(e,dt){const B=e.boss;if(!B||B.dead){killE(e,null);return 0}e.ang+=dt*(.55+(B.bs.ph>1?.25:0));const R2=BSAN[B.bs.pl].w*1.45+2.2;e.x=e.bx=B.x+Math.cos(e.ang)*R2;e.z=B.z+1.2+Math.sin(e.ang)*1.4;return 0}
function nuAnim(e,dt,yy){const r=e.r,B=e.boss;r.ring.rotation.z+=dt*4;e.m.rotation.y+=dt*2;yy+=Math.sin(e.t*3)*.2;
 if(B&&!B.dead){const dx=B.x-e.x,dz=B.z-e.z,dy=(B.y+2.5)-yy,l=Math.hypot(dx,dy,dz);r.beam.position.set(dx/2,dy/2,dz/2);r.beam.scale.set(.08,.08,l);r.beam.lookAt(dx,dy,dz);r.beam.position.set(dx/2,dy/2,dz/2)}return yy}
function bsSpawn(e){const pl=+e.type.slice(4);if(SND.bossPl)SND.bossPl(pl);/* voce del boss: timbro del suo mondo (audio.js bossVoice) */e.bs={pl,st:'enter',t:0,cd:1.4,ph:1,seq:0,q:[],lanes:[],tt:0,t0:1};e.inv=true;e.z=-46;e.x=e.bx=0;AR.boss=e;const vt0=bsVariant(e);{/* bestiario: varianti viste di questo boss (SV.bxv) */const o=(SV.bxv||(SV.bxv={}))['boss'+pl]||(SV.bxv['boss'+pl]={});for(const m of e.bs.mods)o[m]=1;if(e.bs.imp)o.imp=1}const vt=e.bs.imp?$t('Asceso','Ascended')+(vt0?' · '+vt0:''):vt0;e.bs.vt=vt;if(e.bs.imp){e.hp*=1.7;e.hp0=e.hp}bsArmorInit(e);
 ui('bossN').textContent=BOSS[pl].name;ui('bossS').textContent=vt||BOSS[pl].sub;ui('bossH').classList.toggle('var',!!vt);ui('bossH').classList.toggle('imp',!!e.bs.imp);ui('bossH').classList.remove('p2');AR.bhp=1;AR.btr=1;bhArm(-1);
 shake(.2);if(pl===4){/* Vespera: cinematica d'ingresso (vsIntro) */const r=e.r;r.skyK=1;r.skyL=-1;r.eo=0;r.eoL=0;r.part=0;r.lift=0;r.hwC=0;r.hcC=0;e.bs.cs=null;e.bs.hgX=null;vsIntroStart(e)}else if(pl===0)wfIntroStart(e);else if(pl===1)niIntroStart(e);else if(pl===2)vrIntroStart(e);else if(pl===3)dsIntroStart(e);/* Drago Scuoiato: cinematica d'ingresso (dsIntro) *//* Strangoliana: cinematica d'ingresso (vrIntro) *//* Serafino: cinematica d'ingresso (niIntro) *//* Divoraferro: cinematica d'ingresso (wfIntro) */else{SND.ar('bossRise',0);fx.portal(0,2,-40,ARACC[pl],1.2)}}
function bsBeh(e,dt,vz){const b=e.bs,d=e.d,B=BOSS[b.pl];b.t+=dt;
 for(let i=b.q.length-1;i>=0;i--){b.q[i].t-=dt;if(b.q[i].t<=0){const f=b.q[i].f;b.q.splice(i,1);f()}}
 if(b.st==='enter'&&b.pl===4)return vsIntro(e,dt);
 if(b.st==='enter'&&b.pl===0&&b.iq)return wfIntro(e,dt);
 if(b.st==='enter'&&b.pl===1&&b.iq)return niIntro(e,dt);
 if(b.st==='enter'&&b.pl===2&&b.iq)return vrIntro(e,dt);
 if(b.st==='enter'&&b.pl===3&&b.iq)return dsIntro(e,dt);
 if(b.st==='enter'){const u=Math.min(1,b.t/2.8);e.z=lerp(-46,-16,E.outC(u));if(b.pl!==4&&Math.random()<dt*30)fx.smoke(rnd(-2.5,2.5),.2,e.z+rnd(-1,1),PL.dust,1,1,{scroll:0});
  if(u>=1){b.st='idle';e.inv=false;b.cd=1;shake(.4);fovKick=3;fx.ring(e.x,.06,e.z,ARACC[b.pl],7,.7);fx.flash(e.x,2,e.z,ARACC[b.pl],5,.35);SND.ar('bossRoar',e.x);/* niente cartello col nome: lo presenta la barra della vita, che entra col ruggito (bhArm) */bhArm(.12);b.cd=bhDur(b.imp)+.25;if(b.vt)setTimeout(()=>{if(AR.boss===e)toast(b.mods.map(m=>bsModName(m)+': '+bsModText(m)).join(' · '),'warn')},1400)}return 0}
 if(b.armorBreakT>0)b.armorBreakT=Math.max(0,b.armorBreakT-dt);
 const amp=b.ph>1?2.3:1.5;if(b.dash){e.x=e.bx=damp(e.x,b.dash,7,dt)}else e.x=e.bx=damp(e.x,Math.sin(e.t*.42)*amp,1.4,dt);
 if(b.ph===1&&e.hp<e.hp0*(bsHas(b,'rabbioso')?.65:.5)){b.ph=2;b.st='rec';b.tt=1.2;arWarnHide();e.tchg=0;banner($t('Furia!','Rage!'),B.name);SND.ar('bossPhase',e.x);shake(.4);flashScreen(hex(ARACC[b.pl]),.45,.6);ui('bossH').classList.add('p2');
  fx.ring(e.x,.06,e.z,0xffffff,8,.6);for(let k=0;k<3;k++)fx.fire(e.x+rnd(-1.5,1.5),rnd(1,3),e.z+rnd(-1,1),1.2);bsSummon(e,2)}
 if(b.grind>0){b.grind-=dt;/* risucchio: tira il rover verso la corsia del boss; la ferraglia parte dalla trivella verso il rover con un po' di dispersione */
  if(!dying&&state==='play'){const dx=e.x-R.x;if(Math.abs(dx)>.12){const p=Math.sign(dx)*(b.ph>1?2.5:1.9)*dt;R.tx=clamp(R.tx+p,-XMAX,XMAX);if(dragId!=null)srx+=p}}
  b.gT-=dt;if(b.gT<=0&&!e.dead){b.gT=b.ph>1?.13:.17;const w=e.r.cut.matrixWorld.elements,a=Math.atan2(R.x-w[12],-w[14])+rnd(-.3,.3);bsShot(d,w[12],w[13]-.3,w[14]+.5,Math.sin(a)*11,Math.cos(a)*11,d.dmg*.32,0)}}
 if(b.sub&&b.st==='idle'){b.sub=0;e.inv=false}/* sicurezza: mai restare sotto la sabbia fuori dall'attacco */
 if(b.st==='idle'){b.cd-=dt;if(b.cd<=0&&!dying)bsPick(e)}
 else if(b.st==='tele'){b.tt-=dt;const u=1-b.tt/b.t0;e.tchg=u;
  if(b.atk==='lanes'||b.atk==='beam'||b.atk==='whip')b.lanes.forEach((x,i)=>{const w=arWarn(i),l=Math.max(.1,3-(e.z+2));w.visible=true;w.position.set(x,.05,(e.z+2+3)/2);w.scale.set(1.3,.02,l);w.userData.mat.opacity=(.18+.42*Math.abs(Math.sin(u*u*Math.PI*7)))*(.5+.5*u)});
  if(Math.random()<dt*20){const c=pick(B.lane);FXG.add({x:e.x+rnd(-1.5,1.5),y:rnd(.5,3.5),z:e.z+rnd(-1,1),vx:0,vy:rnd(.5,2),vz:0,life:.4,s0:.14,s1:0,c:CC(c),scroll:0})}
  if(b.tt<=0){e.tchg=0;bsExec(e)}}
 else if(b.st==='rec'){b.tt-=dt;if(b.tt<=0){b.st='idle';b.dash=0;b.cd=(b.ph>1?rnd(.7,1.2):rnd(1.3,2))*(bsHas(b,'rabbioso')?.75:1)*(b.imp?.7:1)}}
 return 0}
/* --- Strangoliana: fruste di liana che si abbattono sulle corsie e radici che si chiudono sotto il rover --- */
const VL=[];
function vlMk(){const g=new THREE.Group(),v=MS(0x4a5a1a),dk=MS(0x2a3a20),lf=M(0x3c9a2a),pk=MS(0xff3cac),seg=[];for(let i=0;i<16;i++){const sg=new THREE.Group();g.add(sg);const w=.42-i*.017;
  P('cyl6',i%2?v:dk,w,1.12,w,0,0,0,sg).rotation.x=Math.PI/2;if(i%3===1){const l=P('oct',lf,.42,.05,.75,.25,.08,0,sg);l.rotation.set(0,.4,-.6)}if(i%2===0)P('sph',pk,w*.5,w*.3,w*.5,0,-w*.4,0,sg);seg.push(sg)}
 P('cone',pk,.14,.4,.14,0,0,.7,seg[15]).rotation.x=Math.PI/2;g.userData.seg=seg;return g}
function vineLash(x,e,d,delay){VL.push({x,z0:e.z+1.6,t:-delay,d,m:null,hit:0,e})}
function vgMk(){const g=new THREE.Group(),c=[];P('cyl',MS(0x2a3a20),1.9,.04,1.9,0,.02,0,g);for(let i=0;i<7;i++){const a=i*.9,t=new THREE.Group();t.position.set(Math.cos(a)*.95,0,Math.sin(a)*.95);t.rotation.y=-a;g.add(t);
  P('cone',MS(0x4a5a1a),.22,1.4,.22,0,.7,0,t);P('cone',MS(0xff3cac),.08,.3,.08,0,1.45,0,t);P('oct',M(0x3c9a2a),.3,.04,.5,0,.5,.1,t).rotation.x=.6;c.push(t)}g.userData.c=c;return g}
const VG=[];function vineGrab(x,d,delay){VG.push({x,z:-.4,t:-delay,d,m:null,hit:0,w:null})}
function vineTick(dt){
 for(let i=VL.length-1;i>=0;i--){const o=VL[i];o.t+=dt;if(o.t<0)continue;if(!o.m){o.m=get('vlash',vlMk);o.m.position.set(0,0,0)}
  const seg=o.m.userData.seg,L=o.z0-(-.6)>0?0:0,len=2.2-o.z0,dz=(Math.abs(o.z0)+1.2)/16,t=o.t,sl=Math.min(1,t/.32),ret=t>.9?Math.min(1,(t-.9)/.5):0;
  for(let j=0;j<16;j++){const u=j/15,z=o.z0+u*(-o.z0+1.2)*(1-ret*.95),lag=clamp(sl*1.6-u*.6,0,1),y=(1-lag)*(3.2*Math.sin(u*Math.PI*.9)+1.2*(1-u))+.18+ret*u*.3;seg[j].position.set(o.x+Math.sin(u*9+t*6)*.06*(1-lag),y,z);seg[j].rotation.set(-(1-lag)*1.1*(1-u),0,Math.sin(u*7)*.1);seg[j].scale.set(1,1,dz*16/(1.12*16)*1.05)}
  if(!o.hit&&sl>=1){o.hit=1;shake(.32);fovKick=2;SND.boom(o.x,-1,.8,false);HAPT.play([18,30,12]);for(let k=0;k<10;k++){const z=lerp(o.z0,1,k/9);fx.smoke(o.x+rnd(-.5,.5),.2,z,0x2a3a20,1,.6,{vy:rnd(.5,1.5),life:.6,scroll:0});if(k%3===0)SG.add({x:o.x,y:.3,z,vx:rnd(-2,2),vy:rnd(1,3),vz:0,g:9,life:.5,s0:.08,s1:0,c:CC(0x8ad62a),k:1,scroll:0})}
   if(!dying&&Math.abs(R.x-o.x)<.95){if(hurt(o.d.dmg*.9,false)>0)esKnock(o.x,.9)}}
  if(t>1.45){put('vlash',o.m);VL.splice(i,1)}}
 for(let i=VG.length-1;i>=0;i--){const o=VG[i];o.t+=dt;if(o.t<0)continue;if(!o.m){o.m=get('vgrab',vgMk);o.m.position.set(o.x,0,o.z);o.w=get('vgring',()=>{const r=new THREE.Mesh(GEO.tor,new THREE.MeshBasicMaterial({color:0xff2a2a,transparent:true,opacity:.7,depthWrite:false}));r.rotation.x=Math.PI/2;return r});o.w.position.set(o.x,.06,o.z);o.w.scale.set(2.2,2.2,.5);SND.es('lock',o.x,o.z)}
  const t=o.t,c=o.m.userData.c,pre=.8;o.w.visible=t<pre+.1;o.w.material.opacity=.35+.4*Math.abs(Math.sin(t*14));
  const up=t<pre?t/pre*.25:t<pre+.12?.25+(t-pre)/.12*.75:t<pre+.8?1:Math.max(0,1-(t-pre-.8)/.4),cl=t<pre?0:Math.min(1,(t-pre)/.18);
  c.forEach((q,k)=>{q.scale.set(1,up,1);q.rotation.z=-cl*.85;q.position.y=-.2+up*.2});
  if(t<pre&&Math.random()<dt*25)fx.smoke(o.x+rnd(-.9,.9),.1,o.z+rnd(-.9,.9),0x2a3a20,1,.35,{vy:.8,life:.4,scroll:0});
  if(!o.hit&&t>=pre+.1){o.hit=1;shake(.2);SND.es('h_goo',o.x,o.z);if(!dying&&Math.abs(R.x-o.x)<1.05){if(hurt(o.d.dmg*.6,false)>0)stApply('visco',2.4)}}
  if(t>pre+1.25){put('vgrab',o.m);put('vgring',o.w);VG.splice(i,1)}}}
function vineClear(){for(const o of VL)if(o.m)put('vlash',o.m);for(const o of VG){if(o.m)put('vgrab',o.m);if(o.w)put('vgring',o.w)}VL.length=VG.length=0}
/* --- Divoraferro: gobbe di sabbia che corrono lungo una corsia e trivella che erutta alla fine --- */
const WM=[];
function wmMk(){const g=new THREE.Group(),sand=MS(0xc47a40);P('sph',sand,1.7,.6,2.3,0,0,0,g);P('sph',MS(0xa8662f),1.1,.42,1.5,0,.12,-.35,g);
 const f=new THREE.Group();g.add(f);for(let k=0;k<3;k++){const p=P('box',k%2?MS(0x5a2a12):MS(0x8a3a1a),.1,.62-k*.1,.5,0,.4,(k-1)*.48,f);p.rotation.x=-.45}P('box',GL(0xff2a2a),.12,.06,.1,0,.5,.62,f);g.userData.f=f;return g}
function wjMk(){const g=new THREE.Group(),st=MS(0x2b2f36);P('cyl',MS(0x7a3416),2.3,.7,2.3,0,-.2,0,g);P('cyl',MS(0x0a0605),1.8,.06,1.8,0,.16,0,g);P('sph',GL(0xff6a00),.9,.25,.9,0,.05,0,g);
 const c=new THREE.Group();c.position.y=.2;g.add(c);for(let k=0;k<12;k++){const a=k*Math.PI/6,t=P('cone',k%2?st:MS(0x5a5f68),.24,.62,.24,Math.cos(a)*.95,.25,Math.sin(a)*.95,c);t.rotation.set(Math.sin(a)*-.35,0,Math.cos(a)*.35)}
 g.userData.c=c;return g}
function wormMound(x,z0,T,delay,d){WM.push({x,z0,z:z0,T,t:-delay,d,m:null,j:null,ph:0,wi:WM.length%5})}
function wormTick(dt){for(let i=WM.length-1;i>=0;i--){const o=WM[i];o.t+=dt;if(o.t<0)continue;
 if(o.ph===0){if(!o.m){o.m=get('wmnd',wmMk);o.m.rotation.set(0,0,0);SND.ar('bossCall',o.x)}const u=Math.min(1,o.t/o.T);o.z=lerp(o.z0,-1.1,u*u*(1.6-.6*u));
  o.m.position.set(o.x+Math.sin(o.t*18)*.05,-.12+Math.sin(o.t*9)*.06,o.z);o.m.userData.f.rotation.z=Math.sin(o.t*6)*.15;
  const w=arWarn(o.wi),l=Math.max(.1,3-(o.z+.5));w.visible=true;w.position.set(o.x,.05,(o.z+.5+3)/2);w.scale.set(1.3,.02,l);w.userData.mat.opacity=(.2+.4*Math.abs(Math.sin(u*u*Math.PI*6)))*(.5+.5*u);
  if(Math.random()<dt*40)fx.smoke(o.x+rnd(-.8,.8),.2,o.z+rnd(-.6,.9),PL.dust,1,.7,{vy:rnd(1,2.2),vz:rnd(1,3),life:.7,scroll:0});if(Math.random()<dt*10)shake(.04);
  if(u>=1){o.ph=1;o.t2=0;put('wmnd',o.m);o.m=null;const ww=AR.warn[o.wi];if(ww)ww.visible=false;o.j=get('wjaw',wjMk);o.j.position.set(o.x,-2,-1.1);o.j.rotation.set(-.35,0,0);
   explode(o.x,.6,-1.1,0xff6a00,1.1,{debris:[0x5a2a12,0x2b2f36,0xc47a40]});for(let k=0;k<12;k++)fx.smoke(o.x+rnd(-1.2,1.2),.3,-1.1+rnd(-1,1),PL.dust,1,1.4,{vy:rnd(2,5),life:1,scroll:0});
   shake(.4);fovKick=3;SND.boom(o.x,-1,1.2,true);HAPT.play([30,40,20]);
   if(!dying&&Math.abs(R.x-o.x)<1){if(hurt(o.d.dmg*1.15,true)>0)esKnock(o.x,1.5)}}}
 else{o.t2+=dt;const u=o.t2,up=u<.22?E.outB(u/.22):u<.7?1:Math.max(0,1-(u-.7)/.45);o.j.position.y=-2+up*2.3;o.j.userData.c.rotation.y+=dt*16;
  const cl=u<.22?0:Math.min(1,(u-.22)/.18);o.j.userData.c.scale.set(1-cl*.35,1+cl*.2,1-cl*.35);
  if(u>1.2){put('wjaw',o.j);WM.splice(i,1)}}}}
function wormClear(){for(const o of WM){if(o.m)put('wmnd',o.m);if(o.j)put('wjaw',o.j);const w=AR.warn[o.wi];if(w)w.visible=false}WM.length=0}
function bsMinions(){return enemies.filter(e=>!e.dead&&!e.d.boss&&!e.d.crate).length}
/* Drago Scuoiato: le vene di magma pulsano col cuore; l'onda del battito risale le arterie del collo una vertebra dopo l'altra; brandelli che oscillano */
/* palpebra di crosta che si apre sulla vescica (scala relativa a quella di costruzione: prima veniva portata a 1 e gli occhi diventavano sfere nere enormi) */
function dsLid(o,open,px,py){const l=o.lid.userData.s0,p=o.pu.userData.s0;o.lid.scale.set(l.x,l.y*(1-open*.85),l.z);o.lid.position.y=.02+open*.09;o.pu.scale.set(p.x*px,p.y*py,p.z)}
const dsBp=x=>{const u=((x%1)+1)%1;return u<.1?1-u*3:u<.2?.7-(u-.1)*3:u<.28?.85:Math.max(0,.85-(u-.28)*6)};
function dsVeins(r,t,rate,bp,dt){if(r.veinM){const k=bp==null?dsBp(t*rate):bp;r.veinM.color.copy(r.veinM.userData.c0).multiplyScalar(.45+.8*k);
  r.nvm.forEach((m,i)=>{const q=bp==null?dsBp(t*rate-.09*(i+1)):bp*(1-i*.08);m.color.copy(m.userData.c0).multiplyScalar(.38+.95*q)})}
 if(r.wstr)for(const s of r.wstr){s.rotation.z=Math.sin(t*1.6+s.userData.ph)*.2+(s.userData.ph===1?.5:0);s.rotation.x=Math.sin(t*1.1+s.userData.ph*2)*.12}}
function bsPick(e){const b=e.bs,seq=b.pl===4?(b.imp?['fall','nova','hug','stars','nova','summon','lull','hug']:['fall','lull','hug','stars','volley','fall','summon','hug','lull','stars']):b.pl===3?(b.imp?['gaze','nova','scream','gaze','nova','summon','scream','lanes']:['gaze','scream','heart','volley','gaze','summon','scream','lanes']):b.pl===2?(b.imp?['whip','nova','grab','whip','nova','summon','grab','whip']:['whip','grab','ink','summon','whip','volley','grab','whip']):b.pl===0?(b.imp?['grind','nova','burrow','volley','nova','burrow','summon','grind']:['grind','burrow','volley','summon','burrow','lanes','rain','grind']):b.pl===1?(b.imp?['beam','nova','spin','summon','beam','nova','spin','beam']:['beam','summon','spin','beam','rain','spin','summon','beam']):b.imp?['volley','nova','lanes','rain','volley','nova','summon','lanes']:['volley','lanes','rain','summon','lanes','volley','rain','lanes'];if(bsHas(b,'impetuoso')&&b.pl!==1&&b.pl!==4){seq[2]='charge';seq[6]='charge'}if(bsHas(b,'evocatore'))seq[5]='summon';let a=b.forced||seq[b.seq++%seq.length];b.forced=0;if(a==='summon'&&bsMinions()>=(bsHas(b,'evocatore')?6:4))a='volley';
 const pli=LANES.reduce((bi,v,i)=>Math.abs(v-R.x)<Math.abs(LANES[bi]-R.x)?i:bi,0);if(a==='charge'){a='lanes';b.dash=clamp(R.x,-XMAX+1,XMAX-1);b.lanes=[LANES[pli]];b.chg=1}else b.chg=0;
 b.atk=a;b.st='tele';b.t0=b.tt=(b.chg?.65:a==='lanes'?(b.ph>1?1:1.25):a==='beam'?(b.ph>1?1.05:1.3):a==='spin'?.7:a==='fall'?(b.ph>1?.85:1):a==='lull'?.8:a==='hug'?(b.ph>1?.9:1.05):a==='stars'?.7:a==='gaze'?(b.ph>1?1.05:1.3):a==='scream'?.9:a==='heart'?.85:a==='whip'?(b.ph>1?.95:1.15):a==='grab'?.7:a==='ink'?.9:a==='grind'?.85:a==='burrow'?.95:a==='volley'?.75:a==='summon'?.9:a==='nova'?.85:.45)*(b.imp?.82:1);
 if(a==='gaze')b.gzX=R.x;
 if(a==='hug'){b.hw=1;b.hc=0;b.hgX=R.x;b.hgTr=0}
 if(a==='whip'){const n=b.ph>1?3:2,set=new Set([pli]);while(set.size<n)set.add(rint(0,4));b.lanes=[...set].map(i=>LANES[i])}
 if(a==='burrow'){const n=b.ph>1?2:1,set=new Set([pli]);while(set.size<n)set.add(rint(0,4));b.lanes=[...set].map(i=>LANES[i])}
 if(a==='beam'){const n=b.ph>1?3:2,set=new Set([pli]);while(set.size<n)set.add(rint(0,4));b.lanes=[...set].map(i=>LANES[i]);b.sweep=0}SND.ar('bossCharge',e.x,b.t0);
 if(a==='lanes'&&!b.chg){if(bsHas(b,'martellante')){let safe=rint(0,4);if(safe===pli)safe=(safe+rint(1,4))%5;const ids=[0,1,2,3,4].filter(i=>i!==safe);if(Math.random()<.5)ids.reverse();b.lanes=ids.map(i=>LANES[i]);b.sweep=1}else{const n=b.ph>1?3:2,set=new Set([pli]);while(set.size<n)set.add(rint(0,4));b.lanes=[...set].map(i=>LANES[i]);b.sweep=0}}}
function bsExec(e){const b=e.bs,d=e.d,B=BOSS[b.pl],mx=e.x,my=e.y+(d.my||2),mz=e.z+1.6;b.st='rec';b.tt=.7;
 if(b.atk==='volley'&&bsHas(b,'vorticoso')){const n=b.ph>1?20:14,dir=Math.random()<.5?1:-1;for(let k=0;k<n;k++)b.q.push({t:k*.06,f:()=>{if(e.dead)return;const a=dir*Math.sin(k/n*Math.PI*2)*.9,sx=e.x+Math.sin(a)*1.2;if(d.ek==='el')bsShot(d,sx,my,mz,Math.sin(a)*4,7,d.dmg*.6,1);else bsShot(d,sx,my,mz,Math.sin(a)*9,Math.cos(a)*9,d.dmg*.45,0);if(k%3===0){eFlash(sx,my,mz,B.lane[0],1.4,.12);SND.ar('bossShot',e.x)}}});e.pu=1;b.tt=n*.06+.5}
 else if(b.atk==='volley'){const burst=()=>{if(e.dead)return;const n=(b.ph>1?7:5)+(bsHas(b,'rabbioso')?2:0),base=Math.atan2(R.x-e.x,-mz);for(let k=0;k<n;k++){const a=base+(k/(n-1)-.5)*1.1;if(d.ek==='el')bsShot(d,e.x+Math.sin(a)*1.2,my,mz,Math.sin(a)*4,7,d.dmg*.7,1);else bsShot(d,e.x+Math.sin(a)*.8,my,mz,Math.sin(a)*10,Math.cos(a)*10,d.dmg*.55,0)}
   eFlash(e.x,my,mz,B.lane[0],2.4,.2);fx.spark(e.x,my,mz,B.lane[0],10,6);SND.ar('bossShot',e.x);e.pu=1};burst();b.q.push({t:.45,f:burst});if(b.ph>1)b.q.push({t:.9,f:burst});b.tt=1.1}
 else if(b.atk==='lanes'&&b.sweep){b.lanes.forEach((x,i)=>{b.q.push({t:i*.2,f:()=>{const w=AR.warn[i];if(w)w.visible=false;fx.beam(x,.7,e.z+2,3,B.lane[0],1.5,.4);fx.beam(x,.7,e.z+2,3,B.lane[1],.5,.35);for(let k=0;k<4;k++){const z=lerp(e.z+2,1.5,k/3);fx.flash(x,.4,z,B.lane[0],1.6,.16);fx.debris(x,.3,z,B.deb,2,4,.12)}shake(.15);SND.ar('bossSlam'+b.pl,x);if(!dying&&Math.abs(R.x-x)<.85&&!b.hitS){b.hitS=1;hurt(d.dmg,true)}}})});b.hitS=0;e.pu=1.4;b.tt=b.lanes.length*.2+.5}
 else if(b.atk==='lanes'){arWarnHide();let hit=false;for(const x of b.lanes){fx.beam(x,.7,e.z+2,3,B.lane[0],1.5,.5);fx.beam(x,.7,e.z+2,3,B.lane[1],.5,.42);
   for(let k=0;k<7;k++){const z=lerp(e.z+2,1.5,k/6);b.q.push({t:k*.035,f:()=>{fx.flash(x,.4,z,B.lane[0],1.8,.18);fx.debris(x,.3,z,B.deb,3,4,.14);if(k%2===0)fx.smoke(x,.3,z,PL.dust,1,.6,{scroll:0})}})}
   if(!dying&&!hit&&Math.abs(R.x-x)<.85){hit=true;b.q.push({t:.2,f:()=>hurt(d.dmg,true)})}}
  shake(.3);fovKick=2.5;lightX(0,1,-6,B.lane[0],4);PP.ca=Math.max(PP.ca,.6);SND.ar('bossSlam'+b.pl,e.x);e.pu=1.6;b.tt=.9}
 else if(b.atk==='rain'){const pl=LANES.reduce((v,l)=>Math.abs(l-R.x)<Math.abs(v-R.x)?l:v),xs=[R.x,...LANES.filter(l=>l!==pl).sort(()=>Math.random()-.5).slice(0,(b.ph>1?3:2)+(bsHas(b,'tempestoso')?2:0))];if(bsHas(b,'tempestoso'))xs.push(R.x+rnd(-.4,.4));xs.forEach((x,k)=>arHazard(x,k*(bsHas(b,'tempestoso')?.16:.25),e.type));SND.ar('bossCall',e.x);b.tt=1.4}
 else if(b.atk==='fall'){/* Vespera: i filamenti ricadono dal cielo uno dopo l'altro, il primo sul rover e poi a ventaglio sulle corsie; all'impatto una croce di luce */
  const n=(b.ph>1?7:5)+(bsHas(b,'tempestoso')?2:0),W=b.ph>1?.62:.75,gp=b.ph>1?.2:.26,sd0=Math.random()<.5?1:-1,xs=[R.x],ls=LANES.slice().sort((p,q)=>sd0*(p-q));
  for(const x of ls)if(xs.length<n&&Math.abs(x-R.x)>.5)xs.push(x+rnd(-.3,.3));while(xs.length<n)xs.push(rnd(-XMAX,XMAX));
  xs.forEach((x,k)=>{x=clamp(x,-XMAX,XMAX);VF.push({x,z:rnd(-.4,.3),t:-k*gp,W,dmg:d.dmg*.7,sd:x<e.x?-1:1,si:0,hit:0,e})});SND.ar('bossCall',e.x);b.tt=n*gp+W}
 else if(b.atk==='lull'){/* Vespera canta: archi di note che ondeggiano tutti insieme, il varco (una corsia) si sposta con l'arco */const A=b.ph>1?4:3,hy=e.r.ce.matrixWorld.elements[13]-.5;let last=-1;
  for(let k=0;k<A;k++)b.q.push({t:k*.85,f:()=>{if(e.dead)return;let gi;do gi=rint(0,4);while(gi===last);last=gi;const gx=LANES[gi],ph=rnd(0,6.28),sw=b.ph>1?1:.75,n=15;
   for(let i=0;i<n;i++){const x=lerp(-XMAX-.6,XMAX+.6,i/(n-1));if(Math.abs(x-gx)<1.05)continue;const s2=esFire(b.imp?'abisso':'nota',x,hy,e.z+1.6,{vx:0,vz:5.4,dmg:d.dmg*.4});s2.bx=x;s2.ph=ph;s2.sw=sw}
   SND.ar('vsLull',e.x);fx.ring(e.x,hy,e.z+1,0xd8fff0,3.5,.6)}});b.tt=A*.85+.6}
 else if(b.atk==='hug'){/* Vespera: le braccia di sotto si allungano sul mare, le mani si aprono ai lati del rover e applaudono sul punto fissato (VISCO); in furia due volte */
  const clap=t=>{b.q.push({t,f:()=>{if(!e.dead)b.hc=1}});b.q.push({t:t+.1,f:()=>{if(e.dead)return;const X=b.hgX;SG.flash(X,1.1,-.9,0xfff4e0,3.2,.3);SG.cross(X,1.2,-.9,0xfff4e0,3.4,.16,.5,1.1);fx.ring(X,.06,-.5,0xffd2b0,3.2,.45);
    shake(.35);fovKick=2.2;SND.ar('vsClap',X);HAPT.play([30,30,15]);if(!dying&&Math.abs(R.x-X)<.95){if(hurt(d.dmg*1.05,false)>0)stApply('visco',1.8)}}})};
  clap(0);if(b.ph>1){b.q.push({t:.5,f:()=>{if(!e.dead){b.hc=0;b.hgTr=.5}}});clap(1.15);b.q.push({t:1.65,f:()=>{b.hw=0;b.hc=0}});b.tt=2.05}else{b.q.push({t:.5,f:()=>{b.hw=0;b.hc=0}});b.tt=1.1}}
 else if(b.atk==='stars'){/* Vespera apre gli occhi: una costellazione si disegna a terra attorno al rover e si accende (EMP); il varco tra le due catene e' l'unico punto sicuro */
  b.cs=vsCons(b.ph>1?.75:.85);if(b.ph>1)b.q.push({t:1.3,f:()=>{if(!e.dead)b.cs=vsCons(.75)}});SND.ar('bossCharge',e.x,.8);b.tt=b.ph>1?2.4:1.15}
 else if(b.atk==='gaze'){/* Drago Scuoiato: gli occhi del collo bruciano il punto fissato alla fine della mira, uno dopo l'altro */const tx=b.gzX;let hit=false;
  e.r.neyes.forEach((o,k)=>b.q.push({t:k*.07,f:()=>{if(e.dead)return;const w=o.ey.matrixWorld.elements;SG.beam(w[12],w[13],w[14],tx,.4,.4,0xff9a2f,.5,.45,1);SG.beam(w[12],w[13],w[14],tx,.4,.4,0xffffff,.14,.3,1);eFlash(tx,.4,.4,0xff9a2f,1.6,.15);fx.smoke(tx+rnd(-.3,.3),.2,rnd(-.4,.8),0x2a1a1a,1,.6,{vy:1,life:.7,scroll:0});
   if(!dying&&!hit&&Math.abs(R.x-tx)<.8){hit=true;if(hurt(d.dmg*.85,false)>0)stApply('fuoco',2.2,{dps:d.dmg*.05})}}}));shake(.22);SND.ar('bossShot',e.x);b.tt=.9}
 else if(b.atk==='scream'){/* urlo: onde di fiammelle pallide in fila sulle corsie, ognuna lascia libera una corsia diversa */const W=b.ph>1?4:3,my=e.r.head.matrixWorld.elements[13];let last=-1;
  for(let w=0;w<W;w++)b.q.push({t:w*.5,f:()=>{if(e.dead)return;let gap;do gap=rint(0,4);while(gap===last);last=gap;for(let k=0;k<5;k++)if(k!==gap)esFire(b.imp?'abisso':'grido',LANES[k],my-.6,e.z+1.2,{vx:0,vz:9.5,dmg:d.dmg*.45});fx.ring(e.x,my,e.z+1,0xfff07a,5,.5);shake(.12)}});
  PP.ca=Math.max(PP.ca,.6);fovKick=2.5;SND.ar('bossCall',e.x);b.tt=W*.5+.5}
 else if(b.atk==='heart'){/* il cuore batte tre volte: a ogni battito un'onda e pozze di lava davanti al rover */const N=b.ph>1?4:3;for(let k=0;k<N;k++)b.q.push({t:k*.55,f:()=>{if(e.dead)return;const w=e.r.core.matrixWorld.elements;fx.ring(w[12],.2,w[14],0xff6a00,6,.6);eFlash(w[12],w[13],w[14],0xff6a00,3,.2);shake(.18);SND.ar('bossSlam3',e.x);HAPT.play([20,40,12]);
   for(let j=0;j<2;j++){const x=j?R.x:LANES[rint(0,4)],z=rnd(-6,-2.5);esZone('lava',x,z,.95,3.2,d.dmg*.4);for(let q=0;q<6;q++)SG.add({x,y:.3,z,vx:rnd(-2,2),vy:rnd(2,4),vz:rnd(-1,1),g:10,life:.6,s0:.08,s1:0,c:CC(0xff9a2f),k:1.2,scroll:0})}}});b.tt=N*.55+.5}
 else if(b.atk==='whip'){/* Strangoliana: una frusta di liana si abbatte su ogni corsia segnata, dal boss fino al rover */arWarnHide();b.lanes.forEach((x,i)=>vineLash(x,e,d,i*.12));e.pu=1.2;b.tt=1.1;SND.ar('bossSlam2',e.x)}
 else if(b.atk==='grab'){/* radici che spuntano sotto il rover e si chiudono: INVISCHIATO; in furia una seconda trappola sulla corsia vicina */vineGrab(R.x,d,0);if(b.ph>1)vineGrab(clamp(R.x+(Math.random()<.5?-1.7:1.7),-XMAX,XMAX),d,.45);b.tt=1.3}
 else if(b.atk==='ink'){/* mantello gonfio: il sifone spruzza grumi d'inchiostro ad arco sulle corsie */const n=b.ph>1?5:4,w=e.r.siph.matrixWorld.elements;for(let k=0;k<n;k++)b.q.push({t:k*.12,f:()=>{if(e.dead)return;const s2=esFire('inchiostro',w[12],w[13],w[14]+.3,{dmg:d.dmg*.55});esLob(s2,k===0?R.x:rnd(-XMAX,XMAX),rnd(-2.5,.5),1.05,3.2);eFlash(w[12],w[13],w[14],0x8ad62a,1,.12);fx.smoke(w[12],w[13],w[14],0x1a2a12,2,.5,{vy:1,life:.6,scroll:0})}});SND.ar('bossShot',e.x);b.tt=1.2}
 else if(b.atk==='grind'){/* Divoraferro: aspira (il rover viene tirato verso la sua corsia) e sputa ferraglia tritata, vedi bsBeh */b.grind=b.ph>1?2.6:2.1;b.gT=.25;e.pu=1;SND.ar('bossCharge',e.x,b.grind);b.tt=b.grind+.4}
 else if(b.atk==='burrow'){/* Divoraferro: si inabissa, una gobba di sabbia corre lungo la corsia e alla fine erutta la trivella (wormTick) */const T=b.ph>1?1.05:1.3,gap=.35;b.sub=1;e.inv=true;
  b.lanes.forEach((x,i)=>wormMound(x,e.z+2.5,T,i*gap,d));const end=T+(b.lanes.length-1)*gap+1;b.q.push({t:end,f:()=>{b.sub=0;e.inv=false;shake(.25);fovKick=2;SND.ar('bossRise',e.x);for(let k=0;k<10;k++)fx.smoke(e.x+rnd(-2.5,2.5),.3,e.z+rnd(-1.5,1.5),PL.dust,1,1.4,{scroll:0})}});b.tt=end+.5;SND.ar('bossSlam0',e.x)}
 else if(b.atk==='beam'){/* Serafino aperto: un raggio dal nucleo a ogni corsia segnata, colpisce chi ci resta sopra (GELO) */arWarnHide();const w=e.r.body.matrixWorld.elements,cx=w[12],cy=w[13],cz=w[14];let hit=false;
  b.lanes.forEach((x,i)=>{b.q.push({t:i*.07,f:()=>{if(e.dead)return;SG.beam(cx,cy,cz,x,.45,3.5,B.lane[0],1.2,.6,1);SG.beam(cx,cy,cz,x,.45,3.5,0xffffff,.34,.42,1.1);SG.flash(cx,cy,cz,0xdff6ff,2.6,.25);
   for(let k=0;k<6;k++){const z=lerp(e.z+2,1.5,k/5);b.q.push({t:k*.03,f:()=>{eFlash(x,.4,z,B.lane[0],1.5,.18);fx.debris(x,.3,z,B.deb,2,4,.12)}})}
   if(!dying&&!hit&&Math.abs(R.x-x)<.85){hit=true;if(hurt(d.dmg,false)>0)stApply('gelo',1.4)}}})});
  shake(.3);fovKick=2.5;PP.ca=Math.max(PP.ca,.5);lightX(0,1,-6,B.lane[0],4);SND.ar('bossSlam1',e.x);e.pu=1.4;b.tt=1.05}
 else if(b.atk==='spin'){/* Serafino che ruota: bracci di gemme a spirale in ogni direzione (bullet hell), in furia piu' bracci e verso invertito a meta' */
  const D=b.ph>1?3:2.4,arms=b.ph>1?5:4,stp=b.ph>1?.1:.09,n=Math.round(D/stp),o0=rnd(0,6.28);b.spin=D;
  for(let k=0;k<n;k++)b.q.push({t:k*stp,f:()=>{if(e.dead)return;const w=e.r.body.matrixWorld.elements,dir=b.ph>1&&k>n/2?-1:1,base=o0+(dir>0?k:n-k)*.22*dir;
   for(let j=0;j<arms;j++){const a=base+j*Math.PI*2/arms,ca=Math.cos(a),sa=Math.sin(a);bsShot(d,w[12]+sa*1.9,w[13]-.3,w[14]+ca*1.9,sa*6.2,ca*6.2,d.dmg*.3,0)}if(k%4===0)SND.ar('bossShot',e.x)}});e.pu=1;b.tt=D+.5}
 else if(b.atk==='nova'){/* Ascesa: onde di sfere dell'abisso a ventaglio largo, sfalsate di mezzo passo tra un'onda e l'altra */const W=b.ph>1?3:2;
  for(let w=0;w<W;w++)b.q.push({t:w*.5,f:()=>{if(e.dead)return;const n=15,off=(w%2)*.5;for(let k=0;k<n;k++){const a=((k+off)/(n-.5)-.5)*2.5;bsShot(d,e.x+Math.sin(a)*1.4,my,mz+Math.cos(a)*.4,Math.sin(a)*8.5,Math.cos(a)*8.5,d.dmg*.5,0)}
   eFlash(e.x,my,mz,0xb0001a,3,.25);fx.ring(e.x,my,e.z,0x8a0010,6,.6);SND.ar('bossShot',e.x);shake(.15)}});e.pu=1.4;b.tt=W*.5+.6}
 else bsSummon(e,(b.ph>1?4:3)+(bsHas(b,'evocatore')?1:0))}
function bsSummon(e,n){const B=BOSS[e.bs.pl];for(let k=0;k<n;k++){const x=clamp(e.x+(k-(n-1)/2)*1.8,-XMAX,XMAX),z=e.z+2.5,t=B.minion[k%2];fx.portal(x,1.1,z,ARACC[e.bs.pl],.6);
  e.bs.q.push({t:.35+k*.12,f:()=>{if(state!=='play')return;const m=spawnE(t,x,z,{w:0});if(m&&bsHas(e.bs,'evocatore')){m.hp*=2.2;m.hp0=m.hp;m.elite=1}fx.flash(x,1,z,ARACC[e.bs.pl],2,.25)}})}SND.warp(e.x,e.z);e.pu=1.2}
function bsAnim(e,dt,yy){const b=e.bs,r=e.r,c=e.chg,ph2=b&&b.ph>1;if(r.xOrb.visible){r.xOrb.rotation.y+=dt*(ph2?2.6:1.4);r.xOrb.children.forEach((o,i)=>o.rotation.y+=dt*3)}if(r.xHorn.visible)r.xHorn.children.forEach((h,i)=>{if(h.geometry===GEO.sph)h.scale.setScalar(.12*(1+.4*Math.sin(T*6+i)+c))});if(r.core)r.core.scale.setScalar((1+.15*Math.sin(e.t*(ph2?10:5))+c*.6)*(r.core===r.iris?1:1));
 if(b.pl===0){/* Divoraferro: onda lungo gli anelli, testa che si impenna e sbatte, trivella che accelera, si inabissa (r.dv) */
  if(b.st==='enter'&&b.iq){/* ingresso cinematico (wfIntro): pose comandate da b.idv/irear/ilg/idr/eyN/icore, duna che si gonfia (b.isw) */e.m.visible=!!b.ivis;e.m.scale.y*=.22+.78*b.isw;
   r.dv=b.idv;r.wb.position.y=-r.dv*5.2;r.wb.position.z=-r.dv*.8;r.segs.forEach((sg,i)=>{sg.rotation.x=sg.userData.b0+Math.sin(e.t*1.7-i*.7)*.05+(i>2?b.irear+b.ilg*.16:0);sg.rotation.z=Math.sin(e.t*.9-i*.55)*.07});
   r.head.rotation.y=damp(r.head.rotation.y,clamp(Math.atan2(R.x-e.x,-e.z)*.7,-.45,.45),3,dt);r.cutV=b.idr;r.cut.rotation.y+=dt*r.cutV;r.roll[0].rotation.x+=dt*r.cutV*1.4;r.roll[1].rotation.x-=dt*r.cutV*1.4;
   r.eyes.forEach((o,i)=>o.visible=i<b.eyN);r.core.scale.setScalar(Math.max(.01,b.icore*(1+.15*Math.sin(e.t*9))));return yy}
  const tl=b.st==='tele',sl=b.atk==='lanes',bu=b.atk==='burrow',gr=b.grind>0;
  const dvT=b.sub?1:(bu&&tl&&c>.55)?1:0;r.dv=damp(r.dv,dvT,dvT>r.dv?5:2.2,dt);r.wb.position.y=-r.dv*5.2;r.wb.position.z=-r.dv*.8;
  const rear=tl&&(sl||bu)?-(bu?Math.min(1,c*1.8):c)*.22:b.st==='rec'&&sl?.12:0,lunge=gr?.08+Math.sin(e.t*30)*.015:0;
  r.segs.forEach((sg,i)=>{sg.rotation.x=sg.userData.b0+Math.sin(e.t*1.7-i*.7)*.05+(i>2?rear+lunge:0);sg.rotation.z=Math.sin(e.t*.9-i*.55)*.07});
  r.head.rotation.y=damp(r.head.rotation.y,clamp(Math.atan2(R.x-e.x,-e.z)*.7,-.45,.45),3,dt);
  const cs=gr?(ph2?18:14):tl&&(b.atk==='grind'||b.atk==='volley')?3+c*12:1.3;r.cutV=damp(r.cutV||1,cs,4,dt);r.cut.rotation.y+=dt*r.cutV;r.roll[0].rotation.x+=dt*r.cutV*1.4;r.roll[1].rotation.x-=dt*r.cutV*1.4;
  const ey=(Math.sin(e.t*(gr?20:3))>-.3)||tl;r.eyes.forEach(o=>o.visible=ey);
  if(r.dv>.05&&r.dv<.95&&Math.random()<dt*30)fx.smoke(e.x+rnd(-2.5,2.5),.3,e.z+rnd(-1.5,1.5),PL.dust,1,1.2,{scroll:0});
  if(gr){const w=r.cut.matrixWorld.elements;if(Math.random()<dt*45){const a=rnd(0,6.28),rd=rnd(2.6,3.8),dx=Math.cos(a)*rd,dy=Math.sin(a)*rd*.7;SG.add({x:w[12]+dx,y:Math.max(.3,w[13]+dy),z:w[14]+2,vx:-dx/.3,vy:-dy/.3,vz:-6.6,life:.3,s0:.05,s1:.02,c:CC(Math.random()<.5?0xffb000:0xc47a40),k:1,scroll:0})}
   if(Math.random()<dt*14)fx.smoke(R.x+rnd(-1.5,1.5),.2,rnd(-3,-8),PL.dust,1,.5,{vx:(e.x-R.x)*.8,vz:-7,vy:.4,life:.6,scroll:0})}
  else if(Math.random()<dt*3)fx.smoke(e.x+rnd(-1.4,1.4),rnd(1.5,3.5),e.z+rnd(-.5,.5),PL.dust,1,.4,{vy:-1.2,life:.8,scroll:0})}
 else if(b.pl===1){/* Serafino: si apre a loto per i raggi (petali in fuori e inclinati), ruota per il bullet hell, resta chiuso per evocare */
  if(b.st==='enter'&&b.iq){/* ingresso cinematico (niIntro): petali in volo b.pa, apertura b.iop, nucleo b.icore/b.ich, base b.ibase, aureola b.iorb */e.m.visible=!!b.ivis;const o=b.iop,t=b.ct;
   for(let k=0;k<12;k++){const q=r.pet[k],a=b.pa&&b.pa[k];let x=o*1.4,y=q.s*o*.3,z=0,rx=q.s*o*.25,ry=0,rz=-q.s*o*1.15,sc=1;
    if(a){const u=(t-a.t0)/a.d;if(u<=0)sc=.001;else if(u<1){const f=1-E.outC(u);x+=a.x*f;y+=a.y*f;z+=a.z*f;rx+=a.rx*f;ry+=a.ry*f;rz+=a.rz*f;sc=Math.min(1,u*2.5)}}
    q.p.position.set(x,y,z);q.p.rotation.set(rx,ry,rz);q.p.scale.setScalar(Math.max(.001,sc))}
   r.op=o;r.core.scale.setScalar(Math.max(.001,(.2+b.icore)*(1+.15*Math.sin(e.t*8))));r.coreH.userData.i=b.ich;r.body.rotation.y+=dt*b.ispin;r.body.position.y=2.6+Math.sin(e.t*1.3)*.12*b.ibob;r.body.rotation.z=Math.sin(e.t*.7)*.05;
   r.orb.scale.setScalar(Math.max(.001,b.iorb));r.orb.rotation.y-=dt*(.6+b.ispin*.5);r.base.scale.setScalar(Math.max(.001,b.ibase));r.base.rotation.y+=dt*(.2+b.ispin*.1);return yy}
  const tele=b.st==='tele',bm=b.atk==='beam',tgt=bm&&(tele||(b.st==='rec'&&b.tt>.35))?1:b.spin>0?.22:b.atk==='summon'&&tele?.1:0;
  r.op=damp(r.op,tgt,tgt>r.op?(tele?3:6):4.5,dt);const o=r.op;for(const q of r.pet){q.p.position.set(o*1.4,q.s*o*.3,0);q.p.rotation.set(q.s*o*.25,0,-q.s*o*1.15)}r.core.scale.setScalar((.45+o*.75)*(1+.15*Math.sin(e.t*8)));
  if(b.spin>0){b.spin-=dt;r.spin=damp(r.spin,ph2?9:6.5,4,dt)}else r.spin=damp(r.spin,.45,2,dt);r.body.rotation.y+=dt*r.spin;
  r.body.position.y=2.6+Math.sin(e.t*1.3)*.12;r.body.rotation.z=Math.sin(e.t*.7)*.05;r.orb.rotation.y-=dt*(1.1+r.spin*.35);r.base.rotation.y+=dt*(.35+r.spin*.08);
  r.coreH.userData.i=.04+o*.8+(tele&&bm?c*.5:0)+(b.spin>0?.25:0);
  if(tele&&bm&&Math.random()<dt*40){const w=r.body.matrixWorld.elements,a=rnd(0,6.28),rr=rnd(2.4,3.4),dx=Math.cos(a)*rr,dy=rnd(-1.4,1.4),dz=Math.sin(a)*rr*.6;
   SG.add({x:w[12]+dx,y:w[13]+dy,z:w[14]+dz,vx:-dx/.32,vy:-dy/.32,vz:-dz/.32,life:.32,s0:.06,s1:.02,c:CC(0xdff6ff),k:1.2,scroll:0})}}
 else if(b.pl===2){/* Strangoliana: fruste che ondeggiano come tentacoli, quelle davanti si alzano per la frustata, mantello che respira e si gonfia per l'inchiostro */
  if(b.st==='enter'&&b.iq){/* ingresso cinematico (vrIntro): mantello sommerso b.idep, gonfio b.iinf, palpebre b.ilid, liane che sfondano la palude (b.ta: t0 salita, sl abbattuta) */e.m.visible=!!b.ivis;const t=b.ct,inf=b.iinf;
   r.mant.position.y=1.15-b.idep;r.mant.scale.set(1+.04*Math.sin(e.t*2)+inf*.24,1+.05*Math.sin(e.t*2+1)+inf*.14,1+.04*Math.sin(e.t*2)+inf*.24);r.mant.rotation.y=Math.sin(e.t*.6)*.08;
   r.eye.rotation.y=damp(r.eye.rotation.y,clamp(Math.atan2(R.x-e.x,-e.z),-.5,.5),4,dt);const op=.32*b.ilid;r.lids[0].position.y=op;r.lids[1].position.y=-op;
   r.ten.forEach((tn,k)=>{const a=b.ta&&b.ta[k],tg=tn.segs[0].parent;let st=0,dep=0;if(a){const u=(t-a.t0)/a.d;dep=u<=0?VRD:u<1?VRD*(1-E.outC(u)):0;st=1;const v=(t-a.sl)/.2;if(v>0)st=v<1?1-v*v:0;if(Math.cos(tn.a)>.2)st*=1-(b.ibow||0)}
    tg.position.y=.3-dep;const sw=Math.sin(t*2.6)*.32,sw2=Math.sin(t*2.1+k*.3)*.12;
    tn.segs.forEach((sg,j)=>{const rest=sg.userData.b0+Math.sin(e.t*2.2-j*.8+k)*.12*(j?1:.3),up=j===0?-1.42:j<5?.05+Math.sin(t*3-j*.7+k)*.08:-.32;sg.rotation.x=lerp(rest,up,st);sg.rotation.y=lerp(Math.sin(e.t*1.6-j*.6+k*1.7)*.16,sw*(j/6)+sw2,st)})});
   return yy}
  const tl=b.st==='tele',wh=b.atk==='whip',gb=b.atk==='grab',ik=b.atk==='ink';const inf=tl&&ik?c:b.st==='rec'&&ik?Math.max(0,b.tt-.4):0;
  r.mant.scale.set(1+.04*Math.sin(e.t*2)+inf*.22,1+.05*Math.sin(e.t*2+1)+inf*.12,1+.04*Math.sin(e.t*2)+inf*.22);r.mant.rotation.y=Math.sin(e.t*.6)*.08;
  r.eye.rotation.y=damp(r.eye.rotation.y,clamp(Math.atan2(R.x-e.x,-e.z),-.5,.5),4,dt);const bl=(e.t%3.4)<.14||tl&&gb?1:0,op=.32*(1-bl);r.lids[0].position.y=op;r.lids[1].position.y=-op;
  const rise=tl&&wh?c:b.st==='rec'&&wh?-Math.max(0,(b.tt-.5)*1.4):0;
  r.ten.forEach((t,k)=>{const fr=t.front;t.segs.forEach((sg,j)=>{let x=sg.userData.b0+Math.sin(e.t*2.2-j*.8+k)*.12*(j?1:.3);if(gb&&tl)x+=j?.18:.25;if(fr&&j>0)x+=-rise*.32;if(fr&&j===0)x-=rise*.9;sg.rotation.x=x;sg.rotation.y=Math.sin(e.t*1.6-j*.6+k*1.7)*.16})});
  if(tl&&gb&&Math.random()<dt*20)fx.smoke(R.x+rnd(-.6,.6),.15,rnd(-1.2,0),0x2a3a20,1,.4,{vy:rnd(.6,1.4),life:.5,scroll:0})}
 else if(b.pl===3){/* Drago Scuoiato: movimenti a scatti (tic), testa piegata di lato, occhi del collo che sbattono fuori tempo e si aprono tutti per lo sguardo,
     mandibola che si divide per l'urlo e scopre il volto, costole che si aprono sul cuore */
  if(b.st==='enter'&&b.iq){/* ingresso cinematico (dsIntro): pozzo b.ipit, profondita' b.idep, bracci b.iar, testa che penzola b.ihang / scatta b.ihx b.itz, mandibola b.ijaw, costole b.irib, ali b.iwg, battito b.ihb, occhi b.eyN */
   e.m.scale.multiplyScalar(b.ipit);r.tor.position.y=-.3-b.idep;const hg=b.ihang;
   r.neck.forEach((sg,i)=>{sg.rotation.x=sg.userData.b0+hg*(i<3?.12:.06)+Math.sin(e.t*1.1-i*.6)*.03;sg.rotation.y=0;sg.rotation.z=hg*(i<4?.3:.12)});
   r.head.rotation.x=-.25+hg*.5+b.ihx;r.head.rotation.z=b.itz+hg*.5;r.head.rotation.y=hg?0:clamp(Math.atan2(R.x-e.x,-e.z)*.8,-.6,.6);
   const jo=b.ijaw;r.jaw.rotation.x=jo*.9;r.mand.forEach((m,i)=>m.rotation.y=(i?-1:1)*jo*.55);r.face.scale.setScalar(.01+Math.max(0,jo-.35)*1.5);
   r.ribs.forEach(rb=>rb.rotation.z=rb.userData.z0+rb.userData.sd*b.irib*.7);
   const cs=1+b.ihb*.2+b.irib*.22;r.core.scale.set(1.05*cs,1.2*cs,cs);r.coreH.userData.i=.1+b.ihb*.5+b.irib*.35;
   r.wings.forEach((w,i)=>{w.rotation.x=Math.sin(e.t*1.3+i)*.04;w.rotation.z=(i?-1:1)*(-.1+b.iwg)});
   r.arms.forEach((a,i)=>{a.rotation.x=b.iar?b.iar[i]:0;a.userData.h.rotation.x=Math.sin(e.t*2.3+i)*.12});
   r.neyes.forEach((o,k)=>{const open=k<b.eyN?.95:0;dsLid(o,open,1,1);o.gl.userData.i=open*.22});
   dsVeins(r,e.t,1,.15+b.ihb*.85+b.irib*.4,dt);return yy}
  const tl=b.st==='tele',rc=b.st==='rec',gz=b.atk==='gaze',sc=b.atk==='scream',ht=b.atk==='heart',ln=b.atk==='lanes';
  b.twT=(b.twT||0)-dt;if(b.twT<=0){b.twT=rnd(1,3.5);b.twx=rnd(-.18,.18);b.twy=rnd(-.35,.35);b.twz=rnd(-.45,.45)}
  r.neck.forEach((sg,i)=>{sg.rotation.x=damp(sg.rotation.x,sg.userData.b0+Math.sin(e.t*1.1-i*.6)*.05+(i>2?b.twx*.4:0)-(tl&&sc?c*.07:0),9,dt);sg.rotation.y=damp(sg.rotation.y,b.twy*.18+Math.sin(e.t*.7-i*.4)*.06,7,dt)});
  r.head.rotation.z=damp(r.head.rotation.z,gz&&tl?0:b.twz,6,dt);r.head.rotation.x=damp(r.head.rotation.x,-.25+(sc?(tl?-c*.45:rc&&b.tt>.4?.3:0):0)+(b.twT>(b.twT0||0)?0:0),sc&&rc?14:6,dt);r.head.rotation.y=damp(r.head.rotation.y,clamp(Math.atan2(R.x-e.x,-e.z)*.8,-.6,.6),gz?8:3,dt);
  const jo=sc&&(tl||rc&&b.tt>.4)?(tl?c:1):(b.st==='idle'?.08+.05*Math.sin(e.t*3):.15);r.jaw.rotation.x=jo*.9;r.mand.forEach((m,i)=>m.rotation.y=(i?-1:1)*jo*.55);r.face.scale.setScalar(.01+Math.max(0,jo-.35)*1.5);
  const ro=ht&&(tl||rc&&b.tt>.3)?(tl?c:1):0;r.ribs.forEach(rb=>rb.rotation.z=rb.userData.z0+rb.userData.sd*ro*.7);
  const beat=(e.t*(ph2?1.7:1.2))%1,bp=beat<.1?1:beat<.2?.4:beat<.28?.85:0;const cs=1+bp*.15+ro*.22;r.core.scale.set(1.05*cs,1.2*cs,cs);r.coreH.userData.i=.12+bp*.3+ro*.35;dsVeins(r,e.t,ph2?1.7:1.2,ro>.5?1:null,dt);
  /* si trascina: ogni tanto si tira avanti con le braccia e ricade indietro */const lr=b.st==='idle'&&!ln?Math.max(0,Math.sin(e.t*.85))**3:0;r.tor.position.z=damp(r.tor.position.z,lr*.12,6,dt);
  r.wings.forEach((w,i)=>{w.rotation.x=Math.sin(e.t*1.3+i)*.06+(Math.random()<dt*2?rnd(-.12,.12):0);w.rotation.z=(i?-1:1)*(-.1+(sc&&tl?c*.35:0)+(ht&&(tl||rc)?.2:0))});
  r.arms.forEach((a,i)=>{a.rotation.x=damp(a.rotation.x,(ln?(tl?-c*.9:rc?.12:0):0)+Math.sin(e.t*1.7+i*2)*.04-lr*.18,ln&&rc?18:6,dt);a.userData.h.rotation.x=Math.sin(e.t*2.3+i)*.12});
  const op=gz&&(tl||rc&&b.tt>.3);r.neyes.forEach((o,k)=>{const bl=((e.t*o.sp+o.ph)%1)<.06,open=op?1:bl?0:.9-.4*Math.sin(e.t*.5+o.ph);dsLid(o,open,op?.6:1,op?1.3:1);o.gl.userData.i=open*(op?.5:.16)});
  if(gz&&tl){b.gzT=(b.gzT||0)-dt;if(b.gzT<=0){b.gzT=.05;const lock=c>.75;if(!lock)b.gzX=damp(b.gzX==null?R.x:b.gzX,R.x,10,.05);for(const o of r.neyes){const w=o.ey.matrixWorld.elements;SG.beam(w[12],w[13],w[14],b.gzX,.4,.4,0xff2a2a,lock?.1:.04,.07,lock?1.2:.7)}}}
  if(Math.random()<dt*(SV.fx?7:3)){const a=rnd(0,6.28),q=rnd(.5,2.3);SG.add({x:e.x+Math.cos(a)*q,y:.3,z:e.z+Math.sin(a)*q,vx:rnd(-.3,.3),vy:rnd(1.2,2.6),vz:rnd(-.2,.2),g:-.4,life:rnd(1,1.8),s0:rnd(.05,.09),s1:0,c:CC(0xff9a2f),k:1,scroll:0})}}
 else{/* Vespera: fluttua sopra il mare; l'anello gira piano, i petali respirano, gli occhi sbattono fuori tempo, il grande occhio segue il rover,
     le lame si alzano prima che i filamenti ricadano, le zampe restano piantate nel mare e si chiudono a tenaglia sull'artiglio */
  const tl=b.st==='tele',rc=b.st==='rec',at=b.atk,d=e.d,p2=b.ph>1;
  const ent=b.st==='enter';if(ent){yy+=b.iy||0;r.skyK=b.isk==null?1:b.isk;const sc=b.isc||1,sq=Math.sqrt(sc);r.vg.scale.set(.86/sq,.86*sc,.86/sq)}else{r.skyK=damp(r.skyK==null?1:r.skyK,0,1.5,dt);if(r.vg.scale.y!==.86)r.vg.scale.setScalar(.86)}
  if(Math.abs(r.skyK-(r.skyL==null?-1:r.skyL))>.004){r.skyL=r.skyK;vsSky(r.skyK)}
  yy+=.35+Math.sin(e.t*.9)*.15;r.cen.rotation.z=Math.sin(e.t*.45)*.03;
  const sing=at==='lull'&&(tl||rc&&b.tt>.4),fast=at==='stars'&&tl?1+c*3:1;r.spin=damp(r.spin||1,(sing?.3:1)*(p2?1.8:1)*fast,3,dt);
  r.ring.rotation.z+=dt*.25*r.spin;r.pet.forEach((pg,i)=>{const q=1+.025*Math.sin(e.t*1.3+i*2)+(sing?.03*Math.sin(e.t*20+i):0);pg.scale.set(q,1/q,1)});
  /* grande occhio */
  r.ceF.rotation.y=damp(r.ceF.rotation.y,clamp(Math.atan2(R.x-e.x,-e.z)*1.1,-.5,.5),3,dt);
  const opn=ent?!!b.ceO:p2||((at==='stars'||at==='fall'||at==='volley')&&(tl||rc&&b.tt>.3)),cls=ent?!b.ceO:sing;r.eo=damp(r.eo||0,opn?1:cls?0:.6,opn?7:3,dt);
  if(r.eo>.85&&!r.eoL){r.eoL=1;SND.ar('vsOpen',e.x);const w=r.ce.matrixWorld.elements;SG.cross(w[12],w[13],w[14]+.3,0xfff4e0,2.2,.1,.45,1)}else if(r.eo<.4)r.eoL=0;
  r.ceBl=(r.ceBl||0)-dt;if(r.ceBl<=0&&!opn&&!cls)r.ceBl=rnd(2.5,5);const bk=r.ceBl>0&&r.ceBl<.12?.1:1;r.ce.scale.y=damp(r.ce.scale.y,Math.max(.06,(.1+r.eo*.9)*bk),12,dt);
  r.pup.scale.set(.07*(1+r.eo*.5),.2*(1-.3*r.eo),.04);r.part=damp(r.part||0,p2?1:0,3,dt);r.inner.scale.setScalar(.01+r.part*(1+.1*Math.sin(e.t*6)));r.inner.rotation.z-=dt*.8;
  r.weyes.forEach((o,i)=>{const bl=((e.t*o.sp+o.ph)%1)<.07,op=ent?((b.ieye||0)*r.weyes.length>((i*7)%r.weyes.length)+.5?1:0):sing?0:opn?1:bl?0:.85;o.lid.scale.y=damp(o.lid.scale.y,.08+op*.92,14,dt)});
  const fl=(at==='stars'&&tl?c:0)+(at==='fall'&&tl?c*.5:0)+(p2?.25:0);r.star.rotation.z=Math.sin(e.t*.3)*.08;const ist=ent?b.istar||0:0;r.star.scale.setScalar(1+.06*Math.sin(e.t*3)+fl*.18+ist*.5);r.starH.userData.i=.26+.1*Math.sin(e.t*3)+fl*.28+ist*1.8;
  /* lame di fuoco: ventaglio che respira; si alzano prima della ricaduta */
  const lift=ent?b.ilift||0:at==='fall'&&tl?c:at==='fall'&&rc&&b.tt>.3?1:0;r.lift=damp(r.lift||0,lift,lift>r.lift?3:1.5,dt);
  for(const f of r.fil)f.root.rotation.z=-f.sd*(f.a0-r.lift*.35*(f.a0/1.5)+Math.sin(e.t*1.1+f.ph)*.04+(sing?Math.sin(e.t*9+f.ph)*.03:0));
  r.rip.forEach((m,k)=>{const q=(e.t*.32+k/3)%1,sc=1.2+q*3.4;m.scale.set(sc,sc,1);m.material.opacity=(1-q)*.45;m.position.y=.04-yy/r.g.scale.y});/* increspature ferme sul pelo del mare mentre lei fluttua */
  /* zampe: a riposo le punte restano sul pelo del mare; nell'artiglio si alzano ai lati del punto fissato e si chiudono */
  b.hgTr=Math.max(0,(b.hgTr||0)-dt);if(at==='hug'&&(tl&&c<.72||b.hgTr>0))b.hgX=damp(b.hgX==null?R.x:b.hgX,R.x,6,dt);
  const hw=at==='hug'&&(tl||rc)?b.hw||0:0;r.hwC=damp(r.hwC||0,hw,hw>r.hwC?4.5:3,dt);r.hcC=damp(r.hcC||0,at==='hug'&&b.hc?1:0,b.hc?22:6,dt);if(r.hwC>.002)VSM.copy(r.vg.matrixWorld).invert();
  const sea=(.55-yy/r.g.scale.y)/.86+.02;r.tipT=(r.tipT||0)-dt;
  /* ingresso: zampe raccolte sotto il corpo finche' non tocca il mare, poi si piantano */const lk=r.legK=damp(r.legK==null?1:r.legK,ent&&!b.ilegs?0:1,ent?14:6,dt);
  for(const a of r.hug){const sd=a.sd;VSA.set(lerp(sd*1.2,sd*3.7,lk),lerp(1.7,sea,lk),.6);
   if(r.hwC>.002){const X=b.hgX||0,ox=lerp(2.1,.2,r.hcC);VSB.set(X+sd*ox,lerp(1.4,.75,r.hcC),-.9).applyMatrix4(VSM);VSA.lerp(VSB,r.hwC)}
   a.H.copy(VSA);vsArm(a,r.hwC);a.h.quaternion.copy(a.qR).slerp(a.qC,Math.min(1,r.hwC*1.4));a.h.scale.setScalar(1+r.hwC*1.6);
   if(r.tipT<=0&&r.hwC<.05&&lk>.9){const w=a.h.matrixWorld.elements;SG.cross(w[12],.15,w[14],0xffe0b0,1.1,.06,.5,.8);fx.ring(w[12],.06,w[14],0xffb08a,1,.5)}}
  if(r.tipT<=0)r.tipT=rnd(1,2.2);
  /* costellazione: linee sottili di preavviso, poi si accendono */
  if(b.cs){const cs=b.cs;cs.t+=dt;cs.et-=dt;
   if(!cs.f){if(cs.et<=0){cs.et=.07;for(const q of cs.segs)SG.beam(q[0],.12,q[1],q[2],.12,q[3],0xff2a2a,.05,.1,.7);for(const q of cs.pts)SG.add({x:q[0],y:.35,z:q[1],vx:0,vy:0,vz:0,life:.1,s0:.2+.1*Math.random(),s1:.1,c:CC(0xfff4e0),k:1.1,scroll:0})}
    if(cs.t>=cs.W){cs.f=1;for(const q of cs.segs){SG.beam(q[0],.15,q[1],q[2],.15,q[3],0xff7a3a,.7,.5,.85);SG.beam(q[0],.15,q[1],q[2],.15,q[3],0xfff4e0,.18,.42,1.2)}for(const q of cs.pts)SG.cross(q[0],.4,q[1],0xfff4e0,1.6,.12,.6,1.1);
     shake(.25);SND.ar('vsStars',0);PP.ca=Math.max(PP.ca,.5);if(!dying)for(const x of cs.xc)if(Math.abs(R.x-x)<.55){if(hurt(d.dmg*.9,false)>0)stApply('emp',1.6);break}}}
   else if(cs.t>cs.W+.6)b.cs=null}}
 if(b.imp&&r.xImp.visible){/* aureola: pulsa da nero a rosso scuro (piu' veloce in furia, piena durante la carica), anelli cinetici, onda orizzontale a ogni picco */
  const tl=b.st==='tele',pu=.5+.5*Math.sin(e.t*(ph2?7.5:5.2)),hi=Math.min(1,pu+(tl?c*.8:0));
  r.impM.color.setRGB(.02+.42*hi,0,.006+.03*hi).multiplyScalar(HG);
  r.impT.rotation.y+=dt*(ph2?1.1:.6);r.xImp.position.y=r.impY+Math.sin(e.t*1.3)*.08;for(const k of r.impK)k.rotation.y+=dt*k.userData.sp*(ph2?1.7:1)*(tl?1+2.5*c:1);
  if(pu>.96&&!b.ipk){b.ipk=1;const w=r.xImp.matrixWorld.elements;fx.ring(w[12],w[13],w[14],0x8a0010,4.6,.9);SG.cross(w[12],w[13],w[14],0xb0001a,ph2?4.2:3,.22,.45,.55)}else if(pu<.5)b.ipk=0}
 if(ph2&&Math.random()<dt*12)FXG.add({x:e.x+rnd(-1.6,1.6),y:rnd(.5,3.5),z:e.z+rnd(-1,1),vx:0,vy:rnd(1,2),vz:0,life:.5,s0:.12,s1:0,c:CC(ARACC[b.pl]),scroll:0});
 return yy}
function bsDie(e){const b=e.bs,B=BOSS[b.pl];AR.boss=null;baHUD(null);arWarnHide();wormClear();vineClear();vfClear();b.cs=null;b.hw=b.hc=0;
 if(b.pl===4){/* Vespera: la porcellana va in pezzi, la stella sale e si spegne */const w=e.r.star.matrixWorld.elements;SG.cross(w[12],w[13],w[14],0xfff4e0,14,.6,1.8,2);SG.cross(e.x,3,e.z,0xffb08a,9,.35,1.2,1.4);SND.ar('vsDie',e.x);for(let k=0;k<3;k++)setTimeout(()=>fx.ring(e.x,.3+k*.8,e.z,0xd8fff0,7+k*3,1),k*180)}b.grind=0;ui('bossH').hidden=true;b.q.length=0;
 AR.chain={x:e.x,z:e.z,n:12,t:0,pl:b.pl,imp:b.imp};AR.slowT=performance.now()+1100;timeScale=.3;SND.ar('bossDie',e.x);flashScreen('#ffffff',.8,.6);shake(.5);hitstop=.12;HAPT.bossBlow();
 for(const o of enemies)if(!o.dead&&!o.d.boss&&!o.d.crate)killE(o,null);for(const q of eshots)put(q.k,q.m);eshots.length=0;
 SV.bossK=(SV.bossK||0)+1;run.boss=(run.boss||0)+1}
/* Barra della vita del boss: entra DOPO il boss, in quattro tempi (tempi in BHT, scalati per l'Ascesa):
   attesa (il boss arriva, cartello) -> la cornice si apre dal centro -> il nome si scrive -> la vita si carica da sinistra a destra
   a scatti, con 12 tacche sonore che salgono di nota e accelerano, una testina bianca sul fronte e le tacche dei quarti che si accendono
   al passaggio -> aggancio (lampo, sobbalzo, riflesso che corre sulla barra, colpo sordo e accordo, vibrazione). Tutto a tempo di gioco
   (si ferma in pausa). Se il boss viene colpito mentre la barra si carica, mostra il minimo tra carica e vita reale. */
const BHT={open:.22,name:.42,fill:1.25,lock:.5,n:12},BH={t:0,on:0,ph:0,tk:0,q:0,k:-1,i:'',tr:'',hd:''};
const BHRM=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const bhDur=imp=>(BHT.open+BHT.name+BHT.fill)*(imp?1.3:1);
/* il boss non prende danni durante l'ingresso e finche' la barra della vita non si e' agganciata (richiesta utente); ai colpi respinti un lampo bianco leggero */
function bsShield(e){if(e!==AR.boss||!e.bs)return false;const on=e.bs.st==='enter'||BH.on&&BH.ph<3;if(on&&T-(e.shT||0)>.14){e.shT=T;SG.flash(e.x+rnd(-.6,.6),(e.y||0)+rnd(1.5,3),e.z+1.2,0xffffff,.9,.1)}return on}
function bhArm(d){const h=ui('bossH');h.classList.remove('go','fl','lk','q1','q2','q3');h.hidden=true;BH.on=d>=0?1:0;BH.t=-Math.max(0,d);BH.ph=0;BH.tk=0;BH.q=0;BH.k=-1;BH.i=BH.tr=BH.hd='';
 if(BHRM&&BH.on){BH.t=99}}
function bhStep(dt,imp){const T=BHT,s=imp?1.3:1,t0=T.open*s,t1=t0+T.name*s,t2=t1+T.fill*s,h=ui("bossH");BH.t=window.__bhT!=null?window.__bhT:BH.t+dt;const t=BH.t;
 if(t<0)return 0;
 if(BH.ph===0){BH.ph=1;h.hidden=false;h.style.setProperty('--bs',s);void h.offsetWidth;h.classList.add('go');if(t<t2)SND.ar('bhOpen',0,imp?1:0)}
 if(t<t1)return 0;
 if(BH.ph===1){BH.ph=2;h.classList.add('fl');if(t<t2)SND.ar('bhCharge',0,T.fill*s)}
 if(t<t2){const u=(t-t1)/(T.fill*s),k=Math.pow(u,1.35),n=Math.floor(k*T.n);
  for(;BH.tk<n;BH.tk++)SND.ar('bhTick',0,BH.tk/T.n,imp?1:0);
  const q=Math.floor(k*4);if(q>BH.q){BH.q=q;if(q<4)h.classList.add('q'+q)}
  return Math.floor(k*48)/48}
 if(BH.ph===2){BH.ph=3;h.classList.remove('fl');h.classList.add('lk','q1','q2','q3');if(t<t2+.5){SND.ar('bhLock',0,imp?1:0);HAPT.play(imp?[16,40,12]:[10],1);if(imp)shake(.12)}}
 if(t>t2+T.lock){BH.on=0;h.classList.remove('lk')}
 return 1}
function arBossUI(dt){const e=AR.boss;if(!e)return;baHUD(e);const f=clamp(e.hp/e.hp0,0,1);AR.bhp=f;let k=1;if(BH.on)k=bhStep(dt||0,!!e.bs.imp);if(BH.on&&BH.ph===0)return;
 const v=Math.min(f,k);AR.btr=k<1?v:Math.max(f,damp(AR.btr,f,3,dt||1/60));
 const si=`scaleX(${v.toFixed(4)})`,st=`scaleX(${AR.btr.toFixed(4)})`,sh=`translateX(${(v*100).toFixed(2)}%)`;
 if(si!==BH.i){BH.i=si;ui('bossI').style.transform=si}if(st!==BH.tr){BH.tr=st;ui('bossTr').style.transform=st}if(k<1&&sh!==BH.hd){BH.hd=sh;ui('bossHd').style.transform=sh}}
function arTick(dt){
 if(AR.slowT&&performance.now()>AR.slowT){AR.slowT=0;if(!dying)timeScale=1}
 if(phase==='arena'&&arena&&!dying&&state==='play'){
  if(!AR.boss&&!arena.bd&&arena.pause<=0&&arena.wave>0){AR.hzT-=dt;if(AR.hzT<=0){AR.hzT=rnd(3.4,5.6)/(1+.1*cycle);arHazard(Math.random()<.6?R.x:LANES[rint(0,4)],0)}}}
 arHzUpd(dt);wormTick(dt);vineTick(dt);vfTick(dt);arBossUI(dt);
 const c=AR.chain;if(c){c.t+=dt;if(c.t>=.11){c.t=0;c.n--;const x=c.x+rnd(-2,2),y=rnd(.5,3.5),z=c.z+rnd(-1.2,1.2),k=rnd(.6,1.2);explode(x,y,z,pick(BOSS[c.pl].lane),k,{debris:BOSS[c.pl].deb});SND.boom(x,z,1,true);shake(.12);if(c.n>0)HAPT.bossPop((k-.6)/.6);
   if(c.n<=0){AR.chain=null;explode(c.x,1.5,c.z,ARACC[c.pl],2,{debris:BOSS[c.pl].deb});fx.ring(c.x,.06,c.z,0xffffff,9,.7);fx.flash(c.x,2,c.z,0xffffff,8,.4);shake(.5);fovKick=4;HAPT.bossFinal();
    for(let i=0;i<24;i++)spawnCoin(c.x+rnd(-2,2),c.z+rnd(-1,1)+6,coinVal()*2,true);banner($t('Boss sconfitto','Boss defeated'),BOSS[c.pl].name);SND.ar('bossClear',c.x);if(arena)arena.bd=2;if(c.imp){impUnlock();/* fine dell'Ascesa: croce di luce rosso scuro e anelli cinetici che si allargano */SG.cross(c.x,2.4,c.z,0xd0102a,17,1.1,1.9,2.2);SG.cross(c.x,2.4,c.z,0xffe0e0,8,.4,.85,1.4);flashScreen('#3a0004',.55,1);for(let k=0;k<3;k++)setTimeout(()=>fx.ring(c.x,1.2+k*.9,c.z,0x8a0010,9+k*3,1.1),k*160)}}}}
}
function arClear(){wormClear();vineClear();vfClear();vsSky(1);if(!ui('cin').hidden){CIN.k=0;CIN.lk=0;cinOn(false);SND.musFilter(20000);window.removeEventListener('pointerdown',vsTap);if(!dying)timeScale=1}window.removeEventListener('pointerdown',wfTap);window.removeEventListener('pointerdown',niTap);window.removeEventListener('pointerdown',vrTap);window.removeEventListener('pointerdown',dsTap);if(DSL)DSL.visible=false;if(AR.cin){AR.cin=0;CIN.k=0;CIN.lk=0;cinOn(false)}AR.mk=null;AR.dk=null;for(const h of AR.hz){if(h.obj){h.obj.visible=false;AR.objPool[h.k].push(h.obj)}}AR.hz.length=0;arWarnHide();AR.boss=null;AR.chain=null;baHUD(null);ui('bossH').hidden=true;if(AR.slowT){AR.slowT=0}AR.hzT=4}
function arRings(){vsRings();for(const h of AR.hz){if(h.t<0)continue;const u=h.u||0,bl=Math.abs(Math.sin(u*u*Math.PI*7))>.35;ring(h.x,h.z,1.1*(1.25-.25*u),0xff2a2a);if(bl||u>.8)ring(h.x,h.z,1.32*(1.25-.25*u),0xff2a2a);ring(h.x,h.z,Math.max(.08,1.05*u),0xff2a2a);warnAt(h.x,1.35+Math.sin(T*9)*.1,h.z)}}
/*AR_CODE_END*/
/*MK_CODE*/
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
/* Battute di Zarko. Segnaposto: {boss} {zona} {pianeta} {arma} {armatura} {giro} {monete} {manca} {nemici} {oggetto}.
   Ogni elenco e' una scelta casuale che evita le ultime frasi dette (zPick). */
const ZK={
 first:['Benvenuto a bordo! Sono Zarko, mercante stellare. Tocca un oggetto e te lo metto sul bancone.',
  'Le scorte, come lo scudo, valgono per tutto il giro dopo. Le munizioni te le ricarico gratis a ogni sosta.',
  'Più spendi, più sconto ti faccio. Lo so: sono troppo buono per questo mestiere.'],
 /* prima sosta su ogni pianeta: cosa aspettarsi dai nemici del posto */
 plFirst:['Ferrox, la vecchia miniera Halvar. Le macchine lavorano ancora: solo che adesso lavorano contro di te.',
  'Nivalis! Qui tutto quello che ti colpisce ti gela qualcosa: i cingoli, l’arma, l’umore.',
  'Viridia: ogni pianta vuole morderti o scioglierti. Occhio alle munizioni, l’acido le divora.',
  'Pyros scotta. Guarda i cerchi rossi a terra: lì cadrà qualcosa di incandescente, e presto.',
  'Umbra. Qui il vuoto ti ruba la vista e l’energia. Io resto dietro al bancone, grazie.'],
 hello:[
  ['Ferrox! Ruggine ovunque, ma i miei prezzi brillano.','Polvere rossa negli ingranaggi? Ho proprio quello che ti serve.','Il deserto ti ha messo sete di armi nuove, vero?',
   'Le macchine di Halvar non vanno mai in pensione. Tu però puoi andare in vantaggio.','La sabbia di Ferrox entra dappertutto. Nei miei prezzi no: quelli sono sigillati.',
   'Ho un debole per Ferrox: qui la ruggine fa tendenza.','Un rover tutto intero su Ferrox? Raro come un mio sconto.','Le trivelle qui sotto non dormono mai. Neanche io, se c’è da vendere.'],
  ['Brrr! Su Nivalis la merce si conserva benissimo. Anche i clienti.','Scaglie congelate, prezzi caldi. Dai un’occhiata!','Il ghiaccio rallenta tutto, tranne i miei affari.',
   'Tieni il motore acceso: qui il freddo morde più delle bestie.','Il ghiaccio fa scivolare tutto. Soprattutto le monete verso di me.',
   'Ho lasciato le bibite fuori dal frigo. Su Nivalis bastano trenta secondi.','Hai la brina sui fari. Ti dona, ma ci vedi meglio senza.','Sono un rettile: sotto zero divento lento. Per i resti, intendo.'],
  ['Attento alle spore, cingolato. Qui si respirano solo affari.','Viridia: qui tutto morde, tranne i miei sconti.','Le piante carnivore odiano i mercanti. Io odio i saldi.',
   'Non accarezzare niente: qui tutto ha i denti. Anche i fiori. Soprattutto i fiori.','Stamattina ho dovuto potare il bancone tre volte.',
   'L’aria di Viridia fa bene ai polmoni. Ai cingoli un po’ meno.','Se senti un fruscio, non è il vento. Comunque: cosa ti serve?','Ho spruzzato il diserbante sul ponte. Le piante si sono offese a morte.'],
  ['Fa caldo, eh? Il bancone è ignifugo. Il tuo portafoglio no.','Su Pyros si fonde tutto, tranne la mia reputazione.','Lava fuori, affari dentro. Entra, entra!',
   'Ho cotto un uovo sul bancone. Vuoi assaggiare? Costa poco.','Qui la lava scorre come il denaro: veloce e sempre verso il basso.',
   'Il mio cocktail bolle da solo. Vantaggi del posto.','Su Pyros ogni goccia di sudore costa cara. Le mie armi un po’ meno.','Gli occhialoni si appannano col caldo. Guido a memoria. Più o meno.'],
  ['Nel vuoto nessuno ti sente contrattare. Meglio così.','Umbra mi fa venire i brividi alla coda. Compra in fretta!','Qui persino le ombre hanno debiti con me.',
   'Parla piano: su Umbra anche il silenzio ascolta.','Ho acceso tutte le lucine. Il buio di Umbra le odia, io le adoro.',
   'Qualcosa mi ha fatto l’occhiolino dal vuoto. Spero fosse un cliente.','Su Umbra i conti tornano sempre. Anche quando non dovrebbero.','Le ombre qui hanno fame. Io ho merce. Coincidenze.']],
 /* una battuta per zona: il mondo cambia a ogni giro, Zarko se ne accorge */
 zone:{'Dune di ruggine':'Le dune di ruggine cantano col vento. Stonate, ma cantano.','Canyon rosso':'Nel canyon rosso l’eco ripete i prezzi. Due volte. Comodo, no?',
  'Cimitero di rottami':'Il cimitero di rottami: metà della mia merce viene da qui. L’altra metà ci finirà.','Tempesta di sabbia':'Con questa tempesta non vedi a due corsie. Tieni gli occhi sui cerchi rossi.',
  'Distese di brina':'Le distese di brina sembrano tranquille. Sembrano.','Bufera':'Bufera! Ho legato il bancone al ponte. E me al bancone.',
  'Ghiacciaio':'Il ghiacciaio scricchiola. Non è un buon segno, ma fa atmosfera.','Bosco di ghiaccioli':'Nel bosco di ghiaccioli ogni ramo è una lancia. Guida dritto.',
  'Sottobosco':'Nel sottobosco le spore si attaccano a tutto. Pure alle battute.','Giungla profonda':'Giungla profonda: liane, felci e cose che ti guardano dal buio. Se qualcosa brilla, non toccarlo.',
  'Palude acida':'Palude acida: qui le munizioni si sciolgono a guardarle. Ricarica, ricarica!','Foresta fitta':'Foresta fitta: le cose ti arrivano addosso dai lati. Tieni le corsie libere.',
  'Campi di basalto':'Campi di basalto: i massi qui rotolano da soli. A volte verso di te.','Fiumi di lava':'Fiumi di lava, panorama splendido. Non sporgerti per la foto.',
  'Bocche vulcaniche':'Le bocche vulcaniche sputano lapilli. Dove vedi il cerchio rosso, non restare.','Colonnato nero':'Il colonnato nero: pietra antica, fuoco nuovo. Io vendo entrambi.',
  'Riva cremisi':'Il mare qui è rosso e caldo. Non chiedermi di cosa è fatto: non lo voglio sapere nemmeno io.','Campo delle croci':'Tutte quelle croci di luce... Non toccarle, non contarle, e soprattutto non venderle. Ci ho provato.',
  'Cielo spezzato':'Senti come crepita il cielo? Quei fili di fuoco cadono da giorni. Ho chiuso l’ombrellone, per sicurezza.','Arcipelago sospeso':'Arcipelago sospeso: isole che galleggiano nel nulla. Come i miei margini di guadagno.'},
 /* boss appena battuto */
 boss:[['Il Divoraferro in pezzi! Quella punta di trivella la rivendo come cavatappi. Molto grande.','Hai battuto il Divoraferro? Ho sentito tremare le dune fin qui e ho rovesciato il cocktail.','Niente più verme sotto la sabbia. Le dune di Ferrox ringraziano. Io pure: tonnellate di rottame di prima scelta.'],
  ['Il Serafino di Cristallo è andato in frantumi davanti a te! Ho i brividi, e non per il freddo.','Hai abbattuto il Serafino? Raccogli pure le schegge: le uso come ghiaccio nei cocktail.','Il Serafino di Cristallo si è chiuso per sempre. Nivalis stanotte dormirà più tranquilla. Io no: troppo entusiasmo.'],
  ['La Strangoliana è stata potata! Che giardiniere che sei.','Hai sbrogliato la Strangoliana? Con le foglie ci faccio un’insalata. Enorme.','Niente più fruste nella palude. Viridia respira. Anche i miei polmoni, più o meno.'],
  ['Il Drago Scuoiato finalmente sta fermo. Direi ‘riposa in pace’, ma non mi fido.','Hai battuto il Drago? Tutti quegli occhi sul collo... me li sogno stanotte. Un drink? A me serve.','Ha smesso di urlare. Pyros sembra quasi silenziosa. Quasi: sento ancora un battito. Sarà il mio.'],
  ['Vespera è caduta. Di nuovo. Stavolta però credo che resti giù. Credo.','Quella ninna nanna... mia nonna la cantava uguale. Mia nonna era una lucertola. Come fa a saperla?','Hai fatto smettere di cantare una stella. Non so se offrirti da bere o chiedere scusa a nome dell’universo.']],
 /* situazioni */
 dry:['Tutte le armi a secco! Così non vai da nessuna parte: scheda MUNIZIONI, subito.','Clic, clic, clic. Il suono più triste dell’universo. Ricarica, cingolato!'],
 dryCur:['La tua {arma} è scarica. O la ricarichi o la cambi, ma così non spara.','Hai la {arma} vuota. Bel ferro da guardare, poco utile da usare.'],
 lowAmmo:['La {arma} è quasi a secco. Un pieno adesso costa meno di un funerale dopo.','Munizioni della {arma} in riserva. Te lo dico da amico. Da amico che vende munizioni.'],
 lowhp:['Sei ridotto a un colabrodo. La riparazione della scocca ti salverebbe la pelle.','Scintille e fumo... Curati prima di ripartire, cingolato.',
  'Ti si vedono i cavi. Una riparazione e torni presentabile.','Con quella salute anche un moscerino ti spaventa. Ripara, dai.'],
 crit:['Sei quasi a pezzi! Prima la riparazione, poi gli acquisti. Fidati.','Quella spia rossa lampeggia per te. Riparazione della scocca, adesso.'],
 status:{gelo:'Hai ancora il ghiaccio nei cingoli: sterzerai tardi per un po’.',torpore:'Sei ancora intorpidito. Uscirai lento dalle curve, attento.',visco:'Hai la linfa sui cingoli. Che schifo. Si stacca da sola, tranquillo.',
  fuoco:'Stai ancora fumando! Spegniti prima di toccare la merce.',veleno:'Il veleno è ancora in circolo. Durerà poco, ma ti farà male.',spine:'Hai degli aculei piantati nella scocca. Te li togli tu o te li faccio pagare?',
  acido:'L’acido ti sta ancora mangiando le munizioni. Ricaricale dopo, non prima.',risucchio:'Il vuoto ti succhia ancora energia. Le munizioni scendono da sole, per ora.',
  emp:'L’EMP ti ha inceppato l’arma. Passa presto, ma intanto spari piano.',gelarma:'Hai l’arma gelata. Spara lenta finché non si scongela.',
  buio:'Hai ancora il buio negli occhi? Strizza i fari, passa.',cenere:'Sei coperto di cenere. Ti presto uno straccio? No, si vende anche quello.',abbaglio:'Sei ancora abbagliato. Guardami bene: sono io, Zarko. Il bello.'},
 rich:['Quante monete! Il mio cuore di rettile batte forte.','Con quel gruzzolo potresti comprarti mezzo negozio. Comincia dalla metà migliore.','{monete} monete? Ti stendo il tappeto rosso. Si paga a parte.'],
 broke:['Hai le tasche vuote. Guardare è gratis, almeno per oggi.','Con {monete} monete non ti vendo nemmeno il bicchiere vuoto. Ma puoi guardare.'],
 vet:['Giro {giro} e sei ancora tutto intero. Comincio a credere in te.','Al giro {giro} i clienti di solito sono rottami. Tu no. Interessante.','Giro {giro}! Sei diventato un cliente abituale. I nemici pure, a quanto pare.'],
 noArmor:['Giri ancora col telaio nudo? Hai delle armature nell’hangar, mettine una!','Senza armatura sei una lattina con i cingoli. Indossane una dalla scheda ARMATURE.'],
 homeArmor:['La {armatura} è nata per questo pianeta. Hai gusto.','Con la {armatura} qui sei di casa. Io invece sono di passaggio.'],
 maxW:['La tua {arma} è al massimo. Più di così ti serve un’arma nuova.','{arma} al Lv.10: un’opera d’arte. La mia, visto che te l’ho venduta.'],
 onlyBlaster:['Ancora col blaster? Ti voglio bene, ma ti serve qualcosa di più cattivo.','Il blaster è un classico. Anche le fionde lo erano.'],
 imp:['Senti quel ronzio? Al prossimo giro {boss} si mette l’aureola. Rossa. Non è mai un buon segno.','Giro dell’Ascesa in arrivo: il boss torna più cattivo, più grosso e con un anello che pulsa sulla testa. Ricarica tutto.'],
 impRoute:['Batti il boss asceso e ti si apre la rotta per il prossimo pianeta. Ma prima ricarica: i rottami non comprano niente.'],
 impWin:['L’hai fatto. L’aureola si è spenta e il cielo è tornato del suo colore. Quasi.','Boss asceso a terra! Ho sentito l’onda d’urto fin qui: mi sono caduti tre bicchieri.'],
 fin:['L’hai riportata tra le stelle. Il cielo di Umbra è muto, per la prima volta. Io... io ti offro tutto il bancone. Quasi tutto.','Fine del viaggio? Macché. Le stelle non stanno mai ferme a lungo. Ma stasera, solo per stasera, hai vinto tu.'],
 impNew:['Nuova rotta aperta! Ti seguo col chiosco, come sempre: dove vai tu, si vende.'],
 noKey:['Hai visto i varchi verdi? Con la chiave di {pianeta} li apri e trovi le diramazioni ricche.'],
 /* oggetti: piu' frasi per oggetto */
 pitch:{ventaglio:['Il Ventaglio copre tutte le corsie. Ideale contro gli sciami.','Cinque colpi a ventaglio: nessuno sciame scappa.'],
  perforante:['Il Perforante trapassa intere colonne di nemici.','Mettili in fila e il Perforante fa il resto. È il suo hobby.'],
  drone:['Un piccolo amico volante: un drone, due al Lv.10!','Decolla da solo all’inizio di ogni giro, senza munizioni. Che compagnia!'],
  mortaio:['Granate ad arco, perfette contro chi si nasconde.','Il Mortaio colpisce dall’alto. I corazzati odiano le sorprese.'],
  ricerca:['I missili Ricerca trovano il bersaglio anche se ti distrai.','Spara e pensa ad altro: i Ricerca hanno più mira di te. Senza offesa.'],
  criogeno:['Il Criogeno congela tutto. Anche le mie battute.','Rallenta i nemici e li fa fragili. Freddo ma efficace, come me di mattina.'],
  fulmine:['Una scarica, tanti bersagli. Il Fulmine non fa preferenze.','Il Fulmine salta da un nemico all’altro. Gli sciami non hanno scampo.'],
  acido:['Le pozze d’Acido lavorano anche quando non spari.','Pozze d’acido sulla corsia: i nemici ci passano sopra e si sciolgono. Rilassante.'],
  boomerang:['Una testata, un’intera orda in meno. Questa sì che è efficienza.','Al livello dieci, cinque corsie ricevono una sorpresa luminosa.'],
  aculei:['Gli Aculei sparano così veloci che non vedrai il grilletto.','Raffica di aculei: perfetta per chi non ha pazienza. Tipo te.'],
  mine:['Semina le Mine e lascia che i nemici ci passino sopra.','Le Mine aspettano al posto tuo. Le più pazienti del negozio.'],
  fiamma:['Il Lanciafiamme da vicino non perdona. Da lontano... avvicinati.','Bruciature garantite. Su Nivalis poi è anche riscaldamento.'],
  meteora:['Chiama la Meteora e il cielo farà il lavoro sporco.','La Meteora cade dove serve. Il cielo è dalla tua parte, per una volta.'],
  doppietta:['La Doppietta respinge chiunque. Anche i creditori.','Da vicino la Doppietta è una porta che si chiude in faccia al nemico.'],
  gatling:['Tieni premuto: la Gatling si scalda e non si ferma più.','La Gatling parte piano e finisce in tempesta. Occhio alle munizioni.'],
  buconero:['Un Buco nero in tasca. Non chiedermi dove l’ho trovato.','Risucchia i nemici in un punto solo. Poi pensaci tu.'],
  prisma:['Il Prisma divide il raggio e moltiplica i danni.','Un raggio entra, tre ne escono. Matematica che mi piace.'],
  sonico:['L’Onda sonica spazza via nemici e proiettili. Rumorosa, eh?','Cancella anche i colpi nemici dalla corsia. La pace, a modo suo.'],
  cristallo:['Il Cristallo si frantuma all’impatto, in mille pezzi utili.','Ogni scheggia del Cristallo cerca un bersaglio. Bello e cattivo.'],
  armor:['Questa corazza ha visto tre supernove. Come nuova.','Corazza nuova: più difesa, più salute, e al Lv.3 un potere tutto suo.'],
  evo:['Ancora un ritocco e la tua corazza diventerà leggenda.','Ogni livello aggiunge difesa e salute. Al terzo si sveglia il potere.'],
  heal:['Bulloni nuovi e lamiere lisce: ti rimetto in sesto.','Metà della salute in un colpo solo. Più veloce di un pit stop.'],
  scanner:['Scanner tattico: vedi quanta vita resta a ogni bestia. Niente sorprese, niente sprechi.','Con lo Scanner sai chi è quasi morto. Smetti di sprecare colpi.'],
  gadget:['La chiave apre i varchi verso le diramazioni ricche.','Più monete e più rischi oltre il varco. Una chiave, un pianeta.'],
  scudo:['Uno scudo di riserva. Per quando le cose si mettono male.','Riparti già protetto. I primi colpi rimbalzano, tu sorridi.'],
  oro:['Firma qui e ogni moneta varrà di più. Fidati di un rettile.','Contratto d’oro: monete ×1,5 per tutto il giro. Il contratto più onesto che firmerai oggi.'],
  kit:['Il Kit ti salva una volta. Una sola, non abusarne.','Sotto il 20% di salute ti rimette in piedi. Come un amico, ma automatico.'],
  over:['Overclock: i circuiti scottano, ma che cadenza!','Cadenza +25% per un giro intero. I tuoi grilletti mi ringrazieranno.']},
 pitchSale:['E oggi è in offerta, solo per te. Più o meno.','Questo è scontato del 30%. Mia madre piangerebbe.','In offerta! Prendilo prima che cambi idea.'],
 pitchHome:['Viene proprio da {pianeta}: qui funziona alla grande.','Merce del posto: su {pianeta} gioca in casa.'],
 /* acquisti */
 buy:{weapon:['Ottima scelta! Trattala bene e crescerà con te.','Montata e pronta a sparare. Niente rimborsi!','Ti sta bene. Ricordati: si sceglie anche dall’Arsenale della base.','Arma nuova, nemici nuovi da sorprendere.'],
  armor:['Ti sta a pennello! Quasi quanto a me.','Corazza indossata. Ora sei anche elegante.','Guardati: sembri un’altra lattina. Meglio, intendo.'],
  evo:['Evoluzione completata. Senti che profumo di metallo nuovo?','Un livello in più. La tua corazza cresce più in fretta dei miei nipoti.'],
  evo3:['Il potere si è svegliato! Leggi la scheda dell’armatura per sapere cosa fa.','Livello 3: adesso la tua corazza ha un carattere. E che carattere.'],
  scanner:['Ora li leggi come un libro aperto. Un libro che morde.'],
  heal:['Ecco fatto: come appena uscito di fabbrica.','Ti ho rimesso in piedi. Sui cingoli, per essere precisi.','Lamiere lisce e bulloni stretti. Non rovinarle subito.'],
  gadget:['Con quella chiave nessun varco ti fermerà.','Chiave in tasca: quando vedi il varco verde, entraci.'],
  boost:['Scorta caricata. Si attiva appena riparti.','Pronta per il prossimo giro. Te ne accorgerai.']},
 big:['Che acquisto! Stasera il mio cocktail avrà l’ombrellino.','Grazie! Con questo ci pago la manutenzione dell’astronave. E una lente nuova per gli occhialoni.'],
 lastCoins:['Ti restano {monete} monete. Coraggioso. O incosciente.','Hai speso quasi tutto. Mi piaci, cingolato.'],
 poor:['Niente monete, niente merce. Le regole sono regole.','Il tuo portafoglio piange, cingolato.','Ti mancano {manca} monete. Vai a raccoglierle, ti aspetto.',
  'Mancano {manca} monete. Non faccio credito: l’ultimo cliente a credito è nel cimitero di rottami.','Sono un mercante, non un ente benefico. Mancano {manca} monete.'],
 reroll:['Vediamo cosa c’è in fondo alla stiva...','Merce nuova, appena scaricata!','Ho trovato altra roba sotto il bancone.','Rimescolo tutto. Anche le offerte.'],
 rerollMany:['Ancora? La stiva non è infinita. Il tuo portafoglio nemmeno.','Stai cercando qualcosa di preciso, eh? Lo vedo dagli occhi. Dai fari.','A questo ritmo mi svuoti la nave. Continua pure.'],
 rep:['Caricatore allargato! Più colpi, meno pensieri.','Ci ho saldato un serbatoio in più. Non chiedermi dove.','Più capienza, stessa grinta. Il primo nemico che vedi lo ringrazierà. Si fa per dire.'],
 tab:{of:['Il pieno te lo faccio gratis a ogni sosta. Qui, se vuoi, allargo il caricatore.','Più capienza, meno pause: +25% di colpi a livello. Offerta della casa. Quasi.'],
  am:['Le tue armature. Tocca la i per leggere il potere di ognuna.','Cambia corazza quando vuoi: al Lv.3 ognuna ha un potere diverso.']},
 /* consigli quando il cliente non tocca niente per un po': prima quelli del pianeta, poi quelli generali */
 tip:[
  ['La Vedetta prima ti punta col laser rosso: quando lo vedi sulla tua corsia, cambiala.','I bulloni del Frantumatore ti spingono di lato: occhio a dove finisci.',
   'Dove cade il minerale della Benna resta una pozza di lava. Spostati prima che ti arrivi addosso.','I Frullini arrivano a sciami: un’arma che copre più corsie fa miracoli.'],
  ['La Zanna di ghiaccio ti gela i cingoli: sterzi tardi, quindi anticipa le curve.','Il fiocco della Guglia si spezza a metà strada in tre schegge. Non restare nel mezzo.',
   'La tenda d’aurora copre due corsie: la terza è sempre libera. Trovala in fretta.','L’arma gelata spara più lenta per un po’. Se puoi, schiva invece di sparare.'],
  ['Il seme della Testuggine arriva a balzi. Guarda il cerchio rosso, non il seme.','Gli aculei della Spinarola restano piantati e pungono per un po’. Meglio schivarli tutti.',
   'La pozza della Vescicola corrode le munizioni dell’arma in uso. Non passarci sopra.','La linfa della Carnivora ti incolla i cingoli: muoviti presto e di poco.'],
  ['Il masso del Basaltoide rotola sulla corsia e ti butta fuori. Cambia corsia prima che arrivi.','Il lapillo della Fumarola cade dove eri: il cerchio rosso ti dice dove.',
   'La nube di cenere del Cenerario ti toglie la vista. Esci dal cerchio, non aspettare.','La meteora del Golem fa un’onda larga quasi tre corsie. Vai sul bordo opposto.'],
  ['La sfera del Monolite ti attira verso di sé. Allontanati presto, che più è vicina più tira.','Il cristallo del Prisma rimbalza sul bordo e torna sulla tua corsia. Non fidarti dell’angolo.',
   'La crepa dell’Ombra ti risucchia le munizioni. Girale intorno.','Lo Spettro serpeggia e sparisce a tratti: segui il cerchio rosso, lui non mente.']],
 tipGen:['I cerchi rossi a terra dicono dove arriva il colpo. Sono i tuoi migliori amici. Dopo di me.','Puoi scegliere l’arma con cui partire dall’Arsenale della base.',
  'La tendina delle armi mette in pausa: cambiare arma non costa tempo.','Le armi crescono sparando: più colpi a segno, più livelli.',
  'Al Lv.5 e al Lv.10 ogni arma si evolve. Vale la pena insistere.','Ogni armatura al Lv.3 ha un potere: lo leggi nell’hangar, col tasto i.',
  'Se tutte le armi sono a secco resti a fumo. Tieni sempre un’arma carica.','Lo scudo d’emergenza si ricarica solo qui. Pensaci prima del boss.',
  'Le monete rare hanno il centro colorato. Valgono di più: inseguile.','Il varco verde porta alle diramazioni: più nemici, più monete.',
  'Più spendi da me, più sconto ottieni. È la mia unica debolezza.','Se ti colpisce qualcosa di strano, guarda in basso a sinistra: c’è scritto cosa ti ha fatto.'],
 chat:['Mio nipote voleva fare il mercante. Ora fa il pilota. Gli ho venduto io la nave, ovviamente.','Gli occhialoni? Li porto da quando ho parcheggiato in un anello di asteroidi. Lui era più duro.',
  'Sai perché ho la camicia a fiori? Perché le macchie di olio non si vedono.','Una volta ho venduto un buco nero a un buco nero. Non ha più pagato.',
  'Il segreto del mio successo? Sorridere, annuire e mai fare credito.','Questa palma viene da un pianeta che non esiste più. Le piante sopravvivono a tutto. Anche ai clienti.',
  'Ho un concorrente su Umbra. Vende le stesse cose al doppio. Lui però è un’ombra: non lo vede nessuno.','Lucido questo bicchiere da tre anni. Un giorno ci verserò qualcosa.',
  'Il mio motto: chi spende sorride, chi risparmia… risparmia. Anche quello va bene.','Lo sai che le mie scaglie cambiano colore quando faccio un affare? Guarda bene. Visto? No? Compra qualcosa.',
  'Questa nave ha quattro motori, una cassa e un mercante. In ordine di importanza: la cassa.','Non dormo mai. Dormire costa ore, e le ore costano monete.'],
 bye:['Buona caccia, cingolato!','Torna vivo: i clienti morti non pagano.','Ci vediamo alla prossima sosta!','Vai e fai rumore. Io conto le monete.','Accendi i motori. E ricordati di me quando trovi le monete rare.'],
 byeLow:['Riparti così malconcio? Coraggioso. Io avrei comprato la riparazione.','Vai pure, ma la salute è bassa. Non dire che non te l’avevo detto.'],
 byeDry:['Riparti con un’arma scarica? Fidati: torna indietro e ricarica.'],
 byeBoost:['Scorte caricate: il prossimo giro parti avvantaggiato.','Con quello che hai preso, il prossimo giro sarà una passeggiata. Quasi.'],
 poke:['Ehi, non toccare la merce! Ah, sei tu.','Uno sconto? No. Ma grazie per aver chiesto.','La coda? Ricresce, grazie.','Mi fai il solletico alle scaglie!',
  'Sì? Hai bisogno? Il bancone è da quella parte.','Sto lucidando il bicchiere. Il cliente può aspettare. Scherzo: il cliente ha sempre ragione. Quasi.'],
 pokeMore:['Tocca ancora e ti faccio pagare il contatto.','Ok, ho capito: sono affascinante. Adesso compra qualcosa.','Hai finito? Questi occhialoni valgono più di tutta la tua scocca.'],
 pokeMax:['Basta! Mi hai storto gli occhialoni. La prossima ricarica costa uguale. Ma sono offeso.'],
 pokeSulk:['Non ti parlo. Compra in silenzio.','Hmpf. Gli occhialoni sono ancora storti, sai?','Il geco è chiuso per offesa. Riapre quando compri qualcosa.','Ancora? Guarda che mordo. In senso commerciale.'],
 loyal:['','Cliente Bronzo! Da oggi ti faccio il 5% di sconto.','Cliente Argento! Il 10% di sconto, solo per te.','Cliente Oro! Il 15%... non dirlo agli altri clienti.'],
 tierHi:['','Il mio cliente Bronzo! Ti tengo da parte la merce migliore. La seconda migliore.','Cliente Argento, che piacere. Ti ho lucidato il bancone.','Cliente Oro! Ti stendo il tappeto rosso. Questa volta gratis.'],
};
/* scelta senza ripetere le ultime 40 frasi, segnaposti e coda di battute */
const ZH=[];
function zPick(a){if(!a||!a.length)return '';const ok=a.filter(t=>!ZH.includes(t)),t=pick(ok.length?ok:a);ZH.push(t);if(ZH.length>40)ZH.shift();return t}
function zFmt(t,o){o=o||{};const w=WEAPONS[SV.sel]||WEAPONS.blaster,A=ARMORS[SV.worn];
 return t.replace(/\{(\w+)\}/g,(m,k)=>k==='boss'?BOSS[SV.planet].name:k==='zona'?wvName():k==='pianeta'?PL.name:k==='arma'?w.name:k==='armatura'?(A?A.name:$t('corazza','plating')):k==='giro'?String(cycle+1):k==='monete'?NF(Math.floor(SV.coins)):k==='manca'?NF(Math.ceil(o.manca||0)):m)}
/* saluto: cio' che e' appena successo conta piu' del pianeta (boss, armi a secco, salute, stati), poi una scelta pesata */
function zGreet(){const P=SV.planet,cur=SV.weapons[SV.sel],own=WORDER.filter(k=>k!=='drone'&&SV.weapons[k]);SV.zpl=SV.zpl||{};
 if(!SV.met){SV.met=1;SV.zpl[P]=1;return[ZK.first[0],'wave',[ZK.first[1]]]}
 if(!SV.zpl[P]){SV.zpl[P]=1;return[ZK.plFirst[P],'wave',[zPick(ZK.tip[P])]]}
 if(arena&&arena.bd===2&&impCyc())return[zPick(ZS.fin?ZK.fin:ZS.newP===P?ZK.impNew:ZK.impWin),'laugh']
 if(arena&&arena.bd===2&&Math.random()<.85)return[zPick(ZK.boss[P]),'laugh']
 if((cycle+2)%IMPG===0&&Math.random()<.8)return[zPick(P===SV.planets-1&&SV.planets<PLANETS.length&&Math.random()<.5?ZK.impRoute:ZK.imp),'think']
 if(own.length&&own.every(k=>broken(k)))return[zPick(ZK.dry),'sad']
 if(hp<maxHP()*.18)return[zPick(ZK.crit),'sad']
 if(cur&&SV.sel!=='drone'&&broken(SV.sel))return[zPick(ZK.dryCur),'think']
 if(hp<maxHP()*.35)return[zPick(ZK.lowhp),'sad']
 const sk=Object.keys(ST).filter(k=>ZK.status[k]);if(sk.length&&Math.random()<.7)return[ZK.status[pick(sk)],'laugh']
 if(cur&&SV.sel!=='drone'&&cur.cond<25)return[zPick(ZK.lowAmmo),'think']
 const o=[[zPick(ZK.hello[P]),'wave',3]];
 {const zl=ZK.zone[wvKey()];if(zl&&!ZH.includes(zl))o.push([zl,'wave',2.2])}
 if(cycle>=2)o.push([zPick(ZK.vet),'happy',1.4]);
 if(SV.coins>8000*PL.coin)o.push([zPick(ZK.rich),'laugh',1.2]);
 if(shopItems.length&&SV.coins<Math.min(...shopItems.map(zPrice)))o.push([zPick(ZK.broke),'sad',2]);
 if(SV.worn==='telaio'&&Object.keys(SV.armors).length>1)o.push([zPick(ZK.noArmor),'think',2.2]);
 const A=ARMORS[SV.worn];if(A&&A.pl===P)o.push([zPick(ZK.homeArmor),'happy',.8]);
 if(cur&&cur.lvl>=10&&SV.sel!=='drone')o.push([zPick(ZK.maxW),'happy',.8]);
 if(SV.sel==='blaster'&&own.length<=1&&cycle>=1)o.push([zPick(ZK.onlyBlaster),'laugh',1.2]);
 if(!hasKey()&&shopItems.some(x=>x.k==='gadget'))o.push([ZK.noKey[0],'show',.7]);
 const t=zTier();if(t>0)o.push([ZK.tierHi[t],'happy',.5]);
 let w=Math.random()*o.reduce((a,b)=>a+b[2],0);for(const x of o){w-=x[2];if(w<=0)return x}return o[0]}
/* battute quando il cliente non tocca niente: prima la coda (presentazioni), poi consigli del pianeta, consigli generali e chiacchiere; al massimo 3 per sosta */
function zIdle(dt){if(state!=='shop'||ZS.talk>0)return;ZS.idle+=dt;
 if(ZS.q.length&&ZS.idle>2.2){ZS.idle=0;zSay(ZS.q.shift(),'think');return}
 if(ZS.nIdle>=3||ZS.idle<(ZS.nIdle?13:8))return;ZS.idle=0;ZS.nIdle++;
 const r=Math.random(),P=SV.planet;zSay(r<.45?zPick(ZK.tip[P]):r<.75?zPick(ZK.tipGen):zPick(ZK.chat),r<.75?'think':'laugh')}
function zAct(){ZS.idle=0}
/* presentazione di un oggetto: frase dell'oggetto, piu' una coda se e' in offerta o viene da questo pianeta */
function zPitch(it){const key=it.k==='weapon'||it.k==='boost'?it.id:it.k,a=ZK.pitch[key];let t=a?zPick(a):it.desc;
 if(it.sale&&Math.random()<.6)t+=' '+zPick(ZK.pitchSale);
 else if(it.k==='weapon'&&WEAPONS[it.id].pl===SV.planet&&Math.random()<.5)t+=' '+zPick(ZK.pitchHome);
 else if(it.k==='armor'&&ARMORS[it.id].pl===SV.planet&&Math.random()<.5)t+=' '+zPick(ZK.pitchHome);
 return t}
const ZTIER=[[0,'Nuovo cliente',0],[1500,'Bronzo',.05],[6000,'Argento',.1],[20000,'Oro',.15]];
const ZS={sel:-1,rr:0,mood:'',mt:0,talk:0,ped:null,pv:null,pvT:0,sold:0,idle:0,nIdle:0,q:[],poke:0,tabs:{},rg:0,rgT:0,rgN:0,sulk:0,crook:0,huf:0};
const ZB={pend:{},active:{}};
function zTier(){const s=SV.spent||0;let t=0;for(let i=0;i<ZTIER.length;i++)if(s>=ZTIER[i][0])t=i;return t}
function zDisc(){return ZTIER[zTier()][2]}
function zPrice(it){return Math.max(1,Math.ceil(it.base*(1-zDisc())))}
function zSpend(n){const t0=zTier();SV.spent=(SV.spent||0)+n;const t1=zTier();if(t1>t0){setTimeout(()=>{toast($t(`Fedeltà: cliente ${ZTIER[t1][1]}, sconto ${Math.round(ZTIER[t1][2]*100)}%`,`Loyalty: ${ZTIER[t1][1]} customer, ${Math.round(ZTIER[t1][2]*100)}% off`),'good');zSay(ZK.loyal[t1],'laugh');ZS.idle=0;SND.mk('tier');zConfetti()},500)}}
function zSay(t,mood,o){if(!t)return;t=zFmt(t,o);sayText(t);ZS.talk=t.length*.024+.1;if(mood){ZS.mood=mood;ZS.mt=mood==='laugh'?1.3:mood==='sad'?1.8:2.2}const lz=shopM.userData.r.lz.userData.r.st;if(mood==='happy'||mood==='laugh')lz.happy=.7}
function zItems(){
 const maxP=SV.planets-1,L=[],pool=[],m=maxHP(),k=PL.coin*(1+.12*cycle);
 if(hp<m)L.push({k:'heal',name:$t('Riparazione scocca','Hull repair'),desc:$t('Ripristina metà della salute','Restores half your health'),base:Math.round(50*PL.coin),ic:'heal',col:0x7dffb0,tag:$t('Salute','Health'),tc:'t4'});
 for(const id of WORDER){const W=WEAPONS[id];if(!SV.weapons[id]&&W.pl<=maxP)pool.push({k:'weapon',id,name:W.name,desc:W.desc,base:W.price,ic:id,col:W.col,tag:$t('Nuova arma','New weapon'),tc:''})}
 for(const id of AORDER){const A=ARMORS[id];if(A.pl<0)continue;const l=SV.armors[id];
  if(l==null&&A.pl<=maxP)pool.push({k:'armor',id,name:A.name,desc:$t(`Difesa +${Math.round(A.def*100)}% · salute +${A.hp}`,`Defense +${Math.round(A.def*100)}% · health +${A.hp}`),base:A.price,ic:'armor',col:A.glow,tag:$t('Armatura','Armor'),tc:'t2'});
  else if(l!=null&&l<3)pool.push({k:'evo',id,name:`${A.name} → Lv.${l+1}`,desc:l<2?$t('Difesa +5% · salute +15','Defense +5% · health +15'):$t('Sblocca: ','Unlocks: ')+A.pas,base:Math.round(A.price*[.6,1.2,2.2][l]),ic:'up',col:A.glow,tag:$t('Evoluzione','Upgrade'),tc:'t3'})}
 if(!SV.scan&&SV.planet>=GADGETS.scanner.pl)L.push({k:'scanner',id:'scanner',name:GADGETS.scanner.name,desc:GADGETS.scanner.desc,base:Math.round(GADGETS.scanner.price*PL.coin),ic:'scan',col:0x37e0ff,tag:$t('Accessorio','Gadget'),tc:'t2'});
 if(!hasKey())(SV.gateSeen&&SV.met?x=>L.unshift(x):x=>pool.push(x))({k:'gadget',id:'chiave',name:keyName(),desc:$t(`Apre i varchi di ${PL.name}: vale solo su questo pianeta`,`Opens the gates on ${PL.name}: works on this planet only`),base:Math.round(GADGETS.chiave.price*PL.coin),ic:'key',col:0x37e0ff,tag:$t('Chiave','Key'),tc:'t2'});
 pool.sort(()=>Math.random()-.5);
 /* A5: alla prima sosta in assoluto il Ventaglio e' il primo articolo, a meta' prezzo: un acquisto possibile subito */
 if(!SV.met&&!SV.weapons.ventaglio){const i=pool.findIndex(x=>x.id==='ventaglio');if(i>=0){const v=pool.splice(i,1)[0];v.sale=true;v.base0=v.base;v.base=Math.round(v.base*.5);pool.unshift(v)}}
 const pick4=pool.slice(0,4);
 if(pick4.length&&!pick4[0].sale){const s=pick(pick4);s.sale=true;s.base0=s.base;s.base=Math.round(s.base*.7)}
 const bs=Object.keys(ZBD).filter(id=>!ZB.pend[id]).sort(()=>Math.random()-.5).slice(0,cycle>=1?2:1).map(id=>({k:'boost',id,name:ZBD[id].name,desc:ZBD[id].desc,base:Math.round(ZBD[id].price*k),ic:id,col:ZBD[id].col,tag:$t('Scorta','Supply'),tc:'t5'}));
 return L.concat(pick4,bs)}
function zDet(it){
 if(it.k==='weapon'){const W=WEAPONS[it.id],ev=EVOTXT[it.id]||{},wr=W.wear<.1?$t('bassa','low'):W.wear<.3?$t('media','medium'):$t('alta','high');
  return `<div class="st3"><span>${$t('DANNO','DAMAGE')}<b>${W.dmg}</b></span><span>${$t('CADENZA','RATE')}<b>${EN?(1/W.rate).toFixed(1):(1/W.rate).toFixed(1).replace('.',',')}/s</b></span><span>${$t('CONSUMO','AMMO USE')}<b>${wr}</b></span></div>${ev[5]?`<p><em>Lv.5</em>${ev[5]}</p>`:''}${ev[10]?`<p><em>Lv.10</em>${ev[10]}</p>`:''}<p class="org">${$t('Da','From')} ${PLANETS[Math.max(0,W.pl)].name}</p>`}
 if(it.k==='armor'){const A=ARMORS[it.id];return `<div class="st3"><span>${$t('DIFESA','DEFENSE')}<b>+${Math.round(A.def*100)}%</b></span><span>${$t('SALUTE','HEALTH')}<b>+${A.hp}</b></span><span>${$t('LIVELLI','LEVELS')}<b>3</b></span></div><p><em>Lv.3</em>${A.pas}</p>`}
 if(it.k==='evo'){const A=ARMORS[it.id],l=SV.armors[it.id];return `<p><em>${$t('ORA','NOW')}</em>Lv.${l} ${$t('di','of')} 3</p><p><em>${$t('DOPO','NEXT')}</em>${l<2?$t('Difesa +5%, salute +15','Defense +5%, health +15'):A.pas}</p>`}
 if(it.k==='heal')return `<p><em>${$t('SALUTE','HEALTH')}</em>${Math.round(hp)} → ${Math.round(Math.min(maxHP(),hp+maxHP()*.5))} ${$t('su','of')} ${maxHP()}</p>`;
 if(it.k==='scanner')return $t(`<p><em>EFFETTO</em>Barra della vita sopra ogni nemico (non i boss, che l'hanno già in alto)</p><p><em>VALE</em>Su tutti i pianeti, per sempre. Niente livelli</p>`,`<p><em>EFFECT</em>A health bar above every enemy (not bosses: theirs is already at the top)</p><p><em>WORKS</em>On every planet, forever. No levels</p>`);
 if(it.k==='gadget')return $t(`<p><em>USO</em>Attraversa il varco della diramazione: si apre e porta alla strada con più monete e più rischi</p><p><em>VALE</em>Solo su ${PL.name}, per sempre</p>`,`<p><em>USE</em>Drive through the detour gate: it opens onto a road with more coins and more danger</p><p><em>WORKS</em>On ${PL.name} only, forever</p>`);
 if(it.k==='boost')return $t(`<p><em>DURATA</em>Tutto il prossimo giro, dalla partenza alla prossima sosta</p>`,`<p><em>LASTS</em>The whole next loop, from the start to the next pit stop</p>`);
 return `<p>${it.desc}</p>`}
function zItemsHTML(stagger){
 if(!shopItems.length)return `<p class="empty">${$t('Oggi il carico è vuoto.','The hold is empty today.')}</p>`;
 return shopItems.map((it,i)=>{const pr=zPrice(it),full=it.sale?it.base0:it.base,disc=pr<full;
  return `<div class="it px${it.done?' done':''}${ZS.sel===i?' sel':''}${it.sale?' sale':''}" data-i="${i}" style="${stagger?`animation-delay:${.06+i*.05}s`:'animation:none'}"><span class="ic" style="--ic:${hex(it.col)}">${ICON[it.ic]}</span><div>${it.tag?`<span class="tag ${it.tc||''}">${it.tag.toUpperCase()}</span>`:''}${it.sale?`<span class="tag sl">${$t('OFFERTA −30%','DEAL −30%')}</span>`:''}<b>${it.name}</b><small>${it.desc}</small>${ZS.sel===i?`<div class="det">${zDet(it)}</div>`:''}</div><button class="btn gold buy${!it.done&&SV.coins<pr?' poor':''}" data-i="${i}" ${it.done?'disabled':''}>${it.done?$t('PRESO','BOUGHT'):`${disc?`<s>${full}</s>`:''}<span><i class="cn"></i>${pr}</span>`}</button></div>`}).join('')}
function zBarHTML(){const t=zTier(),nx=ZTIER[t+1],s=SV.spent||0,f=nx?clamp((s-ZTIER[t][0])/(nx[0]-ZTIER[t][0]),0,1):1,rc=zRerollCost();
 return `<div class="loy px t${t}"><span class="sti">${ICON.star}</span><div><b>${t?$t('CLIENTE '+ZTIER[t][1].toUpperCase(),ZTIER[t][1].toUpperCase()+' CUSTOMER'):$t('NUOVO CLIENTE','NEW CUSTOMER')}${t?` <em>−${Math.round(ZTIER[t][2]*100)}%</em>`:''}</b><span class="lt"><i style="transform:scaleX(${f})"></i></span><small>${nx?$t(`Spendi ancora ${NF(nx[0]-s)} per ${nx[1]}`,`Spend ${NF(nx[0]-s)} more for ${nx[1]}`):$t('Sconto massimo raggiunto','Top discount reached')}</small></div></div><button class="btn rr${SV.coins<rc?' poor':''}" id="rrB"><span>${$t('RIFORNISCI','RESTOCK')}</span><span><i class="cn"></i>${rc}</span></button>`}
function zRerollCost(){return Math.max(1,Math.ceil((40+35*ZS.rr)*PL.coin*(1-zDisc())))}
function zClick(e){const b=e.target.closest('.buy'),card=e.target.closest('.it');if(!card)return;audio();const i=+card.dataset.i,it=shopItems[i];if(!it)return;
 if(!b){if(ZS.sel!==i){ZS.sel=i;SND.tab();zPreview(it);zAct();zSay(zPitch(it),'show');renderShop(false);const c=ui('items').querySelector(`.it[data-i="${i}"]`);if(c)c.scrollIntoView({block:'nearest',behavior:'smooth'})}return}
 if(it.done)return;const pr=zPrice(it);
 zAct();if(SV.coins<pr){retrig(b,'no');SND.deny();zSay(zPick(ZK.poor),'sad',{manca:pr-SV.coins});toast($t('Monete insufficienti','Not enough coins'),'warn');return}
 spendC(pr);shownCoins=SV.coins;SND.buy();SND.mk('cash');
 if(it.k==='heal'){hp=Math.min(maxHP(),hp+maxHP()*.5);it.done=true}
 else if(it.k==='weapon'){SV.weapons[it.id]={lvl:1,xp:0,cond:100};it.done=true;toast($t(`${it.name} aggiunta alla barra armi`,`${it.name} added to your weapons`),'good');lvupIds.add(it.id)}
 else if(it.k==='armor'){SV.armors[it.id]=0;const r=hp/maxHP();SV.worn=it.id;hp=maxHP()*r;applyLook();armorFx();it.done=true;toast($t(`Indossi ${ARMORS[it.id].name}`,`Now wearing ${ARMORS[it.id].name}`),'good')}
 else if(it.k==='evo'){SV.armors[it.id]++;it.done=true;if(SV.worn===it.id){applyLook();armorFx()}if(SV.armors[it.id]===3)toast($t('Effetto passivo sbloccato','Passive power unlocked'),'good')}
 else if(it.k==='gadget'){SV.keys[SV.planet]=1;it.done=true;toast($t(`${it.name}: ora puoi aprire i varchi di ${PL.name}`,`${it.name}: you can now open the gates on ${PL.name}`),'good')}
 else if(it.k==='scanner'){SV.scan=1;it.done=true;toast($t('Scanner tattico: ora vedi la vita dei nemici','Tactical scanner: you can now see enemy health'),'good')}
 else if(it.k==='boost'){ZB.pend[it.id]=1;it.done=true;toast($t(`${it.name}: attiva dal prossimo giro`,`${it.name}: active from the next loop`),'good')}
 zSpend(pr);ZS.sel=i;zPreview(it,true);{/* reazione all'acquisto: potere sbloccato, colpo grosso, ultime monete, altrimenti per tipo */
  const t=it.k==='evo'&&SV.armors[it.id]===3?zPick(ZK.buy.evo3):pr>2000*PL.coin&&Math.random()<.5?zPick(ZK.big):SV.coins<pr*.15&&SV.coins<150*PL.coin&&Math.random()<.6?zPick(ZK.lastCoins):zPick(ZK.buy[it.k]||ZK.buy.weapon);
  zSay(t,pr>2000?'laugh':'happy')}SND.mercHappy();
 save();barDirty=true;renderShop(false);const nb=ui('items').querySelector(`.buy[data-i="${i}"]`);if(nb)retrig(nb,'ok');retrig(ui('sCw'),'pop')}
function zReroll(){audio();zAct();const c=zRerollCost(),btn=ui('rrB');if(SV.coins<c){retrig(btn,'no');SND.deny();zSay(zPick(ZK.poor),'sad',{manca:c-SV.coins});return}
 spendC(c);shownCoins=SV.coins;zSpend(c);ZS.rr++;const heal=shopItems.find(x=>x.k==='heal'&&!x.done);shopItems=zItems();if(!heal)shopItems=shopItems.filter(x=>x.k!=='heal');ZS.sel=-1;zPreview(null);
 zSay(zPick(ZS.rr>=3?ZK.rerollMany:ZK.reroll),ZS.rr>=3?'laugh':'think');SND.mk('reroll');renderShop(true);retrig(ui('sCw'),'pop')}
function zOpen(){ZB.active={};ZS.fk=0;ZS.tk='';ZS.bubB=0;zBst();ZS.sel=-1;ZS.rr=0;ZS.idle=0;ZS.nIdle=0;ZS.poke=0;ZS.tabs={};ZS.rg=0;ZS.sulk=0;ZS.crook=0;zInit();zPreview(null);const g=zGreet();ZS.q=Array.isArray(g[2])?g[2].slice():[];
 setTimeout(()=>{if(state==='shop')zSay(g[0],g[1])},350)}
function zLeave(){ZB.active=ZB.pend;ZB.pend={};if(ZB.active.scudo){shield=Math.max(shield,Math.round(maxHP()*.45));SND.shieldUp();fx.ring(R.x,.05,0,0xffd76a,2.5,.6)}zBst();zPreview(null);
 /* congedo: avvisa se riparti malconcio o con l'arma in uso scarica, altrimenti saluta (o commenta le scorte prese) */
 const bl=hp<maxHP()*.35&&shopItems.some(x=>x.k==='heal'&&!x.done)?ZK.byeLow:SV.sel!=='drone'&&broken(SV.sel)?ZK.byeDry:Object.keys(ZB.active).some(k=>ZB.active[k])&&Math.random()<.6?ZK.byeBoost:ZK.bye;
 toast('Zarko: '+$t('«','“')+zFmt(zPick(bl))+$t('»','”'))}
function zBst(){const el=ui('bst');if(!el)return;const ks=Object.keys(ZB.active).filter(k=>ZB.active[k]);el.innerHTML=ks.map(k=>`<span class="bq" style="--bc:${hex(ZBD[k].col)}" title="${ZBD[k].name}">${ICON[k]}</span>`).join('');el.hidden=!ks.length}
/* --- bancone: vassoio di velluto con l'oggetto scelto (richiesta utente: si deve vedere bene sul bancone) ---
   Vassoio di noce con bordo d'ottone e velluto prugna sul piano del bancone, a destra di Zarko; l'oggetto ci cade sopra
   con un rimbalzo, gira piano, ha una luce del suo colore sotto e una cartellina col prezzo (#zTag) che lo segue sullo schermo.
   Con un oggetto scelto la camera si avvicina un poco al vassoio (ZS.fk, in camGoal). */
const ZDISP={x:.92,y:1.73,z:1.1,s:1.22,h:.6};
function zInit(){if(ZS.ped)return;const r=shopM.userData.r,p=new THREE.Group();p.position.set(ZDISP.x,ZDISP.y,ZDISP.z);r.body.add(p);
 const brass=ZM(0xffc83d,.32,.4);P('cyl',ZM(0x2e1810,.6),.8,.06,.8,0,.03,0,p);P('cyl',ZM(0x55301c,.45,.05),.74,.04,.74,0,.07,0,p);
 const ring=P('tor',brass,.78,.78,1.6,0,.09,0,p);ring.rotation.x=Math.PI/2;P('cyl',ZM(0x6a2238,.95),.66,.02,.66,0,.095,0,p);
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2;P('sph',brass,.05,.04,.05,Math.cos(a)*.39,.09,Math.sin(a)*.39,p)}
 ZS.rim=P('tor',new THREE.MeshBasicMaterial({color:new THREE.Color(0xff9a2a).multiplyScalar(HG),opacity:ZMK}),.7,.7,1,0,.108,0,p);ZS.rim.rotation.x=Math.PI/2;
 ZS.glow=P('cyl',ADDM(0xff9a2a),.62,.004,.62,0,.112,0,p);ZS.glow.material.opacity=.3;ZS.glow.visible=false;
 ZS.turn=new THREE.Group();ZS.turn.position.y=.1;p.add(ZS.turn);P('cyl',brass,.3,.03,.3,0,.012,0,ZS.turn);for(let i=0;i<4;i++)P('box',ZM(0x2e1810,.6),.02,.032,.1,Math.cos(i*1.57)*.1,.014,Math.sin(i*1.57)*.1,ZS.turn).rotation.y=-i*1.57;
 ZS.beam={visible:false,material:{color:{setHex(){}}}};
 ZS.pv=new THREE.Group();ZS.pv.position.y=ZDISP.h;p.add(ZS.pv);ZS.ped=p;castAll(p)}
function zModel(it){const g=new THREE.Group();
 if(it.k==='weapon'){const m=weaponModel(it.id,1),b=new THREE.Box3().setFromObject(m),sz=b.getSize(new V3()),c=b.getCenter(new V3()),k=.85/Math.max(sz.x,sz.y,sz.z);m.position.sub(c);g.add(m);g.scale.setScalar(k);g.rotation.y=.6;return g}
 if(it.k==='armor'||it.k==='evo'){const A=ARMORS[it.id],c0=M(A.col[0]),c1=M(A.col[1]),gl=GL(A.glow);P('box',c0,.5,.42,.32,0,0,0,g);P('box',c1,.38,.14,.34,0,.1,.02,g);for(const s of[-1,1])P('box',c1,.2,.14,.36,s*.33,.17,0,g);P('box',gl,.3,.04,.05,0,-.08,.17,g);
  if(it.k==='evo'){P('cone',GL(0x7dffb0),.16,.22,.16,0,.4,0,g);P('box',GL(0x7dffb0),.06,.16,.06,0,.24,0,g)}return g}
 if(it.k==='heal'){P('box',MS(0x8b93a1),.1,.5,.1,0,0,0,g).rotation.z=.6;P('tor',MS(0x8b93a1),.26,.26,.6,.15,.2,0,g);P('box',GL(0x7dffb0),.3,.09,.09,-.1,-.05,.12,g);P('box',GL(0x7dffb0),.09,.3,.09,-.1,-.05,.12,g);return g}
 if(it.k==='scanner'){P('box',MS(0x2b2f36),.5,.3,.22,0,0,0,g);P('box',MS(0x8b93a1),.56,.06,.26,0,.17,0,g);P('cyl',MS(0x8b93a1),.2,.08,.2,0,0,.13,g).rotation.x=Math.PI/2;P('cyl',GL(0x37e0ff),.13,.1,.13,0,0,.15,g).rotation.x=Math.PI/2;P('box',GL(0xffd76a),.3,.04,.03,0,-.1,.12,g);P('box',MS(0x8b93a1),.04,.22,.04,.2,.28,0,g);return g}
 if(it.k==='gadget'){P('tor',GL(0x37e0ff),.36,.36,1.2,-.14,0,0,g).rotation.y=Math.PI/2;P('box',MS(0x8b93a1),.42,.07,.07,.1,0,0,g);P('box',MS(0x8b93a1),.07,.12,.07,.22,-.06,0,g);return g}
 const col=ZBD[it.id].col;P('cyl',MS(0xdfe6f2),.3,.46,.3,0,0,0,g);P('cyl',GL(col),.32,.12,.32,0,.02,0,g);P('cyl',MS(0x2b2f36),.2,.08,.2,0,.27,0,g);P('sph',GL(col),.12,.12,.12,0,.34,0,g);return g}
function zPreview(it,sold){if(!ZS.pv)return;while(ZS.pv.children.length)ZS.pv.remove(ZS.pv.children[0]);ZS.cur=it;ZS.land=0;if(!it){ZS.glow.visible=false;ZS.rim.material.color.setHex(0xff9a2a).multiplyScalar(HG);return}
 const m=zMark(castAll(zModel(it)));ZS.pv.add(m);ZS.pvT=sold?.7:0;ZS.sold=sold?1:0;ZS.glow.visible=true;ZS.glow.material.color.setHex(it.col);ZS.rim.material.color.setHex(it.col).multiplyScalar(HG);
 const p=new V3();ZS.pv.getWorldPosition(p);fx.flash(p.x,p.y,p.z,sold?0xffffff:it.col,sold?2.2:1.2,.25);fx.spark(p.x,p.y,p.z,sold?0xffe23a:it.col,sold?16:8,sold?5:3,{scroll:0});if(sold){fx.ring(p.x,p.y-.55,p.z,0xffe23a,1.4,.4);shopM.userData.r.regT=1.1}SND.mk(sold?'sold':'show')}
function zConfetti(){if(!ZS.ped)return;const p=new V3();ZS.ped.getWorldPosition(p);for(let i=0;i<40;i++)FXG.add({x:p.x-1+rnd(-1,1),y:p.y+1.5,z:p.z,vx:rnd(-3,3),vy:rnd(2,6),vz:rnd(-1,2),g:9,drag:1,life:rnd(.8,1.4),s0:.1,s1:.06,c:CC(pick([0xffe23a,0xff6ec7,0xff9a2a,0x9ad86a,0xfff0c8])),scroll:0})}
/* SFURIATA (richiesta utente): al 7o colpetto Zarko si arrabbia. Carica (gonfia la gola, cresta e collare dritti), 4 pugni sul bancone
 (occhialoni che saltano e restano storti, sbuffi di vapore dalla testa), soffio da geco verso la camera, poi si gira dall'altra parte
 a braccia conserte e resta offeso (ZS.sulk). Scrive per ultimo sulle pose (dopo rigLizard e gli umori). */
const ZRV=new THREE.Vector3(),ZRT=3.6;
function zRageGo(){ZS.rg=ZRT;ZS.rgT=0;ZS.rgN=0;ZS.crook=1;ZS.sulk=9;ZS.mt=0;ZS.mood='';SND.mk('rage');HAPT.play&&HAPT.play([12,40,12])}
function zSteam(r,n,k){r.head.getWorldPosition(ZRV);for(let i=0;i<n;i++){const sd=i%2?1:-1;FXG.add({x:ZRV.x+sd*rnd(.22,.34),y:ZRV.y+rnd(.1,.25),z:ZRV.z+rnd(-.05,.1),vx:sd*rnd(.5,1.2)*k,vy:rnd(.8,1.5)*k,vz:rnd(0,.3),life:rnd(.4,.6),s0:.05*k,s1:.15*k,str:.2,c:CC(0xa8a29a)})}}
function zAngry(r,dt,k){const D=(o,q,v,sp)=>o[q]=damp(o[q],v,sp||12,dt);
 r.brows.forEach((b,i)=>{const sd=i?1:-1;D(b.rotation,'z',-sd*.5*k);D(b.position,'y',.45-.035*k)});
 r.lids.forEach(l=>D(l.position,'y',.075-.04*k,14));r.eyes.forEach(e=>e.scale.y=1-.38*k);
 r.crest.forEach((c,i)=>c.rotation.x=-.5-.55*k+Math.sin(T*9-i)*.05*k)}
function zRage(dt,lz,r){
 const D=(o,q,v,sp)=>o[q]=damp(o[q],v,sp||10,dt),A=r.arms,F=r.fore;
 if(ZS.rg>0){ZS.rg-=dt;ZS.rgT+=dt;const t=ZS.rgT;zAngry(r,dt,1);ZS.mt=0;
  r.tail.forEach((q,i)=>{q.rotation.y=Math.sin(T*17-i*.8)*.85;q.rotation.x=-.1});
  if(t<.45){const u=t/.45;r.torso.scale.set(1+.07*u,1+.05*u,1+.09*u);D(r.head.rotation,'x',-.32);D(r.head.rotation,'y',0);D(lz.rotation,'y',0);
   A.forEach((a,i)=>{D(a.rotation,'x',-2.5,9);D(a.rotation,'z',(i?1:-1)*.3,9)});F.forEach(f=>D(f.rotation,'x',-.5,9));
   r.frills.forEach((f,i)=>{f.scale.setScalar(.85+1.05*u);f.rotation.y=(i?-1:1)*.55*u})}
  else if(t<1.85){const q=(t-.45)/.35,n=Math.floor(q),ph=q-n,up=ph<.45;
   if(n>ZS.rgN-1&&!up&&n<4&&ZS.rgN<=n){ZS.rgN=n+1;SND.mk('slam');shake(.18);zSteam(r,6,1);if(n===0)ZS.gp=.5;HAPT.play&&HAPT.play([18])}
   const s=up?0:Math.exp(-(ph-.45)*14);lz.position.y=1.75+(up?.06*Math.sin(ph/.45*Math.PI):-.07*s);
   A.forEach((a,i)=>{D(a.rotation,'x',up?-2.35:-.5,up?9:30);D(a.rotation,'z',(i?1:-1)*(up?.3:.18),14)});F.forEach(f=>D(f.rotation,'x',up?-.6:-.15,up?9:30));
   r.head.rotation.x=up?-.25:.2*s;r.head.rotation.z=Math.sin(T*31)*.05;r.jaw.position.y=.03-.06*Math.abs(Math.sin(T*12));
   r.torso.scale.set(1.07,1.05,1.09);r.frills.forEach((f,i)=>{f.scale.setScalar(1.9);f.rotation.y=(i?-1:1)*.55})}
  else if(t<2.6){const u=(t-1.85)/.75;if(ZS.rgN<5){ZS.rgN=5;SND.mk('hiss');zSteam(r,10,1.4)}
   D(lz.position,'z',.68,8);D(r.torso.rotation,'x',.32,8);D(r.head.rotation,'x',-.08,8);r.head.rotation.z=Math.sin(T*40)*.04;
   A.forEach((a,i)=>{D(a.rotation,'x',-1.15,10);D(a.rotation,'z',(i?1:-1)*1.05,10)});F.forEach(f=>D(f.rotation,'x',-.9,10));
   r.jaw.position.y=.03-.1*Math.min(1,u*5);r.tongue.scale.z=Math.max(.001,Math.abs(Math.sin(T*26))*1.1);
   r.torso.scale.set(1.07,1.05,1.09);r.frills.forEach((f,i)=>{f.scale.setScalar(2.1+.1*Math.sin(T*30));f.rotation.y=(i?-1:1)*.65})}
  else{if(ZS.rgN<6){ZS.rgN=6;SND.mk('huff')}D(r.torso.scale,'x',1);D(r.torso.scale,'y',1);D(r.torso.scale,'z',1);D(lz.position,'z',.45,6);D(r.torso.rotation,'x',0,6)}
  if(ZS.rg<=0){ZS.rg=0}}
 if(!ZS.rg&&ZS.sulk>0){const cut=ZS.mt>0&&ZS.mood&&ZS.mood!=='sad';ZS.sulk-=dt;if(cut)ZS.sulk=0;
  const k=Math.min(1,ZS.sulk/.6);zAngry(r,dt,.75*k);
  /* offeso: si gira, braccia conserte, mento in su, ogni tanto uno sbuffo */
  D(lz.rotation,'y',.72*k,4);D(r.head.rotation,'y',.38*k,5);D(r.head.rotation,'x',-.28*k,5);
  if(k>.05){A.forEach((a,i)=>{D(a.rotation,'x',-1.05,7);D(a.rotation,'z',(i?-1:1)*.62,7)});F.forEach(f=>D(f.rotation,'x',-1.75,7));
   r.tail.forEach((q,i)=>q.rotation.y=Math.sin(T*6-i*.7)*.35);ZS.huf-=dt;if(ZS.huf<=0){ZS.huf=rnd(1.6,2.8);zSteam(r,2,.7);SND.mk('huff')}}}
 else if(!ZS.rg)D(lz.rotation,'y',0,5);
 /* occhialoni: saltano al primo pugno e ricadono storti */
 if(ZS.crook){ZS.gp=Math.max(0,(ZS.gp||0)-dt);const j=ZS.gp>0?Math.sin((1-ZS.gp/.5)*Math.PI):0;r.gog.rotation.x+=-.35*j;r.gog.rotation.z=damp(r.gog.rotation.z,ZS.gp>0?.45*j:.17,10,dt)}
}
/* cartellina del prezzo che segue l'oggetto sul vassoio (scrive nel DOM solo se cambia) */
function zTagUpd(){const el=ui('zTag');if(!el)return;const it=ZS.cur,on=!!it&&ZS.fk>.45&&state==='shop'&&ZS.pvT>.35;
 if(el.hidden===on)el.hidden=!on;if(!on)return;
 const key=it.name+'|'+(it.done?1:0)+'|'+zPrice(it)+'|'+SV.lang;if(ZS.tk!==key){ZS.tk=key;const pr=zPrice(it),full=it.sale?it.base0:it.base;
  el.className='ztag'+(it.done?' zd':'')+(SV.coins<pr&&!it.done?' pr':'');el.style.setProperty('--ic',hex(it.col));
  el.innerHTML=`<i class="hole"></i><b>${it.name}</b><span>${it.done?$t('PRESO ✓','BOUGHT ✓'):`${pr<full?`<s>${full}</s>`:''}<i class="cn"></i>${pr}`}</span>`}
 const p=ZS.tv||(ZS.tv=new V3());ZS.pv.getWorldPosition(p);p.y+=.5;p.project(camera);
 const bb=ZS.bubB||(ZS.bubB=document.querySelector('#shop .bub').getBoundingClientRect().bottom-APP.y),x=Math.round(clamp((p.x+1)/2*APP.w,78,APP.w-78)),y=Math.round(Math.max((1-p.y)/2*APP.h,bb+64));if(ZS.tx!==x||ZS.ty!==y){ZS.tx=x;ZS.ty=y;el.style.transform=`translate(${x}px,${y}px)`}}
function zkRig(dt){const lz=shopM.userData.r.lz,r=lz.userData.r;zIdle(dt);
 if(ZS.pv&&ZS.pv.children[0]){ZS.pvT+=dt;const t=ZS.pvT,u=Math.min(1,t/.62),ob=u<.36?7.56*u*u:u<.73?7.56*(u-.545)**2+.75:u<.91?7.56*(u-.82)**2+.94:7.56*(u-.955)**2+.985;
  ZS.pv.position.y=ZDISP.h+1.5*(1-ob)+(u>=1?Math.sin(T*2.2)*.035:0);ZS.pv.scale.setScalar(ZDISP.s*Math.max(.001,Math.min(1,.55+t*3)));ZS.pv.rotation.y+=dt*(ZS.sold&&t<1.2?6:.9);ZS.turn.rotation.y=ZS.pv.rotation.y;
  if(!ZS.land&&t>.22){ZS.land=1;if(!ZS.sold){const p=ZS.tv||(ZS.tv=new V3());ZS.ped.getWorldPosition(p);fx.spark(p.x,p.y+.15,p.z,ZS.cur?ZS.cur.col:0xffc83d,7,2.2,{scroll:0});SND.mk('tap')}}
  if(ZS.sold&&t<.6)ZS.pv.scale.multiplyScalar(1+.25*Math.sin(t*30)*(1-t/.6));ZS.glow.material.opacity=.22+.1*Math.sin(T*3)}
 ZS.fk=damp(ZS.fk||0,ZS.cur&&!ZS.rg?1:0,3.2,dt);zTagUpd();
 if(ZS.talk>0){ZS.talk-=dt;r.jaw.position.y=.03-.05*Math.abs(Math.sin(T*22));}else{}
 if(ZS.mt>0){ZS.mt-=dt;const k=1-Math.exp(-12*dt),m=ZS.mood;
  if(m==='sad'){r.head.rotation.x=lerp(r.head.rotation.x,.38,k);r.head.rotation.y=Math.sin(T*5)*.3;r.arms.forEach((a,i)=>{a.rotation.z=lerp(a.rotation.z,(i?.05:-.05),k);a.rotation.x=lerp(a.rotation.x,.2,k)});r.eyes.forEach(e=>e.scale.y=.45);r.tail.forEach(t=>t.rotation.x=-.25)}
  else if(m==='think'){r.arms[1].rotation.x=lerp(r.arms[1].rotation.x,-1.9,k);r.arms[1].rotation.z=lerp(r.arms[1].rotation.z,.7,k);r.head.rotation.z=lerp(r.head.rotation.z,.25,k);r.head.rotation.x=lerp(r.head.rotation.x,-.15,k)}
  else if(m==='show'){r.arms[1].rotation.z=lerp(r.arms[1].rotation.z,1.2,k);r.arms[1].rotation.x=lerp(r.arms[1].rotation.x,-.55,k);r.head.rotation.y=lerp(r.head.rotation.y,.7,k);r.torso.rotation.y=lerp(r.torso.rotation.y,.25,k)}
  else if(m==='laugh'){r.torso.rotation.z=Math.sin(T*28)*.06;r.head.rotation.x=lerp(r.head.rotation.x,-.35,k);r.jaw.position.y=.03-.07*Math.abs(Math.sin(T*16));r.arms.forEach((a,i)=>a.rotation.z=lerp(a.rotation.z,(i?1:-1)*1.2,k))}
  else if(m==='wave'){r.arms[1].rotation.z=lerp(r.arms[1].rotation.z,2.3+Math.sin(T*13)*.35,k);r.arms[1].rotation.x=-.2}
  if(ZS.mt<=0)ZS.mood=''}
 else{r.torso.rotation.y=damp(r.torso.rotation.y,0,6,dt);r.torso.rotation.z=damp(r.torso.rotation.z,0,8,dt);r.eyes.forEach(e=>{if(e.scale.y<.5)e.scale.y=1})}
 zRage(dt,lz,r);
}
/*MK_CODE_END*/
/*BX_CODE*/
/* ================= BESTIARIO DEI PIANETI ================= */
const BX={teth:[],tn:0,sparkT:0};
/* tabelle di comparsa: corse e arena per pianeta */
const BXRUN={
 2:[['mantis',4],['spore',2.6],['plant',2.2]],
 3:[['magma',3.6],['golem',1.3],['phoenix',2.6]],
 4:[['ghost',3.6],['obelisk',2],['eye',2.2]],
};
const BXAR={2:[['mantide',4],['sporangio',2.4],['carnivora',1.5]],3:[['magmite',4],['golem',1],['fenice',2.6]],4:[['spettro',4],['obelisco',1.2],['occhio',2.2]]};
function bxOpts(opts,c){const t=BXRUN[SV.planet];if(!t)return;for(const o of opts)if(o[0]!=='coins'&&o[0]!=='crate')o[1]*=.5;for(const o of t)opts.push([o[0],o[1]+(o[0]==='golem'?c*.4:c*.3)])}
function bxArena(types,c){const t=BXAR[SV.planet];if(!t)return;for(const o of types)o[1]*=.5;for(const o of t)types.push([o[0],o[1]+c*.3])}
function bxPat(p,z){const L=()=>LANES[rint(0,4)],c=cycle;
 switch(p){
  case 'mantis':for(const i of freeLanes(rint(2,3)))spawnE('mantide',LANES[i],z-rnd(0,4),{ht:rnd(.3,1.4)});break;
  case 'spore':for(const i of freeLanes(c>=2?2:rint(1,2)))spawnE('sporangio',LANES[i],z-rnd(0,3));break;
  case 'plant':{const li=Math.random()<.5?rint(0,1):rint(3,4),ci=li<2?li+2:li-2;spawnE('carnivora',LANES[li],z);coinRow(LANES[ci],rint(6,8),z+2);break}
  case 'magma':for(const i of freeLanes(rint(2,3)))spawnE('magmite',LANES[i],z-rnd(0,4),{bt:rnd(.2,1)});break;
  case 'golem':spawnE('golem',LANES[rint(1,3)],z);break;
  case 'phoenix':for(const i of freeLanes(c>=1?2:rint(1,2)))spawnE('fenice',LANES[i],z-rnd(0,4));break;
  case 'ghost':for(const i of freeLanes(rint(2,3)))spawnE('spettro',LANES[i],z-rnd(0,4),{pt:rnd(.4,1.6)});break;
  case 'obelisk':{const li=rint(1,3);spawnE('obelisco',LANES[li],z);for(const s of[-1,1])spawnE('scarabeo',LANES[li+s],z-2.5);spawnE('scarabeo',LANES[li],z-5);break}
  case 'eye':for(let i=0;i<(c>=2?2:1);i++)spawnE('occhio',L(),z-i*6);break;
 }}
/* materiali per istanza (dissolvenza dello spettro) */
const bxT=(c,o)=>M(c,Object.assign({transparent:true},o||{}));
function bxBuild(t,g,b,dk,mid,r,d){
 if(d.boss)return bsBuild(t,g,b,dk,mid,r,d);if(d.nuc)return nuBuild(g,r,d);const acc=GL(d.acc);
 if(t==='mantide'){
  P('box',b,.34,.3,.7,0,.78,-.05,g);const ab=P('sph',b,.48,.4,.95,0,.72,-.68,g);ab.rotation.x=-.25;for(let i=0;i<3;i++)P('box',MS(0x2a3a20),.5-i*.08,.05,.08,0,.86-i*.04,-.45-i*.22,g);
  r.head=new THREE.Group();r.head.position.set(0,1.12,.36);g.add(r.head);P('oct',b,.46,.3,.36,0,0,0,r.head);for(const s of[-1,1]){P('sph',acc,.15,.17,.15,s*.19,.05,.06,r.head);P('box',dk,.02,.02,.4,s*.08,.18,.12,r.head).rotation.x=-.9}
  r.arms=[-1,1].map(s=>{const a=new THREE.Group();a.position.set(s*.2,.95,.28);g.add(a);P('box',b,.08,.08,.46,0,0,.2,a);const f=new THREE.Group();f.position.set(0,0,.42);a.add(f);P('box',GL(0xff3cac),.06,.12,.56,0,-.16,-.12,f).rotation.x=.6;a.userData.f=f;return a});
  r.legs=[];for(const s of[-1,1])for(const z of[-.25,.15]){const l=new THREE.Group();l.position.set(s*.16,.72,z);g.add(l);P('box',dk,.05,.05,.5,s*.2,-.1,0,l).rotation.z=s*.9;P('box',dk,.04,.5,.04,s*.42,-.42,0,l);r.legs.push(l)}
  r.wings=[-1,1].map(s=>{const w=P('box',M(0xff8800,{transparent:true,opacity:.8}),.24,.03,.9,s*.14,.95,-.55,g);w.rotation.y=s*.12;return w});
 }else if(t==='sporangio'){
  r.sac=new THREE.Group();g.add(r.sac);P('sph',b,1.1,1.2,1.1,0,0,0,r.sac);for(let i=0;i<7;i++){const a=i*.9,y=rnd(-.3,.35),rr=Math.sqrt(.3-y*y*.8)*1.02;P('sph',acc,.16,.16,.16,Math.cos(a)*rr,y,Math.sin(a)*rr,r.sac)}
  P('cone',MS(0x2a3a20),1.25,.36,1.25,0,.66,0,g);for(let i=0;i<5;i++){const a=i*1.257,l=P('box',MS(0x7a4a1a),.3,.04,.62,Math.cos(a)*.62,.6,Math.sin(a)*.62,g);l.rotation.y=-a+Math.PI/2;l.rotation.x=.4}
  r.ten=[];for(let i=0;i<5;i++){const a=i*1.257+.6,tg=new THREE.Group();tg.position.set(Math.cos(a)*.32,-.5,Math.sin(a)*.32);g.add(tg);P('box',MS(0x2a3a20),.05,.55,.05,0,-.27,0,tg);P('sph',acc,.1,.1,.1,0,-.56,0,tg);r.ten.push(tg)}
 }else if(t==='sporina'){
  r.core=P('sph',b,.5,.5,.5,0,0,0,g);for(let i=0;i<6;i++){const v=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]][i],c=P('cone',MS(0x2a3a20),.1,.22,.1,v[0]*.3,v[1]*.3,v[2]*.3,g);c.lookAt(v[0],v[1],v[2]);c.rotateX(Math.PI/2)}P('sph',acc,.16,.16,.16,0,.05,.22,g);
 }else if(t==='carnivora'){
  for(let i=0;i<6;i++){const a=i*1.047,l=P('box',MS(0x2a3a20),.36,.05,.8,Math.cos(a)*.5,.08,Math.sin(a)*.5,g);l.rotation.y=-a+Math.PI/2;l.rotation.x=-.2}
  r.stem=new THREE.Group();g.add(r.stem);P('cyl',MS(0x7a4a1a),.18,1.1,.18,0,.55,0,r.stem);for(const y of[.4,.8])P('box',MS(0x2a3a20),.4,.04,.16,.18,y,0,r.stem).rotation.z=-.5;
  r.tur=new THREE.Group();r.tur.position.set(0,1.18,0);r.stem.add(r.tur);P('sph',b,.78,.36,.78,0,-.1,.04,r.tur);P('sph',acc,.6,.16,.6,0,0,.08,r.tur);
  r.jaw=new THREE.Group();r.jaw.position.set(0,.02,-.28);r.tur.add(r.jaw);P('sph',b,.8,.4,.8,0,.12,.3,r.jaw);P('sph',GL(0xffe23a),.6,.2,.6,0,.06,.3,r.jaw);
  for(let i=0;i<7;i++){const a=(i/6-.5)*2.4;P('cone',MS(0xffffff),.06,.14,.06,Math.sin(a)*.3,-.02,.3+Math.cos(a)*.3,r.jaw).rotation.x=Math.PI;P('cone',MS(0xffffff),.06,.12,.06,Math.sin(a)*.3,.02,.32+Math.cos(a)*.3,r.tur)}
  r.bar=new THREE.Group();r.bar.position.set(0,0,.4);r.tur.add(r.bar);r.ch=charge(r.bar,.05);r.ch.material=ADDM(0xd8ff3c);r.mz=.45;
 }else if(t==='magmite'){
  r.body=new THREE.Group();g.add(r.body);P('dode',b,1.05,.82,1.05,0,.42,0,r.body);P('dode',MS(0x4a3a3a),.5,.4,.5,.22,.82,-.12,r.body);P('dode',MS(0x4a3a3a),.36,.3,.36,-.25,.78,.05,r.body);
  r.crk=[];for(let i=0;i<6;i++){const a=i*1.047+.3,c=P('box',ADDM(0xff6a00),.05,.36,.05,Math.cos(a)*.5,.42,Math.sin(a)*.5,r.body);c.rotation.z=rnd(-.6,.6);r.crk.push(c)}
  for(const s of[-1,1])P('box',GL(0xffb000),.16,.07,.05,s*.18,.55,.5,r.body);P('box',ADDM(0xff6a00),.3,.05,.05,0,.35,.52,r.body);
 }else if(t==='golem'){
  r.legs=[-1,1].map(s=>{const l=new THREE.Group();l.position.set(s*.38,.95,0);g.add(l);P('box',b,.4,.95,.46,0,-.45,0,l);P('box',MS(0x2a1a17),.52,.18,.66,0,-.86,.08,l);return l});
  r.tor=new THREE.Group();r.tor.position.y=1.5;g.add(r.tor);P('box',b,1.35,1,.9,0,0,0,r.tor);P('box',b,1.05,.4,.7,0,-.6,0,r.tor);r.core=P('oct',GL(0xffb000),.24,.3,.16,0,.05,.47,r.tor);P('box',M(0xff6a00,{emissive:0x5a1a00}),.5,.5,.06,0,.05,.45,r.tor);
  P('box',b,.52,.4,.46,0,.68,.12,r.tor);for(const s of[-1,1])P('box',GL(0xffb000),.12,.06,.04,s*.12,.7,.36,r.tor);
  r.plates=[];for(const p of[[0,.25,.47,1.1,.34,.08],[0,-.22,.47,.9,.26,.08],[-.82,.42,0,.5,.32,.7],[.82,.42,0,.5,.32,.7]]){r.plates.push(P('box',MS(0x7a7a7a),p[3],p[4],p[5],p[0],p[1],p[2],r.tor))}
  r.cracks=[];for(let i=0;i<5;i++){const c=P('box',ADDM(0xff6a00),.04,rnd(.3,.6),.04,rnd(-.5,.5),rnd(-.3,.3),.46,r.tor);c.rotation.z=rnd(-.8,.8);c.visible=false;r.cracks.push(c)}
  r.arms=[-1,1].map(s=>{const a=new THREE.Group();a.position.set(s*.86,.32,0);r.tor.add(a);P('box',b,.36,.9,.42,0,-.45,0,a);P('dode',MS(0x2a1a17),.6,.6,.6,0,-1,0,a);P('box',ADDM(0xff6a00),.05,.3,.05,s*.1,-.5,.22,a);return a});
  r.bar=new THREE.Group();r.bar.position.set(0,.8,.2);r.tor.add(r.bar);r.ch=charge(r.bar,.3);r.ch.material=ADDM(0xff6a00);r.mz=.3;
 }else if(t==='fenice'){
  r.body=new THREE.Group();g.add(r.body);const bd=P('cone',b,.42,1,.42,0,0,0,r.body);bd.rotation.x=Math.PI/2;P('sph',b,.36,.36,.42,0,.08,.5,r.body);P('cone',GL(d.acc),.12,.26,.12,0,.04,.78,r.body).rotation.x=Math.PI/2;
  for(const s of[-1,1])P('box',GL(0xffffff),.06,.05,.05,s*.12,.14,.66,r.body);P('box',GL(0xff2a2a),.04,.22,.3,0,.32,.4,r.body);
  r.wings=[-1,1].map(s=>{const w=new THREE.Group();w.position.set(s*.16,.08,.05);r.body.add(w);for(let i=0;i<4;i++){P('box',i%2?ADDM(0xffb000):GL(0xff6a00),.42,.04,.36-i*.06,s*(.24+i*.36),-i*.02,-i*.08,w)}return w});
  r.fl=flame(r.body,0,0,-.5,.22,.8,0xffb000);r.fl.rotation.x=Math.PI/2;
 }else if(t==='spettro'){
  b.transparent=true;r.mats=[b];const dkm=bxT(0x100620),hm=bxT(0x2a0a5a);r.mats.push(dkm,hm);
  P('cone',b,.95,1.35,.95,0,-.2,0,g);P('sph',hm,.62,.6,.62,0,.5,-.02,g);P('sph',dkm,.42,.42,.3,0,.46,.14,g);
  r.eyes=[-1,1].map(s=>P('box',GL(d.acc),.11,.06,.04,s*.1,.5,.3,g));
  r.hands=[-1,1].map(s=>P('oct',hm,.2,.28,.2,s*.62,0,.25,g));
  r.tat=[];for(let i=0;i<7;i++){const a=i*.9,p=P('box',b,.12,.45,.05,Math.cos(a)*.42,-.95,Math.sin(a)*.42,g);p.rotation.y=-a;r.tat.push(p)}
 }else if(t==='obelisco'){
  P('cyl6',MS(0x100620),1.25,.28,1.25,0,.14,0,g);P('cyl6',GL(d.acc),1.32,.05,1.32,0,.3,0,g);P('oct',b,.62,2.5,.62,0,1.45,0,g);
  for(let i=0;i<4;i++){const a=i*1.571+.785;P('box',ADDM(0xa020ff),.04,1,.04,Math.cos(a)*.2,1.4,Math.sin(a)*.2,g)}
  r.top=new THREE.Group();r.top.position.y=3.05;g.add(r.top);P('oct',M(0xff7ae0,{emissive:0x5a0a3a}),.45,.75,.45,0,0,0,r.top);P('oct',GL(0xffffff),.12,.2,.12,0,0,0,r.top);r.ring=P('tor',ADDM(0xa020ff),1.3,1.3,1.3,0,0,0,r.top);r.ring.rotation.x=Math.PI/2;
  for(let i=0;i<3;i++){const a=i*2.094;P('oct',GL(0xa020ff),.16,.3,.16,Math.cos(a)*.62,0,Math.sin(a)*.62,r.top)}
 }else if(t==='occhio'){
  r.eye=new THREE.Group();g.add(r.eye);P('sph',MS(0xdff6ff),1.05,1.05,1.05,0,0,0,r.eye);r.iris=P('cyl',GL(d.acc),.5,.06,.5,0,0,.5,r.eye);r.iris.rotation.x=Math.PI/2;r.pup=P('cyl',MS(0x000000),.22,.08,.22,0,0,.53,r.eye);r.pup.rotation.x=Math.PI/2;
  r.lidT=P('sph',b,1.14,.5,1.14,0,.44,0,g);r.lidB=P('sph',b,1.14,.4,1.14,0,-.48,0,g);
  r.ten=[];for(let i=0;i<5;i++){const a=i*1.257,tg=new THREE.Group();tg.position.set(Math.cos(a)*.32,-.5,Math.sin(a)*.32);g.add(tg);P('box',b,.09,.6,.09,0,-.3,0,tg);P('box',b,.06,.45,.06,0,-.8,0,tg);r.ten.push(tg)}
  r.sh=new THREE.Group();g.add(r.sh);for(let i=0;i<6;i++){const a=i*1.047;P('oct',GL(0xa020ff),.14,.3,.14,Math.cos(a)*1,0,Math.sin(a)*1,r.sh)}
  const w=new THREE.Group(),wm=new THREE.MeshBasicMaterial({color:0xff2a2a,transparent:true,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-3}),we=new THREE.MeshBasicMaterial({color:0xff2a2a,fog:false});const f=new THREE.Mesh(GEO.box,wm);w.add(f);for(const s of[-.5,.5]){const l=new THREE.Mesh(GEO.box,we);l.position.x=s;l.scale.x=.07;w.add(l)}w.userData.f=f;w.userData.mat=wm;w.visible=false;scene.add(w);g.userData.warn=w;
 }
}
function bxSpawn(e){const r=e.r,t=e.type;e.tchg=0;if(e.d.boss)return bsSpawn(e);if(e.d.nuc)return;
 if(t==='mantide'){e.hopU=null;e.jy=0;e.tele=0;if(e.ht==null)e.ht=rnd(.4,1.3)}
 else if(t==='magmite'){e.bur=false;e.inv=false;e.sink=0;if(e.bt==null)e.bt=rnd(.4,1.2)}
 else if(t==='golem'){e.crk=0;r.plates.forEach(p=>p.visible=true);r.cracks.forEach(c=>c.visible=false)}
 else if(t==='fenice'){e.fs='in';e.hz=e.hold!=null?e.hold:rnd(-17,-12);e.hold=null}
 else if(t==='spettro'){e.ph='vis';if(e.pt==null)e.pt=rnd(1.2,1.8);e.op=1;e.inv=false}
 else if(t==='occhio'){e.os='idle';e.ot=rnd(1,1.8);e.m.userData.warn.visible=false}
}
function bxGone(e){if(e.type==='occhio')e.m.userData.warn.visible=false}
function bxClear(){for(const m of BX.teth)m.visible=false;for(const k in pools)if(k==='eocchio')for(const m of pools[k])m.userData.warn.visible=false;for(const e of enemies)if(e.type==='occhio')e.m.userData.warn.visible=false}
function bxDmg(e,dmg){
 if(e.sh){dmg*=.3;if(T-BX.sparkT>.08){BX.sparkT=T;fx.spark(e.x,e.y+.6,e.z+.3,0xa020ff,3,4);fx.flash(e.x,e.y+.6,e.z,0xa020ff,1.2,.1)}}
 if(e.d.armor&&!e.crk){dmg*=.5;if(T-BX.sparkT>.06){BX.sparkT=T;fx.spark(e.x,1.6,e.z+.5,0xdff6ff,3,5)}if(e.hp-dmg<=e.hp0*.5)bxCrack(e)}
 return dmg}
function bxCrack(e){e.crk=1;const r=e.r;r.plates.forEach(p=>p.visible=false);r.cracks.forEach(c=>c.visible=true);fx.debris(e.x,1.6,e.z,[0x7a7a7a,0x4a3530],12,5,.2);fx.flash(e.x,1.6,e.z,0xff6a00,2.4,.25);fx.spark(e.x,1.6,e.z,0xffb000,14,7);shake(.12);SND.bx('crack',e.x,e.z);e.pu=1.5}
function bxPre(dt){
 for(const e of enemies)e.sh=false;BX.tn=0;
 for(const o of enemies){if(o.type!=='obelisco'||o.dead||o.w<1||o.drop>0)continue;
  for(const e of enemies){if(e===o||e.dead||e.d.crate||e.type==='obelisco'||e.w<.5)continue;const dx=e.x-o.x,dz=e.z-o.z;if(dx*dx+dz*dz>4.6*4.6)continue;e.sh=true;
   let m=BX.teth[BX.tn];if(!m){m=new THREE.Mesh(GEO.box,new THREE.MeshBasicMaterial({color:new THREE.Color(0xa020ff).multiplyScalar(HDR),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));scene.add(m);BX.teth.push(m)}BX.tn++;
   const y0=3.05+Math.sin(o.t*2)*.12,y1=e.y+.5,x0=o.x,z0=o.z,l=Math.hypot(dx,y1-y0,dz);m.visible=true;m.position.set((x0+e.x)/2,(y0+y1)/2,(z0+e.z)/2);m.lookAt(e.x,y1,e.z);m.scale.set(.05+.03*Math.sin(T*30+e.t),.05,l);m.material.opacity=.55+.35*Math.sin(T*12+e.t*3);
   if(Math.random()<dt*6){const u=Math.random();FXG.add({x:lerp(x0,e.x,u),y:lerp(y0,y1,u),z:lerp(z0,e.z,u),vx:0,vy:0,vz:0,life:.25,s0:.08,s1:0,c:CC(0xff7ae0),scroll:1})}}}
 for(let i=BX.tn;i<BX.teth.length;i++)BX.teth[i].visible=false;
}
function bxBeh(e,dt,vz,ar){const t=e.type,d=e.d;if(d.boss)return bsBeh(e,dt,vz);if(d.nuc)return nuBeh(e,dt);
 if(t==='mantide'){
  if(e.hopU!=null){e.hopU+=dt/.42;const u=Math.min(1,e.hopU);e.x=e.bx=lerp(e.hx0,e.hx1,E.ioC(u));e.jy=Math.sin(Math.PI*u)*1.25;
   if(u>=1){e.hopU=null;e.jy=0;e.pu=1.2;fx.smoke(e.x,.1,e.z,PL.dust,3,.4);fx.ring(e.x,.05,e.z,0xd8ff3c,.9,.25);SND.bx('mantisLand',e.x,e.z);e.ht=rnd(.6,1.1)}return vz*.7}
  e.ht-=dt;if(e.ht<.28&&!e.tele&&e.z<-6){e.tele=1;const li=LANES.reduce((b,v,i)=>Math.abs(v-e.x)<Math.abs(LANES[b]-e.x)?i:b,0),pl=LANES.reduce((b,v,i)=>Math.abs(v-R.x)<Math.abs(LANES[b]-R.x)?i:b,0);
   let ni=Math.random()<.6&&pl!==li?li+Math.sign(pl-li):li+(Math.random()<.5?-1:1);if(ni<0)ni=1;if(ni>4)ni=3;e.hx1=LANES[ni];fx.marker(e.hx1,e.z+vz*.5,0xff2a2a,.8,.4)}
  if(e.ht<=0&&e.tele){e.tele=0;e.hopU=0;e.hx0=e.x;SND.bx('mantisJump',e.x,e.z)}
  return vz}
 if(t==='magmite'){e.bt-=dt;
  if(e.bur){if(Math.random()<dt*20)FXG.add({x:e.x+rnd(-.5,.5),y:.08,z:e.z+rnd(-.4,.4),vx:rnd(-1,1),vy:rnd(1.5,3.5),vz:0,g:9,life:.4,s0:.12,s1:0,c:CC(Math.random()<.5?0xff6a00:0xffb000),scroll:1});
   if(e.bt<=0||e.z>-6){e.bur=false;e.inv=false;e.bt=rnd(1.1,1.6);e.pu=1.5;fx.flash(e.x,.5,e.z,0xff6a00,2,.2);fx.spark(e.x,.3,e.z,0xffb000,12,6);fx.debris(e.x,.2,e.z,[0x2a1a17,0x4a3a3a],6,3,.12);fx.ring(e.x,.05,e.z,0xff6a00,1.4,.3);SND.bx('erupt',e.x,e.z)}
   return vz*1.7}
  if(e.bt<=0&&e.z<-10&&e.z>-40){e.bur=true;e.inv=true;e.bt=rnd(.9,1.3);fx.smoke(e.x,.2,e.z,0x3d3f46,4,.5);fx.ring(e.x,.05,e.z,0xff6a00,1.2,.3);SND.bx('burrow',e.x,e.z)}
  return vz}
 if(t==='golem'){if(Math.floor(e.t*1.6)!==e.stp){e.stp=Math.floor(e.t*1.6);if(e.z>-30&&!(e.hold!=null&&e.z>=e.hold)){shake(.03);fx.smoke(e.x+(e.stp%2?.4:-.4),.1,e.z,PL.dust,2,.4);SND.bx('step',e.x,e.z)}}return vz}
 if(t==='fenice'){
  if(e.fs==='in'){if(e.z>=e.hz){e.fs='hov';e.ft=rnd(.7,1.5)}return vz}
  if(e.fs==='hov'){e.ft-=dt;e.bx=e.x=damp(e.x,clamp(R.x+Math.sin(e.t*1.3)*1.4,-XMAX,XMAX),1.2,dt);if(e.ft<=0&&!dying){e.fs='tele';e.ft=.85;e.tx=R.x;SND.bx('phoenixCry',e.x,e.z)}return 0}
  if(e.fs==='tele'){e.ft-=dt;e.tx=damp(e.tx,R.x,2.5,dt);e.tchg=1-e.ft/.85;e.x=damp(e.x,e.x+(e.x-e.tx)*.1,2,dt);if(Math.random()<dt*30)FXG.add({x:e.x+rnd(-.5,.5),y:e.y+rnd(-.3,.4),z:e.z,vx:0,vy:rnd(.5,1.5),vz:0,life:.3,s0:.14,s1:0,c:CC(0xffb000),scroll:0});
   if(e.ft<=0){e.fs='dive';e.tchg=0;e.dz0=e.z;e.dx0=e.x;fx.flash(e.x,e.y,e.z,0xffb000,2,.2);SND.bx('phoenixDive',e.x,e.z)}return 0}
  if(e.fs==='dive'){const u=clamp((e.z-e.dz0)/Math.max(1,-e.dz0),0,1);e.x=e.bx=lerp(e.dx0,e.tx,Math.min(1,u*1.4));e.y=damp(e.y,.75,5,dt);
   FXG.add({x:e.x+rnd(-.3,.3),y:e.y+rnd(-.2,.2),z:e.z-.6,vx:0,vy:rnd(0,1),vz:0,life:.35,s0:.2,s1:0,c:CC(pick([0xff6a00,0xffb000,0xff2a2a])),scroll:0});return 32}
  return vz}
 if(t==='spettro'){e.pt-=dt;
  if(e.ph==='vis'&&e.pt<=0){e.ph='out';e.pt=.28;SND.bx('ghostOut',e.x,e.z)}
  else if(e.ph==='out'&&e.pt<=0){e.ph='gone';e.pt=rnd(.7,1);e.inv=true}
  else if(e.ph==='gone'&&e.pt<=0){e.ph='in';e.pt=.28;const li=LANES.indexOf(LANES.reduce((b,v)=>Math.abs(v-e.x)<Math.abs(b-e.x)?v:b));let ni=rint(0,4);if(ni===li)ni=(ni+rint(1,4))%5;e.x=e.bx=LANES[ni];fx.portal(e.x,e.y+.2,e.z,0xff00d8,.4);SND.bx('ghostIn',e.x,e.z)}
  else if(e.ph==='in'&&e.pt<=0){e.ph='vis';e.pt=rnd(1.3,1.9);e.inv=false}
  if(e.ph==='in'&&e.pt<.12)e.inv=false;
  if(e.z>-5&&e.ph!=='vis'){e.ph='vis';e.inv=false;e.pt=9}
  return e.ph==='gone'?vz*1.4:vz}
 if(t==='occhio'){e.ot-=dt;const w=e.m.userData.warn;
  if(e.os==='idle'){w.visible=false;if(e.ot<=0&&e.z>-34&&e.z<-6&&!dying&&e.w>=1){e.os='lock';e.ot=1.1;e.lx=LANES.reduce((b,v)=>Math.abs(v-R.x)<Math.abs(b-R.x)?v:b);SND.bx('eyeCharge',e.x,e.z)}}
  else if(e.os==='lock'){e.x=e.bx=damp(e.x,e.lx,5,dt);const u=1-e.ot/1.1,l=Math.max(.1,4-e.z);w.visible=true;w.position.set(e.lx,.05,(e.z+4)/2);w.scale.set(1.2,.02,l);w.userData.mat.opacity=(.15+.4*Math.abs(Math.sin(u*u*Math.PI*7)))*(.5+.5*u);e.tchg=u;
   if(e.ot<=0){e.os='fire';e.ot=.42;e.bh=false;w.visible=false;e.tchg=0;fx.beam(e.lx,e.y,e.z+.5,4,0x00ff9a,.9,.45);fx.beam(e.lx,e.y,e.z+.5,4,0xffffff,.32,.4);fx.beam(e.lx,.06,e.z,4,0x00ff9a,1.6,.5);fx.flash(e.x,e.y,e.z+.5,0x00ff9a,2.6,.3);lightX(e.lx,1.5,-3,0x00ff9a,3);shake(.1);SND.bx('eyeBeam',e.x,e.z)}}
  else if(e.os==='fire'){if(!e.bh&&!dying&&Math.abs(R.x-e.lx)<.8){e.bh=true;hurt(d.dmg);fx.flash(R.x,.8,0,0x00ff9a,2,.2)}if(Math.random()<.6)fx.spark(e.lx+rnd(-.4,.4),.1,rnd(e.z,3),0x00ff9a,1,4);if(e.ot<=0){e.os='idle';e.ot=rnd(1.6,2.4)}}
  return e.os==='idle'?vz:0}
 return vz}
function bxAnim(e,dt,yy,vz){const t=e.type,r=e.r,m=e.m;e.chg=e.tchg||0;if(e.d.boss)return bsAnim(e,dt,yy);if(e.d.nuc)return nuAnim(e,dt,yy);
 if(t==='mantide'){yy+=e.jy||0;const air=e.hopU!=null,crouch=e.tele?.12:0;yy-=crouch;r.legs.forEach((l,j)=>l.rotation.x=air?-.6:Math.sin(e.t*12+j*1.6)*.35);r.arms.forEach((a,j)=>{a.rotation.x=e.tele?-.9:-.2+Math.sin(e.t*3+j)*.15;a.userData.f.rotation.x=e.tele?-1.2:-.2});
  r.head.rotation.y=Math.sin(e.t*2.2)*.4;r.wings.forEach((w,j)=>w.rotation.z=air?(j?-1:1)*Math.sin(e.t*60)*.5:0);m.rotation.x=air?-.25:0;m.rotation.z=damp(m.rotation.z,clamp(-e.vx*.08,-.4,.4),8,dt)}
 else if(t==='sporangio'){const p=1+.07*Math.sin(e.t*4);r.sac.scale.set(p,2-p,p);r.ten.forEach((g,j)=>{g.rotation.x=Math.sin(e.t*2+j)*.3;g.rotation.z=Math.cos(e.t*1.7+j)*.3});yy+=Math.sin(e.t*1.5)*.15;m.rotation.y+=dt*.4;
  if(Math.random()<dt*5)FXG.add({x:e.x+rnd(-.5,.5),y:yy-.2,z:e.z+rnd(-.5,.5),vx:rnd(-.3,.3),vy:rnd(-.6,-.2),vz:0,life:1,s0:.1,s1:0,c:CC(Math.random()<.5?0xff3cac:0xd8ff3c),scroll:0});if(e.z>-22&&e.z<-3&&Math.random()<dt*.5)SND.bx('sporePuff',e.x,e.z)}
 else if(t==='sporina'){r.core.scale.setScalar(.5*(1+.2*Math.sin(e.t*16)));m.rotation.y+=dt*8;m.rotation.x+=dt*5;yy+=Math.sin(e.t*7)*.08}
 else if(t==='carnivora'){const tg=Math.atan2(R.x-e.x,-e.z);e.yaw=damp(e.yaw,clamp(tg,-.8,.8),5,dt);r.tur.rotation.y=e.yaw;r.stem.rotation.z=Math.sin(e.t*1.6)*.08;r.stem.rotation.x=Math.sin(e.t*1.2)*.05-e.chg*.15;spr(e.rc,0,260,14,dt);r.jaw.rotation.x=-(.12+e.chg*.7+Math.max(0,e.rc.x)*.5);r.tur.position.z=-Math.max(0,e.rc.x)*.15}
 else if(t==='magmite'){e.sink=damp(e.sink,e.bur?1:0,9,dt);yy-=e.sink*1.25;r.body.rotation.y+=dt*(e.bur?6:1.5);r.body.scale.y=1+.08*Math.sin(e.t*8);r.crk.forEach((c,j)=>c.scale.y=1+.4*Math.sin(e.t*7+j));yy+=Math.abs(Math.sin(e.t*6))*.08*(1-e.sink)}
 else if(t==='golem'){const w=e.t*5.2,mv=e.hold!=null&&e.z>=e.hold?.3:1;r.legs.forEach((l,j)=>l.rotation.x=Math.sin(w+j*Math.PI)*.4*mv);r.arms.forEach((a,j)=>a.rotation.x=-Math.sin(w+j*Math.PI)*.35*mv-e.chg*1.6*(j?0:1));r.tor.rotation.z=Math.sin(w)*.05;yy+=Math.abs(Math.cos(w))*.08*mv;r.core.scale.setScalar(1+.25*Math.sin(e.t*6)+e.chg*.5);spr(e.rc,0,200,12,dt);r.tor.rotation.x=-Math.max(0,e.rc.x)*.06}
 else if(t==='fenice'){const fl=e.fs==='dive'?40:e.fs==='tele'?24:14;r.wings.forEach((w,j)=>w.rotation.z=(j?-1:1)*(Math.sin(e.t*fl)*.55+(e.fs==='dive'?.9:0)));r.body.rotation.x=e.fs==='dive'?.35:e.fs==='tele'?-.3:Math.sin(e.t*3)*.08;r.fl.scale.y=.7+Math.random()*.4+(e.fs==='dive'?.8:0);
  yy+=e.fs==='dive'?0:Math.sin(e.t*3.2)*.18;m.rotation.z=damp(m.rotation.z,clamp(-e.vx*.12,-.7,.7),8,dt);if(Math.random()<dt*14)FXG.add({x:e.x+rnd(-.3,.3),y:yy,z:e.z-.6,vx:0,vy:rnd(.4,1.2),vz:-.5,life:.4,s0:.12,s1:0,c:CC(Math.random()<.5?0xff6a00:0xffb000),scroll:1})}
 else if(t==='spettro'){const tgt=e.ph==='vis'?1:e.ph==='gone'?0:e.ph==='out'?e.pt/.28:1-e.pt/.28;e.op=tgt;r.mats.forEach(mm=>mm.opacity=.15+.85*e.op);r.eyes.forEach(x=>x.visible=e.op>.4);r.hands.forEach((h,j)=>{h.position.y=Math.sin(e.t*3+j*2)*.12;h.rotation.y+=dt*3});
  r.tat.forEach((p,j)=>p.rotation.x=Math.sin(e.t*5+j)*.3);yy+=Math.sin(e.t*2.2)*.16;m.scale.x*=.6+.4*e.op;m.scale.z*=.6+.4*e.op;m.scale.y*=1+(1-e.op)*.5;m.rotation.z=damp(m.rotation.z,clamp(-e.vx*.1,-.5,.5),6,dt);
  if(e.op<.9&&Math.random()<dt*24)FXG.add({x:e.x+rnd(-.4,.4),y:yy+rnd(-.6,.6),z:e.z,vx:0,vy:rnd(.5,1.5),vz:0,life:.4,s0:.1,s1:0,c:CC(0xff00d8),scroll:0})}
 else if(t==='obelisco'){r.top.position.y=3.05+Math.sin(e.t*2)*.12;r.top.rotation.y+=dt*1.6;r.ring.scale.setScalar(1.3*(1+.08*Math.sin(e.t*5)));r.ring.rotation.z+=dt}
 else if(t==='occhio'){const dx=R.x-e.x,dz=-e.z;r.eye.rotation.y=damp(r.eye.rotation.y,clamp(Math.atan2(dx,dz),-.7,.7),6,dt);r.eye.rotation.x=damp(r.eye.rotation.x,.25,4,dt);
  const op=e.os==='lock'?1:e.os==='fire'?1.2:.6+.08*Math.sin(e.t*3);r.lidT.position.y=.4+op*.1;r.lidB.position.y=-.44-op*.08;r.pup.scale.set(e.os==='lock'?.5:1,1,e.os==='lock'?.5:1);r.iris.scale.setScalar(1+e.chg*.4);
  r.ten.forEach((g,j)=>{g.rotation.x=Math.sin(e.t*2.4+j)*.35;g.rotation.z=Math.cos(e.t*2+j*1.3)*.35});r.sh.rotation.y+=dt*(e.os==='lock'?5:1.2);r.sh.rotation.x=Math.sin(e.t)*.3;yy+=Math.sin(e.t*1.8)*.14}
 return yy}
function bxDie(e){const t=e.type,x=e.x,y=e.y,z=e.z;if(e.d.boss)return bsDie(e);
 if(t==='mantide'){for(let i=0;i<14;i++)FXG.add({x,y:.9,z,vx:rnd(-4,4),vy:rnd(2,6),vz:rnd(-4,4),g:16,life:rnd(.4,.8),s0:.12,s1:0,c:CC(Math.random()<.6?0xd8ff3c:0xff8800),scroll:1});fx.decal(x,z,.8,4)}
 else if(t==='sporangio'){if(z<-1.5)for(let i=0;i<3;i++){const a=i*2.094+rnd(-.3,.3);spawnE('sporina',clamp(x+Math.cos(a)*1.1,-XMAX,XMAX),z+Math.sin(a)*.8-.4,{w:.25,t:i*.4});}
  for(let i=0;i<18;i++){const a=rnd(0,6.28);FXG.add({x,y:y+.2,z,vx:Math.cos(a)*rnd(2,5),vy:rnd(-1,3),vz:Math.sin(a)*rnd(2,5),drag:2.5,life:rnd(.5,1),s0:.16,s1:0,c:CC(Math.random()<.5?0xff3cac:0xd8ff3c),scroll:1})}fx.ring(x,y,z,0xff3cac,2.2,.4)}
 else if(t==='carnivora'){fx.debris(x,1,z,[0x2a3a20,0x7a4a1a,0xff3cac],12,4,.16)}
 else if(t==='magmite'){for(let i=0;i<12;i++)FXG.add({x,y:.4,z,vx:rnd(-3,3),vy:rnd(3,7),vz:rnd(-3,3),g:18,life:rnd(.5,.9),s0:.15,s1:0,c:CC(pick([0xff6a00,0xffb000,0xfff07a])),scroll:1})}
 else if(t==='golem'){const R2=3.2,dm=e.hp0*.45;emit(.5,(dt,u)=>{if(Math.random()<dt*30)fx.fire(x+rnd(-1.4,1.4),rnd(.2,1.6),z+rnd(-1.4,1.4),rnd(.5,.9))});
  setTimeout(()=>{if(state!=='play')return;explode(x,.6,z,0xff6a00,1.7,{debris:[0x4a3530,0x2a1a17,0xff6a00]});fx.ring(x,.06,z,0xffb000,R2*1.3,.5);shake(.25);SND.bx('eruption',x,z);
   for(const o of enemies)if(!o.dead&&o.w>=.5&&!o.inv&&Math.hypot(o.x-x,o.z-z)<R2+o.d.r)hitE(o,dm,null);axZone('lava',x,z,1.6,2.6,e.hp0*.25,0xff6a00,null)},220)}
 else if(t==='fenice'){for(let i=0;i<16;i++)FXG.add({x,y,z,vx:rnd(-5,5),vy:rnd(1,6),vz:rnd(-5,5),g:6,drag:1.5,life:rnd(.4,.9),s0:.18,s1:0,str:1.5,c:CC(pick([0xff6a00,0xffb000,0xfff07a])),scroll:1})}
 else if(t==='spettro'){fx.ring(x,y,z,0xff00d8,2,.35);fx.portal(x,y,z,0xff00d8,.35);for(let i=0;i<12;i++)FXG.add({x,y,z,vx:rnd(-2,2),vy:rnd(1,4),vz:rnd(-2,2),drag:2,life:rnd(.5,1),s0:.12,s1:0,c:CC(Math.random()<.5?0xff00d8:0x5a10b0),scroll:1})}
 else if(t==='obelisco'){fx.debris(x,2,z,[0x2a0a5a,0xa020ff,0xff7ae0],18,6,.22);fx.ring(x,.06,z,0xa020ff,4.6,.5);fx.flash(x,2.5,z,0xff7ae0,3,.3);SND.bx('crystalBreak',x,z)}
 else if(t==='occhio'){e.m.userData.warn.visible=false;for(let i=0;i<16;i++)FXG.add({x,y,z,vx:rnd(-4,4),vy:rnd(1,5),vz:rnd(-4,4),g:10,life:rnd(.4,.8),s0:.14,s1:0,c:CC(Math.random()<.6?0x00ff9a:0xdff6ff),scroll:1});fx.flash(x,y,z,0x00ff9a,3,.25)}
}
/*BX_CODE_END*/
/* ================= INPUT ================= */
/* B4: STERZO dolce/normale/rapido = tutte le corsie col 70/55/42% della larghezza */
const SENSF=[.7,.55,.42],sens=()=>XMAX*2/(Math.min(APP.w,700)*SENSF[SV.steer??1]);
canvas.addEventListener('pointerdown',e=>{
 audio();if(dragId!==null)return;
 if(state==='evo'){if(!evo||!evo.ready)return;resumeEvo()}
 else if(state==='wait')beginCount();
 if(state==='play'||state==='count'){dragId=e.pointerId;touching=true;sx=e.clientX;srx=R.tx;try{canvas.setPointerCapture(e.pointerId)}catch(_){}}
});
canvas.addEventListener('pointermove',e=>{if(e.pointerId!==dragId)return;R.tx=clamp(srx+(e.clientX-sx)*sens(),-XMAX,XMAX);if(R.tx===XMAX||R.tx===-XMAX){sx=e.clientX;srx=R.tx}});
const up=e=>{if(e.pointerId!==dragId)return;dragId=null;touching=false};
canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
function menuRot(dt){
 /* arma appena montata dall'arsenale: il rover si gira di tre quarti per mostrarla, poi riprende il giro lento */
 if(ROT.foc!=null&&ROT.drag==null){const d=Math.atan2(Math.sin(ROT.foc-ROT.yaw),Math.cos(ROT.foc-ROT.yaw));ROT.yaw+=d*Math.min(1,dt*5);ROT.idle=Math.min(ROT.idle,1.6);if(Math.abs(d)<.01)ROT.foc=null}
 if(ROT.drag==null){ROT.idle+=dt;ROT.yaw+=ROT.v*dt;ROT.v*=Math.exp(-2.4*dt);
  if(ROT.idle>3.2){const tg=Math.PI+Math.sin(T*.35)*1.1,d=Math.atan2(Math.sin(tg-ROT.yaw),Math.cos(tg-ROT.yaw));ROT.yaw+=d*Math.min(1,dt*Math.min(1.8,(ROT.idle-3.2)*.9));ROT.pitch=damp(ROT.pitch,0,1.4,dt)}}
 if(window.__yaw!=null)ROT.yaw=window.__yaw;R.g.rotation.y=ROT.yaw;
 const sp=Math.abs(ROT.v);if(sp>2.5&&ROT.drag!=null)SND.home('rotate');
}
const HOMEOUT=new Set(['ha','ar','bx','op']);
{const mn=ui('menu');
 mn.addEventListener('pointerdown',e=>{if(state!=='menu'||ROT.drag!=null||e.target.closest('.sheet,button,.coinbox,.st2,#bxD,.mbar,.hub,#mvTitle'))return;audio();
  ROT.foc=null;ROT.drag=e.pointerId;ROT.lx=e.clientX;ROT.ly=e.clientY;ROT.lt=performance.now();ROT.v=0;ROT.idle=0;ROT.tx=e.clientX;ROT.ty=e.clientY;ROT.tt=ROT.lt;ROT.tm=0;try{mn.setPointerCapture(e.pointerId)}catch(_){}
  if(!SV.rotHint){SV.rotHint=1;save();ui('rotH').classList.add('gone')}});
 mn.addEventListener('pointermove',e=>{if(e.pointerId!==ROT.drag)return;const now=performance.now(),dx=e.clientX-ROT.lx,dy=e.clientY-ROT.ly,dts=Math.max(8,now-ROT.lt)/1000,k=6.2/Math.min(APP.w,520);
  ROT.tm=Math.max(ROT.tm,Math.hypot(e.clientX-ROT.tx,e.clientY-ROT.ty));ROT.yaw+=dx*k;ROT.pitch=clamp(ROT.pitch+dy*.0045,-.34,.5);ROT.v=lerp(ROT.v,dx*k/dts,.5);ROT.lx=e.clientX;ROT.ly=e.clientY;ROT.lt=now;ROT.spun+=Math.abs(dx*k);if(ROT.spun>.5){ROT.spun=0;if(SND.ready)SND.home('rotate')}});
 const end=e=>{if(e.pointerId!==ROT.drag)return;ROT.drag=null;ROT.idle=0;
  /* tocco secco fuori dal pannello in una schermata della home (Hangar, Arsenale, Bestiario, Opzioni) = indietro alla base, come la freccia */
  if(e.type==='pointerup'&&state==='menu'&&HOMEOUT.has(MV.v)&&ROT.tm<10&&Math.hypot(e.clientX-ROT.tx,e.clientY-ROT.ty)<10&&performance.now()-ROT.tt<450&&ui('bxD').hidden&&ui('arD').hidden){ROT.v=0;mNav('hub');return}if(performance.now()-ROT.lt>90)ROT.v=0;ROT.v=clamp(ROT.v,-14,14)};
 mn.addEventListener('pointerup',end);mn.addEventListener('pointercancel',end)}
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!ui('ask').hidden){e.preventDefault();e.stopImmediatePropagation();askEnd(0);return}if(!ui('arD').hidden){e.preventDefault();audio();arClose();return}if(!ui('bxD').hidden){e.preventDefault();bxClose();return}}
 if(!ui('bxD').hidden&&(e.key==='ArrowLeft'||e.key==='ArrowRight')&&!(e.target&&e.target.id==='bxC')){e.preventDefault();bxStep(e.key==='ArrowRight'?1:-1);return}
 if(e.key==='Escape'){
  if(armOpen){e.preventDefault();armSet(false);return}if(state==='pause'){e.preventDefault();ui('resB').click();return}if(state==='menu'&&MV.v!=='title'){e.preventDefault();if(MV.v==='pl'&&GX.ov){gxOv(false);return}mNav(MV.v==='hub'?'title':'hub');return}}
 if((e.key==='Escape'||e.key==='p'||e.key==='P')&&(state==='play'||state==='count')){e.preventDefault();pauseGame();return}keys[e.key]=true;if(e.key===' '){e.preventDefault();if(state==='wait')beginCount();else if(state==='evo'&&evo&&evo.ready)resumeEvo()}const n=+e.key;if(n>0){const o=WORDER.filter(i=>SV.weapons[i]);if(o[n-1])selectW(o[n-1])}});
addEventListener('keyup',e=>{keys[e.key]=false});

/* ================= CICLO ================= */
let last=performance.now(),hudT=0,lastN=-1;
/* frame rate per stato: 60 in gioco e nelle animazioni (30 con "risparmio batteria"), 30 nei menu e al mercante, 20 in pausa.
 Sugli schermi a 90/120 Hz evita di disegnare piu' di quanto serva (batteria). */
const FPSCAP={menu:30,shop:30,over:30,pause:20};
/* B3: dito alzato in corsa = il tempo rallenta al 35%; dopo 1,5 s il gioco si ferma finche' non si tocca di nuovo */
function loop(now){
 requestAnimationFrame(loop);
 if(now-last<1000/((TSP.go?0:FPSCAP[state])||(SV.eco?30:60))-2.5)return;
 const rdt=Math.min(.05,(now-last)/1000);last=now;T+=rdt;
 try{audioTick(rdt)}catch(e){if(!window.__audErr){window.__audErr=1;console.warn('audio',e)}} /* un errore audio non deve mai fermare il gioco */
 if(state==='evo'&&evo){if(curPal!==PALE){setPal(PALE);curPal=PALE}if(window.__evT!=null){while(evo.t<window.__evT-1e-6)updEvo(Math.min(1/60,window.__evT-evo.t));updEvo(0)}else updEvo(rdt);updDN(rdt,0);PP.bs=1.3;PP.th=PP.ldr?.9:2.2;PP.ca=damp(PP.ca,0,4,rdt);PP.fl=Math.max(0,PP.fl-rdt*PP.flD);PP.fade=damp(PP.fade,0,7,rdt);PP.sat=1.18;PP.tint.setRGB(1,1,1);PP.low=0;draw(evoScene,evoCam);return}
 hgSync();
 if(GX.on&&state==='menu'||state==='warp'){gxFrame(rdt);return}/* mappa stellare e volo: solo la loro scena */
 if(state==='menu'&&MV.v==='title'){tspFrame(rdt);return}/* titolo: spazio profondo, niente rover */
 if(curPal!==PL.pal&&!HNG.on){setPal(PL.pal);curPal=PL.pal}
 if(armOpen&&state!=='play')armSet(false);
 let sg=1;if(state==='play'&&!dying&&!armOpen){if(slowT>0){slowT-=rdt;sg=.3}
  }
 slowF=state==='play'?slowF+(sg-slowF)*Math.min(1,rdt*12):1;
 let dt=armOpen?0:rdt*timeScale*slowF*(state==='play'&&!dying&&timeScale===1?runSpeed:1);if(hitstop>0&&!armOpen){hitstop-=rdt;dt=0}
 shN=0;
 const play=state==='play';
 if(play){if(runSpeed===1.5&&!dying&&timeScale===1){const n=Math.max(1,Math.ceil(dt/.021)),step=dt/n;for(let i=0;i<n&&state==='play';i++){update(step);if(dying||hitstop>0||timeScale!==1)break}}else if(dt>.021){update(dt/2);if(state==='play')update(dt/2)}else update(dt)}/* a 1,5× sotto-passi <=21 ms anche a 30 fps: collisioni e fisica restano precise */
 else if(state==='intro'){introT+=rdt;R.g.rotation.y=damp(R.g.rotation.y,0,4,rdt);if(introT>.4&&introT-rdt<=.4){R.hop=1;SND.intro()}if(introT>1.3){R.g.rotation.y=0;toWait('per partire','to start');camK=8}}
 else if(state==='count'){countT-=rdt;const n=Math.ceil(countT/.5);if(n!==lastN&&n>0){lastN=n;const c=ui('cN');c.classList.remove('via');c.textContent=n;retrig(c,'pop');SND.count(n)}
  R.x=damp(R.x,R.tx,14,rdt);R.rev=1;
  if(countT<=0){state='play';R.rev=0;const c=ui('cN');c.textContent=$t('VIA!','GO!');c.classList.remove('pop');retrig(c,'via');SND.count(0);ui('hud').hidden=false;setTimeout(()=>{if(state==='play'||state==='count')ui('count').hidden=true},820);if(run&&run.t===0&&!run.bn){run.bn=1;banner(PL.name,`${$t('Giro','Loop')} ${cycle+1} · ${wvName()}`,1)}fx.ring(R.x,.05,0,0xffffff,2.2,.4);shake(.1)}}
 else if(state==='menu'){const bxo=!ui('bxD').hidden;
  /* scheda del bestiario aperta: la scena della home resta ferma sull'ultimo fotogramma (coperta dal pannello), si anima solo l'anteprima */
  if(bxo&&BXV.drawn>2&&BXV.fw===APP.w&&BXV.fh===APP.h){bxvDraw(rdt);return}
  menuRot(rdt);gtex.offset.y+=rdt*.12;if(bxo){bxvDraw(rdt);BXV.fw=APP.w;BXV.fh=APP.h}}
 const vdt=play?dt:rdt;
 if(state==='menu'||state==='intro'){turn.visible=true;turn.rotation.y=R.g.rotation.y;turn.scale.setScalar(state==='intro'?Math.max(.001,1-introT*2):1);turn.position.set(0,0,0)}else turn.visible=false;
 if(state!=='play'&&state!=='count'&&state!=='menu')R.rev=damp(R.rev,0,6,rdt);
 if(!play)R.vx=damp(R.vx,0,8,rdt);
 if(state==='menu'){R.g.position.set(0,0,0)}
 rigRobot(vdt,play?S:0);
 if(play||state==='count')robotEmit(vdt,play?S:0);
 if(play)tkUpd(vdt,S);
 if(!play){if(state==='count'||state==='wait'||state==='shop'||state==='over')rigDrones(rdt,false)}
 rigShip(vdt);rigGate(vdt);rigWalls(vdt);
 groundTint.lerp(groundTintGoal,1-Math.exp(-3*vdt));groundMat.color.copy(groundTint);
 if(state!=='menu'&&SV.fx)ambient(vdt);
 skyOrb.rotation.y+=rdt*.02;skyRing.rotation.z+=rdt*.01;
 if(turn.visible)turn.userData.ring.scale.setScalar(1+.015*Math.sin(T*3));
 efxUpd(vdt,play?S:0);ifxUpd(vdt,play?S:0);emitUpd(vdt);
 FXG.update(vdt,play?S:0);SG.update(vdt,play?S:0);ZAP.update(vdt,play?S:0);FXS.update(vdt,play?S:0);FXD.update(vdt,play?S:0);
 shadowsPass();SH.count=shN;SH.instanceMatrix.needsUpdate=true;
 if(play||state==='count'||state==='wait'){hudT-=rdt;if(hudT<=0){hudT=.05;hud()}if(barDirty){barDirty=false;renderTab();if(armOpen)renderBar()}}
 updCam(rdt);
 fxTick(rdt,dt,play);
 COINI.sync();
 scene.updateMatrixWorld();HPB.sync();SG.sync(vdt);ZAP.sync();btSync();shopPalTick(rdt);
 window.__fr=(window.__fr||0)+1;if(HNG.on)hgFrame(rdt);else draw(scene,camera);if(window.__fr===1)window.__f1=performance.now();
}

/* ================= EFFETTI EXTRA E AUDIO PER FOTOGRAMMA ================= */
const DN=[];
/* E1: scritte in volo da 12 elementi riciclati (niente createElement in gioco), al massimo 6 insieme, impilate senza sovrapporsi;
   i numeri di danno normali solo con l'opzione NUMERI DI DANNO (restano critici, stati, monete) */
const DNP=[];
function dmgNum(x,y,z,v,col,big){if(typeof v==='number'&&!SV.dmgN)return;
 if(DN.length>=6){const o=DN.shift();o.el.style.display='none';DNP.push(o.el)}
 let el=DNP.pop();if(!el){el=document.createElement('b');ui('fly').appendChild(el)}
 el.className='dn'+(big==='coin'?' coin':big==='st'?' stl':big?' big':'');el.textContent=v;el.style.color=big==='coin'?'':typeof col==='number'?hex(new THREE.Color(col).lerp(CC(0xffffff),.55).getHex()):col;el.style.display='';el.style.opacity=1;
 /* etichette (stati, monete, avvisi): se ce n'e' gia' una recente vicina, questa va piu' in alto */
 let yy=y;if(big==='st'||big==='coin'){for(const d of DN)if(d.lb&&d.t<.45&&Math.abs(d.x-x)<1.2&&Math.abs(d.y0-yy)<.4)yy=d.y0+.45}
 DN.push({el,x:x+(big==='st'||big==='coin'?0:rnd(-.25,.25)),y:yy,y0:yy,z,t:0,lb:big==='st'||big==='coin',big:big==='st'?true:big})}
function updDN(dt,S){for(let i=DN.length-1;i>=0;i--){const d=DN[i];d.t+=dt;d.y+=dt*(1.5-d.t*1.9);d.z+=S*dt*.6;if(d.t>.85){d.el.style.display='none';DNP.push(d.el);DN.splice(i,1);continue}PV.set(d.x,d.y,d.z).project(camera);const sx=(PV.x*.5+.5)*APP.w,sy=(-PV.y*.5+.5)*APP.h,sc=(d.t<.1?.5+d.t/.1*.8:1.3-Math.min(.3,(d.t-.1)*1.4))*(d.big===true?1.2:1);d.el.style.transform=`translate(${sx|0}px,${sy|0}px) translate(-50%,-50%) scale(${sc.toFixed(2)})`;d.el.style.opacity=d.t>.6?(1-(d.t-.6)/.25).toFixed(2):1}}
function coinPop(v){coinAcc+=v;coinAccT=.3}
function coinRare(c,cv){const t=c.t;SND.coinRare(t);if(t>=3)dmgNum(c.x,c.y+.9,c.z,COINT[t].n.toUpperCase()+' +'+cv,0xffe27a,'coin')}
function casing(){if(++casN%2)return;const p=new V3(.3,.05,-.15).applyMatrix4(R.gun.matrixWorld);FXD.add({x:p.x,y:p.y,z:p.z,vx:rnd(1.5,3),vy:rnd(2.5,4),vz:rnd(.5,2),g:18,life:1.1,s0:.055,s1:0,ease:E.late,vr:rnd(10,20),c:CC(0xd9a441),scroll:1,bounce:1,floor:.02,sq:[1,1,2.4]});SND.casing()}
function backfire(){const p=R.exh.clone().applyMatrix4(R.ch.matrixWorld);fx.flash(p.x,p.y+.1,p.z,0xff9a2f,.6,.12);fx.spark(p.x,p.y+.1,p.z,0xffb347,5,3,{scroll:0});FXS.add({x:p.x,y:p.y+.1,z:p.z,vx:0,vy:2,vz:.5,drag:1,life:.6,s0:0,s1:.3,ease:E.bell,vr:3,c:CC(0x26282d),scroll:0});LM.position.copy(p);LM.color.setHex(0xff9a2f);LM.intensity=.8;SND.backfire()}
function fireworks(){for(let i=0;i<6;i++)setTimeout(()=>{if(state!=='play'&&state!=='shop')return;const x=rnd(-4,4),z=rnd(-24,-12),y0=.5,y1=rnd(6,9),col=pick([0xff4d5e,0xffc23d,0x37e0ff,0x7dffb0,0xc6a8ff,0xff8a3d]);
 emit(.55,(dt,u)=>{if(Math.random()<.7)FXG.add({x:x+rnd(-.05,.05),y:y0+(y1-y0)*u,z,vx:rnd(-.3,.3),vy:-1,vz:0,life:.35,s0:.09,s1:0,c:CC(0xffd27a),scroll:0})});
 setTimeout(()=>{if(state!=='play'&&state!=='shop')return;for(let k=0;k<50;k++){const d=runit(),v=rnd(4,7);FXG.add({x,y:y1,z,vx:d.x*v,vy:d.y*v,vz:d.z*v,g:3.5,drag:1.4,life:rnd(.9,1.5),s0:.11,s1:0,str:1.5,c:CC(k%5?col:0xffffff),scroll:0})}fx.flash(x,y1,z,col,1.3,.25);lightX(x,y1,z,col,3);SND.firework(x)},550)},i*260)}
function weather(dt){const a=PL.amb;if(a==='dust')return;/* Ferrox: niente mulinello di sabbia ai bordi strada */wxT-=dt*WV.wx;if(wxT>0)return;
 if(a==='spark'){wxT=rnd(6,12);PP.flc.setRGB(.8,.65,1);PP.fl=.4;PP.flD=2;hemi.intensity=2.4;setTimeout(()=>{PP.fl=.25;hemi.intensity=2},140);SND.thunder()}
 else if(a==='ember'){wxT=rnd(.4,1.1);const p=pick(props);for(let i=0;i<10;i++)FXG.add({x:p.position.x+rnd(-.5,.5),y:.5,z:p.position.z,vx:rnd(-1,1),vy:rnd(4,7),vz:rnd(-1,1),g:12,life:rnd(.6,1),s0:.12,s1:0,c:CC(i%2?0xff6a2a:0xffb347),scroll:1})}
 else if(a==='snow'){wxT=rnd(4,8);for(let i=0;i<60;i++)FXD.add({x:rnd(-14,-6),y:rnd(1,6),z:rnd(-40,0),vx:rnd(6,10),vy:-rnd(.5,1.5),vz:0,life:2.5,s0:.07,s1:.0001,ease:E.late,vr:5,c:CC(0xffffff),scroll:1})}
 else if(a==='spore'){wxT=rnd(.12,.35);FXG.add({x:rnd(-10,10),y:rnd(.5,3),z:rnd(-30,0),vx:rnd(-.3,.3),vy:rnd(-.2,.2),vz:0,life:1.4,s0:.0001,s1:.13,ease:E.bell,c:CC(0xe8ff6a),scroll:1})}
}
/* richiesta utente (prova): il boss finale si combatte senza musica. true = torna il tema della Vespera */
const VS_MUSIC=false;
function musicState(){
 let sec='none';
 if(state==='menu'||state==='warp')sec='menu';/* nel volo il tema della home sfuma (filtro sotto) */
 else if(state==='shop')sec='shop';
 else if(['play','count','wait','pause','evo','intro'].includes(state))sec=phase==='arena'||phase==='toArena'&&S<2?'arena':phase==='exit'?'shop':'run';
 if(dying||state==='over')sec='none';
 /* Umbra: nell'arena della Vespera niente musica, solo il tappeto d'angoscia (AR.dk lo comanda la cinematica d'ingresso) */
 const umb=sec==='arena'&&SV.planet===4&&!VS_MUSIC;if(umb)sec='none';
 SND.dread(umb?(AR.dk!=null?AR.dk:AR.boss&&!AR.boss.dead&&AR.boss.bs&&AR.boss.bs.ph>1?1.3:1):0);
 SND.music(sec,{planet:SV.planet,cycle});
 if(state==='pause'||armOpen)SND.musFilter(700,.2);else if(state==='evo')SND.musFilter(900,.14);else if(dying&&state!=='over')SND.musFilter(380,.3);else if(state==='warp')SND.musFilter(500,0);else if(AR.mk!=null)SND.musFilter(240+19760*AR.mk*AR.mk,.34*AR.mk);else SND.musFilter(20000);
}
function audioTick(rdt){
 if(!SND.ready)return;
 SND.musTick();SND.ambTick();musicState();
 const play=state==='play',on=(play||state==='count'||state==='wait'||state==='shop')&&R.g.visible&&!dying;
 SND.engine(play&&!armOpen?S:0,R.rev,on&&!armOpen,Math.abs(R.vx));
 SND.thruster(shopM.visible&&ship.st!=='off'?(ship.st==='idle'?.08:ship.st==='land'?1-sat(ship.t/2.4)*.75:1):0);
 if(!play)SND.charge(0);
 if(play&&!dying&&hp/maxHP()<.3){hbT-=rdt;if(hbT<=0){hbT=.85;SND.heartbeat();if((hbN=(hbN||0)+1)%2)SND.alarm()}}
}
function fxTick(rdt,dt,play){
 LM.intensity=damp(LM.intensity,0,22,rdt);LX.intensity=damp(LX.intensity,0,7,rdt);if(play)LX.position.z+=S*dt;
 hemi.intensity=damp(hemi.intensity,hemiBase,5,rdt);
 if(play&&!dying&&SV.fx)weather(dt);
 
 if(coinAcc>0){coinAccT-=rdt;if(coinAccT<=0){dmgNum(R.x,1.8,0,'+'+coinAcc,'#ffc23d','coin');coinAcc=0}}
 updDN(rdt,play?S:0);
 PP.ca=damp(PP.ca,0,5,rdt);PP.fl=Math.max(0,PP.fl-rdt*PP.flD);PP.fade=damp(PP.fade,PP.fadeG,state==='over'?3:6,rdt);
 const lowR=(play||state==='count')&&!dying?clamp((.3-hp/maxHP())/.3,0,1):0;PP.low=damp(PP.low,lowR,4,rdt);
 PP.sat=damp(PP.sat,dying||state==='over'?.2:1.18,3,rdt);PP.bs=1;PP.th=PP.ldr?.86:1.8;
 PP.tint.copy(PP.tb);if(branchT>0&&play)PP.tint.multiply(CC(0xf2e6ff));
}
/* opzioni: stessi pulsanti (data-o) in pausa e nella schermata Opzioni della home */
const YN=v=>v?$t('SÌ','ON'):$t('NO','OFF');
const OPTL={fx:()=>$t('EFFETTI VISIVI ','VISUAL EFFECTS ')+YN(SV.fx),eco:()=>'FPS '+(SV.eco?'30':'60'),side:()=>$t('ARMI: ','WEAPONS: ')+(armRight()?$t('A DESTRA','RIGHT'):$t('A SINISTRA','LEFT')),vib:()=>$t('VIBRAZIONE ','VIBRATION ')+YN(SV.vib!==0),
 drone:()=>$t('DRONE: ','DRONE: ')+(SV.droneAuto===false?$t('A COMANDO','MANUAL'):$t('AUTOMATICO','AUTO')),
 steer:()=>$t('STERZO: ','STEERING: ')+[$t('DOLCE','GENTLE'),$t('NORMALE','NORMAL'),$t('RAPIDO','FAST')][SV.steer??1],
 dmg:()=>$t('NUMERI DI DANNO ','DAMAGE NUMBERS ')+YN(!!SV.dmgN),
 diff:()=>$t('DIFFICOLTÀ: ','DIFFICULTY: ')+(SV.relax?$t('RILASSATA','RELAXED'):$t('NORMALE','NORMAL')),
 flash:()=>$t('RIDUCI LAMPI ','REDUCE FLASHES ')+YN(!!SV.lowFl),
 txt:()=>$t('TESTO: ','TEXT: ')+['100%','115%','130%'][SV.txt|0]};
/* K1/K3/J7/L1: scheda INFO */
function infoRender(){const v=ui('verT');if(v)v.textContent=$t('Versione ','Version ')+VERSION;}
/* K4: telefono in orizzontale = avviso "ruota il telefono" e pausa (su computer resta il formato con le bande) */
function rotChk(){const ph=matchMedia('(pointer:coarse)').matches,land=innerWidth>innerHeight&&innerHeight<560;const on=ph&&land;const r=document.getElementById('rotO');if(!r)return;r.hidden=!on;if(on&&(state==='play'||state==='count'))pauseGame()}
addEventListener('resize',()=>setTimeout(rotChk,80));addEventListener('orientationchange',()=>setTimeout(rotChk,200));setTimeout(rotChk,500);
{const g=id=>document.getElementById(id);
 g('expB').addEventListener('click',()=>{audio();save();const c=btoa(unescape(encodeURIComponent(JSON.stringify(SV))));const tx=g('saveTx');tx.hidden=false;tx.value=c;tx.select();g('impGo').hidden=true;
  try{navigator.clipboard.writeText(c).then(()=>toast($t('Codice del salvataggio copiato','Save code copied'),'good'),()=>toast($t('Copia il codice qui sotto','Copy the code below'),null))}catch(e){toast($t('Copia il codice qui sotto','Copy the code below'),null)}});
 g('impB').addEventListener('click',()=>{audio();const tx=g('saveTx');tx.hidden=false;tx.value='';tx.placeholder=$t('Incolla qui il codice','Paste the code here');g('impGo').hidden=false;tx.focus()});
 g('impGo').addEventListener('click',()=>{audio();try{const o=JSON.parse(decodeURIComponent(escape(atob(g('saveTx').value.trim()))));if(!o||typeof o!=='object'||!o.weapons)throw 0;localStorage.setItem(KEY,JSON.stringify(o));IDB.put(JSON.stringify(o));toast($t('Salvataggio caricato','Save loaded'),'good');setTimeout(()=>location.reload(),700)}catch(e){toast($t('Codice non valido','Invalid code'),'bad');SND.deny()}});
 g('errB').addEventListener('click',()=>{audio();const p=g('errT');p.hidden=!p.hidden;if(!p.hidden){let L=[];try{L=JSON.parse(localStorage.getItem(ERRK)||'[]')}catch(e){}p.textContent=L.length?L.join('\n'):$t('Nessun errore registrato.','No errors logged.')}})}
const perfSplit=()=>{const r={};scene.updateMatrixWorld();btSync();renderer.info.autoReset=false;renderer.info.reset();draw(scene,camera);r.all=renderer.info.render.calls;const se=renderer.shadowMap.enabled;renderer.shadowMap.enabled=false;renderer.info.reset();draw(scene,camera);r.noShadow=renderer.info.render.calls;renderer.shadowMap.enabled=se;const pp=PP.on;PP.on=false;renderer.info.reset();draw(scene,camera);r.noPP=renderer.info.render.calls;PP.on=pp;renderer.info.autoReset=true;r.bk=BT.bk.size;let sh=0;BT.bk.forEach(b=>{if(b.castShadow||(b.m&&b.m.castShadow))sh++});r.bkShadow=sh;return JSON.stringify(r)};
function txtApply(){const a=ui('app');a.classList.toggle('ts1',(SV.txt|0)===1);a.classList.toggle('ts2',(SV.txt|0)===2)}
function renderOpts(){for(const v of document.querySelectorAll('.vol')){const k=v.dataset.vol,n=k==='mus'?SV.mvol:SV.svol,i=v.querySelector('input');if(+i.value!==n)i.value=n;i.style.setProperty('--p',n+'%');v.querySelector('.vv').textContent=n?n:$t('MUTO','MUTE');v.classList.toggle('z',!n)}
 for(const b of document.querySelectorAll('[data-o=vib]'))b.hidden=!HAPT.ok;for(const b of document.querySelectorAll('[data-lang]'))b.setAttribute('aria-checked',String(b.dataset.lang===SV.lang));ui('oVis').textContent=$t('VISTA ','VIEW ')+(SV.vis==='nitida'?$t('NITIDA','SHARP'):$t('RETINO','DITHER'));document.querySelectorAll('[data-o]').forEach(b=>{const f=OPTL[b.dataset.o];if(f)b.textContent=f()});
 const h=ui('opHint');if(h)h.textContent=(SV.eco?$t('30 FPS: consuma meno batteria. ','30 FPS: saves battery. '):$t('60 FPS: massima fluidità. ','60 FPS: maximum smoothness. '))+(SV.fx?$t('Effetti visivi completi.','Full visual effects.'):$t('Effetti visivi ridotti: niente scossoni, meteo e particelle decorative.','Reduced visual effects: no screen shake, weather or decorative particles.'))}
ui('oVis').addEventListener('click',()=>{SV.vis=SV.vis==='nitida'?'retino':'nitida';ppSize();save();renderOpts();SND.ui()});
ui('visB').addEventListener('click',()=>{audio();SV.vis=SV.vis==='nitida'?'retino':'nitida';ppSize();save();renderMenu();SND.home('toggle',SV.vis==='nitida');toast(SV.vis==='nitida'?$t('Vista nitida: meno retinatura, più dettaglio','Sharp view: less dither, more detail'):$t('Vista Retino: stile pieno','Dither view: full style'))});
/* cursori del volume: si applica mentre trascini, si salva al rilascio; un suono di prova breve per gli effetti */
document.addEventListener('input',e=>{const v=e.target.closest('.vol');if(!v)return;audio();const n=Math.round(+e.target.value/5)*5;if(v.dataset.vol==='mus')SV.mvol=n;else SV.svol=n;volSync();renderOpts()});
document.addEventListener('change',e=>{const v=e.target.closest('.vol');if(!v)return;save();if(v.dataset.vol==='sfx'&&SV.svol){if(state==='menu')SND.home('slider',SV.svol);else SND.ui()}if(state==='menu')renderMenu()});
document.addEventListener('click',e=>{const lb=e.target.closest('[data-lang]');if(lb){audio();if(lb.dataset.lang!==SV.lang){setLang(lb.dataset.lang);if(state==='menu')SND.home('good');retrig(lb,'ok')}return}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;audio();const o=b.dataset.o;
 if(o==='eco'){SV.eco=!SV.eco;volSync();toast(SV.eco?$t('30 FPS: meno consumo di batteria','30 FPS: lower battery use'):$t('60 FPS: massima fluidità','60 FPS: maximum smoothness'),'good')}
 else if(o==='side'){SV.armR=!armRight();armSide()}
 else if(o==='vib'){SV.vib=SV.vib===0?1:0;if(SV.vib)HAPT.play([22,40,9])}
 else if(o==='drone')SV.droneAuto=SV.droneAuto===false
 else if(o==='steer')SV.steer=((SV.steer??1)+1)%3
 else if(o==='dmg')SV.dmgN=!SV.dmgN
 else if(o==='diff'){SV.relax=!SV.relax;toast(SV.relax?$t('Difficoltà rilassata: i nemici fanno metà danno','Relaxed difficulty: enemies deal half damage'):$t('Difficoltà normale','Normal difficulty'),'good')}
 else if(o==='flash')SV.lowFl=!SV.lowFl
 else if(o==='txt'){SV.txt=((SV.txt|0)+1)%3;txtApply()}
 else if(o==='fx'){SV.fx=!SV.fx;if(!SV.fx){trauma=0;fovKick=0}toast(SV.fx?$t('Effetti visivi attivi','Visual effects on'):$t('Effetti visivi ridotti: restano quelli utili per giocare','Visual effects reduced: only the ones you need to play remain'),'good')}
 save();renderOpts();if(state==='menu'){renderMenu();SND.home('toggle',o==='eco'?SV.eco:o==='fx'?SV.fx:o==='vib'?SV.vib:armRight())}else SND.ui()});
document.addEventListener('click',e=>{const b=e.target.closest('.btn');if(b&&!b.classList.contains('buy')&&!b.classList.contains('rp')&&b.id!=='repAll'){if(state==='menu'){if(!b.closest('[data-go],#goB,[data-o],[data-lang],#muteB,#visB')){audio();SND.home('tick')}}else{audio();SND.ui()}}},true);

/*LG_DATA*/
/* ================= LINGUA INGLESE: dati =================
   Stessa struttura degli oggetti italiani: applyLang() sostituisce i campi (e rimette gli originali tornando all'italiano).
   Nomi propri dei pianeti invariati. Le battute di Zarko sono adattate, non tradotte parola per parola. */
const LGEN={
 PLANETS:[{sub:'Rust Desert'},{sub:'Ice Plains'},{sub:'Toxic Jungle'},{sub:'Lava Fields'},{sub:'Crimson Sea'}],
 WEAPONS:{
  blaster:{name:'Blaster',desc:'Single straight shot, the toughest of the lot'},
  ventaglio:{name:'Spread',desc:'A fan of shots across every lane'},
  perforante:{name:'Piercer',desc:'A beam that punches through a whole column of enemies'},
  drone:{name:'Drone',desc:'Flying sidekick: takes off by itself at the start of every loop and fires with you (two drones at Lv.10)'},
  mortaio:{name:'Mortar',desc:'Arcing grenade that bursts on the ground'},
  ricerca:{name:'Seeker',desc:'Missiles that hunt down their target'},
  criogeno:{name:'Cryo',desc:'A spray of ice shards: slows and freezes'},
  fulmine:{name:'Lightning',desc:'A bolt that runs down the whole lane and jumps from enemy to enemy'},
  acido:{name:'Acid',desc:'Corrosive globs that leave acid puddles behind'},
  boomerang:{name:'Warhead Launcher',desc:'Area bombs evolve into nuclear blasts spanning five lanes'},
  aculei:{name:'Needler',desc:'Spine machine gun with a blistering fire rate'},
  mine:{name:'Mines',desc:'Proximity mines tossed onto the lanes'},
  fiamma:{name:'Flamethrower',desc:'Short burst of fire that sets enemies ablaze'},
  meteora:{name:'Meteor',desc:'Calls flaming rocks down on nearby targets'},
  doppietta:{name:'Scattergun',desc:'A spray of buckshot that knocks enemies back'},
  gatling:{name:'Gatling',desc:'The longer you hold, the faster the barrels spin'},
  buconero:{name:'Black Hole',desc:'A void sphere that sucks in and crushes'},
  prisma:{name:'Prism',desc:'A continuous beam that refracts between targets'},
  sonico:{name:'Sonic Wave',desc:'A wide wave that pushes enemies back and wipes out projectiles'},
  cristallo:{name:'Crystal',desc:'Shards that burst into fragments on impact'},
 },
 ARMORS:{
  telaio:{name:'Bare Frame'},
  rottame:{name:'Scrapyard Shell',tag:'War scrap, welded by hand',
   lore:'Ferrox’s diggers weld it from the plating of vehicles lost in the mine wars. Every patch has a name carved into it: whoever wears it carries the whole convoy along.',
   pas:'Electromagnet: the coil on the back pulls in coins from the nearby lanes'},
  brina:{name:'Boreal Refractor',tag:'Observatory lenses cut from eternal ice',
   lore:'Nivalis’ astronomers cut their telescope lenses from eternal ice, which never melts and never chips. When the observatories were buried under the snow, the rescue crews took the lenses down and mounted them on their vehicles: quilted padding against the frost, blizzard lamps and, above the nose, a prism that gathers the aurora’s light until it’s dense enough to stop anything. Just once. Then you wait.',
   pas:'Guard Lens: an aurora prism charges up in 7 s and completely cancels the next hit (shots, explosions, rams)'},
  corteccia:{name:'Symbiote Mantle',tag:'A plant that decided to protect you',
   lore:'In Viridia’s swamps, healers don’t treat wounds: they feed them. The mantle is a colony of bark, moss and roots grown over the metal of an old survey vehicle, with two pitcher plants on its back. It feeds on anything poisonous: acid, thorns, sap, even the frost and darkness of other worlds. The more they poison you, the fatter it gets. Whatever’s left over, it gives back to you.',
   pas:'Toxin Hunger: negative statuses last 60% less, and every new status you suffer is devoured and heals you for 3% of your maximum health'},
  brace:{name:'Forgeheart Plate',tag:'Dragon bones and a forge burning in its chest',
   lore:'Pyros’ arena champions don’t buy armor: they forge it from the bones of whatever they’ve brought down. This one is made of a dragon’s ribs held together with poured basalt, and on its back burns a forge that never goes out. The more you fight, the hotter it gets. But fire can’t stand being hit, and when it is, it lets everything out at once.',
   pas:'Forge Heart: every enemy you kill adds heat (up to 10 notches, +3% damage each); when you get hit the heat bursts into a wave of fire that burns nearby enemies, and the forge starts over'},
  velo:{name:'Vespera’s Vigil',tag:'Stone from the falling star. It is still watching',
   lore:'Umbra’s star doesn’t fall just once: it falls again and again, and every time it leaves something behind in the crimson sea. The people on the shore gather the shards of its rings: pale stone that stays warm, and eyes that never stopped opening. This armor is built from those pieces, with two lance legs folded along its flanks and, on its back, a small star with its blades of fire. The eyes keep watch over you. When the hit that should finish you arrives, the star decides it isn’t time yet: it flares, puts you back on your treads, then closes its eyes until the next loop.',
   pas:'Not Yet: once per loop, a hit that would kill you leaves you at 1 HP; for 2.5 s nothing can touch you, and a cross of light bursts around you, striking nearby enemies'}
 },
 GADGETS:{chiave:{name:'Pulse Key',desc:'Opens the gates to the rich detours'},scanner:{name:'Tactical Scanner',desc:'Shows a health bar above enemies, on every planet'}},
 EVOTXT:{blaster:{5:'Twin barrel: shots alternate left and right',10:'Critical hits: 15% chance of double damage'},ventaglio:{5:'Seven shots per burst',10:'Nine shots per burst'},perforante:{6:'A second parallel beam'},mortaio:{8:'Two grenades per launch'},ricerca:{5:'Two missiles per launch',10:'Three missiles per launch'},drone:{10:'Two drones with explosive missiles'},
  criogeno:{5:'Wider cone: five shards',10:'Frozen enemies shatter into fragments'},fulmine:{5:'The bolt jumps between five enemies',10:'Seven jumps, and enemies get stunned'},acido:{5:'Bigger, longer-lasting puddles',10:'Two globs per launch'},boomerang:{5:'Mini-nuke: wider area blast',10:'Nuke: mushroom cloud and twin shockwaves across five lanes'},aculei:{5:'Double row of spines',10:'Poison spines'},mine:{5:'Two mines per throw',10:'Cluster mines'},fiamma:{5:'Longer jet',10:'Wider flame, double burn'},meteora:{5:'Three meteors per call',10:'Four meteors that leave lava behind'},doppietta:{5:'Nine pellets',10:'Incendiary buckshot'},gatling:{5:'Twin rotary barrel',10:'Explosive tracers'},buconero:{5:'Wider, longer pull',10:'Devastating collapse'},prisma:{5:'The beam splits in two',10:'The beam splits in three'},sonico:{5:'Wider wave',10:'A wave across the whole road'},cristallo:{5:'Five fragments per impact',10:'Fragments split again'}},
 WVAR:[[{n:'Rust Dunes'},{n:'Red Canyon'},{n:'Scrap Graveyard'},{n:'Sandstorm'}],[{n:'Frost Plains'},{n:'Blizzard'},{n:'Glacier'},{n:'Icicle Forest'}],[{n:'Undergrowth'},{n:'Deep Jungle'},{n:'Acid Swamp'},{n:'Deep Forest'}],[{n:'Basalt Fields'},{n:'Lava Rivers'},{n:'Volcanic Vents'},{n:'Black Colonnade'}],[{n:'Crimson Shore'},{n:'Field of Crosses'},{n:'Shattered Sky'},{n:'Floating Archipelago'}]],
 SPEC:{
  ferrocola:{name:'Buzzer',info:{short:'Mine survey drone, with a claw and a red eye.',lore:'It mapped iron seams for the Halvar company. The security system repurposed it: now it spots intruders and throws itself at them.',tip:'It flies low and straight down its lane: shoot it before it arrives, or dodge at the last second.'}},
  limaglia:{name:'Whirler',info:{short:'A flying cutting disc: it never travels alone.',lore:'It used to slice the mine’s container plating. With nothing left to cut, the discs move in packs and chase anything metal that moves.',tip:'They zigzag in groups: area weapons stop the whole pack at once.'}},
  trivellone:{name:'Crusher',info:{short:'A tracked rock crusher with a demolition cannon.',lore:'It ground rock day and night. The rollers never stopped, and the cannon, built to bring walls down, is now aimed at the rover.',tip:'Slow but sturdy: hit it from afar and switch lanes when the red sight lights up.'}},
  sentinella:{name:'Lookout',info:{short:'A quarry turret on a tripod, with a spinning radar.',lore:'It guarded Halvar’s ore depots. The radar still turns: anyone who enters its range is a thief to be stopped.',tip:'It doesn’t move: wait for the shot, then slip into its lane.'}},
  zavorra:{name:'Flying Bucket',info:{short:'A four-rotor crane with a bucket of glowing ore.',lore:'It carried ore from the furnace to the freight trains. Now it dumps its red-hot load on anyone crossing the site.',tip:'The ore lands in front of it: watch the shadow on the ground and move.'}},
  brinalide:{name:'Frostmoth',info:{short:'An ice moth drawn to heat.',lore:'Its wings are paper-thin sheets of frost. It flies toward any source of heat and freezes it to feed slowly.',tip:'It’s fragile: a few hits will do, but it comes in fast.'}},
  nevischio:{name:'Sleetling',info:{short:'A snow crystal brought to life by a cold spark.',lore:'Every flake is an individual; in storms they gather by the hundreds. They spin nonstop so they don’t melt.',tip:'It moves in waves: lead the curve instead of chasing it.'}},
  zannagelo:{name:'Frostfang',info:{short:'An armored brute with tusks of ice.',lore:'It cracks the crust with its tusks to reach the brine pockets. It spits frozen shards at anyone who invades its territory.',tip:'The head aims before it fires: move when its breath becomes visible.'}},
  guglia:{name:'Frost Spire',info:{short:'A sentient stalagmite with an eye of ice.',lore:'It grows one finger every century and never loses its patience. When it senses heat, it hurls fragments from its tip.',tip:'Still and patient: use the pause between one shot and the next.'}},
  aurelia:{name:'Polar Aurelia',info:{short:'A polar jellyfish drifting on the icy wind.',lore:'It floats on the cold currents as it once did in the sea that covered the planet. It drops ice spheres that burst on contact.',tip:'Its bombs are slow: follow the shadow and change lanes calmly.'}},
  smeraldina:{name:'Emerald Beetle',info:{short:'An iridescent beetle with leaf-shaped wing cases.',lore:'It stays perfectly still among the leaves until it feels vibrations. It cracks other insects’ shells with its horn.',tip:'They come in single file: fire straight down the lane.'}},
  moscerini:{name:'Gnat Cloud',info:{short:'A cloud of glowing, acidic gnats.',lore:'They live a few days, but they hatch by the million. The spore network steers them toward anyone who disturbs the forest.',tip:'One wide volley wipes them all out together.'}},
  testuggine:{name:'Moss Tortoise',info:{short:'A moss-covered tortoise with a flower on its shell.',lore:'It carries a garden on its back that feeds it. It spits acid seeds to grow new plants inside its enemies.',tip:'The shell is tough: keep at it, it’s slow anyway.'}},
  spinarola:{name:'Needlebloom',info:{short:'A carnivorous cactus that fires acid spines.',lore:'The flower on top only opens to take aim. The spines are seeds: wherever they land, another needlebloom sprouts.',tip:'When the petals spread wide, the shot is coming.'}},
  vescicola:{name:'Bladderpod',info:{short:'A gas bladder that drops explosive seeds.',lore:'It swells with jungle gases and floats above the canopy. The seeds it carries burst and scatter acid.',tip:'Shoot it down before it gets over you.'}},
  tizzone:{name:'Cinderbug',info:{short:'An ember beetle with glowing cracks.',lore:'It heats up flying over the lava flows; if it stops too long it cools down and turns to stone.',tip:'It leaves a trail of sparks: follow it to see where it’s headed.'}},
  faville:{name:'Sparks',info:{short:'A swarm of living sparks around a red-hot pebble.',lore:'They’re born from geyser blasts and live as long as the heat lasts. They dance around a rock core so they don’t scatter.',tip:'They zigzag fast: rapid-fire weapons work best.'}},
  basaltoide:{name:'Basaltoid',info:{short:'A crustacean with basalt columns on its back.',lore:'Its back is made of cooled lava prisms. Its belly stays molten and feeds the cannon in its mouth.',tip:'Slow and armored: keep your distance and never stop in its lane.'}},
  fumarola:{name:'Fumarole',info:{short:'A volcanic chimney that spits lava.',lore:'More an organ of the planet than a creature: it breathes smoke and coughs magma at anything that moves.',tip:'Before it fires, the crater glows and smokes harder.'}},
  cenerario:{name:'Ash Ray',info:{short:'An ash manta gliding on hot updrafts.',lore:'It feeds on eruption fumes and drops lumps of lava it gathers in flight.',tip:'When the sacs under its belly swell, it’s about to drop.'}},
  scheggia:{name:'Shard',info:{short:'A crystal fragment flying on prismatic wings.',lore:'A thought broken off from Umbra’s mind. It seeks the light to remember who it was.',tip:'Fast and light: one clean hit is enough.'}},
  lucciole:{name:'Void Fireflies',info:{short:'Void lights orbiting a dark core.',lore:'They spin nonstop so they don’t go out. Together they form small, hungry constellations.',tip:'They move in wide waves: wait for them to swing back to the center.'}},
  monolite:{name:'Wandering Monolith',info:{short:'A crystal monolith that walks.',lore:'The runes on its body are memories of the ancient mind. It walks toward the brightest light and absorbs it with the crystal on top.',tip:'Tall and easy to hit, but it lasts: start early.'}},
  prisma:{name:'Sentinel Prism',info:{short:'A floating prism that refracts light into shots.',lore:'It gathers every glimmer and gives it back concentrated. It never sleeps and never moves.',tip:'It aims slowly: move when the core lights up.'}},
  ombra:{name:'Winged Shade',info:{short:'A void manta with a crystal belly.',lore:'It swims through the dark between Umbra’s stars. It drops shards that burst into flashes of light.',tip:'The sacs under its belly light up before the drop.'}},
 },
 BXI:{
  mantide:{name:'Leaf Mantis',short:'A predator that leaps from one lane to another.',lore:'It hunts by jumping across the broad leaves. The spore network tells it where you are before it even sees you.',tip:'Watch where it’s about to land: the jump is telegraphed.'},
  sporangio:{name:'Sporangium',short:'A spore sac drifting slowly.',lore:'When it’s hit, it releases swarms of sporelets. It’s how the forest spreads.',tip:'Bring it down far away: the sporelets it releases will come looking for you.'},
  sporina:{name:'Sporelet',short:'A wandering spore looking for a host.',lore:'Newly hatched, it chases anything warm to take root. Alone it’s harmless; in swarms, not so much.',tip:'Quick, close-range shots are all it takes.'},
  carnivora:{name:'Flytrap',short:'A carnivorous plant that spits acid in a fan.',lore:'It drops from the canopy and takes root in an instant. Its jaws spit three jets at a time.',tip:'The fan leaves gaps: find the opening.'},
  magmite:{name:'Magmite',short:'A lava creature that rises from the ground.',lore:'It swims under the crust and surfaces to bite. While it stays buried, it can’t be hit.',tip:'Wait for it to surface, then strike.'},
  golem:{name:'Lava Golem',short:'A rock colossus with a molten core.',lore:'It forms when a lava flow cools around a heart that’s still alive. Its armor cracks under fire.',tip:'Break its plates: after that it’s far more vulnerable.'},
  fenice:{name:'Phoenix',short:'A bird of fire that dives at its prey.',lore:'It’s reborn with every eruption. It stops mid-air, locks onto its prey and dives.',tip:'When it stops and glows, it’s about to dive: switch lanes.'},
  spettro:{name:'Specter',short:'A presence that appears and vanishes.',lore:'A memory of Umbra’s mind that takes shape for a few moments. While it’s faded out, it can’t be hit.',tip:'Only shoot it when it’s fully visible.'},
  obelisco:{name:'Obelisk',short:'A pillar that shields nearby enemies.',lore:'An ancient node of the crystal mind. It links nearby creatures with threads of energy and soaks up their hits.',tip:'Destroy it first: the others become vulnerable again.'},
  occhio:{name:'Void Eye',short:'A giant eye that fires a beam.',lore:'What remains of the gaze of Umbra’s mind. It stares at a lane and sets it ablaze with light.',tip:'The lit lane is the target: get out of it right away.'},
  boss0:{short:'The old Halvar mine mole, turned into a scrap-metal worm.',lore:'It was the mechanical mole that dug Halvar’s deepest tunnels. When the mine shut down it was left buried under the dunes, and the iron-eating bacteria moved in: now it grows by swallowing scrap, swims through the sand and only surfaces to grind whatever it finds. The drill on its head has never stopped.',tip:'When it dives, follow the sand hump: it erupts where it ends, so switch lanes before it gets there. When it inhales, fight the pull and dodge the scrap. While it’s underground you can’t hit it.'},
  boss1:{short:'The living crystal that watches over Nivalis’ ice.',lore:'A crystal as tall as a tower, grown for centuries in the silence of the pole. It stays closed, hanging in mid-air, and calls the creatures of the ice to its side. When it opens, its petals reveal a core that bends light into beams sharp enough to slice the pack ice.',tip:'When it opens, watch the marked lanes and move: the beams only strike there. When it spins, look for the gaps between the gem spirals. While closed it summons help: that’s your moment to hit it.'},
  boss2:{short:'A plant octopus made of vines, leaves and sap.',lore:'In Viridia’s deepest swamp a strangler plant has learned to move like an animal. Its mantle is a bulb of leaves swollen with sap, its slit eye peers out between the leaves and eight vine whips feel the ground. It grabs, it lashes, it spits ink: everything it catches becomes fertiliser.',tip:'When it raises its whips, watch the marked lanes: the vine slams down along the whole lane. If the ground under you starts moving, get out: the roots snap shut. It swells its mantle before it spits ink.'},
  boss3:{short:'The old lord of Pyros, dead and still tethered to the planet.',lore:'The Dragon of Pyros died centuries ago, cut in half and flayed. The planet’s core never let it go: it set a piece of itself in its chest in place of a heart and keeps it leashed with cords of magma that run from the stump down into the lava. It can’t fly, one wing snapped and the other in tatters, and it can’t walk: it drags itself on its claws. The eyes along its neck aren’t its own, they are lava blisters on the arteries. When it unhinges its jaw, something at the back of its throat is smiling.',tip:'When every eye on its neck opens at once, it’s taking aim: switch lanes as soon as the red lines stop moving. The scream waves leave a single lane free. When the ribcage opens, the heart rains lava.'},
  boss4:{short:'The star that falls back onto the crimson sea: stone rings full of eyes and wings of fire. It looks at you as if it knew you.',lore:'Vespera was Umbra’s mind, the star the planet prayed to every evening. It never had a face: only rings turning one inside the other, full of eyes that never sleep, and wings made of the same fire that still falls from the sky. The creatures roaming the sea are pieces of its mind, and it calls them back. It sings a lullaby that everyone swears they’ve heard before.',tip:'Red rings mark where the filaments will fall: move before they light up. The lullaby notes all sway together: follow the gap. When the spear legs rise on either side of you, get out of the ring before they snap shut. The constellation’s red lines always leave one way through.'},
 },
 PLORE:[
  'Once a mine of the Halvar company, abandoned when the deposits ran dry. The machines left behind never shut down: the security system keeps them on duty and treats every intruder as an ore thief. In the deepest dunes, iron-eating bacteria have given birth to something worse. Whoever stops gets taken apart.',
  'A frozen world where the sun is just a memory. Life survives in brine pockets under the ice and comes out only to hunt for heat. To them, the rover’s engine is a campfire in the middle of nowhere.',
  'A jungle that never sleeps. Plants and insects are linked by a spore network that shares hunger and fear: when one of them sees you, the whole forest sees you. The air is acidic, and the only rule is to grow faster than everyone else.',
  'A furnace planet. Life here is mineral: rock creatures that feed on the heat of the lava flows and turn back to stone as they cool. Every eruption is a birth, every crust a graveyard.',
  'A world that has reached its end. A crimson sea has drowned everything, thousands of crosses of light mark where life dissolved, and threads of fire rain down from the sky. The creatures left are fragments of an ancient mind that shattered: they try to piece themselves together by absorbing every glimmer, and your rover is the brightest thing in centuries.'],
 COINT:[{n:'Common'},{n:'Uncommon'},{n:'Rare'},{n:'Super rare'},{n:'Ultra rare'}],
 STX:{gelo:{n:'SLOWED'},torpore:{n:'SLOWED'},visco:{n:'SLOWED'},fuoco:{n:'BURNING'},veleno:{n:'BURNING'},spine:{n:'BURNING'},acido:{n:'CORRODED'},risucchio:{n:'CORRODED'},emp:{n:'JAMMED'},gelarma:{n:'JAMMED'},buio:{n:'BLINDED'},cenere:{n:'BLINDED'},abbaglio:{n:'BLINDED'}},
 ES:{
  bullone:{n:'Induction Core',d:'Plasma compressed by magnetic rings: hits hard and shoves the rover out of its lane.'},
  tracciante:{n:'Ion Pulse',d:'The radar locks onto a lane, then fires three ion pulses. The EMP jams your gun.'},
  colata:{n:'Forge Sun',d:'An arcing sphere of plasma leaves a burning lava pool on impact.'},
  zanna:{n:'Cryoplasma Lance',d:'A swift blade of frozen light freezes the treads and impairs steering.'},
  fiocco:{n:'Fractal Sigil',d:'A frost sigil splits into three shards: freezes the gun and slows its fire.'},
  scheggia:{n:'Cryoplasma Fragment'},
  aurora:{n:'Aurora Curtain',d:'A curtain of light two lanes wide that sways toward you: whoever drives through it is dazzled.'},
  seme:{n:'Pulsing Spore',d:'A bouncing bioenergy spore releases poison on impact.'},
  aculeo:{n:'Biolight Darts',d:'Five biolight darts in a tight fan leave energy barbs that keep stinging.'},
  bolla:{n:'Bioenergy Vesicle',d:'An arcing vesicle of corrosive energy leaves a pool that corrodes ammunition.'},
  linfa:{n:'Sap Pulses',d:'Three bioenergetic sap pulses in a fan stick to the treads and impair steering.'},
  masso:{n:'Magma Vortex',d:'A vortex of searing plasma advances along the ground and knocks the rover away.'},
  lapillo:{n:'Solar Droplet',d:'A droplet of incandescent plasma falls onto the lane and burns anyone beneath it.'},
  cenere:{n:'Ash Eclipse',d:'An arcing vortex of burning ash: its cloud blinds and scorches.'},
  meteora:{n:'Magma Supernova',d:'The golem hurls an unstable solar core: impact creates a shockwave almost three lanes wide and fire on the ground.'},
  gravita:{n:'Gravitational Singularity',d:'A slow void sphere that follows the rover and pulls it in: if it touches you, darkness falls.'},
  rifrazione:{n:'Prismatic Pulse',d:'A refracted light pulse bounces off the track edge and returns from an unexpected angle.'},
  ombra:{n:'Void Knot',d:'A knot of dark energy dropped from above opens a void fissure that drains weapon energy.'},
  lamento:{n:'Spectral Wail',d:'A soul that weaves toward you and fades in and out: whoever it touches goes numb.'},
  pungiglione:{n:'Stinger',d:'Volleys of poisoned stingers.'},
  grandine:{n:'Hail',d:'Volleys of hailstones as big as fists.'},
  sporamadre:{n:'Mother Spore',d:'Volleys of acid spores that corrode your ammo.'},
  fuocodrago:{n:'Fireball',d:'Volleys of fireballs that explode and set things ablaze.'},
  frammento:{n:'Void Fragment',d:'Volleys of void shards that chase the rover and put out your sight.'},
  nota:{n:'Lullaby Note',d:'Arcs of pale little stars swaying slowly in unison, with a gap that drifts. Touch one and you go numb.'},
  lacrima:{n:'Tear of Light',d:'Pale tears falling from the great eye: get hit and everything blurs for a moment.'},
  grido:{n:'Scream Echo',d:'The Flayed Wyrm’s scream takes shape: rows of pale little flames with two holes for eyes. Each wave leaves just one lane free. Touch one and you catch fire.'},
  baccello:{n:'Thorn Pod',d:'Thorn-covered pods flung by the whips: they stick in your hull and keep hurting.'},
  inchiostro:{n:'Sap Ink',d:'Stranglevine swells its mantle and sprays dark sap from its siphon: where it lands it leaves a puddle that corrodes your ammo.'},
  ferraglia:{n:'Red-hot Scrap',d:'Chunks of sheet metal and bolts chewed up by the drill and spat out still glowing: they hit hard and shove you sideways.'},
  gemma:{n:'Frost Gem',d:'The Seraph spins and sows ice gems in spirals in every direction: they drift down slowly, but there are lots of them. A hit freezes your treads.'},
  abisso:{n:'Abyss Orb',d:'Dark-red orbs that throb between red and black, hurled by an ascended boss: they black out your sight for a moment.'},
 },
 BOSS:[{name:'Ironmaw',sub:'Tyrant of Ferrox'},{name:'Crystal Seraph',sub:'Warden of Nivalis'},{name:'Stranglevine',sub:'Heart of Viridia'},{name:'Flayed Wyrm',sub:'Lord of Pyros'},{name:'Vespera',sub:'The Falling Star'}],
 BSMOD:{blindato:{adj:'Armored',txt:'core shields'},vorticoso:{adj:'Whirling',txt:'spiral volleys'},evocatore:{adj:'Summoner',txt:'elite reinforcements'},tempestoso:{adj:'Stormy',txt:'double rain'},martellante:{adj:'Hammering',txt:'wave shots'},impetuoso:{adj:'Reckless',txt:'side charges'},rabbioso:{adj:'Rabid',txt:'early rage'}},
 ZBD:{scudo:{name:'Emergency Shield',desc:'Start out with a shield that soaks up hits'},oro:{name:'Golden Contract',desc:'Coins collected ×1.5 for the whole next loop'},kit:{name:'Rescue Kit',desc:'Below 20% health it repairs you by 40%, once'},over:{name:'Overclock',desc:'Fire rate +25% for the whole next loop'}},
 ZTIER:['New customer','Bronze','Silver','Gold'],
};
/* Battute di Zarko in inglese: stessa forma di ZK (stessi elenchi, stesse posizioni, stessi segnaposto). */
LGEN.ZK={
 first:['Welcome aboard! I’m Zarko, star merchant. Tap an item and I’ll put it on the counter for you.',
  'Supplies, like the shield, last for the whole next loop. I refill your ammo for free at every pit stop.',
  'The more you spend, the bigger the discount. I know: I’m too nice for this business.'],
 plFirst:['Ferrox, the old Halvar mine. The machines are still working: they just work against you now.',
  'Nivalis! Everything that hits you here freezes something: your treads, your gun, your mood.',
  'Viridia: every plant wants to bite you or melt you. Watch your ammo, the acid eats it alive.',
  'Pyros is a scorcher. Watch the red circles on the ground: something red-hot will land there, and soon.',
  'Umbra. Here the void steals your sight and your energy. I’ll stay behind the counter, thanks.'],
 hello:[
  ['Ferrox! Rust everywhere, but my prices shine.','Red dust in your gears? I’ve got just what you need.','The desert gave you a thirst for new guns, didn’t it?',
   'Halvar’s machines never retire. But you can still get ahead.','Ferrox sand gets in everywhere. Not into my prices, though: those are sealed.',
   'I’ve got a soft spot for Ferrox: rust is very in this season.','A rover in one piece on Ferrox? Rare as one of my discounts.','The drills down there never sleep. Neither do I, when there’s selling to do.'],
  ['Brrr! On Nivalis the goods keep beautifully. So do the customers.','Frozen scales, hot prices. Take a look!','Ice slows everything down, except my business.',
   'Keep your engine running: out here the cold bites harder than the beasts.','Ice makes everything slide. Especially coins, toward me.',
   'I left the drinks outside the fridge. On Nivalis thirty seconds is plenty.','You’ve got frost on your headlights. It suits you, but you’d see better without it.','I’m a reptile: below zero I get slow. At giving change, I mean.'],
  ['Mind the spores, tread-head. The only thing in the air here is business.','Viridia: everything here bites, except my discounts.','Carnivorous plants hate merchants. I hate clearance sales.',
   'Don’t pet anything: everything here has teeth. Even the flowers. Especially the flowers.','This morning I had to prune the counter three times.',
   'Viridia’s air is good for the lungs. Less so for the treads.','If you hear rustling, it isn’t the wind. Anyway: what do you need?','I sprayed weed killer on the deck. The plants took it very personally.'],
  ['Hot, isn’t it? The counter is fireproof. Your wallet isn’t.','On Pyros everything melts, except my reputation.','Lava outside, deals inside. Come in, come in!',
   'I fried an egg on the counter. Want a taste? It’s cheap.','Here lava flows like money: fast, and always downhill.',
   'My cocktail boils all by itself. Perks of the location.','On Pyros every drop of sweat costs you dearly. My guns cost a bit less.','My goggles fog up in the heat. I fly from memory. More or less.'],
  ['In the void, nobody can hear you haggle. Just as well.','Umbra gives my tail the shivers. Buy fast!','Out here even the shadows owe me money.',
   'Keep your voice down: on Umbra even the silence is listening.','I switched on every light I own. Umbra’s dark hates them, I love them.',
   'Something winked at me from the void. I hope it was a customer.','On Umbra the books always balance. Even when they shouldn’t.','The shadows here are hungry. I have goods. Coincidence.']],
 zone:{'Dune di ruggine':'The rust dunes sing in the wind. Off-key, but they sing.','Canyon rosso':'In the red canyon the echo repeats my prices. Twice. Handy, right?',
  'Cimitero di rottami':'The scrap graveyard: half my stock comes from here. The other half will end up here.','Tempesta di sabbia':'In this storm you can’t see two lanes ahead. Keep your eyes on the red circles.',
  'Distese di brina':'The frost plains look peaceful. Look.','Bufera':'Blizzard! I tied the counter to the deck. And myself to the counter.',
  'Ghiacciaio':'The glacier is creaking. Not a good sign, but it sets the mood.','Bosco di ghiaccioli':'In the icicle forest every branch is a spear. Drive straight.',
  'Sottobosco':'In the undergrowth the spores stick to everything. Even to my jokes.','Giungla profonda':'Deep jungle: vines, ferns and things watching you from the dark. If it glows, don’t touch it.',
  'Palude acida':'Acid swamp: ammo melts here if you so much as look at it. Reload, reload!','Foresta fitta':'Deep forest: things come at you from the sides. Keep your lanes clear.',
  'Campi di basalto':'Basalt fields: boulders here roll all by themselves. Sometimes toward you.','Fiumi di lava':'Lava rivers, gorgeous view. Don’t lean out for the photo.',
  'Bocche vulcaniche':'The volcanic vents spit lapilli. Wherever you see a red circle, don’t stay.','Colonnato nero':'The black colonnade: ancient stone, fresh fire. I sell both.',
  'Riva cremisi':'The sea here is red and warm. Don’t ask me what it’s made of: I don’t want to know either.','Campo delle croci':'All those crosses of light... Don’t touch them, don’t count them, and above all don’t sell them. I tried.',
  'Cielo spezzato':'Hear the sky crackle? Those threads of fire have been falling for days. I folded the beach umbrella, just in case.','Arcipelago sospeso':'Floating archipelago: islands drifting in nothing. Like my profit margins.'},
 boss:[['Ironmaw in pieces! I’ll resell that drill bit as a corkscrew. A big one.','You beat Ironmaw? I felt the dunes shake from here and spilled my cocktail.','No more worm under the sand. Ferrox’s dunes thank you. So do I: tons of top-quality scrap.'],
  ['The Crystal Seraph shattered right in front of you! I’ve got chills, and not from the cold.','You brought down the Seraph? Pick up the shards: I’ll use them as ice in the cocktails.','The Crystal Seraph has closed for good. Nivalis will sleep easier tonight. I won’t: too excited.'],
  ['Stranglevine got pruned! What a gardener you are.','You untangled Stranglevine? I’ll make a salad out of the leaves. A huge one.','No more whips in the swamp. Viridia can breathe. So can my lungs, more or less.'],
  ['The Flayed Wyrm is finally lying still. I’d say ‘rest in peace’, but I’m not taking any chances.','You beat the Wyrm? All those eyes on its neck... I’ll be seeing them in my sleep. Want a drink? I need one.','It stopped screaming. Pyros sounds almost quiet now. Almost: I still hear a heartbeat. Must be mine.'],
  ['Vespera has fallen. Again. This time I think it stays down. I think.','That lullaby... my grandma sang it exactly the same way. My grandma was a lizard. How does it know it?','You made a star stop singing. Not sure whether to buy you a drink or apologize on behalf of the universe.']],
 dry:['Every weapon bone-dry! You won’t get anywhere like this: AMMO tab, right now.','Click, click, click. The saddest sound in the universe. Reload, tread-head!'],
 dryCur:['Your {arma} is empty. Reload it or swap it, but like that it won’t fire.','Your {arma} is out. Lovely hardware to look at, not much use otherwise.'],
 lowAmmo:['Your {arma} is nearly dry. A refill now costs less than a funeral later.','{arma} ammo is on reserve. I’m telling you as a friend. A friend who sells ammo.'],
 lowhp:['You’re full of holes. A hull repair would save your hide.','Sparks and smoke... Patch yourself up before you go, tread-head.',
  'I can see your wiring. One repair and you’ll be presentable again.','With that much health, even a gnat scares you. Go on, repair.'],
 crit:['You’re about to fall apart! Repairs first, shopping later. Trust me.','That red light is blinking for you. Hull repair, now.'],
 status:{gelo:'There’s still ice in your treads: you’ll be steering late for a while.',torpore:'You’re still numb. You’ll be slow out of the turns, careful.',visco:'You’ve got sap on your treads. Gross. It comes off on its own, relax.',
  fuoco:'You’re still smoking! Put yourself out before you touch the merchandise.',veleno:'The poison is still in your system. It won’t last long, but it’ll hurt.',spine:'You’ve got spines stuck in your hull. Will you pull them out, or shall I charge for them?',
  acido:'The acid is still eating your ammo. Reload afterwards, not before.',risucchio:'The void is still draining your energy. Your ammo drops on its own, for now.',
  emp:'The EMP jammed your gun. It wears off soon, but for now you fire slowly.',gelarma:'Your gun is frozen. It fires slowly until it thaws.',
  buio:'Still got darkness in your eyes? Blink your headlights, it’ll pass.',cenere:'You’re covered in ash. Shall I lend you a rag? No, I sell those too.',abbaglio:'You’re still dazzled. Look closely: it’s me, Zarko. The handsome one.'},
 rich:['So many coins! My reptile heart is racing.','With that stash you could buy half the shop. Start with the better half.','{monete} coins? I’ll roll out the red carpet. Sold separately.'],
 broke:['Empty pockets. Looking is free, at least for today.','With {monete} coins I won’t even sell you the empty glass. But feel free to look.'],
 vet:['Loop {giro} and you’re still in one piece. I’m starting to believe in you.','By loop {giro} my customers are usually scrap. Not you. Interesting.','Loop {giro}! You’re a regular now. So are the enemies, it seems.'],
 noArmor:['Still riding on the bare frame? You’ve got armor in the hangar, put some on!','Without armor you’re a tin can on treads. Wear one from the ARMOR tab.'],
 homeArmor:['The {armatura} was born for this planet. You’ve got taste.','With the {armatura} you’re a local here. Me, I’m just passing through.'],
 maxW:['Your {arma} is maxed out. Any more than that and you need a new gun.','{arma} at Lv.10: a work of art. Mine, since I sold it to you.'],
 onlyBlaster:['Still on the blaster? I love you, but you need something nastier.','The blaster is a classic. So was the slingshot.'],
 imp:['Hear that hum? Next loop {boss} puts on the halo. A red one. Never a good sign.','Ascension loop incoming: the boss comes back meaner, bigger, with a ring throbbing over its head. Reload everything.'],
 impRoute:['Beat the ascended boss and the route to the next planet opens up. But reload first: scrap doesn’t buy anything.'],
 impWin:['You did it. The halo went out and the sky got its colour back. Almost.','Ascended boss down! I felt the shockwave from here: three glasses hit the floor.'],
 fin:['You sent it back among the stars. Umbra’s sky is silent, for the first time ever. I... I’m buying you the whole counter. Almost the whole counter.','End of the journey? Nah. Stars never stay still for long. But tonight, just for tonight, you won.'],
 impNew:['New route open! I’ll follow you with the kiosk, as always: wherever you go, business follows.'],
 noKey:['Seen the green gates? With the {pianeta} key you open them and find the rich detours.'],
 pitch:{ventaglio:['The Spread covers every lane. Perfect against swarms.','Five shots in a fan: no swarm gets away.'],
  perforante:['The Piercer punches through entire columns of enemies.','Line them up and the Piercer does the rest. It’s its hobby.'],
  drone:['A little flying friend: one drone, two at Lv.10!','It takes off by itself at the start of every loop, no ammo needed. What company!'],
  mortaio:['Arcing grenades, perfect against anyone hiding.','The Mortar strikes from above. Armored types hate surprises.'],
  ricerca:['Seeker missiles find their target even if you get distracted.','Fire and think about something else: Seekers aim better than you. No offense.'],
  criogeno:['The Cryo freezes everything. Even my jokes.','It slows enemies and makes them brittle. Cold but effective, like me in the morning.'],
  fulmine:['One bolt, many targets. Lightning doesn’t play favorites.','Lightning jumps from one enemy to the next. Swarms don’t stand a chance.'],
  acido:['Acid puddles keep working even when you’re not firing.','Acid puddles on the lane: enemies roll over them and melt. Relaxing.'],
  boomerang:['One shell, a whole crowd gone. That is efficient.','At level ten, five lanes get a very bright surprise.'],
  aculei:['The Needler fires so fast you won’t even see the trigger.','A hail of needles: perfect for the impatient. Like you.'],
  mine:['Sow the Mines and let the enemies drive over them.','Mines do the waiting for you. The most patient items in the shop.'],
  fiamma:['Up close the Flamethrower shows no mercy. From afar... get closer.','Burns guaranteed. On Nivalis it doubles as central heating.'],
  meteora:['Call the Meteor and the sky does the dirty work.','The Meteor lands where it’s needed. The sky is on your side, for once.'],
  doppietta:['The Scattergun pushes everyone back. Debt collectors included.','Up close, the Scattergun is a door slammed in the enemy’s face.'],
  gatling:['Hold it down: the Gatling heats up and won’t stop.','The Gatling starts slow and ends in a storm. Mind your ammo.'],
  buconero:['A Black Hole in your pocket. Don’t ask me where I found it.','It sucks enemies into a single point. Then they’re all yours.'],
  prisma:['The Prism splits the beam and multiplies the damage.','One beam goes in, three come out. Math I can get behind.'],
  sonico:['The Sonic Wave sweeps away enemies and projectiles. Loud, huh?','It wipes enemy shots off the lane too. Peace, in its own way.'],
  cristallo:['The Crystal shatters on impact, into a thousand useful pieces.','Every Crystal shard seeks a target. Pretty and mean.'],
  armor:['This armor has seen three supernovas. Good as new.','New armor: more defense, more health, and at Lv.3 a power all its own.'],
  evo:['One more tune-up and your armor becomes a legend.','Each level adds defense and health. At the third, the power wakes up.'],
  heal:['New bolts and smooth plating: I’ll put you back together.','Half your health in one go. Faster than a pit stop.'],
  scanner:['Tactical scanner: see how much life every beast has left. No surprises, no waste.','With the Scanner you know who’s almost dead. Stop wasting shots.'],
  gadget:['The key opens the gates to the rich detours.','More coins and more danger beyond the gate. One key, one planet.'],
  scudo:['A spare shield. For when things go south.','Start out already protected. The first hits bounce off, you smile.'],
  oro:['Sign here and every coin is worth more. Trust a reptile.','Golden contract: coins ×1.5 for the whole loop. The most honest contract you’ll sign today.'],
  kit:['The Kit saves you once. Just once, don’t push it.','Below 20% health it gets you back on your feet. Like a friend, but automatic.'],
  over:['Overclock: the circuits sizzle, but what a fire rate!','Fire rate +25% for a whole loop. Your triggers will thank me.']},
 pitchSale:['And today it’s on sale, just for you. More or less.','This one is 30% off. My mother would cry.','On sale! Grab it before I change my mind.'],
 pitchHome:['It comes straight from {pianeta}: it works wonders here.','Local goods: on {pianeta} it plays at home.'],
 buy:{weapon:['Great choice! Treat it well and it’ll grow with you.','Mounted and ready to fire. No refunds!','Looks good on you. Remember: you can also pick it from the base Arsenal.','New gun, new enemies to surprise.'],
  armor:['Fits you like a glove! Almost as well as me.','Armor on. Now you’re stylish, too.','Look at you: you look like a different tin can. A better one, I mean.'],
  evo:['Upgrade complete. Smell that new-metal smell?','One more level. Your armor grows faster than my nephews.'],
  evo3:['The power has woken up! Read the armor card to find out what it does.','Level 3: now your armor has character. And what character.'],
  scanner:['Now you can read them like an open book. A book that bites.'],
  heal:['There you go: fresh off the assembly line.','Back on your feet. On your treads, to be precise.','Smooth plating and tight bolts. Try not to ruin them right away.'],
  gadget:['With that key, no gate will stop you.','Key in your pocket: when you see the green gate, drive in.'],
  boost:['Supply loaded. It kicks in as soon as you head out.','Ready for the next loop. You’ll notice.']},
 big:['What a purchase! Tonight my cocktail gets the little umbrella.','Thanks! That covers the ship’s maintenance. And a new lens for my goggles.'],
 lastCoins:['You’ve got {monete} coins left. Brave. Or reckless.','You spent almost everything. I like you, tread-head.'],
 poor:['No coins, no goods. Rules are rules.','Your wallet is crying, tread-head.','You’re {manca} coins short. Go collect them, I’ll wait.',
  'You’re {manca} coins short. I don’t do credit: my last customer on credit is in the scrap graveyard.','I’m a merchant, not a charity. You’re {manca} coins short.'],
 reroll:['Let’s see what’s at the bottom of the hold...','Fresh goods, just unloaded!','Found more stuff under the counter.','I’ll shuffle everything. The deals too.'],
 rerollMany:['Again? The hold isn’t bottomless. Neither is your wallet.','Looking for something specific, huh? I can see it in your eyes. Your headlights.','At this rate you’ll empty my ship. Keep going.'],
 rep:['Bigger magazine! More shots, fewer worries.','I welded on an extra drum. Don’t ask where.','More capacity, same grit. The first enemy you meet will thank you. Figuratively.'],
 tab:{of:['Refills are on the house at every pit stop. Here I can enlarge your magazine.','More capacity, fewer pauses: +25% shots per level. On the house. Almost.'],
  am:['Your armor. Tap the i to read each one’s power.','Swap armor whenever you like: at Lv.3 each one has a different power.']},
 tip:[
  ['The Lookout marks you with a red laser first: when you see it on your lane, change lanes.','The Crusher’s bolts shove you sideways: watch where you end up.',
   'Where the Flying Bucket’s ore lands, a lava pool stays behind. Move before it reaches you.','Whirlers come in swarms: a weapon that covers several lanes works miracles.'],
  ['The Ice Fang freezes your treads: you steer late, so take the turns early.','The Frost Spire’s flake splits into three shards halfway. Don’t stay in the middle.',
   'The aurora curtain covers two lanes: the third one is always clear. Find it fast.','A frozen gun fires slower for a while. If you can, dodge instead of shooting.'],
  ['The Moss Tortoise’s seed bounces in. Watch the red circle, not the seed.','Needlebloom spines stay stuck and sting for a while. Better to dodge them all.',
   'The Bladderpod’s puddle corrodes your current weapon’s ammo. Don’t drive over it.','The Flytrap’s sap glues your treads: move early, and just a little.'],
  ['The Basaltoid’s boulder rolls down the lane and knocks you out. Switch lanes before it gets there.','The Fumarole’s lapillus lands where you were: the red circle tells you where.',
   'The Ash Ray’s cloud takes away your sight. Get out of the circle, don’t wait.','The Golem’s meteor sends a wave almost three lanes wide. Go to the far edge.'],
  ['The Monolith’s sphere pulls you in. Get away early: the closer it is, the harder it pulls.','The Prism’s crystal bounces off the edge and comes back to your lane. Don’t trust the angle.',
   'The Shade’s rift drains your ammo. Drive around it.','The Specter weaves and fades in and out: follow the red circle, it never lies.']],
 tipGen:['The red circles on the ground show where the shot will land. They’re your best friends. After me.','You can choose your starting weapon from the base Arsenal.',
  'The weapons drawer pauses the game: switching guns costs no time.','Weapons grow as you shoot: more hits, more levels.',
  'At Lv.5 and Lv.10 every weapon evolves. It’s worth sticking with it.','Every armor at Lv.3 has a power: read it in the hangar, with the i button.',
  'If every weapon runs dry, you’re left blowing smoke. Always keep one gun loaded.','The emergency shield can only be restocked here. Think about it before the boss.',
  'Rare coins have a colored center. They’re worth more: chase them.','The green gate leads to the detours: more enemies, more coins.',
  'The more you spend with me, the bigger your discount. It’s my only weakness.','If something weird hits you, look bottom left: it says what it did to you.'],
 chat:['My nephew wanted to be a merchant. Now he’s a pilot. I sold him the ship, of course.','The goggles? I’ve worn them ever since I parked in an asteroid belt. It was harder than me.',
  'Know why I wear a floral shirt? Oil stains don’t show.','Once I sold a black hole to a black hole. Never got paid.',
  'The secret of my success? Smile, nod, and never give credit.','This palm comes from a planet that no longer exists. Plants survive everything. Even customers.',
  'I’ve got a competitor on Umbra. Sells the same stuff at twice the price. But he’s a shadow: nobody ever sees him.','I’ve been polishing this glass for three years. Someday I’ll pour something into it.',
  'My motto: those who spend, smile. Those who save... save. That’s fine too.','Did you know my scales change color when I close a deal? Look closely. See? No? Buy something.',
  'This ship has four engines, one cash register and one merchant. In order of importance: the register.','I never sleep. Sleep costs hours, and hours cost coins.'],
 bye:['Happy hunting, tread-head!','Come back alive: dead customers don’t pay.','See you at the next pit stop!','Go make some noise. I’ll count the coins.','Fire up the engines. And think of me when you find the rare coins.'],
 byeLow:['Heading out that banged up? Brave. I’d have bought the repair.','Off you go, but your health is low. Don’t say I didn’t warn you.'],
 byeDry:['Heading out with an empty gun? Trust me: come back and reload.'],
 byeBoost:['Supplies loaded: you start the next loop with an edge.','With what you bought, the next loop will be a walk in the park. Almost.'],
 poke:['Hey, don’t touch the merchandise! Oh, it’s you.','A discount? No. But thanks for asking.','The tail? It grows back, thanks.','You’re tickling my scales!',
  'Yes? Need something? The counter is that way.','I’m polishing a glass. The customer can wait. Kidding: the customer is always right. Almost.'],
 pokeMore:['Touch me again and I’ll charge for contact.','Okay, I get it: I’m charming. Now buy something.','Done yet? These goggles are worth more than your whole hull.'],
 pokeMax:['Enough! You knocked my goggles crooked. Your next reload costs the same. But I’m offended.'],
 pokeSulk:['I’m not talking to you. Shop in silence.','Hmph. My goggles are still crooked, you know.','The gecko is closed due to offense. Reopens when you buy something.','Again? I bite. Commercially speaking.'],
 loyal:['','Bronze customer! From today you get 5% off.','Silver customer! 10% off, just for you.','Gold customer! 15%... don’t tell the other customers.'],
 tierHi:['','My Bronze customer! I saved the best goods for you. The second best.','Silver customer, what a pleasure. I polished the counter for you.','Gold customer! Rolling out the red carpet. Free, this time.'],
};
/*LG_DATA_END*/
/*LG_CODE*/
/* ================= LINGUA: applicazione =================
   lsw: per ogni campo con versione inglese salva l'originale (proprieta' nascosta __it) e mette quello della lingua scelta.
   Gli oggetti annidati si visitano, gli elenchi si sostituiscono interi. */
function lsw(o,en,on){if(!o||!en)return;for(const k in en){const v=en[k],c=o[k];
 if(v&&typeof v==='object'&&!Array.isArray(v)&&c&&typeof c==='object'&&!Array.isArray(c)){lsw(c,v,on);continue}
 if(Array.isArray(v)&&Array.isArray(c)&&v.length&&typeof v[0]==='object'&&!Array.isArray(v[0])&&c.length===v.length){lsw(c,v,on);continue}
 if(!o.__it)Object.defineProperty(o,'__it',{value:{},enumerable:false});if(!(k in o.__it))o.__it[k]=c;o[k]=on?v:o.__it[k]}}
function applyLang(){const on=EN;document.documentElement.lang=on?'en':'it';
 lsw(PLANETS,LGEN.PLANETS,on);lsw(WEAPONS,LGEN.WEAPONS,on);lsw(ARMORS,LGEN.ARMORS,on);lsw(GADGETS,LGEN.GADGETS,on);lsw(EVOTXT,LGEN.EVOTXT,on);
 LGEN.WVAR.forEach((z,i)=>lsw(WVAR[i],z,on));lsw(SPEC,LGEN.SPEC,on);lsw(BXI,LGEN.BXI,on);lsw(PLORE,LGEN.PLORE,on);lsw(COINT,LGEN.COINT,on);
 lsw(STX,LGEN.STX,on);lsw(ES,LGEN.ES,on);lsw(BOSS,LGEN.BOSS,on);lsw(BSMOD,LGEN.BSMOD,on);lsw(ZBD,LGEN.ZBD,on);lsw(ZK,LGEN.ZK,on);
 ZTIER.forEach((t,i)=>{if(t.it==null)t.it=t[1];t[1]=on?LGEN.ZTIER[i]:t.it});
 /* HTML statico: data-en (testo), data-enh (con markup), data-en-aria (etichetta accessibile) */
 for(const el of document.querySelectorAll('[data-en]')){if(el.dataset.it==null)el.dataset.it=el.textContent;el.textContent=on?el.dataset.en:el.dataset.it}
 for(const el of document.querySelectorAll('[data-enh]')){if(el.dataset.ith==null)el.dataset.ith=el.innerHTML;el.innerHTML=on?el.dataset.enh:el.dataset.ith}
 for(const el of document.querySelectorAll('[data-en-aria]')){if(el.dataset.itAria==null)el.dataset.itAria=el.getAttribute('aria-label')||'';el.setAttribute('aria-label',on?el.dataset.enAria:el.dataset.itAria)}}
/* cambio di lingua dal menu o dalla pausa: tutto cio' che e' gia' a schermo si riscrive */
function setLang(l){if(l===SV.lang)return;SV.lang=l;EN=l==='en';save();applyLang();
 TABC.el=null;TABC.id=null;TABC.lv=-1;TABC.c=-1;TABC.x=-1;barDirty=true;
 const r=shopM.userData.r;if(r.signDraw)r.signDraw();
 renderOpts();renderMenu();if(MV.v)mNav(MV.v,true);
 if(AR.boss){ui('bossN').textContent=BOSS[AR.boss.bs.pl].name}
 if(state==='pause'||state==='wait'||state==='count'||state==='play')hud();
 toast(EN?'Language: English':'Lingua: italiano','good')}
/*LG_CODE_END*/

/* debug per i test */
window.__cg={get gx(){return GX},get rsv(){return {rs:SV.rs,rc:SV.rc||0,coins:SV.coins,bank:bankC(),cyc:cycle,st:state,ph:phase,run:run&&run.coins,shots:shots.length}},get br(){return AR.boss&&AR.boss.r},wfN(n){SV.wfN=n},niN(n){SV.niN=n},vrN(n){SV.vrN=n},dsN(n){SV.dsN=n},get wf(){const e=AR.boss,b=e&&e.bs;return b?{st:b.st,ct:+(b.ct||0).toFixed(2),full:b.iq?b.iq.full:null,vis:b.ivis,dv:+(b.idv||0).toFixed(2),eyes:b.eyN,cin:AR.cin|0,mk:AR.mk,z:e.z,hp:+(e.hp/e.hp0).toFixed(3),bh:BH.on?BH.ph:9}:null},get cst(){return {state,phase,n:coins.length,air:coins.filter(c=>c.air).length,vac:R.vacOn|0,bd:arena&&arena.bd,z:coins.slice(0,3).map(c=>[+c.x.toFixed(1),+c.y.toFixed(1),+c.z.toFixed(1)])}},heroDbg(k){if(k==='noenv'){for(const m of HERO.mats){m.envMap=null;m.needsUpdate=true}for(const b of BT.bk.values())if(b.mat.userData.hero){b.mat.envMap=null;b.mat.needsUpdate=true}}if(k==='nobatch'){for(const e of BT.ents)e.o.layers.set(0);for(const b of BT.bk.values())b.im.visible=false;BT.ents.length=0}return HERO.env?HERO.env.mapping+' '+HERO.env.image+' '+(HERO.rt.width):'noenv'},get arms(){return JSON.stringify(SV.armors)+' '+SV.worn},zpv(id,k){zPreview({k:k||'armor',id,col:ARMORS[id].glow})},zm(id,k){const g=zModel({k:k||'armor',id});g.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(g);return b.getSize(new V3()).toArray().map(v=>+v.toFixed(2))},get boltOn(){return BOLT.on||0},get pvbm(){return !!PVW.bm+" "+PVW.cv.map(c=>c&&c.constructor.name).join(",")},perfDraw(){const L=new Map([[R.g,'rover'],[shopM,'shop'],[gate,'gate'],[walls,'walls']]);props.forEach(p=>L.set(p,'props'));enemies.forEach(e=>L.set(e.m,'nemico'));shots.forEach(c=>L.set(c.m,'colpo'));eshots.forEach(c=>L.set(c.m,'colpoN'));
 const agg={};for(const c of scene.children){c.traverseVisible(o=>{if(!(o.isMesh||o.isPoints)||o.layers.mask!==1)return;const m=o.material,k=(L.get(c)||(o.isInstancedMesh?'ISTANZE':c.type))+' '+m.type.replace('Mesh','').replace('Material','')+(m.transparent?' T':'')+(m.blending===2?' ADD':'')+(m.map?' map':'')+(m.vertexColors?' vc':'');agg[k]=(agg[k]||0)+1})}
 return Object.entries(agg).sort((a,b)=>b[1]-a[1]).slice(0,25).map(e=>e[1]+' '+e[0]).join('\n')},btCompare(){const gl=renderer.getContext(),W=PP.lowW,H=PP.lowH,rd=()=>{const a=new Uint8Array(W*H*4);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,a);return a};
 const T0=T;scene.updateMatrixWorld();btSync();draw(scene,camera);const A=rd();
 for(const e of BT.ents)e.o.layers.set(0);for(const b of BT.bk.values())b.im.visible=false;draw(scene,camera);const B=rd();for(const b of BT.bk.values())b.im.visible=true;btSync();
 let d=0;for(let i=0;i<A.length;i+=4)if(A[i]!==B[i]||A[i+1]!==B[i+1]||A[i+2]!==B[i+2])d++;return {diversi:d,tot:W*H,perc:+(100*d/(W*H)).toFixed(3),istanze:BT.ents.filter(e=>e.live).length,secchi:[...BT.bk.values()].filter(b=>b.n).length}},eco(v){SV.eco=v},mergeTest(){const res=[];const stat=g=>{g.updateMatrixWorld(true);const b=new THREE.Box3();let tri=0,mesh=0;const pos=[];g.traverse(m=>{if(m.isMesh&&m.visible){mesh++;const gg=m.geometry,n=gg.index?gg.index.count:gg.attributes.position.count;tri+=n/3*(m.isInstancedMesh?m.count:1);
 if(!m.isInstancedMesh){const p=gg.attributes.position,v=new V3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);b.expandByPoint(v)}}}});return{b,tri,mesh}};
 const cmp=(id,a,c)=>{const d=Math.max(...['x','y','z'].map(k=>Math.max(Math.abs(a.b.min[k]-c.b.min[k]),Math.abs(a.b.max[k]-c.b.max[k]))));res.push(id+' mesh '+a.mesh+'>'+c.mesh+' tri '+Math.round(a.tri)+'>'+Math.round(c.tri)+' dBox '+d.toFixed(3))};
 for(const id in SPEC){const sp=SPEC[id];const g=new THREE.Group(),b=M(sp.d.col),dk=MS(0x24262d),r={};g.userData.b=b;g.userData.r=r;sp.build(g,r,b,dk);castAll(g);const A=stat(g);optModel(g);cmp(id,A,stat(g))}
 for(const t of Object.keys(ENEMY)){let g;try{g=buildEnemy0(t)}catch(e){continue}const A=stat(g);optModel(g);cmp(t,A,stat(g))}
 return res.join('\n')},perfRover(){const c=o=>{let n=0;o.traverseVisible(m=>{if(m.isMesh)n++});return n};const out={tot:c(R.g),bar:c(R.bar),wm:R.wm?c(R.wm):0};R.g.children.forEach((ch,i)=>{const n=c(ch);if(n>3)out['c'+i+(ch.isMesh?'m':'g')]=n});return JSON.stringify(out)},perfLoose(){const o={};for(const c of scene.children){if(!c.isMesh||!c.visible)continue;const k=(c.geometry.type||'')+'|'+(c.material.type)+'|'+(c.material.color?c.material.color.getHexString():'')+'|'+(c.material.map?'map':'')+'|pos'+c.position.y.toFixed(2);o[k]=(o[k]||0)+1}return Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,12).map(e=>e[1]+' '+e[0]).join('\n')},perfTop(){const L=new Map([[R.g,'rover'],[shopM,'shop'],[gate,'gate'],[walls,'walls'],[skyOrb,'orb'],[turn,'turn']]);props.forEach(p=>L.set(p,'props'));BD.forEach(b=>L.set(b.m,'bordo'));enemies.forEach(e=>L.set(e.m,'nemico:'+e.pk));coins.forEach(c=>L.set(c.m,'moneta'));shots.forEach(c=>L.set(c.m,'colpo'));eshots.forEach(c=>L.set(c.m,'colpoN'));
 const agg={};for(const c of scene.children){if(!c.visible)continue;let n=0,sh=0;c.traverseVisible(o=>{if(o.isMesh||o.isPoints){n++;if(o.castShadow)sh++}});if(!n)continue;const k=(L.get(c)||c.type+(c.name?':'+c.name:'')).replace(/:\w+$/,m=>m);const a=agg[k]||(agg[k]={n:0,mesh:0,sh:0});a.n++;a.mesh+=n;a.sh+=sh}
 return Object.entries(agg).sort((a,b)=>b[1].mesh-a[1].mesh).slice(0,22).map(([k,v])=>k+' x'+v.n+' mesh:'+v.mesh+' ombra:'+v.sh).join('\n')},perf(n){n=n||120;let objs=0,vis=0,mesh=0,cast=0;scene.traverse(o=>{objs++});scene.traverseVisible(o=>{vis++;if(o.isMesh||o.isInstancedMesh||o.isPoints){mesh++;if(o.castShadow)cast++}});
 const tb=performance.now();for(let i=0;i<n;i++)btSync();const btMs=(performance.now()-tb)/n;const t0=performance.now();for(let i=0;i<n;i++){if(state==='play')update(1/60)}const t1=performance.now();for(let i=0;i<n;i++)scene.updateMatrixWorld();const t2=performance.now();
 scene.updateMatrixWorld();btSync();renderer.info.autoReset=false;renderer.info.reset();draw(scene,camera);const ri={calls:renderer.info.render.calls,tri:renderer.info.render.triangles};renderer.info.autoReset=true;
 return {btMs:+btMs.toFixed(3),ent:BT.ents.length,stato:state,ph:phase,oggetti:objs,visibili:vis,mesh,ombra:cast,updMs:+((t1-t0)/n).toFixed(3),matMs:+((t2-t1)/n).toFixed(3),calls:ri.calls,tri:ri.tri,geo:renderer.info.memory.geometries,tex:renderer.info.memory.textures,prog:renderer.info.programs.length,low:[PP.lowW,PP.lowH],nemici:enemies.length,fx:[FXG.n,FXS.n,FXD.n]}},land(){ship.st='land';ship.t=0;shopM.visible=true;shopM.position.set(0,14,-20);shopM.rotation.set(0,0,0);camMode='shop';camK=2.2},zmood(m){if(m==='happy'){shopM.userData.r.lz.userData.r.st.happy=5;return}if(m==='wave'){shopM.userData.r.lz.userData.r.st.wave=5;return}ZS.mood=m;ZS.mt=9},shopTri(){const o={};let tot=0;const nm=new Map(Object.entries(GEO).map(([k,g])=>[g,k]));shopM.traverse(m=>{if(!m.isMesh||!m.visible)return;const g=m.geometry,t=(g.index?g.index.count:g.attributes.position.count)/3,k=(nm.get(g)||g.type)+(m.castShadow?'+sh':'');o[k]=(o[k]||[0,0]);o[k][0]++;o[k][1]+=t*(m.castShadow?2:1);tot+=t*(m.castShadow?2:1)});o.tot=tot;return JSON.stringify(o)},setCoins(n){SV.coins=n;shownCoins=n;if(state==='shop')renderShop(false)},zkAll(){const o=[];const walk=v=>{if(typeof v==='string')o.push(zFmt(v,{manca:1234}));else if(v&&typeof v==='object')for(const k in v)walk(v[k])};walk(ZK);return o.filter(t=>t.length>15)},lang(l){setLang(l)},langCheck(){const out=[];const it=o=>o&&o.__it?Object.assign({},o,o.__it):o;
 const ph=s=>(s.match(/\{\w+\}/g)||[]).sort().join(',');
 const walk=(a,b,p)=>{if(typeof a==='string'){if(typeof b!=='string')out.push(p+': manca');else if(ph(a)!==ph(b))out.push(p+': segnaposto '+ph(a)+' / '+ph(b));return}
  if(Array.isArray(a)){if(!Array.isArray(b)||a.length!==b.length){out.push(p+': lunghezza '+a.length+' / '+(b&&b.length));return}a.forEach((x,i)=>walk(x,b[i],p+'['+i+']'));return}
  if(a&&typeof a==='object'){for(const k in a)walk(a[k],b&&b[k],p+'.'+k);for(const k in (b||{}))if(!(k in a))out.push(p+'.'+k+': in piu\'')}};
 const orig=JSON.parse(JSON.stringify(ZK,(k,v)=>v));walk(EN?null:orig,LGEN.ZK,'ZK');return out.slice(0,40).join('\n')||'ok'},get regT(){return +shopM.userData.r.regT.toFixed(2)},get spk(){return SPK.k.toFixed(2)},zcam(){const r=shopM.userData.r,L=r.lz.userData.r,pj=(o,x,y,z)=>{const v=new V3(x,y,z);o.localToWorld(v);v.project(camera);return +(1-(v.y+1)/2).toFixed(3)},sh=document.querySelector('#shop .sheet').getBoundingClientRect(),bb=document.querySelector('#shop .bub').getBoundingClientRect();return {testa:pj(L.head,0,.62,.1),occhi:pj(L.head,0,.31,.2),mento:pj(L.head,0,-.05,.3),bancone:pj(r.body,0,1.72,1.41),insegna:pj(r.body,0,1.15,1.45),tetto:pj(r.body,0,3.9,1.3),bub:+((bb.bottom-APP.y)/APP.h).toFixed(3),sheet:+((sh.top-APP.y)/APP.h).toFixed(3)}},shopProbe(){const r=shopM.userData.r,L=r.lz.userData.r,rc=new THREE.Raycaster(),out={},tgt=[];shopM.traverse(m=>{if(m.isMesh&&m.visible&&!m.material.transparent&&m.material.blending!==THREE.AdditiveBlending){let p=m,inL=false;while(p){if(p===r.lz){inL=true;break}p=p.parent}if(!inL)tgt.push(m)}});
 const pts={occhioS:L.eyes[0],occhioD:L.eyes[1],muso:L.jaw,testa:L.head,torso:L.torso,manoS:L.hands[0],manoD:L.hands[1],piedistallo:ZS.pv,insegna:r.signMat?r.body.children.find(c=>c.children&&c.children.some(k=>k.material===r.signMat)):null};
 shopM.updateMatrixWorld(true);camera.updateMatrixWorld();
 for(const k in pts){const o=pts[k];if(!o)continue;const w=new V3();o.getWorldPosition(w);const n=w.clone().project(camera);const dir=w.clone().sub(camera.position),d=dir.length();rc.set(camera.position,dir.normalize());rc.far=d-.06;const h=rc.intersectObjects(tgt,false);out[k]=[+(1-(n.y+1)/2).toFixed(3),+((n.x+1)/2).toFixed(3),h.length?'COPERTO':'ok']}
 for(const [k,v,hh] of [['bancone',[0,1.42,1.4]],['frangia',[0,3.4,2.0]],['cimaTetto',[0,4.75,0]],['ponte',[0,1.15,1.95]],['occhialoni',[0,.45,.3],L.head],['frangia2',[0,3.86,1.98]]]){const w=(hh||r.body).localToWorld(new V3(...v)).project(camera);out[k]=[+(1-(w.y+1)/2).toFixed(3),+((w.x+1)/2).toFixed(3)]}
 const b=new THREE.Box3().setFromObject(shopM),ys=[];for(const x of[b.min.x,b.max.x])for(const y of[b.min.y,b.max.y])for(const z of[b.min.z,b.max.z]){const n=new V3(x,y,z).project(camera);ys.push(1-(n.y+1)/2)}out.navicella=[+Math.min(...ys).toFixed(3),+Math.max(...ys).toFixed(3)];out.att=L.st.act;let nm=0;shopM.traverse(m=>{if(m.isMesh)nm++});out.mesh=nm;out.bracci=L.arms.map(a=>[a.rotation.x,a.rotation.z].map(v=>+v.toFixed(2)));out.cam=[camera.position.x,camera.position.y,camera.position.z].map(v=>+v.toFixed(2));out.sheetTop=+((document.querySelector("#shop .sheet").getBoundingClientRect().top-APP.y)/APP.h).toFixed(3);return out},zones(){const o=[];for(let i=0;i<5;i++){applyPlanet(i);for(let k=0;k<4;k++){worldRoll(i);worldApply(i);o.push(i+' '+WV.n+' props:'+props.length+' bordo:'+BD.reduce((a,L)=>a+L.it.length,0))}}WV=WV0;applyPlanet(SV.planet);return o},nextCyc(){cycle++;startCycle(false);return WV.n},plan(i){SV.planets=5;SV.planet=i;WV=WV0;applyPlanet(i);renderMenu()},menu(){toMenu()},fire(v){touching=v},wTest(){const o={};for(const id of WORDER){if(id==='drone')continue;const r=[];let s1=0;for(let L=1;L<=10;L++){const m=weaponModel(id,L);let n=0;m.traverse(x=>{if(x.userData.lv===L)n++});const h=m.userData.halo;if(h)m.remove(h);const sz=new THREE.Box3().setFromObject(m).getSize(new V3());const mx=Math.max(sz.x,sz.y,sz.z);if(L===1)s1=mx;r.push(L>1?n:'-');r.push(+(mx/s1).toFixed(2))}o[id]=r.join(' ')}return o},bxSizes(){const o={};for(let p=0;p<5;p++)for(const id of bxList(p)){const s=SPEC[id];let m=BXV.cache[id];if(!m){m=s?buildSpecies(s):buildEnemy(id);BXV.cache[id]=m}bxvInit();const f=bxFit(m,false),b=m.userData.bxm;o[id]=[b.rh,b.h,b.A,b.mr,f.want,f.k].map(v=>+v.toFixed(2))}return o},bxIds(p){return bxList(p)},get zs(){return JSON.stringify({talk:+ZS.talk.toFixed(2),idle:+ZS.idle.toFixed(2),q:ZS.q.length,n:ZS.nIdle,st:state,vis:shopM.visible})},bsT(id){const d=Object.assign({},ENEMY[id],{dmg:20});for(let k=0;k<5;k++){const a=(k/4-.5)*1.1;if(d.ek==='el')bsShot(d,Math.sin(a)*1.2,2,-14,Math.sin(a)*4,7,14,1);else bsShot(d,Math.sin(a)*.8,2,-14,Math.sin(a)*10,Math.cos(a)*10,11,0)}return eshots.map(s=>s.type||s.k).join(',')},esGalClear(){for(const[k,m]of window.__gal||[])put('x'+k,m);window.__gal=[]},esGal(keys,z,y){const out=[];keys.forEach((k,i)=>{const m=get('x'+k,ES[k].mk);const n=keys.length,x=(i-(n-1)/2)*1.05;m.position.set(x,y||.9,z||-4);m.rotation.set(0,k==='aurora'?0:Math.PI/2*0+.5,0);m.scale.setScalar((ES[k].sc||1)*(k==='aurora'?.45:1));out.push([k,m])});window.__gal=out;return out.length},get es(){return{shots:eshots.map(s=>s.type||s.k),st:Object.keys(ST).map(k=>k+':'+ST[k].t.toFixed(1)),zones:EZ.map(z=>z.k),lasers:ELZ.length,steer:STM.steer,jam:STM.jam,hp:Math.round(hp),rx:+R.x.toFixed(2)}},get sg(){return SG.m.count},get bz(){return AR.boss?[AR.boss.x,AR.boss.z]:null},get ap(){const h=ui("apHUD");return{heat:R.heat||0,nyet:R.nyet,inv:+(R.inv||0).toFixed(2),ward:+(R.ward??1).toFixed(2),brk:+(R.wardBrk||0).toFixed(2),symN:R.symN||0,symK:+(R.symK||0).toFixed(2),hp:Math.round(hp),st:Object.fromEntries(Object.entries(ST).map(([k,v])=>[k,+v.t.toFixed(2)])),hud:h.className+'|'+h.hidden+'|'+h.textContent}},get ammo(){const o={};for(const k in SV.weapons)o[k]=Math.round(SV.weapons[k].cond);return o},setAmmo(v){for(const k in SV.weapons)SV.weapons[k].cond=v},get vs(){const e=AR.boss,b=e&&e.bs;return{vf:VF.length,cs:b&&b.cs?b.cs.xc.map(x=>+x.toFixed(2)):0,hw:b?+(b.hw||0):0,hc:b?+(b.hc||0):0,hx:b&&b.hgX!=null?+b.hgX.toFixed(2):null,st:Object.keys(ST).join(','),rx:+R.x.toFixed(2),sky:e&&e.r.skyK!=null?+e.r.skyK.toFixed(2):null,part:e&&e.r.part!=null?+e.r.part.toFixed(3):null,eo:e&&e.r.eo!=null?+e.r.eo.toFixed(2):null,ph:b?b.ph:0,hp:Math.round(hp)}},get wm(){return AR.boss?{inv:AR.boss.inv,dv:+(AR.boss.r.dv||0).toFixed(2),grind:+(AR.boss.bs.grind||0).toFixed(2),rx:+R.x.toFixed(2),ex:+AR.boss.x.toFixed(2)}:null},get sgB(){const a=SG.m.geometry.attributes.aR.array;let k=0;for(let i=0;i<SG.m.count;i++)if(a[i]<0)k++;return k},bossAtk(a){const e=AR.boss;if(!e)return 0;const b=e.bs;b.forced=a;b.cd=0;b.st='idle';b.q.length=0;b.sub=0;b.grind=0;e.inv=false;return 1},bossKill(){const e=AR.boss;if(e){e.inv=false;e.hp=0;killE(e,null)}return !!e},get pls(){return SV.planets+' '+JSON.stringify(SV.imp||{})+' cyc'+cycle+' imp'+impCyc()},get sgR(){const a=SG.m.geometry.attributes.aR.array,o=[];for(let i=0;i<SG.m.count;i++)if(a[i]>1.01)o.push(+a[i].toFixed(2));return o},efire(id){let n=0;for(const e of enemies)if(!e.dead&&(e.type===id||e.sp&&e.sp.id===id||!id)&&(e.d.shoot||e.d.shell)){fireEnemy(e);n++}return n},esTest(k,x,z){const d={dmg:20};const e=enemies.find(o=>!o.dead)||{x:x||0,z:z||-14,y:1,yaw:0,r:{},rc:{v:0},d};ES[k].fire(e,e.x,1,e.z+.5,d);return eshots.length},stA(k,t){stApply(k,t||2,{dps:2,amm:2})},armLv(id,l){SV.armors[id]=l;renderMenu()},wcond(id,v){const w=SV.weapons[id];if(!w)return null;if(v!=null){w.cond=v;barDirty=true}return +w.cond.toFixed(2)},probeHead(y){const o=[],bb=new THREE.Box3(),hv=new V3();R.head.getWorldPosition(hv);R.g.updateMatrixWorld(true);R.g.traverse(m=>{if(!m.isMesh)return;let v=true;for(let p=m;p;p=p.parent)if(!p.visible){v=false;break}if(!v)return;bb.setFromObject(m);if(bb.max.y>hv.y+(y||.45))o.push((m.geometry.type||'')[0]+(m.geometry.parameters&&m.geometry.parameters.radiusTop!=null?'cyl':'')+' top'+bb.max.y.toFixed(2)+' x'+((bb.min.x+bb.max.x)/2).toFixed(2)+' z'+((bb.min.z+bb.max.z)/2).toFixed(2)+' sz'+bb.getSize(hv.clone()).toArray().map(v=>v.toFixed(2)).join('/')+' alv'+(m.userData.alv??m.parent.userData.alv??'-')+' lay'+m.layers.mask)});return 'head'+hv.y.toFixed(2)+'\n'+o.join('\n')},get curW(){return SV.sel},get bxv(){return{yaw:+BXV.yaw.toFixed(3),pitch:+BXV.pitch.toFixed(3),vy:+BXV.vy.toFixed(3),raf:!!BXV.raf,drag:BXV.drag,rst:BXV.rst,drawn:BXV.drawn,idle:+BXV.idle.toFixed(2),hint:ui('bxHint').className}},bxOpen(id,y,p){bxOpen(id);if(y!=null&&BXV.ok){BXV.frz={y,p:p==null?BXV.P0:p};bxvStep(0)}else BXV.frz=0},bxFit(id){bxOpen(id);const f=BXV.f,b=BXV.m.userData.bxm;return{k:+f.k.toFixed(3),want:+f.want.toFixed(3),bind:f.k<f.want-1e-3,mr:+b.mr.toFixed(2),A:+b.A.toFixed(2),E:+b.E.toFixed(2),rh:+b.rh.toFixed(2),h:+b.h.toFixed(2),cls:BXSZ.cls[f.cls][1]}},get ens(){return enemies.map(e=>e.pk).join(' ')},bxSet(id,k){SV.bx[id]={k:k||0};renderMenu()},bxAll(k){for(let p=0;p<5;p++)for(const id of bxList(p))SV.bx[id]={k:k||0};renderMenu()},key(v){SV.keys[SV.planet]=v?1:0},get dbg(){return JSON.stringify({keys:SV.keys,fx:SV.fx,eco:SV.eco,gfx:SV.gfx,state,nem:enemies.filter(e=>!e.dead&&!e.d.crate).length,spawnT:+spawnT.toFixed(2)})},gateNow(){gateAt=0},get gate(){return gate.visible?gate.position.x.toFixed(1)+'/'+gate.position.z.toFixed(1)+' on:'+gateOn+' br:'+branchT.toFixed(1):'-'},unlock(n){SV.planets=n;renderMenu()},freeze(v){timeScale=v},setCyc(n){cycle=n},rotP(v){ROT.pitch=v;ROT.idle=-1e9},hgDbg(){const v=new THREE.Vector3();R.g.getWorldPosition(v);return JSON.stringify({cam:camera.position.toArray().map(x=>+x.toFixed(2)),fov:camera.fov,zoom:camera.zoom,asp:camera.aspect,rg:v.toArray(),rs:R.g.scale.toArray(),par:R.g.parent===scene?'scene':R.g.parent===HNG.sc?'hg':'?',cy:MV.cy,cd:MV.cd})},scDump(){return scene.children.map(o=>{let n=0,v=0;o.traverse(x=>{if(x.isMesh||x.isPoints||x.isSprite||x.isLine){n++;let vv=true;for(let q=x;q;q=q.parent)if(!q.visible){vv=false;break}if(vv)v++}});return (o.name||o.type)+(o.visible?'':'(h)')+' n'+n+' v'+v+' pos'+o.position.toArray().map(z=>z.toFixed(0)).join(',')}).join('\n')},bossInfo(){const e=AR.boss;return e?(e.bs.vt||'-')+' | '+e.bs.st+' inv:'+e.inv+' nuclei:'+enemies.filter(n=>n.type==='nucleo'&&!n.dead).length:'none'},get ncoins(){return coins.length},bossNow(){if(phase!=='arena'||!arena)return 0;arena.wave=arena.waves;arena.q=[];arena.pause=0;for(const e of enemies)e.dead=true;return 1},bossHp(f){const e=AR.boss;if(e)e.hp=e.hp0*f;return e?e.bs.st+'/'+e.bs.ph:'none'},get ph(){return phase+(arena?':'+arena.bd:'')},get hp(){return Math.round(hp)},sim(sec){for(let i=0;i<sec*60;i++){update(1/60);if(state!=='play')break}return state},dps(id,L,n,sec,typ){window.__still=1;phase='run';phaseT=0;arena=null;evoQ=[];for(const e of enemies)e.dead=true;for(const s of shots)s.life=0;for(let i=0;i<90;i++)update(1/60);SV.weapons[id]={lvl:L,xp:0,cond:100};SV.sel=id;mountWeapon();R.x=R.tx=0;
  const xs=n===1?[0]:n===3?[-1.6,0,1.6]:[-3.2,-1.6,0,1.6,3.2],ds=[];for(const x of xs)for(let k=0;k<(n>5?2:1);k++)ds.push(spawnE(typ||'torretta',x,-12-k*3,{w:1,hp:1e6}));
  touching=true;fireT=0;let st0=state,ii=0;for(;ii<sec*60;ii++){update(1/60);if(state!=='play')break}touching=false;let t=0;for(const e of ds)t+=1e6-e.hp;window.__dbg=st0+'>'+state+':'+ii+' ds'+ds.length+' dead'+ds.filter(e=>e.dead).length+' z'+ds.map(e=>e.z.toFixed(1)).join(',');for(const e of enemies)e.dead=true;update(1/60);return Math.round(t/sec)},hpOf(t){const e=enemies.find(e=>e.type===t&&!e.dead);return e?e.hp:-1},setPl(i){SV.planets=5;SV.planet=i;applyPlanet(i);renderMenu()},spawn(t,x,z,o){window.__lastSp=spawnE(t,x,z,o||{});return enemies.length},en(){return enemies.map(e=>e.type+(e.inv?'*':'')+':'+Math.round(e.hp)).join(' ')},giveAll(L){for(const id of WORDER){SV.weapons[id]={lvl:L||1,xp:0,cond:100}}barDirty=true},get nshots(){return shots.length+'/'+eshots.length+'/'+AX.zones.length},rot(){return ROT.yaw.toFixed(2)+'/'+ROT.pitch.toFixed(2)},get pp(){return PP.on+'/'+PP.ok+'/'+PP.ldr},get s(){return state},set coins(v){SV.coins=v;shownCoins=v},jump(p){if(p==='arena'){phaseT=runLen+4}else if(p==='shop'){if(phase!=='arena'||!arena)return;arena.wave=arena.waves;arena.q=[];arena.pause=0;for(const e of enemies)e.dead=true}},wear(id,c){SV.weapons[id].cond=c;barDirty=true},wpv(ids,lvs,yaw,pitch,px){/* solo test: griglia di modelli d'arma (righe = armi, colonne = livelli) su un renderer a parte, niente palette */
  const c=document.createElement('canvas'),W=lvs.length*(px||220),H=ids.length*(px||220);c.width=W;c.height=H;const rr=new THREE.WebGLRenderer({canvas:c,antialias:true,preserveDrawingBuffer:true});rr.setClearColor(0x6a7486);
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x445566,1.1));const dl=new THREE.DirectionalLight(0xffffff,1.2);dl.position.set(-3,5,-6);sc.add(dl);
  const cam=new THREE.OrthographicCamera(-lvs.length/2,lvs.length/2,ids.length/2,-ids.length/2,-20,20);cam.position.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(5).negate();cam.lookAt(0,0,0);
  const rt=new V3().setFromMatrixColumn(cam.matrixWorld,0),up=new V3().setFromMatrixColumn(cam.matrixWorld,1);
  ids.forEach((id,r)=>lvs.forEach((L,k)=>{const m=weaponModel(id,L),h=m.userData.halo;if(h)m.remove(h);const b=new THREE.Box3().setFromObject(m),sz=b.getSize(new V3()),ce=b.getCenter(new V3()),s=.82/Math.max(sz.x,sz.y,sz.z);
   const g=new THREE.Group();m.position.copy(ce).multiplyScalar(-1);g.add(m);g.scale.setScalar(s);g.position.copy(rt).multiplyScalar(k-(lvs.length-1)/2).addScaledVector(up,(ids.length-1)/2-r);sc.add(g)}));
  rr.render(sc,cam);const u=c.toDataURL('image/png');rr.dispose();return u},ban(a,b){banner(a,b)},fhAt(id,z0=-70,z1=-8){for(const L of BD){if(!L.m.userData.fh)continue;const e=[...FHB.geo].find(e=>e[1]===L.m.geometry);if(!e||e[0]!==id)continue;const o=L.it.filter(o=>o.z>z0&&o.z<z1).sort((a,b)=>b.z-a.z)[0];return o?[o.side*o.x,o.z,o.side,o.sx]:null}return null},fhSolo(id){for(const L of BD){const e=[...FHB.geo].find(e=>e[1]===L.m.geometry);L.m.visible=!id||!!(e&&(e[0]===id||e[0]===id+'_g'||e[0]===id+'_o'))}for(const o of props)o.visible=!id;return id},erupt(){PYB.et=0;PYB.mt=0;return !!PYB.vol},umBoatNow(){const b=umBoat();b.on=1;b.x=9;b.z=-34;b.v=0;b.s=1;b.g.scale.setScalar(1);b.g.visible=true;return 1},evoGo(id,f,t){SV.weapons[id]={lvl:t,xp:0,cond:100};SV.sel=id;startEvo({id,from:f,to:t});return 1},fhStats(){return BD.filter(L=>L.m.userData.fh).map(L=>[[...FHB.geo].find(e=>e[1]===L.m.geometry)[0],L.m.geometry.attributes.position.count/3,L.it.length,+L.m.geometry.boundingSphere.radius.toFixed(1)])},zoneSet(k){const v=WVAR[SV.planet][k];WV={...WV0,...v,g:{...WV0.g,...(v.g||{})},rnd:0,src:v};worldApply(SV.planet);return WV.n},nxOffer(){nxAsked=-1;return nxOffer()},get rsv2(){return {st:state,rs:SV.rs,rc:SV.rc,coins:SV.coins,pl:SV.planet,pls:SV.planets,cyc:cycle,ask:!ui('ask').hidden,mv:MV.v,gx:GX.warp}},zrage(){ZS.poke=6;zRageGo();zSay(zPick(ZK.pokeMax))},get zrg(){return {rg:ZS.rg,t:ZS.rgT,n:ZS.rgN,sulk:ZS.sulk,crook:ZS.crook}},evo(id){const w=SV.weapons[id]||(SV.weapons[id]={lvl:1,xp:0,cond:100});w.lvl++;evoQ.push({id,from:w.lvl-1,to:w.lvl})},give(id){SV.weapons[id]={lvl:1,xp:0,cond:100};barDirty=true},set sel(v){selectW(v)},get dr(){return SV.sel+' volo:'+droneT.toFixed(1)+' mun:'+(SV.weapons.drone?Math.round(SV.weapons.drone.cond):'-')+' n:'+droneCount()+' xp:'+(SV.weapons.drone?SV.weapons.drone.lvl+'/'+SV.weapons.drone.xp.toFixed(1):'-')+' attivi:'+drones.filter(d=>d.mode==='on'||d.mode==='launch').length},set god(v){window.__god=v},get hp(){return hp},armor(id,l){SV.armors[id]=l;SV.worn=id;applyLook();if(state==='menu')renderMenu()},get evoT(){return evo?evo.t:-1},get evo(){return evo},evoCalls(){renderer.info.autoReset=false;renderer.info.reset();draw(evoScene,evoCam);const c=renderer.info.render.calls;renderer.info.autoReset=true;return c},say(t,ty){toast(t,ty)},drop(id){if(id!=='blaster')delete SV.weapons[id];barDirty=true},drone(){toggleDrone();return droneT},scan(v){SV.scan=v?1:0;return SV.scan},hurtT(d,ex){const g=window.__god;window.__god=0;hurt(d,ex);window.__god=g;return Math.round(hp)},eshot(k,x,z){eShot(x||0,.7,z||-14,0,4,1,k==='es'?1:0,k);return eshots.length},shotKinds(){const o={};for(const x of shots)o[x.kk]=(o[x.kk]||0)+1;return JSON.stringify(o)},lastE(){const e=window.__lastSp;return e?[e.x,e.m.position.y,e.z]:null},killAll(){for(const e of enemies)e.dead=true;return enemies.length},hpE(f){for(const e of enemies)if(!e.dead)e.hp=e.hp0*f;return enemies.length},zit(){return zItems().map(i=>i.k+':'+i.id+':'+i.base).join(' ')},shopNow(){camMode='shop';shopM.visible=true;shopM.position.set(0,0,-20);shopM.rotation.set(0,0,0);ship.st='idle';ship.t=0;shopM.userData.r.legs.forEach(l=>l.scale.y=1);openShop()},coinT(t,x,z){const k='coin'+t,m=get(k,()=>buildCoin(t));const c={m,k,t,x,y:.55,z,v:COINT[t].v,vx:0,vy:0,vz:0,air:false,ph:0};m.position.set(x,.55,z);coins.push(c);return coins.length},wset(id,o){Object.assign(SV.weapons[id],o);barDirty=true},setLvl(id,l){SV.weapons[id]={lvl:l,xp:0,cond:100};SV.sel=id;barDirty=true;mountWeapon();updateDrones()},kill(){hurt(1e6)},get phase(){return phase},perfSplit(){return perfSplit()},get ship(){return ship.st}};

resize();applyLang();applyPlanet(SV.planet);applyLook();mountWeapon();renderMenu();mNav('title',true);tPips();show('menu');ui('hud').hidden=true;ui('load').remove();window.__ready=performance.now();
/* J4: shader della scena di gioco e dell'evoluzione compilati subito dopo l'avvio, a menu fermo, invece che al primo uso */
setTimeout(()=>{try{renderer.compile(scene,camera);renderer.compile(evoScene,evoCam)}catch(e){}},1200);
requestAnimationFrame(loop);
}
