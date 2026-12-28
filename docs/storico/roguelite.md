# Corse separate, ricompense e prime tappe

**Archivio.** Questi appunti possono contenere indicazioni superate. Consulta la scheda corrente [«Corsa, oggetti e progressione»](../roguelite.md) o torna allo [storico](README.md).

## Premi del Casino', 6.0.0

[Fonte alla riga 24](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/roguelite.md#L24)

> Cinque oggetti con `cz:1` e peso 0 (`CZP` in `src/src_casino.js`): non escono mai in corsa, si vincono da Zarko croupier e se ne porta uno per corsa. `RG.cz` = la corsa ne ha almeno uno. `dado` e' ora un oggetto ATTIVO. Dettagli in `docs/mercante.md`.

## Corsa in tre atti, 5.0.0

[Fonte alla riga 27](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/roguelite.md#L27)

> - Tre scontri grossi per pianeta, sempre in quest'ordine: MINI BOSS (guardiano), INSEGUIMENTO (creatura, va abbattuta per forza), BOSS del pianeta in fondo. `ptBig(k)`. Guardiano e inseguimento non escono piu' come tappe comuni ne' nei bivi. Nove o dieci tappe: `q` = tappe per atto ([2,2,2], [3,2,2], [2,3,2], [2,2,3]); corsa vinta 5-7 minuti.
> - Scontri: `foCin` (entrata cinematografica, `FOT` 2,7 s), poi la barra dei boss (`foBar`, `AR.mid`), senza banner: il nome lo da' la barra. `foBoost(e,k)` = vita per scontro. Premi: 8-11 nuclei e una scelta tra due oggetti, poi patto o santuario se spettano (`rsPlace`); boss finale 13-17 nuclei.
> - Equilibrio (bot `ptsim.py`, UL=1 SK=.8, 16-24 corse): 14/20, 6/20, 8/20, 4/16, 4/20 vinte sui cinque pianeti (4.13.0: 17/24, 4/24, 6/24, 2/24, 4/24). Il Vetraio di Manes era un muro: vita da x1,6 a x1,3 dopo questa misura.

## Oggetti, arma unica e viaggio tra i pianeti, 3.12.0

[Fonte alla riga 68](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/roguelite.md#L68)

> - VIAGGIO: vinta una corsa, `SV.kw`={id,l,it,co,pl}. Volando su un ALTRO pianeta (`gxLaunch`) il volo passa nella nube (`gxNube`, `gxNubeTick`, tempi `GXN`): gli oggetti si staccano uno alla volta, le essenze scivolano via, l'arma si smonta fino al Lv.1. Nessuna scritta e non si salta. `startRun` parte con quell'arma al Lv.1 (`kw.to`). Se si rigioca lo stesso pianeta o si perde, si riparte dal blaster.
> - Conto alla rovescia: `CDN` .32 s a numero (prima .25), numero circa meta' di prima.
> - Bot (60 corse, tutto sbloccato): Ferrox 43, Nivalis 19, Viridia 29, Pyros 12, Umbra 14: in linea con la 3.11.
> - Prove: `nube.py`, `newui.py`, `ldpl.py` (apre il gioco da zero su ogni pianeta: su Nivalis dava errore di caricamento, corretto).

## Percorso a tappe, 3.0.0

[Fonte alla riga 75](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/roguelite.md#L75)

> - I 5 giri non esistono piu'. `ptNew` estrae 9-11 tappe in `run.sg` = `[{k,z,n,u?,alt?,sec?}]` (k tipo, z zona di `WVAR`, n avanzamento, u tipo di passaggio, alt = altra via del bivio, sec = ingresso segreto) piu' 2-3 `zarko`; `run.si` = tappa attuale, `run.sN` = tappe senza Zarko. Regole: mai due uguali di fila; primo boss tra 2a e 4a; terzo boss in fondo; una `strada` (con l'armeria) sempre prima del primo boss; Zarko mai vicino a un altro Zarko; 1-2 bivi mai davanti a un boss.
> - `cycle` 0..4 resta il livello di difficolta', ricavato dall'avanzamento. `impCyc()` = ultima tappa. `run.pl.c`, `run.nk`, `RG.got` si confrontano con `run.si`.
> - HUD: `#route` = barra e percentuale fino al finale; `#midH` = vita di creature e guardiani.
> - Equilibrio: `RGBK` = danno dei boss per pianeta, con sconto al 2o e 3o boss. Bot (`SK=.8`, tutto sbloccato, 3.1.0): Ferrox 103/160 (obiettivo dell'utente 65%), Nivalis 20/45, Viridia 16/45, Pyros 16/60, Umbra 8/45. Corsa vinta: circa 6-7 minuti di gioco, come la 2.1.0.
> - 3.0.1 (richiesta utente): TOLTE la cura del 25% dopo i boss e l'aiuto al danno delle armi deboli contro i boss; non rimetterle. Restano gli oggetti da arene e creature abbattute.
> - 3.1.0: l'arma venduta da Zarko a chi ha solo il blaster alzava le vittorie del bot di circa 15 punti; `RGBK` e `RGDM` alzati su tutti i pianeti per compensare. Per misurare differenze di pochi punti servono almeno 150 corse. `NON FINITA` con `BLOCCO` puo' essere solo un boss finale affrontato col solo blaster (oltre 200 s): guardare la vita del boss.
> - Prove in `tools/rev`: `ptsim.py` (corse complete: PL, RV, UL, SK, GOD), `bosst.py` (durata e danni di un boss), `ptflow.py` (flusso col dito), `ptshot.py` (immagini di tappe e firme), `ptperf.py` (draw call e picchi). Debug: `__cg.pt`, `__cg.ptSet(lista,i)`.

## Pianeta 1: una scelta garantita prima del primo boss, 4.8.0

[Fonte alla riga 91](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/roguelite.md#L91)

> - Richiesta: sul primo pianeta il boss arriva solo dopo che il giocatore ha potuto scegliere un'arma o un potenziamento, senza correre.
> - DIFETTO TROVATO: l'arco dell'armeria della prima strada era previsto al 60-70% della tappa, ma `rgRoad` salta gli incontri negli ultimi 9 s: compariva nel 5% delle corse su Robigo (15% su Persona).
> - Solo pianeta 1 (`SV.planet===0`): prima strada piu' lunga di 5 s con arco al 38-45% (`run.pl.fs`; 50-58% fino alla 4.9.0, anticipato su richiesta dell'utente: compare dopo circa 12,5 s invece di 15), primo boss mai prima della 3a tappa (`ptNew`, `b1`), e se comunque non c'e' stata nessuna scelta (`run.ofr`, messo da `rgPick`) ne' arma ne' oggetti, `ptNeed` fa comparire prima del boss un arco largo quanto la strada (`rgArc(d,x,wd)`): armeria, o santuario sotto le 10 essenze. Si puo' sempre uscire senza comprare.
> - Misure (`tools/rev/offerta.py N pianeti`): almeno una scelta prima del boss 50% -> 100%; secondi minimi prima del boss 21 -> 47. Bot (SK .85, tutto sbloccato, 60 corse): vinte 31 -> 40.
> - Sugli altri pianeti l'arco compare di rado (15% su Persona) e resta cosi': l'utente vuole la correzione solo sul pianeta 1 (26 dicembre 2026).

## Rilascio 2.0.0

[Fonte alla riga 111](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/roguelite.md#L111)

> - Unito a `main` e messo nell'artifact ufficiale. Copia NORMALE: i file del repo senza flag `DEV_*` (si parte da Ferrox, gli altri pianeti si aprono vincendo).
> - Copia di prova con pianeti e bestiario aperti, solo per i test: `sed -e 's/^const DEV_PL=false;/const DEV_PL=true;/' -e 's/^const DEV_BX=false;/const DEV_BX=true;/' game.js > /home/claude/dev/game.js && cp index.html audio.js three.min.js manifest.json sw.js *.png /home/claude/dev/`.
> - Artifact di prova: ELIMINATO il 24 dicembre 2026 su richiesta dell'utente. Non ricrearlo: si aggiorna solo l'artifact ufficiale.
> - Salvataggi: chi arriva dalla 1.x riparte da zero, restano le opzioni; il vecchio salvataggio e' copiato in `cingolo_save_v1_pre_roguelite`. Verifica: `REPO=/home/claude/rel python3 relcheck.py`.

## Revisione degli oggetti, 2.1.0

[Fonte alla riga 117](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/roguelite.md#L117)

> - Metodo: `tools/rev/misura.py` (ogni oggetto: danno, uccisioni, vita persa e curata, scatti al minuto; `IDS=a,b+c N= PLS= W=`), `combos.py` (ogni combinazione si attiva senza errori), `odds.py` (quante se ne vedono in una corsa), `combv.py` (schermate). La vita persa oscilla di 6-8 punti tra una misura e l'altra: guardare solo le differenze grandi. Il bot non schiva i cerchi rossi.
> - Scoperta: i proiettili nemici fermabili sono pochi (circa 10-30 al minuto, quasi mai diretti sul rover); un oggetto che ferma SOLO colpi diretti non si sente. Ogni oggetto difensivo deve anche fare qualcosa ai nemici o coprire gli attacchi ad area.
> - Rifatti: calamita (`RX.mg`: due nemici si scontrano), specchio (anche i colpi vicini), lumaca (rallenta anche i nemici), ombrello (attacchi ad area, `rxShield(k)`: `RX.hk` 1 proiettile, 2 urto, 0 area), anello (onda `RX.ar`, mesh `rxSweep`), scatola (conta i danni, `RX.rec`), seme (sboccia dopo 10 s senza danni, `RX.grow`, `rxBloom`), bussola (ritorno a ricerca, danno doppio).
> - Rafforzati: custodi, cactus, stella (insegue), tamburo, lente; patto: cuorenero 4% ogni 6, falce 40% (boss 10%), occhio boss -25%. Barattolo "goloso" ora "sputaschegge" (l'utente non capiva il nome).
> - 44 combinazioni: OGNI oggetto ne ha almeno una, anche attivi e patto (`rgOwn` = posseduto o attivo; `rgCombo` lo usa). Oggetto nuovo = almeno una combinazione che cambia un comportamento, non un numero. Peso `RGCW` 2.2 per chi completa una combinazione: corse con almeno una da 37% a 74% scegliendo a caso.
> - Raccolta > TROVATI: sezione COMBINAZIONI (`rgCbCat`, scoperte in `SV.cbd`). Tendina: anche l'oggetto attivo.
> - `RGW`/`rgFit`: bussola e lente non si propongono con armi che non sparano proiettili dritti.
> - Equilibrio: `RGH/RGDM` degli ultimi giri alzati (Ferrox invariato) per compensare. Bot, vittorie: Ferrox 14/18, Nivalis 9/21, Viridia 5/21, Pyros 5/21, Umbra 3/21.

## Decisioni dell'utente

[Fonte alla riga 127](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/roguelite.md#L127)

> - Riferimento: The Binding of Isaac (solo la struttura, niente nomi o grafica). Obiettivi: poteri casuali, combinazioni, sconfitta che pesa, crescita tra le corse.
> - Corsa = un pianeta, 5 giri, 10-15 minuti; il boss dell'Ascesa la chiude con la vittoria e sblocca il pianeta seguente. Niente giri infiniti. Vittoria per un nuovo giocatore in circa 5-8 tentativi.
> - Si perde tutto a fine corsa (armi, oggetti, essenze). Si parte dal blaster e si porta blaster + 1 arma; le armi salgono di livello usandole, piu' in fretta; munizioni infinite.
> - NIENTE scelta della strada dopo Zarko (23 dicembre 2026, sostituisce "2-3 strade a ogni giro"): dopo Zarko si riparte subito. I luoghi capitano ogni tanto A META' CORSA come incontri casuali e procedurali: archi sulla strada, si entra passandoci sotto, si ignorano passando di fianco. Luoghi: armeria (arma A PAGAMENTO), santuario celestiale (cura + 1 oggetto su 3), sfida a rischio, patto oscuro (a volte dopo un boss, piu' probabile se non ti ha colpito: oggetto fortissimo per vita massima).
> - Oggetti dopo ogni boss e nei luoghi. Passivi (cambiano gli spari, l'aspetto del rover, regole strane: NON semplici numeri) e attivi (uno solo, si ricarica uccidendo). Descrizione breve sempre visibile. Tono: relitti alieni, celestiali, buffi. 50 oggetti (24 dicembre 2026, sostituisce i 100: 42 passivi + 8 attivi, piu' 5 poteri del patto), trasformazioni con 3 oggetti della stessa famiglia.
> - Zarko non vende armi: oggetti, cure, scorte, chiavi e informazioni; raramente suggerisce una combinazione ("ho sentito dire che sono forti").
> - Le ESSENZE (23 dicembre 2026): si ottengono uccidendo i nemici, come le anime di Dark Souls; nulla da raccogliere a terra. Monete, oro, denaro, portafoglio, cassa del negozio NON esistono, ne' nei testi ne' nella grafica (IT "essenze", EN "essence"). Colore: lilla `--ess` #cbb8ff / `--ess2` #8a6cf0, icona a goccia `.cn`; il giallo non significa piu' monete. Niente cubetti gialli a terra (sembravano monete). Controllo: `tools/rev/ess.py`.
> - Due valute: essenze (solo in corsa) e una seconda risorsa da boss e traguardi per la base. Alla base si sbloccano oggetti e armi trovabili (valuta) e nuovi rover (imprese). Le 5 armature diventano rover-personaggio con potere e oggetto iniziale.
> - Seconda vita solo con un oggetto raro. Salvataggi vecchi azzerati per tutti. Schermata d'evoluzione sempre completa, x2 tenendo premuto.
> - Si costruisce a tappe giocabili, provate dall'utente una alla volta.

## Tappe

[Fonte alla riga 139](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/roguelite.md#L139)

> 1. FATTA (corretta in 2.0.0-prova4 dopo le osservazioni dell'utente): corsa di 5 giri, incontri lungo la strada, armeria, santuario, campo dei caduti, blaster + 1 arma, 15 oggetti passivi, 8 combinazioni.
> 2. FATTA (2.0.0-prova5): sfida a tempo, patto oscuro, 8 oggetti attivi, Zarko con 2 oggetti e la soffiata, 55 oggetti (42 passivi, 8 attivi, 5 del patto), 18 combinazioni.
> 3. FATTA (2.0.0-prova6): nuclei, 34 cose da sbloccare nella Raccolta, 6 rover con potere, difetto, oggetto iniziale e impresa.
> 4. FATTA (2.0.0-prova7): 7 famiglie e 7 trasformazioni, nuclei aumentati, equilibrio, pulizia.
> 5. RILASCIO 2.0.0: prezzi degli sblocchi alzati (totale 1050 nuclei, circa 30 corse: per l'utente 7-10 era troppo rapido), Pyros e Umbra un po' piu' facili, armi corte che arrivano al boss.

## Tappa 4

[Fonte alla riga 149](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/roguelite.md#L149)

> - Tolti: partenza avanzata, capacita' del caricatore, schede del mercante, vendita di armi e armature.
> - Bot SK 0.8, tutto sbloccato, 12 corse a pianeta, vittorie: Ferrox 5, Nivalis 3, Viridia 3, Pyros 0, Umbra 1. Una corsa su tre circa ha una trasformazione (il bot sceglie a caso).
> - Costo: 181 draw call con 15 oggetti, 150-161 con 4 trasformazioni, contro 121 senza.

## Tappa 3

[Fonte alla riga 155](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/roguelite.md#L155)

> - ESSENZE SOLO DAI NEMICI (24 dicembre 2026, richiesta utente): il Campo dei caduti fa rialzare 9+giro nemici che valgono il triplo (`rkFallen`, `e.fal` in `coinKill`); gli obiettivi danno nuclei.
> - NUCLEI (EN "cores"), seconda risorsa: rosa `--nu` #ff8ac8, icona esagono `.nu`. Boss 6-10 (media 8), boss asceso 2 o 3 in piu' (24 dicembre 2026, richiesta utente; estratti in `run.pl.nu`), obiettivi 3 (boss 4). In corsa stanno in `run.nu`, passano in `SV.nu` a fine corsa (`rkBank` da `runEnd`): chiudere e riaprire non li raddoppia (`run.nk` = ultimo giro premiato). Col bot circa 25-35 a corsa; tutto costa 245, quindi 7-10 corse.
> - Rover = vecchie armature: `RV` (vita, difetto, oggetto iniziale, impresa), nomi/poteri/storia in `ARMORS`/`LGEN.ARMORS`; `SV.worn` = in uso, `SV.armors[id]=3` = sbloccato. Contatori delle imprese in `SV.ft` (`rkFeat`: k nemici, nb boss senza colpi, inc archi, sf sfide, win vittorie). `maxHP`/`defense` leggono `RV`. La corsa sospesa ricorda il suo rover (`SV.rs.wo`). Simbionte: ricrescita in `rkTick`. Rottamaia: cadenza x0,92 in `rxRate`.
> - Bot SK 0.8 su Ferrox: rover di serie 0 vittorie su 8, gli altri da 1 a 3 su 5 con tutto sbloccato (poche corse).

## Tappa 2

[Fonte alla riga 165](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/roguelite.md#L165)

> - Sfida (`RX.sf`): 12 secondi, 16+3 x giro nemici, comparsa x2,1, il giro si ferma (`phaseT`); vinta = 1 oggetto su 3 (`rxPrize`), persa = niente. Contatore in `#sub`.
> - Patto (`rxPact`): 2 oggetti tra cui scegliere o rifiutare; esce dal giro 2, molto piu' probabile se il boss precedente non ti ha colpito (`RX.bh` -> `run.clean`), per prezzi e soglie vedi la sezione sul patto oscuro sopra.
> - Zarko: 2 oggetti, 1 scorta, chiave o scanner, "Soffiata" (`run.inf`: 2 incontri doppi nel giro dopo).
> - Aspetto: gli oggetti senza posto in `RGA` prendono in ordine i 10 posti di `RGSL`; oltre, l'effetto c'e' ma il modello no.
> - Test: `items.py [PL]` (ogni oggetto da solo, danno fatto), `sheet.py out.png da a` (tavola dei modelli), `rgv.py` viste `strada strada2 sfida patto`. `__cg.rgArm(id,lv)`, `rgSfida()`, `rgPatto()`, `rgFull()`.
> - Bot SK 0.8 dopo la tappa 2: giro medio della sconfitta Pyros 3,4, Umbra 2,5 (all'inizio 3,9 e 2,8).

## Come e' fatto

[Fonte alla riga 174](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/roguelite.md#L174)

> - Stato della corsa in `run` (`it` oggetti, `pl` incontri del giro, `md` tono, `usH` cuore usato). `SV.weapons`, `SV.coins`, `SV.keys`, `SV.scan`, `SV.spent` valgono solo per la corsa: li azzera `runEnd`. Restano `SV.planets`, `SV.best`, `SV.wins`, `SV.runs`, `SV.fd` (catalogo). Punto di ripresa `SV.rs` (`runCk(cyc,nx)`; `nx=1` = chiuso durante la sosta da Zarko: si riprende dal giro dopo).
> - Flusso: boss -> `rgReward` (fase `exit`, `RG.got`) -> Zarko -> RIPARTI -> `rgNext` (giro dopo).
> - Incontri: `rgPlan` (chiamata da `startCycle`, prima di `calcDiff`) estrae tono del giro (`run.md`), 0-2 incontri con momento, uno o due archi affiancati, contenuto gia' deciso e posizione del varco verde, tutto in `run.pl` (chiudere e riaprire non cambia niente). Al giro 1 sempre l'armeria; mai due giri di fila senza incontri; i pesi (`w`) guardano vita, arma, essenze, ultimo incontro. `rgRoad` muove gli archi (pool `RGK`), `rgEnter` entra, `rgPlace(id,d)` apre la scelta, `rgBack` riporta sulla strada nello stesso punto del giro. Al giro 5 `rgWin` -> `gameOver('win')`. `gameOver()` distrutto, `gameOver('quit')` abbandonata.
> - Stato `pick` + `#pick`: schede in basso, piedistalli 3D in alto (`rgStageOn/Off`, `rgTick`, basi in `RGS.b` costruite alla prima visita, materiali ZM/ZG).
> - Effetti: `rgHit` (da `hitE`), `rgKill` (da `killE`), `rgCoin`, `rgHurt`, `rgLethal`, `rgPlay` (ogni passo). Regole: il danno e' in unita' `rgU()` = `D.hp` (vita dei nemici del giro), gli effetti partono A TEMPO (`RG.cd`) e non a ogni colpo, i danni degli oggetti hanno `wid` che comincia con `@` e fanno scattare solo fuoco e gelo (niente catene infinite). MAI togliere elementi da `eshots` dentro `hurt`: usare `RG.clr`.
> - Essenze (game.js): i nomi interni restano `SV.coins`, `run.coins`, `d.coin`, `coinKill`, `.cn`, `.coinbox`, id scorta `oro` (= Patto d'essenza); segnaposto delle battute `{essenze}`. Id cambiati: oggetto `barattolo` (era salvadanaio), luogo `caduti` (era deposito); `startRun` scarta gli id sconosciuti delle corse sospese. Chiosco: alambicco al posto del registratore (`r.drawer/r.crank/r.regFlag` = stantuffo, valvola, livello). Livelli cliente: Abituale, Fidato, Di famiglia. Marcatore alfa 0.5 tolto dallo shader. Limite noto: sul ghiaccio chiaro di Nivalis le scie appaiono bianche. Nessuna moneta a terra (tolti `spawnCoin`, `coinRow`, `COINI`, aspirazione, monete a rarita'). `coinKill(e,mul)` in `killE` accredita subito `d.coin` x `coinVal()` (`RGCOIN`; boss x3, diramazione x3, patto d'essenza x1,5) e `SOUL.give` fa volare scie di luce lilla nel rover (pool di 26, disegno con `SG`); `SOUL.pend` = parte che il contatore mostra solo all'arrivo. Un nemico che si schianta sul rover (`e.ram`) non da' niente. Casse: esperienza per l'arma (4, rare 14) e le rare riparano l'8%. Gli schemi che erano file di monete ora hanno nemici. Il vecchio capitolo "Monete" di `docs/corsa.md` non vale piu'. Suono `SND.rg('soul')`. Test: `soul.py out.png`.
> - Obiettivi della base: premio in nuclei (vedi Tappa 3).
> - Aspetto: `RGD[id]` modello (stesso sul piedistallo e sul rover), `RGA[id]` posto sul rover, `rgLook`. Per un oggetto nuovo: `RGI`, `RGD`, `RGA`, effetto; controllo `__cg.rgCheck()`.
> - Nocciolo instabile: con raggio 2,1 il 70% degli scoppi non toccava nessuno (nemici distanti in media 3,4). Ora raggio 3,4, danno 20 (12 negli scoppi a catena, `q.ch`) e 3 schegge a ricerca se intorno non c'e' nessuno.
> - Equilibrio (game.js): `RGH/RGDM` (vita e danno per pianeta, dal primo all'ultimo giro), `RGHC/RGDC` (per giro), `RGXP` (esperienza), `rgPrice`, `runLen`, ondate `[1,1,2,2,3]`. CORROSO = +25% di danno subito. La cassa rara ripara l'8%.
> - Bot (24 dicembre 2026, SK 0.8, tutto sbloccato, vittorie): Ferrox 13/18, Nivalis 6/18, Viridia 7/18, Pyros 3/18, Umbra 6/30. `rgBK()` = il Verme Scorticato fa il 12% di danno in meno. Le differenze sotto 3-4 vittorie su 18 sono rumore.
> - GITTATA NELL'ARENA (`axBD`, src_arsenal): fiamma, doppietta, criogeno, mine e buco nero arrivano sempre al boss o, prima di lui, al nemico piu' vicino. Prima il Lanciafiamme non raggiungeva le torrette in fondo (ondata infinita) ne' i boss. Dopo ogni arma nuova o cambio di gittata: `python3 tools/rev/reach.py 0,1,2,3,4 arma1,arma2` (secondi per battere il boss; `g...` = ondata mai finita).
> - Misure (bot, non persone): corsa vinta 7-8 minuti di gioco puro, piu' scelte, soste ed evoluzioni; con abilita' media (SK 0.8) vince 3 corse su 12 su Ferrox; giro medio della sconfitta Pyros 3,4 (era 3,9), Umbra 2,4 (era 2,8) dopo l'aumento chiesto dall'utente per i pianeti avanzati.
> - Costo: con tutti i 15 oggetti 166 draw call contro 109 e 0,30 ms di logica contro 0,23 per passo.
