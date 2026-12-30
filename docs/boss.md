# Boss e arene

## Sblocco e Ascesa

Il boss del pianeta arriva soltanto alla fine del [terzo atto](roguelite.md#percorso-per-pianeta). I pianeti si sbloccano per vittoria, senza acquisto. In `game.js`, `impUnlock` registra `SV.imp[pl]` e apre il pianeta seguente se si è raggiunto il più avanzato disponibile.

Al nuovo ingresso su un pianeta completato `ptNew` imposta `run.asc`. `impCyc()` legge quel valore. L'Ascesa interessa il pianeta e tutti e tre gli scontri principali. La vittoria ascesa resta in `SV.ascW`. `cycle` non è un contatore di giri da completare per sbloccare l'Ascesa. Numen segue le [regole del finale](storia.md#finale).

- **Aureole verticali (28 dicembre 2026).** Sono ammesse solo come tratto distintivo del design di uno specifico boss. Evitare le decorazioni generiche.
- L'aureola comune ai boss ascesi (`bsExtras`) resta orizzontale sopra la testa. Evitare sfere o anelli che attraversano il modello. `r.xImp` a `BSAN.top+.8`, scala .85; `r.impT` anello `r.impM` (pulsa da nero a rosso scuro) tra due bordi neri, inclinato appena (.22) verso la camera; `r.impK` 3 anelli cinetici a tratti orizzontali. Camera: con il boss asceso vivo `camGoal` alza lo sguardo e allarga il campo (`CAMI`: +1,5 in altezza, 3 più lontano, fov +6) perché l'aureola resti sotto la barra del boss. A ogni picco: onda orizzontale `fx.ring` e piccola croce di luce `SG.cross`; in carica pulsa più forte e gli anelli accelerano. Alla morte: croce di luce grande rosso scuro + bianca, tre anelli che si allargano, velo rosso scuro.
- Barra della vita del boss (`bhArm`/`bhStep`/`arBossUI` in src_arena, CSS `#bossH.go/.fl/.lk/.q1-3`): entra DOPO il boss, col ruggito di fine ingresso (il vecchio cartello col nome è stato tolto: lo presenta la barra) e, su Augura, alla fine della cinematica. Tempi `BHT` (x1,3 nell'Ascesa, `--bs` nel CSS): cornice che si apre dal centro (.22 s, `bhOpen`), nome scritto a macchina + sottotitolo (.42 s), carica da sinistra a destra in 1,25 s a scatti di 1/48 con curva che accelera (`u^1.35`), testina bianca `#bossHd`, 12 tacche sonore che salgono di nota (`bhTick`) sopra un ronzio (`bhCharge`), tacche dei quarti che si accendono al passaggio; aggancio: sobbalzo e lampo, riflesso che corre sulla barra (`.sh`), nome che lampeggia, `bhLock` (colpo sordo + accordo; nell'Ascesa cluster scuro e scossa), vibrazione. Il primo attacco del boss aspetta la fine (`b.cd=bhDur+.25`). Il boss è INVULNERABILE durante l'ingresso e finché la barra non si aggancia (`bsShield` in `hitE`: `b.st==='enter'` o `BH.on&&BH.ph<3`; ai colpi respinti un lampo bianco leggero ogni .14 s; richiesta utente). Colpi durante la carica: la barra mostra il minimo tra carica e vita reale. Scritture DOM solo se il valore cambia (`BH.i/tr/hd`). Con la barra in vista gli avvisi `#toasts` scendono sotto (`:has`). `prefers-reduced-motion`: barra piena subito. Test: `window.__bhT` fissa il tempo della sequenza; script `/home/claude/rev/bh.py out.png pianeta` (`IMP=1` Ascesa, `TS` tempi; mette in pausa le animazioni CSS allo stesso tempo).
- `SG.cross(x,y,z,col,len,w,life,k)`: 4 raggi morbidi (testa al centro, coda verso l'esterno nel piano dello schermo), particelle con `L/dx/dy`.

## Ingressi e attacchi

Ogni boss ha un ingresso cinematografico proprio. Gli ingressi del primo boss della corsa e dei boss ascesi non si possono saltare (`bsNoSkip()`). Nei gestori `wfTap`, `niTap`, `vrTap` e `dsTap` il tocco può abbreviare solo una sequenza breve se `run.boss > 0` e il pianeta non è asceso. `frGo` azzera il contatore al cambio pianeta. **Nessun testo narrativo quando compare un boss (deciso, 29 dicembre 2026):** le frasi che raccontavano l'arrivo di Numen («Quasi ti annusa» e simili) e la frase sotto il nome sono state tolte. Restano nome e sottotitolo. L'ingresso di Numen scorre da solo, senza tocchi. I testi del [finale](storia.md#finale) non cambiano.

Le mosse devono essere animate e il danno deve corrispondere a ciò che si vede. `src/src_sign.js` contiene le firme e il tetto morbido al danno. Per gli eventi sonori di ingresso, attacco e morte vedere [Audio](audio.md).

- Vita x1,6 (x1,45 asceso, che ha già il suo moltiplicatore), `Tn` 52, seconda firma sempre al 22%; dopo 45 s il tetto al danno si allenta (`sgCap`). Varianti e forma ascesa solo nelle corse ascese.
- Seconda metà: attacco `file` ogni tre (`sgRows`: seghe, lastre, rovi, massi, stelle).
- I boss non arretrano mai (z -16): la spinta del cannone sonico li portava oltre la portata dei colpi e lo scontro non finiva (trovato con le corse in serie di `ptsim.py`, 178 su 178 finite dopo la correzione).
- Luci: `PT.dimT` (0..1) abbassa cielo e sole; `sgClear` rimette tutto a posto (chiamata da `bsDie` e `arClear`).
- 4.6.1: `BHW` (.8 = mezza corsia) è l'unico numero per striscia rossa e danno nei colpi di corsia dei boss (`lanes`, `beam`, `burrow`, `whip`, raggi di Candore, `gaze`): non scrivere soglie a mano. In `lanes` il danno si decide quando il colpo arriva al rover. Prova: `tools/rev/impatti.py` (a .72 dal centro deve colpire, a .88 no). Non coperti dalla prova: colpi di Numen, raffiche, attacchi unici.

## Arene e varianti

- **Scenografie (decisione del 28 dicembre 2026).** Sono ammessi sfondi ambientali discreti dietro ai boss se preservano leggibilità e prestazioni. Dalla camera di gioco devono restare ben visibili il boss, i nemici, i proiettili e i segnali di pericolo, anche durante gli ingressi e gli attacchi. Confrontare le prestazioni prima e dopo nella stessa arena.
- Le vecchie scenografie (`arSet`/`ARSET`) coprivano nemici e boss e restano rimosse.

Gli emblemi a terra sono stati eliminati. In furia restano i segnali sulle luci dell'arena. Usare `tools/arshot.py` per verificare le inquadrature.

- Solo il modificatore `blindato`: sostituiti scudi/nuclei a 75% e 35% con una riserva finita pari al 18% degli HP effettivi del boss (dopo l'eventuale x1,7 dell'Ascesa). Il 40% di ogni danno valido viene assorbito finché la riserva dura; il resto colpisce gli HP. Quattro piastre si rompono ai quarti della riserva; nessun blocco, spawn di nuclei, rigenerazione, cambio di attacco o invulnerabilità aggiuntiva. Restano le invulnerabilità originali della specie (es. inabissamento). `bsArmorBuild` aggancia modelli distinti a head/body/mant/tor/cen; `bsArmorInit` ripristina i pool, `bsArmorDamage` smista in `hitE`, `baHUD` mostra quattro segmenti e percentuale, cue `SND.bossPlate`. Bestiario aggiornato IT/EN; ID variante e salvataggi invariati. Eliminato l'extra estetico xPl casuale sui boss non blindati. Cache aggiornata.

## Fameterna · Robigo

Verme di roccia e sabbia (7.10.0, scelta dell'utente: niente metallo; il disegno è di Claude). Mosse, tempi, danni e colpi sono quelli di prima. Evitare bocche a petali, ingranaggi, trivelle e ferro. Conservare anche le mosse `volley` e `rain`.

- **Modelli** in `src/src_fame.js` (blocco `FM`, tavolozza `FMC`): anelli di lastroni tenuti insieme dalla sabbia (`fmRing`, tre varianti), testa con corona di massi, quattro occhi rossi, zanne di calcare e brace in gola. La bocca non gira come una trivella: macina avanti e indietro (`fmChew`, velocità `r.cutV`). `r.wst` è il materiale della pietra, `fmSkin` gli passa il lampo dei colpi e lo scurisce nell'Ascesa. La testa del morso (`wjMk`) usa gli stessi pezzi.
- **Animazioni** in `src/src_arena.js` (`wfIms`...`wfgClear`), un InstancedMesh di pietre (`WG`) e una mesh per il vortice (`WFX.v`, strisce con `discard`).
- `grind`: vortice dalla bocca verso il rover, pietre dai bordi che spiraleggiano dentro (`wfSuck`), ogni boccone è un rigonfiamento che scende negli anelli (`wfGulp`, `wfBulge`: gli anelli sono in catena, la scala si divide per quella del padre) e la bocca mastica (`r.chw`). Trazione, colpi e durata invariati: la testa si sporge, ma i colpi partono dal punto di prima (`bosst.py` 34 prove: media 42,6 prima, 40,1 dopo).
- `summon`: i bocconi risalgono, si gonfia, vomita grumi di pietra (`wfSpit`) che atterrano nel momento in cui nasce il rinforzo. Niente portali.
- Morte (`wfFall`, 3,7 s): si strozza, si drizza, gli anelli saltano dal basso, crolla, sputa sabbia e sassi, la brace si spegne e il corpo si sfarina in sabbia dall'alto (8.11.0, modo 13). `killE` e `AR.chain` non coprono il corpo.
- TRE MOSSE RIFATTE, 4.9.0 (26 dicembre 2026, richiesta utente: concetto giusto, animazioni brutte; tempi, danni e colpi identici, prevale su ciò che precede):
  - `burrow`: si impenna, si piega ad arco e si tuffa di testa (`wfDive`, posa in `WFD`); il dorso ad anelli corre lungo la corsia come un serpente di mare (`wmMk`/`wmPose`, usato anche nell'ingresso) e alza le lastre di strada (`wtMk`/`wormTrk`); la testa esplode verso l'alto dal cratere, i denti si chiudono di scatto, si piega dalla parte opposta al rover e ricade (`wjMk`); il boss riemerge girando su sé stesso (`r.em`).
  - `file`: ostacolo `lama` = ammonite di pietra di fronte, larga quanto la corsia, con l'orlo rosso (7.10.0; niente denti né raggi, sembrerebbe un ingranaggio). Sbuca, gira sul posto .3 s e scatta: arrivo a 1,4 s come prima (`obTick`). `lamaS` = solco. `sega` resta all'inseguimento.
  - Marea di pietra (prima Marea di ferro): ogni corsia è fatta di tre strati, `onda` piede di sabbia e massi, `ondaR` rullo di massi che rotola, `ondaC` cresta di sabbia che si arriccia (`obX`); il gonfiore corre di lato. Il boss si impenna e sbatte la testa a ogni onda (`b.slm`) e si abbassa quando gli passa sopra (`b.dip`). Scie gialle che soffiano dal varco = corsia libera.
  - Colori: sabbia e ruggine poco sature, grigi scuri (i chiari vanno sul rosa). Prova: `tools/rev/mosse.py out.jpg burrow|firma|file tempi` (orologio della pagina comandato: si vedono anche le particelle). Danno medio del bot al 2o boss: 47 prima, 41 dopo su 5 scontri (rumore).

L'ingresso Il risveglio usa `WFQ`, `wfIntroStart`, `wfIntro` e `wfIntroEnd`. Parte dal tremore della sabbia e culmina nell'emersione.

- Test: `__cg.bossAtk('grind'|'burrow'|...)`, `__cg.wm` (invulnerabile, immersione, risucchio, x del rover e del boss); script `tools/wtest.py [giro]` e `tools/wser.py out.png`.

**Sottoterra (approvato dall'utente, 7.8.0).** Si vede solo un grande cumulo di sabbia che corre (`wmMk`). Dove emerge si apre un imbuto di sabbia che crolla, largo quanto il corpo vero (`wfuMk`, `wfuPose`), e il verme esplode fuori. I colpi da sotto sono getti di sabbia (`wfGey`). Larghezze e danni non sono cambiati. Nella gola non c'è più il rover.

## Candore · Manes

**Aspetto approvato dall'utente (7.8.0).** Geometrico, di luce, vetro e ghiaccio, sacro. Nessun rover visibile all'interno. Il corpo è un dodecaedro: dodici facce pentagonali (`cnpGeo`, `r.pet`), corona di cinque punte d'oro (`r.orb`), cuore di luce (`r.rvG`, `r.core`). Evitare ottaedri, bipiramidi e aperture a stella.

- Vetro blu scuro e bordi azzurri senza bagliore (`MC.cndE`): con tinte chiare spariva sulla neve. Aprendosi le facce si scostano (`r.op`), non ruotano. Nell'ingresso si vede prima la luce, poi le facce che le crescono attorno.
- Le lastre di Candore (`cndGeo`) servono anche a pericoli e ostacoli di Manes: si costruiscono alla prima richiesta (prima il gioco si bloccava se uscivano prima del boss).
- Tutto in `src/src_candore.js` (marcatori `CN`), modello invariato in src_arena. Idea di Claude: le dodici lastre sono attori. Ogni lastra ha una molla (`T` bersaglio, `R` giro, `P/Q/V` stato, `cnStep`) e ogni stato assegna i bersagli in `cnAnim`: `cnTo` posa diretta (0 = faccia al giocatore), `cnShell` scrigno. Per una posa nuova basta aggiungere un ramo: niente scatti. Il cuore di luce è `r.rvG`; `r.body` in gioco non gira più (gira `r.phi`), nell'ingresso sì (`r.wasIq`).
- `beam`: due ante si aprono, una lastra specchio si mette sopra ogni corsia segnata, cuore -> specchio -> corsia (`cnFire`, segmenti veri `cseg`/`cnBeam`, non `SG.beam`: sulla neve l'additivo spariva), poi il ghiaccio spunta lungo la corsia (`cnSpike`, un solo InstancedMesh). `spin`: giostra di lastre in piedi. `summon`: le basse si piantano a terra, i rinforzi escono da blocchi di ghiaccio. `rain`: quattro lastre partono verso il cielo e sono quelle che cadono. `file`: parete di lastre che si abbatte, ostacolo `vetro`. Furia: scoppiano in fuori e si richiudono. Colpito forte: una lastra rincula.
- Cielo di vetro: la linea sottile fa il percorso un tratto alla volta, poi si accende; gli specchi ai lati stanno dove il raggio rimbalza davvero (`userData.p`).
- Morte (`cnFall`): le facce si crepano e saltano, il cuore resta sospeso, si spegne piano e si rompe in blocchi di ghiaccio a retino (8.11.0, `vxShat`, modo 11).
- Tempi, danni e larghezze invariati (`impatti.py`: .72 colpito, .88 libero). Prova: `PL=1 tools/rev/mosse.py out.jpg beam|spin|summon|rain|file|firma|furia|morte tempi`.

L'ingresso Il canto del ghiaccio usa `NIQ`, `niIntroStart`, `niIntro` e `niIntroEnd`. Le dodici lastre sono animate separatamente.

- `SG.beam(ax,ay,az,bx,by,bz,col,w,life,k)`: raggio morbido A->B (modo dello shader con `aR` negativo: alone laterale + anima chiara, estremi sfumati).
- Test: `__cg.bossAtk('beam'|'spin'|'summon'|...)` forza il prossimo attacco, `__cg.sgB` (raggi attivi); script `tools/ser.py out.png` (3 fotogrammi) e `tools/ser2.py [giro]` (controllo numerico).

## Dilago · Persona

Conservare il fiore, il nocciolo con i semi e le proporzioni delle bolle. Le colonie emergono a tempo con gli otto tamburi di `vrIntro`.

- Richiesta: non più un polpo né un animale; organico che ha perso la forma, che dilaga, infetta, si scioglie; tra fluido, virus e frutto. Non rimettere occhi, zampe o tentacoli. Nome uguale in inglese.
- Tutto in `src/src_dilago.js` (marcatori `DL`). Corpo = una mesh deformata nello shader (`DLU`: `uInf` gonfio, `uMelt` sciolto, `uOpen` spaccatura con polpa e nocciolo), non nel batcher. `r.mant/r.eye/r.siph/r.core` restano come agganci di ingresso e armature; `r.ten` sono 8 colonie `{a,g,b}`; `r.pud` macchia. Pose in `dlPose` (gioco, ingresso e bestiario), `dlAnim`, `dlTen`.
- Colori (4.7.1, 26 dicembre 2026, idea di Claude approvata dall'utente): corpo, colonie, macchie e allagamento sono carne livida (`DLC`, `FLM(c)`), il fluo rosa e lime sta SOLO nelle bolle e nel nocciolo. Prima il magenta era lo stesso dei fiori di Persona. Opacita' 0.35 senza trasparenza (`FLK`) = marcatore alfa: lo shader finale usa `FLESHPAL`, che vince sulla palette (`bd*=2.8`), altrimenti alla luce forte la carne torna rosa o arancio. Nel bestiario i colori sono sostituiti in `BXV.pal`. Non schiarire `DLC`: illuminato diventa grigio chiaro e sembra un sasso. Prova: `tools/rev/dilago.py`.
- Idea di Claude: l'attore è la massa. Molle in `dlSp`: `r.sq` schiacciamento a volume costante (scala di `r.mant`), `r.tx/r.tz` inclinazione, `r.wT` larghezza, `r.rp` increspatura quando viene colpito, `r.L` quattro lobi (direzione + ampiezza, `dlLb`, uniform `uL`, larghezza `uLw`). `dlAnim` assegna solo bersagli per ogni mossa. Bestiario: `dlIdle`.
- Sistemi istanziati (creati una volta in `dlIms`, una draw call ciascuno): `DLG` carne (`dlGobs` schizzi, `dlSac` sacche che scoppiano), `DLO` bolle (`dlBub`), colate `DLF` (una striscia deformata nello shader, fronte frastagliato e largo). MAI colate o pose con una sagoma cilindrica e la punta tonda: equivoche. Draw call in arena da 386 a 355.
- `whip`: si alza larga con un lobo sopra ogni corsia segnata, si schianta e cola. `grab`: affonda un lobo a terra, una gobba corre sotto la strada fino al rover, corona di pustole attorno al punto segnato, scoppiano, la gobba riparte. `ink`: quattro gemme crescono e si staccano una alla volta (`dlBud`). `summon`: contrazioni, i rinforzi nascono da sacche. `file`: ostacolo `rovo` = grumi della sua carne con bolle in cima, che pulsano. `volley`: spine su un grumo di carne (tolto `esRim`: sembrava un occhio).
- Notte in fiore: tolto il fiore in cielo, sboccia LUI (`dlPet`, dieci petali di carne in un InstancedMesh, `r.pt`): polline dal cuore verso la corsia sicura, petali che si chiudono, si abbattono e parte la colata.
- Morte (`dlFall`, 3,3 s): si gonfia, scoppia, le colonie saltano una alla volta, si affloscia e si buca come gelatina a retino (8.11.0, modo 14).
- Tempi, danni e larghezze invariati: `impatti.py` .72 colpito, .88 libero; `bosst.py` 28 prove, media 79,6 prima e 78,4 dopo.

## Deriva · Favilla

Niente drago, demone o corna. Il volto è una parabola con un'unica luce. Conservare gli effetti di accecamento e rallentamento.

- Richiesta: un essere oscuro alla deriva, nato da una specie di sonda; le celle solari sono diventate velature spettrali, sfilacciate, cupe. NON deve ricordare un drago, un demone, un diavolo, un toro (niente corna, nemmeno per le varianti), e nemmeno un rover: si deve appena indovinare che lo era. Niente magma o fuoco nel boss.
- Aspetto: manto di lamiere strappate attorno al vuoto che in basso svanisce, parabola rotta con una luce sola al posto del volto, due velature diverse tra loro, due lembi al posto delle braccia. Indizi del rover: mozzo di ruota nel petto (si vede quando il manto si apre), tre maglie di cingolo nel fianco.
- Tutto in `src/src_caldera.js` (funzioni `cd*`): geometria a codice (`cdGeo`, un solo SkinnedMesh, pezzi rigidi), stato `A` in testa al file. Attenzione in `cdGeo`: ogni valore dell'attributo `aG` deve essere un numero (un `undefined` diventa NaN e il bagliore lo allarga in riquadri neri).
- Colori: opacità 0.25 = marcatore alfa, su Favilla lo shader finale aggiunge `GHOSTPAL` (`buildBorder`); nel bestiario la tavolozza si cambia dove si imposta `BXV.pal`. Pozzo in `r.pit`.
- Ingresso `dsIntro` in src_arena (10 s): il pozzo, il battito, i rottami che salgono senza peso, esce di schiena e inclinato girando su sé stesso, la luce prova ad accendersi, la parabola si volta, il grido. Pose in `cdIntroPose`, parametri `b.idep/iyw/irl/izi/ihang/iwf/isp/isc/irib/iey`, orologio di prova `window.__dsT`, script `tools/rev/deriva.py`.
- Idea di Claude: la lampada è un faro vero (`cdCone`: due mesh additive, cono e chiazza a terra, alfa intatta) e comanda gli attacchi. A riposo spazza la strada, nella mira si stringe fino a `BHW`, nel volo finale illumina i punti dove cadono le colonne. Nel suo shader mai `pow` di un numero negativo: diventa NaN e compare un riquadro nero.
- Corpo: celle delle velature più larghe e a fasce, la luce ci corre dentro (`wv`), lembi larghi (sottili e chiari sembravano zampe di ragno). `cdReact`: sobbalza quando è colpita, furia, strattoni della corrente (`b.dw`), lampada che si spegne e riparte (`b.lk`, `b.lmp`).
- `lanes`: `cdLash`, un lembo per corsia parte dalla mano, un'onda lo percorre e schiaffeggia (arriva a .2 come il danno), poi si ritira. `heart`: scia dal petto a ogni pozza (`cdLink`). `summon`: pozzi di buio (`cdWell`). `file`: ostacolo `relitto`, pezzi di velatura. `scream`: maschere viola con la bocca aperta e due archi di suono dietro; MAI una punta bianca in alto (con i buchi degli occhi sembrava un cappuccio). `volley`: lanterna rotta.
- Colpo unico: crepe fredde coi bordi rossi, una luce corre sotto la strada verso il rover, colonne pallide e schegge (`cdShard`) al posto del fuoco; volo più basso, si vede per intero.
- **Morti a retino (approvato dall'utente, 8.11.0).** Ogni boss conserva la sua scena e finisce dissolvendosi a retino, nella propria materia: sabbia, ghiaccio, gelatina, veli (Deriva, modo 15, poi una stella), perla (Numen, modo 16). Vale anche per i boss ascesi, aureola compresa. `AR.chain` fa scoppi a retino (`vxPop`) nei colori del boss, senza fuoco. Durata, ricompense e tempi non cambiano. Funzioni in [Grafica](grafica.md#colpi-e-dissolvenza-vx).
- **Furia a retino (approvato dall'utente, 8.12.0).** `vxRage(e)`: al passaggio di metà vita il boss sprigiona la propria materia (sabbia, ghiaccio, gelatina, veli, perla) con tre onde a terra. Solo aspetto, tempi e danni invariati.
- Candore, Dilago e Deriva muoiono e vanno in furia senza esplosioni di fuoco (`killE`, `AR.chain`, `bsBeh`). Colonne d'arena di Favilla viola.
- Tempi, danni e larghezze invariati: `impatti.py` .72 colpito, .88 libero; `bosst.py` 26 prove, media 68 prima e 64 dopo.

## Numen · Augura

Tutto in `src/src_numen.js` (blocco `NM`); i pezzi sono `n_numen` in `tools/blender/mondi_modelli.py` (tavolozza `N`, posizioni a 1 mm). In `src_arena.js` restano logica, danni, ingresso (`vsIntro`), braccia dell'artiglio e costellazione. L'aspetto è un'idea di Claude, dentro il concept dell'utente (angelo a molti occhi, anelli, ali di fuoco, stella).
- Corpo: tre anelli di pietra (raggi 2.62, 2.0, 1.45), quattro archi istanziati l'uno, ognuno sul suo asse; 56 occhi (`r.ey`, `r.iri`, `r.lids`) che cercano il rover e battono a onda, chi è colpito strizza; quelli di spalle non si disegnano. Al centro `r.ceF`: globo, iride su due strati che controruotano, pupilla che si stringe, palpebre `r.lU/r.lD`. Sei ali, 36 penne in una sola `InstancedMesh`.
- `nmAnim` sceglie la posa (`NP`), `nmPose` la disegna: `al` anelli allineati, `wr` ali davanti agli occhi, `up` ali alzate, `sprd` spalancate, `sp` velocità, `op`/`big` palpebre, `brk` archi staccati e frammenti in orbita (furia). Filamenti = ali su; ninna nanna = ali chiuse, occhi chiusi, anelli piatti che vibrano; costellazione = anelli impazziti.
- Ingresso: scende come disco chiuso, gli occhi si aprono uno alla volta; nel primo piano nessun anello passa davanti all'occhio. I lampi dell'impatto durano meno.
- Morte `nmDie/nmTick/nmFallEnd` (4,6 s): gli archi cadono nell'oceano uno alla volta, le ali si spengono, il grande occhio guarda ancora il rover e si chiude, il corpo si dissolve verso la stella ciano, che resta (8.11.0). `AR.chain` dura 40 scoppi per aspettarla.
- Ascesa: pietra scura e fuoco viola (`r.nfk`), mai rosso. Bestiario: `nmIdle`.
- Prove: `tools/rev/nintro.py` (`T=` istanti dell'ingresso, `D=` della morte), `tools/rev/natt.py` (`A=attacco:passi,...`, `HP=.4` furia, `ASC=1` Ascesa, `CAM=`). Oggetti visibili nell'arena 606 -> 333, chiamate 248 -> 278 e triangoli 103k -> 159k rispetto alla 5.7.0 (contano anche i paesaggi della 5.8.0). Bot su Augura 3/6 (prima 2/7).
- Attacchi (`bsPick` con `b.pl===4`): `fall` (filamenti che ricadono dalla stella uno dopo l'altro, il primo sul rover; sistema `VF`/`vfTick`: anello rosso, curva di 8 tratti `SG.beam`, croce di luce menta all'impatto, FUOCO), `lull` (ninna nanna: archi di `ES.nota` che ondeggiano tutti insieme con un varco che si sposta, TORPORE), `hug` (artiglio: le zampe a lancia si alzano ai lati del punto fissato `b.hgX` e si chiudono a tenaglia, VISCO; in furia due volte), `stars` (costellazione a terra: due catene a zigzag `vsCons`, linee rosse di preavviso e anelli dove tagliano la riga del rover `xc`, poi si accendono, EMP; in furia due), `volley` (`ES.lacrima` dagli occhi, BUIO), `summon`. Ascesa: `nova` al posto di `lull`/`stars` in parte della sequenza, l'arco della ninna nanna usa `abisso`. Niente cariche laterali. Furia: occhi aperti, anello e lame più veloci, stella nella pupilla. Morte: croce di luce enorme, anelli menta, `vsDie`.
- Test: `__cg.bossAtk('fall'|'lull'|'hug'|'stars'|...)`, `__cg.vs` (filamenti in volo, incroci della costellazione, mani, x fissata, stati, cielo, apertura maschera, fase); script `tools/vstest.py [giro]`, `tools/vsseq.py attacco...`, `tools/vespser.py out.png`, `tools/vfall.py out.png`, `tools/vcam.py out.png - attacco|p2...`, `tools/imp4.py out.png 4 kill` (fine del gioco).

## Tracce dei rover caduti

- Fameterna e Candore: nessuna traccia visibile (richiesta dell'utente, 7.8.0). Che fossero rover lo dice soltanto il bestiario. Dilago: sagome scure che si travedono appena nella melma (`r.wr`), mai evidenti. Deriva: si deve appena indovinare. Numen non è un rover: c'era già.
