# Revisione per i giudici

**Archivio.** Questi appunti possono contenere indicazioni superate. Consulta la scheda corrente [«Interfaccia, navigazione e lingue»](../interfaccia.md) o torna allo [storico](README.md).

## Revisione per i giudici

[Fonte alla riga 6](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/revisione-giudici.md#L6)

> Piano completo nel doc "Rover Assault · Piano per i giudici" (https://claude.ai/artifact/GiSap9oLfsas7R5opB2qAm), codici A1..L6.
> - Pubblico: casual, un solo pollice, 3-5 minuti per pianeta (circa 25 per la corsa intera). Ogni modifica nuova deve rispettarlo.
> - A1 tutorial giocato: `TUT`, `tutStart` (in `startRun`), `tutTick` (sostituisce gli spawn in corsa, `phaseT` fermo), `tutHint`/`#tutH`; `SV.tut` 0 → 1 (fatto) → 2 (dopo la prima sosta). A4: al primissimo avvio il tocco sul titolo chiama `startRun` (`firstPlay`).
> - A2/A5: `tabsUnlock` (scheda CAPACITA' solo con una seconda arma), `#app.w1` nasconde il caricatore col solo blaster; prima sosta (`!SV.met`): Ventaglio primo a meta' prezzo, Zarko 2 battute.
> - A3/D5: scheda grande `#stCard` alla prima volta di ogni effetto (`stFirst`, `SV.stSeen`, testi `STDESC`) e di ogni potere d'armatura (`powFirst`, `SV.powSeen`); rallentatore `slowT`.
> - D2/D3: 13 stati ma 5 nomi a schermo (LENTO, BRUCIA, CORROSO, INCEPPATO, ACCECATO; icone uniche per effetto); `stApply` fonde gli stati dello stesso effetto, massimo 2 insieme (`s0` = inizio), ACCECATO <=1,5 s, pianeti 1-2 <=3 s; il blaster e' immune alla corrosione; veli `#stV` lasciano libere le corsie.
> - B3 dito alzato: RIMOSSO DEL TUTTO su richiesta dell'utente (niente rallentatore, niente stato `hold`, niente opzione PAUSA AL RILASCIO, niente `#hold`): alzando il dito la partita continua. Non reintrodurlo.
> - B4 `SV.steer` (SENSF), B5 scorrimento verticale sul caricatore = `cycleW`, B6 scorrere dal bordo sinistro = indietro nella home.
> - C1 giri corti: `runLen=24+2*min(giro,6)`, ondate `1+floor(giro/3)`. C2 partenza avanzata: `advLoop`, `advOn`, `SV.adv`, `#startAt` nella scheda del pianeta. C3/G3 fine corsa: `overExtras` (`#oGoal` Ascesa + prossima arma, `#oDeath` da `lastHit`/`hitSrc`/`hitName`), statistiche piccole sotto. C5 seconda possibilita' `#revB`/`reviveRun` (10% delle monete della corsa, min 50, mai nell'Ascesa). C6 obiettivi `SV.obj`, `OBJT`, `objHit`, `objRender` (riga a scorrimento `#hObj` nella base). C7 tacche `#hAsc` sul pulsante GIOCA. Obiettivi nella base = 3 schede in colonna `#hObj .ob` (testo su 2 righe, barra e premio sotto).
> - E1 scritte in volo: pool `DNP` (12 elementi, max 6 visibili, etichette impilate), numeri di danno solo con `SV.dmgN`. E2/E3/E5 HUD compattato, caricatore 54 px al 62%, banner piu' piccoli al 13,5% e piu' brevi. E4 camera di gioco piu' vicina.
> - F2 giro di ambientamento, F4 aiuto nascosto (`SV.fl`), F7 `SV.relax` (meta' danno) in `calcDiff`.
> - G1 `earlyN` (primi 3 schemi vicini), G2 `SETS` (12 sequenze disegnate, 40%), G4 raccolta monete larga 1,0, G5 ANNULLATO su richiesta dell'utente: la schermata d'evoluzione (`startEvo`) si vede SEMPRE, `quickEvo` non si usa piu', G6 `peakDone` raffica finale.
> - H3 spari con altezza ±3% e volume variabile, -3 dB; H4 `SND.setEco` (meno riverbero, niente hi-hat/shaker/tamburello/ride/spazzole/campanelle con BATTERIA RISPARMIO).
> - I1 livrea di serie del rover (scocca 0x2d5f78, alone ciano). I5 `flashScreen` mai oltre 0,6 (0,3 con `SV.lowFl`).
> - J4 `renderer.compile` 1,2 s dopo l'avvio. J5 three.js r128 servito dal repo (`three.min.js`). J7 registro errori in `localStorage['ra_errlog']`. Misura delle draw call: `__cg.perfSplit()` (in arena ~340 di cui ~140 nel passaggio delle ombre: da indagare).
> - K: `manifest.json`, `sw.js` (registrato solo su https e non in iframe), icone `icon-192/512.png`, `apple-touch-icon.png`; copia del salvataggio in IndexedDB (`IDB`) + `navigator.storage.persist`; Opzioni > INFO (`infoRender`: versione `VERSION`, privacy, ESPORTA/IMPORTA salvataggio, (la modalita' giudici e' stata eliminata del tutto su richiesta dell'utente: non reintrodurla), registro errori); `rotChk`/`#rotO` telefono in orizzontale; opzioni nuove `steer dmg diff flash txt` (OPTL).
> - Build per i giudici: ELIMINATA su richiesta dell'utente (artifact "Rover Assault · Giudici" cancellato il 10 dicembre 2026). Si pubblica solo l'artifact principale: non ricrearla.

## Storico degli stati

[Fonte alla riga 25](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/revisione-giudici.md#L25)

> - Stato al 9 dicembre 2026 (sera): eseguita la revisione per i giudici (vedi sezione omonima). Prima: colonna sonora completa (home, 5 pianeti con boss, Zarko, sconfitta, intensita' ai giri alti) e volumi bilanciati. In attesa del parere dell'utente sui brani nuovi (Pyros, Umbra, Zarko in particolare). Prove musicali: `tools/must.py` (lunghezze ed errori di tutti i temi), `tools/loud2.py '[[pianeta,"run"|"arena"|"menu"|"shop",giro,battuta],...]' ms` (volume), `tools/lab2.py` (laboratorio).
