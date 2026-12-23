# Roguelite

Dettaglio di `CLAUDE.md`. Sul ramo `roguelite` questo file prevale sugli altri di `docs/` quando si contraddicono.

## Artifact di prova
- "Rover Assault · Prova roguelite", slug `5d4e0940-ec9b-47e1-9077-969a3daa1c54` (privato, eccezione concordata con l'utente alla regola dell'artifact unico). A lavoro approvato: si unisce a `main`, si aggiorna l'artifact ufficiale e la prova si elimina (chiedere prima).
- Copia di prova (al posto della copia dev del flusso normale): `sed -e 's/^const DEV_PL=false;/const DEV_PL=true;/' -e 's/^const DEV_BX=false;/const DEV_BX=true;/' game.js > /home/claude/dev/game.js && cp index.html audio.js three.min.js manifest.json sw.js *.png /home/claude/dev/`. Pianeti e bestiario aperti; niente essenze, armi o armature regalate (falserebbero la prova).

## Decisioni dell'utente (23 dicembre 2026)
- Riferimento: The Binding of Isaac (solo la struttura, niente nomi o grafica). Obiettivi: poteri casuali, combinazioni, sconfitta che pesa, crescita tra le corse.
- Corsa = un pianeta, 5 giri, 10-15 minuti; il boss dell'Ascesa la chiude con la vittoria e sblocca il pianeta seguente. Niente giri infiniti. Vittoria per un nuovo giocatore in circa 5-8 tentativi.
- Si perde tutto a fine corsa (armi, oggetti, essenze). Si parte dal blaster e si porta blaster + 1 arma; le armi salgono di livello usandole, piu' in fretta; munizioni infinite.
- NIENTE scelta della strada dopo Zarko (23 dicembre 2026, sostituisce "2-3 strade a ogni giro"): dopo Zarko si riparte subito. I luoghi capitano ogni tanto A META' CORSA come incontri casuali e procedurali: archi sulla strada, si entra passandoci sotto, si ignorano passando di fianco. Luoghi: armeria (arma A PAGAMENTO), santuario celestiale (cura + 1 oggetto su 3), sfida a rischio, patto oscuro (a volte dopo un boss, piu' probabile se non ti ha colpito: oggetto fortissimo per vita massima).
- Oggetti dopo ogni boss e nei luoghi. Passivi (cambiano gli spari, l'aspetto del rover, regole strane: NON semplici numeri) e attivi (uno solo, si ricarica uccidendo). Descrizione breve sempre visibile. Tono: relitti alieni, celestiali, buffi. 100 oggetti nella prima versione completa, trasformazioni con 3 oggetti della stessa famiglia.
- Zarko non vende armi: oggetti, cure, scorte, chiavi e informazioni; raramente suggerisce una combinazione ("ho sentito dire che sono forti").
- Le ESSENZE (23 dicembre 2026): si ottengono uccidendo i nemici, come le anime di Dark Souls; nulla da raccogliere a terra. Monete, oro, denaro, portafoglio, cassa del negozio NON esistono, ne' nei testi ne' nella grafica (IT "essenze", EN "essence"). Colore: lilla `--ess` #cbb8ff / `--ess2` #8a6cf0, icona a goccia `.cn`; il giallo non significa piu' monete. Niente cubetti gialli a terra (sembravano monete). Controllo: `tools/rev/ess.py`.
- Due valute: essenze (solo in corsa) e una seconda risorsa da boss e traguardi per la base. Alla base si sbloccano oggetti e armi trovabili (valuta) e nuovi rover (imprese). Le 5 armature diventano rover-personaggio con potere e oggetto iniziale.
- Seconda vita solo con un oggetto raro. Salvataggi vecchi azzerati per tutti. Schermata d'evoluzione sempre completa, x2 tenendo premuto.
- Si costruisce a tappe giocabili, provate dall'utente una alla volta.

## Tappe
1. FATTA (2.0.0-prova3): corsa di 5 giri, strade, armeria, santuario, campo dei caduti, blaster + 1 arma, 15 oggetti passivi, 8 combinazioni. In attesa del parere dell'utente.
2. Zarko nuovo, patto oscuro, sfida a rischio, chiavi e informazioni, oggetti attivi, circa 50 oggetti.
3. Base: seconda valuta, rover-personaggio, sblocchi.
4. 100 oggetti, trasformazioni, equilibrio finale, rilascio.

## Come e' fatto (src/src_rogue.js, marcatori `RG`)
- Dati: `RGI` (oggetti: famiglia `f` r/c/b, colore, peso `w`, prezzo `p`, testi `[it,en]`, icona), `RGC` (combinazioni esplicite), `RGP` (luoghi), `RGM` (tono del giro dopo: calmo/normale/duro). I testi degli oggetti NON stanno in `LGEN`: si leggono con `rgT`.
- Stato della corsa in `run` (`it` oggetti, `pl` incontri del giro, `md` tono, `usH` cuore usato). `SV.weapons`, `SV.coins`, `SV.keys`, `SV.scan`, `SV.spent` valgono solo per la corsa: li azzera `runEnd`. Restano `SV.planets`, `SV.best`, `SV.wins`, `SV.runs`, `SV.fd` (catalogo). Punto di ripresa `SV.rs` (`runCk(cyc,nx)`; `nx=1` = chiuso durante la sosta da Zarko: si riprende dal giro dopo).
- Flusso: boss -> `rgReward` (fase `exit`, `RG.got`) -> Zarko -> RIPARTI -> `rgNext` (giro dopo).
- Incontri: `rgPlan` (chiamata da `startCycle`, prima di `calcDiff`) estrae tono del giro (`run.md`), 0-2 incontri con momento, uno o due archi affiancati, contenuto gia' deciso e posizione del varco verde, tutto in `run.pl` (chiudere e riaprire non cambia niente). Al giro 1 sempre l'armeria; mai due giri di fila senza incontri; i pesi (`w`) guardano vita, arma, essenze, ultimo incontro. `rgRoad` muove gli archi (pool `RGK`), `rgEnter` entra, `rgPlace(id,d)` apre la scelta, `rgBack` riporta sulla strada nello stesso punto del giro. Al giro 5 `rgWin` -> `gameOver('win')`. `gameOver()` distrutto, `gameOver('quit')` abbandonata.
- Stato `pick` + `#pick`: schede in basso, piedistalli 3D in alto (`rgStageOn/Off`, `rgTick`, basi in `RGS.b` costruite alla prima visita, materiali ZM/ZG).
- Effetti: `rgHit` (da `hitE`), `rgKill` (da `killE`), `rgCoin`, `rgHurt`, `rgLethal`, `rgPlay` (ogni passo). Regole: il danno e' in unita' `rgU()` = `D.hp` (vita dei nemici del giro), gli effetti partono A TEMPO (`RG.cd`) e non a ogni colpo, i danni degli oggetti hanno `wid` che comincia con `@` e fanno scattare solo fuoco e gelo (niente catene infinite). MAI togliere elementi da `eshots` dentro `hurt`: usare `RG.clr`.
- Essenze (game.js): i nomi interni restano `SV.coins`, `run.coins`, `d.coin`, `coinKill`, `.cn`, `.coinbox`, id scorta `oro` (= Patto d'essenza); segnaposto delle battute `{essenze}`. Id cambiati: oggetto `barattolo` (era salvadanaio), luogo `caduti` (era deposito); `startRun` scarta gli id sconosciuti delle corse sospese. Chiosco: alambicco al posto del registratore (`r.drawer/r.crank/r.regFlag` = stantuffo, valvola, livello). Livelli cliente: Abituale, Fidato, Di famiglia. Marcatore alfa 0.5 tolto dallo shader. Limite noto: sul ghiaccio chiaro di Nivalis le scie appaiono bianche. Nessuna moneta a terra (tolti `spawnCoin`, `coinRow`, `COINI`, aspirazione, monete a rarita'). `coinKill(e,mul)` in `killE` accredita subito `d.coin` x `coinVal()` (`RGCOIN`; boss x3, diramazione x3, patto d'essenza x1,5) e `SOUL.give` fa volare scie di luce lilla nel rover (pool di 26, disegno con `SG`); `SOUL.pend` = parte che il contatore mostra solo all'arrivo. Un nemico che si schianta sul rover (`e.ram`) non da' niente. Casse: esperienza per l'arma (4, rare 14) e le rare riparano l'8%. Gli schemi che erano file di monete ora hanno nemici. Il vecchio capitolo "Monete" di `docs/corsa.md` non vale piu'. Suono `SND.rg('soul')`. Test: `soul.py out.png`.
- Obiettivi della base: premio in essenze della corsa, proporzionato al pianeta scelto (`objNew`).
- Aspetto: `RGD[id]` modello (stesso sul piedistallo e sul rover), `RGA[id]` posto sul rover, `rgLook`. Per un oggetto nuovo: `RGI`, `RGD`, `RGA`, effetto; controllo `__cg.rgCheck()`.
- Nocciolo instabile: con raggio 2,1 il 70% degli scoppi non toccava nessuno (nemici distanti in media 3,4). Ora raggio 3,4, danno 20 (12 negli scoppi a catena, `q.ch`) e 3 schegge a ricerca se intorno non c'e' nessuno.
- Equilibrio (game.js): `RGH/RGDM` (vita e danno per pianeta, dal primo all'ultimo giro), `RGHC/RGDC` (per giro), `RGXP` (esperienza), `rgPrice`, `runLen`, ondate `[1,1,2,2,3]`. CORROSO = +25% di danno subito. La cassa rara ripara l'8%.
- Misure (bot, non persone): corsa vinta 7-8 minuti di gioco puro, piu' scelte, soste ed evoluzioni; con abilita' media (SK 0.8) vince 3 corse su 12 su Ferrox; giro medio della sconfitta Pyros 3,4 (era 3,9), Umbra 2,4 (era 2,8) dopo l'aumento chiesto dall'utente per i pianeti avanzati.
- Costo: con tutti i 15 oggetti 166 draw call contro 109 e 0,30 ms di logica contro 0,23 per passo.
- Test: `__cg.rg` (stato), `__cg.rgGive(...)`, `__cg.rgSet({cyc,coins,hp,x})`; script in `tools/rev`: `rgsim.py N` (corse intere col bot, `PL`, `SK`, `GOD`), `rgv.py out.png viste` (schermate), `rgflow.py` (flusso vero con ripresa), `rgperf.py`.

## Non ancora adeguato
- Le armature non si ottengono: arrivano come rover nella tappa 3. Codice vecchio rimasto inattivo (capacita' del caricatore, partenza avanzata, `reviveRun`, vendita di armi e armature): da togliere prima del rilascio.
- Il README descrive ancora la versione 1.1.40.
