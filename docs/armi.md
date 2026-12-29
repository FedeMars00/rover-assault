# Armi ed evoluzione

## Arma e progressione

Una sola arma equipaggiata. Si parte con il Blaster. `wTake` sostituisce l'arma e avvia l'evoluzione. Passando dal Blaster si applica `wLv` con `WLS` e livello minimo Lv.1. Fra due armi diverse dal Blaster si conservano livello ed esperienza. La progressione usa `need(L) = Math.round(RGXP * Math.pow(L, 1.3))`.

- Le armi non si consumano. La scorta di munizioni non limita il tiro. `renderBar` mostra l'arma in uso, il livello, l'esperienza, i bivi e gli oggetti. La vecchia rastrelliera di armi è nascosta.
- La tendina si apre da `#armTab`, di norma a destra. `SV.armR` controlla il lato. L'apertura mette in pausa il gioco. I livelli si scrivono sempre `Lv.X`.
- `rgArms` mescola uniformemente le armi sbloccate tramite `rgMix`. `rgWeapons` filtra l'arma attuale e conserva una sola proposta. L'uscita senza acquisto rimane disponibile.
- **Limite deciso il 27 dicembre 2026.** L'arsenale può arrivare a 10 armi in totale, Blaster compreso. Le dieci eliminate nella 5.5.0 restano escluse.
- **Nove armi attuali.** Blaster, Fulmine, Gatling, Perforante, Ventaglio, Aculei, Ricerca, Lanciafiamme, Onda sonica. CANCELLATE su richiesta dell'utente (dati, testi, suoni, modelli, codice): Mortaio, Acido, Lanciatestate, Mine, Meteora, Doppietta, Prisma, Cristallo, Buco nero, Criogeno. Non riproporle. Il Drone è solo un oggetto (`RGI.drone`; `WEAPONS.drone` tiene i suoi numeri ma non sta in `WORDER`).
- Salvataggi vecchi (`SV.w9`, in game.js dopo il caricamento): l'arma tolta diventa la più vicina allo stesso livello, i nuclei spesi per sbloccarla tornano indietro, il piano della corsa sospesa si rifà.
- Metodo: ogni arma ha un verbo, un gesto suo. Chi non ce l'ha diventa ramo di un'altra o esce.

## Modelli e colpi del rover

- `tools/blender/armi.py` senza impugnature, calci e mirini. Dove sta ogni arma: `WMN` (naso, basso, destra, sinistra, due lati, roll bar), montaggio `wMnt`; `SHO` = scarto solo visivo dalla bocca alla corsia, la logica resta al centro.
- **Nuovi effetti dei colpi (deciso il 29 dicembre 2026, non ancora nel gioco).** Le regole precedenti sull'aspetto dei colpi sono azzerate, compresi l'effetto laser della 7.2.1 e il design del Blaster. Ordine delle priorità: qualità e soddisfazione di chi gioca, poi diversità tra le armi. Lo stile è **Energia a retino**: plasma luminoso con sfumature e bagliori resi a retinatura. **I nemici uccisi si disfano a retino**, in modo coerente con l'arma. Danni, cadenze, gittate e difficoltà restano invariati. Fino all'integrazione valgono nel codice le descrizioni qui sotto.
- **Oggi nel codice (7.2.1, da sostituire):** i colpi del rover sono lampi di luce senza bordo nero, tutti in UNA mesh (`ND`, `ndStrip`, `ndTick` in `src/src_guns.js`), forma per tipo in `NDK` (blaster largo, gatling lungo e sottile, ventaglio corto, aculei spina, ricerca cometa che curva, senza fumo). Perforante = ago di luce dalla bocca alla punta affusolata, disegnato sopra i nemici così si vede che li attraversa, più largo a ogni nemico forato; la punta sta dove sta il danno. Fusione normale, non additiva (sulla neve spariva). Prova: `tools/rev/perfora.py out.jpg arma livello pianeta z`.

Niente bossoli. Il peso dei colpi è approvato. Conservare il tempo di risposta e la leggibilità dalla camera di gioco.

- Codice in `src/src_feel.js` (marcatore `FL`). `flHit` (spinta `e.kb`, fermo `e.stn`, schegge, stella), `flMuz` (contraccolpo), `flMove` (chiamata nel ciclo dei nemici), `flTick`, `flClear` (da `clearWorld`). Valori per arma in `WHT`: un'arma nuova entra nel sistema aggiungendo la sua riga.
- **Blaster**: un colpo ogni 0,22 s da 15,4 danni (prima 0,16 e 10), portata 35 m (prima 61), dardo con guscio pieno ciano e punta bianca. Critico (Lv.10) dorato e senza scritta.
- **Fulmine**: portata 33 m, la scarica passa da un nemico all'altro uno alla volta (`FL.q`), chi è colpito si blocca un istante, il mondo si abbassa (`FL.dk`, non con RIDUCI LAMPI). `ZAP` ora è pieno e saturo con contorno scuro su TUTTI i pianeti (fusione normale): la luce sommata diventava una colonna bianca, soprattutto su Manes.
- Codice in `src/src_guns.js` (marcatore `GN`): `GNF[id]` spara e restituisce la cadenza, `gnLane` parte a ogni cambio di corsia (da `flTick`), `gnKill` alla morte, `gnTick` ogni passo. Bivi in `WFK`, spinta in `WHT`.
- **Gatling**: `AX.spin` sale in 1,5 s restando nella stessa corsia, cambiando corsia scende al 35%. A pieno regime cadenza x3,5 e colpi arancioni. Bivi: Canne roventi / Volano, Sfogo / Traccianti.
- **Perforante**: `gnLance`, +50% di danno a ogni nemico attraversato (fino a 6), la lancia cresce e il suono si fa più profondo. Bivi: Ricarica lampo (3 in fila) / Sponda, Prisma / Colpo di grazia (sotto il 35% della vita, mai i boss).
- **Ventaglio**: `gnFall`, x2,4 entro 6 m, 0,42 oltre 13 m; contro i boss mai sotto 0,95. Bivi: Contraccolpo / Strozzatura, A bruciapelo / Sterzata.
- **Aculei**: fino a 10 piantati per nemico (`e.sps`, disegnati in una sola InstancedMesh), alla morte schizzano sui vicini e ci restano. Bivi: Veleno / Richiamo (cambiando corsia tornano indietro), Istrice / Schegge.
- **Ricerca** (`gnLock`, `gnVolley`, `gnMis`): chi passa davanti al rover viene agganciato (mirino a quattro angoli, `RC`), 3 agganci, 4 dal Lv.5, 6 dal Lv.10; a ogni tiro una cometa di luce per aggancio. Boss e creature grosse: due agganci. Bivi: Doppio aggancio / Grappolo; Salva (al cambio di corsia) / Testata (mirino pieno).
- **Lanciafiamme** (`gnJet`, `gnFlame`, `gnFuse`): getto a cono senza proiettili (12-15 m; in arena arriva al bersaglio, `axBD`); chi brucia (`e.bu`) dà fuoco ai vicini entro 3 m, al massimo tre volte. Bivi: Miccia / Terra bruciata; Fiamma azzurra (1,1 s nella stessa corsia, arriva in fondo, mesh `FI.m`) / Muro di fuoco (cambio di corsia).
- **Onda sonica** (`gnWave`, `gnWaveF`): cancella i colpi nemici; ognuno carica l'onda dopo (`SO.c`, fino a 6: più larga e forte). Perde il 14% a nemico attraversato. Bivi: Rimando / Doppia cassa; Risonanza (terza onda) / Muro del suono (cinque colpi).
- **Modelli**: `tools/blender/armi.py` (serve `pip install bpy`) genera `src/src_models.js` (marcatore `MD`), con pezzi per livello e occlusione nei vertici. Non modificarlo a mano.
- Prove: `tools/rev/armapasso.py` (un'arma un fotogramma alla volta, `__cg.passo(n)`), `tools/rev/armiforza.py` (tutte le combinazioni, Gelo compreso). `__cg.gelo(2.4)` congela tutti. `window.__gel=1` fa uscire sempre la scheda Gelo.

## Bivi, Gelo e Ruggine

- **Bivi** (`WFK`): due scelte a Lv.5 e due a Lv.10, in `SV.weapons[id].b`. Blaster: Rimbalzo / Colpo carico (1,35 s nella stessa corsia), Sciame / Martello (uno su otto esplode). Fulmine: Catena lunga / Paletto, Fronte / Sovraccarico. Si sceglie alla fine della schermata d'evoluzione (`#evoFk`, `wfkAsk`, `wfkPick`); con `FL.ask` acceso il tocco fuori non fa proseguire. Il bot sceglie a caso (`window.__fk` per forzare). Regola: un bivio cambia il gesto, non i numeri.

Il Gelo (`WGEL`, valore 2) congela i nemici raffreddati. I frammenti possono raffreddarne altri. Contro un boss il ghiaccio si rompe e infligge danno. La Ruggine può agire su tutte le specie.

- Secondo effetto speciale d'evoluzione accanto al Gelo (`src/src_rust.js`, `RU`, scheda `WRUS`, valore `w.b[l]===3`). Quattro volte su dieci un effetto prende il posto di una delle due schede (`wfkFx`): Robigo propone la ruggine, Manes il gelo, gli altri pianeti uno dei due. Non sul Lanciafiamme.
- I colpi arrugginiscono (`ruHit`, `GRU`): le croste salgono dai piedi alla testa. A ruggine piena la corazza cade (`ruStrip`): +50% di danno da lì in poi (boss e creature grosse +25% per 4 s, poi si ricomincia) e 2-4 piastre a terra.
- Piastre (`RU.L`): volano in avanti, anello ciano, attirate dal rover entro 2,5 m. Ognuna vale 2,5 di scudo (massimo 25) e si vede addosso; quando lo scudo cala saltano via. Anche l'oggetto Spora di ruggine (`e.rg`) mostra le croste.
- Materiali col marcatore `ZMK` (tavolozza calda fissa): senza, su Manes e Persona la ruggine diventava rosso pericolo.
- Prove: `PL=1 python3 tools/rev/ruggine.py out.jpg`, `window.__gel=3` (scheda sempre), `__cg.rug`. Bot su Robigo: 8/10 con la ruggine, 9/10 senza.
- Prove: `__cg.fk(id,a,b)`, `__cg.enHp(v)`, `tools/rev/armaseq.py` (sequenza di foto di un'arma), `tools/rev/bivioarma.py` (schermata dei bivi).

## Geometria delle canne

- Per le armi costruite nel motore, `WDES` definisce i modelli e `wKit` aggiunge i particolari ai punti di aggancio. Marcare i pezzi nuovi con il livello in `P(...,lv)`. Verificare anche la maschera `skip`.
- Forare solo il pezzo più avanzato di ciascuna canna. `wBore` usa il raggio interno assoluto `hr` e la geometria condivisa di `boreG` e `BORE.Q`. La parete interna e il fondo restano scuri.
- `__cg.wpv(ids,livelli,yaw,pitch,px)` e `tools/rev/wpv.py` permettono di ispezionare i dettagli senza tavolozza. Per il giudizio visivo usare la camera di gioco.

## Cerchi e dettagli del livello massimo

- **Cerchi attorno alle armi (28 dicembre 2026).** A ogni livello sono ammessi solo se comunicano un'informazione utile, come lo stato di carica, l'area d'effetto o l'attivazione di un potere speciale. Evitare i cerchi puramente decorativi.
- **Blaster Lv.10 nella 7.7.0.** Il cerchio rotante per indicare il livello massimo resta consentito. `WDES.blaster` imposta `halo:1`, ma `skip:'23456789X'` esclude il blocco del Lv.10 in `wKit`, quindi quel codice non crea `userData.halo`.

## Evoluzione

Mostrare sempre la schermata. Il doppio tocco entro 360 ms permette di completare l'animazione (`evoTap`, `evoSkip`). Niente accelerazione tenendo premuto. `resumeEvo` riprende la guida. Con il boss già sconfitto si evita il conto alla rovescia.

- Cupola scura col bagliore dell’arma e regia in `updEvo` con il modulo `EVX` (accanto a `pivot`, costruito una volta): ANALISI = lama di scansione che scende (`EVX.pS`, piani di taglio in coordinate del mondo, `renderer.localClippingEnabled`) e sopra la lama l'arma diventa un ologramma a spigoli (`evHolo`: `LineSegments` di `EdgesGeometry` in cache per geometria, `EVX.ec`, figli di ogni mesh solida; materiali `mA` ologramma, `mS` fetta bianca, `mB` progetto della nuova arma, `mG` riflesso), striscia morbida `EVX.sw`; aggancio a 1,12 s (lampo bianco degli spigoli, anello, `SND.evo.lock`). SMONTAGGIO = vista esplosa ordinata (`p.ex` = posizione x1,65 + strati verticali alternati, rotazione contenuta), filamenti pezzo->nucleo (`EVX.teth`), energia che scorre nel nucleo, pezzi che tremano; nucleo = cristallo + due bagliori a texture che battono come un cuore sempre più veloce (`e.hb`, `SND.evo.beat`), lampo anamorfico `EVX.fl`; implosione. ESPLOSIONE: anelli d'urto sottili a texture (`EVX.rings`, il terzo d'oro ai Lv.5/10 = `e.ms`), anello a terra `EVX.fring`, `flashScreen` 0,6, `SND.evo.milestone`. RICOSTRUZIONE: spigoli della nuova arma che si spengono, scintille di saldatura all'arrivo dei pezzi, pezzi nuovi preceduti dal loro fantasma (`evGhost`: copia leggera con riempimento tenue e spigoli, `SND.evo.ghost`) poi lampo e anello (`EVX.pops`). Fine: riflesso bianco che corre lungo l'arma (`EVX.pG`, banda tra due piani lungo l'asse dell'arma, `SND.evo.glint`), ripetuto ogni 3,4 s; pozza di luce a terra `EVX.floor` che respira. Camera: si avvicina durante la carica, contraccolpo e fov all'esplosione, posa finale più bassa. Al Lv.10 targhetta MAX accanto al livello (`#evoLv.mx`, CSS).
- Regole: tutti i bagliori sono texture morbide (`EVX.tG` tondo, `tR` anello sottile, `tS` striscia), mai mesh additive a spigolo (`coreH` e `shock` non si usano più); i bagliori dei pezzi nuovi usano il colore dell'arma (il bianco sommato sulle armi chiare diventava una macchia); materiali degli spigoli a opacità 0 = `visible=false` (niente draw call). Draw call nell'evoluzione: blaster ~50-120, gatling Lv.10 ~150-230 (solo durante la schermata).
- Test: `__cg.evoGo(id,da,a)` (avvia subito un'evoluzione), `window.__evT` fissa il tempo dell'evoluzione, `__cg.evo` (stato), `__cg.evoCalls()`; script `/home/claude/rev/evs.py out.png` (`W` arma, `L=da,a`, `TS` tempi, `EX` codice da eseguire dopo l'avvio, `REPO=/home/claude/dev`).
- Non è una mesh: nel passaggio finale (`PP.mC`) le uniform `gw` (centro uv, raggio, forza), `gwc` (colore) aggiungono un bagliore gaussiano DOPO la palette, solo dove la profondità è lontana (sfondo, `ld>12..20`). Sullo sfondo scuro dell'evoluzione si usa anche il colore continuo pre-palette (`c0`), quindi niente gradini né retinatura; zone chiare (lampi) restano in palette. `evoBgUpd` imposta `PP.gw` ogni fotogramma; `draw()` lo azzera dopo l'uso. La cupola ha ora solo una sfumatura blu con un filo di colore.
