//@@DATA
/* RELITTI DEI PIANETI (3.6.0, richiesta utente): cinque oggetti per pianeta che si trovano SOLO li' (pl = pianeta). Ognuno apre un modo di giocare che gli altri
   oggetti non avevano: ruggine che si accumula, insetti alleati, danno ripetuto o in eccesso, nemici legati o innamorati, piante, distanza, debiti... Stesso formato di RGI.
   Due relitti di pianeti diversi non stanno mai nella stessa corsa: le combinazioni nuove sono con gli oggetti comuni o tra relitti dello stesso pianeta. */
const RLI={
 /* FERROX: miniera, rottami, insetti di latta */
 ruggine:{pl:0,g:'tempesta',f:'r',col:0xc45a1a,p:180,n:['Spora di ruggine','Rust Spore'],d:['Ogni colpo a segno arrugginisce: più ruggine ha un nemico, più male gli fa tutto.','Every hit adds rust: the rustier an enemy, the more everything hurts it.'],q:['Mangia il ferro. E chi lo indossa.','It eats iron. And whoever wears it.'],
  ic:'<path d="M12 3l7 4v9l-7 5-7-5V7z"/><path d="M9 8.500l1.500 2-1 2.500M14.500 9l-1 3 2 2.500M11 16.500l2-1"/>'},
 rottami:{pl:0,g:'macchine',f:'r',col:0x9aa6b2,p:200,n:['Cintura di rottami','Scrap Belt'],d:['Ogni 9 nemici distrutti un rottame ti gira attorno e para un colpo. Fino a 3.','Every 9 kills a piece of scrap orbits you and blocks one hit. Up to 3.'],q:['Portiera sinistra compresa.','Left door included.'],
  ic:'<circle cx="12" cy="12" r="3"/><path d="M4 6l4-1 1 4-4 1zM17 4l3 3-3 3-3-3zM8 17l5-1 1 4-5 1z"/>'},
 trivella:{pl:0,g:'macchine',f:'r',col:0xffb000,p:190,n:['Trivella Halvar','Halvar Drill'],d:['Tieni la corsia un secondo e mezzo: corre sottoterra ed erutta sotto l’ultimo nemico davanti a te.','Hold your lane for a second and a half: it runs underground and erupts beneath the last enemy ahead.'],q:['Turno di notte. Da sessant’anni.','Night shift. For sixty years.'],
  ic:'<path d="M7 4h10v5H7zM8.500 9h7l-3.500 12z"/><path d="M9.500 13l5-1.500M10.500 16.500l3-1"/>'},
 pressa:{pl:0,g:'macchine',f:'r',col:0xffe23a,p:200,n:['Pressa idraulica','Hydraulic Press'],d:['Torna al centro da un bordo: due pareti di lamiera si chiudono e ammassano i nemici.','Swing back to the middle from an edge: two scrap walls slam shut and pile up enemies.'],q:['Entrano in tanti. Esce un cubo.','Many go in. One cube comes out.'],
  ic:'<path d="M3 4h4v16H3zM17 4h4v16h-4zM7 12h3M14 12h3"/><rect x="10" y="10" width="4" height="4"/>'},
 alveare:{pl:0,g:'natura',f:'r',col:0xff9a2f,p:200,n:['Alveare di latta','Tin Hive'],d:['Da ogni nemico grosso distrutto escono tre insetti di latta che combattono per te.','Every big enemy destroyed hatches three tin bugs that fight for you.'],q:['Ronza in codice Morse.','It buzzes in Morse code.'],
  ic:'<path d="M12 3l4.500 2.500v5L12 13l-4.500-2.500v-5zM7.500 11.500L12 14v5l-4.500 2.500L3 19v-5zM16.500 11.500L21 14v5l-4.500 2.500L12 19"/>'},
 /* NIVALIS: ghiaccio, memoria, silenzio */
 ecogelo:{pl:1,g:'tempesta',f:'c',col:0x9ff3ff,p:200,n:['Eco dei ghiacci','Glacial Echo'],d:['Ciò che colpisci viene colpito di nuovo dopo 2 secondi, tutto in una volta.','Whatever you hit gets hit again 2 seconds later, all at once.'],q:['Il lago ripete tutto. Con calma.','The lake repeats everything. In its own time.'],
  ic:'<path d="M12 3v18M12 8l-3-3M12 8l3-3M12 16l-3 3M12 16l3 3"/><path d="M6.500 7a7 7 0 0 0 0 10M17.500 7a7 7 0 0 1 0 10M3.500 5a11 11 0 0 0 0 14M20.500 5a11 11 0 0 1 0 14"/>'},
 pattini:{pl:1,g:'giochi',f:'b',col:0x7dffe0,p:180,n:['Pattini d’aurora','Aurora Skates'],d:['Cambiando corsia lasci lastre di ghiaccio: chi ci passa scivola fuori strada.','Changing lanes leaves ice sheets: whoever crosses them slides off the road.'],q:['Taglia 42. Su un cingolato.','Size nine. On a tank.'],
  ic:'<path d="M5 4h5v7l8 2c1.500.5 2 1.500 2 3H5zM3 20h16c1.500 0 2.500-.8 2.500-2M8 16v4M16 16v4"/>'},
 sottile:{pl:1,g:'natura',f:'r',col:0x6ab8ff,p:190,n:['Ghiaccio sottile','Thin Ice'],d:['Resta in corsia davanti a un nemico: il suolo cede sotto il più robusto, che perde metà della vita.','Stay in line with your enemies: the ground gives way under the toughest, which loses half its health.'],q:['Regge fino a trenta chili. Forse.','Holds up to sixty pounds. Maybe.'],
  ic:'<path d="M2 8h20M12 8l-2 4 3 2-2 6M10 12l-5 1.500M13 14l5 1M6 8l-1-3M18 8l1-3"/>'},
 carillon:{pl:1,g:'giochi',f:'b',col:0xc6a8ff,p:190,n:['Carillon di brina','Frost Music Box'],d:['Colpisci 6 nemici diversi di fila: la melodia si completa e gela tutti.','Hit 6 different enemies in a row: the tune completes and freezes everyone.'],q:['Suona solo con un pubblico.','It only plays for an audience.'],
  ic:'<path d="M4 11h16v9H4zM4 11l2-4h12l2 4M20 14h2v3h-2"/><path d="M9 17.500V14l4-1v3.500"/><circle cx="8" cy="17.500" r="1"/><circle cx="12" cy="16.500" r="1"/>'},
 bufera:{pl:1,g:'giochi',f:'b',col:0xffffff,p:180,n:['Globo di neve','Snow Globe'],d:['Se ti colpiscono sotto metà vita, una bufera ti nasconde 5 secondi: i colpi deviano.','Get hit below half health and a blizzard hides you for 5 seconds: shots veer away.'],q:['Dentro c’è una casetta. Con la luce accesa.','There’s a little house inside. The light is on.'],
  ic:'<circle cx="12" cy="10" r="7.500"/><path d="M6 17l-1.500 4h15L18 17M9 13v-3l3-2.500L15 10v3zM8 6.500h.1M15.500 6h.1M12 4.800h.1"/>'},
 /* VIRIDIA: contagio, piante, legami */
 contagio:{pl:2,g:'natura',f:'r',col:0x9ad62a,p:190,n:['Spora contagiosa','Contagious Spore'],d:['I tuoi colpi avvelenano. Il veleno passa a chi è vicino e a chi assiste alla fine.','Your hits poison. The poison spreads to neighbors and to anyone watching the end.'],q:['Coprirsi il muso non serve.','Covering your snout won’t help.'],
  ic:'<circle cx="12" cy="12" r="4"/><path d="M12 8V4M12 20v-4M8 12H4M20 12h-4M9 9L6.500 6.500M15 15l2.500 2.500M15 9l2.500-2.500M9 15l-2.500 2.500"/><circle cx="12" cy="3" r="1"/><circle cx="21" cy="12" r="1"/><circle cx="3" cy="12" r="1"/><circle cx="12" cy="21" r="1"/>'},
 semina:{pl:2,g:'natura',f:'b',col:0x7dd85a,p:200,n:['Sacchetto di semi','Seed Pouch'],d:['Ogni cambio di corsia pianta dov’eri un germoglio che spara spine per 8 secondi.','Every lane change plants a sprout where you were. It shoots thorns for 8 seconds.'],q:['«Annaffiare con prudenza.»','“Water with caution.”'],
  ic:'<path d="M7 9h10l1.500 11h-13zM8 9l1-4h6l1 4"/><path d="M12 18v-4M12 15c-2 0-3-1-3-2.500 2 0 3 1 3 2.500zM12 15c2 0 3-1 3-2.500-2 0-3 1-3 2.500z"/>'},
 nettare:{pl:2,g:'natura',f:'c',col:0xff3cac,p:200,n:['Nettare ingannevole','Deceptive Nectar'],d:['Smetti di sparare per un attimo: il nemico davanti a te si innamora e attacca i suoi.','Stop firing for a moment: the enemy ahead falls for you and attacks its own.'],q:['È complicato.','It’s complicated.'],
  ic:'<path d="M12 21c-4 0-6-3-6-6 0-4 3-6 6-12 3 6 6 8 6 12 0 3-2 6-6 6z"/><path d="M12 18c-2.500-1.800-3-2.800-3-3.800a1.500 1.500 0 0 1 3-.4 1.500 1.500 0 0 1 3 .4c0 1-.5 2-3 3.800z"/>'},
 liana:{pl:2,g:'natura',f:'r',col:0x3c9a2a,p:190,n:['Liana siamese','Siamese Vine'],d:['Lega due nemici: quello che fa male a uno fa male anche all’altro.','Binds two enemies together: whatever hurts one hurts the other.'],q:['Nella gioia e nel dolore. Più nel dolore.','For better or worse. Mostly worse.'],
  ic:'<circle cx="5" cy="6" r="2.500"/><circle cx="19" cy="18" r="2.500"/><path d="M7 7.500c6 1 1 9 10 9M10 9c1.500-1.500 3-1.500 4-1M12 13.500c-1.500 1-2.500 1-4 .5"/>'},
 muta:{pl:2,g:'ombra',f:'b',col:0xd8ff3c,p:180,n:['Pelle di muta','Shed Skin'],d:['Cambiando corsia lasci una muta: attira i colpi, poi esplode in spine.','Changing lanes leaves a shed skin behind: it draws fire, then bursts into thorns.'],q:['Ti somiglia. Soprattutto di profilo.','It looks like you. Especially in profile.'],
  ic:'<path d="M8 20c-3-3-3-7 0-9s3-5 0-7M8 20h9M8 11h4M7 15.500h6M14 20c3-3 3-7 0-9s-2-5 1-7" stroke-dasharray="3 1.500"/>'},
 /* PYROS: calore, magma, cenere */
 caldaia:{pl:3,g:'macchine',f:'r',col:0xff8a3d,p:200,n:['Caldaia a pressione','Pressure Boiler'],d:['Sparando accumuli calore. Al massimo scoppia in una vampata che investe la strada.','Firing builds heat. At the limit it bursts into a blast that sweeps the road.'],q:['La valvola è decorativa.','The valve is decorative.'],
  ic:'<path d="M6 8a6 4 0 0 1 12 0v10a6 3 0 0 1-12 0zM12 4V2M9.500 2h5M6 13h12"/><circle cx="12" cy="10" r="1.500"/><path d="M3 11v4M21 11v4"/>'},
 magma:{pl:3,g:'tempesta',f:'r',col:0xff6a00,p:190,n:['Cingoli di magma','Magma Treads'],d:['Mentre spari, pozze di lava scorrono in avanti lungo la tua corsia.','While you fire, pools of lava flow forward along your lane.'],q:['Garanzia: dodici metri.','Warranty: forty feet.'],
  ic:'<path d="M5 9h14a4 4 0 0 1 0 8H5a4 4 0 0 1 0-8z"/><circle cx="6" cy="13" r="1.500"/><circle cx="12" cy="13" r="1.500"/><circle cx="18" cy="13" r="1.500"/><path d="M8 20c1-1 2-1 3 0s2 1 3 0 2-1 3 0M9 6l1-3M14 6l1-2.500"/>'},
 ossidiana:{pl:3,g:'tempesta',f:'c',col:0x8a7ad0,p:200,n:['Scheggia di ossidiana','Obsidian Shard'],d:['I tuoi colpi a turno gelano e bruciano. Chi subisce entrambi va in pezzi.','Your hits take turns freezing and burning. Anyone suffering both falls to pieces.'],q:['Nata dal litigio tra lava e mare.','Born from a quarrel between lava and sea.'],
  ic:'<path d="M9 2l7 5 2 8-6 7-6-6 1-8z"/><path d="M9 2l3 9 6 4M12 11l-6 5M12 11v11"/>'},
 fenice:{pl:3,g:'luce',f:'c',col:0xffb347,p:210,n:['Uovo di fenice','Phoenix Egg'],d:['Ogni 24 nemici distrutti una fenice attraversa la strada. Se ti colpiscono, si scalda prima.','Every 24 kills a phoenix sweeps the road. Getting hit warms it sooner.'],q:['Scalda più di una coperta.','Better than a blanket.'],
  ic:'<path d="M12 3c4 0 7 6 7 10.500a7 7 0 0 1-14 0C5 9 8 3 12 3z"/><path d="M12 18c-2.500-1.500-2.500-4 0-7 2.500 3 2.500 5.500 0 7zM5.500 11l3 1M18.500 11l-3 1"/>'},
 zanna:{pl:3,g:'ombra',f:'r',col:0xe8c8a0,p:190,n:['Zanna di Caldera','Caldera’s Fang'],d:['Più un nemico ti è vicino, più i tuoi colpi gli fanno male: fino al triplo.','The closer an enemy gets, the harder your hits land: up to triple.'],q:['Caduta mentre rideva. Così pare.','It fell out mid-laugh. Or so they say.'],
  ic:'<path d="M5 4h14c0 7-3 14-7 17C8 18 5 11 5 4z"/><path d="M9 4c0 5 1 9 3 12M5 8h3M16.500 8H19"/>'},
 /* UMBRA: maree, debiti, buio, costellazioni */
 marea:{pl:4,g:'astri',f:'c',col:0x6ae0c0,p:190,n:['Marea nera','Black Tide'],d:['Spostati di due corsie in un colpo: un’onda trascina i nemici dalla stessa parte.','Sweep across two lanes at once: a wave drags enemies the same way.'],q:['La luna qui ha le sue idee.','The moon here has ideas of its own.'],
  ic:'<path d="M2 9c3-4 6-4 9 0s6 4 11 0M2 15c3-4 6-4 9 0s6 4 11 0M17 3.500a3 3 0 1 0 3 4 3.500 3.500 0 0 1-3-4z"/>'},
 debito:{pl:4,g:'ombra',f:'c',col:0xd8b0ff,p:210,n:['Cambiale stellare','Stellar IOU'],d:['I danni arrivano 4 secondi dopo. Se intanto distruggi 4 nemici, non arrivano più.','Damage arrives 4 seconds late. Destroy 4 enemies first and it never arrives.'],q:['Firmata. Da te, a quanto pare.','Signed. By you, apparently.'],
  ic:'<path d="M5 3h11l3 3v15H5zM8 8h6M8 12h8M8 16h3"/><path d="M13 18c1-2 2-2 2.500-.5S17 18.500 18 17"/>'},
 buio:{pl:4,g:'ombra',f:'c',col:0x7a5cff,p:200,n:['Interruttore del buio','Dark Switch'],d:['Alza il dito per un secondo: si spegne la luce, nessuno ti vede e colpisci il doppio per 3 secondi.','Lift your finger for a second: the light goes out, no one sees you and you hit twice as hard for 3 seconds.'],q:['Click.','Click.'],
  ic:'<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M10 8h4v8h-4zM10 12h4M3 6l-1-1M21 6l1-1"/>'},
 rosario:{pl:4,g:'astri',f:'c',col:0xd8fff0,p:200,n:['Rosario di stelle','Star Rosary'],d:['Dove cade un nemico resta una stella. Le linee tra le stelle tagliano chi le attraversa.','A star stays where an enemy falls. The lines between stars cut whoever crosses them.'],q:['Un grano per ogni luce che si è spenta.','One bead for every light that went out.'],
  ic:'<path d="M5 6l6 3 7-4M11 9l-2 7 8 3M18 5l-1 14"/><circle cx="5" cy="6" r="1.800"/><circle cx="11" cy="9" r="1.800"/><circle cx="18" cy="5" r="1.800"/><circle cx="9" cy="16" r="1.800"/><circle cx="17" cy="19" r="1.800"/>'},
 travaso:{pl:4,g:'astri',f:'c',col:0xffb08a,p:200,n:['Lacrima di Vespera','Vespera’s Tear'],d:['Il danno che avanza quando distruggi un nemico passa a quello più vicino.','Damage left over when you destroy an enemy passes on to the nearest one.'],q:['Piange raramente. E mai per noi.','She rarely weeps. And never for us.'],
  ic:'<path d="M8 3c3 4.500 4.500 6.500 4.500 9a4.500 4.500 0 0 1-9 0C3.500 9.500 5 7.500 8 3z"/><path d="M13 16c1.500 2.500 3 3 5 2.500M18 14c1.600 2.400 2.500 3.500 2.500 4.800a2.500 2.500 0 0 1-5 0C15.500 17.500 16.400 16.400 18 14z"/>'},
};
for(const k in RLI)RLI[k].w=3.6;
Object.assign(RGI,RLI);for(const k in RLI)RGF[RLI[k].g].L.push(k);
RGC.push(
 {a:'ruggine',b:'tuono',n:['Cella elettrolitica','Electrolytic Cell'],d:['i fulmini saltano su tutti i nemici arrugginiti','lightning jumps to every rusted enemy']},
 {a:'ruggine',b:'alveare',n:['Larve di ruggine','Rust Larvae'],d:['anche i nemici molto arrugginiti liberano un insetto','heavily rusted enemies hatch a bug too']},
 {a:'rottami',b:'scatola',n:['Archivio storico','Historical Archive'],d:['ogni rottame che para riempie metà della scatola nera','every scrap that blocks fills half the black box']},
 {a:'rottami',b:'trivella',n:['Scavi in corso','Digging in Progress'],d:['ogni tre eruzioni la trivella riporta su un rottame','every third eruption the drill brings up a scrap']},
 {a:'trivella',b:'doppiofondo',n:['Filone sepolto','Buried Lode'],d:['ogni tre eruzioni salta fuori una cassa','every third eruption unearths a crate']},
 {a:'pressa',b:'nocciolo',n:['Pressofusione','Die Casting'],d:['quando si chiude, il mucchio esplode','the pile explodes when it slams shut']},
 {a:'pressa',b:'trivella',n:['Morsa e punta','Vice and Bit'],d:['appena si chiude, la trivella erutta sotto il mucchio','as it shuts, the drill erupts beneath the pile']},
 {a:'alveare',b:'drone',n:['Regina madre','Queen Mother'],d:['il drone cova un insetto ogni 6 secondi','the drone hatches a bug every 6 seconds']},
 {a:'ecogelo',b:'orologio',n:['Déjà vu','Déjà Vu'],d:['ogni cucù fa scoppiare tutti gli echi insieme, al doppio','every cuckoo sets off all echoes at once, at double strength']},
 {a:'ecogelo',b:'carillon',n:['Canone','Canon'],d:['la melodia completa fa scoppiare subito tutti gli echi','completing the tune sets off every echo at once']},
 {a:'pattini',b:'sterzata',n:['Pista nera','Black Run'],d:['le onde partono anche da ogni lastra di ghiaccio','waves also start from every ice sheet']},
 {a:'pattini',b:'sottile',n:['Lago di marzo','March Lake'],d:['le lastre cedono: chi ci passa perde un quarto della vita','the sheets give way: whoever crosses loses a quarter of its health']},
 {a:'sottile',b:'trombetta',n:['Valanga','Avalanche'],d:['quando il suolo cede affondano anche i vicini','when the ground gives way, neighbors sink too']},
 {a:'carillon',b:'palla',n:['Flipper di cristallo','Crystal Pinball'],d:['anche i rimbalzi della pallina sono note','the ball’s bounces count as notes too']},
 {a:'bufera',b:'scatolone',n:['Igloo','Igloo'],d:['nasconderti nello scatolone scatena la bufera','hiding in the box unleashes the blizzard']},
 {a:'bufera',b:'lacrima',n:['Bianco totale','Whiteout'],d:['durante la bufera i nemici restano congelati','enemies stay frozen during the blizzard']},
 {a:'contagio',b:'brace',n:['Gas di palude','Swamp Gas'],d:['chi è avvelenato e prende fuoco esplode','poisoned enemies that catch fire explode']},
 {a:'contagio',b:'liana',n:['Radici malate','Sick Roots'],d:['il veleno corre lungo la liana e non finisce','poison runs along the vine and never wears off']},
 {a:'semina',b:'girasole',n:['Serra carnivora','Carnivorous Greenhouse'],d:['anche i germogli azzannano chi passa','the sprouts chomp passersby too']},
 {a:'semina',b:'contagio',n:['Orto velenoso','Poison Garden'],d:['le spine dei germogli avvelenano','the sprouts’ thorns are poisonous']},
 {a:'nettare',b:'trombetta',n:['Marcia nuziale','Wedding March'],d:['ogni nemico grosso distrutto ne fa innamorare un altro','every big enemy destroyed makes another fall in love']},
 {a:'liana',b:'calamita',n:['Matrimonio forzato','Shotgun Wedding'],d:['i nemici legati continuano a sbattere tra loro','bound enemies keep crashing into each other']},
 {a:'muta',b:'eco',n:['Teatro d’ombre','Shadow Theater'],d:['anche le mute sparano','shed skins shoot too']},
 {a:'caldaia',b:'ingranaggio',n:['Fuori giri','Redline'],d:['a pieno regime la caldaia scoppia ogni 2 secondi','at full speed the boiler bursts every 2 seconds']},
 {a:'caldaia',b:'fenice',n:['Cova','Brooding'],d:['ogni vampata scalda l’uovo di 5 nemici','every blast warms the egg by 5 kills']},
 {a:'magma',b:'lumaca',n:['Fiume lento','Slow River'],d:['se tieni la corsia la lava scorre su tre corsie','hold your lane and lava flows down three']},
 {a:'magma',b:'ossidiana',n:['Vetro vulcanico','Volcanic Glass'],d:['raffreddandosi, le pozze esplodono in schegge','the pools burst into shards as they cool']},
 {a:'ossidiana',b:'bilancia',n:['Tempra','Tempering'],d:['da chi va in pezzi partono tre schegge','three shards fly from anyone who shatters']},
 {a:'fenice',b:'cuore',n:['Dalle ceneri','From the Ashes'],d:['se il cuore ti salva, si alzano tre fenici','if the heart saves you, three phoenixes rise']},
 {a:'zanna',b:'cactus',n:['Abbraccio mortale','Deadly Embrace'],d:['chi si punge viene azzannato e ti ripara','anyone pricked gets bitten, and it repairs you']},
 {a:'marea',b:'rampino',n:['Risacca','Undertow'],d:['l’onda porta tutti davanti alla tua canna','the wave drags everyone in front of your barrel']},
 {a:'debito',b:'rugiada',n:['Condono','Debt Relief'],d:['il debito annullato ti ripara','a cancelled debt repairs you']},
 {a:'debito',b:'travaso',n:['Partita doppia','Double Entry'],d:['ogni travaso vale due nemici contro il debito','every spillover counts as two kills against the debt']},
 {a:'buio',b:'silenzio',n:['Sparo nel buio','Shot in the Dark'],d:['quando si spegne la luce il colpo è già carico','when the light goes out, the shot is already charged']},
 {a:'buio',b:'rosario',n:['Notte stellata','Starry Night'],d:['al buio le stelle non svaniscono e tagliano il doppio','in the dark the stars don’t fade and cut twice as deep']},
 {a:'rosario',b:'stella',n:['Nuove costellazioni','New Constellations'],d:['anche le stelle cadenti si uniscono al disegno','falling stars join the pattern too']},
 {a:'travaso',b:'nocciolo',n:['Effetto domino','Domino Effect'],d:['il danno in eccesso passa a tre nemici','leftover damage passes to three enemies']},
);
//@@CODE
/* ================= RELITTI DEI PIANETI: effetti =================
 Agganci: plDmg (hitE, prima del danno), plHit (rgHit), plKill (rxKill), plShield (rxShield), plHurt (rxHurt), plDebt (hurt), plZap (rgZap), plWave (rgSwerve), plNode (rxStar), plPlay (rxPlay).
 RG.pl = 1 se la corsa ha almeno un relitto: senza, il costo e' un confronto. Niente allocazioni nei cicli: oggetti in scena costruiti una volta (RP.m). */
const RP={stk:0,sk:0,oa:0,dr:null,dn:0,pr:0,pz:0,nt:0,ntT:0,cn:1,bz:0,vn:{a:null,b:null,t:0,c:0},spr:[],dc:[],ht:0,fe:0,osN:0,osA:0,td:0,tdD:1,tdN:0,db:0,dbT:0,dbK:0,byp:0,bk:0,bkD:0,nd:[],lx:0,sw:0,tv:0,m:{},tk:0,vt:0};
for(let i=0;i<6;i++)RP.nd.push({t:0,x:0,z:0});for(let i=0;i<3;i++)RP.spr.push({t:0,x:0,z:0,c:0,b:0,m:null});for(let i=0;i<2;i++)RP.dc.push({t:0,x:0,n:0,c:0,m:null});
const plHere=id=>RGI[id].pl==null||RGI[id].pl===SV.planet,plTag=id=>RGI[id].pl==null?'':$t('SOLO SU ','ONLY ON ')+PLANETS[RGI[id].pl].name.toUpperCase();
function plReset(){RP.stk=RP.sk=RP.dn=RP.nt=RP.ht=RP.fe=RP.osN=0;RP.lx=R.x;RP.sw=0;plClear()}
function plClear(){RP.dr=null;RP.pr=0;RP.ntT=0;RP.bz=0;RP.vn.t=0;RP.vn.a=RP.vn.b=null;RP.td=0;if(RP.bk>0)plDark(0);RP.bk=0;RP.db=0;for(const n of RP.nd)n.t=0;for(const s of RP.spr){s.t=0;if(s.m)s.m.visible=false}for(const d of RP.dc){d.t=0;if(d.m)d.m.visible=false}for(const k in RP.m){const m=RP.m[k];if(Array.isArray(m))for(const q of m)q.visible=false;else m.visible=false}}
/* oggetto in scena costruito alla prima occasione */
function plM(k,mk){let m=RP.m[k];if(!m){m=RP.m[k]=new THREE.Group();mk(m);castAll(m);scene.add(m);btReg(m)}return m}
const plBig=e=>e.d.xp>=3&&!e.d.boss;
/* prima del danno (da hitE): torna il danno corretto */
function plDmg(e,d,wid){if(e.d.crate)return d;const wp=!!WEAPONS[wid];
 if(e.rg&&rgHas('ruggine'))d*=1+(e.d.boss?.025:.06)*e.rg;
 if(wp){if(rgHas('zanna')&&!e.d.boss){const k=sat((17+e.z)/14);if(k>0){d*=1+2*k;if(k>.55&&SV.fx&&Math.random()<.25)fx.spark(e.x,e.y+.6,e.z,0xe8c8a0,3,5)}}
  if(RP.bk>0)d*=2;
  if(rgHas('ecogelo')){e.ec=Math.min(90*rgU(),(e.ec||0)+d*.4);if(!(e.et>0))e.et=2}}
 if(e.ln&&!e.ln.dead&&wid!=='@liana'&&wid!=='@veleno')hitE(e.ln,d*.8,'@liana');
 if(rgHas('travaso')&&!e.d.boss)e.ov=Math.max(0,d-e.hp);
 return d}
/* dopo un colpo (da rgHit) */
function plHit(e,wp,wid){const u=rgU();
 if(rgHas('ruggine')&&wid!=='@spine'&&(wp||wid==='@latta')&&!(e.rgc>T)){e.rgc=T+.14;const o=e.rg||0;e.rg=Math.min(10,o+1);if(SV.fx&&Math.random()<.5)FXG.add({x:e.x+rnd(-.4,.4),y:e.y+rnd(.2,.9),z:e.z+.3,vx:rnd(-1,1),vy:rnd(0,1),vz:1,g:9,life:.5,s0:.11,s1:.02,c:CC(o>6?0xff6a00:0xa04a22),scroll:1});if(o===9){fx.ring(e.x,.06,e.z,0xc45a1a,1.6,.35);SND.rg('bite',e.x)}}
 if(rgHas('carillon')&&(wp||wid==='@palla'&&rgHas('palla'))&&e.cn!==RP.cn&&!(RG.cd.car>0)){e.cn=RP.cn;RP.nt++;RP.ntT=3.5;SND.rg('note',RP.nt);SG.add({x:e.x,y:e.y+1.1,z:e.z,vx:0,vy:1.6,vz:0,life:.7,s0:.2,s1:.05,c:CC(0xc6a8ff),k:1.1,scroll:0});if(RP.nt>=6)plTune(u)}
 if(e.dead||e.hp<=0)return;
 if(rgHas('contagio')&&(wp||wid==='@germoglio'))e.vl=Math.max(e.vl||0,3);
 if(rgHas('zanna')&&wid==='@spine'&&rgHas('cactus')&&!(RG.cd.zac>0)){RG.cd.zac=.5;rxHeal(.012,0);hitE(e,30*u,'@morso')}
 if(rgHas('ossidiana')){if(wp&&++RP.osN>=4){RP.osN=0;RP.osA^=1;if(RP.osA)e.slow=Math.max(e.slow||0,2);else axDot(e,8*u,2,0xff6a00,'@fuoco')}
  if(e.slow>0&&e.dot&&!(e.shk>T)&&!e.dead){e.shk=T+(e.d.boss?2.6:1.4);plShatter(e,u)}}}
/* melodia completa: tutti gelati */
function plTune(u){RP.nt=0;RP.cn++;RP.ntT=0;RG.cd.car=5;SND.rg('tune');fx.ring(R.x,.06,-5,0xc6a8ff,13,.8);flashScreen('#c6d8ff',.3,.4);for(const e of enemies)if(rxOk(e)){e.slow=Math.max(e.slow||0,2.4);e.st=Math.max(e.st,0)+1.8;hitE(e,20*u,'@carillon')}if(rgHas('ecogelo'))plEchoes(1)}
function plEcho(e,k){const d=e.ec*k;e.ec=0;e.et=0;if(!(d>0))return;fx.ring(e.x,.6,e.z,0x9ff3ff,1.7,.28);if(SV.fx)fx.debris(e.x,e.y+.4,e.z,[0xdff6ff,0x9ff3ff],4,4,.1);SND.rg('ice',e.x,e.z);hitE(e,d,'@eco2')}
function plEchoes(k){for(const e of enemies)if(rxOk(e)&&e.et>0)plEcho(e,k)}
/* gelo + fuoco: va in pezzi */
function plShatter(e,u){e.slow=0;e.dot=null;fx.debris(e.x,e.y+.4,e.z,[0x3a3348,0x8a7ad0,0xff6a00],SV.fx?9:4,6,.15);fx.flash(e.x,e.y+.4,e.z,0xffffff,2.2,.14);fx.ring(e.x,.06,e.z,0x8a7ad0,2.3,.3);SND.rg('ice',e.x,e.z);const x=e.x,z=e.z;hitE(e,46*u,'@ossidiana');for(const o of enemies)if(o!==e&&rxOk(o)&&Math.hypot(o.x-x,o.z-z)<2.4+o.d.r)hitE(o,16*u,'@scheggia');
 if(rgHas('bilancia'))for(let i=0;i<3;i++)rxHoming(rgNear(x+(i-1)*2,z-1,e,16),x,z,(i-1)*7,-8,15*u,0x8a7ad0,'@scheggia')}
function plZap(){if(!rgCombo('ruggine','tuono'))return;const u=rgU();let n=0;for(const e of enemies){if(!rxOk(e)||!(e.rg>0)||RG.zs.includes(e))continue;ZAP.bolt(e.x+rnd(-1,1),7,e.z,e.x,e.y+.4,e.z,0xffb000,{w:.09,life:.22,jag:.2,n:10});hitE(e,14*u,'@tuono');if(++n>=8)break}}
function plWave(){if(!rgCombo('pattini','sterzata'))return;const u=rgU();let n=0;for(const q of AX.zones)if(q.kind==='gelo'&&n++<4)addShot('w',0x7dffe0,q.x,.7,q.z,0,-24,13*u,'@onda',{fn:rgWave,hit:new Set(),w:1.7,kt:0,life:2})}
function plNode(x,z){let n=RP.nd[0];for(const q of RP.nd)if(q.t<n.t)n=q;n.t=6;n.x=x;n.z=z;n.o=T}
/* insetto di latta alleato: vola sul nemico piu' vicino, morde, rimbalza via */
function plBugs(n,x,z){let k=0;for(const s of shots)if(s.fn===plBug)k++;for(let i=0;i<n&&k<9;i++,k++)addShot('bu',0xff9a2f,x+rnd(-.5,.5),1,z,rnd(-5,5),rnd(-3,3),15*rgU(),'@latta',{fn:plBug,life:9,cd:0,ph:rnd(0,6)});SND.rg('buzz',x)}
function plBug(s,dt){s.cd-=dt;s.ph+=dt*9;if(s.o&&(s.o.dead||s.o.inv))s.o=null;if(!s.o)s.o=rgNear(s.x,s.z,null,40);const o=s.o,tx=o?o.x:R.x+Math.sin(s.ph*.3)*1.6,tz=o?o.z:-2,dx=tx-s.x,dz=tz-s.z,l=Math.hypot(dx,dz)||1,v=15;s.vx=damp(s.vx,dx/l*v,s.cd>0?1.5:7,dt);s.vz=damp(s.vz,dz/l*v,s.cd>0?1.5:7,dt);s.x+=s.vx*dt;s.z+=s.vz*dt;s.y=1+Math.sin(s.ph)*.25;s.m.rotation.y=Math.atan2(s.vx,s.vz)+Math.PI;
 const w=s.m.userData.w;if(w){w[0].rotation.z=Math.sin(s.ph*7)*.7;w[1].rotation.z=-w[0].rotation.z}
 if(o&&s.cd<=0&&l<.7+o.d.r){s.cd=.42;s.vx=-dx/l*9+rnd(-4,4);s.vz=-dz/l*9;fx.spark(o.x,o.y+.5,o.z,0xffb000,4,5);SND.rg('bite',s.x);hitE(o,s.dmg,s.wid)}return s.life<.05}
/* fenice: attraversa la strada ondeggiando, dal rover all'orizzonte */
function plPhoenix(off){addShot('fe',0xffb347,R.x,1.6,1,0,0,44*rgU(),'@fenice',{fn:plPhx,hit:new Set(),kt:0,off:off||0,sd:Math.random()<.5?-1:1,life:4});SND.rg('phoenix')}
function plPhx(s,dt){s.kt+=dt;const u=s.kt/2,px=s.x;s.z=1-38*u;s.x=clamp(Math.sin(u*9+s.off*2.1)*s.sd*3.2*Math.min(1,u*5)+R.x*(1-Math.min(1,u*5)),-3.8,3.8);s.y=1.5+Math.sin(s.kt*5)*.35;s.m.rotation.set(0,clamp((px-s.x)*4,-.6,.6),clamp((px-s.x)*6,-.8,.8));const w=s.m.userData.w;if(w){const f=Math.sin(s.kt*17)*.7;w[0].rotation.z=f;w[1].rotation.z=-f}
 if(SV.fx)SG.add({x:s.x+rnd(-.7,.7),y:s.y+rnd(-.2,.2),z:s.z+.6,vx:rnd(-1,1),vy:-.6,vz:3,g:3,life:.6,s0:.2,s1:0,c:CC(Math.random()<.5?0xff6a00:0xffd070),k:1,scroll:0});
 for(const e of enemies)if(rxOk(e)&&!s.hit.has(e)&&Math.hypot(e.x-s.x,e.z-s.z)<1.9+e.d.r){s.hit.add(e);axDot(e,9*rgU(),2.5,0xff6a00,'@fuoco');fx.fire(e.x,e.y+.4,e.z,.9);hitE(e,s.dmg,s.wid)}return u>=1}
/* eruzione della trivella */
function plErupt(x,z,u){RP.dn++;const m=plM('drill',g=>{const st=MS(0x8b93a1),dk=MS(0x2b2f36);P('cyl6',M(0xffb000),1,.5,1,0,.1,0,g);for(let i=0;i<4;i++){const c=P('cone',i%2?dk:st,.9-i*.18,.55,.9-i*.18,0,.6+i*.36,0,g);c.rotation.y=i*.6}P('cone',GL(0xff6a00),.16,.4,.16,0,2,0,g)});m.visible=true;m.userData.t=0;m.userData.x=x;m.userData.z=z;
 fx.debris(x,.3,z,[0x7a3416,0x2b2f36,0xc47a40],SV.fx?10:5,6,.17);fx.ring(x,.06,z,0xffb000,2.2,.35);for(let i=0;i<5;i++)fx.smoke(x+rnd(-.8,.8),.2,z,PL.dust,1,1,{vy:rnd(1,3),scroll:0});SND.boom(x,z,.6);SND.rg('drill',x);shake(.1);
 for(const e of enemies)if(rxOk(e)&&Math.hypot(e.x-x,e.z-z)<1.8+e.d.r)hitE(e,52*u,'@trivella');
 if(RP.dn%3===0){if(rgHas('rottami')&&RP.stk<3)RP.stk++;if(rgHas('doppiofondo'))spawnE('crate',clamp(x,-3.2,3.2),Math.max(-30,z-1),{w:0})}}
function plPop(u){RP.ht=0;const x=R.x;fx.ring(x,.06,0,0xff6a00,11,.5);fx.ring(x,.5,-1,0xffd070,7,.35);SG.flash(x,1,-1.5,0xff8a3d,4.5,.3);for(let i=0;i<(SV.fx?16:8);i++)fx.fire(x+rnd(-3,3),.4,rnd(-11,-1),rnd(.6,1.1));shake(.22);SND.rg('blast');for(const e of enemies)if(rxOk(e)&&e.z>-24){axDot(e,8*u,1.8,0xff6a00,'@fuoco');hitE(e,50*u,'@vampata')}RG.clr=Math.max(RG.clr,5);if(rgHas('fenice'))RP.fe+=5}
function plCharm(){let b=null,bd=1e9;for(const e of enemies)if(rxOk(e)&&!e.d.boss&&!(e.ch2>0)&&e.z<-5&&e.z>-32){const d=Math.abs(e.x-R.x)*2-e.z-(plBig(e)?14:0);if(d<bd){bd=d;b=e}}if(!b)return false;b.ch2=5;b.chc=.3;fx.ring(b.x,.06,b.z,0xff3cac,1.8,.4);SG.flash(b.x,b.y+.8,b.z,0xff3cac,1.8,.3);SND.rg('kiss',b.x);return true}
/* si spegne la luce (k=1) e si riaccende: solo se nessun altro la sta gia' comandando */
function plDark(k){if(k){if(PT.dimT===1){PT.dimT=.3;RP.bkD=1}}else if(RP.bkD){RP.bkD=0;if(PT.dimT===.3)PT.dimT=1}}
/* cambio di corsia: x0 = corsia lasciata */
function plTurn(x0,u){const x=R.x;
 if(rgHas('pattini'))for(let i=0;i<3;i++)axZone('gelo',clamp(lerp(x0,x,i/2),-3.4,3.4),-5-i*3.4,1.35,5,4*u,0x1f6a70,'@pattini');
 if(rgHas('muta')){let d=RP.dc[0].t<=RP.dc[1].t?RP.dc[0]:RP.dc[1];if(d.t>0)plShed(d,u);d.t=3;d.x=x0;d.n=0;d.c=.3;if(!d.m){d.m=new THREE.Group();const c=M(0xc8d070);P('box',c,1.3,.3,1.5,0,.35,0,d.m);P('box',c,.9,.4,.8,0,.75,.05,d.m);P('cyl',c,.16,1,.16,0,.8,-.7,d.m).rotation.x=Math.PI/2;for(const s of[-1,1])P('box',c,.34,.4,1.7,s*.75,.25,0,d.m);scene.add(d.m);btReg(d.m)}d.m.visible=true;d.m.position.set(x0,0,0)}}
function plShed(d,u){d.t=0;d.m.visible=false;fx.ring(d.x,.06,0,0xd8ff3c,2,.3);fx.spark(d.x,.7,0,0xd8ff3c,8,6);for(let i=0;i<9;i++){const a=(i-4)*.26;addShot('b',0xd8ff3c,d.x+Math.sin(a)*.5,.7,-.5,Math.sin(a)*21,-Math.cos(a)*21,11*u,'@muta')}}
function plKill(e,wid){const u=rgU();
 if(rgHas('rottami')&&RP.stk<3&&++RP.sk>=9){RP.sk=0;RP.stk++;SND.rg('ward',R.x);fx.ring(R.x,.7,0,0x9aa6b2,2,.3)}
 if(rgHas('alveare')){if(plBig(e))plBugs(3,e.x,e.z);else if(rgHas('ruggine')&&e.rg>=6)plBugs(1,e.x,e.z)}
 if(e.vl>0&&rgHas('contagio')){let n=0;for(const o of enemies)if(o!==e&&rxOk(o)&&Math.hypot(o.x-e.x,o.z-e.z)<6.5&&n<3){n++;o.vl=Math.max(o.vl||0,4);ZAP.bolt(e.x,e.y+.4,e.z,o.x,o.y+.4,o.z,0x9ad62a,{w:.09,life:.3,jag:.2,n:7})}}
 if(rgHas('nettare')&&rgHas('trombetta')&&plBig(e))plCharm();
 if(rgHas('fenice'))RP.fe++;
 if(rgHas('rosario')&&e.z<1&&e.z>-34)plNode(e.x,e.z);
 if(rgHas('debito')&&RP.db>0)RP.dbK-=rgHas('travaso')&&e.ov>0?2:1;
 if(e.ov>0&&rgHas('travaso')&&RP.tv<7){let k=rgHas('nocciolo')?3:1,d=Math.min(e.ov,70*u);e.ov=0;RP.tv++;let p=e;while(k-->0){const o=rgNear(e.x,e.z,p,15);if(!o||o===p)break;ZAP.bolt(e.x,e.y+.5,e.z,o.x,o.y+.5,o.z,0xffb08a,{w:.13,life:.3,jag:.08,n:8});SG.cross(o.x,o.y+.6,o.z,0xffd8c0,1.4,.08,.35,.9);p=o;hitE(o,d,'@travaso')}if(d>18*u)SND.rg('ward',e.x)}}
/* scudo: un rottame para qualunque colpo */
function plShield(){if(!rgHas('rottami')||RP.stk<=0)return false;RP.stk--;R.inv=.5;const x=R.x;fx.debris(x,1,0,[0x8b93a1,0x5a3420,0xffb000],8,5,.18);fx.ring(x,.6,0,0x9aa6b2,2.2,.3);SND.rg('ward',x);dmgNum(x,2,0,$t('ROTTAME','SCRAP'),0xc8d2dc,'st');if(rgHas('scatola'))rxHurt(10);return true}
function plHurt(){if(rgHas('fenice'))RP.fe+=6;if(rgHas('bufera')&&hp<maxHP()*.5&&!(RG.cd.buf>0)){RG.cd.buf=24;plStorm()}}
function plStorm(){RP.bz=5;flashScreen('#ffffff',.5,.5);SND.rg('storm');fx.ring(R.x,.06,0,0xffffff,6,.6)}
/* cambiale: vero = il danno e' rimandato */
function plDebt(d){if(RP.byp||!rgHas('debito')||dying)return false;const n=!(RP.db>0);RP.db+=d;if(n){RP.dbT=4;RP.dbK=4}R.inv=.35;fx.ring(R.x,.06,0,0xd8b0ff,2.4,.35);dmgNum(R.x,2,0,$t('RIMANDATO','DEFERRED'),0xd8b0ff,'st');SND.rg('ward',R.x);return true}
function plPlay(dt,firing,live,u){const x=R.x,cd=RG.cd,m=RP.m;RP.tv=0;
 RP.sw+=Math.abs(x-RP.lx);if(RP.sw<.02&&Math.abs(R.vx)<.4)RP.x0=x;RP.lx=x;if(RP.x0==null)RP.x0=x;if(live&&Math.abs(x-RP.x0)>1.45&&!(cd.trn>0)){cd.trn=.45;plTurn(RP.x0,u);RP.x0=x;RP.sw=0}else if(Math.abs(R.vx)<.4)RP.x0=x;RP.sw=0;
 /* un solo passaggio sui nemici per gli stati a tempo */
 RP.tk-=dt;const tick=RP.tk<=0;if(tick)RP.tk=.4;
 const eco=rgHas('ecogelo'),con=rgHas('contagio'),net=rgHas('nettare'),gas=con&&rgHas('brace'),pat=rgHas('pattini'),bz=RP.bz>0,dk=RP.bk>0;
 if(eco||con||net||pat||bz||dk)for(let i=0;i<enemies.length;i++){const e=enemies[i];if(!rxOk(e))continue;
  if(eco&&e.et>0&&(e.et-=dt)<=0)plEcho(e,1);
  if(dk||bz)e.st+=dt*(dk?1.6:.7);
  if(bz&&tick&&rgHas('lacrima')){e.slow=Math.max(e.slow||0,.8);e.st=Math.max(e.st,.8);hitE(e,3*u,'@bufera')}
  if(con&&e.vl>0){if(SV.fx&&Math.random()<dt*5)SG.add({x:e.x+rnd(-.4,.4),y:e.y+rnd(.1,.9),z:e.z,vx:0,vy:.8,vz:0,life:.5,s0:.12,s1:0,c:CC(0x9ad62a),k:.8,scroll:0});
   if(tick){e.vl-=e.ln&&rgHas('liana')?0:.4;if(e.ln)e.ln.vl=Math.max(e.ln.vl||0,2);for(const o of enemies)if(o!==e&&!(o.vl>0)&&rxOk(o)&&Math.hypot(o.x-e.x,o.z-e.z)<1.5+o.d.r)o.vl=2.4;
    if(gas&&e.dot&&!e.gs){e.gs=1;const ex=e.x,ez=e.z;fx.fire(ex,.6,ez,1.4);fx.ring(ex,.06,ez,0x9ad62a,2.8,.35);fx.flash(ex,.7,ez,0xd8ff3c,2.4,.2);SND.boom(ex,ez,.5);for(const o of enemies)if(rxOk(o)&&Math.hypot(o.x-ex,o.z-ez)<2.7+o.d.r)hitE(o,24*u,'@gas')}
    if(!e.dead)hitE(e,1.8*u*(e.d.boss?1.6:1),'@veleno')}}
  if(net&&e.ch2>0&&!e.dead){e.ch2-=dt;e.st=Math.max(e.st,.7);e.chc-=dt;if(Math.random()<dt*7)SG.add({x:e.x+rnd(-.3,.3),y:e.y+1,z:e.z,vx:rnd(-.4,.4),vy:1.5,vz:0,life:.6,s0:.16,s1:.02,c:CC(0xff3cac),k:1,scroll:0});
   if(e.chc<=0){e.chc=.5;const o=rgNear(e.x,e.z,e,15);if(o){ZAP.bolt(e.x,e.y+.6,e.z,o.x,o.y+.5,o.z,0xff6ec7,{w:.12,life:.25,jag:.1,n:7});fx.spark(o.x,o.y+.5,o.z,0xff3cac,4,5);hitE(o,17*u,'@nettare')}}if(e.ch2<=0)hitE(e,e.hp*.5,'@nettare')}
  if(pat)for(const q of AX.zones)if(q.kind==='gelo'&&Math.hypot(e.x-q.x,e.z-q.z)<q.r+e.d.r*.4){if(!e.d.boss&&e.type!=='torretta'){const s=e.x===x?1:Math.sign(e.x-x)||1;e.sld=s;e.sldT=.8}if(rgHas('sottile')&&!e.d.boss&&!(e.lak>T)){e.lak=T+3;hitE(e,e.hp*.25,'@lago')}}
  if(e.sldT>0&&!e.dead){e.sldT-=dt;e.x+=e.sld*7*dt;e.bx+=e.sld*7*dt;if(Math.abs(e.x)>4.3){e.sldT=0;fx.debris(e.x,.3,e.z,[0xdff6ff,0x7dffe0],5,4,.12);hitE(e,95*u,'@pattini');e.bx=e.x=clamp(e.x,-4,4)}}}
 if(RP.ntT>0&&(RP.ntT-=dt)<=0){RP.nt=0;RP.cn++}
 /* bufera: neve attorno, i colpi piegano di lato */
 if(rgHas('bufera')&&rgHas('scatolone')||RG.ac==='scatolone'&&rgHas('bufera')){if(RX.box&&RX.box.visible&&!(cd.bub>0)){cd.bub=6;plStorm()}}
 if(bz){RP.bz-=dt;for(const q of eshots)if(!q.lob&&q.z>-11&&q.z<0&&Math.abs(q.x-x)<1.7)q.x+=(q.x<x?-1:1)*dt*8;for(let i=0;i<(SV.fx?2:1);i++)if(Math.random()<dt*70){const a=rnd(0,6.28),r=rnd(1,2.6);SG.add({x:x+Math.cos(a)*r,y:rnd(.2,2),z:Math.sin(a)*r,vx:-Math.sin(a)*6,vy:rnd(-.5,.8),vz:Math.cos(a)*6,life:.5,s0:.13,s1:.03,c:CC(0xffffff),k:.8,scroll:0})}}
 /* rottami in orbita */
 if(rgHas('rottami')){let L=m.scr;if(!L){L=m.scr=[0,1,2].map(i=>{const g=new THREE.Group(),a=MS([0x8b93a1,0x8a3a1a,0xffb000][i]);P('box',a,.5,.62,.09,0,0,0,g);P('box',MS(0x2b2f36),.52,.12,.12,0,.12,0,g);P('box',a,.2,.16,.14,.1,-.2,.04,g);castAll(g);scene.add(g);btReg(g);return g})}RP.oa+=dt*2.3;for(let i=0;i<3;i++){const g=L[i],on=i<RP.stk&&!dying;g.visible=on;if(on){const a=RP.oa+i*Math.PI*2/Math.max(1,RP.stk);g.position.set(x+Math.cos(a)*1.45,.8+Math.sin(a*2)*.12,Math.sin(a)*1.35);g.rotation.set(0,-a+Math.PI/2,Math.sin(a)*.2)}}}
 /* trivella: corre sottoterra e poi erutta */
 if(rgHas('trivella')){const D=RP.dr;if(D){D.t+=dt;if(D.o&&!D.o.dead){D.x=D.o.x;D.z=D.o.z}const k=sat(D.t/.6),px=lerp(D.sx,D.x,k),pz=lerp(-1.5,D.z,k);if(Math.random()<dt*60)fx.smoke(px,.1,pz,PL.dust,1,.5,{vy:rnd(1,2),scroll:0});FXG.add({x:px+rnd(-.2,.2),y:.1,z:pz,vx:rnd(-1.5,1.5),vy:rnd(1,3),vz:1,g:10,life:.4,s0:.12,s1:0,c:CC(0xffb000),scroll:0});if(k>=1){RP.dr=null;plErupt(D.x,D.z,u)}}
  else if(live&&GS.hold>1.4&&!(cd.tri>0)){let b=null,bz2=0;for(const e of enemies)if(rxOk(e)&&e.z>-34&&e.z<-3&&Math.abs(e.x-x)<1.3&&(!b||e.z<bz2)){b=e;bz2=e.z}if(!b)b=rgNear(x,-14,null,20);if(b){cd.tri=3;RP.dr={t:0,sx:x,x:b.x,z:b.z,o:b};SND.rg('drill',x)}}
  const g=m.drill;if(g&&g.visible){const d=g.userData;d.t+=dt;const q=d.t<.12?E.outB(d.t/.12):d.t<.45?1:Math.max(0,1-(d.t-.45)/.25);g.position.set(d.x,-2.2+2.2*q,d.z);g.rotation.y+=dt*22;if(d.t>.7)g.visible=false}}
 /* pressa */
 if(rgHas('pressa')){if(RP.pr>0){RP.pr-=dt;const k=E.inC(sat(1-RP.pr/.55)),L=m.wall;for(let i=0;i<2;i++){L[i].visible=true;L[i].position.set((i?1:-1)*lerp(5.4,1.25,k),0,RP.pz)}for(const e of enemies)if(rxOk(e)&&!e.d.boss&&Math.abs(e.z-RP.pz)<6){const w=Math.max(.5,lerp(4.4,.5,k));if(Math.abs(e.x)>w){const nx=clamp(e.x,-w,w);e.bx+=nx-e.x;e.x=nx}}
    if(RP.pr<=0){shake(.25);SND.rg('press');fx.ring(0,.06,RP.pz,0xffe23a,4,.35);for(let i=0;i<3;i++)fx.spark(0,.8,RP.pz+(i-1)*3,0xffe23a,8,8);for(const e of enemies)if(rxOk(e)&&Math.abs(e.z-RP.pz)<6.3)hitE(e,(e.d.boss?32:46)*u,'@pressa');if(rgHas('nocciolo'))rgQueue(0,.6,RP.pz,0,1);if(rgHas('trivella')){RP.dr={t:.35,sx:0,x:0,z:RP.pz,o:null}}RP.po=.35}}
  else if(RP.po>0){RP.po-=dt;const L=m.wall,k=1-RP.po/.35;for(let i=0;i<2;i++){L[i].position.x=(i?1:-1)*lerp(1.25,6.5,E.inC(k));if(RP.po<=0)L[i].visible=false}}
  else if(live&&GS.ctr>0&&!(cd.prs>0)){let n=0,z=0,q=0;for(const e of enemies)if(rxOk(e)&&e.z<-5&&e.z>-28){n++;z+=e.z;if(e.d.boss)q=1}if(n>=2||q){cd.prs=5;GS.ctr=0;RP.pr=.55;RP.pz=clamp(z/n,-20,-7);if(!m.wall)m.wall=[-1,1].map(s=>{const g=new THREE.Group(),C=[0x5a3420,0x8b93a1,0x8a3a1a,0x2b2f36];for(let i=0;i<7;i++){const h=1.5+(i*37%5)*.22;P('box',MS(C[i%4]),.7,h,1.65,s*.2,h/2,(i-3)*1.6,g)}for(let i=0;i<3;i++)P('box',MS(0xffe23a),.08,.3,2.2,-s*.18,.55,(i-1)*3.8,g);castAll(g);scene.add(g);btReg(g);g.visible=false;return g});SND.rg('door')}}}
 if(rgHas('alveare')&&rgHas('drone')&&live&&!(cd.reg>0)&&drones[0]&&drones[0].mode==='on'){cd.reg=6;const p=drones[0].m.position;plBugs(1,p.x,p.z)}
 /* ghiaccio sottile */
 if(rgHas('sottile')&&live&&GS.hold>1.1&&!(cd.sot>0)){const e=gsAhead();if(e){cd.sot=4.5;const ex=e.x,ez=e.z;const sink=o=>{fx.ring(o.x,.06,o.z,0x6ab8ff,1.9,.45);fx.debris(o.x,.2,o.z,[0xdff6ff,0x6ab8ff,0x1f4a8a],SV.fx?9:4,5,.16);fx.flash(o.x,.3,o.z,0x9ff3ff,2.2,.2);o.slow=Math.max(o.slow||0,1.6);hitE(o,o.d.boss?42*u:o.hp*.5+12*u,'@lago')};if(rgHas('trombetta'))for(const o of enemies)if(o!==e&&rxOk(o)&&!o.d.boss&&Math.hypot(o.x-ex,o.z-ez)<4.5)sink(o);sink(e);SND.rg('crack',ex);shake(.1)}}
 /* germogli */
 if(rgHas('semina')){if(live&&GS.tn&&!(cd.sem>0)){let s=RP.spr[0];for(const q of RP.spr)if(q.t<s.t)s=q;cd.sem=2;s.t=8;s.x=clamp(GS.from,-3.2,3.2);s.z=rnd(-8,-4);s.c=.4;s.b=.8;if(!s.m){s.m=new THREE.Group();const v=M(0x3c9a2a),l=M(0x7dd85a);P('cyl6',v,.14,.8,.14,0,.4,0,s.m);for(let i=0;i<4;i++){const a=i*1.571,f=P('oct',l,.5,.09,.26,Math.cos(a)*.3,.22+i*.1,Math.sin(a)*.3,s.m);f.rotation.set(0,-a,.35)}const h=s.m.userData.h=new THREE.Group();h.position.y=.95;s.m.add(h);P('sph',M(0xff3cac),.5,.44,.6,0,0,0,h);P('sph',GL(0xd8ff3c),.24,.2,.2,0,0,-.26,h);for(let i=0;i<5;i++){const a=i*1.257;P('cone',l,.13,.3,.13,Math.cos(a)*.28,Math.sin(a)*.26,-.08,h).rotation.z=a-Math.PI/2}castAll(s.m);scene.add(s.m);btReg(s.m)}s.m.visible=true;fx.ring(s.x,.06,s.z,0x7dd85a,1.4,.35);SND.rg('sprout',s.x)}
  for(const s of RP.spr){if(!(s.t>0))continue;s.t-=dt;const a=8-s.t,k=a<.35?E.outB(a/.35):s.t<.3?s.t/.3:1;s.m.position.set(s.x,0,s.z);s.m.scale.setScalar(Math.max(.01,k));s.m.rotation.z=Math.sin(T*3+s.x)*.08;if(s.t<=0){s.m.visible=false;continue}if(!live)continue;s.c-=dt;const e=rgNear(s.x,s.z-4,null,16);if(e){const h=s.m.userData.h;h.rotation.y=damp(h.rotation.y,Math.atan2(s.x-e.x,s.z-e.z),9,dt);if(s.c<=0){s.c=.5;const dx=e.x-s.x,dz=e.z-s.z,l=Math.hypot(dx,dz)||1;addShot('n',0x9ad86a,s.x,.95,s.z,dx/l*24,dz/l*24,10*u,'@germoglio')}
    s.b-=dt;if(s.b<=0&&rgHas('girasole')){const o=rgNear(s.x,s.z,null,3.6);if(o){s.b=1.3;ZAP.bolt(s.x,1,s.z,o.x,o.y+.5,o.z,0x9ad86a,{w:.16,life:.25,jag:.1,n:6});SND.rg('bite',s.x);hitE(o,38*u,'@morso')}}}}}
 if(net&&live&&GS.lift>.45&&!(cd.net>0))cd.net=plCharm()?5:.5;
 /* liana */
 if(rgHas('liana')){const V=RP.vn;if(V.t>0){V.t-=dt;if(V.a.dead||V.b.dead||V.t<=0){V.a.ln=V.b.ln=null;V.a=V.b=null;V.t=0;cd.lia=1}else{const a=V.a,b=V.b;RP.vt-=dt;if(RP.vt<=0){RP.vt=.11;ZAP.bolt(a.x,a.y+.4,a.z,b.x,b.y+.4,b.z,0x7dd85a,{w:.13,life:.16,jag:.07,n:10})}
    if(rgHas('calamita')){V.c-=dt;const d=Math.hypot(a.x-b.x,a.z-b.z);if(V.c<=0){const mx=(a.x+b.x)/2,mz=(a.z+b.z)/2;if(!a.d.boss)rxDrag(a,mx,mz,Math.min(1,dt*7));if(!b.d.boss)rxDrag(b,mx,mz,Math.min(1,dt*7));if(d<1+a.d.r*.6+b.d.r*.6){V.c=1;fx.spark(mx,.8,mz,0x7fd0c8,10,7);fx.ring(mx,.06,mz,0x7dd85a,2,.3);SND.rg('sign');if(!a.d.boss)a.x=a.bx=clamp(a.x-1.4,-3.6,3.6);if(!b.d.boss)b.x=b.bx=clamp(b.x+1.4,-3.6,3.6);hitE(a,20*u,'@urto')}}}}}
  else if(live&&!(cd.lia>0)){const a=rgNear(x,-9,null,30),b=a&&rgNear(a.x,a.z,a,15);if(b){V.a=a;V.b=b;a.ln=b;b.ln=a;V.t=6;V.c=.3;SND.rg('sprout',a.x)}else cd.lia=.5}}
 /* mute: attirano i colpi */
 if(rgHas('muta'))for(const d of RP.dc){if(!(d.t>0))continue;d.t-=dt;d.m.position.y=Math.sin(T*11)*.03;for(let i=eshots.length-1;i>=0;i--){const q=eshots[i];if(q.lob)continue;if(q.z<-3&&q.z>-30&&q.vz>0)q.x=damp(q.x,d.x,1.1,dt);if(Math.abs(q.x-d.x)<.95&&q.z>-1.2&&q.z<1.2){d.n++;fx.spark(q.x,q.y,q.z,0xd8ff3c,4,4);put(q.k,q.m);eshots.splice(i,1)}}
   if(rgHas('eco')&&(d.c-=dt)<=0){d.c=.34;addShot('b',0xd8ff3c,d.x,.72,-1.05,0,-28,8*u,'@muta')}if(d.t<=0||d.n>=3)plShed(d,u)}
 /* calore */
 if(rgHas('caldaia')){const g=firing&&live;RP.ht=clamp(RP.ht+dt*(g?1:-.8),0,6);if(SV.fx&&RP.ht>2.5&&Math.random()<dt*RP.ht*4)fx.smoke(x+rnd(-.5,.5),1.2,.6,RP.ht>4.8?0xffa060:0xb0a8a0,1,.3,{vy:2,life:.5,scroll:0});if(RP.ht>=6)plPop(u);else if(g&&rgHas('ingranaggio')&&RX.rev>=4&&!(cd.gir2>0)){cd.gir2=2;const o=RP.ht;plPop(u);RP.ht=o}}
 if(rgHas('magma')){if(firing&&live&&!(cd.mag>0)){cd.mag=1.05;const w=rgHas('lumaca')&&RX.still>.5;axZone('magma',x,-2,1,2.5,17*u,0xc04000,'@magma');if(w)for(const s of[-1,1])if(Math.abs(x+s*1.6)<4)axZone('magma',x+s*1.6,-2.6,.9,2.4,14*u,0xc04000,'@magma')}
  for(const q of AX.zones)if(q.kind==='magma'){q.z-=9.5*dt*(1-.55*q.t/q.life);if(!q.sp&&q.t>q.life-.12&&rgHas('ossidiana')){q.sp=1;fx.debris(q.x,.2,q.z,[0x3a3348,0x8a7ad0],7,6,.17);fx.ring(q.x,.06,q.z,0x8a7ad0,2,.3);SND.rg('ice',q.x,q.z);for(const e of enemies)if(rxOk(e)&&Math.hypot(e.x-q.x,e.z-q.z)<1.9+e.d.r){e.slow=Math.max(e.slow||0,1.2);hitE(e,20*u,'@scheggia')}}}}
 if(rgHas('fenice')&&live&&RP.fe>=24){RP.fe=0;plPhoenix()}
 /* marea */
 if(rgHas('marea')){if(RP.td>0){RP.td-=dt;const rs=rgHas('rampino'),D=RP.tdD;for(const e of enemies){if(!rxOk(e)||e.d.boss||e.z>-1.5||e.z<-32)continue;const g=rs?x:D*3.5,d=clamp(g-e.x,-1,1)*Math.min(1,dt*7);if(e.type!=='torretta'){e.x+=d;e.bx+=d}if(e.tdN!==RP.tdN&&(rs?RP.td<.25:Math.abs(e.x)>3.2)){e.tdN=RP.tdN;e.st=Math.max(e.st,0)+.8;fx.spark(e.x,e.y+.4,e.z,0x6ae0c0,6,6);hitE(e,34*u,'@marea')}}
    if(SV.fx)for(let i=0;i<2;i++)SG.add({x:-D*rnd(-3,4),y:rnd(.05,.5),z:rnd(-26,-2),vx:D*rnd(7,12),vy:rnd(0,.6),vz:0,life:.5,s0:.17,s1:.04,c:CC(Math.random()<.4?0xd8fff0:0x2a8a7a),k:.8,scroll:0})}
  else if(live&&GS.big&&!(cd.mar>0)){cd.mar=3;RP.td=.95;RP.tdD=GS.big;RP.tdN++;SND.rg('tide');for(const e of enemies)if(e.d.boss&&rxOk(e))hitE(e,30*u,'@marea')}}
 /* cambiale */
 if(RP.db>0){RP.dbT-=dt;if(SV.fx&&Math.random()<dt*12)SG.add({x:x+rnd(-.8,.8),y:rnd(.6,1.8),z:rnd(-.6,.6),vx:0,vy:.7,vz:0,life:.5,s0:.1,s1:0,c:CC(0xd8b0ff),k:.9,scroll:0});
  if(RP.dbK<=0){const d=RP.db;RP.db=0;fx.ring(x,.06,0,0x7dffb0,3,.4);dmgNum(x,2,0,$t('DEBITO ANNULLATO','DEBT CLEARED'),0x7dffb0,'st');SND.rg('bless');if(rgHas('rugiada'))rxHeal(Math.min(.12,d*.5/maxHP()),0)}
  else if(RP.dbT<=0){const d=RP.db;RP.db=0;RP.byp=1;R.inv=0;hurt(d/Math.max(.05,D.dmg*rgBK()*(1-defense())),false);RP.byp=0}}
 /* buio */
 if(rgHas('buio')){if(RP.bk>0){RP.bk-=dt;if(SV.fx&&Math.random()<dt*14)SG.add({x:x+rnd(-1,1),y:rnd(.2,1.6),z:rnd(-1,1),vx:0,vy:.4,vz:0,life:.5,s0:.12,s1:0,c:CC(0x7a5cff),k:.8,scroll:0});if(RP.bk<=0){plDark(0);SND.rg('switch')}}
  else if(live&&GS.lift>.9&&!(cd.bui>0)&&enemies.some(e=>rxOk(e)&&e.z>-30)&&!(AR.boss&&AR.boss.bs&&AR.boss.bs.st==='firma')){cd.bui=9;RP.bk=3;plDark(1);SND.rg('switch');fx.ring(x,.06,0,0x7a5cff,4,.5);dmgNum(x,2,0,'CLICK',0xb0a0ff,'st');if(rgHas('silenzio'))RG.ch=2}}
 /* rosario: linee tra le stelle, nell'ordine in cui sono nate */
 if(rgHas('rosario')){let n=0;const L=RP.nl||(RP.nl=[]);L.length=0;for(const q of RP.nd)if(q.t>0){if(!dk)q.t-=dt;if(phase==='run'||phase==='toArena')q.z+=S*dt*.5;if(q.z>1.5)q.t=0;if(q.t>0)L.push(q)}L.sort((a,b)=>a.o-b.o);
  RP.nk=(RP.nk||0)-dt;if(L.length&&RP.nk<=0){RP.nk=.2;const h=(RP.nh=!RP.nh);for(let i=0;i<L.length;i++){const a=L[i];SG.add({x:a.x,y:.7,z:a.z,vx:0,vy:0,vz:0,life:.24,s0:.26,s1:.2,c:CC(0xd8fff0),k:1.1,scroll:0});if(!i)continue;const b=L[i-1],dx=b.x-a.x,dz=b.z-a.z,l2=dx*dx+dz*dz||1;SG.beam(a.x,.7,a.z,b.x,.7,b.z,0x7fffd0,dk?.24:.14,.24,1);
    if(h)for(const e of enemies){if(!rxOk(e))continue;const k=sat(((e.x-a.x)*dx+(e.z-a.z)*dz)/l2);if(Math.hypot(e.x-a.x-dx*k,e.z-a.z-dz*k)<.65+e.d.r*.8)hitE(e,(dk?48:26)*u,'@rosario')}}}}
}
Object.assign(AXB,{
 bu(g){const d=MS(0x3b302b),a=M(0xff9a2f);P('sph',d,.3,.24,.42,0,0,.06,g);P('box',a,.22,.12,.2,0,.06,-.1,g);for(const s of[-1,1])P('sph',GL(0xffe23a),.08,.08,.08,s*.09,.05,-.24,g);g.userData.w=[-1,1].map(s=>{const w=new THREE.Group();w.position.set(s*.08,.12,.02);P('box',ADDM(0xffb060),.4,.02,.2,s*.22,0,0,w);g.add(w);return w})},
 fe(g){const a=GL(0xffb347),b=GL(0xff6a00),w=GL(0xfff07a);P('oct',a,.5,.42,1.3,0,0,0,g);P('oct',w,.3,.3,.5,0,.18,-.7,g);P('cone',b,.12,.26,.12,0,.16,-1,g).rotation.x=-Math.PI/2;for(let i=-1;i<2;i++){const t=P('oct',i?b:w,.16,.08,1.2,i*.22,-.02,1.05,g);t.rotation.y=-i*.25}
  g.userData.w=[-1,1].map(s=>{const q=new THREE.Group();q.position.set(s*.2,.08,-.05);for(let i=0;i<4;i++){const f=P('oct',i%2?b:a,1.3-.12*i,.07,.42,s*(.62-.04*i),0,-.24+i*.27,q);f.rotation.y=s*(.12+i*.22)}g.add(q);return q})}});
/* ---------- modelli ---------- */
Object.assign(RGD,{
 ruggine(g){P('dode',M(0x8a3a1a),.72,.66,.72,0,0,0,g);for(let i=0;i<7;i++){const a=i*2.4,y=1-2*(i+.5)/7,r=Math.sqrt(1-y*y);P('sph',i%2?GL(0xff8a3d):M(0xc45a1a),.2,.2,.2,Math.cos(a)*r*.36,y*.34,Math.sin(a)*r*.36,g)}},
 rottami(g){P('tor',MS(0x5a5f68),.9,.9,1.6,0,0,0,g).rotation.x=Math.PI/2.2;const C=[0x8b93a1,0x8a3a1a,0xffb000];for(let i=0;i<3;i++){const a=i*2.094,p=P('box',MS(C[i]),.3,.36,.08,Math.cos(a)*.42,Math.sin(a)*.12,Math.sin(a)*.4,g);p.rotation.set(.2,-a,i*.5)}},
 trivella(g){P('cyl6',M(0xffb000),.56,.34,.56,0,.36,0,g);for(let i=0;i<4;i++){const c=P('cone',MS(i%2?0x2b2f36:0x9aa6b2),.62-i*.13,.3,.62-i*.13,0,.1-i*.2,0,g);c.rotation.x=Math.PI}P('box',GL(0xff6a00),.36,.06,.58,0,.4,0,g)},
 pressa(g){for(const s of[-1,1]){P('box',MS(0x8b93a1),.2,.86,.7,s*.4,0,0,g);P('box',M(0xffe23a),.06,.16,.72,s*.28,.18,0,g);P('box',MS(0x140808),.06,.16,.72,s*.28,-.06,0,g)}P('box',GL(0xff8a3d),.26,.26,.26,0,-.04,0,g)},
 alveare(g){const H=[[0,.24],[-.24,-.14],[.24,-.14]];H.forEach((p,i)=>{const c=P('cyl6',M(i?0xb8641a:0xff9a2f),.46,.5,.46,p[0],p[1],0,g);c.rotation.x=Math.PI/2;const d=P('cyl6',GL(0xffe23a),.24,.54,.24,p[0],p[1],0,g);d.rotation.x=Math.PI/2})},
 ecogelo(g){P('oct',GL(0xdff6ff),.28,.7,.28,0,0,0,g);P('tor',GL(0x9ff3ff),.6,.6,.7,0,0,0,g).rotation.x=Math.PI/2;P('tor',M(0x6ab8ff),.92,.92,.7,0,0,0,g).rotation.x=Math.PI/2.4},
 pattini(g){for(const s of[-1,1]){P('box',M(s<0?0xffffff:0x7dffe0),.22,.34,.3,s*.2,.18,.14,g);P('box',M(s<0?0xffffff:0x7dffe0),.22,.18,.56,s*.2,-.02,0,g);P('box',GL(0xdff6ff),.05,.12,.8,s*.2,-.24,0,g)}},
 sottile(g){P('cyl6',GL(0x9ff3ff),.96,.12,.96,0,.04,0,g);P('cyl6',M(0x1f4a8a),.5,.14,.4,.08,.05,.05,g);for(let i=0;i<4;i++){const a=i*1.571+.4;P('cone',M(0xdff6ff),.2,.4,.2,Math.cos(a)*.3,.2,Math.sin(a)*.3,g).rotation.set(Math.sin(a)*.6,0,-Math.cos(a)*.6)}},
 carillon(g){P('box',M(0x7a5cd0),.8,.4,.6,0,-.2,0,g);const l=P('box',M(0x9a7cf0),.82,.08,.62,0,.2,.24,g);l.rotation.x=.9;P('cyl',GL(0xffe0a0),.24,.5,.24,0,.04,-.02,g).rotation.z=Math.PI/2;P('oct',GL(0xffffff),.18,.4,.18,0,.3,-.06,g);P('box',MS(0xe8b060),.2,.06,.06,.48,-.16,0,g)},
 bufera(g){P('cyl',M(0x8a4f28),.72,.2,.72,0,-.38,0,g);P('sph',M(0xdff6ff),.88,.82,.88,0,.06,0,g);P('box',M(0xc0602a),.22,.2,.2,0,.02,-.42,g);const t=P('cone',GL(0xffffff),.32,.18,.32,0,.2,-.42,g);t.rotation.y=.78;P('box',GL(0xffc83d),.07,.08,.04,0,.01,-.54,g)},
 contagio(g){P('sph',M(0x6a9a1a),.6,.6,.6,0,0,0,g);for(let i=0;i<8;i++){const y=1-2*(i+.5)/8,r=Math.sqrt(1-y*y),a=i*2.4,x=Math.cos(a)*r,z=Math.sin(a)*r;P('sph',GL(0xd8ff3c),.17,.17,.17,x*.42,y*.42,z*.42,g)}},
 semina(g){P('sph',M(0xc8a060),.72,.74,.62,0,-.1,0,g);P('tor',MS(0x8a4f28),.36,.36,2,0,.26,0,g).rotation.x=Math.PI/2;P('cone',M(0xc8a060),.42,.24,.42,0,.36,0,g).rotation.x=Math.PI;for(const s of[-1,1]){const l=P('sph',M(0x3c9a2a),.16,.36,.08,s*.13,.56,0,g);l.rotation.z=-s*.6}P('oct',GL(0x7dd85a),.2,.28,.1,0,-.08,-.3,g)},
 nettare(g){P('cone',M(0xff3cac),.7,.56,.7,0,.12,0,g).rotation.x=Math.PI;for(let i=0;i<5;i++){const a=i*1.257;const p=P('sph',M(0xff6ec7),.34,.1,.24,Math.cos(a)*.36,.42,Math.sin(a)*.36,g);p.rotation.set(0,-a,.4)}P('sph',GL(0xffe23a),.3,.24,.3,0,.42,0,g);P('cyl',M(0x3c9a2a),.09,.5,.09,0,-.32,0,g)},
 liana(g){for(let i=0;i<9;i++){const u=i/8,a=u*7;P('sph',M(i%2?0x3c9a2a:0x4a5a1a),.2,.2,.2,Math.cos(a)*.18,-.4+u*.8,Math.sin(a)*.18,g);P('sph',M(0x7dd85a),.12,.12,.12,-Math.cos(a)*.18,-.4+u*.8,-Math.sin(a)*.18,g)}for(const s of[-1,1])P('oct',GL(0xff3cac),.24,.24,.24,0,s*.48,0,g)},
 muta(g){const m=M(0xb8c85a);P('box',m,.6,.18,.76,0,-.12,0,g);P('box',m,.4,.2,.4,0,.1,.04,g);P('cyl',m,.09,.5,.09,0,.12,-.36,g).rotation.x=Math.PI/2;for(const s of[-1,1])P('box',m,.16,.24,.86,s*.36,-.2,0,g);P('box',GL(0xd8ff3c),.04,.05,.8,0,.24,0,g)},
 caldaia(g){P('cyl',M(0xb8502a),.66,.7,.66,0,-.06,0,g);P('sph',M(0xb8502a),.66,.4,.66,0,.3,0,g);for(const y of[-.28,.12])P('cyl',MS(0xe8b060),.7,.07,.7,0,y,0,g);P('cyl',GL(0xffffff),.22,.05,.22,0,-.06,-.34,g).rotation.x=Math.PI/2;P('box',MS(0x140808),.03,.1,.03,0,-.03,-.38,g);P('cyl',MS(0x8b93a1),.12,.24,.12,0,.54,0,g)},
 magma(g){for(let i=0;i<8;i++){const a=i*.785;P('box',MS(0x2b2f36),.3,.1,.22,0,Math.sin(a)*.36,Math.cos(a)*.42,g).rotation.x=-a+Math.PI/2}P('cyl',GL(0xff6a00),.5,.24,.5,0,0,0,g).rotation.z=Math.PI/2;P('cyl',MS(0x4a3a3a),.24,.32,.24,0,0,0,g).rotation.z=Math.PI/2},
 ossidiana(g){const a=P('oct',M(0x2a2438),.56,1,.4,0,0,0,g);a.rotation.z=.25;const b=P('oct',M(0x4a3f68),.3,.56,.3,.3,-.2,.06,g);b.rotation.z=-.4;P('box',GL(0xff6a00),.05,.6,.42,-.04,0,0,g).rotation.z=.4;P('box',GL(0x9ff3ff),.04,.4,.42,.1,.1,0,g).rotation.z=-.2},
 fenice(g){P('sph',M(0xc0502a),.66,.86,.66,0,0,0,g);for(let i=0;i<6;i++){const a=i*1.047,c=P('box',GL(i%2?0xffd070:0xff6a00),.06,.34,.06,Math.cos(a)*.31,.02+(i%2)*.1,Math.sin(a)*.31,g);c.rotation.z=(i%2?1:-1)*.5}for(let i=0;i<5;i++){const a=i*1.257;P('cone',GL(0xffb347),.14,.34,.14,Math.cos(a)*.3,-.36,Math.sin(a)*.3,g)}},
 zanna(g){P('cyl6',MS(0x3a3348),.44,.2,.44,0,.4,0,g);const a=P('cone',M(0xe8d8b8),.42,.62,.42,.02,.06,0,g);a.rotation.x=Math.PI;const b=P('cone',GL(0xfff0d0),.2,.4,.2,.05,-.32,-.05,g);b.rotation.set(Math.PI,0,.15);P('tor',GL(0xff6a00),.44,.44,.8,0,.28,0,g).rotation.x=Math.PI/2},
 marea(g){for(let i=0;i<3;i++){const t=P('tor',i===1?GL(0x6ae0c0):M(0x1a4a5a),.9-i*.22,.9-i*.22,1.6,0,-.18+i*.12,0,g);t.rotation.x=Math.PI/2-.2*i}P('sph',GL(0xd8fff0),.32,.32,.32,.1,.34,0,g);P('sph',M(0x1a2a3a),.28,.3,.34,.2,.38,-.05,g)},
 debito(g){const p=P('box',M(0xf4e8d0),.62,.84,.05,0,0,0,g);p.rotation.z=.12;for(let i=0;i<4;i++)P('box',MS(0x3a2a4a),.4-(i%2)*.12,.05,.07,-.02-(i%2)*.05,.24-i*.13,0,g).rotation.z=.12;P('cyl6',GL(0xb08aff),.26,.08,.26,.14,-.28,0,g).rotation.x=Math.PI/2},
 buio(g){P('box',MS(0x2a2438),.6,.9,.2,0,0,0,g);P('box',MS(0x4a3f68),.34,.52,.12,0,0,-.1,g);const l=P('box',GL(0x9a8cff),.2,.24,.16,0,-.1,-.17,g);l.rotation.x=.3;for(const s of[-1,1])P('cyl',MS(0x8b93a1),.08,.24,.08,0,s*.38,0,g).rotation.x=Math.PI/2},
 rosario(g){for(let i=0;i<9;i++){const a=i/9*Math.PI*2;P('oct',i%3?M(0x8ad0c0):GL(0xd8fff0),.16,.2,.16,Math.cos(a)*.36,.12+Math.sin(a)*.32,0,g)}P('oct',GL(0xffffff),.16,.44,.12,0,-.4,0,g);P('oct',GL(0xffffff),.36,.14,.12,0,-.36,0,g)},
 travaso(g){P('cone',GL(0xffc8a8),.46,.62,.46,0,.24,0,g);P('sph',GL(0xffc8a8),.48,.46,.48,0,-.1,0,g);P('oct',GL(0xffffff),.16,.34,.16,-.07,-.04,-.18,g);for(const p of[[.34,-.34,.2],[-.32,-.38,.15]])P('sph',GL(0xff7a5a),p[2],p[2],p[2],p[0],p[1],0,g)},
});
