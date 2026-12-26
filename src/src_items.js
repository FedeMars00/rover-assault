//@@DATA
/* ROGUELITE, tappa 2: altri oggetti (stesso formato di RGI). a:N = oggetto ATTIVO, si ricarica distruggendo N nemici (se ne porta uno solo);
   f:'p' = oggetto del patto oscuro (peso 0: si trova solo li'), mh = quota di vita massima che costa */
Object.assign(RGI,{
 eco:{f:'c',col:0xa8c8ff,w:1,p:190,n:['Ombra gemella','Twin Shadow'],d:['Un’ombra ti specchia dall’altro lato della strada e spara con te.','A shadow mirrors you across the road and fires along.'],q:['Saluta quando non guardi.','It waves when you look away.'],
  ic:'<path d="M12 3v18" stroke-dasharray="2 3"/><rect x="3" y="9" width="6" height="7"/><rect x="15" y="9" width="6" height="7"/><path d="M6 9V5M18 9V5"/>'},
 calamita:{f:'b',col:0x7fd0c8,w:1,p:180,n:['Calamita ubriaca','Tipsy Magnet'],d:['Ogni cambio di corsia attira due nemici e li fa sbattere tra loro.','Every lane change yanks two enemies together until they crash.'],q:['Combina incontri. Tutti disastrosi.','A matchmaker. Every date is a disaster.'],
  ic:'<path d="M5 4v8a7 7 0 0 0 14 0V4h-4v8a3 3 0 0 1-6 0V4zM5 8h4M15 8h4"/>'},
 rampino:{f:'r',col:0xffb000,w:1,p:170,n:['Rampino gravitazionale','Gravity Hook'],d:['I nemici vengono trascinati davanti alla tua canna.','Enemies get dragged in front of your barrel.'],q:['Fa tutto lui. Tu mira.','It does the work. You aim.'],
  ic:'<path d="M12 3v11M12 14a4 4 0 1 1-4 4M8 18l-2-2M8 18l2-2"/><circle cx="12" cy="4" r="1.500"/>'},
 specchio:{f:'c',col:0xdff6ff,w:1,p:190,n:['Specchio di luna','Moon Mirror'],d:['Ogni colpo che eviti per un pelo torna al mittente.','Every shot you barely dodge goes back to its sender.'],q:['Riflette. A volte troppo.','It reflects. Sometimes too much.'],
  ic:'<ellipse cx="12" cy="9" rx="6" ry="6.500"/><path d="M12 15.500V21M9 21h6M9.500 7.500l2-2.500"/>'},
 lumaca:{f:'b',col:0x9ad86a,w:1,p:170,n:['Lumaca spaziale','Space Snail'],d:['Se tieni la corsia, nemici e colpi vicini diventano lentissimi.','Hold your lane and nearby enemies and shots turn painfully slow.'],q:['Non ha fretta. Nemmeno gli altri.','In no hurry. Now nobody is.'],
  ic:'<circle cx="10" cy="12" r="5.500"/><path d="M10 12a2 2 0 1 1 2 2M3 19h15c2 0 3-2 3-5v-4M21 10l1-3M19.500 10l-.5-3"/>'},
 girasole:{f:'b',col:0xffd23a,w:1,p:180,n:['Girasole carnivoro','Hungry Sunflower'],d:['Se tieni la corsia un secondo e mezzo, azzanna il nemico più vicino.','Hold your lane for a second and a half and it chomps the nearest enemy.'],q:['Segue il sole. E la carne.','Follows the sun. And meat.'],
  ic:'<circle cx="12" cy="9" r="3"/><path d="M12 2v2M12 14v2M5 9h2M17 9h2M7 4l1.500 1.500M17 4l-1.500 1.500M7 14l1.500-1.500M17 14l-1.500-1.500M12 16v6M12 20c2 0 4-1 4-3"/>'},
 tamburo:{f:'b',col:0xff9a2f,w:1,p:180,n:['Tamburo di latta','Tin Drum'],d:['Ogni 24 colpi a segno un’onda sonora respinge chi è vicino.','Every 24 hits a shockwave shoves back anyone close.'],q:['Batte il quattro. Forte.','Keeps the beat. Loudly.'],
  ic:'<ellipse cx="12" cy="8" rx="8" ry="3"/><path d="M4 8v8c0 1.700 3.600 3 8 3s8-1.300 8-3V8M7 11l3 7M17 11l-3 7"/>'},
 bussola:{f:'r',col:0xc07a3c,w:1,p:170,n:['Bussola rotta','Broken Compass'],d:['I colpi che mancano tornano indietro: cercano un nemico e fanno il doppio.','Shots that miss come back, seek an enemy and deal double.'],q:['Indica sempre la stessa stella.','It always points at the same star.'],
  ic:'<circle cx="12" cy="12" r="8.500"/><path d="M15.500 8.500 13 13l-4.500 2.500L11 11z"/>'},
 ombrello:{f:'b',col:0xff7ac0,w:1,p:160,n:['Ombrello da cocktail','Cocktail Umbrella'],d:['Ti ripara da un attacco segnato in rosso a terra. Si riapre ogni 10 nemici distrutti.','Shields you from one attack marked in red on the ground. Reopens every 10 kills.'],q:['Zarko ne cerca uno uguale.','Zarko is missing one just like it.'],
  ic:'<path d="M3 12a9 9 0 0 1 18 0zM12 12v7a2.500 2.500 0 0 0 5 0M12 3v1"/>'},
 orologio:{f:'r',col:0x8a4f28,w:1,p:200,n:['Orologio a cucù','Cuckoo Clock'],d:['Se eviti un colpo o un nemico per un pelo, il cucù rallenta tutto per 2 secondi.','Barely dodge a shot or an enemy and the cuckoo slows everything for 2 seconds.'],q:['In ritardo di sei secoli.','Six centuries late.'],
  ic:'<path d="M5 10 12 4l7 6v8H5z"/><circle cx="12" cy="12.500" r="3"/><path d="M12 11v1.500l1 1M9 18v3M15 18v3"/>'},
 satellite:{f:'r',col:0xb8c0c8,w:1,p:200,n:['Satellite caduto','Fallen Satellite'],d:['Colpisci lo stesso nemico per più di un secondo: un raggio dal cielo lo centra.','Keep hitting the same enemy for over a second and a beam from the sky strikes it.'],q:['Trasmette ancora verso casa.','Still transmitting home.'],
  ic:'<rect x="9" y="9" width="6" height="6"/><path d="M9 12H2v-3h7M15 12h7V9h-7M12 15v3M9 21a3 3 0 0 1 6 0"/>'},
 stella:{f:'c',col:0xfff07a,w:1,p:190,n:['Stella cadente','Falling Star'],d:['Ogni 18 nemici distrutti piovono cinque stelle.','Every 18 kills five stars rain down.'],q:['Il desiderio era un altro.','That wasn’t the wish.'],
  ic:'<path d="m14 3 1.800 4.200 4.200.4-3.200 2.900 1 4.500-3.800-2.400L10 15l1-4.500-3.200-2.900 4.400-.4zM9 15l-6 6M6 12l-3 3M12 18l-3 3"/>'},
 candela:{f:'c',col:0xffb347,w:1,p:170,n:['Candela votiva','Votive Candle'],d:['Sotto metà vita spari anche fiammelle che inseguono.','Below half health you also fire homing flames.'],q:['Più è buio, più si vede.','The darker it gets, the brighter it burns.'],
  ic:'<path d="M12 2c2 2.500 2.500 3.500 2.500 4.800a2.500 2.500 0 0 1-5 0C9.500 5.500 10 4.500 12 2z"/><path d="M8.500 12h7v9h-7zM12 9.500V12M6 21h12"/>'},
 bilancia:{f:'c',col:0xe8b060,w:1,p:190,n:['Bilancia celeste','Celestial Scales'],d:['A sinistra i tuoi colpi gelano, a destra bruciano.','On the left your hits freeze, on the right they burn.'],q:['Al centro, giudica.','In the middle, it judges.'],
  ic:'<path d="M12 3v17M7 21h10M4 7h16M4 7l-2.500 6h5zM20 7l-2.500 6h5z"/>'},
 anello:{f:'c',col:0xffe0a0,w:1,p:200,n:['Anello di Saturno','Saturn Ring'],d:['Attraversa tutta la strada in fretta: un anello cancella i colpi e taglia i nemici.','Cross the whole road quickly: a ring erases shots and slices enemies.'],q:['Arriva da un altro universo. Lì se n’è accorto qualcuno.','From another universe. Someone there has noticed.'],
  ic:'<circle cx="12" cy="12" r="4.500"/><path d="M8 9C4 9.500 1.500 11 2 12.800c.6 2 5.500 2.200 11 .7s9.500-4 9-6c-.4-1.500-3-2-6.300-1.700"/>'},
 cactus:{f:'b',col:0x3aa05c,w:1,p:160,n:['Cactus da compagnia','Pet Cactus'],d:['Chi ti passa accanto si punge. Tanto.','Anyone passing beside you gets pricked. Badly.'],q:['Si chiama Bernardo. Zarko dice che morde solo i concorrenti.','His name is Bernard. Zarko says he only bites competitors.'],
  ic:'<path d="M9.500 21V6a2.500 2.500 0 0 1 5 0v15M9.500 14H7a2 2 0 0 1-2-2v-2M14.500 12H17a2 2 0 0 0 2-2V8M7 21h10"/>'},
 yoyo:{f:'b',col:0xff3cac,w:1,p:180,n:['Yo-yo al plasma','Plasma Yo-yo'],d:['Mentre spari un yo-yo va e torna, tagliando tutto.','While you fire a yo-yo flies out and back, slicing through.'],q:['Trucco preferito: la decapitazione.','Favorite trick: around the neck.'],
  ic:'<circle cx="12" cy="15" r="6"/><circle cx="12" cy="15" r="1.800"/><path d="M12 9V2M10 2h4"/>'},
 trombetta:{f:'b',col:0xffee55,w:1,p:170,n:['Trombetta da stadio','Stadium Horn'],d:['Ogni nemico grosso distrutto impedisce agli altri di sparare per 3 secondi.','Each big enemy destroyed stops the others from firing for 3 seconds.'],q:['Gol.','Goal.'],
  ic:'<path d="M4 10v4h4l9 5V5l-9 5zM20 9v6M8 14v5h3"/>'},
 fungo:{f:'b',col:0xb08aff,w:1,p:180,n:['Fungo luminoso','Glowing Mushroom'],d:['I nemici distrutti lasciano una nube che ferisce e rallenta.','Destroyed enemies leave a cloud that hurts and slows.'],q:['Non è commestibile. Abbiamo provato.','Not edible. We checked.'],
  ic:'<path d="M3 12a9 8 0 0 1 18 0zM9.500 12v7a2.500 2.500 0 0 0 5 0v-7"/><path d="M8 8.500h.1M13 7h.1M16.500 9.500h.1"/>'},
 scatola:{f:'r',col:0xff7a2a,w:1,p:180,n:['Scatola nera','Black Box'],d:['Registra i danni che subisci. Ogni 20 PV persi lancia dodici missili.','Records the damage you take. Every 20 HP lost it launches twelve missiles.'],q:['Di un rover caduto. Ultima nota: «che bella luce».','From a fallen rover. Last entry: “what a lovely light.”'],
  ic:'<path d="M3 8h18v11H3zM7 8V5h10v3M3 13h18"/><circle cx="8" cy="16" r="1"/>'},
 dado:{f:'b',col:0xffffff,w:1,p:170,n:['Dado a sette facce','Seven-sided Die'],d:['Ogni 12 nemici distrutti senza farti colpire il dado gira. Quasi sempre fa del bene.','Every 12 kills without getting hit, the die rolls. Almost always something good.'],q:['La settima faccia ride.','The seventh side is laughing.'],
  ic:'<path d="M12 2.500 20.500 7.500v9L12 21.500 3.500 16.500v-9z"/><path d="M12 12v9.500M12 12 3.500 7.500M12 12l8.500-4.500"/><path d="M8 14h.1M16 14h.1M12 7h.1"/>'},
 ingranaggio:{f:'r',col:0x9aa6b2,w:1,p:190,n:['Ingranaggio impazzito','Mad Gear'],d:['Più a lungo tieni premuto, più spari in fretta. Se lasci, si ferma.','The longer you hold, the faster you fire. Let go and it stops.'],q:['Manca il freno. Di serie.','No brake. That’s stock.'],
  ic:'<circle cx="12" cy="12" r="3"/><path d="M12 2.500v4M12 17.500v4M2.500 12h4M17.500 12h4M5.300 5.300l2.800 2.800M15.900 15.900l2.800 2.800M18.700 5.300l-2.800 2.800M8.100 15.900l-2.800 2.800"/><circle cx="12" cy="12" r="6.500"/>'},
 lente:{f:'c',col:0x8ab8ff,w:1,p:180,n:['Lente gravitazionale','Gravity Lens'],d:['I tuoi colpi curvano verso i nemici.','Your shots bend toward enemies.'],q:['Lo spazio è storto. Approfittane.','Space is bent. Take advantage.'],
  ic:'<circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 6 6M7 12c1.500-4 4-5 7-3.500"/>'},
 doppiofondo:{f:'r',col:0xd9a441,w:1,p:150,n:['Cassa a doppio fondo','False-bottom Crate'],d:['Ogni cassa rotta lancia schegge ai nemici e ti ripara il 2%.','Every broken crate showers enemies with shards and repairs you 2%.'],q:['Contiene un’altra cassa.','Contains another crate.'],
  ic:'<path d="M3 7h18v13H3zM3 11h18M3 15.500h18M9 7V4h6v3"/>'},
 campana:{f:'c',col:0xe8c060,w:1,p:180,n:['Campana del silenzio','Bell of Silence'],d:['All’inizio di ogni ondata e di ogni boss un rintocco stordisce tutti.','At the start of every wave and boss a toll stuns everyone.'],q:['Suona per loro.','It tolls for them.'],
  ic:'<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21.500h4M12 5V2.500"/>'},
 piuma:{f:'c',col:0xf4f0ff,w:.9,p:190,n:['Piuma d’angelo','Angel Feather'],d:['Il primo colpo di ogni coppia di tappe non ti fa niente.','The first hit in every two stages does nothing to you.'],q:['Di quale angelo, meglio non saperlo.','Which angel? Better not to ask.'],
  ic:'<path d="M20 4C12 4 6 9 5.500 18.500M20 4c.5 7-4 12-12 12M4 21l1.500-2.500M10 11l5-.5M8.500 14l4 0"/>'},
 seme:{f:'c',col:0x7dffb0,w:.9,p:200,n:['Seme di stella','Star Seed'],d:['Sboccia ogni 10 secondi senza farti colpire: ti ripara e investe i nemici.','Blooms every 10 seconds you avoid damage: repairs you and blasts enemies.'],q:['Cresce solo con chi sta attento.','It only grows for the careful.'],
  ic:'<path d="M12 21v-8M12 13c-5 0-7-3-7-8 5 0 7 3 7 8zM12 15c4 0 6-2.500 6-6.500-4 0-6 2.500-6 6.500z"/><path d="M8 21h8"/>'},
 /* attivi */
 pulsante:{a:30,f:'b',col:0xff9a2f,w:.8,p:230,n:['Pulsante da non premere','Do-not-press Button'],d:['Fa esplodere tutto quello che vedi.','Blows up everything in sight.'],q:['L’hai premuto, vero?','You pressed it, didn’t you?'],
  ic:'<path d="M4 17h16v4H4zM7 17v-4a5 4 0 0 1 10 0v4M12 2v3M5 4l2 2.500M19 4l-2 2.500"/>'},
 clessidra:{a:24,f:'c',col:0xffe0a0,w:.8,p:220,n:['Clessidra stellare','Stellar Hourglass'],d:['Per 5 secondi nemici e colpi quasi si fermano.','For 5 seconds enemies and shots nearly stop.'],q:['La sabbia è di un’altra spiaggia.','The sand is from another beach.'],
  ic:'<path d="M6 3h12M6 21h12M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9s10 4 10 9"/>'},
 cannone:{a:28,f:'r',col:0x37e0ff,w:.8,p:240,n:['Cannone orbitale','Orbital Cannon'],d:['Per 3 secondi un raggio dal cielo brucia la tua corsia.','For 3 seconds a sky beam scorches your lane.'],q:['Chiama tu, paga lui.','You call, it pays.'],
  ic:'<path d="M8 3h8l-1.500 5h-5zM12 8v9M7 21h10M9 17l-3 4M15 17l3 4M10 11v4M14 11v4"/>'},
 borraccia:{a:36,f:'c',col:0x7dffb0,w:.7,p:230,n:['Borraccia lunare','Lunar Flask'],d:['Ripara il 22% della vita.','Repairs 22% of your health.'],q:['Sa di metallo e di domenica.','Tastes of metal and Sundays.'],
  ic:'<path d="M9 3h6v4l2.500 3v9a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-9L9 7zM9.500 14.500h5M12 12v5"/>'},
 scatolone:{a:26,f:'b',col:0xc07a3c,w:.8,p:210,n:['Scatolone di cartone','Cardboard Box'],d:['Ti nascondi: per 4 secondi niente può colpirti.','You hide: for 4 seconds nothing can hit you.'],q:['Tattica militare avanzata.','Advanced military tactics.'],
  ic:'<path d="M3 9h18v12H3zM3 9l3-5h5v5M21 9l-3-5h-5v5M9 14h6"/>'},
 fischietto:{a:20,f:'b',col:0xffffff,w:.8,p:200,n:['Fischietto per papere','Duck Whistle'],d:['Arriva uno stormo di paperelle.','Summons a flock of rubber ducks.'],q:['Loro sentono. Loro vengono.','They hear. They come.'],
  ic:'<path d="M3 10h9l3-3h5v4h-3a6 6 0 1 1-11 3z"/><circle cx="10.500" cy="14" r="1.800"/><path d="M9 5l-1-2M12 4.500V2"/>'},
 leva:{a:18,f:'r',col:0xc6a8ff,w:.8,p:210,n:['Leva della gravità','Gravity Lever'],d:['Scaglia indietro i nemici e cancella i loro colpi.','Hurls enemies back and wipes their shots.'],q:['Su è un’opinione.','Up is an opinion.'],
  ic:'<path d="M5 20h14v-4H5zM12 16 16.500 5"/><circle cx="17" cy="4.500" r="2"/><path d="M3 12V5M1 7l2-2 2 2"/>'},
 jukebox:{a:26,f:'b',col:0xff6ec7,w:.8,p:230,n:['Jukebox alieno','Alien Jukebox'],d:['Per 6 secondi spari a velocità doppia.','For 6 seconds you fire twice as fast.'],q:['Un solo pezzo. Un gran pezzo. Di un altro universo.','One song only. Great song. From another universe.'],
  ic:'<path d="M5 21V10a7 7 0 0 1 14 0v11zM8.500 10a3.500 3.500 0 0 1 7 0zM9 14h6M9 17.500h6"/>'},
 /* patto oscuro */
 corona:{f:'p',mh:.25,col:0xc9a0ff,w:0,p:0,n:['Corona spezzata','Shattered Crown'],d:['La tua arma spara quasi il doppio più in fretta. Sempre.','Your weapon fires almost twice as fast. Always.'],q:['L’ultimo che l’ha portata aveva fretta.','The last one to wear it was in a hurry.'],
  ic:'<path d="M3 18V7l5 4 4-7 4 7 5-4v11zM3 21h18M12 11l-1.500 3h3L12 17"/>'},
 occhio:{f:'p',mh:.25,col:0xb08aff,w:0,p:0,n:['Occhio del vuoto','Eye of the Void'],d:['I nemici arrivano con metà della vita, i boss con tre quarti.','Enemies arrive with half their health, bosses with three quarters.'],q:['Li ha guardati prima lui.','It saw them first.'],
  ic:'<path d="M2 12c4-7 16-7 20 0-4 7-16 7-20 0z"/><path d="M12 8.500c1.500 2 1.500 5 0 7-1.500-2-1.500-5 0-7z"/>'},
 catena:{f:'p',mh:.2,col:0x9a8cff,w:0,p:0,n:['Catena del sole nero','Black Sun Chain'],d:['Ogni nemico distrutto rinasce come spettro e ne insegue un altro.','Every enemy destroyed rises as a ghost and hunts another.'],q:['Nessuno se ne va davvero.','No one ever really leaves.'],
  ic:'<rect x="3" y="8" width="8" height="5" rx="2.500"/><rect x="13" y="11" width="8" height="5" rx="2.500"/><path d="M9 11.500l6 2M12 3v2M12 19v2"/>'},
 cuorenero:{f:'p',mh:.25,col:0xd070d8,w:0,p:0,n:['Cuore nero','Black Heart'],d:['Ogni 6 nemici distrutti recuperi il 4% della vita.','Every 6 kills you recover 4% health.'],q:['Era di un rover come te. Batte. Non per te.','It belonged to a rover like you. It beats. Not for you.'],
  ic:'<path d="M12 21C5 16 3 12 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 12 19 16 12 21z" fill="currentColor"/>'},
 falce:{f:'p',mh:.2,col:0xe0d0ff,w:0,p:0,n:['Falce del debitore','Debtor’s Scythe'],d:['I nemici sotto il 40% della vita muoiono all’istante. I boss sotto il 10%.','Enemies below 40% health die instantly. Bosses below 10%.'],q:['Il conto, prego.','The bill, please.'],
  ic:'<path d="M7 21 14 4M14 4c5-1 8 2 8 7-2-3-5-4-9.500-3.500M9 12l4 1.500"/>'},
});
RGC.push(
 {a:'rampino',b:'nocciolo',n:['Mucchio selvaggio','Wild Bunch'],d:['ogni esplosione risucchia prima chi è vicino','each explosion first sucks in anyone nearby']},
 {a:'eco',b:'prisma',n:['Doppio arcobaleno','Double Rainbow'],d:['anche l’ombra spara i raggi laterali','the shadow fires side beams too']},
 {a:'orologio',b:'satellite',n:['Ora legale','Daylight Saving'],d:['a ogni cucù il satellite colpisce tre volte','every cuckoo the satellite strikes three times']},
 {a:'calamita',b:'rampino',n:['Scontro frontale','Head-on Crash'],d:['quando sbattono, i nemici esplodono','enemies explode when they crash']},
 {a:'fungo',b:'brace',n:['Spore roventi','Scorching Spores'],d:['le nubi incendiano','clouds set enemies on fire']},
 {a:'cactus',b:'tamburo',n:['Concerto di spine','Spine Concerto'],d:['ogni rullata lancia spine tutt’attorno','every drum roll shoots spines all around']},
 {a:'girasole',b:'rugiada',n:['Concime','Fertilizer'],d:['ogni morso ti ripara un po’','every bite repairs you a little']},
 {a:'yoyo',b:'lacrima',n:['Yo-yo di ghiaccio','Ice Yo-yo'],d:['lancia due yo-yo','throws two yo-yos']},
 {a:'ingranaggio',b:'paperella',n:['Catena di montaggio','Assembly Line'],d:['a pieno regime le paperelle raddoppiano','at full speed the ducks double']},
 {a:'stella',b:'campana',n:['Notte di San Lorenzo','Meteor Night'],d:['ogni rintocco fa cadere le stelle','every toll brings down the stars']},
 /* 24 dicembre 2026: ogni oggetto, anche attivo o del patto, ha almeno una combinazione */
 {a:'brace',b:'candela',n:['Falò','Bonfire'],d:['la candela lancia fiammelle anche a vita alta','the candle fires flames even at high health']},
 {a:'sterzata',b:'bilancia',n:['Ago della bilancia','Tipping Point'],d:['le onde gelano e bruciano insieme','the waves freeze and burn at once']},
 {a:'sterzata',b:'bussola',n:['Rosa dei venti','Wind Rose'],d:['le onde tornano indietro','the waves come back']},
 {a:'custodi',b:'anello',n:['Sistema solare','Solar System'],d:['le luci diventano quattro','two more lights join in']},
 {a:'custodi',b:'specchio',n:['Fuoco di risposta','Return Fire'],d:['le luci rimandano indietro i colpi che fermano','the lights send back the shots they stop']},
 {a:'cartello',b:'scatola',n:['Te l’avevo detto','Told You So'],d:['la raffica parte anche se un colpo ti sfiora','the burst also fires when a shot grazes you']},
 {a:'dado',b:'doppiofondo',n:['Dado truccato','Loaded Die'],d:['ogni cassa rotta lancia il dado','every broken crate rolls the die']},
 {a:'lente',b:'prisma',n:['Luce curva','Bent Light'],d:['i raggi laterali curvano verso i nemici','the side beams bend toward enemies']},
 {a:'piuma',b:'campana',n:['Messaggero celeste','Heavenly Herald'],d:['ogni rintocco ti ridà la piuma','every toll gives you the feather back']},
 {a:'seme',b:'rugiada',n:['Giardino pensile','Hanging Garden'],d:['le cure in eccesso diventano scudo','excess healing becomes a shield']},
 {a:'ombrello',b:'paperella',n:['Giorno di pioggia','Rainy Day'],d:['ogni attacco parato fa piovere quattro paperelle','every blocked attack rains four ducks']},
 {a:'lumaca',b:'fungo',n:['Sottobosco','Undergrowth'],d:['se tieni la corsia spuntano nubi davanti a te','hold your lane and clouds sprout ahead of you']},
 {a:'trombetta',b:'tamburo',n:['Curva sud','The Ultras'],d:['ogni rullata impedisce ai nemici di sparare','every drum roll stops enemies from firing']},
 {a:'pulsante',b:'cartello',n:['Nessuno legge','Nobody Reads'],d:['ogni raffica del cartello ricarica metà del pulsante','every burst from the sign recharges half the button']},
 {a:'clessidra',b:'orologio',n:['Fuso orario','Jet Lag'],d:['ogni cucù ricarica un quarto della clessidra','every cuckoo recharges a quarter of the hourglass']},
 {a:'cannone',b:'satellite',n:['Linea diretta','Direct Line'],d:['durante il raggio il satellite colpisce senza sosta','the satellite strikes nonstop while the beam burns']},
 {a:'borraccia',b:'girasole',n:['Annaffiatoio','Watering Can'],d:['dopo un sorso il girasole azzanna sei volte di fila','after a sip the sunflower chomps six times in a row']},
 {a:'scatolone',b:'scatola',n:['Scatole cinesi','Nesting Boxes'],d:['mentre sei nascosto partono missili','missiles fly out while you hide']},
 {a:'fischietto',b:'paperella',n:['Papera regina','Queen Duck'],d:['in testa allo stormo arriva una papera gigante','a giant duck leads the flock']},
 {a:'leva',b:'rampino',n:['Fionda','Slingshot'],d:['i nemici scagliati si allineano davanti a te','hurled enemies line up in front of you']},
 {a:'jukebox',b:'tamburo',n:['Assolo','Drum Solo'],d:['con la musica il tamburo batte ogni 8 colpi','with the music on, the drum rolls every 8 hits']},
 {a:'corona',b:'silenzio',n:['Re muto','Silent King'],d:['il colpo si carica in un secondo','the shot charges in one second']},
 {a:'occhio',b:'satellite',n:['Occhio nel cielo','Eye in the Sky'],d:['il raggio dimezza la vita di chi colpisce','the beam halves its target’s health']},
 {a:'catena',b:'eco',n:['Corte delle ombre','Court of Shadows'],d:['l’ombra lancia spettri','the shadow fires ghosts']},
 {a:'cuorenero',b:'brace',n:['Cuore ardente','Burning Heart'],d:['i nemici distrutti in fiamme valgono doppio','enemies destroyed while burning count double']},
 {a:'falce',b:'seme',n:['Mietitura','Harvest'],d:['ogni nemico falciato fa crescere il seme','every enemy reaped makes the seed grow']},
);
Object.assign(RGP,{
 sfida:{col:0xff9a2f,n:['Sfida a tempo','Timed Challenge'],d:['Distruggi abbastanza nemici in tempo e vinci un oggetto.','Destroy enough enemies in time and win an item.'],
  ic:'<circle cx="12" cy="13" r="7.500"/><path d="M12 9v4l3 2M10 2.500h4M12 2.500v3"/>'},
 patto:{col:0x9a6cff,n:['Patto oscuro','Dark Pact'],d:['Un potere enorme in cambio di vita massima.','Enormous power in exchange for maximum health.'],
  ic:'<path d="M12 2.500 21 19H3zM12 9v5M12 16.500v.1"/><path d="M6 22h12"/>'},
});
//@@CODE
/* ================= ROGUELITE, tappa 2: effetti degli oggetti nuovi, oggetti attivi, sfida, patto =================
 Punti d'aggancio (tutti chiamati da src_rogue.js o game.js): rxPlay (ogni passo), rxHit, rxKill, rxHurt, rxShield (colpo da annullare), rxRate (cadenza),
 rxWave (inizio ondata/boss), rxCharge (nemico distrutto, comunque), rxClear (mondo svuotato). Niente allocazioni nei cicli:
 nubi in un pool di 8, i colpi speciali passano da addShot. */
const RX={hk:0,mg:{a:null,b:null,t:0},ar:0,arN:0,rec:0,grow:0,bite:0,sling:0,cl:[],hz:0,sf:null,ac:null,box:null,ghost:null,yo:0,rev:0,still:0,slowT:0,rateT:0,beamT:0,beamK:0,drum:0,kills:0,souls:0,bh:0,wave:'',feather:1,acV:-1,acId:''};
for(let i=0;i<8;i++)RX.cl.push({t:0,x:0,z:0,k:0});
const rxAct=()=>run&&run.ac&&RGI[run.ac.id]?run.ac:null;
function rxReset(){plReset();rsReset();RX.rev=0;RX.still=0;RX.drum=0;RX.kills=0;RX.grow=0;RX.rec=0;RX.bite=0;RX.wave='';RX.yo=0;rxClear()}
function rxClear(){plClear();for(const c of RX.cl)c.t=0;RX.mg.t=0;RX.mg.a=RX.mg.b=null;RX.ar=0;RX.sling=0;RX.hk=0;if(RX.sw)RX.sw.visible=false;RX.sf=null;RX.slowT=0;RX.rateT=0;RX.beamT=0;if(RX.box)RX.box.visible=false;if(RX.ghost)RX.ghost.visible=false}
/* cadenza dell'arma */
function rxRate(){let k=SV.worn==='rottame'?.92:1;if(RG.n){if(rgHas('ingranaggio'))k*=1+.6*Math.min(1,RX.rev/4);if(rgHas('corona'))k*=1.8}if(RX.rateT>0)k*=2;return k}
/* giardino pensile: la cura che non serve diventa scudo (al massimo 30) */
const rxOver=v=>{if(v>0&&rgCombo('seme','rugiada')&&shield<30){shield=Math.min(30,shield+v);SND.shieldUp()}};
const rxHeal=(k,snd)=>{const m=maxHP(),g=Math.min(m-hp,m*k);if(!dying)rxOver(m*k-g);if(g<=0||dying)return;hp+=g;dmgNum(R.x,1.6,0,'+'+Math.max(1,Math.round(g))+' '+$t('PV','HP'),0x7dffb0,'st');fx.ring(R.x,.05,0,0x7dffb0,1.9,.4);if(snd!==0)SND.feed()};
const rxFill=k=>{const a=rxAct();if(a){a.c=Math.min(RGI[a.id].a,a.c+Math.ceil(RGI[a.id].a*k));rxBtn()}};
/* sposta un nemico verso un punto (k = quota della distanza) */
const rxDrag=(e,x,z,k)=>{const d=(x-e.x)*k;e.x+=d;e.bx+=d;e.z+=(z-e.z)*k};
function rxBack(x,z){fx.flash(x,.9,z,0xffffff,1.8,.16);fx.ring(R.x,.8,-.7,0xdff6ff,1.5,.3);rxHoming(rgNear(R.x,-6,null,34),x,z-.4,0,-24,50*rgU(),0xdff6ff,'@specchio')}
const rxOk=e=>!e.dead&&!e.inv&&!e.d.crate&&e.w>=.5;
function rxHoming(o,x,z,vx,vz,dmg,col,wid){return addShot('cs',col,x,.9,z,vx,vz,dmg,wid,{hom:1,tg:o||null,life:2,tr:9})}
function rxStars(n){for(let i=0;i<n;i++){let e=null,b=-1;for(const o of enemies)if(rxOk(o)&&o.z<-3&&o.z>-32){const v=Math.random();if(v>b){b=v;e=o}}const tx=e?e.x:rnd(-3,3),tz=e?e.z:rnd(-20,-8);
 addShot('cs',0xfff07a,tx+rnd(-1,1),9+i,tz-4,0,0,34*rgU(),'@stella',{fn:rxStar,tx,tz,o:e,dl:i*.13,life:4})}SND.rg('show')}
function rxStar(s,dt){if(s.o){if(s.o.dead)s.o=null;else{s.tx=s.o.x;s.tz=s.o.z}}if(s.dl>0){s.dl-=dt;s.y=12;return false}s.y-=dt*17;s.z+=(s.tz-s.z)*Math.min(1,dt*7);s.x+=(s.tx-s.x)*Math.min(1,dt*7);if(SV.fx)SG.add({x:s.x,y:s.y,z:s.z,vx:0,vy:1,vz:0,life:.3,s0:.16,s1:0,c:CC(0xfff07a),k:.9,scroll:0});
 if(s.y>.4)return false;fx.flash(s.x,.5,s.z,0xfff07a,2.6,.22);fx.ring(s.x,.06,s.z,0xffffff,1.9,.3);fx.spark(s.x,.5,s.z,0xfff07a,8,7);SND.boom(s.x,s.z,.4);if(rgHas('rosario'))plNode(s.x,s.z);for(const e of enemies)if(rxOk(e)&&Math.hypot(e.x-s.x,e.z-s.z)<1.8+e.d.r)hitE(e,s.dmg,s.wid);return true}
function rxYo(s,dt){s.kt+=dt;const u=s.kt/1.5;s.z=-1-15*Math.sin(Math.min(1,u)*Math.PI);s.x+=((R.x+s.off)-s.x)*Math.min(1,dt*3);s.m.rotation.y+=dt*16;s.hc-=dt;if(s.hc<=0){s.hc=.13;for(const e of enemies)if(rxOk(e)&&Math.hypot(e.x-s.x,e.z-s.z)<.75+e.d.r){hitE(e,s.dmg,s.wid);if(rgHas('lacrima'))e.slow=Math.max(e.slow||0,1.1);fx.spark(e.x,e.y+.4,e.z,0xff3cac,4,5)}}return u>=1}
function rxStrike(e){const x=e.x,z=e.z+S*.12;fx.marker(x,z,0x9ff3ff,1.7,.2);for(let i=0;i<2;i++)ZAP.bolt(x+rnd(-.4,.4),14,z,x,.2,z,0xbfeaff,{w:.24,life:.3,jag:.06,n:6});fx.flash(x,.8,z,0xffffff,3,.18);fx.ring(x,.06,z,0x9ff3ff,2.2,.35);SND.rg('lance');shake(.1);if(rgHas('occhio')&&!e.d.boss)hitE(e,e.hp*.5,'@satellite');for(const o of enemies)if(rxOk(o)&&Math.hypot(o.x-x,o.z-z)<1.7+o.d.r)hitE(o,48*rgU(),'@satellite')}
function rxTough(){let b=null,v=0;for(const e of enemies)if(rxOk(e)&&e.z<-3&&e.z>-34&&e.hp>v){v=e.hp;b=e}return b}
function rxPush(d,r){for(const e of enemies)if(rxOk(e)&&!e.d.boss&&e.z>-r&&e.z<2){e.z-=d;if(e.hold!=null&&e.hold>e.z)e.hold=Math.max(-24,e.hold-d*.4)}}
function rxCloud(x,z){let c=RX.cl[0];for(const q of RX.cl)if(q.t<c.t)c=q;c.t=3.4;c.x=x;c.z=z;c.k=0}

/* ogni passo di gioco: rx = passivi (solo se RG.n), rxActTick = attivo e sfida (sempre) */
function rxPlay(dt,firing,live,u){if(run.tf&&run.tf.length)rfPlay(dt,firing,live,u);const cd=RG.cd,x=R.x;
 /* colpi nemici: specchio, lumaca, cucu', sfiorata (cartello + scatola) */
 const grz=rgCombo('cartello','scatola')&&!(cd.graz>0);
 RX.still=Math.abs(R.vx)<1.2?Math.min(1,RX.still+dt*2.2):0;const lum=rgHas('lumaca')&&RX.still>.5;
 if(grz||lum||RX.slowT>0)for(let i=eshots.length-1;i>=0;i--){const q=eshots[i],dx=q.x-x;if(q.lob)continue;
  let k=0;if(RX.slowT>0)k=.72;if(lum&&q.z>-9&&Math.abs(dx)<3.2)k=Math.max(k,.62);if(k&&q.vz){q.x-=(q.vx||0)*dt*k;q.z-=q.vz*dt*k}
  if(grz&&q.z>-.8&&q.z<.8&&Math.abs(dx)>.6&&Math.abs(dx)<1.7){cd.graz=2.5;rgSign();break}}
 if(lum&&!(cd.lum>0)){cd.lum=.25;for(const e of enemies)if(rxOk(e)&&e.z>-18&&e.z<2&&Math.abs(e.x-x)<3.4){e.slow=Math.max(e.slow||0,.45);if(!e.d.boss)e.st=Math.max(e.st,0)+.2}if(live&&rgHas('fungo')&&!(cd.lf>0)){cd.lf=1.7;rxCloud(clamp(x+rnd(-1.6,1.6),-3.4,3.4),rnd(-11,-5))}}
 if(lum&&SV.fx&&Math.random()<dt*10){const a=rnd(0,6.28);SG.add({x:x+Math.cos(a)*2.4,y:.2,z:-2+Math.sin(a)*2.4,vx:0,vy:.3,vz:0,life:.6,s0:.09,s1:0,c:CC(0x9ad86a),k:.6,scroll:0})}
 if(RX.sling>0)RX.sling-=dt;if(rgHas('rampino')&&live){const pw=RX.sling>0?10:1.15;for(const e of enemies)if(rxOk(e)&&!e.d.boss&&e.type!=='torretta'&&e.z<-5&&e.z>-34){const d=clamp(x-e.x,-1,1)*Math.min(1,dt*pw);e.x+=d;e.bx+=d}}
 if(rgHas('calamita')){const M=RX.mg;if(M.t>0){const a=M.a,b=M.b;M.t-=dt;if(a.dead||b.dead){M.t=0;M.a=M.b=null}
   else{const bz=b.d.boss,mx=bz?b.x:(a.x+b.x)/2,mz=bz?b.z+b.d.r*.7:(a.z+b.z)/2,k=Math.min(1,dt/Math.max(dt,M.t));rxDrag(a,mx,mz,k);if(!bz)rxDrag(b,mx,mz,k);
    if(M.t<=0){fx.flash(mx,.7,mz,0xffffff,2.2,.16);fx.ring(mx,.06,mz,0x7fd0c8,2.6,.35);fx.spark(mx,.7,mz,0x7fd0c8,12,8);shake(.09);SND.rg('sign',mx);hitE(a,44*u,'@urto');hitE(b,44*u,'@urto');if(rgHas('rampino'))rgQueue(mx,.6,mz,0,1);M.a=M.b=null}}}
  else if(live&&GS.tn&&!(cd.cal>0)){let a=rgNear(x,-9,null,30),b=a&&rgNear(a.x,a.z,a,13);if(a&&b){if(a.d.boss){const t=a;a=b;b=t}if(!a.d.boss){cd.cal=1.6;M.a=a;M.b=b;M.t=.28;ZAP.bolt(a.x,a.y+.5,a.z,b.x,b.y+.5,b.z,0x7fd0c8,{w:.12,life:.28,jag:.16,n:9})}}}}
 if(rgHas('occhio'))for(const e of enemies)if(!e.oc&&!e.dead&&!e.d.crate&&e.w>=.5&&!e.inv){e.oc=1;e.hp*=e.d.boss?.75:.5}
 /* colpi propri: bussola e lente */
 const bus=rgHas('bussola'),len=rgHas('lente'),lp=len&&rgHas('prisma');if(bus||len)for(const s of shots){if(s.fn||s.mort||s.hom||!(WEAPONS[s.wid]||lp&&s.wid==='@prisma'))continue;
  if(bus&&!s.bk&&s.z<-33&&s.vz<0&&WEAPONS[s.wid]){s.bk=1;s.vz=-s.vz*.9;s.vx=(x-s.x)*.55;s.life=1.7;s.dmg*=2;s.bt=rgNear(clamp(s.x,-4,4),-20,null,26);if(s.hit)s.hit.clear();s.m.scale.setScalar(1.4);s.m.rotation.y+=Math.PI}
  if(s.bk){const b=s.bt;if(b&&!b.dead&&b.z>s.z){s.vx=damp(s.vx,clamp((b.x-s.x)*4,-14,14),8,dt);s.m.rotation.y=Math.atan2(s.vx,s.vz)+Math.PI}continue}
  if(len&&!s.pierce&&s.vz<0){let b=null,bd=3.4;for(const e of enemies){if(!rxOk(e)||e.z>s.z||e.z<s.z-14)continue;const d=Math.abs(e.x-s.x);if(d<bd){bd=d;b=e}}if(b){s.vx=damp(s.vx,clamp((b.x-s.x)*6,-18,18),11,dt);s.m.rotation.y=Math.atan2(s.vx,s.vz)+Math.PI}}}
 /* a tempo */
 if(live&&!dying){
  if(rgHas('girasole')&&!(cd.gir>0)&&(RX.bite>0||GS.hold>1.5)){const e=rgNear(x,-1,null,11);if(e){cd.gir=RX.bite>0?(RX.bite--,.28):2.6;fx.beam(x,1,-.4,e.z,0xffd23a,.3,.22);ZAP.bolt(x,1.2,-.3,e.x,e.y+.5,e.z,0x9ad86a,{w:.16,life:.3,jag:.12,n:8});fx.flash(e.x,e.y+.4,e.z,0xffd23a,2,.2);hitE(e,70*u,'@morso');SND.rg('bite');if(rgHas('rugiada'))rxHeal(.02,0)}}
  if(rgHas('orologio')&&GS.near&&!(cd.oro>0)){cd.oro=6;if(rgHas('ecogelo'))plEchoes(2);RX.slowT=Math.max(RX.slowT,2);for(const e of enemies)if(rxOk(e))e.slow=Math.max(e.slow||0,2);fx.ring(x,.06,-4,0xffe0a0,9,.7);SND.rg('cuckoo');if(rgCombo('clessidra','orologio'))rxFill(.25);if(rgHas('satellite'))cd.sat=0,RX.sat3=3}
  if(rgHas('satellite')&&!(cd.sat>0)&&(RX.sat3>0||RX.beamT>0)){const e=rxTough();if(e){if(RX.sat3>0){RX.sat3--;cd.sat=.35}else cd.sat=.4;rxStrike(e)}}
  if(rgHas('anello')){if(GS.cross&&!(cd.ane>0)){cd.ane=2;RX.ar=.6;RX.arN++;rxSweep(0xffe0a0,17);fx.ring(x,.5,0,0xffe0a0,3,.3);SND.rg('ward',x)}
   if(RX.ar>0){const r1=RX.ar+=dt*17;for(let i=eshots.length-1;i>=0;i--){const q=eshots[i];if(Math.hypot(q.x-x,q.z)<r1){fx.spark(q.x,q.y,q.z,0xffe0a0,3,3);put(q.k,q.m);eshots.splice(i,1)}}
    for(const e of enemies)if(rxOk(e)&&e.arN!==RX.arN&&Math.hypot(e.x-x,e.z)<r1+e.d.r){e.arN=RX.arN;fx.spark(e.x,e.y+.4,e.z,0xffe0a0,6,6);hitE(e,26*u,'@anello')}if(r1>14)RX.ar=0}}
  if(rgHas('seme')){const o=RX.grow;RX.grow=Math.min(10,o+dt);const g=RG.look.seme;if(g&&g.visible&&(o*4|0)!==(RX.grow*4|0))g.scale.setScalar((g.userData.bs||.26)*(.55+.11*RX.grow));if(RX.grow>=10&&enemies.some(e=>rxOk(e)&&e.z>-18)){RX.grow=0;rxBloom(u)}}
  if(rgHas('dado')&&GS.dk>=12&&enemies.length){GS.dk=0;rxDice(u)}
  if(rgHas('cactus')&&!(cd.cac>0))for(const e of enemies)if(rxOk(e)&&e.z>-1.8&&e.z<2&&Math.abs(e.x-x)<2.9){cd.cac=.12;hitE(e,70*u,'@spine');fx.spark(e.x,e.y+.3,e.z,0x9ad86a,8,6);SND.rg('bite');break}
  if(rgHas('candela')&&firing&&!(cd.can>0)&&(hp<maxHP()*.5||rgHas('brace'))){cd.can=hp<maxHP()*.5?.32:.62;rxHoming(rgNear(x,-4,null,34),x+rnd(-.4,.4),-.8,rnd(-6,6),-16,13*u,0xffb347,'@fiamma')}
  if(firing){RX.rev=Math.min(4,RX.rev+dt);
   if(rgHas('ingranaggio')&&rgHas('paperella')&&RX.rev>=4&&!(cd.pap2>0)){cd.pap2=2.2;rgDuck()}
   if(rgHas('yoyo')&&!(cd.yo>0)){cd.yo=2.1;for(let i=0;i<(rgHas('lacrima')?2:1);i++)addShot('yo',0xff3cac,x,.7,-1,0,0,17*u,'@yoyo',{fn:rxYo,kt:i*-.18,hc:0,off:rgHas('lacrima')?(i?.8:-.8):0,life:3})}
   if(rgHas('eco')&&rgHas('catena')&&!(cd.eco3>0)&&shots.length<120){cd.eco3=.9;rxHoming(rgNear(-x,-8,null,30),-x,-1,rnd(-4,4),-10,22*u,0x9a8cff,'@spettro')}
   if(rgHas('eco')&&!(cd.eco>0)){cd.eco=.26;addShot('b',0xa8c8ff,-x,.72,-1.05,0,-28,8*u,'@eco');if(rgHas('prisma')&&!(cd.eco2>0)){cd.eco2=.6;for(const s of[-1,1])addShot('b',0x9ff3ff,-x+s*.3,.72,-1,s*5.6,-26,8*u,'@eco')}}}
  else RX.rev=Math.max(0,RX.rev-dt*4)}
 if(rgHas('eco')){let g=RX.ghost;if(!g){g=RX.ghost=new THREE.Group();const m=ADDM(0x5a78c8);P('box',m,1,.3,1.3,0,.45,0,g);P('box',m,.7,.35,.7,0,.8,.05,g);P('cyl',m,.14,.9,.14,0,.85,-.6,g).rotation.x=Math.PI/2;scene.add(g);btReg(g)}g.visible=live&&!dying;g.position.set(-x,Math.sin(T*5)*.03,0)}else if(RX.ghost)RX.ghost.visible=false;
 /* nubi del fungo */
 if(rgHas('fungo'))for(const c of RX.cl){if(c.t<=0)continue;c.t-=dt;c.z+=S*dt*.35;c.k-=dt;if(SV.fx&&Math.random()<dt*16)SG.add({x:c.x+rnd(-1,1),y:rnd(.1,.9),z:c.z+rnd(-1,1),vx:rnd(-.2,.2),vy:.35,vz:0,life:.8,s0:.2,s1:.03,c:CC(rgHas('brace')?0xff8a3d:0xb08aff),k:.65,scroll:0});
  if(c.k<=0){c.k=.3;for(const e of enemies)if(rxOk(e)&&Math.hypot(e.x-c.x,e.z-c.z)<1.5+e.d.r){e.slow=Math.max(e.slow||0,.5);if(rgHas('brace'))axDot(e,7*u,1.6,0xff6a00,'@fuoco');hitE(e,4.5*u,'@spore')}}}
 if(RG.pl)plPlay(dt,firing,live,u);if(RG.st)rsPlay(dt,firing,live,u);
}
/* anello che si allarga attorno al rover (anello di Saturno, fioritura): una sola mesh, costruita la prima volta */
function rxSweep(col,v){let m=RX.sw;if(!m){const g=new THREE.RingGeometry(.9,1,56).rotateX(-Math.PI/2);m=RX.sw=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.9,depthWrite:false,side:THREE.DoubleSide}));m.renderOrder=3;m.visible=false;scene.add(m)}
 m.material.color.setHex(col);m.position.set(R.x,.5,0);m.visible=true;RX.swR=.6;RX.swV=v}
function rxSweepTick(dt){const m=RX.sw;RX.swR+=dt*RX.swV;m.position.x=R.x;m.scale.setScalar(RX.swR);m.material.opacity=.95*(1-RX.swR/20);if(RX.swR>18)m.visible=false}
/* il seme sboccia: petali, cura e onda sui nemici vicini */
function rxBloom(u){const x=R.x;rxHeal(.04,0);rxSweep(0x7dffb0,26);SG.flash(x,1,0,0x7dffb0,3.4,.4);SND.rg('bless');R.hop=1;if(SV.fx)for(let i=0;i<14;i++){const a=i*.449;SG.add({x,y:1,z:0,vx:Math.cos(a)*6,vy:2.2,vz:Math.sin(a)*6-3,g:3,life:.8,s0:.2,s1:0,c:CC(i%2?0x7dffb0:0xff9ad0),k:.9,scroll:0})}
 for(const e of enemies)if(rxOk(e)&&e.z>-18&&e.z<2){fx.spark(e.x,e.y+.4,e.z,0x7dffb0,6,5);hitE(e,34*u,'@fiore')}}
function rxDice(u){const f=rint(0,6),x=R.x;let n;SND.rg('roll');
 if(f===0){n=$t('FUOCO','FIRE');for(const e of enemies)if(rxOk(e)&&e.z<2)axDot(e,14*u,3,0xff6a00,'@fuoco')}
 else if(f===1){n=$t('GELO','FROST');for(const e of enemies)if(rxOk(e))e.slow=Math.max(e.slow||0,2.5)}
 else if(f===2){n=$t('FULMINI','LIGHTNING');const e=rgNear(x,-6,null,34);if(e)rgZap(e)}
 else if(f===3){n=$t('PAPERE','DUCKS');rgDuck();rgDuck();rgDuck()}
 else if(f===4){n=$t('RIPOSO','REST');rxHeal(.05,0)}
 else if(f===5){n=$t('SCUDO','SHIELD');shield=Math.max(shield,18);SND.shieldUp()}
 else{n=$t('STELLE','STARS');rxStars(4)}
 dmgNum(x,2,0,n,0xffffff,'st')}
/* colpo a segno dell'arma */
function rxHit(e,wp){if(!wp)return;const u=rgU();
 /* satellite: tempo passato a colpire lo stesso nemico (pause fino a 0,8 s) */
 if(rgHas('satellite')&&!e.dead){const n=run.t,d=n-(e.fcT==null?-9:e.fcT);e.fcT=n;e.fc=d<.8?(e.fc||0)+d:0;if(e.fc>=1.2&&!(RG.cd.sat>0)){e.fc=0;RG.cd.sat=2;rxStrike(e)}}
 if(rgHas('bilancia')){if(R.x<-.35)e.slow=Math.max(e.slow||0,1.1);else if(R.x>.35)axDot(e,9*u,2,0xff6a00,'@fuoco')}
 if(rgHas('tamburo')&&++RX.drum>=(RX.rateT>0&&RG.ac==='jukebox'?8:24)){RX.drum=0;fx.ring(R.x,.06,0,0xff9a2f,7,.5);fx.ring(R.x,.5,-1,0xffe0a0,4.5,.35);shake(.12);SND.rg('drum');for(const o of enemies)if(rxOk(o)&&o.z>-13){if(rgHas('trombetta')&&!o.d.boss)o.st=Math.max(o.st,0)+1.5;if(o!==e)hitE(o,16*u,'@tamburo')}rxPush(3.2,13);
  if(rgHas('cactus'))for(let i=0;i<12;i++){const a=i/12*Math.PI*2;addShot('b',0x9ad86a,R.x+Math.sin(a)*.6,.7,-Math.cos(a)*.6,Math.sin(a)*20,-Math.cos(a)*20,14*u,'@spine')}}
 if(rgHas('falce')&&!e.dead&&e.hp>0&&!e.inv&&e.hp<e.hp0*(e.d.boss?.1:.4)){if(rgHas('seme'))RX.grow+=.5;fx.flash(e.x,e.y+.5,e.z,0xe0d0ff,1.8,.16);hitE(e,e.hp+1,'@falce')}}
function rxKill(e,wid){const u=rgU();rfKill();if(RG.pl)plKill(e,wid);if(RG.st)rsKill(e);gsKill();
 if(rgHas('stella')&&++RX.kills>=18){RX.kills=0;rxStars(5)}
 if(rgHas('cuorenero')&&(RX.kn+=rgHas('brace')&&e.dot?2:1)>=6){RX.kn=0;rxHeal(.04,0)}
 if(rgHas('fungo')&&e.z<-1&&e.z>-30&&!(RG.cd.fun>0)){RG.cd.fun=.35;rxCloud(e.x,e.z)}
 if(rgHas('trombetta')&&e.d.xp>=3&&!e.d.boss){for(const o of enemies)if(rxOk(o)&&!o.d.boss)o.st=Math.max(o.st,0)+3;fx.ring(R.x,.06,-3,0xffee55,8,.5);SND.rg('horn')}
 if(rgHas('catena')&&wid!=='@spettro'&&shots.length<120){const o=rgNear(e.x,e.z,e,24);if(o)rxHoming(o,e.x,e.z,rnd(-6,6),4,20*u,0x9a8cff,'@spettro')}}
function rxCrate(e){if(!rgHas('doppiofondo'))return;rgQueue(e.x,.6,e.z,0,1);const u=rgU();for(let i=0;i<4;i++){const o=rgNear(e.x,e.z,null,16);if(o)rxHoming(o,e.x,e.z,rnd(-9,9),rnd(-9,2),12*u,0xd9a441,'@cassa')}rxHeal(.02,0);if(rgHas('dado'))rxDice(u)}
function rxHurt(d){RX.grow=0;GS.dk=0;if(RG.pl)plHurt();if(rgHas('scatola')&&(RX.rec+=d)>=20){RX.rec=0;const u=rgU();for(let i=0;i<12;i++)rxHoming(rgNear(R.x+(i-5.5)*.6,-8,null,36),R.x+(i-5.5)*.18,-.3,(i-5.5)*2.4,-9,30*u,0xff7a2a,'@scatola');SND.rg('sign');dmgNum(R.x,2,0,$t('REGISTRATO','RECORDED'),0xff7a2a,'st')}}
/* prima del danno: vero = il colpo non fa niente */
/* k = da dove arriva: 1 proiettile, 2 urto, 0 attacco ad area (quelli segnati in rosso a terra) */
function rxShield(k){if(run&&!k&&rgHas('ombrello')&&GS.ok>=10){GS.ok=0;R.inv=.4;const x=R.x;fx.ring(x,1.7,0,0xff7ac0,2.2,.4);fx.ring(x,1.2,0,0xffffff,1.6,.3);fx.spark(x,1.8,0,0xff7ac0,14,6);dmgNum(x,2,0,$t('OMBRELLO','UMBRELLA'),0xff7ac0,'st');SND.rg('ward',x);if(rgHas('paperella'))for(let i=0;i<4;i++)rgDuckAt(-2.7+i*1.8);return true}
 if(run&&rgHas('piuma')&&RX.feather){RX.feather=0;R.inv=1;fx.ring(R.x,.06,0,0xffffff,3,.5);SG.flash(R.x,1,0,0xf4f0ff,2.4,.3);for(let i=0;i<10;i++)SG.add({x:R.x+rnd(-.8,.8),y:rnd(.8,2),z:rnd(-.6,.6),vx:rnd(-.6,.6),vy:-.5,vz:0,life:1.1,s0:.12,s1:0,c:CC(0xf4f0ff),k:.9,scroll:0});dmgNum(R.x,2,0,$t('PIUMA','FEATHER'),0xf4f0ff,'st');SND.rg('ward',R.x);return true}return run&&RG.pl?plShield():false}
/* inizio di ondata o boss (controllato da rxActTick: niente aggancio in piu' nell'arena) */
function rxToll(){const u=rgU();RX.toll=1.1;SND.rg('bell');fx.ring(R.x,.06,-6,0xe8c060,12,.9)}

/* ---------- oggetto attivo: pulsante #acB, si ricarica coi nemici distrutti ---------- */
function rxCharge(e){rkFeat('k',1);if(!e.ram)RS.kl++;if(RX.sf&&!RX.sf.done)RX.sf.k++;const a=rxAct();if(!a)return;const m=RGI[a.id].a;if(a.c>=m)return;a.c=Math.min(m,a.c+(e.d.boss?8:e.d.xp>=3?2:1)*(RF.on.giochi?2:1));if(a.c>=m){SND.rg('ready');retrig(ui('acB'),'full')}}
function rxBtn(){const a=rxAct(),b=ui('acB');if(!a){if(!b.hidden)b.hidden=true;RX.acId='';return}
 if(RX.acId!==a.id){RX.acId=a.id;RX.acV=-1;b.hidden=false;const I=RGI[a.id];b.style.setProperty('--wc',rgHex(I.col));ui('acI').innerHTML=rgIcon(I.ic);b.setAttribute('aria-label',rgT(I.n));_hw.delete('acF|transform')}
 const v=Math.round(a.c/RGI[a.id].a*20);if(v!==RX.acV){RX.acV=v;hs(ui('acF'),'transform',`scaleY(${v/20})`);b.classList.toggle('rdy',v>=20)}}
function rxUse(){const a=rxAct();if(!a||state!=='play'||dying||AR.cin||armOpen||phase==='exit')return;const I=RGI[a.id];if(a.c<I.a){retrig(ui('acB'),'no');SND.deny();return}
 a.c=0;const u=rgU(),x=R.x,id=a.id;retrig(ui('acB'),'pop');HAPT.play([12,30,16],1);fx.ring(x,.06,0,I.col,3,.4);R.hop=1;
 if(id==='pulsante'){flashScreen('#ffd0a0',.7,.5);shake(.5);PP.ca=1;SND.rg('blast');for(const e of enemies.slice())if(rxOk(e)&&e.z>-44){fx.flash(e.x,e.y+.4,e.z,0xff9a2f,2.4,.25);fx.fire(e.x,e.y+.3,e.z,1);hitE(e,(e.d.boss?150:75)*u,'@pulsante')}RG.clr=Math.max(RG.clr,9)}
 else if(id==='clessidra'){RX.slowT=5;for(const e of enemies)if(rxOk(e))e.slow=Math.max(e.slow||0,5);flashScreen('#ffe0a0',.35,.5);SND.rg('cuckoo');fx.ring(x,.06,-6,0xffe0a0,13,.8)}
 else if(id==='cannone'){RX.beamT=3;RX.beamK=0;RG.cd.sat=0;SND.rg('blast')}
 else if(id==='borraccia'){rxHeal(.22);if(rgHas('girasole')){RX.bite=6;RG.cd.gir=0}}
 else if(id==='scatolone'){R.inv=Math.max(R.inv||0,4);rxBox(4);SND.rg('door')}
 else if(id==='fischietto'){SND.rg('horn');for(let i=0;i<8;i++)rgDuckAt(-3.2+i*.9);if(rgHas('paperella')){const s=rgDuckAt(x);s.big=2.7;s.dmg=120*u;s.vx=rnd(-2,2);s.vz=-10}}
 else if(id==='leva'){RX.sling=.6;RG.clr=Math.max(RG.clr,60);rxPush(11,30);for(const e of enemies)if(rxOk(e))hitE(e,14*u,'@leva');flashScreen('#c6a8ff',.4,.4);shake(.3);SND.rg('drum')}
 else if(id==='jukebox'){RX.rateT=6;SND.rg('juke');flashScreen('#ff6ec7',.3,.4)}
 rxBtn()}
function rgDuckAt(x){return addShot('dk',0xffffff,clamp(x,-3.5,3.5),.7,-1,rnd(-4,4),-11-rnd(0,3),30*rgU(),'@papera',{fn:rgDuckFn,hit:new Set(),kt:rnd(0,.3),life:5})}
function rxBox(t){let b=RX.box;if(!b){b=RX.box=new THREE.Group();const c=M(0xc07a3c),d=M(0x8a4f28);P('box',c,1.7,1.25,1.9,0,.66,0,b);P('box',d,1.74,.1,.3,0,1.24,0,b);for(const s of[-1,1])P('box',d,.8,.05,1.9,s*1.15,1.2,0,b).rotation.z=-s*.5;P('box',MS(0x140808),.9,.16,.04,0,.8,.97,b);castAll(b);scene.add(b);btReg(b)}b.visible=true;RX.boxT=t}
/* sempre attivo, anche senza oggetti: sfida, rintocco, effetti a tempo degli attivi */
function rxActTick(dt){rkTick(dt);if(RX.sw&&RX.sw.visible)rxSweepTick(dt);
 if(RX.slowT>0)RX.slowT-=dt;if(RX.rateT>0){RX.rateT-=dt;if(SV.fx&&Math.random()<dt*20)SG.add({x:R.x+rnd(-.8,.8),y:rnd(.4,1.6),z:rnd(-.5,.5),vx:rnd(-1,1),vy:1.6,vz:0,life:.5,s0:.1,s1:0,c:CC(Math.random()<.5?0xff6ec7:0x37e0ff),k:.9,scroll:0})}
 if(RX.box&&RX.box.visible){RX.boxT-=dt;if(rgHas('scatola')&&(RX.boxM=(RX.boxM||0)-dt)<=0){RX.boxM=.3;rxHoming(rgNear(R.x,-8,null,36),R.x,-.4,rnd(-8,8),-8,26*rgU(),0xff7a2a,'@scatola')}RX.box.position.set(R.x,Math.abs(Math.sin(T*9))*.05*Math.min(1,Math.abs(R.vx)),0);if(RX.boxT<=0||dying)RX.box.visible=false}
 if(RX.slowT>0&&!RG.n)for(const q of eshots)if(!q.lob&&q.vz){q.x-=(q.vx||0)*dt*.72;q.z-=q.vz*dt*.72}
 if(RX.beamT>0){RX.beamT-=dt;RX.beamK-=dt;if(RX.beamK<=0){RX.beamK=.1;const x=R.x,u=rgU();fx.beam(x,.7,-1.5,-46,0x37e0ff,1.5,.14);fx.beam(x,.7,-1.5,-46,0xffffff,.6,.12);shake(.05);for(const e of enemies)if(rxOk(e)&&Math.abs(e.x-x)<1+e.d.r&&e.z<0)hitE(e,9*u,'@cannone')}}
 if(phase==='arena'&&arena){const w=arena.bd===1?'b':arena.wave;if(w!==RX.wave){RX.wave=w;if(w&&RG.n&&rgHas('campana'))RX.pend=w==='b'?2.5:1.4;if(w)rfWave()}
  if(RX.pend>0&&!AR.cin){RX.pend-=dt;if(RX.pend<=0){if(enemies.some(rxOk))rxToll();else RX.pend=.4}}}else if(RX.wave!==''){RX.wave='';RX.pend=0}
 if(RX.toll>0){RX.toll=0;for(const e of enemies)if(rxOk(e)){e.slow=Math.max(e.slow||0,2.4);e.st=Math.max(e.st,0)+2;hitE(e,(e.d.boss?60:22)*rgU(),'@campana')}if(rgHas('stella'))rxStars(4);if(rgHas('piuma'))RX.feather=1}
 const f=RX.sf;if(f){if(f.done>0){f.done-=dt;if(f.done<=0){f.done=.05;if(!evoQ.length&&!dying)rxPrize()}return}f.t-=dt;
  if(f.k>=f.g){f.done=.7;SND.unlock();fx.ring(R.x,.06,0,0xff9a2f,6,.6);flashScreen('#ffd0a0',.4,.4)}
  else if(f.t<=0){RX.sf=null;SND.deny();toast($t(`Sfida persa: ${f.k} su ${f.g}`,`Challenge lost: ${f.k} of ${f.g}`,`Desafío perdido: ${f.k} de ${f.g}`),'warn')}}}

/* ---------- sfida a tempo e patto oscuro ---------- */
function rxChallenge(){const g=Math.round(16+3*cycle);RX.sf={t:12,g,k:0,done:0};spawnT=0;earlyN=2;SND.wave();toast($t(`Sfida: distruggi ${g} nemici in 12 secondi`,`Challenge: destroy ${g} enemies in 12 seconds`,`Desafío: destruye ${g} enemigos en 12 segundos`),'warn')}
function rxPrize(){RX.sf=null;rkFeat('sf',1);const ids=rgDraw(rgFreeN());if(!ids.length)return;clearWorld();
 rgGift({kind:'premio',k:$t('SFIDA VINTA','CHALLENGE WON'),ids,end:rgBack})}
function rxPactIds(n){return Object.keys(RGI).filter(k=>RGI[k].f==='p'&&rkOpen(k)&&!(run.it||[]).includes(k)).sort(()=>Math.random()-.5).slice(0,n)}
function rxPact(d){const ids=(d&&d.L||rxPactIds(2)).filter(k=>RGI[k]&&!rgHas(k));const end=d&&d.end||rgBack,h=d&&d.ht;clearWorld();if(!ids.length){end();return}
 rgPick({kind:'patto',k:$t(`PATTO OSCURO · VITA MASSIMA ${maxHP()}`,`DARK PACT · MAX HEALTH ${maxHP()}`,`PACTO OSCURO · VIDA MÁXIMA ${maxHP()}`),t:h==null?$t('Firmi?','Will you sign?'):h===0?$t('Mai colpito: il buio ti vuole. Firmi?','Never hit: the dark wants you. Sign?'):$t(`Colpito solo ${h} ${h===1?'volta':'volte'}. Firmi?`,`Hit only ${h} ${h===1?'time':'times'}. Sign?`,`Solo te han dado ${h} ${h===1?'vez':'veces'}. ¿Firmas?`),list:ids.map(id=>({k:'item',id,col:RGI[id].col})),skip:{t:$t('RIFIUTA E RIPARTI','REFUSE AND LEAVE'),f:end},ok:o=>{const r=hp/maxHP();run.mh=Math.min(.6,(run.mh||0)+RGI[o.id].mh);hp=Math.max(1,maxHP()*r);SND.rg('pact');flashScreen('#7a3ac8',.6,.8);rgGive(o.id);end()}})}

/* ---------- modelli ---------- */
Object.assign(AXB,{yo(g){RGD.yoyo(g);SHOT.tail(g,0xff3cac,.2,.5,.1)}});
Object.assign(RGD,{
 eco(g){for(const s of[-1,1]){const m=s<0?MS(0x5a6878):GL(0xa8c8ff);P('box',m,.32,.22,.5,s*.24,-.1,0,g);P('box',m,.2,.18,.24,s*.24,.1,0,g);P('box',m,.06,.06,.4,s*.24,.12,-.28,g)}P('box',GL(0xffffff),.03,.7,.03,0,0,0,g)},
 calamita(g){const a=M(0x2a8a9a);P('box',a,.62,.2,.24,0,-.26,0,g);for(const s of[-1,1]){P('box',a,.2,.5,.24,s*.21,.02,0,g);P('box',GL(0xffffff),.2,.16,.25,s*.21,.34,0,g)}g.rotation.z=.3},
 rampino(g){const m=MS(0x8b93a1);P('cyl',m,.1,.7,.1,0,.1,0,g);for(let i=0;i<3;i++){const a=i*2.094;const h=P('box',m,.08,.36,.08,Math.cos(a)*.2,-.3,Math.sin(a)*.2,g);h.rotation.set(Math.sin(a)*.8,0,-Math.cos(a)*.8)}P('tor',GL(0xffb000),.3,.3,1,0,.5,0,g)},
 specchio(g){P('cyl',MS(0xe8b060),.78,.1,.9,0,.16,0,g).rotation.x=Math.PI/2;P('cyl',GL(0xdff6ff),.64,.12,.76,0,.16,.01,g).rotation.x=Math.PI/2;P('cyl',MS(0xe8b060),.1,.46,.1,0,-.44,0,g)},
 lumaca(g){P('sph',M(0x9ad86a),.3,.26,.96,0,-.26,0,g);P('tor',M(0xc07a3c),.56,.56,2.6,0,.04,.12,g).rotation.y=Math.PI/2;P('sph',M(0xff9a2a),.26,.4,.4,0,.04,.12,g);for(const s of[-1,1]){P('cyl',M(0x9ad86a),.05,.34,.05,s*.09,0,-.4,g);P('sph',GL(0xffffff),.12,.12,.12,s*.09,.2,-.42,g)}},
 girasole(g){P('cyl',M(0x3aa05c),.08,.6,.08,0,-.3,.05,g);for(let i=0;i<9;i++){const a=i*.698;const p=P('oct',M(0xffd23a),.16,.34,.08,Math.cos(a)*.3,.2+Math.sin(a)*.3,0,g);p.rotation.z=a-Math.PI/2}P('sph',MS(0x4a2a14),.4,.4,.24,0,.2,-.03,g);for(let i=0;i<5;i++)P('cone',GL(0xffffff),.06,.1,.06,-.12+i*.06,.17+(i%2)*.05,-.15,g).rotation.x=i%2?Math.PI:0},
 tamburo(g){P('cyl',M(0x37a0c8),.8,.5,.8,0,0,0,g);for(const s of[-1,1])P('cyl',MS(0xe8b060),.86,.08,.86,0,s*.24,0,g);P('cyl',GL(0xfff6e6),.76,.03,.76,0,.29,0,g);for(const s of[-1,1]){const b=P('cyl',M(0x8a4f28),.05,.6,.05,s*.16,.42,0,g);b.rotation.z=s*1.1}},
 bussola(g){P('cyl',MS(0xc07a3c),.86,.18,.86,0,-.05,0,g);P('cyl',GL(0xfff6e6),.7,.04,.7,0,.06,0,g);const n=P('oct',GL(0xff9a2a),.14,.06,.6,0,.12,0,g);n.rotation.y=.7;P('tor',MS(0xe8b060),.2,.2,1,0,0,.52,g).rotation.x=Math.PI/2},
 ombrello(g){P('cone',M(0xff7ac0),1,.34,1,0,.3,0,g);P('cone',M(0xffe0a0),.6,.24,.6,0,.38,0,g);P('cyl',M(0xc08a40),.05,.9,.05,0,-.1,0,g);P('sph',GL(0xffffff),.1,.1,.1,0,.52,0,g)},
 orologio(g){P('box',M(0x8a4f28),.66,.6,.4,0,-.06,0,g);const t=P('cone',M(0x55301c),.94,.34,.62,0,.4,0,g);t.rotation.y=Math.PI/4;P('cyl',GL(0xfff6e6),.36,.04,.36,0,-.06,-.21,g).rotation.x=Math.PI/2;P('box',MS(0x140808),.03,.14,.03,0,-.01,-.24,g);P('sph',M(0xffd23a),.14,.14,.2,0,.3,-.3,g);for(const s of[-1,1])P('cone',M(0x3aa05c),.1,.24,.1,s*.16,-.48,0,g)},
 satellite(g){const m=MS(0xb8c0c8);P('box',m,.36,.36,.5,0,0,0,g);for(const s of[-1,1])P('box',GL(0x37a0ff),.5,.04,.34,s*.46,0,0,g).rotation.x=.4;const d=P('cone',m,.4,.16,.4,0,.3,0,g);d.rotation.x=Math.PI;P('sph',GL(0xffffff),.1,.1,.1,0,.42,0,g)},
 stella(g){P('oct',GL(0xfff07a),.3,.86,.3,0,0,0,g);P('oct',GL(0xfff07a),.86,.3,.3,0,0,0,g);P('oct',GL(0xffffff),.34,.34,.44,0,0,0,g)},
 candela(g){P('cyl',MS(0xe8b060),.6,.08,.6,0,-.42,0,g);P('cyl',M(0xfff6e6),.32,.56,.32,0,-.12,0,g);P('oct',GL(0xffb347),.2,.42,.2,0,.38,0,g);P('oct',GL(0xffffff),.09,.2,.09,0,.34,-.05,g)},
 bilancia(g){const m=MS(0xe8b060);P('cyl',m,.08,.86,.08,0,-.02,0,g);P('box',m,.9,.06,.06,0,.36,0,g);P('cyl',m,.4,.08,.4,0,-.44,0,g);P('cone',GL(0x9ff3ff),.34,.2,.34,-.4,.06,0,g).rotation.x=Math.PI;P('cone',GL(0xff8a3d),.34,.2,.34,.4,.06,0,g).rotation.x=Math.PI},
 anello(g){P('sph',M(0xe8b060),.56,.56,.56,0,0,0,g);const r=P('tor',GL(0xffe0a0),1,1,1,0,0,0,g);r.rotation.x=1.25;P('tor',M(0xc07a3c),.8,.8,.7,0,0,0,g).rotation.x=1.25},
 cactus(g){const c=M(0x3aa05c);P('cyl',M(0xc86a3c),.5,.3,.5,0,-.36,0,g);P('sph',c,.36,.8,.36,0,.1,0,g);for(const s of[-1,1]){P('sph',c,.3,.16,.18,s*.24,.06+s*.08,0,g);P('sph',c,.16,.34,.16,s*.36,.18+s*.08,0,g)}P('sph',GL(0xff7ac0),.16,.12,.16,0,.52,0,g);for(const s of[-1,1])P('sph',MS(0x140808),.05,.05,.05,s*.07,.22,-.17,g)},
 yoyo(g){for(const s of[-1,1]){P('cyl',M(0xff3cac),.8,.16,.8,s*.13,0,0,g).rotation.z=Math.PI/2;P('cyl',GL(0xffd0ea),.4,.18,.4,s*.14,0,0,g).rotation.z=Math.PI/2}P('cyl',GL(0xffffff),.2,.2,.2,0,0,0,g).rotation.z=Math.PI/2},
 trombetta(g){const h=P('cone',M(0xffd23a),.6,.66,.6,0,.06,-.24,g);h.rotation.x=Math.PI/2;P('cyl',M(0xffd23a),.14,.5,.14,0,.06,.24,g).rotation.x=Math.PI/2;P('cyl',M(0x37a0c8),.26,.44,.26,0,-.26,.3,g)},
 fungo(g){P('cyl',M(0xf4f0ff),.26,.54,.26,0,-.2,0,g);P('sph',M(0x7a3ac8),.96,.6,.96,0,.16,0,g);for(let i=0;i<5;i++){const a=i*1.257;P('sph',GL(0xd8c0ff),.16,.12,.16,Math.cos(a)*.3,.34,Math.sin(a)*.3,g)}},
 scatola(g){P('box',M(0xff7a2a),.8,.46,.5,0,0,0,g);for(const s of[-1,1])P('box',MS(0x2b2f36),.1,.5,.54,s*.24,0,0,g);P('cyl',GL(0xffffff),.12,.06,.12,0,.26,0,g)},
 dado(g){const d=P('ico',M(0xffffff),.86,.86,.86,0,0,0,g);d.rotation.set(.4,.3,0);for(const p of[[0,.1,-.38],[.16,-.12,-.34],[-.16,-.1,-.34],[.3,.24,-.1],[-.3,.2,.1],[0,.4,.06],[.1,-.36,0]])P('sph',MS(0x140808),.1,.1,.1,p[0],p[1],p[2],g)},
 ingranaggio(g){const m=MS(0x9aa6b2);P('cyl',m,.66,.16,.66,0,0,0,g).rotation.x=Math.PI/2;for(let i=0;i<8;i++){const a=i*.785;P('box',m,.16,.2,.16,Math.cos(a)*.38,Math.sin(a)*.38,0,g).rotation.z=a}P('cyl',GL(0xffb000),.26,.2,.26,0,0,0,g).rotation.x=Math.PI/2},
 lente(g){P('tor',MS(0xe8b060),.72,.72,1,0,.12,0,g);P('sph',GL(0x8ab8ff),.56,.56,.14,0,.12,0,g);P('cyl',M(0x55301c),.12,.46,.12,.26,-.36,0,g).rotation.z=.6},
 doppiofondo(g){P('box',M(0xb07a3a),.8,.3,.6,0,-.2,0,g);P('box',GL(0xffb000),.7,.1,.5,0,0,0,g);const l=P('box',M(0x8a5a24),.84,.12,.64,0,.24,.1,g);l.rotation.x=.4;for(const s of[-1,1])P('box',MS(0x3a2a18),.08,.34,.64,s*.28,-.2,0,g)},
 campana(g){const m=MS(0xe8c060);P('cone',m,.84,.7,.84,0,.06,0,g);P('cyl',m,.9,.1,.9,0,-.28,0,g);P('sph',m,.34,.3,.34,0,.36,0,g);P('sph',GL(0xffffff),.18,.18,.18,0,-.4,0,g)},
 piuma(g){const s=P('box',M(0xffffff),.04,1,.04,0,0,0,g);s.rotation.z=.4;for(let i=0;i<6;i++){const y=-.24+i*.13,w=.36-.04*Math.abs(i-2);const f=P('box',GL(0xf4f0ff),w,.09,.03,-y*.42,y+.05,0,g);f.rotation.z=.75}},
 seme(g){P('oct',GL(0x7dffb0),.4,.56,.4,0,-.12,0,g);for(const s of[-1,1]){const l=P('sph',M(0x3aa05c),.2,.44,.08,s*.18,.3,0,g);l.rotation.z=-s*.7}P('oct',GL(0xffffff),.16,.24,.16,0,-.08,-.14,g)},
 pulsante(g){P('box',MS(0xffd23a),.86,.24,.86,0,-.22,0,g);for(let i=0;i<4;i++)P('box',MS(0x140808),.14,.25,.2,-.33+i*.22,-.22,-.34,g);P('cyl',M(0xff7a1a),.6,.3,.6,0,.04,0,g);P('sph',GL(0xffb347),.56,.24,.56,0,.18,0,g)},
 clessidra(g){const m=MS(0xe8b060);for(const s of[-1,1]){P('cyl',m,.62,.08,.62,0,s*.46,0,g);const c=P('cone',M(0xbfd8ff),.5,.42,.5,0,s*.22,0,g);c.rotation.x=s>0?Math.PI:0}P('cone',GL(0xffe0a0),.34,.24,.34,0,-.28,0,g);for(const s of[-1,1])P('cyl',m,.05,.9,.05,s*.27,0,0,g)},
 cannone(g){P('cyl',MS(0x5a6878),.4,.5,.4,0,.24,0,g);P('cone',MS(0x8b93a1),.7,.26,.7,0,-.06,0,g);P('cyl',GL(0x37e0ff),.18,.56,.18,0,-.34,0,g);for(const s of[-1,1])P('box',GL(0x37e0ff),.3,.04,.24,s*.4,.3,0,g)},
 borraccia(g){P('cyl',M(0x3aa05c),.56,.66,.4,0,-.1,0,g);P('cyl',MS(0x8b93a1),.24,.2,.24,0,.34,0,g);P('box',GL(0xffffff),.24,.08,.05,0,-.08,-.2,g);P('box',GL(0xffffff),.08,.24,.05,0,-.08,-.2,g)},
 scatolone(g){const c=M(0xc07a3c),d=M(0x8a4f28);P('box',c,.8,.6,.8,0,-.1,0,g);for(const s of[-1,1])P('box',d,.36,.04,.8,s*.52,.24,0,g).rotation.z=-s*.5;P('box',MS(0x140808),.4,.08,.03,0,0,-.41,g);for(const s of[-1,1])P('sph',GL(0x00e5ff),.08,.08,.05,s*.1,0,-.42,g)},
 fischietto(g){P('cyl',MS(0x8b93a1),.56,.34,.56,0,-.04,.14,g).rotation.z=Math.PI/2;P('box',MS(0x8b93a1),.34,.18,.56,0,.14,-.26,g);P('sph',GL(0xffffff),.2,.2,.2,0,.08,.14,g);P('cone',M(0xff7a1a),.2,.2,.2,0,.14,-.6,g).rotation.x=-Math.PI/2},
 leva(g){P('box',MS(0x5a6878),.7,.24,.5,0,-.34,0,g);const l=P('cyl',MS(0xb8c0c8),.08,.76,.08,.14,.08,0,g);l.rotation.z=-.4;P('sph',GL(0xc6a8ff),.28,.28,.28,.3,.42,0,g)},
 jukebox(g){P('box',M(0x8a2e5a),.7,.64,.4,0,-.14,0,g);P('cyl',M(0x8a2e5a),.7,.4,.7,0,.18,0,g).rotation.x=Math.PI/2;P('tor',GL(0xff6ec7),.62,.62,.8,0,.16,-.2,g);for(let i=0;i<3;i++)P('box',GL([0x37e0ff,0xffd23a,0x7dffb0][i]),.12,.24,.04,-.2+i*.2,-.24,-.21,g)},
 corona(g){const m=MS(0xc9a0ff);P('cyl',m,.8,.2,.8,0,-.2,0,g);for(let i=0;i<6;i++){if(i===2)continue;const a=i*1.047;P('cone',m,.2,.5,.2,Math.cos(a)*.34,.1,Math.sin(a)*.34,g)}P('oct',GL(0xffffff),.16,.24,.16,0,-.18,-.4,g);P('cone',m,.18,.36,.18,.3,-.4,.5,g).rotation.z=1.4},
 occhio(g){P('sph',M(0x2a1a3a),.86,.64,.7,0,0,0,g);P('sph',GL(0xb08aff),.5,.5,.3,0,0,-.26,g);P('oct',MS(0x07040a),.12,.4,.1,0,0,-.42,g);for(let i=0;i<5;i++)P('cone',M(0x5a2a8a),.07,.2,.07,-.24+i*.12,.34-Math.abs(i-2)*.03,-.1,g)},
 catena(g){for(let i=0;i<3;i++){const t=P('tor',MS(0x3a3450),.42,.42,1.3,-.34+i*.34,.1-i*.1,0,g);t.rotation.y=i%2?Math.PI/2:0}P('sph',GL(0x9a8cff),.34,.34,.34,.3,-.38,0,g);P('tor',GL(0xffffff),.44,.44,.6,.3,-.38,0,g)},
 cuorenero(g){for(const s of[-1,1])P('sph',M(0x2a0a2e),.5,.5,.42,s*.19,.14,0,g);P('box',M(0x2a0a2e),.48,.48,.36,0,-.06,0,g).rotation.z=Math.PI/4;P('box',GL(0xd070d8),.05,.5,.4,.06,.04,0,g).rotation.z=.4;P('box',GL(0xd070d8),.05,.26,.4,-.12,.1,0,g).rotation.z=-.6},
 falce(g){const s=P('cyl',M(0x55301c),.07,1.1,.07,.1,-.05,0,g);s.rotation.z=.2;for(let i=0;i<5;i++){const a=.2+i*.32;const b=P('box',GL(0xe0d0ff),.26,.13-.02*i,.04,-.02-Math.sin(a)*.5,.2+Math.cos(a)*.32,0,g);b.rotation.z=a}},
});
/* posti liberi sul rover per gli oggetti senza un posto fisso (in ordine di raccolta; oltre l'ultimo l'effetto c'e' ma il modello no) */
const RGSL=[['ch',0,1.02,.95,.3,Math.PI],['ch',-.42,.98,.92,.27,Math.PI],['ch',.42,.98,.92,.27,Math.PI],['g',-.95,.62,.42,.26,0],['g',.95,.62,.42,.26,0],['ch',0,1.34,.9,.26,Math.PI],['ch',-.44,1.3,.7,.24,Math.PI],['ch',.44,1.3,.7,.24,Math.PI],['g',-.98,.66,.86,.24,0],['g',.98,.66,.86,.24,0]];
ui('acB').addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();audio();rxUse()});
ui('acB').addEventListener('click',e=>{e.stopPropagation();if(e.detail===0){audio();rxUse()}});
