# Roguelite

Dettaglio di `CLAUDE.md`. Il gioco e' un roguelite dalla versione 2.0.0 (24 dicembre 2026): questo file prevale sugli altri di `docs/` quando si contraddicono.

## CORSA UNICA, 7.0.0 (27 dicembre 2026, richieste utente a voce; PREVALE SU TUTTO CIO' CHE SEGUE)
Codice in `src/src_full.js` (blocco `FR`).
- **Durata e ripresa (28 dicembre 2026).** L'obiettivo e' di 3-5 minuti per pianeta e circa 25 minuti per una corsa completa da Robigo a Numen. Il giocatore deve poter interrompere la corsa e riprenderla conservando i progressi. Nella 7.7.0 la ripresa durante una tappa riporta al suo inizio. Le tappe completate restano acquisite.
- **Regole confermate dall'utente:** si parte da un pianeta sbloccato qualunque e, battuto il boss, si vola al pianeta dopo SENZA tornare all'hangar, fino a Numen; arma col suo livello, oggetti, trasformazioni ed essenze restano; chi arriva da lontano trova nemici molto piu' forti; l'hangar serve solo per la pausa; i nuclei si spendono solo a corsa finita, e a quel punto l'hangar propone subito cosa comprare.
- **Passaggio** (`rgWin` -> `frGo(nx)`): toglie da `run` cio' che descrive la strada fatta (`FROFF`), `run.leg`+1, vita piena (idea di Claude), tappe nuove (`ptNew`) e punto di ripresa `SV.rs` GIA' sul pianeta nuovo (si puo' chiudere il gioco durante il volo). Poi decollo (`depGo`) e volo; `gxWarpEnd` -> `startRun` riprende da `SV.rs`. `run.p0` = pianeta di partenza.
- **La nube che toglieva tutto (3.12.0) non esce piu'**: `SV.kw` non si scrive piu', `gxNube` resta nel codice ma non parte.
- **Difficolta'** (`frDiff`, da `calcDiff`): con `run.leg`>0 si parte gia' dal livello di fine pianeta, per `FRH` (vita) e `FRD` (danno), base per pianeta `FRP`. Il danno degli oggetti (`rgU`, `D.u`) segue solo in parte la vita dei nemici. Bot SK .8, tutto sbloccato, da Robigo: 8 corse intere su 30, 23-27 minuti. Partenze dirette (`RGH`, `RGDM`) un po' piu' morbide su Manes, Favilla e Augura perche' i premi sono la meta': col bot Manes 12/18, Augura 9/18 prima di un piccolo ritocco verso l'alto.
- **Ricompense (decisione del 27 dicembre 2026).** Per i premi comuni resta un solo oggetto da prendere o lasciare. Oltre al patto oscuro, alcune ricompense importanti potranno offrire due oggetti tra cui sceglierne uno. Resta da decidere quali. La regola per le armi e l'offerta di Zarko restano invariate.
- **Stato nella 7.7.0.** Solo il patto oscuro offre la scelta tra due oggetti. Premi, santuario, armeria e rover caduto propongono un solo pezzo da prendere o lasciare (`rgGift`, `rgWeapons`). Chi lascia un oggetto lo smonta in essenze (`rgScrap`). Restano i bivi della strada e dell'arma.
- **Zarko:** UN pezzo forte per sosta (l'arma se si ha solo il blaster, altrimenti un oggetto), il resto secondario: riparazione, chiave, scudo, overclock, pacco. Casino' sempre una sosta su cinque.
- **Fine corsa:** un solo tasto, ALL'HANGAR. Nell'hangar (`frHome`, dentro `#arD`) rover nuovi con USA, fino a tre sblocchi alla portata, GIOCA. Il pianeta scelto torna quello di partenza.
- **Oggetti addosso:** si vedono solo gli ultimi 7 (`RGV`) e le ultime 2 trasformazioni, senza ombra propria: a 35 oggetti i disegni passavano da 100 a 265, ora circa 180. I poteri valgono tutti.
- Prove: `tools/rev/lunga.py N` (bot; `P0 RV UL GOD ONE SK`), `tools/rev/viaggio.py out.jpg` (volo vero, pausa e ripresa, bancone, fine corsa). Hook `__cg.frI`, `frSkip()`.

## Emblemi dei varchi, 7.5.0 (27 dicembre 2026, richiesta utente: l'armeria non deve mostrare il ventaglio)
- `rgRouteModel` usa i modelli di Blender `v_*` (`tools/blender/varchi_pianeti.py`): armeria scudo coi fucili incrociati, santuario coppa di luce alata, patto mano artigliata con la fiamma che guarda, sfida cronometro, caduti elmo spaccato, mio rover sepolto.
- Archi in strada piu' grandi (1,24), velo scuro dietro l'emblema al posto del cono di luce che lo sbiancava, emblema di fronte con un dondolio.

## Premi del Casino', 6.0.0
Cinque oggetti con `cz:1` e peso 0 (`CZP` in `src/src_casino.js`): non escono mai in corsa, si vincono da Zarko croupier e se ne porta uno per corsa. `RG.cz` = la corsa ne ha almeno uno. `dado` e' ora un oggetto ATTIVO. Dettagli in `docs/mercante.md`.

## Corsa in tre atti, 5.0.0 (26 dicembre 2026, richieste utente; prevale su tutto cio' che segue)
- Tre scontri grossi per pianeta, sempre in quest'ordine: MINI BOSS (guardiano), INSEGUIMENTO (creatura, va abbattuta per forza), BOSS del pianeta in fondo. `ptBig(k)`. Guardiano e inseguimento non escono piu' come tappe comuni ne' nei bivi. Nove o dieci tappe: `q` = tappe per atto ([2,2,2], [3,2,2], [2,3,2], [2,2,3]); corsa vinta 5-7 minuti.
- Tappa nuova TEMPESTA (`src/src_storm.js`, marcatore `TM`, scelta dall'utente al posto di convoglio, scorta e nidi): 21 s di vento e poco cielo, file di ostacoli, raffiche annunciate che spostano il rover (`ptHold`), un oggetto in premio. `TMP[pianeta]` = nome, colori, forza `w`, ostacolo `ob`, distanza di vista `far`. Manes sterzo lento (`PT.slk`), Favilla pioggia di fuoco (`arHazard`), Augura fulmini. `PP.olD` accorcia i contorni nella foschia.
- ASCESA: niente piu' boss asceso in fondo a ogni corsa. Il pianeta si completa battendo il suo boss (`SV.imp`, sblocca il successivo); tornandoci tutta la corsa e' ascesa (`run.asc`, `impCyc()`): nemici x1,2, tre scontri piu' forti e veloci, aura rossa, nuclei x1,5. Vinta cosi': `SV.ascW`.
- Scontri: `foCin` (entrata cinematografica, `FOT` 2,7 s), poi la barra dei boss (`foBar`, `AR.mid`), senza banner: il nome lo da' la barra. `foBoost(e,k)` = vita per scontro. Premi: 8-11 nuclei e una scelta tra due oggetti, poi patto o santuario se spettano (`rsPlace`); boss finale 13-17 nuclei.
- Barra del percorso: due rombi (`ptMarks`) segnano mini boss e inseguimento, pieni quando sono battuti; il terzo e' il boss.
- Equilibrio (bot `ptsim.py`, UL=1 SK=.8, 16-24 corse): 14/20, 6/20, 8/20, 4/16, 4/20 vinte sui cinque pianeti (4.13.0: 17/24, 4/24, 6/24, 2/24, 4/24). Il Vetraio di Manes era un muro: vita da x1,6 a x1,3 dopo questa misura.
- Prove: `tools/rev/tappa.py` (una tappa fotogramma per fotogramma), `bivio2.py`, `__cg.ptSet(lista,i,asc)`.

## Rover caduto, 4.1.0 (25 dicembre 2026, richiesta utente: la corsa persa diventa un rover caduto)
- Morendo `rkFell` salva in `SV.cad` il pianeta e due oggetti a caso di quelli che si avevano; alla prima strada della corsa dopo su quel pianeta compare l'arco `mio` (`rkMine`): se ne riprende uno. Senza oggetti: 2 nuclei e qualche essenza. Vale una volta sola. Prova: `__cg.cad`, `__cg.arcq`.

## Stili di gioco, patto oscuro e santuario, 3.15.0 (25 dicembre 2026, richieste utente; prevale su cio' che segue)
- Richiesta: oggetti che cambiano il modo di giocare, su movimento e sparo, anche con comandi diversi, alcuni con un prezzo vero. `src/src_style.js` (marcatori `SY`, dati `RSI`, stato `RS`, `RG.st`=1 se la corsa ne ha uno). `h` = istruzione mostrata quando si prende.
- Movimento: `scatto` (doppio tocco a sinistra o a destra: due corsie, taglia e cancella i colpi; `rsTap` nel pointerdown, ricarica 1 s, invulnerabile .4 s), `scia` (muovendosi parte in avanti una scia che brucia; fermi da 1,2 s arma x.65), `sfioro` (patto, -25%: ogni colpo o nemico evitato di poco carica, al 5o vampata).
- Sparo: `carica` (tenere premuto carica, il rilascio scarica tutto: `rsFire` al posto dello sparo; a 1,7 s e' pieno, a 2,6 s parte da solo al 75%; `RSW` corregge arma per arma, misurato circa 1,35 volte lo sparo normale col rilascio giusto), `ancora` (stessa corsia: danno fino a x2 in 4 s, si azzera spostandosi), `sangue` (patto, -25%: danno x1,8, sparare consuma 1,6% di vita al secondo fino al 15%, i nemici distrutti la restituiscono).
- 6 combinazioni (87 in tutto, 86 oggetti). `RSNO`: scia non si propone con ancora o lumaca.
- PATTO OSCURO: `run.ht` = colpi presi dall'ultimo boss (al massimo uno ogni .5 s). Dopo il primo e il secondo boss esce con probabilita' `rsDark()`: 100% senza colpi, circa 73% con 2, 50% con 4, 29% con 6, 0 da 10. Il titolo dice quante volte si e' stati colpiti.
- **Prezzo del patto oscuro (decisione del 28 dicembre 2026).** Ogni oggetto costa dal 10% al 35% della vita massima in base alla sua potenza. La fascia riguarda il singolo oggetto. I nuovi prezzi dei singoli oggetti restano da definire.
- **Limite confermato il 28 dicembre 2026.** Il giocatore puo' cedere al massimo il 60% della vita massima in totale (`rxPact`). Il gioco propone nuovi patti solo se la quota gia' ceduta (`run.mh`) e' inferiore al 50%. Per esempio, con il 45% gia' ceduto, un oggetto che costa il 20% porta il totale al 60%.
- **Prezzi nella 7.7.0.** Catena del sole nero e Falce del debitore costano il 20%, gli altri cinque oggetti il 25%.
- SANTUARIO CELESTE: `run.cs` = tappe ripulite (strada, agguato, inseguimento, passaggio con almeno 5 nemici: 1 se non passa nessuno, .5 sopra il 90%, .2 sopra l'80%; avviso "Tappa ripulita"). Dopo un'arena o un boss esce con `rsLight()` = 32% per tappa, massimo 90%, al massimo due a corsa, poi il conto riparte. Offre solo oggetti celestiali. Un solo luogo per volta: il patto ha la precedenza.
- Gli stessi conteggi pesano gli archi sulla strada in `rgPlan`. `rsPlace` da `ptExit`, `rsEnd` riporta alla guida senza conto alla rovescia.
- Schede: etichetta CELESTE o OSCURO e bordo a sinistra.
- Prove: bot su Viridia 9/28 (prima 7/28), Ferrox 12/20: difficolta' stabile. Il bot tiene sempre premuto: `carica` per lui vale meno che per una persona. Script: `win.py`, `runs.py` (colpi, tappe ripulite, luoghi usciti), `dps.py`.
- Decisione del 27 dicembre 2026: restano prioritari gli oggetti che cambiano il modo di giocare. Con moderazione si possono introdurre anche oggetti che migliorano solo le statistiche, soprattutto se rafforzano le sinergie con altri oggetti.
- Decisione del 27 dicembre 2026: il gesto del giocatore e' facoltativo per i nuovi oggetti. Sono ammessi anche effetti passivi, automatici o a tempo. Restano invariate le attivazioni degli oggetti esistenti.
- Dalla 3.16.0 i 17 oggetti elencati sotto si attivano con un gesto. I gesti si leggono in un solo posto, `GS`/`gsTick` in `src/src_style.js` (chiamato da `rgPlay`; `gsKill`, `gsReset`). In prova: `__cg.gs`, `__cg.rcd`; il bot (`rgStep`) alza il dito circa 1 s ogni 5.
  - cambio di corsia: tuono (carica il fulmine, parte al colpo dopo), calamita, semina (pianta dov'eri); due corsie in un colpo: marea (stessa direzione); da bordo a bordo entro 2,5 s: anello; ritorno al centro da un bordo: pressa;
  - corsia tenuta: trivella 1,4 s, girasole 1,5 s, sottile 1,1 s (il piu' robusto davanti, `gsAhead`);
  - dito alzato: paperella (una ogni 1,6 s di dito tenuto giu', massimo 3), nettare .45 s, buio .9 s (niente rallentatore);
  - schivata per un pelo: specchio, orologio (attesa minima 6 s); stesso nemico colpito per 1,2 s: satellite; nemici distrutti: ombrello ogni 10, dado ogni 12 senza farsi colpire.
  - Restano a tempo per scelta: seme di stella (sboccia se non ti colpiscono), trasformazioni, combinazioni di caldaia e alveare.

## Armeria e prima arma casuale, 3.12.1 e 3.12.2 (25 dicembre 2026, richiesta utente: usciva quasi sempre il ventaglio; prevale su cio' che segue)
- Tutte le armi aperte escono con la stessa probabilita' (`rgArms`, mescolata uniforme `rgMix`: non usare `sort(()=>Math.random()-.5)` per estrarre, favorisce chi sta davanti). Quelle in `RKU` (`w_*`) solo dopo lo sblocco nella base.
- Zarko (a chi ha solo il blaster) propone un'arma a caso, non piu' la meno cara. In armeria le proposte sono DUE, mai tre (3.12.2, richiesta utente). Per la prima arma costano uguale (media, al massimo il 90% delle essenze) e sono tutte alla portata: prima lo era solo la meno cara. Dalla seconda in poi prezzo per arma.
- Prova: `tools/rev/armi.py` (frequenze). Prima: Zarko ventaglio 87% senza sblocchi; ora 12-13% ciascuna delle 8 armi. Bot 60 corse: Ferrox 41, Nivalis 20, Viridia 23, Pyros 11, Umbra 14 (stabile).

## Oggetti, arma unica e viaggio tra i pianeti, 3.12.0 (25 dicembre 2026, richieste utente; prevale su tutto il resto)
- OGGETTI GRATUITI: `rgGift` con `rgFreeN()` = uno solo (40%, "Prendi o lascia", scheda gia' aperta, PRENDI o LASCIA E RIPARTI) oppure due tra cui scegliere; mai tre. I boss ne danno sempre due. Vale per arena, guardiano, creatura, zona segreta, sfida e santuario. Armeria (si paga) e patto invariati.
- UNA SOLA ARMA: mai blaster piu' un'altra. `wTake(id,end)` toglie l'arma attuale e avvia l'evoluzione con `fid` (arma di partenza): il blaster si smonta e diventa la nuova, si vede sempre. Livelli in `wLv`: dal blaster se ne perdono `WLS`=[1,2,2,3,3] secondo il pianeta dell'arma (minimo Lv.1); tra due armi non base livello ed esperienza restano uguali. Armeria e Zarko mostrano gia' il livello che si avra'. `wCur()` = arma attuale; `rgWeapon()` = la stessa, null se blaster.
- VIAGGIO: vinta una corsa, `SV.kw`={id,l,it,co,pl}. Volando su un ALTRO pianeta (`gxLaunch`) il volo passa nella nube (`gxNube`, `gxNubeTick`, tempi `GXN`): gli oggetti si staccano uno alla volta, le essenze scivolano via, l'arma si smonta fino al Lv.1. Nessuna scritta e non si salta. `startRun` parte con quell'arma al Lv.1 (`kw.to`). Se si rigioca lo stesso pianeta o si perde, si riparte dal blaster.
- Conto alla rovescia: `CDN` .32 s a numero (prima .25), numero circa meta' di prima.
- Bot (60 corse, tutto sbloccato): Ferrox 43, Nivalis 19, Viridia 29, Pyros 12, Umbra 14: in linea con la 3.11.
- Prove: `nube.py`, `newui.py`, `ldpl.py` (apre il gioco da zero su ogni pianeta: su Nivalis dava errore di caricamento, corretto).

## Percorso a tappe, 3.0.0 (24 dicembre 2026, richiesta utente; vale piu' di tutto il resto del file)
File nuovi: `src/src_path.js` (marcatori `PT`: tappe, zone, passaggi, bivi, segrete, ostacoli), `src/src_foes.js` (`FO`: inseguimenti e guardiani), `src/src_sign.js` (`SB`: attacchi unici dei boss).
- I 5 giri non esistono piu'. `ptNew` estrae 9-11 tappe in `run.sg` = `[{k,z,n,u?,alt?,sec?}]` (k tipo, z zona di `WVAR`, n avanzamento, u tipo di passaggio, alt = altra via del bivio, sec = ingresso segreto) piu' 2-3 `zarko`; `run.si` = tappa attuale, `run.sN` = tappe senza Zarko. Regole: mai due uguali di fila; primo boss tra 2a e 4a; terzo boss in fondo; una `strada` (con l'armeria) sempre prima del primo boss; Zarko mai vicino a un altro Zarko; 1-2 bivi mai davanti a un boss.
- `cycle` 0..4 resta il livello di difficolta', ricavato dall'avanzamento. `impCyc()` = ultima tappa. `run.pl.c`, `run.nk`, `RG.got` si confrontano con `run.si`.
- Flusso: `ptEnter(i,mode)` ('first' inizio o ripresa, 'cut' dopo una schermata, vuoto = guidando) -> `ptTick` -> a 7-10 s dalla fine `PT.step` 1 (bivio) o 2 (`ptPre`: zona nuova + indizi) -> `ptGo`. Arene e boss finiscono in `ptExit` (premio, poi si riparte o atterra Zarko). `ptBusy` impedisce il cambio durante sfide, archi, varchi, creature vive.
- Tipi: strada, agguato, passo (tunnel, ponte, canyon: `ptStrip` + file di ostacoli `PTO`, corsie libere concatenate da `ptSafe`), caccia, mini, arena (sole ondate, da' un oggetto), boss, zarko, segreta.
- Premi: boss 6-10 nuclei (asceso +2/3) e oggetto, nessuna cura; guardiano 3-5 nuclei e oggetto; creatura abbattuta 1-2 nuclei e oggetto (se la semini solo un po' di vita); segreta 3 nuclei e oggetto; arena oggetto. Circa 40 nuclei e 7 oggetti a corsa vinta.
- Corse sospese: riprendono dall'inizio della tappa. Quelle della 2.x si chiudono da sole, con i nuclei accreditati. Record in percentuale: `SV.bp` (`ptBest` legge anche il vecchio `SV.best`).
- BIVIO (4.8.0, richiesta utente: "troppo lento", il gioco si ferma e si toccano due caselle; niente piu' scelta con lo sterzo). `ptForkOn` a z -80 -> ci si arriva di corsa (4,5 s), a `PBZ` -21 m stato `fork`: tutto fermo senza limite di tempo -> `pbGo(-1|1)` da tocco, clic o frecce (i primi 200 ms non contano) -> il rover imbocca il ramo da solo, 1,2 s senza danni, circa 3,5 s fino alla strada intera (velocita' fino a 21). Dalla pausa si torna al bivio ancora da scegliere. Tre forme: due curve (40%), sinistra sale e destra scende, il contrario (30% l'una; `window.__fkq` .1/.5/.9). Nei test `window.__fkA`=-1|1 sceglie da solo (lo fa gia' `rgStep`). Prova: `tools/rev/bivio.py`.
- Schede del bivio: `#forkH` / `pbHud`, testi in `PTW` (effetto reale della tappa: se cambia un premio, cambiare anche qui). Due pulsanti larghi in basso, a portata di pollice (4.8.0). Nessuna raffica finale prima di un bivio.
- HUD: `#route` = barra e percentuale fino al finale; `#midH` = vita di creature e guardiani.
- Doppio tocco (entro 360 ms) sull'evoluzione: `evoTap`/`evoSkip`. Il x2 tenendo premuto e' stato tolto. Conto alla rovescia .75 s, suono sinusoidale morbido (`SND.count`).
- Equilibrio: `RGBK` = danno dei boss per pianeta, con sconto al 2o e 3o boss. Bot (`SK=.8`, tutto sbloccato, 3.1.0): Ferrox 103/160 (obiettivo dell'utente 65%), Nivalis 20/45, Viridia 16/45, Pyros 16/60, Umbra 8/45. Corsa vinta: circa 6-7 minuti di gioco, come la 2.1.0.
- 3.0.1 (richiesta utente): TOLTE la cura del 25% dopo i boss e l'aiuto al danno delle armi deboli contro i boss; non rimetterle. Restano gli oggetti da arene e creature abbattute.
- 3.1.0: l'arma venduta da Zarko a chi ha solo il blaster alzava le vittorie del bot di circa 15 punti; `RGBK` e `RGDM` alzati su tutti i pianeti per compensare. Per misurare differenze di pochi punti servono almeno 150 corse. `NON FINITA` con `BLOCCO` puo' essere solo un boss finale affrontato col solo blaster (oltre 200 s): guardare la vita del boss.
- Prove in `tools/rev`: `ptsim.py` (corse complete: PL, RV, UL, SK, GOD), `bosst.py` (durata e danni di un boss), `ptflow.py` (flusso col dito), `ptshot.py` (immagini di tappe e firme), `ptperf.py` (draw call e picchi). Debug: `__cg.pt`, `__cg.ptSet(lista,i)`.

## Pianeta 1: una scelta garantita prima del primo boss, 4.8.0 (26 dicembre 2026, richiesta utente)
- Richiesta: sul primo pianeta il boss arriva solo dopo che il giocatore ha potuto scegliere un'arma o un potenziamento, senza correre.
- DIFETTO TROVATO: l'arco dell'armeria della prima strada era previsto al 60-70% della tappa, ma `rgRoad` salta gli incontri negli ultimi 9 s: compariva nel 5% delle corse su Robigo (15% su Persona).
- Solo pianeta 1 (`SV.planet===0`): prima strada piu' lunga di 5 s con arco al 38-45% (`run.pl.fs`; 50-58% fino alla 4.9.0, anticipato su richiesta dell'utente: compare dopo circa 12,5 s invece di 15), primo boss mai prima della 3a tappa (`ptNew`, `b1`), e se comunque non c'e' stata nessuna scelta (`run.ofr`, messo da `rgPick`) ne' arma ne' oggetti, `ptNeed` fa comparire prima del boss un arco largo quanto la strada (`rgArc(d,x,wd)`): armeria, o santuario sotto le 10 essenze. Si puo' sempre uscire senza comprare.
- Misure (`tools/rev/offerta.py N pianeti`): almeno una scelta prima del boss 50% -> 100%; secondi minimi prima del boss 21 -> 47. Bot (SK .85, tutto sbloccato, 60 corse): vinte 31 -> 40.
- Sugli altri pianeti l'arco compare di rado (15% su Persona) e resta cosi': l'utente vuole la correzione solo sul pianeta 1 (26 dicembre 2026).

## Relitti dei pianeti, 3.6.0 (25 dicembre 2026, richiesta utente: 5 oggetti unici per pianeta con sinergie nuove)
`src/src_relics.js` (marcatori `PI`). 25 oggetti `RLI` nello stesso formato di `RGI` piu' `pl` (pianeta): escono solo li' (`plHere` filtra scelte, voci di Zarko e casse), peso 3,6 (circa una scelta su due ne mostra uno), etichetta "SOLO SU ..." nella carta. 37 combinazioni nuove, sempre con oggetti comuni o tra relitti dello stesso pianeta (due pianeti non si mescolano mai).
| Pianeta | Oggetti (id) | Meccanica che prima non c'era |
|---|---|---|
| Ferrox | ruggine, rottami, trivella, pressa, alveare | debolezza che si accumula, scudi di rottami, colpo dal sottosuolo, ammucchiare i nemici, insetti alleati |
| Nivalis | ecogelo, pattini, sottile, carillon, bufera | danno ripetuto dopo 2 s, lastre che fanno scivolare, meta' della vita, 6 bersagli diversi di fila, i colpi deviano |
| Viridia | contagio, semina, nettare, liana, muta | veleno che passa, torrette, nemici innamorati, due nemici legati, esca |
| Pyros | caldaia, magma, ossidiana, fenice, zanna | calore da sparo, pozze in corsia, gelo e fuoco insieme, fenice ogni 24 nemici, danno da vicino |
| Umbra | marea, debito, buio, rosario, travaso | spinta di lato, danni in ritardo, invisibile e danno doppio, linee tra le stelle, danno in eccesso |
- Stato in `RP`; agganci `plDmg` (in `hitE`), `plHit plKill plShield plHurt plDebt plPlay plClear plReset`. Un bersaglio gia' a 0 di vita non va ricolpito da `plHit` (danno negativo).
- Misura (danno al secondo in unita' `it`; satellite 4-6): pressa 4, trivella 3, pattini 1,5 (+ schivata), contagio 7, muta 4, caldaia 3, ossidiana 3, rosario 2, marea 4. Corse del bot con i relitti: Ferrox 19/24, Nivalis 8/24, Viridia 12/24, Pyros 9/24, Umbra 8/24.
- Prove: `DA=44 combos.py` (solo le combinazioni dei relitti), `relv.py out.png pianeta "a+b:secondi,?condizione"` (immagini).

## Rilascio 2.0.0 (24 dicembre 2026, approvato dall'utente)
- Unito a `main` e messo nell'artifact ufficiale. Copia NORMALE: i file del repo senza flag `DEV_*` (si parte da Ferrox, gli altri pianeti si aprono vincendo).
- Copia di prova con pianeti e bestiario aperti, solo per i test: `sed -e 's/^const DEV_PL=false;/const DEV_PL=true;/' -e 's/^const DEV_BX=false;/const DEV_BX=true;/' game.js > /home/claude/dev/game.js && cp index.html audio.js three.min.js manifest.json sw.js *.png /home/claude/dev/`.
- Artifact di prova: ELIMINATO il 24 dicembre 2026 su richiesta dell'utente. Non ricrearlo: si aggiorna solo l'artifact ufficiale.
- Salvataggi: chi arriva dalla 1.x riparte da zero, restano le opzioni; il vecchio salvataggio e' copiato in `cingolo_save_v1_pre_roguelite`. Verifica: `REPO=/home/claude/rel python3 relcheck.py`.

## Revisione degli oggetti, 2.1.0 (24 dicembre 2026; vale piu' delle sezioni sotto)
- Metodo: `tools/rev/misura.py` (ogni oggetto: danno, uccisioni, vita persa e curata, scatti al minuto; `IDS=a,b+c N= PLS= W=`), `combos.py` (ogni combinazione si attiva senza errori), `odds.py` (quante se ne vedono in una corsa), `combv.py` (schermate). La vita persa oscilla di 6-8 punti tra una misura e l'altra: guardare solo le differenze grandi. Il bot non schiva i cerchi rossi.
- Scoperta: i proiettili nemici fermabili sono pochi (circa 10-30 al minuto, quasi mai diretti sul rover); un oggetto che ferma SOLO colpi diretti non si sente. Ogni oggetto difensivo deve anche fare qualcosa ai nemici o coprire gli attacchi ad area.
- Rifatti: calamita (`RX.mg`: due nemici si scontrano), specchio (anche i colpi vicini), lumaca (rallenta anche i nemici), ombrello (attacchi ad area, `rxShield(k)`: `RX.hk` 1 proiettile, 2 urto, 0 area), anello (onda `RX.ar`, mesh `rxSweep`), scatola (conta i danni, `RX.rec`), seme (sboccia dopo 10 s senza danni, `RX.grow`, `rxBloom`), bussola (ritorno a ricerca, danno doppio).
- Rafforzati: custodi, cactus, stella (insegue), tamburo, lente; patto: cuorenero 4% ogni 6, falce 40% (boss 10%), occhio boss -25%. Barattolo "goloso" ora "sputaschegge" (l'utente non capiva il nome).
- 44 combinazioni: OGNI oggetto ne ha almeno una, anche attivi e patto (`rgOwn` = posseduto o attivo; `rgCombo` lo usa). Oggetto nuovo = almeno una combinazione che cambia un comportamento, non un numero. Peso `RGCW` 2.2 per chi completa una combinazione: corse con almeno una da 37% a 74% scegliendo a caso.
- Raccolta > TROVATI: sezione COMBINAZIONI (`rgCbCat`, scoperte in `SV.cbd`). Tendina: anche l'oggetto attivo.
- `RGW`/`rgFit`: bussola e lente non si propongono con armi che non sparano proiettili dritti.
- Equilibrio: `RGH/RGDM` degli ultimi giri alzati (Ferrox invariato) per compensare. Bot, vittorie: Ferrox 14/18, Nivalis 9/21, Viridia 5/21, Pyros 5/21, Umbra 3/21.

## Decisioni dell'utente (23 dicembre 2026)
- Riferimento: The Binding of Isaac (solo la struttura, niente nomi o grafica). Obiettivi: poteri casuali, combinazioni, sconfitta che pesa, crescita tra le corse.
- Corsa = un pianeta, 5 giri, 10-15 minuti; il boss dell'Ascesa la chiude con la vittoria e sblocca il pianeta seguente. Niente giri infiniti. Vittoria per un nuovo giocatore in circa 5-8 tentativi.
- Si perde tutto a fine corsa (armi, oggetti, essenze). Si parte dal blaster e si porta blaster + 1 arma; le armi salgono di livello usandole, piu' in fretta; munizioni infinite.
- NIENTE scelta della strada dopo Zarko (23 dicembre 2026, sostituisce "2-3 strade a ogni giro"): dopo Zarko si riparte subito. I luoghi capitano ogni tanto A META' CORSA come incontri casuali e procedurali: archi sulla strada, si entra passandoci sotto, si ignorano passando di fianco. Luoghi: armeria (arma A PAGAMENTO), santuario celestiale (cura + 1 oggetto su 3), sfida a rischio, patto oscuro (a volte dopo un boss, piu' probabile se non ti ha colpito: oggetto fortissimo per vita massima).
- Oggetti dopo ogni boss e nei luoghi. Passivi (cambiano gli spari, l'aspetto del rover, regole strane: NON semplici numeri) e attivi (uno solo, si ricarica uccidendo). Descrizione breve sempre visibile. Tono: relitti alieni, celestiali, buffi. 50 oggetti (24 dicembre 2026, sostituisce i 100: 42 passivi + 8 attivi, piu' 5 poteri del patto), trasformazioni con 3 oggetti della stessa famiglia.
- Zarko non vende armi: oggetti, cure, scorte, chiavi e informazioni; raramente suggerisce una combinazione ("ho sentito dire che sono forti").
- Le ESSENZE (23 dicembre 2026): si ottengono uccidendo i nemici, come le anime di Dark Souls; nulla da raccogliere a terra. Monete, oro, denaro, portafoglio, cassa del negozio NON esistono, ne' nei testi ne' nella grafica (IT "essenze", EN "essence"). Colore: lilla `--ess` #cbb8ff / `--ess2` #8a6cf0, icona a goccia `.cn`; il giallo non significa piu' monete. Niente cubetti gialli a terra (sembravano monete). Controllo: `tools/rev/ess.py`.
- Due valute: essenze (solo in corsa) e una seconda risorsa da boss e traguardi per la base. Alla base si sbloccano oggetti e armi trovabili (valuta) e nuovi rover (imprese). Le 5 armature diventano rover-personaggio con potere e oggetto iniziale.
- Seconda vita solo con un oggetto raro. Salvataggi vecchi azzerati per tutti. Schermata d'evoluzione sempre completa, x2 tenendo premuto.
- Si costruisce a tappe giocabili, provate dall'utente una alla volta.

## Tappe
1. FATTA (corretta in 2.0.0-prova4 dopo le osservazioni dell'utente): corsa di 5 giri, incontri lungo la strada, armeria, santuario, campo dei caduti, blaster + 1 arma, 15 oggetti passivi, 8 combinazioni.
2. FATTA (2.0.0-prova5): sfida a tempo, patto oscuro, 8 oggetti attivi, Zarko con 2 oggetti e la soffiata, 55 oggetti (42 passivi, 8 attivi, 5 del patto), 18 combinazioni.
3. FATTA (2.0.0-prova6): nuclei, 34 cose da sbloccare nella Raccolta, 6 rover con potere, difetto, oggetto iniziale e impresa.
4. FATTA (2.0.0-prova7): 7 famiglie e 7 trasformazioni, nuclei aumentati, equilibrio, pulizia.
5. RILASCIO 2.0.0: prezzi degli sblocchi alzati (totale 1050 nuclei, circa 30 corse: per l'utente 7-10 era troppo rapido), Pyros e Umbra un po' piu' facili, armi corte che arrivano al boss.

## Tappa 4 (src/src_forms.js, marcatori `TF`)
- Famiglie `RGF` (natura, giochi, tempesta, astri, macchine, luce, ombra): ogni oggetto ha `RGI[id].g`. Con 3 della stessa famiglia (l'attivo conta finche' lo porti) scatta la trasformazione: `rfSync` (da `rgSync` e quando cambia l'attivo), salvata in `run.tf`, non si perde. Le vecchie `f` r/c/b restano solo come dato interno.
- Poteri: `rfPlay` (da `rxPlay`), `rfKill` (da `rxKill`), `rfWave` (inizio ondata o boss, da `rxActTick`). Aspetto: `RFD[f]`, colori ZM/ZG dove devono restare uguali su ogni pianeta. Annuncio nella schedina `#stCard`.
- Scheda di scelta e Zarko: `rfCard(id)` = "ASTRI 2/3", evidenziata se completa il terzetto. Raccolta: `rfCatalog`, trovate in `SV.tfd`. La Raccolta si disegna solo quando si apre (`arRender`).
- Tolti: partenza avanzata, capacita' del caricatore, schede del mercante, vendita di armi e armature.
- Bot SK 0.8, tutto sbloccato, 12 corse a pianeta, vittorie: Ferrox 5, Nivalis 3, Viridia 3, Pyros 0, Umbra 1. Una corsa su tre circa ha una trasformazione (il bot sceglie a caso).
- Costo: 181 draw call con 15 oggetti, 150-161 con 4 trasformazioni, contro 121 senza.
- Test: `forms.py out.png [PL]`.

## Tappa 3 (src/src_base.js, marcatori `BK`)
- ESSENZE SOLO DAI NEMICI (24 dicembre 2026, richiesta utente): il Campo dei caduti fa rialzare 9+giro nemici che valgono il triplo (`rkFallen`, `e.fal` in `coinKill`); gli obiettivi danno nuclei.
- NUCLEI (EN "cores"), seconda risorsa: rosa `--nu` #ff8ac8, icona esagono `.nu`. Boss 6-10 (media 8), boss asceso 2 o 3 in piu' (24 dicembre 2026, richiesta utente; estratti in `run.pl.nu`), obiettivi 3 (boss 4). In corsa stanno in `run.nu`, passano in `SV.nu` a fine corsa (`rkBank` da `runEnd`): chiudere e riaprire non li raddoppia (`run.nk` = ultimo giro premiato). Col bot circa 25-35 a corsa; tutto costa 245, quindi 7-10 corse.
- Sblocchi: `RKU` (id -> prezzo, `w_` = arma), aperti in `SV.ul`, controllo `rkOpen(k)` usato da `rgDraw`, `rgArms`, `rgWeapons`, `rxPactIds`. Le armi non dipendono piu' dal pianeta. Raccolta: schede SBLOCCA (`rkShop`, `rkBuy`) e TROVATI (`rgCatalog`).
- Rover = vecchie armature: `RV` (vita, difetto, oggetto iniziale, impresa), nomi/poteri/storia in `ARMORS`/`LGEN.ARMORS`; `SV.worn` = in uso, `SV.armors[id]=3` = sbloccato. Contatori delle imprese in `SV.ft` (`rkFeat`: k nemici, nb boss senza colpi, inc archi, sf sfide, win vittorie). `maxHP`/`defense` leggono `RV`. La corsa sospesa ricorda il suo rover (`SV.rs.wo`). Simbionte: ricrescita in `rkTick`. Rottamaia: cadenza x0,92 in `rxRate`.
- Bot SK 0.8 su Ferrox: rover di serie 0 vittorie su 8, gli altri da 1 a 3 su 5 con tutto sbloccato (poche corse).
- Test: `base.py out.png [it|en]`, `rgsim.py` con `RV=brace UL=1`. Hook `__cg.rk`, `rkSet({nu})`, `rkFeat(k,n)`, `rkUlAll()`, `rkWear(id)`.

## Tappa 2 (src/src_items.js, marcatori `RX`)
- Dati aggiunti a `RGI/RGC/RGP` con `Object.assign`. `a:N` = oggetto attivo (si ricarica con N punti: nemico 1, grosso 2, boss 8), uno solo in `run.ac={id,c}`, pulsante `#acB` sotto la linguetta delle armi (`rxBtn`, `rxUse`). `f:'p'` = oggetto del patto, peso 0 (mai negli altri posti), `mh` = quota di vita massima tolta (`run.mh`, tetto 60%, applicata in `maxHP`).
- Agganci: `rxPlay` (ogni passo, passivi), `rxActTick` (ogni passo, anche senza oggetti: sfida, attivi a tempo, campana), `rxHit`, `rxKill`, `rxCrate`, `rxHurt`, `rxShield` (annulla un colpo), `rxRate` (cadenza), `rxCharge`, `rxClear` (da `clearWorld`).
- Sfida (`RX.sf`): 12 secondi, 16+3 x giro nemici, comparsa x2,1, il giro si ferma (`phaseT`); vinta = 1 oggetto su 3 (`rxPrize`), persa = niente. Contatore in `#sub`.
- Patto (`rxPact`): 2 oggetti tra cui scegliere o rifiutare; esce dal giro 2, molto piu' probabile se il boss precedente non ti ha colpito (`RX.bh` -> `run.clean`), per prezzi e soglie vedi la sezione sul patto oscuro sopra.
- Zarko: 2 oggetti, 1 scorta, chiave o scanner, "Soffiata" (`run.inf`: 2 incontri doppi nel giro dopo).
- Aspetto: gli oggetti senza posto in `RGA` prendono in ordine i 10 posti di `RGSL`; oltre, l'effetto c'e' ma il modello no.
- Test: `items.py [PL]` (ogni oggetto da solo, danno fatto), `sheet.py out.png da a` (tavola dei modelli), `rgv.py` viste `strada strada2 sfida patto`. `__cg.rgArm(id,lv)`, `rgSfida()`, `rgPatto()`, `rgFull()`.
- Bot SK 0.8 dopo la tappa 2: giro medio della sconfitta Pyros 3,4, Umbra 2,5 (all'inizio 3,9 e 2,8).

## Come e' fatto (src/src_rogue.js, marcatori `RG`)
- Dati: `RGI` (oggetti: famiglia `f` r/c/b, colore, peso `w`, prezzo `p`, testi `[it,en]`, icona), `RGC` (combinazioni esplicite), `RGP` (luoghi), `RGM` (tono del giro dopo: calmo/normale/duro). I testi degli oggetti NON stanno in `LGEN`: si leggono con `rgT`.
- Stato della corsa in `run` (`it` oggetti, `pl` incontri del giro, `md` tono, `usH` cuore usato). `SV.weapons`, `SV.coins`, `SV.keys`, `SV.scan`, `SV.spent` valgono solo per la corsa: li azzera `runEnd`. Restano `SV.planets`, `SV.best`, `SV.wins`, `SV.runs`, `SV.fd` (catalogo). Punto di ripresa `SV.rs` (`runCk(cyc,nx)`; `nx=1` = chiuso durante la sosta da Zarko: si riprende dal giro dopo).
- Flusso: boss -> `rgReward` (fase `exit`, `RG.got`) -> Zarko -> RIPARTI -> `rgNext` (giro dopo).
- Incontri: `rgPlan` (chiamata da `startCycle`, prima di `calcDiff`) estrae tono del giro (`run.md`), 0-2 incontri con momento, uno o due archi affiancati, contenuto gia' deciso e posizione del varco verde, tutto in `run.pl` (chiudere e riaprire non cambia niente). Al giro 1 sempre l'armeria; mai due giri di fila senza incontri; i pesi (`w`) guardano vita, arma, essenze, ultimo incontro. `rgRoad` muove gli archi (pool `RGK`), `rgEnter` entra, `rgPlace(id,d)` apre la scelta, `rgBack` riporta sulla strada nello stesso punto del giro. Al giro 5 `rgWin` -> `gameOver('win')`. `gameOver()` distrutto, `gameOver('quit')` abbandonata.
- Stato `pick` + `#pick`: schede in basso, piedistalli 3D in alto (`rgStageOn/Off`, `rgTick`, basi in `RGS.b` costruite alla prima visita, materiali ZM/ZG).
- Effetti: `rgHit` (da `hitE`), `rgKill` (da `killE`), `rgCoin`, `rgHurt`, `rgLethal`, `rgPlay` (ogni passo). Regole: il danno e' in unita' `rgU()` = `D.hp` (vita dei nemici del giro), gli effetti partono A TEMPO (`RG.cd`) e non a ogni colpo, i danni degli oggetti hanno `wid` che comincia con `@` e fanno scattare solo fuoco e gelo (niente catene infinite). MAI togliere elementi da `eshots` dentro `hurt`: usare `RG.clr`.
- Essenze (game.js): i nomi interni restano `SV.coins`, `run.coins`, `d.coin`, `coinKill`, `.cn`, `.coinbox`, id scorta `oro` (= Patto d'essenza); segnaposto delle battute `{essenze}`. Id cambiati: oggetto `barattolo` (era salvadanaio), luogo `caduti` (era deposito); `startRun` scarta gli id sconosciuti delle corse sospese. Chiosco: alambicco al posto del registratore (`r.drawer/r.crank/r.regFlag` = stantuffo, valvola, livello). Livelli cliente: Abituale, Fidato, Di famiglia. Marcatore alfa 0.5 tolto dallo shader. Limite noto: sul ghiaccio chiaro di Nivalis le scie appaiono bianche. Nessuna moneta a terra (tolti `spawnCoin`, `coinRow`, `COINI`, aspirazione, monete a rarita'). `coinKill(e,mul)` in `killE` accredita subito `d.coin` x `coinVal()` (`RGCOIN`; boss x3, diramazione x3, patto d'essenza x1,5) e `SOUL.give` fa volare scie di luce lilla nel rover (pool di 26, disegno con `SG`); `SOUL.pend` = parte che il contatore mostra solo all'arrivo. Un nemico che si schianta sul rover (`e.ram`) non da' niente. Casse: esperienza per l'arma (4, rare 14) e le rare riparano l'8%. Gli schemi che erano file di monete ora hanno nemici. Il vecchio capitolo "Monete" di `docs/corsa.md` non vale piu'. Suono `SND.rg('soul')`. Test: `soul.py out.png`.
- Obiettivi della base: premio in nuclei (vedi Tappa 3).
- Aspetto: `RGD[id]` modello (stesso sul piedistallo e sul rover), `RGA[id]` posto sul rover, `rgLook`. Per un oggetto nuovo: `RGI`, `RGD`, `RGA`, effetto; controllo `__cg.rgCheck()`.
- Nocciolo instabile: con raggio 2,1 il 70% degli scoppi non toccava nessuno (nemici distanti in media 3,4). Ora raggio 3,4, danno 20 (12 negli scoppi a catena, `q.ch`) e 3 schegge a ricerca se intorno non c'e' nessuno.
- Equilibrio (game.js): `RGH/RGDM` (vita e danno per pianeta, dal primo all'ultimo giro), `RGHC/RGDC` (per giro), `RGXP` (esperienza), `rgPrice`, `runLen`, ondate `[1,1,2,2,3]`. CORROSO = +25% di danno subito. La cassa rara ripara l'8%.
- Bot (24 dicembre 2026, SK 0.8, tutto sbloccato, vittorie): Ferrox 13/18, Nivalis 6/18, Viridia 7/18, Pyros 3/18, Umbra 6/30. `rgBK()` = il Verme Scorticato fa il 12% di danno in meno. Le differenze sotto 3-4 vittorie su 18 sono rumore.
- GITTATA NELL'ARENA (`axBD`, src_arsenal): fiamma, doppietta, criogeno, mine e buco nero arrivano sempre al boss o, prima di lui, al nemico piu' vicino. Prima il Lanciafiamme non raggiungeva le torrette in fondo (ondata infinita) ne' i boss. Dopo ogni arma nuova o cambio di gittata: `python3 tools/rev/reach.py 0,1,2,3,4 arma1,arma2` (secondi per battere il boss; `g...` = ondata mai finita).
- Misure (bot, non persone): corsa vinta 7-8 minuti di gioco puro, piu' scelte, soste ed evoluzioni; con abilita' media (SK 0.8) vince 3 corse su 12 su Ferrox; giro medio della sconfitta Pyros 3,4 (era 3,9), Umbra 2,4 (era 2,8) dopo l'aumento chiesto dall'utente per i pianeti avanzati.
- Costo: con tutti i 15 oggetti 166 draw call contro 109 e 0,30 ms di logica contro 0,23 per passo.
- Test: `__cg.rg` (stato), `__cg.rgGive(...)`, `__cg.rgSet({cyc,coins,hp,x})`; script in `tools/rev`: `rgsim.py N` (corse intere col bot, `PL`, `SK`, `GOD`), `rgv.py out.png viste` (schermate), `rgflow.py` (flusso vero con ripresa), `rgperf.py`.

## Completamento fino al 111%, 6.1.0 (`src/src_goal.js`, blocco `CP`)
- 100 punti di scoperta (`CPW`, somma dei pesi 100): pianeti 10, ascesi 10, bestiario 18 (media dei tre gradini), oggetti e armi trovati 14, combinazioni 10, trasformazioni 8, armi al Lv.10 8, sblocchi coi nuclei 8, comprati da Zarko 6 (`CPZK`=30 diversi, non tutti: approvato dall'utente il 27 dicembre 2026), rover 4, premi del Casino' 4.
- 11 punti di bravura (`SV.br`): b0-b4 boss senza farsi colpire, a0-a4 ascesi, `all` corsa intera (`run.ht`=0). Si sommano subito, anche prima del 100.
- Contatori: `SV.w10` (armi al Lv.10), `SV.zb` (comprati da Zarko), `SV.br`. Il resto si legge dai dati che c'erano gia'. w10 e zb contano dalla 6.1.0.
- `run.cp0` = percentuale a inizio corsa; `cpOver` la confronta nella schermata finale. `cpNext` = traguardo piu' vicino. Test: `__cg.cpPct()`, `cpCats()`, `cpSet(o)`, `tro()`; `tools/rev/win.py`.
- NO incentivo giornaliero (scelta utente, per ora).

## Non ancora adeguato
- Nessun punto aperto noto.
