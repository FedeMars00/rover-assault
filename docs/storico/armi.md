# Arsenale da campo, acquisti e vecchi effetti

**Archivio.** Questi appunti possono contenere indicazioni superate. Consulta la scheda corrente [«Armi ed evoluzione»](../armi.md) o torna allo [storico](README.md).

## Nove armi, un effetto di sparo per arma e il Gelo, 5.5.0

[Fonte alla riga 28](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/armi.md#L28)

> - Danno al secondo misurato su uno / cinque nemici a Lv.1, 5, 10: Ricerca 184/69, 346/360, 505/1257; Lanciafiamme 169/626, 236/765, 335/1236; Onda sonica circa 140/600, 255/1100, 340/2250 (dopo l'ultimo ritocco, stimato).

## Gatling, Perforante, Ventaglio e Aculei rifatti, 5.4.0

[Fonte alla riga 37](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/armi.md#L37)

> - Colpi del rover: `SOL` (colore pieno) e `HALO` (alone solo dietro) al posto di luce sommata: il colore resta leggibile su neve e sabbia. Le armi a raffica fanno lampeggiare il nemico al massimo ogni 0,26 s (prima restava una sagoma bianca).
> - Suoni: `gatling`, `gatV`, `perforante`, `perfH`, `perfR`, `ventaglio`, `aculei`, `acuH`, `acuB`, `acuR`, piu' il soffio delle canne che girano (`spin`).
> - Danno al secondo su un bersaglio, Lv.1/5/10: Gatling 266/426/775, Perforante 159/275/782, Ventaglio a 12 m 86/158/326 (da vicino x3), Aculei 242/409/832. Prova di resistenza: `tools/rev/armiforza.py`.

## Criteri di scelta delle armi nella 5.5.0

[Fonte alla riga 43](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/armi.md#L43)

> - Alla ruggine (vecchio Acido) va ancora trovato un posto.

## Progressione armi

[Fonte alla riga 54](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/armi.md#L54)

> - XP per livello: `need(L)=16*L^1.7` (prima 10*L^1.55).
> - Lo scanner luminoso davanti al rover (R.scan) è sempre nascosto.

## Arsenale da campo

[Fonte alla riga 58](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/armi.md#L58)

> - Chiuso: "caricatore" `#armTab` agganciato al bordo, DI SERIE A DESTRA (`armRight()` = `SV.armR!==false`; `.armR` su `#app`, il lato sinistro si scrive con `#app:not(.armR)`). Cornice del colore dell'arma con angolo marcato, icona su riquadro retinato, `Lv.X`, munizioni a tacche (`.sg`) ed esperienza, freccia ARMI. `.low` (munizioni <25%) fa lampeggiare la cornice di rosso, `.new` = indicatore giallo di livello nuovo. `renderTab()` tocca il DOM solo se un valore cambia (`TABC`). Modulo `#drT` (droni in volo) agganciato sotto.
> - Aperto (gioco in pausa, `#armDr`, `.armO` nasconde banner e monete in volo): intestazione ARSENALE con conteggio `#armCnt`, scheda dell'arma in uso `#armHero` (icona, nome, `Lv.X` con 10 tacche, descrizione, munizioni con ∞ per il blaster, esperienza con "→ Lv.N"/MAX), RASTRELLIERA `#bar` a 4 colonne con tutte le 20 armi in `WORDER`: `.slot` (`.on` in uso, `.empty` scarica + VUOTA, `.dr` drone `rdy`/`fly`/`emp`, `.lock` non posseduta col pianeta da cui la vende Zarko, `.lvup`). `renderBar()` gira solo a tendina aperta. Entrata a cascata (`#armDr.go`), `.pick`/`.no` come risposta al tocco, `HAPT.play([7])` sulla selezione.
> - Selezione solo con tocco intenzionale: `click` con guardia (dito mosso >10 px, griglia scorsa >4 px, pressione >700 ms, `pointercancel`).
> - Compattazione con container query su `#armDr` (altezza reale dell'area 9:16): <=720 e <=650 px.
> - Opzione `side` (ARMI: A DESTRA / A SINISTRA). A tendina aperta `#app.armO`: gli avvisi salgono sopra il pannello.
> - I livelli di armi, armature, robot ed evoluzioni si scrivono sempre `Lv.X`.
> - Test: `__cg.drop(id)` toglie un'arma, `__cg.drone()` lancia i droni.

## Colpi: linguaggio visivo

[Fonte alla riga 67](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/armi.md#L67)

> - Rover: forme affilate che puntano avanti (-z): nucleo bianco caldo (`SHOT.hot`), guaina additiva del colore dell'arma, scia conica che sfuma all'indietro (`SHOT.tail`, nel modello: i dardi non generano piu' particelle di scia). `buildShot`: `b` dardo al plasma, `p` lancia con anelli d'urto che scorrono (`ud.sl`, `SHOT.slide`), `s` granata con fascia, alette e spoletta lampeggiante (`ud.bl`), missile con ogiva, alette e scarico che tremola (`ud.fl`). Arsenale (`AXB`): scheggia di ghiaccio, globo acido con gocce in orbita (`ud.rz`), aculeo, pallettone, cristallo con frammenti rotanti, fiamma con nucleo caldo, schegge con scia. Restano attenuati da `dimShot`.
> - Nemici: forme tonde e spinose (`eModel`): [0] nucleo `GLE` (sotto la soglia del bloom), [1] alone `ADK(gc,.34)` stretto (scala .54, esplosivi .66, pulsazione ±10%), anello scuro di contorno (`GEO.erim`, `BLKM`) che si legge su ogni suolo, 3 punte che girano col colpo. `es` = ordigno scuro con fascia gialla, luce rossa lampeggiante e alette. Tipi `EKC` (ghiaccio, acido, lava, vuoto) con la stessa struttura.
> - Animazioni generiche nel ciclo dei colpi del rover tramite `userData`: `rz`/`rzs` (rotazione attorno all'asse del colpo), `sl` (anelli che scorrono), `fl`/`fl0` (tremolio), `bl` (lampeggio).
> - Test: `__cg.shotKinds()`, `__cg.eshot(k,x,z)`; il fuoco si simula tenendo premuto il puntatore (non aprire la tendina armi: mette in pausa).

## Bilanciamento armi Lv.10

[Fonte alla riga 73](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/armi.md#L73)

> - `WMAXDMG` contiene i bonus di maestria per tutte le 20 armi (+25%..+50% rispetto al precedente Lv.10). `wDmgScale(id,L)` è la fonte comune per danno base e schermata evoluzione. Livelli 1–9, cadenza, consumo, XP, prezzi, quantità di proiettili ed effetti speciali restano invariati. Bonus applicato una sola volta alla fonte del danno; si propaga ai proiettili, danni ad area e derivati che usano `wst`. Nessun reset dei salvataggi.

## Forza di partenza delle armi acquistate

[Fonte alla riga 76](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/armi.md#L76)

> - `WTIER[id]=[M1,M10]` (game.js, accanto a `WMAXDMG`): moltiplicatore di danno al Lv.1 e al Lv.10, interpolato e tabulato una volta in `WTF` (il danno non cala mai tra un livello e il successivo). Applicato da `wDmgScale`, quindi vale per `wst`, proiettili, aree ed evoluzione. Blaster senza voce (invariato).
> - Taratura con `__cg.dps` (valore = 0,5 x bersaglio singolo + 0,25 x 5 bersagli, piu' un piccolo credito d'utilita' per gelo, spinta, perforazione): al Lv.1 un'arma vale il blaster al livello tipico dello sblocco del suo pianeta (Ferrox ~2,6, Nivalis ~4,5, Viridia ~6, Pyros ~7,4, Umbra ~8,7), un po' di piu' se costa piu' delle altre dello stesso pianeta. Le armi a raffica o a ricerca (ricerca, boomerang, doppietta, cristallo) hanno M1 alto perche' contro bersagli fermi a 12 m rendono meno che in gioco.
> - Misure: `/home/claude/tools/wbal.py "<funzione>"` (a gruppi di 4-5 armi per chiamata: liste lunghe danno zeri).

## Blaster ridimensionato e armi acquistate piu' forti

[Fonte alla riga 81](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/armi.md#L81)

> - Regola: ogni arma acquistata al Lv.1 rende piu' del blaster a qualunque livello; solo il blaster al Lv.10 si avvicina alle armi di Ferrox.
> - Blaster: danno +4% a livello (`wDmgScale`: `1+.04*(L-1)`, prima +16%), niente bonus di maestria al Lv.10 (`WMAXDMG.blaster` 1), doppia canna dal Lv.5 = +25% di cadenza (`return rt/1.25` in `fire`, prima raddoppiava). Restano i critici del Lv.10. Valore misurato (0,5 x bersaglio singolo + 0,25 x 5 bersagli, `wbal.py`): Lv.1 ~42, Lv.5 ~70, Lv.10 ~90 (prima Lv.10 ~340, 12 volte il Lv.1).
> - `WTIER` alzati (fattore su entrambi i valori, la crescita per livello resta): ventaglio x2, perforante x2,5, criogeno x1,84, fulmine x1,66, mine x1,32, doppietta x1,27, ricerca x1,85, boomerang x1,45, acido x1,25, aculei x1,18, mortaio x1,15, sonico x1,06. Valori al Lv.1: Ferrox ~95-100, Nivalis ~100-140, Viridia ~115-170, Pyros ~110-190, Umbra ~220-275.
> - Misure: `/home/claude/tools/wbal.py` ora toglie il drone prima della corsa (il drone Lv.10 in volo sporcava le misure) e aspetta 11 s il volo; fare una chiamata di riscaldamento (`__cg.dps('blaster',1,1,2)`) e gruppi di 3-4 armi.

## Cerchi attorno alle armi e dettagli del Lv.10

[Fonte alla riga 89](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/armi.md#L89)

> - `WX10[id](g,m,a)` (dopo `WDES`, chiamato in `weaponModel` se L>=10) aggiunge il segno di maestria: ventaglio = ventaglio di 7 lame d'oro; perforante = cannocchiale da tiratore + perle di carica che corrono sulla rotaia; mortaio = rastrelliera di 4 granate + goniometro con ago; ricerca = radar che gira; criogeno = fiocco di neve rotante sul serbatoio + ghiaccioli; fulmine = bobina di Tesla con sfera che crepita (tolto l'anello); acido = sfiato con bolle che salgono; boomerang = boomerang d'oro che gira sul perno; aculei = criniera d'istrice; mine = giostra di mine a punte; fiamma = fiamma pilota + alette d'oro; meteora = 3 frammenti in orbita; doppietta = piastre incise + cartucciere, corone d'oro alle bocche (tolti gli anelli); gatling = cassetta di munizioni col nastro; buco nero = getti polari + detriti in orbita (tolto il disco inclinato); prisma = 3 prismi che girano attorno alla bocca; sonico = cassa di risonanza che pompa; cristallo = corona di cristalli che fluttua; drone (in `buildDrone`) = due missili sotto la pancia.
> - Animazioni: `wXa(g,o,tipo,velocita',fase,dist)` registra in `g.userData.x10`, `wX10(lista,t)` (tipi `ry rz pulse bob flick slide rise swing swx`, senza allocazioni) chiamato per l'arma montata (`R.wm.children[0]`, nel rig del rover) e nell'evoluzione (`e.b`). I gruppi citati restano separati dalle fusioni.
> - Test: `/home/claude/rev/wpv.py` (`IDS`, `LV=9,10`), `/home/claude/rev/wl.py out.png` (armi montate nell'hangar, REPO=/home/claude/dev).

## Fulmine rifatto

[Fonte alla riga 94](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/armi.md#L94)

> - Modello (`WDES.fulmine`): proiettore d'arco a rotaie: corpo con smusso e alette dissipatrici con filo luminoso, condensatore a celle sopra (`pulse`), colletto, 4 bobine (anello scuro + anello luminoso) attorno alle rotaie, rotaie in metallo con elettrodi `oct` in punta (2, 4 dal Lv.5 = pezzi lv 5), cristallo emettitore che gira (`rz`), arco tra le punte che sfarfalla (`flick`, verticale in piu' dal Lv.5). Animazioni con `wXa` (girano sull'arma montata e nell'evoluzione). Il Lv.10 resta la bobina di Tesla di `WX10`.
> - Fuoco (`AXF.fulmine`, src_arsenal): la scarica corre lungo la corsia del rover FINO IN FONDO (z -46) e colpisce i nemici che incontra (`ZAP.ln`, |dx| < raggio+.42, casse comprese ma non fanno da ponte), poi salta dal nemico colpito piu' vicino a quello nuovo entro 5,5 (rete che si allarga, `ZAP.st`); se la corsia e' vuota un ramo parte dalla scarica verso il nemico piu' vicino (z > -30). Bersagli totali e calo del danno (x.86) invariati (3/5/7), Lv.10 rallenta.
> - Grafica: `ZAP` (src_arsenal) = pool di 24 scariche a nastro rivolte alla camera, tutte in 3 mesh dinamiche (contorno scuro a fusione normale mezza opacita' per leggersi sulla neve, alone e anima additivi; colori per vertice), percorso rifatto ogni 40 ms, `amp` = scarica di corsia (ampiezza costante, larghezza che cresce in lontananza), `sc` = scorre col mondo. Per colpo: due filamenti intrecciati lungo la corsia, traccia `SG.beam` sul fondo stradale, scintille a terra, 3 rametti laterali, croce di luce alla bocca, lampo e croce all'orizzonte, piccolo arco su ogni nemico colpito. Agganci: `ZAP.update` accanto a `SG.update`, `ZAP.sync()` dopo `SG.sync`, `ZAP.clear()` in clearWorld. Suono con coda di tuono (`SHX.fulmine`).
> - Test: script `/home/claude/rev/zap.py out.png` (`PL`, `LV`, `DT`, nemici fermi in corsia e fuori).
