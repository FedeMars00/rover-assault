# Varianti della strada, dei bivi e dei bordi

**Archivio.** Questi appunti possono contenere indicazioni superate. Consulta la scheda corrente [«Pianeti, zone e strada»](../mondi.md) o torna allo [storico](README.md).

## Augura e' solo un oceano, 7.3.0

[Fonte alla riga 10](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/mondi.md#L10)

> - Tolti dal gioco: riva, scogli, archi, guglie, isole, fontane di luce, barca, scene `a_*` (anche dai modelli: `mondi.py` le salta), pilastri dell'arena, mare capovolto, stelle cadute in acqua, segni dei cingoli. Non rimetterli.
> - `UMB` in game.js: una formula sola (`umG` altezza, `umC` colore) per strada, suolo (`groundMat`/`edgeMat` con `uS`) e piastrelle ai lati (`umSeaMat`). In mezzo (|x|<4,4) l'acqua e' piatta, con solo il filo delle creste; ai lati le onde salgono sopra la quota della strada, mai sotto. `umL`: conta quanta luce arriva, non il colore (il controluce caldo faceva chiazze rosse).

## Luoghi e scene, 6.3.0

[Fonte alla riga 42](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/mondi.md#L42)

>   - Augura: calice, schegge di cielo, quattro isole coi resti degli altri mondi, scheletro del gigante, palpebra che sbatte, albero d'essenza.

## Civilta' cadute: modelli in Blender ai bordi, 5.8.0

[Fonte alla riga 53](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/mondi.md#L53)

> - **Augura, nessuna civilta':** `a_shell` conchiglia, `a_ribs` arcate d'osso, `a_relics` resti pietrificati degli altri quattro mondi che tornano a galla e girano piano.

## Strada libera su tutti i pianeti, 5.5.0

[Fonte alla riga 60](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/mondi.md#L60)

> - Robigo: terra battuta. Manes: viale di lapidi sepolto dalla neve. Persona: sentiero di terra della tribu', pietre piatte, foglie, ciuffi ai lati (la terra copre TUTTA la larghezza giocabile: piu' stretta sembrava che si potesse stare solo al centro). Favilla: cenere su lastre di basalto, braci. Augura: superficie scura con cerchi come sull'acqua, polvere di stelle ai lati.

## Strada fusa col terreno, 5.2.0

[Fonte alla riga 64](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/mondi.md#L64)

> - Pianeti in `OPN` (per ora solo Robigo): niente righe ne' bordi luminosi (`railMat.visible=false`), suolo attorno della stessa tinta della strada (`OPG` meta, `OPC` attuale, segue zone e `groundTint`), bordi di sabbia sparsa e solchi di vecchi cingoli (`opnEdge`, dentro `drawGround`).
> - La logica resta a cinque corsie: posizioni, attacchi e segnali non cambiano. Provato su strada, inseguimento, tempesta, mini boss, boss e bivio (`tools/rev/aperta.py`).
> - Per aprire un altro pianeta: aggiungerlo a `OPN` e dare a `opnEdge` i suoi segni (neve pestata, terra battuta, cenere, essenza).

## Sei zone per pianeta e cambio mentre si guida, 3.0.0

[Fonte alla riga 69](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/mondi.md#L69)

> - Zone nuove (`WVAR[p][4..5]`, campo `ar`, modelli in `PTAR` di src_path): Ferrox Fonderia sepolta, Ponte dei relitti; Nivalis Lago sottile, Grotta dell'aurora; Viridia Radici giganti, Palude luminosa; Pyros Orlo del cratere, Foresta di cenere; Umbra Mare capovolto, Pioggia di stelle. `b` = zona di cui usano i conteggi dei bordi (`ptLay`).

## Dopo il bivio si resta sul ramo, 3.12.0

[Fonte alla riga 83](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/mondi.md#L83)

> - Tutto dipende dalla distanza dal bivio `d` (non dal tempo), nello shader `bendW`: curva fino a `BNC` 38 m, poi dritto (`bdF`); fino a `BNM` 34 i due rami sono separati dal rilievo; tra 34 e 46 il bordo del pianeta si accosta al ramo, che resta largo due corsie; da `BNW0` 48 a `BNW1` 84 le altre corsie riaffiorano dal bordo interno e la strada si riallarga. `pbOff` a 89 m: davanti e' gia' tutto dritto, nessuno scatto.
> - `u` (`PB.u`) vale solo da interruttore del lato scelto (0->1 tra -9 e 7 m). Tra 31 e 47 m cio' che sta dall'altra parte scende sotto il terreno (l'altro ramo non si vede tornare indietro).
> - Il rover e' tenuto nelle corsie esistenti (`PT.lim`=`PB.lm`, si allarga con la strada); la tappa dopo aspetta la strada intera (`runLen`), i nemici nuovi `BNW1-24`. Velocita' sul ramo 11-14: circa 7 s dal bivio alla strada intera.
> - Prova: `ZS=-10,6,16,... python3 fkshot.py out.jpg pianeta .1|.5|.9 -1|1`.

## Strada che curva o cambia quota, 3.3.0

[Fonte alla riga 90](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/mondi.md#L90)

> - Oltre il punto z del bivio la meta' sinistra del mondo segue il ramo sinistro e la destra il destro (transizione in |x|<.95 = `BNX`, dove sta il rilievo `cuneo`: modello stretto che lo shader allarga). Superato il bivio la vista e' presa dal rover (tangente alla curva) e `u` 0->1 riporta tutta la strada sul ramo scelto.

## Varianti del mondo

[Fonte alla riga 95](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/mondi.md#L95)

> - `WVAR[pianeta]`: 4 zone coerenti col bioma; `worldRoll(i)` ne sceglie una diversa dalla precedente, `worldApply(i)` ridisegna terreno (`drawGround`, motivi dunes/cracks/lava/icecrack/patches/veins/speck), sfondo (`buildProps` con `WV.mix`, `pk`, `ps`, `px`), bordi (`bdLayer` con tag: conteggi `WV.bd[tag]`, altezze `WV.h[tag]`; tag preceduto da `=` = conteggio già scalato per layer accoppiati), nebbia, luci, sole, astro/anello e tinta (casuali solo se `WV.rnd`).
> - Chiamata in `startCycle`: al primo giro dentro l'intro, poi a ogni giro con dissolvenza dal nero. Il banner mostra `Giro N · <zona>`. Menu e selezione pianeta usano `WV0` (zona base).
> - Viridia = giungla (niente funghi): props `tree` (albero alto con contrafforti, chioma a due strati in `userData.sway`, liana), `palm` (tronco ad arco, 5 fronde), `fern` (4 foglie + fiore tossico); bordo `acc` = ciuffi di felci (3 foglie per ciuffo nello stesso InstancedMesh) + fiori, `far` = alberi della giungla (tronco + 2 chiome). Zone: Sottobosco, Giungla profonda (ex Fungaia, chiave di `ZK.zone`), Palude acida, Foresta fitta, ognuna col suo `mix`.
> - Umbra = "fine del mondo" ispirata al Third Impact SOLO come atmosfera (niente figure o elementi riconoscibili di Evangelion): mare cremisi (suolo 0x7a1020, palette con marrone/cremisi, menta, arancio filamenti; viola e rosa tenuti per i nemici), campo di croci di luce menta (bordo `fine` = aste + traverse in 2 InstancedMesh, `far` croci alte, prop `cross`), sfere rosse su cumuli (`orb`), increspature ad anello (`patch`), stelle a quattro punte (`spark`), isole sospese. Cielo: `skyFil(n)` costruisce una volta per zona due mesh additive statiche (alone e anima) di filamenti che ricadono da un punto + stelle (`SKYF`, `WV.fil` = numero di filamenti). Zone: Riva cremisi, Campo delle croci, Cielo spezzato, Arcipelago sospeso (chiavi di `ZK.zone`). Il rosso vivo 0xff2a2a resta solo per il pericolo.

## Ferrox — bordo rifatto da zero

[Fonte alla riga 106](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/mondi.md#L106)

> - `fhBorder` (sostituisce il ramo `rock` di `buildBorder`): 14 famiglie, ognuna UN modello con colori per vertice (`fhGeometry`, cache `FHB.geo` con chiavi `fx_*`) in UN InstancedMesh (14 draw call), materiale opaco condiviso, niente ombre ne' luci. Convenzione: x locale = distanza dalla strada (0 lato strada), z lungo la strada; a sinistra `ry`+PI cosi' il fronte guarda la strada; quello sotto y=0 e' sepolto.
> - `fhGeometry`: `add(geo|chiave, colore, ...)` accetta anche geometrie proprie con attributo colore (moltiplicato), `add.M` = matrice del gruppo; helper locali `B` (box), `CY` (cilindro), `S` (trave da A a B), `G` (gruppo ruotato: relitti ribaltati, torri inclinate). `fhField(w,d,nx,nz,f)`: campo di altezza con colori per vertice (dune: faccia sopravvento chiara, cresta, faccia di frana `SLIP` in ombra, increspature; bordi sotto il suolo per non vedere i rettangoli).
> - Famiglie (vicino -> lontano): `edge` argini di sabbia lungo la strada, `drums` fusti, `scrap` trave a doppia T, lamiere, cartello di pericolo, ingranaggio, `pipe` condotta spezzata con volantino, `tire` ruota da camion da miniera, `dune` dune a mezzaluna, `wreck` dumper ribaltato, `crane` gru crollata, `shed` capannone a portali con lamiere, `tanks` serbatoi (uno accartocciato), `factory` facciata a due piani con angolo crollato, tetto a shed, insegna, duna addosso, `stacks` ciminiere (una spezzata e inclinata), `tower` castello della miniera con ruote dei cavi, `sea` mare di dune all'orizzonte. Fasce `bands` (x, scala, rotazione casuale) e conteggi `layouts` per zona (base, Dune di ruggine, Canyon rosso, Cimitero di rottami, Tempesta di sabbia).
> - Colori: sabbia scura (`SAND` 0x8e562e ecc.: piu' chiara finisce sul giallo della palette), cemento marrone (`conc` 0x7a5640: il grigio caldo finiva sul rosa). Costo: ~45-55 mila triangoli di bordo (anelli `GEO.fhRing` a bassa risoluzione, fusti a 6 lati), 14 draw call. Test: `__cg.zoneSet(k)` (zona fissa), `__cg.fhStats()` (triangoli e istanze per famiglia), script `/home/claude/rev/fb.py out.png` (`Z=0,1,2,3` zone, viste di gioco e laterali, `REPO=/home/claude/dev`), `fperf.py`.

## Nivalis — bordo rifatto da zero

[Fonte alla riga 112](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/mondi.md#L112)

> - `nvBorder` (sostituisce il ramo `ice` di `buildBorder`): stesso sistema di Ferrox. Parti comuni estratte: `fhTools(seme)` (B, CY, S, G, sm, edge, rr) e `fhPlace(prefisso,modelli,conteggi,fasce,schiacciati,mat,gmat)` (usato da `fhBorder` e `nvBorder`). `fhGeometry` ha un secondo buffer: i pezzi aggiunti con `add.G=1` (helper `glow(a,fn)`) finiscono in `geo.userData.glow` (chiave `<id>_g`) e `fhPlace` ne fa un secondo InstancedMesh con le stesse posizioni (scorre identico in `bdUpd`), materiale `NVB.gm` MeshBasic che respira (`bdUpd`: 0,56..1).
> - Famiglie (chiavi `nv_*`, vicino -> lontano): `edge` banco di neve con crosta azzurra, `shards` grappoli di prismi di ghiaccio, `stele` lastra antica con spirale e rune luminose + due pietre runiche, `cols` colonnato spezzato con rocchi caduti e architrave, `head` testa colossale sepolta fino al mento (elmo a corona con rune, occhi luminosi, naso, crepe, ghiaccioli), `runewall` parete di ghiaccio con incisioni rupestri scavate in blu (cacciatori con lance, bestia cornuta, onde, punti) + spirale e sole luminosi, `drift` sastrugi, `arch` porta antica con architrave crollato a meta', chiave di volta luminosa e tenda di ghiaccioli, `glacier` lingua di ghiacciaio con fronte a colonne e crepacci, `seracs` torri di ghiaccio, `henge` cerchio di pietre con altare a spirale, `temple` tempio a gradoni inghiottito dal ghiaccio (santuario con sigillo, obelischi), `colossus` guardiano incappucciato di 13 m nel ghiaccio fino alla vita (bastone col cristallo, occhi), `range` catena montuosa all'orizzonte. Conteggi per zona in `layouts` (base, Distese di brina, Bufera, Ghiacciaio, Bosco di ghiaccioli).
> - Colori: pietra grigia SCURA (`ST` 0x66666e ecc.: piu' chiara al sole finiva sul bianco della neve), neve con ombre azzurre (`SNB/SNS/SND`), ghiaccio `IL/IC/IM/ID/IK`, rune viola `RN` (MeshBasic: palette 7a5cff; mai rosso ne' giallo). Incisioni scure = solchi (`IK`/`GR`), luminose = rune magiche.
> - Costo: 20 draw call di bordo (14 + 6 rune), circa 75 mila triangoli di bordo (scena di gioco ~105-115k, come Ferrox); sfondo `buildProps` ridotto come su Ferrox. Test: `__cg.fhSolo(id)` (mostra solo una famiglia), `__cg.fhAt(id)` (posizione dell'istanza piu' vicina), `__cg.fhStats()` (ora anche il raggio: null = NaN), script `/home/claude/rev/nbp.py out.png` (ritratti per famiglia, `F=` elenco, `Z=` zona), `nb.py` (viste di gioco, `Z=0,1,2,3`), `nperf.py`.

## Viridia — bordo rifatto da zero

[Fonte alla riga 118](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/mondi.md#L118)

> - `vrBorder` (sostituisce il ramo `tree` di `buildBorder`): famiglie `vr_*` con `fhGeometry`. Terzo buffer in `fhGeometry`: i pezzi con `add.G=2` (helper `oc(a,fn)`) vanno in `geo.userData.alt` (chiave `<id>_o`) disegnati con `VRB.om`, MeshStandard con opacita' 0.25 SENZA trasparenza = marcatore nel canale alfa: nello shader finale (`PP.mC`, uniform `op`) i pixel con alfa 0.2..0.3 aggiungono alla palette del pianeta i blu `OCEANPAL0` (la palette di Viridia non ha blu). Lanterne `add.G=1` (`lit`) con `VRB.gm` MeshBasic, stesso marcatore, respira in `bdUpd`. Non usare opacita' 0.25 su altri materiali opachi.
> - Posa propria: prima le radure `VRB.clear` (conteggi `sanct`/`pagoda`, alternate sui due lati e distribuite sull'anello), poi la giungla per famiglia a passo regolare saltando le radure entro la mezza larghezza `bands[k][5]` (felci 3,4 m attorno al sentiero, alberi/muro ~9 m).
> - Famiglie: `edge` argine di muschio, `fern` felci a fronde di rombi (`frond`), orecchie d'elefante (`ear`), fiori tossici rosa, `roots` tronco caduto muschioso con radici ad arco, `tree` albero gigante (contrafforti, fico strangolatore, chioma a 7 blocchi, liane, epifite), `palm` palme inclinate verso la strada, `bamboo` boschetti di bambu', `wall` muro di chiome fitto, `canopy` tetto della foresta all'orizzonte, `pond` pozze acide con ninfee e canne (solo Palude acida), `hokora` piccoli santuari di passaggio. Radure: `sanct` (prato, sentiero di ghiaia con pietre, torii blu con kasagi nero, corda e shide, due guardiani di pietra, quattro lanterne di pietra accese, honden laccato su zoccolo con pareti shoji, tetto a due falde con chigi e katsuogi, shimenawa, campana, lanterne appese, muschio e liane) e `pagoda` (pagoda di 5 piani con tetti a punte rialzate, campanelle e guglia ad anelli). Ogni radura ha la giungla ai lati (`frame`). Conteggi per zona in `layouts` (base, Sottobosco, Giungla profonda, Palude acida, Foresta fitta).
> - Sfondo `buildProps`: su Ferrox, Nivalis e Viridia lontano (x 18-30) e ridotto, anche dopo il riciclo.
> - Costo: ~224 draw call in corsa (prima 229), ~112 mila triangoli in scena (prima ~65 mila). Test: `/home/claude/rev/vbp.py out.png` (`PL=2 PRE=vr_`, ritratti per famiglia), `nb.py` con `PL=2`, `vperf.py`.

## Pyros — bordo rifatto da zero

[Fonte alla riga 125](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/mondi.md#L125)

> - `pyBorder` (sostituisce il ramo `lava` di `buildBorder`): famiglie `py_*` con `fhPlace`; la lava e' nel buffer `add.G=1` disegnato con `PYB.gm` (MeshBasic SENZA nebbia, pulsa in `bdUpd`). Famiglie: `edge` argine di basalto con crepe accese, `rocks` rocce aguzze con vene di brace, `stream` ruscello di lava (alveo di crosta, nastro incandescente `LAV.a` giallo al centro e arancio ai bordi, croste che galleggiano), `falls` cascata di lava da una rupe in una pozza, `columns` colonnato di basalto esagonale, `vents` fumarole con bocca accesa e zolfo, `bones` costole d'un drago fossile ad arco con vertebre e una pozza di lava (eco del boss), `ridge` dorsale con fenditura accesa, `range` catena all'orizzonte con vene di lava. Conteggi per zona in `layouts` (base, Campi di basalto, Fiumi di lava, Bocche vulcaniche, Colonnato nero).
> - Vulcani: NON scorrono (all'infinito): fondale fermo `PYB.bk` (2 InstancedMesh, corpo + lava) a z -225..-275 sul bordo dell'orizzonte, 3 vulcani (4 nelle Bocche vulcaniche); i corpi finiscono nella nebbia e diventano sagome rosso scuro sul cielo nero, colate e cratere restano accesi. `buildBorder` toglie il fondale al cambio di zona o pianeta.
> - `pyTick(dt)` (accanto a `bdUpd` nel ciclo di gioco): eruzioni ogni 4-8,5 s (2,2-4,5 nelle Bocche) su un vulcano a caso: lampo `SG.flash`, bombe di lava e pennacchio con `SG.add` (tondi). Meteoriti `MET`: 3 oggetti costruiti una volta (testa + due scie coniche additive, senza nebbia), uno ogni 3-8 s, attraversano il cielo in diagonale e lasciano scintille (solo con EFFETTI VISIVI); spenti fuori da Pyros.
> - Costo: draw call in corsa ~210 (prima ~208), ~84 mila triangoli in scena (prima ~42 mila). Test: `__cg.erupt()` (eruzione e meteorite subito), script `/home/claude/rev/erp.py out.png` (6 fotogrammi di gioco con eruzioni), `vbp.py` con `PL=3 PRE=py_`, `pperf.py`.

## Umbra lilla, 3.17.0

[Fonte alla riga 131](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/mondi.md#L131)

> - Mare = oceano di essenza: tavolozza del pianeta e `FLUOPAL` lilla. Le stelle fisse sono diventate fontane: colonna che sale, stella a quattro punte che si apre, trema e si spegne (`umJet`, tutto nello shader: fase dalla x dell'istanza, ciclo 6-9 s). Zone: Riva lilla, Campo delle fontane.
> - `SKYE`/`skyEye(i)`: la stella che osserva nel cielo dei primi quattro pianeti (una mesh ferma).

## Umbra — bordo rifatto da zero

[Fonte alla riga 135](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/mondi.md#L135)

> - `umBorder` (sostituisce il ramo `else` di `buildBorder`). Verde fluo: Umbra non ha verdi in palette; il marcatore alfa 0.25 ora usa una tavolozza extra PER PIANETA (`buildBorder` imposta l'uniform `op`: `OCEANPAL0` su Viridia, `FLUOPAL` su Umbra). Marcati: stelle e venature (`UMB.gm`, MeshBasic con colori per vertice, SENZA nebbia: le stelle lontane restano accese) e il mare (cosi' i bagliori additivi sul mare cadono sui verdi fluo).
> - Mare: 10 piastrelle per lato (vicino x 5,3-25,3 `GEO.umSea` 20x16 segmenti, lontano x 25-69 `GEO.umFar`) affiancate ogni 17 m, materiale `umSeaMat` con onde nello shader (`onBeforeCompile`: 3 sinusoidi, ampiezza nulla vicino alla strada) calcolate nelle coordinate del suolo `z - UMB.U.uO` (accumulato in `umTick`): scorrono col mondo e combaciano tra le piastrelle; colore dall'altezza (fondo, corpo cremisi, creste rosate), ombreggiatura a facce. `umWave(x,z,t)` = stessa funzione in JS.
> - Stelle `um_star` (vicine, x 6-14) e `um_starF` (lontane, x 16-40): raggio verticale e orizzontale lunghissimi e sottili (ottaedri allungati) + raggi interni piu' chiari + nucleo, rivolte verso la camera (+z, ruotate di poco: viste di taglio sparirebbero) + alone additivo (`UMB.hm`, quad con texture di stella sfumata `umHaloTex` fatta una volta, stesse posizioni). Respirano in `umTick`.
> - Altre famiglie `um_*`: `edge` riva di ciottoli bagnati con linea di schiuma, `rocks` scogli di pietra lunare fusa con venature fluo, `arch` arco organico con gocce di pietra e luce nel cuore, `spire` guglie a spirale lontane con occhi di luce, `float` isolette sospese con radici (solo Arcipelago sospeso). Conteggi per zona (base, Riva cremisi, Campo delle croci, Cielo spezzato, Arcipelago sospeso).
> - Barca (`umBoat`, costruita una volta: scafo di pietre fuse, prua a ricciolo che sale, poppa curva, costole d'osso, albero di sassi, vela-membrana pallida, lanterna fluo a prua con alone): `umTick` la fa salpare ogni 9-16 s da z -150 su un lato (x 8,5-14), avanza piu' lenta del mondo, beccheggia e rolla sulle onde (`umWave`), scia rosata `SG`. 3 draw call solo quando e' in vista.
> - Sfondo `buildProps`: su Umbra niente (le vecchie croci e le sfere rosse confondevano), sugli altri pianeti sempre lontano (x 18-30).
> - Costo: ~221 draw call in corsa (prima 220), ~64 mila triangoli (prima ~58 mila). Test: `__cg.umBoatNow()` (barca a z -34), script `/home/claude/rev/ubt.py out.png` (barca da 4 camere), `nb.py` con `PL=4`, `uperf.py`, `usmoke.py` (arena e boss di Umbra senza errori).
