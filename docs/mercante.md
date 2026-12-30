# Zarko e il casinò

## Bancone e trattativa

La nave di Zarko è l'Astringuito. Mantenere la trattativa e il gesto con cui Zarko disinfetta il bancone. La logica è in `src/src_merchant.js`, il modello in `src/src_zmod.js`.

**Offerta.** `zItems` prepara un solo pezzo forte. Se si ha il Blaster e c'è un'arma disponibile, la propone. Altrimenti propone un oggetto. Gli altri vassoi possono offrire riparazione, chiave, scudo, overclock o pacco chiuso.

- **Pezzi veri, non un elenco.** Al massimo 4 vassoi sul piano (`ZS.sl`, `zInit`, `zFill`, `zSet`: ogni modello ridotto allo stesso ingombro). Si tocca l'oggetto o il suo cartellino (`.zcl`, posizione scritta da `zPos` ogni fotogramma solo se cambia il pixel); la camera e Zarko guardano quel pezzo (`ZS.px`, `ZS.fk`).
- **Trattativa** (`zHaggle`; tasto TRATTA oppure tocco su Zarko con un pezzo scelto): ogni volta -10% su quel pezzo, massimo 4. `ZS.lim` (2-5 per sosta, segreto) è la sua pazienza; `ZS.nv` si legge dal corpo e dal colore del tasto: 0 calmo/verde, 1 seccato/giallo, 2 fuma/rosso. Quando fuma, un altro tentativo è un azzardo: 35% cede con doppio sconto, 65% sfuriata e tutti gli sconti annullati. Dopo non tratta più fino alla sosta dopo (`ZS.off`).
- **Tasti:** al bancone RIPARTI (grande) e merce nuova (piccolo). Con un pezzo scelto INDIETRO, TRATTA, COMPRA (grande). RIPARTI mai accanto a un pezzo scelto (3.12.0, richiesta utente: chi toccava un pezzo e poi RIPARTI credeva di averlo comprato).
- **Vendita** (`zSold`): il pezzo salta verso il rover, le essenze volano da Zarko che le prende con la lingua (`ZS.tg`). Il pacco invece si apre sul posto e la scheda dice cosa c'era.
- Lo scanner, le barre di vita legate allo scanner, le offerte casuali al 30% e il vecchio sconto cliente restano fuori dal bancone.
- **Modello in Blender:** `python3 tools/blender/zarko.py` genera `src/src_zmod.js` (7,7 mila triangoli, 100 KB); `tools/blender/zarko.js` monta i pezzi sullo scheletro usato da `rigLizard`. Ombre: ogni tinta scurisce verso un colore della tavolozza calda (`ZKS`), occhi a luce propria. Mascella e palpebre RUOTANO (`r.jaw.rotation.x`, `r.lids[i].rotation.x`), non si spostano.
- Prove: `tools/rev/zb.py out.jpg` (apre, sceglie, tratta, rompe, compra, pacco; `WH LG PL CO`), `tools/rev/zk.py out.jpg` (umori da vicino, `CAM`), `tools/rev/zui.py`; hook `__cg.zlist()`, `__cg.zhg`, `__cg.zlim(n)`. Bot: Robigo 6/8, Persona 5/8.

## Casinò

Codice `src/src_casino.js` (blocco `CS`), modelli `z_casino` in `tools/blender/mondi_modelli.py` (tavolozza `Z`). Prende il posto del negozio in quella sosta.
- `czDecide` punta in media a una sosta su cinque. `SV.czA` aumenta di 0,2 per sosta e diminuisce di 1 alla comparsa. Per la scelta casuale occorrono una sosta precedente sul pianeta, un'arma diversa dal Blaster e almeno il 45% di vita. Il cambio di pianeta azzera `run.cz` e `run.zs`.
- **Polvere di stelle** (`SV.ds`, stella ambra `.sd`): non si perde mai, come i nuclei. Si cambia dalle essenze (`czRate`, 3 essenze per granello per il valore del pianeta), al massimo un quarto di quelle che avevi arrivando, e NON torna mai indietro. 20 in regalo la prima volta, 10 a chi arriva senza. Mai comprabile con soldi veri.
- **Un gioco a caso per visita** (mai lo stesso due volte di fila), 8 mani, puntate 5/10/20. `CZG`: `bj` Ventuno, `ru` roulette a 19 caselle, `da` dadi (Zarko ne tira tre e tiene i migliori due), `bi` tre bicchieri, `sl` rulli. Ogni gioco è un generatore (`yield n` = secondi, `yield f` = aspetta), lo stesso codice gira in `czSim`.
- **Ritorno misurato** (`python3 tools/rev/casino_sim.py`, 40000 mani): Ventuno 1.05, roulette .97-.98 (numero secco .85), dadi 1.02, bicchieri 1.12 con chi segue bene il 62% delle volte, rulli .97. Reso un po' più facile nella 8.12.1 su richiesta dell'utente (prima .99, .89-.93, .99, 1.05, .93). Rifarlo a ogni ritocco di `CZR`, `CZL` o dei moltiplicatori.
- **Zarko bara o aiuta** (`CZR.ch` 14% delle vincite, `CZR.hp` 12% delle perdite; prima 18% e 8%). I bicchieri si scambiano circa il 5-10% più lenti: `czSly` guarda altrove, fischietta e muove una mano. In quella finestra il tasto BARI! TI HO VISTO (un tentativo per mano) fa pagare il doppio e parte la sfuriata (idea di Claude). `czHelp` = "nessuno ha visto nulla".
- **Colpo grosso** (5 volte la puntata o più): luci che corrono, pioggia di stelle, contatore che sale, suono `jack`. Mano fortunata 1%: paga cinque volte.
- **Mani:** `czHand(i,x,y,z)` in coordinate del tavolo, `czIK` piega braccio e avambraccio (si allungano se serve). Il fumetto sparisce quando ha finito di parlare (`.mute`), così si vede la faccia. `czClose` rimette a posto le braccia.
- **Banco dei premi.** Un acquisto temporaneo per visita fra riparazione completa (60), overclock (45) e scudo (40). Gli oggetti permanenti del catalogo sono Settimo colpo (250), Ruota dei colpi (300), Dado a sette facce (350), Doppio o niente (400) e Asso nella manica (500), in polvere di stelle.
- **Sblocco.** `czBuy` assegna il premio e aggiorna `SV.cp`. `czPool` abilita tutti i premi comprati in ogni corsa, con peso 1,1 invece di zero. La home non richiede di selezionarne uno alla partenza.
- **Voce al Casinò (7.4.0, richiesta utente):** toccando Zarko al Casinò parla solo di giochi, mai del bancone: `CZT` + `czTap`, `czIdle`, `czBye` in `src_casino.js` (consigli per il gioco aperto, congedo diverso se si è vinto o perso). Prova: `tools/rev/casino_voce.py`. Battute scritte da Claude.
- **Asso** (`cxAce`, `cxAceGo`, `cxAceEnd`): una volta per corsa, a un passo dalla morte, una mano di Ventuno; il chiosco compare a y 120, lontano dalla strada. **Gettone** (`cxFace`, `cxFlip`): verde con Zarko pollice in su, rosso con le braccia a X (richiesta utente); mai "moneta" nei testi.
- Prove in `tools/rev/casino.py` e `tools/rev/premi.py`.

## Colori e animazioni

- Colori fissi su ogni pianeta: i materiali del chiosco (`ZM(c,r,m)` = tre finiture: opaca, satinata, metallo; `ZG` superfici luminose opache; `ZA` vetro additivo tenue; `zMark(root)` per le anteprime sul piedistallo) hanno `opacity` 0.75 SENZA trasparenza (`ZMK`): è un marcatore nel canale alfa. Nello shader finale (`PP.mC`) i pixel con alfa 0.7..0.8 usano la tavolozza calda `SHOPPAL` (22 colori, uniform `sp`) invece di quella del pianeta e ignorano la tinta della zona. Le parti nuove del chiosco vanno fatte con `ZM/ZG/ZA` (mai `M/MS/GL`, che prenderebbero la palette del pianeta).
- Luci calde: `shopPalTick` (nel loop, prima di `draw`) porta emisfera, sole e controluce verso `SW` mentre la camera è sul chiosco (anche in decollo) con peso `SPK.k`; rilegge i valori del pianeta se cambiano (nuova zona) e li rimette a fine sosta.
- Batcher: l'opacità dei materiali opachi fa parte della chiave del secchio (`|o0.75`). Perline e fiorellini piccoli (`sph` < .11) diventano `ico` prima di `btReg`.
- `rigLizard`: quando non parla sceglie un'attivita' (`st.act`: idle, polish, lean, drum). Gli umori di `zkRig` hanno priorità. `st.poke` = sussulto quando lo tocchi.
- Test: `__cg.shopNow()`, `__cg.land()` (atterraggio), `window.__zfix=1|'polish'|'lean'|'drum'` (blocca l'attivita'), `__cg.zmood(m)` (think/show/sad/laugh/happy/wave), `__cg.regT`, `__cg.setCoins(n)`, `__cg.shopTri()` (triangoli per geometria), `__cg.zkAll()` (tutte le battute), `window.__sc=[px,py,pz,lx,ly,lz,fov]`.

## Dialoghi e sfuriata

- Per le battute usare `ZK`, `zGreet`, `zPick`, `zFmt` e le [tre lingue](interfaccia.md#lingue).
- Senza interazioni (`zIdle`, chiamata da `zkRig`; `zAct()` azzera l'attesa): prima le battute in coda `ZS.q`, poi fino a 3 per sosta (dopo 8 s, poi ogni 13 s) tra consigli del pianeta sui colpi nemici (`tip[pianeta]`), consigli generali (`tipGen`) e chiacchiere (`chat`).
- Oggetti: `zPitch` (più frasi per oggetto in `pitch`); acquisti `buy[k]`, `lastCoins`; `poor` con `{manca}`; `reroll`/`rerollMany` (dal 3°); trattativa `hgHint/hgOk/hgWarn/hgLast/hgLuck/hgBust/hgNo/hgMax`; pacco `boxIt/boxEs/boxNo`; colpetti sul fumetto `poke` → `pokeMore` (dal 4°) → `pokeMax` (dal 7°); congedo `bye`/`byeLow`/`byeBoost`.
- Fumetto: `sayText` scrive a macchina con il resto della frase già presente ma invisibile (`.gh`): altezza finale subito, niente parole che saltano di riga.
- Test: `__cg.shopNow()` (ora fa anche atterrare la navicella, necessario perché `zkRig` giri), `__cg.zs` (parlato, attesa, coda, battute in attesa).
- Al 7o colpetto (fumetto o Zarko nella scena) parte `zRageGo()` invece della solita reazione: `ZS.rg`=3,6 s, scritta `pokeMax`. `zRage(dt,lz,r)` (src_merchant, chiamata per ultima in `zkRig`, scrive sopra rigLizard e gli umori): carica (gola gonfia `r.torso.scale`, collare `r.frills` x1,9 e cresta dritti, braccia alzate), 4 pugni sul bancone (`SND.mk('slam')`, scossa, vibrazione, sbuffi di vapore `zSteam` dalla testa; al primo pugno gli occhialoni saltano e restano storti per tutta la sosta, `ZS.crook`), soffio da geco verso la camera (`SND.mk('hiss')`, bocca spalancata, lingua che guizza), poi resta OFFESO (`ZS.sulk` 9 s: girato di tre quarti `lz.rotation.y`, mento in su, braccia conserte, sbuffi `huff`; finisce prima se Zarko cambia umore, es. un acquisto). Durante la sfuriata i tocchi sono ignorati; dopo, ogni colpetto dà una battuta `pokeSulk` (IT/EN) e allunga il broncio. Faccia arrabbiata `zAngry` (sopracciglia, palpebre, cresta). Tutto azzerato in `zOpen`. Suoni `rage/slam/hiss/huff` in `MKS`. Test: `__cg.zrage()`, `__cg.zrg`, script `/home/claude/rev/zr.py out.png tempi` (camera ravvicinata, interfaccia nascosta).
