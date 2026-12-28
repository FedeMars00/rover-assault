# Storia e nomi

## Sistema Cardo

I nomi pubblici sono condivisi fra le tre lingue. Gli identificatori nei sorgenti e le vecchie note possono usare i nomi precedenti.

| Pianeta | Nome interno | Boss | Nome precedente |
|---|---|---|---|
| Robigo | Ferrox | Fameterna | Divoraferro |
| Manes | Nivalis | Candore | Serafino di Cristallo |
| Persona | Viridia | Dilago | Strangoliana |
| Favilla | Pyros | Deriva | Caldera |
| Augura | Umbra | Numen | Vespera |

Numen è maschile in italiano. In inglese si usa «it». Cardo è il cardine del sistema.

## Personaggi e ambientazione

- **Il mondo lontano**: una civiltà di un altro sistema della stessa galassia ha consumato troppa essenza e si è ammalata: mondo sporco, inquinato, malato (parole dell'utente, 25 dicembre 2026). Ha costruito rover con dentro un pezzo del proprio istinto e li ha mandati a cercarne altra.
- **I rover prima**: dieci, arrivati e caduti. NIENTE numeri per loro (richiesta utente): cadendo hanno perso il numero e hanno preso un nome nuovo.
- **I primi quattro boss sono rover caduti** (richiesta utente), con la sua causa: Robigo = fame di essenza (mangia, si allunga, ricomincia: perso in un ciclo); Manes = troppa luce; Persona = troppe evoluzioni, fino a diventare organico; Favilla = il buio, i patti. I nomi sono soprannomi parlanti scelti dall'utente, UGUALI in italiano e in inglese: Robigo = **Fameterna** (fame eterna: frantuma, mangia, si allunga, perso nel suo giro infinito), Manes = **Candore** (fatto di luce, vetro ed essenze indurite in lastre spesse, accecato dai troppi oggetti celestiali; niente "angelo" nel nome). Persona = **Dilago** (da dilagare: troppe evoluzioni, ha perso la forma, è diventato materia viva che cola e contagia; non un animale). Favilla = **Deriva** (niente magma o fuoco: corrotto dal buio, ha perso la via; non era giusta né sbagliata, e lui non è sbagliato: si è lasciato portare. Aspetto dalla 4.6.0: essere oscuro con velature di celle solari spettrali; si indovina appena che era un rover). Quanto resta del rover in ciascuno: [Boss](boss.md#tracce-dei-rover-caduti).
- **Armature** (richiesta utente): vengono dai pianeti, cioè dai rover caduti: sono quello che il boss di quel pianeta era prima. Veglia (Augura) non può venire da un rover caduto: frammenti di Numen, perché lì nessun rover è mai arrivato (approvato dall'utente il 25 dicembre 2026).
- **RA-11**: il protagonista. Non è il prescelto, è il prossimo. Agisce per istinto. Trova l'equilibrio per fortuna, progetto migliore e merito del giocatore.
- I boss tornano perché l'essenza rigenera echi, ogni volta un po' diversi.
- Le corse perse sono rover caduti: la corsa dopo si ritrova il proprio per strada (`rkMine`).
- **Essenza**: energia neutra. Luce (santuario), buio (patto) e neutro sono modi di usarla.
- **Numen**: una stella, non governa l'essenza: la tiene in equilibrio per istinto. Ha attirato i rover senza volerlo. Si vede in cielo su ogni pianeta, ogni volta più vicina (`SKYE`); da Persona si vede l'occhio. Le creature degli abissi di Augura risalgono attirate da chi arriva, e Numen guarda attraverso di loro. Non parla mai: quello che si legge è narrazione. Scende per curiosita', non per odio; non decide, il conflitto parte.
- **Augura** è l'oceano lilla in cui scende l'essenza della galassia. Per la costa e il fondale vedere [Mondi](mondi.md#augura).
- **Zarko**: viene da un altro universo e non c'entra nulla con questa storia. La sua nave, l'Astringuito, sente dove c'è un affare. Porta lui gli oggetti buffi (paperelle, ombrellini, cactus). Neutrale, caotico, istinto = vendere. Non si sa da dove venga né cosa faccia con le essenze.

## Inizio

- **Inizio** (rifatto nella 4.8.0, richiesta utente: molto più cinematografico, stesso stile low-poly con retinatura, avanti SOLO al tocco): quattro inquadrature 3D vere a tutto schermo (`INB` in `src/src_story.js`), testi approvati invariati. 0 la citta' che brucia l'ultima essenza: la colonna lilla ha un guizzo, si spegne, e il buio corre di finestra in finestra mentre i mezzi in volo cadono. 1 undici navicelle partono dalla rampa e aprono un ventaglio di undici scie, l'undicesima per ultima e verso di noi. 2 alle spalle della navicella: un asteroide enorme scivola via e scopre la stella, la luce corre sullo scafo. 3 la navicella si tuffa verso la luce tra cinque mondi. Dopo l'ultimo tocco si scopre che era un monitor dell'hangar: la camera indietreggia (4,2 s) e si vede il rover. Fuori dall'oblò Numen è piccolo, confuso tra le altre luci: il giocatore NON lo deve sapere, non spiegarlo mai.
- Si vede da sola una volta (`SV.sto` bit 16 dalla 4.9.1, richiesta utente: chi aveva visto solo quella vecchia, bit 4, rivede una volta la nuova). Finale = bit 8; la voce STORIA: FINALE nelle opzioni si apre con 2 o 8 (prima guardava solo il 2 e restava nascosta).
- Regole tecniche dell'inizio: gli eventi durano 4-6 s, poi la scena resta viva all'infinito; stesse luci in ogni scena (un solo programma); una tavolozza da 16 colori per inquadratura; il quarto basso dello schermo è del testo, niente di importante lì; costruite una alla volta mentre si legge, buttate alla fine (`inFree`). Primo tocco = completa il testo, secondo = avanti, SALTA = fine. Prove: `tools/rev/inizio.py out.jpg 0123 tempi`, `storia_flusso.py`, `__cg.stoG(i)`.

## Finale

Nella 7.7.0 la vittoria su Augura attiva `STO.fin` in `rgWin`, anche senza Ascesa. Il pulsante di ritorno all'hangar avvia `stoPlay(1,toMenu)`. La prima vittoria imposta inoltre `SV.fin`. Il visore è spento, come stabilito per il [rover](rover-armature.md#modelli-e-visore).

- **Finale**: il ciclo si rompe, l'essenza scorre verso casa, i pianeti si riaccendono. Che il rover resta NON si dice (richiesta utente): si vede e basta, nell'ultima scena col motore acceso. Mai scrivere che potrebbe tornare.

Le tre inquadrature di `FIN`, `finBuild` e `finShot` usano questi testi, ancora da approvare.

1. «La galassia ha ripreso fiato.»
2. «E da qualche parte, qualcuno ha riacceso la luce.»
3. «L'Undici, invece, è ancora in giro.»

- Codice: `src/src_story.js` (`STO`, `STD`, `FIN`); orologio di prova `window.__stT`, prove `tools/rev/storia.py` e `tools/rev/storia_flusso.py`.
