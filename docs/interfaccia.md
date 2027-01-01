# Interfaccia, navigazione e lingue

## Formato dello schermo

**Tutto schermo su telefono e tablet (deciso, 8.20.0).** Il gioco è sempre verticale. Su computer resta la cornice 9:16 con le bande.

- **Stessa inquadratura per tutti.** Il riferimento è il riquadro 9:16 (`APR`): strada, rover e nemici vi stanno sempre allo stesso posto, quindi la difficoltà non dipende dal dispositivo. Su schermi più stretti si vede di più sopra e sotto, su schermi più larghi ai lati. Prova: `tools/rev/ruota.py`.
- `appFit()` (inizio di game.js) calcola l'area: `APP.w/h/x/y` + variabili CSS `--aw --ah --vw --vh`. Con `FULL` (app nativa o schermo a tocco) va da 0,42 a 3:4, oltre restano le bande (iPad in orizzontale). Tutto il DOM sta in `#app` (centrato, `transform` = containing block).
- Le camere che disegnano tutta l'area usano `APP.w/APP.h` come `aspect`. Sotto 9:16 lo zoom (`APP.z`, in `updateProjectionMatrix`) tiene la larghezza inquadrata e allunga in verticale: non correggere a mano il campo visivo. I fondali devono coprire anche la parte in più.
- Grana del retino, punti a grandezza fissa e sterzo si misurano sul riquadro 9:16.
- Nel codice usare sempre `APP.w/APP.h` (mai `innerWidth/innerHeight`) e nel CSS `calc(var(--vh) * N)` al posto di `Nvh`. Per tacca e indicatore home usare `--pt` e `--pb`, mai `env()` direttamente.

## Testi grandi al centro dello schermo (28 dicembre 2026)

Durante il combattimento il centro dello schermo deve restare libero da testi grandi. Fuori dal combattimento sono ammessi solo per le vittorie, le transizioni e i momenti narrativi importanti.

## Titolo e primo avvio

- La vista `title` NON mostra il rover né la scena della home: nel ciclo, con `state==='menu'&&MV.v==='title'`, `tspFrame` disegna solo la scena `TSP` (costruita alla prima apertura da `tspBuild`, tavolozza `GALPAL`, ~7 draw call): 5 strati di stelle che ruotano a velocità diverse (i vicini brillano), galassia a spirale a due bracci (punti con colori per vertice + nucleo) dietro TOCCA PER INIZIARE, 4 nebulose che respirano e scorrono, 2 stelle cadenti ogni 3-7 s (spente con EFFETTI VISIVI off), camera che deriva piano. Sopra: logotipo SVG animato e sottotitolo `#tTag` (la copertina `og.png` non si usa più nel titolo, resta solo per l'anteprima dei link).
- Galassia: spirale logaritmica a due bracci (`arm(r,k)`), disco fioco, bracci secondari, 16 ammassi rosa, rigonfiamento caldo; due Points con colori per vertice (1 e 2 px, `TSP.galB` brilla) in `TSP.gal` dentro il gruppo inclinato `TSP.gx`, alone ellittico del disco `TSP.disk` e nucleo `TSP.core` (sprite con `scale.set` e `material.rotation` allineati all'inclinazione).
- Dettagli: polvere scura sul bordo interno dei bracci (Points opachi appena davanti al disco), leggera precessione del gruppo `TSP.gx`, due galassie lontane ellittiche, 7 scintille a quattro punte (`TSP.spk`, texture `TSP.s4` fatta una volta, figlie della camera e piazzate in coordinate di schermo ai bordi, brillio con lampo raro), stelle cadenti con scia affusolata (texture) e testa a quattro punte. Impaginazione: logo a 7% dell'altezza, largo il 92% (max 440 px; prima 14,5%: troppo spazio vuoto in alto), che galleggia di 4 px (`tFloat`, dopo l'ingresso), TOCCA PER INIZIARE a 7,5% dal fondo, galassia centrata nello spazio tra i due.
- Uscita dal titolo (`tspGo`, tocco): il logo si ingrandisce e sfuma (`#mvTitle.out`), la camera vola verso la galassia per `TSP.GO`=0,75 s a 60 fps aprendo il campo visivo, sfumatura al nero, suono `SND.home('whoosh')`; poi `tspGoEnd`: `mNav('hub')` con la camera della base che parte più lontana e scende sul rover (`MV.cd/MV.cy` alzati), barra che scende e pannelli a cascata (`.boot` su `#mBar` e sulla vista hub, tolti dopo 1,1 s). Con `prefers-reduced-motion` si passa subito. Test: `/home/claude/rev/tt3.py out.png` (fotogrammi della transizione).

Il tocco sul titolo porta alla base. Il giocatore sceglie quando iniziare la prima corsa. Il tutorial di Robigo usa `tutStart`, `tutTick` e `SV.tut`. Per l'animazione iniziale vedere [Storia](storia.md#inizio).

- Schermata d'attesa (`#wait`): sotto la manina animata la riga `.hints` con due comandi a icona (`.hn`: riquadro `.hi` + verbo `em` + azione `b`): TIENI PREMUTO / SPARA (stessa mano in piccolo che preme, anello `.rg` che si apre e colpi `.sb` che salgono, ritmo 1,2 s come la manina) e TRASCINA / STERZA (mano che scorre tra due frecce `.ar`). Ciano = giocatore (non più il quadratino rosso). Le animazioni CSS stanno su un `<g class="fg">` ESTERNO: la scala e la posizione della mano sono su un `<g>` interno, altrimenti l'animazione le sostituisce. Spente con `prefers-reduced-motion`.

## Base e hangar

- `mNav(v,silent)` cambia vista (animazione `.mv.in`, suono tab), aggiorna barra e camera (`MVCAM[v]` = altezza del punto guardato e distanza; `MV.cy/MV.cd` smorzati). Dopo una corsa `toMenu` torna alla base.

La barra mostra logo, nuclei e opzioni. Dopo la prima visita al casinò compare la polvere di stelle. Sotto il rover si trovano il completamento, l'accesso a Hangar, Raccolta e Bestiario, la striscia dei pianeti e GIOCA o RIPRENDI. Il banco dei premi segue le [regole del casinò](mercante.md#casinò). Per i personaggi consultare [Rover](rover-armature.md).

- Vista `cp` (completamento): obiettivi del momento (`#hObj`, danno nuclei) e lista di `CPW`; ogni riga porta alla schermata dove si fa quella cosa.
- Trofei `hgTro` (modelli `h_trofei` di `mondi_modelli.py`): mensole appese nell'hangar, boss battuti a sinistra (`SV.imp`, base ambra se battuto anche asceso), premi del Casinò a destra. Si rifanno solo se cambia qualcosa, posizioni cotte nella geometria: con tutto sbloccato 23 mesh e 10.800 triangoli, senza ombre.
- Giro della base: scheda 1 GIOCA + PIANETA, scheda 2 COMPLETAMENTO + RACCOLTA.
- Uscire senza la X (richiesta utente: la X non deve essere obbligatoria): schede `#bxD`/`#arD` si chiudono toccando il velo `.bk`, trascinando in giù dalla maniglia `.grab` o dalla cima del pannello (`sheetSwipe`: il pannello segue il dito, chiude oltre 110 px o con un lancio, sennò torna su; il canvas 3D non avvia il gesto) e con Esc; tendina armi `#armDr` col tocco sul fondo; pausa: tocco fuori dal pannello = RIPRENDI (pressione e rilascio fuori, non il tocco che l'ha aperta, `pauseT0`); schermate della home Hangar/Arsenale/Bestiario/Opzioni (`HOMEOUT`): un tocco secco (meno di 10 px, meno di 450 ms) fuori dal pannello torna alla base, il trascinamento continua a ruotare il rover; la mappa è esclusa (lì il tocco sceglie i pianeti). Esc: chiude scheda/tendina, riprende dalla pausa, torna alla base (sulla mappa prima esce dalla vista d'insieme). Test: `/home/claude/rev/out.py`, `/home/claude/rev/pz.py`.
- Pausa (`pauseGame`): il tasto `#pauseB` risponde a `pointerdown` (con un dito che tiene premuto per sparare, il secondo tocco non genera `click`), chiude la tendina armi e rilascia il dito della pista; anche Esc/P da tastiera. Test multitocco con `Input.dispatchTouchEvent` via CDP.
- Zarko fuori dall'oblò è il suo chiosco vero, cotto in una mesh sola (`stBake`). Il pianeta è quello della corsa in pausa o scelto (`stPlanet(i)`, `stPl()`).
- 7.2.4 (richiesta utente: si deve intravedere che passa in lontananza, non vicino): copia lontana `stZarko(1)`, piccola (s .115), senza contorno nero, senza i pezzi minuti, con Zarko il doppio rispetto al banco; passa piano sotto il pianeta, sul cielo libero. Il finale usa la copia vicina `stZarko()`. Prova: `tools/rev/oblo.py`.
- Camera dell'hangar: `MVCAM_H[v]=[punto guardato, distanza, elevazione]` (più orizzontale della vecchia: si vede l'oblò dietro il rover); `MV.ce` smorza l'elevazione. Test: `/home/claude/rev/hg.py out.png` (`VIEWS=hub,ha,ar,bx,op`, `NOUI=1` senza interfaccia, `YAW`), `__cg.hgDbg()`.
- Flag: `tutStart` imposta `SV.tourP=1` solo quando parte il tutorial (giocatore nuovo, mai per salvataggi vecchi); `mNav('hub')` chiama `tourMaybe` (apre dopo 1,25 s, finita la cascata della base, se si è ancora nella base e senza finestre aperte); `tourEnd` imposta `SV.tourD=1`. Uscire dalla base chiude il giro. Guardia di 420 ms tra un tocco e l'altro (il tocco che ha riportato alla base non salta nulla).
- Test: `__cg.tour()` (lo riapre), `__cg.tourNext()`, `__cg.tourS`; script `/home/claude/rev/hub.py out.png` (`EX="()=>__cg.tour()" TS=900,10 NX=1 LANG2=it`) e `/home/claude/rev/tflow.py` (flusso completo con salvataggio nuovo, `REPO` = copia di rilascio).

## Pianeti e icone

- **Pianeti** (`src/src_planets.js`): un modello solo per mappa, volo, striscia della home, oblò e cieli. Sfera calcolata nel gioco (`plSurf`: quote e colori per faccia), pezzi sopra da Blender (`tools/blender/varchi_pianeti.py`, `w_*`). Robigo deserto con canyon, altopiani, arco di roccia e anello di sassi (7.8.1: niente ferro); Manes ghiacciai: cinque crepacci a gradini fino al turchese acceso, catene di picchi e iceberg alla deriva (7.11.0, tema scelto dall'utente, niente volto); Persona maschera con le penne; Favilla placche di crosta col magma nelle fenditure, uno squarcio sul mare di magma, vulcano con colate e fontana (7.11.0, tema scelto dall'utente, niente catene); Augura gorgo, onda che gira attorno e astrolabio.
- Il volto del pianeta si gira verso chi guarda (`plFace`). Mappa più vicina (`gxCamFor`), tavolozza `GALPAL` a 32 colori. `PVC` tiene solo ciò che sta attorno (atmosfera, lune, spore, braci). `plLit` = luce cotta nei colori, per oblò e cieli. Prova: `tools/rev/pianeti.py out.jpg`.
- **Icone** (`icone.png`, `src/src_icons.js`): un foglio solo di 160 icone 48x48 (97 KB), ricavate dai modelli 3D veri con luci, contorno e colori rifatti. Oggetti, armi, luoghi, merce, cartelli del bivio (`b_*`), bivi delle armi e famiglie. **Oggetto o arma nuovi: rilanciare** `REPO=<copia dev> python3 tools/icone.py prova.png` e poi la costruzione. `rgIcon` e `icW` le trovano da soli; elemento `<px-i>`. I segni semplici stanno in `ICON` (game.js); `ICON.combo`, due pezzi agganciati, segna le combinazioni (8.20.1). Un nome mancante fa comparire «undefined»: lo segnala `tools/undef.sh`.
- I cartelli del bivio usano `PXS` (immagine dentro il codice): una tela con immagini esterne non passa alla scheda grafica da file://.

## Partenza e volo

- **GIOCA fa vedere SEMPRE decollo, volo e atterraggio**, anche se il rover è già su quel pianeta (`hubPlay`); un tocco salta il volo. Dallo stesso pianeta si parte dal lato illuminato (`gxLaunch`). Sulla strada il rover arriva dal cielo coi getti (`introLand`, `R.drop`; idea di Claude).
- **Volo corto, 7.7.0 (approvato dall'utente):** ripartendo subito per l'ultimo pianeta raggiunto (`GX.lf`, da quando il gioco è aperto) il volo si vede tutto ma dura 2,3 s invece di 4,6 (`W.co`, `gxPace`, partitura `corto`). Cambiando pianeta torna intero.
- **Striscia del sistema** `#hPlB` sopra GIOCA: i cinque pianeti veri su una riga (`hubSys`, `hsyShot`: modelli della mappa fotografati una volta in un canvas, zero disegno continuo), quello scelto col mirino ciano, bloccati in ombra, etichetta ESPLORA oppure NUOVO in ambra se c'è un pianeta raggiunto e mai provato. Si entra sulla vista d'insieme (`gxOv`), poi un tocco per avvicinarsi.
- La mappa si costruisce 0,7 s dopo l'arrivo in home, così GIOCA parte senza inceppi. GIOCA porta scritto pianeta e record. Completamento su una riga, tre tasti bassi; `#hPz` tolto. Prova: `tools/rev/partenza.py out.jpg`.

La mappa `GX` mostra Cardo. `gxFrame` disegna la scena della mappa durante la selezione o il volo. `gxLaunch` avvia `gxWarp` e `gxWarpEnd` porta a `startRun`. La copia del rover usa `gxClone`. Il passaggio fra pianeti durante una corsa è descritto in [Roguelite](roguelite.md#corsa-unica).

- Per scegliere un pianeta usare le frecce, lo scorrimento orizzontale o il tocco in `#gxTap`. Le tacche `#gxPips` distinguono la posizione del rover in ciano dalla selezione in ambra. `gxFocus` salva la scelta se il pianeta è aperto.
- `gxInfo` mostra stato, record in percentuale quando disponibile, pericolo, moltiplicatore delle essenze, brano e requisiti di sblocco. `#goB` permette di atterrare o riprendere la corsa sospesa sul suo pianeta. Una corsa sospesa impedisce la partenza altrove dalla mappa.
- Vista d'insieme (`GX.ov`, pulsante `#gxOv` SISTEMA/PIANETA in alto a destra della mappa, doppio tocco sullo spazio vuoto, pizzico con due dita, rotella): camera alta (`GXOV` elevazione/azimut) che inquadra le cinque orbite intere nella zona libera sopra la scheda; distanza e spostamento verticale (`setViewOffset`, `GX.oy`) calcolati UNA volta per dimensione dello schermo e altezza della scheda (`gxOvFit`, chiave `GX.ofk`); pianeti ingranditi x`GXOV.ps` (`GX.ps`, usato anche da mirino, freccia del rover, etichette e `gxHit`); passaggio smorzato (`GX.ovk`). Etichette su tutti i pianeti, quella selezionata ciano (`.gxt.sel`). Scheda ridotta a intestazione + ATTERRA (`.gxo` nasconde dati e tacche). Frecce e scorrimento cambiano pianeta restando nella vista d'insieme; il tocco su un pianeta ci zooma sopra. La mappa si riapre sempre sul pianeta; il volo esce dalla vista d'insieme. Test: `/home/claude/rev/ov.py out.jpg` (`WH=larghezza,altezza`).
- Test: `__cg.gx` (stato della mappa), `tools/gx4.py out.png` (i 5 pianeti inquadrati), `tools/gxt.py out.png map|warp|warp2` (mappa o volo; `UNL=n` sblocca, `OFF` tempi dei fotogrammi).

## Opzioni

La retinatura resta attiva. Per la risoluzione adattiva vedere [Grafica](grafica.md).

- Volumi: cursori `.vol[data-vol=mus|sfx]` (0-100 a passi di 5) nella home e in pausa, `SV.mvol`/`SV.svol` (migrati dai vecchi interruttori; `SV.mus`/`SV.sfx` ora derivati: volume > 0), `volSync()` -> `SND.setPrefs(m,s)` con valori 0..1. **Valori iniziali (deciso, 8.3.1):** musica 40, effetti 75 (`VOL0`). Chi aveva ancora i vecchi 80 e 100 passa ai nuovi una volta sola (`SV.volV`), chi li aveva cambiati tiene i suoi. A zero il gruppo tace, code comprese; con entrambi a zero l'audio si sospende ([audio](audio.md)). Pulsante audio rapido della base: tutto muto / ripristina `SV.lastVol`.
- FPS 60/30 (SV.eco), EFFETTI VISIVI (SV.fx). Con SV.fx=false: niente shake, aberrazione cromatica, fovKick, meteo e particelle ambientali; scintille/detriti dimezzati; flash schermo al 45%. Il feedback di gioco resta.

## Lingue

Ogni testo visibile deve esistere in inglese, italiano e spagnolo. Al primo avvio si parte sempre in inglese. La scelta in Opzioni è salvata in `SV.lang` (`en`, `it`, `es`). Usare `NF(n)` per i numeri e il registro informale in spagnolo.

- Lo spagnolo parte dal testo inglese: `src/es.json` = {testo inglese: testo spagnolo}; le battute di Zarko stanno in `src/es_zarko.js`, stessa struttura di `LGEN.ZK`. `build.py` li unisce in `es.js` (circa 140 KB, 58 compressi), scaricato solo da chi sceglie lo spagnolo (`esLoad`, oppure dallo script in testa a index.html). Un testo che manca si vede in inglese.
- Testo nuovo: `$t('italiano','english')` + riga in `src/es.json`. Se contiene valori variabili: `$t(it,en,es)`. Se si CAMBIA un testo inglese va cambiata anche la sua chiave in `es.json`. Nel codice `EN` vale vero anche in spagnolo; `ESD` è il dizionario (null nelle altre lingue).
- Controlli: `node tools/lang/mancano.js` (testi senza spagnolo), `__cg.langCheck()` in spagnolo (Zarko), `tools/rev/lingue.py` (giro delle schermate, tagli e testi mancanti con `window.__esT`).
- Per i dati usare `LGEN` in `src/src_lang.js`. `applyLang` e `lsw` conservano i testi italiani in `__it`. Le battute in `ZK`, `LGEN.ZK` e `src/es_zarko.js` devono avere gli stessi elenchi e segnaposto. Per il testo HTML verificare `data-en`, `data-enh` e `data-en-aria`.

## Bestiario

Mantenere la navigazione per pianeta. Non collegare fra loro versioni dello stesso ruolo. Il dossier distingue incontro, sconfitta e scheda completa.

- `BXV` = giradischi: pedana (`BXV.turn`: disco, anello del colore della creatura, 24 tacche in un `InstancedMesh`, la prima più grande = fronte) che gira col modello (`BXV.piv`). Comandi in `bxvInput`: trascina = ruota (x) e inclina (y, `PMIN..PMAX` attorno a `P0`), lancio con inerzia, dopo 2,2 s di inattività riprende il giro da solo nel verso dell'ultimo lancio e torna a `P0`; doppio tocco = vista iniziale (`BXV.rst`); frecce da tastiera (canvas con `tabindex`). Suggerimento `#bxHint` (sparisce dopo 3,2 s o al primo tocco), riquadro `#bxSz` con la TAGLIA (XS..XL).
- Grandezza: `bxMeas(m,an)` misura UNA volta per modello (`userData.bxm`): cilindro verticale che lo contiene in posa di riposo + 12 pose dell'animazione (sciami che si allargano, sobbalzo) e area media della sagoma da 4 lati (render ortografico 128x128 con `overrideMaterial`, una sola lettura). Stazza `mr` = media geometrica tra radice dell'area (pieno) e ingombro del cilindro. `bxFit`: scala = `BXV.T/mr * bxSzF(mr)` (scarto voluto .85..1.15 in scala logaritmica, `BXSZ`), limitata con ricerca binaria perché il cilindro (+6% di margine) resti nel riquadro a ogni inclinazione permessa. Le forme molto piatte e larghe (cenerario, ombra, fenice, scheggia, boss0) toccano il limite e restano un po' più piccole. Classi di taglia in `BXSZ.cls` sulla stazza reale.
- Camera: `bxCamAt(cam,pitch,ty)` orbita a distanza `BXV.D` attorno al centro del modello.
- Prestazioni: a riposo l'anteprima gira a 30 fps nel ciclo principale (`bxvDraw`); durante trascinamento/inerzia/ritorno un rAF proprio (`bxvRaf`) la ridisegna fino a 60 solo se la vista cambia. Con la scheda aperta la scena della home NON si ridisegna (resta l'ultimo fotogramma: è coperta dal pannello) finché non cambia la dimensione. Anteprima fuori vista (scheda scorsa) = niente disegno (`IntersectionObserver`, `BXV.vis`).
- Test: `__cg.bxOpen(id,yaw,pitch)` (con yaw blocca la vista per gli screenshot), `__cg.bxFit(id)` (k, k voluto, se tocca il limite, stazza, classe), `__cg.bxv` (stato dei comandi), `__cg.bxIds(p)`, `__cg.bxSizes()`.
