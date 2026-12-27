# Corsa: progressione, monete, HUD, fine e ripresa

Dettaglio di `CLAUDE.md` (regole e indice stanno li'). Le sezioni citate per nome possono stare in un altro file di `docs/`.

## Rover colpito, 5.3.1 (26 dicembre 2026, richiesta utente)
- Dopo ogni colpo subito (anche parato dallo scudo) `R.hi=.5`: per mezzo secondo `hurt` restituisce 0. I danni nel tempo degli stati (`hurtDot`) continuano. `R.inv` resta l'invulnerabilita' lunga, con le sue scintille.
- `hitLook`: in quel mezzo secondo il rover lampeggia di bianco due volte (emissivo su `HERO.mats` e sui lotti del batcher, scritto solo quando cambia); con RIDUCI LAMPI un solo schiarimento tenue. Bordi rossi `#vig` piu' visibili sui lati, forza secondo il danno (`--h`).
- Prova: `tools/rev/colpito.py out.jpg [pianeta] [danno]`, `__cg.hitT(d)`, `window.__hiF` blocca il lampeggio.

## Decollo dalla strada verso il pianeta dopo, 5.3.0 (26 dicembre 2026, richiesta utente: passaggio senza stacchi; prevale su "Chiudere la corsa e rotta")
- `src/src_depart.js` (marcatore `DP`), `state='dep'`. VAI SU <pianeta> (`nxGo` -> `depGo`): via il menu, bande nere, il rover avanza da dov'e' (S fino a 15), escono gli ugelli, i razzi si accendono (`DPT.G` 1,75 s), spinta con onda di polvere (`DPT.B` 2,75), sale fra sbuffi e scie, a `DPT.E` (5 s) `depEnd` fa tutto cio' che faceva `nxGo` e chiama `gxLaunch(1)`: il volo parte gia' in spinta con la stessa inquadratura (camera 1,05 dietro nella mappa = 7,2 m sulla strada). Hangar e mappa non si vedono piu' in mezzo.
- Il ciclo tratta `dep` come corsa per scorrimento, polvere e impronte (`mov`, `Sm`), non per nemici e spari. Un tocco dopo 1 s salta alla salita. Il controluce del pianeta (`rim`) si spegne, da dietro dava un riflesso rosa.
- `depWarm` (1,1 s dopo la schermata di vittoria) costruisce la mappa e la disegna una volta di nascosto: gli shader si compilano sotto il menu fermo.
- TORNA ALL'HANGAR e il volo scelto dalla mappa sono come prima. Prova: `tools/rev/decollo.py out.jpg pianeta` (`BOSS=1` battendo il boss, `SH`/`WS` tempi), `__cg.dp`.

## Chiavi per pianeta
- `SV.keys[pianeta]=1`; `hasKey()` vale solo sul pianeta corrente; `keyName()` = "Chiave di <Pianeta>". Il mercante la offre solo se manca. Migrazione: vecchia `SV.gadgets.chiave` → `SV.keys[0]`.
- Nella diramazione (branchT>0) spawn ogni `rnd(1.6,2.3)` e all'ingresso del varco ~50% dei nemici davanti (non boss/casse) viene rimosso.

## Monete: centro per rarita'
- Il marcatore alfa e' protetto dalla patch sulle fusioni (vedi Mercante): i bagliori sopra una moneta non lo cambiano.
- `COINC` (oro, argento, verde, viola, magenta) = colore del disco interno per `COINT` (Comune..Ultra rara). `COINI.inn` usa `MeshBasicMaterial` opaco con `opacity:.5`: l'alfa 0.5 nel render target e' un marcatore. Nello shader finale (`PP.mC`), se l'alfa e' tra .4 e .6 la palette del pianeta viene estesa con `cp[5]` (= `COINC`), cosi' il colore di rarita' e' lo stesso su ogni pianeta. Non usare `opacity:.5` su altri materiali opachi.
- Bug corretto: `setColorAt` con `count=0` crea un buffer colori vuoto (centro nero). Per le monete il buffer e' creato a piena capacita'. Lo stesso schema c'e' ancora in `TK` (impronte) e `IFX` (lampi/anelli).
- Suono della raccolta (`SND.coin`, audio.js): le raccolte nello stesso istante (aspirazione dopo il boss: tutte le monete arrivano nello stesso fotogramma; monete dell'ultima ondata) prima partivano tutte insieme ed erano un solo clic schiacciato dal compressore, quindi non si sentivano. Ora si mettono in fila ogni 38 ms (`COINQ`, coda massima ~0,9 s) e salgono di nota come un arpeggio (`COINL`); guadagno `GAIN.coin` 2.3. Le 10 monete del premio dell'arena che volano al contatore suonano all'arrivo (`flyCoin(x,y,z,1)` -> `SND.coinIn`).
- Raccolta automatica (aspirazione): dopo il boss (fase `exit`) e anche a fine di OGNI ondata dell'arena, compresa l'ultima prima del boss (`AR.vac`=2,6 s impostato dove compare 'Ondata superata' e all'arrivo del boss; richiesta utente). Nessun avviso a schermo (la scritta 'Raccolta automatica delle monete' e' stata tolta su richiesta dell'utente). Durante l'aspirazione il suono delle monete e' a meta' volume (`SND.coin(n,k)`, k=.5) e il risucchio `SND.magnet` e' meno frequente.
- Test: `__cg.coinT(t,x,z)` crea una moneta di rarita' `t`; `__cg.say(testo,tipo)` mostra un avviso; `__cg.cst` (stato, fase, monete in campo, in volo, aspirazione); `tools/coinsnd.py` (conta le chiamate a `SND.coin` in arena e dopo il boss).

## Scanner tattico (barre della vita dei nemici)
- Accessorio unico del mercante: `GADGETS.scanner` (pl 2 = dal pianeta 3, prezzo 1400 x `PL.coin`). In `zItems` e' sempre in vetrina (lista fissa `L`, non estratto) finche' `!SV.scan`; acquisto `it.k==='scanner'` -> `SV.scan=1`, vale su tutti i pianeti. Niente livelli ne' evoluzioni, non e' un'arma. Modello sul piedistallo in `zModel`, icona `ICON.scan`.
- `HPB`: 2 InstancedMesh (fondo nero, riempimento rosso = pericolo) da 64 istanze, piani rivolti alla camera, `depthTest:false`, aggiornati in `HPB.sync()` dopo `scene.updateMatrixWorld()`. Altezza del modello calcolata una volta per oggetto del pool (`m.userData.hbt`). Esclusi boss (barra nell'HUD), casse, nuclei, nemici invisibili o in arrivo. Senza scanner il costo e' nullo.
- Test: `__cg.scan(v)`, `__cg.hpE(f)` (vita di tutti i nemici a frazione f), `__cg.zit()` (merce che proporrebbe il mercante), `__cg.shopNow()`.

## Vibrazione (HAPT)
- Vibration API (Android/Chrome; su iPhone Safari non esiste e il pulsante si nasconde; nell'app iOS passa dal motore aptico, `docs/ios.md`). Opzione VIBRAZIONE (`SV.vib`, `[data-o=vib]`), all'accensione un impulso di prova.
- Disegni: colpito da proiettile = impatto secco + contraccolpo (`[a,24,a*.32]`, a = 13-38 ms secondo il danno sulla vita massima); esplosione o speronamento = botta, rimbalzo e coda; scudo = tocco da 7 ms; Velo che respinge = doppio tic; se il colpo porta sotto il 25% segue un battito (lub-dub); boss: colpo di grazia `bossBlow`, uno scoppio per esplosione della catena (`bossPop(k)`, durata secondo la dimensione), onda d'urto finale `bossFinal`; morte del rover `die`.
- Priorita' (1 piccoli, 2 colpito, 3 boss, 4 morte): un disegno non viene interrotto da uno di priorita' minore finche' dura; colpi entro 70 ms non piu' forti vengono ignorati. Si ferma quando la pagina va in background.
- Test: sostituire `navigator.vibrate` con un registratore (init script); `__cg.hurtT(d,ex)` infligge danno anche in god mode.

## Ripresa dopo l'evoluzione
- `resumeEvo()` chiude l'evoluzione (tocco o spazio). Se l'evoluzione e' partita col boss appena sconfitto (`evoCalm`, calcolato in `startEvo`: catena `AR.chain` in corso, `arena.bd===2` o fase `exit`) si torna subito in `play` senza 3-2-1 e lo stesso tocco guida e spara; altrimenti `beginCount()`.

## Velocità della corsa (3.14.0, richiesta utente, 25 dicembre 2026)
- La velocita' 1,5x e' stata tolta del tutto (selettore nella mappa, simbolo nell'HUD, sottopassi dedicati): la corsa ha una velocita' sola, non rimetterla. `SV.runSpeeds` si cancella dai salvataggi vecchi e una corsa sospesa a 1,5x riprende a velocita' normale (`SV.rs.sp` ignorato). In `play` due mezzi passi quando `dt` supera 21 ms.

## Fine corsa e HUD dei giri successivi (correzioni)
- `#over .sheet.mid` sta sempre nello schermo: `max-height:100%`, scorre al suo interno, titolo/pulsanti in proporzione all'altezza (`--vh`), consiglio di `#oDeath` al massimo su 3 righe, `#revB` su una riga.
- Il banner del conto alla rovescia usava sempre "Giro 1": ora `cycle+1` e una volta sola (`run.bn`). `startCycle` (dal giro 2) chiude il tutorial rimasto a meta' e nasconde `#tutH` (la scritta SPARA AGLI SCARABEI restava in alto nei giri successivi).
- HUD in alto rotto dopo la sosta (scorte di Zarko attive): le icone delle scorte in `#bst` usavano la classe `.bc`, gia' usata dalle schede del bestiario (griglia, min-height 70 px) e gonfiavano i riquadri di vita e monete. Ora la classe e' `.bq` e `#bst` (fuori dal riquadro della vita, accanto a `#drT`) e' una colonna di sole icone 32 px sul lato del caricatore, appena sopra `#armTab` (`bottom:calc(38% + 60px)`, a sinistra con `#app:not(.armR)`), nascosta a tendina aperta e nelle cinematiche (richiesta utente). `#crit` (SALUTE CRITICA) sta sotto la barra del percorso (prima copriva GIRO). Attenzione ai nomi di classe globali (`.bc`, `.go`, `.st`).

## Corsa sospesa, monete della corsa e boss battuto (richieste utente, dicembre 2026)
- Boss battuto: dalla catena di esplosioni (`AR.chain`, `arena.bd===2`) e per tutta la fase `exit`, fino al giro dopo, il rover NON spara (gate sulla variabile `firing`), si muove soltanto.
- Corsa sospesa: uscire a meta' corsa (pausa > Torna alla base, chiusura dell'app) NON chiude la corsa; si riprende dall'INIZIO DEL GIRO in cui si era. Punto di ripresa `SV.rs` = `runCk(cyc)`: pianeta, giro, vita, scudo, `run` (monete, uccisioni, tempo, seconda possibilita'), scorte `ZB.active`, monete in sospeso `rc`, velocita', obiettivi `SV.obj`; salvato a ogni `startCycle` e all'apertura della sosta (`openShop`, col giro successivo). `startRun` riprende da `SV.rs` se c'e' (forza il pianeta, toglie le monete raccolte dopo il punto di ripresa, rimette gli obiettivi). La corsa finisce SOLO con la sconfitta: `gameOver` segna `SV.rs.dead`, la seconda possibilita' lo toglie, uscire dalla schermata di fine (`toMenu` da `over`, NUOVA PARTITA) o riaprire il gioco con una corsa morta chiama `runEnd`.
- Monete: quelle raccolte in corsa (monete, premio dell'arena, obiettivi) entrano in `SV.coins` ma anche in `SV.rc` (in sospeso); da Zarko si spende tutto (`spendC` scala prima le monete in sospeso); il portafoglio della home mostra solo `bankC()` = `SV.coins - SV.rc`; `runEnd` azzera `SV.rc` (accredito) e `SV.rs`.
- Home con corsa sospesa (scelta dell'utente: solo RIPRENDI): GIOCA diventa RIPRENDI con pianeta e giro, la mappa si apre sul pianeta della corsa, `#goB` = RIPRENDI · GIRO N, gli altri pianeti sono chiusi ("CORSA IN SOSPESO SU ..."). Test: `__cg.rsv`, script `/home/claude/rev/rs.py` e `rs2.py`.

## Chiudere la corsa e rotta per il pianeta successivo (SUPERATO dalla 7.0.0, docs/roguelite.md)
- Finestra di scelta generica `#ask` (`ask({k,t,p,y,n,cls,onY,onN})`, `askEnd`, Esc = annulla; `.ask.nx` bordo ciano).
- Chiudere la corsa senza morire: pausa > «Chiudi la corsa e incassa» (`#endRunB`) e, dalla sosta, «CHIUDI CORSA» accanto a RIPARTI (`#endB`, riga `.zgo`). Con conferma (`endAsk`), poi `gameOver(true)`: `runEnd()` incassa subito le monete in sospeso, titolo CORSA CONCLUSA (`#oT`), sottotitolo con le monete incassate, record aggiornato, niente causa di morte, niente seconda possibilita', le sconfitte di fila (`SV.fl`) azzerate, suono `SND.unlock` invece del tema di sconfitta. `overExtras(c,rec,fin)`.
- Corsa vinta (boss asceso battuto; 3.14.1, richiesta utente, 25 dicembre 2026): la schermata finale propone SOLO `#revB` VAI SU <pianeta dopo> (`nxGo`: mappa e volo automatico `gxLaunch`) e `#menuB` TORNA ALL'HANGAR. Niente NUOVA CORSA (`#againB`, resta dopo sconfitta e abbandono). Su Umbra, ultimo pianeta, c'e' solo l'hangar. La vecchia `nxOffer` non esiste piu'.
