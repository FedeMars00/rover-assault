# Corsa, oggetti e progressione

## Corsa unica

**Obiettivo di durata.** Da 3 a 5 minuti per pianeta e circa 25 per una corsa completa da Robigo a Numen. Il giocatore deve poter interrompersi conservando i progressi. Per i limiti della versione attuale vedere [Ripresa e fine corsa](corsa.md#ripresa-e-fine-corsa).

Si parte da un pianeta sbloccato a scelta. Dopo il boss si raggiunge direttamente il pianeta successivo, portando arma e livello, oggetti, trasformazioni, essenze e modifiche alla vita massima. Durante la corsa l'hangar è accessibile per la pausa. Per sblocchi e Ascesa vedere [Boss](boss.md#sblocco-e-ascesa).

- In `src/src_full.js` il passaggio `rgWin → frNext → frGo` elimina i dati locali elencati in `FROFF`, comprese le informazioni sul percorso e i contatori del pianeta appena superato. Le chiavi si azzerano. Nella 7.7.0 la vita risale al massimo corrente. `run.p0` identifica la partenza, `run.leg` conta i pianeti superati.
- `ptNew` e `runCk(0)` preparano la ripresa sul nuovo pianeta prima del decollo. Se manca la destinazione successiva, `rgWin` conclude la corsa. La [scena finale](storia.md#finale) riguarda la vittoria su Augura.
- La difficoltà varia con il percorso. Per gli arrivi da un altro pianeta `frDiff` usa `FRP`, `FRH` e `FRD`. `D.u` scala solo in parte il danno degli oggetti. Per le partenze dirette controllare `RGH` e `RGDM`. Le 8 vittorie su 30 in 23–27 minuti da Robigo sono misure del bot con tutto sbloccato (`SK=.8`).
- **Fine corsa:** un solo tasto, ALL'HANGAR. Nell'hangar (`frHome`, dentro `#arD`) rover nuovi con USA, fino a tre sblocchi alla portata, GIOCA. Il pianeta scelto torna quello di partenza.
- Prove: `tools/rev/lunga.py N` (bot; `P0 RV UL GOD ONE SK`), `tools/rev/viaggio.py out.jpg` (volo vero, pausa e ripresa, bancone, fine corsa). Hook `__cg.frI`, `frSkip()`.

## Percorso per pianeta

`ptNew` in `src/src_path.js` genera **9 o 10 tappe** più le soste da Zarko. Ogni atto termina con uno scontro preciso.

| Atto | Scontro | Regola |
|---|---|---|
| 1 | Guardiano | Mini boss dopo le prime tappe |
| 2 | Inseguimento | La creatura va sconfitta |
| 3 | Boss del pianeta | Chiude il pianeta |

- `run.sg` contiene le tappe, `run.si` l'indice corrente e `run.sN` il numero di tappe senza soste. `cycle` è un indice di difficoltà da 0 a 4. In ogni atto ci sono due tappe prima dello scontro, con una possibile tappa in più in uno dei tre atti.
- I tre scontri principali non sono alternative ai bivi. Il generatore cerca di inserire due o tre soste distanziate, uno o due bivi e, talvolta, l'accesso a una zona segreta. Le tappe ordinarie includono strade, imboscate, passaggi, tempeste e arene a ondate. I due rombi di `ptMarks` indicano guardiano e inseguimento.
- Nessuna scelta di strada all'uscita da Zarko. Gli indizi anticipano la tappa successiva. Per il disegno dei due rami vedere [Mondi](mondi.md#bivi).
- Tappa nuova TEMPESTA (`src/src_storm.js`, marcatore `TM`, scelta dall'utente al posto di convoglio, scorta e nidi): 21 s di vento e poco cielo, file di ostacoli, raffiche annunciate che spostano il rover (`ptHold`), un oggetto in premio. **Dalla 8.18.0 (richiesta dell'utente) si va più veloci che in strada:** `TMV` 17 + 0,25 per giro, prima 9. La vista `far` è 12 m più lunga, così restano circa 2,5 s per schivare; durata, raffiche e secondi tra una fila e l'altra invariati. Prova: `tempesta_vel.py` (danno preso dal bot, uguale a prima). `TMP[pianeta]` = nome, colori, forza `w`, ostacolo `ob`, distanza di vista `far`. Manes sterzo lento (`PT.slk`), Favilla pioggia di fuoco (`arHazard`), Augura fulmini. `PP.olD` accorcia i contorni nella foschia.
- Flusso: `ptEnter(i,mode)` ('first' inizio o ripresa, 'cut' dopo una schermata, vuoto = guidando) -> `ptTick` -> a 7-10 s dalla fine `PT.step` 1 (bivio) o 2 (`ptPre`: zona nuova + indizi) -> `ptGo`. Arene e boss finiscono in `ptExit` (premio, poi si riparte o atterra Zarko). `ptBusy` impedisce il cambio durante sfide, archi, varchi, creature vive.
- BIVIO (4.8.0, richiesta utente: "troppo lento", il gioco si ferma e si toccano due caselle; niente più scelta con lo sterzo). `ptForkOn` a z -80 -> ci si arriva di corsa (4,5 s), a `PBZ` -21 m stato `fork`: tutto fermo senza limite di tempo -> `pbGo(-1|1)` da tocco, clic o frecce (i primi 200 ms non contano) -> il rover imbocca il ramo da solo, 1,2 s senza danni, circa 3,5 s fino alla strada intera (velocità fino a 21). Dalla pausa si torna al bivio ancora da scegliere. Tre forme: due curve (40%), sinistra sale e destra scende, il contrario (30% l'una; `window.__fkq` .1/.5/.9). Nei test `window.__fkA`=-1|1 sceglie da solo (lo fa già `rgStep`). Prova: `tools/rev/bivio.py`.
- Schede del bivio: `#forkH` / `pbHud`, testi in `PTW` (effetto reale della tappa: se cambia un premio, cambiare anche qui). Due pulsanti larghi in basso, a portata di pollice (4.8.0). Nessuna raffica finale prima di un bivio.
- Prove: `tools/rev/tappa.py` (una tappa fotogramma per fotogramma), `bivio2.py`, `__cg.ptSet(lista,i,asc)`.

## Ricompense

| Fonte | Gioco 7.7.0 | Decisione di design |
|---|---|---|
| Premio comune, santuario, rover caduto | Un oggetto da prendere o lasciare | Conservare la proposta singola |
| Premio importante | Proposta singola | Per alcuni premi è ammessa la scelta tra due oggetti |
| Patto oscuro | Fino a due alternative, una sola accettabile, oppure rifiuto | Conservare la scelta |
| Armeria | Una sola arma da comprare o lasciare | Conservare la proposta singola |

`rgGift` limita la lista al primo elemento. Lo smontaggio di un oggetto rifiutato passa da `rgScrap`. L'oggetto attivo può occupare un solo posto. Il recupero del rover caduto (`rkFell`, `rkMine`) considera fino a due candidati senza costo in vita, poi passa la lista filtrata a `rgGift`. Se la lista è vuota, si ricevono due nuclei e delle essenze.

**Robigo.** L'armeria anticipata e la garanzia di una scelta valgono soltanto sul primo pianeta. La prima strada si allunga di 5 secondi, l'arco è previsto al 38–45%. `ptNeed` gestisce l'alternativa se non è comparsa alcuna scelta. Non estendere la garanzia agli altri pianeti.

Per l'estrazione delle armi vedere [Armi](armi.md#arma-e-progressione). Le offerte di Zarko e gli sblocchi del casinò sono descritti in [Mercante](mercante.md).

## Patto oscuro e santuario

- **Patto.** Meno colpi subiti aumentano la probabilità. `rsHit` conta al massimo un colpo ogni mezzo secondo. `rsDark` usa `run.ht` e scende dal 100% a zero a dieci colpi. `rsPlace` controlla il patto dopo il guardiano e l'inseguimento. Il boss finale del pianeta passa invece a `rgWin`.
- **Regola approvata.** Un oggetto costa dal 10% al 35% della vita massima secondo la sua potenza. Sotto il 50% di vita già ceduta sono ammessi nuovi patti. Dal 50% in poi cessano le offerte. Il totale dopo l'acquisto non può superare il 60%. Se è già stato ceduto il 45%, un prezzo nominale del 20% costa solo il 15%.
- **Prezzi della 7.7.0.** Catena del sole nero e Falce del debitore costano il 20%. Gli altri cinque oggetti costano il 25%. `rxPact` aggiorna `run.mh` mantenendo la frazione di salute corrente.
- **Santuario.** In strada, imboscata, inseguimento e passaggio con almeno cinque nemici abbattuti, `rsStage` assegna un punto se non ne passa nessuno, mezzo da 90% e 0,2 da 80%. `rsLight` vale 32% per punto, fino al 90%. `rsPlace` può proporre il santuario anche dopo un'arena, fino a due volte per pianeta. Il patto ha precedenza. `frGo` azzera `sa` e `cs` al cambio pianeta.
- Anche `rgPlan` usa questi valori per gli archi sulla strada. Le carte indicano CELESTE o OSCURO. `rsEnd` riporta alla guida senza conto alla rovescia.

## Oggetti e attivazioni

Preferire oggetti che cambiano il modo di giocare. Sono ammessi comandi nuovi, effetti passivi, automatici o a tempo e, con moderazione, bonus puramente numerici che favoriscano le sinergie. Il gesto non è obbligatorio per i nuovi oggetti. Le attivazioni già presenti restano valide.

- `RGI` descrive gli oggetti, `RGC` le combinazioni, `RGP` i luoghi, `RGM` il tono della tappa. Per i testi usare `rgT`. `rgDrawF` filtra disponibilità, pianeta, oggetti posseduti, arma e incompatibilità. `RSNO` è la lista delle coppie incompatibili (vuota dalla 8.14.0).
- `run.it` contiene gli oggetti. L'attivo in `run.ac` usa la carica `a` e il comando `#acB`. Gli oggetti del patto hanno `f:'p'`, peso zero e costo `mh`. Il Drone è un oggetto gestito da `rgPlay`.
- In `src/src_style.js` consultare `RSI`, `RS` e `GS`. Per gli effetti generali vedere `rgHit`, `rgKill`, `rgLethal` e `rgPlay`.
- **Modelli (7.9.0, richiesta dell'utente; i singoli disegni sono proposte di Claude):** tutti in `src/src_itemod.js` (blocco `IT`), uno per voce di `ITM`, costruiti con gli attrezzi di `itKit`. Il drone resta in `src_rogue.js`. Ogni oggetto diventa al massimo due mesh, una dipinta sui vertici e una luminosa, con geometria condivisa. Guardano tutti verso +z (la paperella verso -z). Lo stesso modello serve per piedistallo, rover, Zarko, mensole e icona: dopo una modifica rifare le [icone](interfaccia.md#pianeti-e-icone).
- **Sui piedistalli** gli oggetti dondolano rivolti alla camera invece di girare su se stessi: di taglio quelli piatti non si riconoscevano. Armi e strade girano come prima. Evitare oggetti quasi bianchi, che spariscono sul santuario.
- **Oggetti addosso:** si vedono solo gli ultimi 7 (`RGV`) e le ultime 2 trasformazioni, senza ombra propria: a 35 oggetti i disegni passavano da 100 a 265, ora circa 180. I poteri valgono tutti.
- Agganci: `rxPlay` (ogni passo, passivi), `rxActTick` (ogni passo, anche senza oggetti: sfida, attivi a tempo, campana), `rxHit`, `rxKill`, `rxCrate`, `rxHurt`, `rxShield` (annulla un colpo), `rxRate` (cadenza), `rxCharge`, `rxClear` (da `clearWorld`).
- Movimento: `scatto` (doppio tocco a sinistra o a destra: due corsie, taglia e cancella i colpi; `rsTap` nel pointerdown, ricarica 1 s, invulnerabile .4 s), `sfioro` (patto, -25%: ogni colpo o nemico evitato di poco carica, al 5o vampata).
- **Niente oggetti che lasciano danno sulla strada dietro o accanto al rover (deciso, 8.14.0).** La strada scorre più veloce: il rover li supera e i nemici non li toccano. Al loro posto tre oggetti di statistica, con gli stessi id per i salvataggi:
  - `scia` = Marmitta truccata: cadenza +20% (`rxRate`). Con Nocciolo, Ritorno di fiamma: +50% per 2 s dopo ogni esplosione (`RS.bf`).
  - `magma` = Cingoli di basalto: danno subito -15% (`plArmor`, letto da `defense`). Con Lumaca, Scoglio: -30% tenendo la corsia. Con Ossidiana, Vetro vulcanico: schegge a chi è davanti quando si viene colpiti.
  - `pattini` = Pattini d'aurora: sterzo +30% e arma +35% per 1,15 s dopo ogni cambio di corsia (`RS.pk`, `plDmg`). Con Sterzata, Pista nera: onde +50%. Con Ghiaccio sottile, Lago di marzo: il ghiaccio cede anche al cambio di corsia.
- Sparo: `carica` (tenere premuto carica, il rilascio scarica tutto: `rsFire` al posto dello sparo; a 1,7 s è pieno, a 2,6 s parte da solo al 75%; `RSW` corregge arma per arma, misurato circa 1,35 volte lo sparo normale col rilascio giusto), `ancora` (stessa corsia: danno fino a x2 in 4 s, si azzera spostandosi), `sangue` (patto, -25%: danno x1,8, sparare consuma 1,6% di vita al secondo fino al 15%, i nemici distrutti la restituiscono).
- Dalla 3.16.0 i 17 oggetti elencati sotto si attivano con un gesto. I gesti si leggono in un solo posto, `GS`/`gsTick` in `src/src_style.js` (chiamato da `rgPlay`; `gsKill`, `gsReset`). In prova: `__cg.gs`, `__cg.rcd`; il bot (`rgStep`) alza il dito circa 1 s ogni 5.
  - cambio di corsia: tuono (carica il fulmine, parte al colpo dopo), calamita, semina (pianta dov'eri); due corsie in un colpo: marea (stessa direzione); da bordo a bordo entro 2,5 s: anello; ritorno al centro da un bordo: pressa;
  - corsia tenuta: trivella 1,4 s, girasole 1,5 s, sottile 1,1 s (il più robusto davanti, `gsAhead`);
  - dito alzato: paperella (una ogni 1,6 s di dito tenuto giù, massimo 3), nettare .45 s, buio .9 s (niente rallentatore);
  - schivata per un pelo: specchio, orologio (attesa minima 6 s); stesso nemico colpito per 1,2 s: satellite; nemici distrutti: ombrello ogni 10, dado ogni 12 senza farsi colpire.
  - Restano a tempo per scelta: seme di stella (sboccia se non ti colpiscono), trasformazioni, combinazioni di caldaia e alveare.

## Famiglie e trasformazioni

- Famiglie `RGF` (natura, giochi, tempesta, astri, macchine, luce, ombra): ogni oggetto ha `RGI[id].g`. Con 3 della stessa famiglia (l'attivo conta finché lo porti) scatta la trasformazione: `rfSync` (da `rgSync` e quando cambia l'attivo), salvata in `run.tf`, non si perde. Le vecchie `f` r/c/b restano solo come dato interno.
- Poteri: `rfPlay` (da `rxPlay`), `rfKill` (da `rxKill`), `rfWave` (inizio ondata o boss, da `rxActTick`). Aspetto: `RFD[f]`, colori ZM/ZG dove devono restare uguali su ogni pianeta. Annuncio nella schedina `#stCard`.
- Scheda di scelta e Zarko: `rfCard(id)` = "ASTRI 2/3", evidenziata se completa il terzetto. Raccolta: `rfCatalog`, trovate in `SV.tfd`. La Raccolta si disegna solo quando si apre (`arRender`).
- Test: `forms.py out.png [PL]`.

## Relitti

`src/src_relics.js` aggiunge 25 relitti in `RLI`. Il campo `pl` e il filtro `plHere` ne limitano la comparsa al pianeta d'origine. Si possono portare con sé dopo la vittoria.

| Pianeta | Oggetti (id) | Meccanica che prima non c'era |
|---|---|---|
| Robigo | ruggine, rottami, trivella, pressa, alveare | debolezza che si accumula, scudi di rottami, colpo dal sottosuolo, ammucchiare i nemici, insetti alleati |
| Manes | ecogelo, pattini, sottile, carillon, bufera | danno ripetuto dopo 2 s, cambio di corsia più rapido e arma più forte subito dopo, metà della vita, 6 bersagli diversi di fila, i colpi deviano |
| Persona | contagio, semina, nettare, liana, muta | veleno che passa, torrette, nemici innamorati, due nemici legati, esca |
| Favilla | caldaia, magma, ossidiana, fenice, zanna | calore da sparo, meno danni subiti, gelo e fuoco insieme, fenice ogni 24 nemici, danno da vicino |
| Augura | marea, debito, buio, rosario, travaso | spinta di lato, danni in ritardo, invisibile e danno doppio, linee tra le stelle, danno in eccesso |

- Stato in `RP`; agganci `plDmg` (in `hitE`), `plHit plKill plShield plHurt plDebt plPlay plClear plReset`. Un bersaglio già a 0 di vita non va ricolpito da `plHit` (danno negativo).
- Prove: `DA=44 combos.py` (solo le combinazioni dei relitti), `relv.py out.png pianeta "a+b:secondi,?condizione"` (immagini).

## Economia e completamento

| Risorsa | Uso | Conservazione |
|---|---|---|
| Essenze | Soste e acquisti durante la corsa | Si perdono a fine corsa |
| Nuclei | Sblocchi alla base solo a corsa conclusa | Si accreditano alla chiusura della corsa |
| Polvere di stelle | [Casinò](mercante.md#casinò) | Rimane nel salvataggio |

Nei testi e nella grafica delle valute usare «essenze» (inglese «essence»). Escludere monete, oro e denaro. Gli identificatori interni `SV.coins`, `run.coins`, `coinKill` e `.coinbox` restano compatibili. Il campo dei caduti fa riapparire nemici che valgono il triplo. `rkBank` trasferisce i nuclei da `run.nu` a `SV.nu`. I [rover](rover-armature.md) si ottengono tramite traguardi.

- Sblocchi: `RKU` (id -> prezzo, `w_` = arma), aperti in `SV.ul`, controllo `rkOpen(k)` usato da `rgDraw`, `rgArms`, `rgWeapons`, `rxPactIds`. Le armi non dipendono più dal pianeta. Raccolta: schede SBLOCCA (`rkShop`, `rkBuy`) e TROVATI (`rgCatalog`).

## Completamento al 111%

- 100 punti di scoperta (`CPW`, somma dei pesi 100): pianeti 10, ascesi 10, bestiario 18 (media dei tre gradini), oggetti e armi trovati 14, combinazioni 10, trasformazioni 8, armi al Lv.10 8, sblocchi coi nuclei 8, comprati da Zarko 6 (`CPZK`=30 diversi, non tutti: approvato dall'utente il 27 dicembre 2026), rover 4, premi del Casinò 4.
- **Punti stile (nome e regole decisi dall'utente il 28 dicembre 2026).** Sono 11 (`SV.br`): cinque boss senza farsi colpire (`b0`-`b4`), gli stessi ascesi (`a0`-`a4`) e un pianeta intero (`all`, `cpWin` verifica `run.hq`). Si sommano anche prima del 100%. Una vittoria ascesa pulita assegna anche il punto normale se manca, perché dopo la prima vittoria il pianeta resta asceso. All'avvio lo stesso vale per i vecchi salvataggi con il solo punto asceso. Il segno del colpo (`RX.bh`) si azzera quando la tappa riparte da capo. Conta ogni perdita di vita, anche da pozze, fuoco e veleno (`rsDot`), e vale pure per i traguardi di Boreale e Veglia (`run.hq`). Il danno assorbito dallo scudo non conta. I danni nel tempo non toccano `run.ht`, quindi il patto oscuro resta invariato. Gli avvisi (`cpBr`, coda `CPQ`) si leggono durante il volo o sulla schermata finale (`cpSay`). Prova: `tools/rev/stile.py`.
- Contatori: `SV.w10` (armi al Lv.10), `SV.zb` (comprati da Zarko), `SV.br`. Il resto si legge dai dati che c'erano già. w10 e zb contano dalla 6.1.0.
- `run.cp0` = percentuale a inizio corsa; `cpOver` la confronta nella schermata finale. `cpNext` = traguardo più vicino. Test: `__cg.cpPct()`, `cpCats()`, `cpSet(o)`, `tro()`; `tools/rev/win.py`.
- Test: `base.py out.png [it|en]`, `rgsim.py` con `RV=brace UL=1`. Hook `__cg.rk`, `rkSet({nu})`, `rkFeat(k,n)`, `rkUlAll()`, `rkWear(id)`.
- Test: `__cg.rg` (stato), `__cg.rgGive(...)`, `__cg.rgSet({cyc,coins,hp,x})`; script in `tools/rev`: `rgsim.py N` (corse intere col bot, `PL`, `SK`, `GOD`), `rgv.py out.png viste` (schermate), `rgflow.py` (flusso vero con ripresa), `rgperf.py`.
