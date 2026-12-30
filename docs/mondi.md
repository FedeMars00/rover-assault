# Pianeti, zone e strada

## Temi dei mondi

Decisione dell'utente (dicembre 2026): mondi semplici, riconoscibili a colpo d'occhio. Il dettaglio serve al centro, dove si gioca. Ha la precedenza sulle note più vecchie di questa scheda.

| Pianeta | Tema | Modelli ai bordi (`tools/blender/mondi_scene.py`) |
|---|---|---|
| Robigo | deserto e roccia, solo natura | `r_mesa`, `r_spire`, `r_arco`, `r_lame`, `r_massi`, `r_muro` |
| Manes | ghiacciai, monti di ghiaccio, crepacci | `m_monte`, `m_arco`, `m_crepa`, `glacier`, `seracs`, `shards` |
| Persona | giungla, invariata | |
| Favilla | mondo crepato, vulcani, magma, lapilli, più semplice | `f_vulcano`, `f_faglia`, `f_canne`, `f_lapilli`, `f_muro`, `falls` |
| Augura | oceano, invariato | |

- Zone di Robigo rinominate nella 7.8.0: Dune rosse, Canyon rosso, Valle delle lame, Tempesta di sabbia, Gola sepolta (ponti di roccia), Ossa del gigante (costole d'osso sopra la strada). Nomi proposti da Claude.
- **Archi sopra la strada e gallerie rifatti in Blender, come bordi e arene (richiesta dell'utente, 8.18.0; i disegni sono di Claude).** Funzioni in `mondi_scene.py`, x 0 = centro della strada; nel gioco `ptArch` e `ptOver` (`src/src_path.js`).

| Dove | Modello | Cos'è |
|---|---|---|
| Robigo, Gola sepolta | `r_ponte` | ponte naturale a fasce di arenaria che sporgono una sull'altra |
| Robigo, Ossa del gigante | `r_costole` | coppia di costole e cinque vertebre; passo 17 fisso, la spina dorsale è continua |
| Manes, Grotta dell'aurora | `m_volta` | lastre di banchisa, neve sopra, ghiaccioli sotto |
| Persona, Radici giganti | `p_radici` | tre radici attorcigliate, muschio, liane in fiore |
| Persona, Palude luminosa | `p_steli` | due steli con la campanula accesa |
| Gallerie di Manes e Persona | `m_galleria`, `p_galleria` | moduli da `PTSEG` 10 senza giunta |

- Luce libera: archi |x| 6,3 e niente sotto y 10,8, altrimenti coprono la strada; gallerie |x| 4,45. Le altre zone non hanno archi sopra la strada. Canyon e ponti dei passaggi sono ancora quelli di prima. Prova: `archi.py`.
- La tavolozza di ogni pianeta in `mondi.py` ha 16 posti (4 bit): per un colore nuovo si riusa un posto libero.
- Anche ponti, sbarre delle gallerie, bordo delle arene e oggetti che cadono sono di roccia, ghiaccio o basalto.
- `r_muro` e `f_muro` usano il profilo `CLN`, che non sporge mai: una faccia rivolta in giù verso la strada diventa quasi nera.
- I modelli con costruzioni e macchine (`r_pump`, `m_city`, `f_lamps` e simili) restano in `mondi_scene.py` e `mondi.json` ma dalla 7.8.1 non vanno nel gioco (elenco `FUORI` in `mondi.py`): 490 KB in meno. Per rimetterne uno toglierlo da lì e rigenerare.

## Augura

Conservare la lingua di sabbia scura, il mare lilla ai lati e l'orizzonte libero. Escludere isole, scogli, guglie, archi in pietra, fontane di luce, barca e pilastri d'arena. Le vecchie scene `a_*` non sono attive.

- `umAll` (game.js, dentro `umC`): sabbia scura in mezzo con increspature del vento corte e spezzate (lunghe e continue sembravano onde), bagnata vicino alla riva, orlo di schiuma, poi il mare. `umS` = riva: sempre oltre |x| 4, con insenature ferme e risacca. Alfa 1 = tavolozza normale, .25 = tavolozza lilla del mare.
- La tinta della sabbia tende al bruno apposta: col viola del mare si leggeva come acqua. Tolta la scia a V, tornano i segni dei cingoli (`TKS[4]`) e la polvere. Onde solo ai lati.
- `UMB` in `game.js` usa `umG` per l’altezza e `umC` per il colore della strada, del terreno e delle piastrelle laterali. Il centro resta piatto. `umL` legge l’intensità della luce per evitare chiazze rosse sul mare.
- Zone = stati del mare (`WVAR[4]`, `sea` altezza in metri, `tsu` frequenza): Bonaccia, Onda lunga, Creste bianche, Mare aperto, Acqua alta, Pioggia di stelle.
- Tsunami `umTsu`: una mesh a z -186, dura 18 s, ogni 14-26 s, corre di lato e riaffonda; mai durante un boss. Prova: `__cg.tsuNow(t)`.
- Passaggi stretti = due pareti d'acqua (`onde`), sperone del bivio e bordo delle arene = onde che si arricciano (`umOnda`, 8.16.0; idee di Claude).
- Prove: `tools/rev/oceano.py`, `PL=4 aperta.py`, `bivio2.py`.

## Cieli e orizzonti

- `src/src_sky.js` (blocco `SK`): `SKD` (per pianeta: aria all'orizzonte `h` = colore della nebbia, sfumatura `g`, sagome `a`/`b`, luci `e`, pianeta `n`), `skyBuild(i)`. UNA mesh ferma (sfumatura, sagome, stelle a quattro punte) più un pianeta vero (`stPlanet`): 3 draw call, le stesse di prima (tolti `skyOrb` e l'anello, che restano in memoria per la tempesta).
- Il pianeta in cielo è SEMPRE il prossimo della corsa: Manes da Robigo, Persona da Manes, Favilla da Persona, Augura da Favilla; da Augura si vede Favilla, da dove si arriva.
- All'orizzonte ciò che il pianeta faceva: Robigo mesa e pinnacoli; Manes solo creste di ghiaccio; Persona chiome e un albero-volto; Favilla due vulcani con le colate e coni bassi; Augura mare di essenza, una schiena ad archi, isole sospese (nessuna civiltà).
- In mezzo, dove nascono i nemici, l'orizzonte resta basso (`vl`). Il cielo non è mai più chiaro né più mosso della strada.
- Numen (`SKYE`) si vede su tutti e cinque i pianeti, sempre più grande; su Augura sta nel punto dei filamenti (ora lilla, al massimo 9) ed è lei che si stacca e scende: vedi [Numen](boss.md#numen--augura).
- Argini calmati: una tinta in luce e una in ombra, niente macchie né strisce. Neve di Manes più azzurra, così la strada e i nemici chiari si staccano; mai verso il ciano (è del giocatore).
- Prove: `tools/rev/vedute.py` (30 zone), `cieli.py`, `cieli_boss.py`.
- **7.2.3, sfondo più calmo della strada (richiesta utente, vale per ogni cosa nuova ai lati):**
  - contorno nero solo per ciò che sta sulla strada (`rd` nello shader finale, entro 4,4 m); ai lati è lo stesso colore più scuro e oltre i 34 m sparisce. Nelle arene dei boss resta nero ovunque;
  - particelle d'ambiente meno della metà, luminose e senza bordo; niente linee di velocità ai lati nel tratto normale; felci larghe e rade; mare di Augura senza creste accese; suolo ai lati di Favilla più chiaro della strada;
  - CORRETTO: un oggetto appena nato in fondo (`edPut`) per un fotogramma compariva in mezzo alla strada (matrice ancora vuota). Prova: `tools/rev/bordo_strada.py`, deve dare tutti zeri.

## Luoghi e bordi

- Prima: gli stessi modelli sparsi a caso su un anello di 170 m, quattro zone su sei quasi uguali. Ora ogni zona è UN luogo (`EDZ` in `src/src_edge.js`, blocco `ED`), fatto di scene che passano una volta, con aria tra l'una e l'altra.
- **Regista** (`ED`): `edNext` pesca la scena da un mazzo mescolato, scambia i lati, aggiunge il riempitivo solo dove non copre un protagonista (`EDV` 8 m liberi davanti). Ogni due mazzi una scena ospite di un'altra zona del pianeta, solo se le geometrie sono già pronte. Livelli con `L.st=1`: dietro la camera l'oggetto si butta (`edDrop`). Sull'anello restano solo terreno e orizzonte (`r`).
- Scena = `'lunghezza modello>distanza modello<distanza'` (> lato principale, < altro lato, `lk` = lati fissi). Posa di ogni modello in `EDM` (x, scala, quanto si gira verso chi arriva, metà lunghezza, quota, ondeggio, mezzo giro).
- Modelli a nastro, da ripetere al passo giusto: `r_muro` e `f_muro` 17.
- Favilla: il basalto usa i viola freddi di `GHOSTPAL` (`PYB.om`, marcatore 0.25) contro il suolo caldo, altrimenti sparisce nel buio. Augura: tolti gli ultimi rossi e verdi (rilievo del bivio, mare capovolto, stelle cadute).
- Costo: circa un quarto di triangoli in meno in scena, draw call 77-88 (prima 83-97). `game.js` +186 KB compressi. Geometrie delle zone della corsa pronte prima di partire (`edWarm`, chiamata da `ptWarm`: fino alla 7.8.0 il richiamo mancava e si costruivano al cambio di zona).
- Prove: `PL=0..4 Z=0,1.. N=4 python3 tools/rev/luoghi.py out.jpg`; ritratti `python3 tools/rev/modelli.py out.jpg nome,nome`.
- **Persona faceva crescere:** `p_house` case-albero, `p_glass` serra sfondata, `p_masks` volti di legno, `p_gourd` ultimo raccolto. Alberi, muro e radure ridotti; rispettano le radure dei santuari.
- Fabbrica: `tools/blender/mondi.py` (attrezzi) + `mondi_modelli.py` (i modelli) -> `src/src_worlds.js` (blocco `WM`, 289 KB: valori a differenze in 1-2 byte). `python3 tools/blender/mondi.py r_pump` rifà solo quello (gli altri da `mondi.json`). Colori: gli stessi dei bordi vecchi, già tarati sulla tavolozza (massimo 16 per pianeta). Fogli aperti (`drift`) devono guardare in su.
- Gioco: i modelli entrano in scena da `edPut`; pezzo mobile = gruppo `mov` + perno in `WMV`, una matrice per livello (`wmMove`, `L.mv` in `bdMat`).
- Costo: 1-3 mila triangoli l'uno, scena +10%, draw call in corsa 154-188 (prima 127-177). Prove: `PL=0..4 python3 tools/rev/paesi.py out.jpg` (zone), con `M=r_pump,...` ritratti isolati.

## Strada e zone

Mai disegnare le corsie. La strada si fonde con il terreno su tutti e cinque i pianeti. La zona cambia mentre si guida. Per Augura valgono le indicazioni all'inizio di questa scheda.

- `OPN=[0,1,2,3,4]`: niente righe né bordi luminosi in tutto il gioco. Ogni pianeta ha la sua voce in `OPE` (game.js, sopra `drawGround`): tinta del suolo attorno (`o`, `k`, `m`), solchi (`ru`, `ra`), cordolo (`sh`, `w`), quanto il terreno invade (`n`), segni propri (`mk`) e bordo (`ed`).
- Prova: `PL=1..4 python3 tools/rev/aperta.py` (strada, inseguimento, tempesta, mini boss, boss, bivio): nessun errore.
- `ptShift(k)`: i bordi vecchi passano in `BDO`, escono dietro la camera e si buttano; i nuovi nascono oltre la nebbia (z sotto -100). Il suolo nuovo ha un **confine** che scorre col mondo (`ZF`, 8.16.0): più vicino il disegno vecchio, oltre quello nuovo, con un bordo a chiazze; prima affiorava sotto il rover in 2,4 s, luci e nebbia sfumano (`ptEnvTick`). Niente dissolvenza nera. Geometrie preparate a inizio corsa (`ptWarm`); picco misurato sotto 8 ms.
- Gli archi sopra la strada stanno a y 11-13 con i pilastri oltre |x| 6,4: più in basso coprono la strada.

Per ogni zona nuova aggiornare `WVAR`, `LGEN.WVAR`, `ZK.zone` e le [traduzioni](interfaccia.md#lingue).

## Bivi

Il ramo abbandonato non deve rispecchiare quello scelto né ricongiungersi. La fisica resta su una strada dritta. La curva è nello shader `bendW`. Preservare la modifica di `THREE.ShaderChunk.project_vertex`. Per la scelta del percorso vedere [Roguelite](roguelite.md#percorso-per-pianeta).

- **Rifatti nella 8.16.0 (richiesta dell'utente: «migliorare molto le transizioni e i modelli 3D»; le soluzioni sono idee di Claude).** Tolti il monte centrale stirato dallo shader, le frecce a terra e il palo dei cartelli.
  - **Sperone** `r_prua`, `m_prua`, `p_prua`, `f_prua` (`tools/blender/mondi_scene.py`): la stessa materia del bordo delle arene. Alto al massimo 3,2 m, senno' copre il rover che ci passa accanto. Le due lastre dei cartelli sono il pezzo `mov`: rientrano a 10 m dal rover. Su Augura è un'onda (`umOnda`).
  - **Spazio in mezzo in metri veri**: ciò che ha x + `BNM` (1600) resta rigido fra le due strade e segue la quota tutto intero (`bO` = origine dell'istanza). Così si usano i modelli del pianeta (`PBS`) e i cumuli del bordo (`ptWm`). Mezza larghezza libera a distanza d: .95 + .47·`bdF(d)` (2,6 m a 20 m, 10,8 m a 42 m).
  - **Terra di mezzo** (`pbHill`, `pbMidMat`): stesso materiale del suolo, colline basse; su Augura è mare con la schiuma sulle due rive. Sassi, neve o ciuffi lungo le sponde (`pbSponda`): tutto oltre x .97, altrimenti si stira quando la strada si riallarga. Bordo interno mosso nello shader (`e`).
  - **Ogni strada mostra già dove porta**: suolo della zona di arrivo da 15 m dopo la punta (`zfFork`) e una sua scena sul lato esterno (`pbMouth`). Si prepara un pezzo per fotogramma (`pbJob`) finché il bivio è nella nebbia.
  - `pbBack`: fondo color nebbia sotto l'orizzonte, prima in salita si vedeva il vuoto nero.
- `bendW`: prima della scelta metà sinistra e metà destra del mondo seguono ognuna il proprio ramo. Alla scelta (`pbTag`) tutto ciò che sta alle coordinate normali segue, intero, il ramo scelto. Cio' che resta sull'altra strada o in mezzo è spostato di `BNO` 800 m in x: lo shader lo riconosce, toglie lo spostamento e lo piega con la regola di prima. Niente si ripiega e niente si richiude.
- Altra strada: `PB.al` (suolo, terreno, bordo esterno: 3 mesh con le stesse griglie, accese solo dopo la scelta, un filo più basse), sponda e colline fino a `BNL` 88 m, bordi con `o.ob`. I bordi dell'altro lato oltre 88 m (fuori vista) diventano il lato interno della propria strada (`o.gw`: affiorano dal terreno).
- Strada propria: bordo interno `e` da .95 a -4.25 tra `BNW0` e `BNW1`. Lo spostano solo strada e guide (riconosciute dalla quota: suolo 0, terreno -.08, guide .04): un oggetto NUOVO largo quanto la strada a quelle quote verrebbe stirato.
- Curva `bdF`/`bdG`: pendenza che cresce a S fino a `BNK` .47 in `BNC` 42 m (attacco e uscita morbidi). Rollio proporzionale alla curvatura, sguardo in anticipo da `PBZ`, sterzo automatico graduale. `pbOff` a `BNE` 108 m.
- Costo a metà curva: 69-106 draw call (8.12: 72-99); passo più lungo quando il bivio nasce 0,5-5 ms (prima 1,6-6,8). Prove: `python3 bivio2.py out.jpg pianeta .1|.5|.9 -1|1 z1,z2,...`, `bivio_costo.py`.
- Il suolo ha griglie fitte SOLO durante il bivio (`pbGeo`/`pbOn`/`pbOff`). Oggetti a z < -190 (astro, stelle, vulcani) non si piegano. Gli ShaderMaterial propri vanno piegati a mano (`THREE.ShaderChunk.bend_pars` + `bendW(...)` + uniform `uBd:{value:BND}`, come `SG`); raggi lunghi con due soli vertici restano dritti: per questo niente nemici in curva.

## Meteo

- `WV.amb` e `WV.wx` scalano frequenza di particelle ambientali e meteo.
- `weather()`: su Robigo (`PL.amb==='dust'`) nessun evento meteo (il mulinello di sabbia ai bordi strada è stato rimosso).
