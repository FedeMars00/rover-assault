# Storia (3.17.0, decisa a voce con l'utente il 25 dicembre 2026)
Vale su ogni testo del gioco. Si racconta a pezzi: inizio e finale (`src/src_story.js`), pianeti (`PLORE`), boss e nemici (`BXI`, `SPEC`), scocche dei rover (`ARMORS.lore`), frasi degli oggetti (`q`), Zarko (`ZK`), ingresso di Numen (`VSI`). Tono: poche parole, malinconico, mai spiegare tutto. Ispirazioni solo come atmosfera.

- **Il mondo lontano**: una civilta' di un altro sistema della stessa galassia si spegne perche' ha consumato troppa essenza (non per inquinamento). Ha costruito rover con dentro un pezzo del proprio istinto e li ha mandati a cercarne altra.
- **I rover prima**: dieci, arrivati e caduti. NIENTE numeri per loro (richiesta utente): cadendo hanno perso il numero e hanno preso un nome nuovo.
- **OGNI boss di pianeta e' un rover caduto** (richiesta utente), con la sua causa: Robigo = fame di essenza (mangia, si allunga, ricomincia: perso in un ciclo); Manes = troppa luce; Persona = troppe evoluzioni, fino a diventare organico; Favilla = il buio, i patti. I nomi sono soprannomi parlanti scelti dall'utente, UGUALI in italiano e in inglese: Robigo = **Fameterna** (fame eterna: frantuma, mangia, si allunga, perso nel suo giro infinito), Manes = **Candore** (fatto di luce, vetro ed essenze indurite in lastre spesse, accecato dai troppi oggetti celestiali; niente "angelo" nel nome). Persona (oggi Strangoliana) e Favilla (oggi Caldera) ancora da scegliere.
- **Armature** (richiesta utente): vengono dai pianeti, cioe' dai rover caduti: sono quello che il boss di quel pianeta era prima. Veglia (Augura) non puo' venire da un rover caduto: frammenti di Numen, perche' li' nessun rover e' mai arrivato (approvato dall'utente il 25 dicembre 2026).
- **RA-11**: il protagonista. Non e' il prescelto, e' il prossimo. Agisce per istinto. Trova l'equilibrio per fortuna, progetto migliore e merito del giocatore.
- I boss tornano perche' l'essenza rigenera echi, ogni volta un po' diversi.
- Le corse perse sono rover caduti: la corsa dopo si ritrova il proprio per strada (`rkMine`).
- **Essenza**: energia neutra. Luce (santuario), buio (patto) e neutro sono modi di usarla.
- **Numen**: una stella, non governa l'essenza: la tiene in equilibrio per istinto. Ha attirato i rover senza volerlo. Si vede in cielo su ogni pianeta, ogni volta piu' vicina (`SKYE`); da Persona si vede l'occhio. Le creature di Augura sono i suoi sguardi. Non parla mai: quello che si legge e' narrazione. Scende per curiosita', non per odio; non decide, il conflitto parte.
- **Augura**: l'oceano dove scende tutta l'essenza della galassia. Lilla, MAI rosso; le fontane di luce (`umJet`) sono sfoghi animati che finiscono in una stella a quattro punte, MAI verdi, mai croci. Numen sconfitta = enorme stella ciano a quattro punte.
- **Finale**: il ciclo si rompe, l'essenza scorre verso casa, i pianeti si riaccendono. Che il rover resta NON si dice (richiesta utente): si vede e basta, nell'ultima scena col motore acceso. Mai scrivere che potrebbe tornare.
- **Zarko**: viene da un altro universo e non c'entra nulla con questa storia. La sua nave, il Astringuito, sente dove c'e' un affare. Porta lui gli oggetti buffi (paperelle, ombrellini, cactus). Neutrale, caotico, istinto = vendere. Non si sa da dove venga ne' cosa faccia con le essenze.

- **Nomi** (scelti dall'utente, latino e mito romano): sistema **Cardo** (il cardine attorno a cui gira tutto), **Robigo** (dio della ruggine), **Manes** (spiriti degli antenati), **Persona** (la maschera), **Favilla**, **Augura** (dagli auguri, che leggevano il cielo: qui e' il cielo che guarda te), **Numen** (la presenza divina, maschile, in inglese "it"). 

- **Idee di Claude**: vanno sempre segnalate come tali e approvate dall'utente prima di entrare nella storia.

## Scene di inizio e finale
`STL` (testi IT/EN), `STD` (disegni su canvas 180x320, 20 fps, 3D fermo con `STO.on`), un tocco avanza, SALTA chiude. Una volta sola: `SV.sto` bit 1 (dopo il tocco sul titolo) e bit 2 (sopra il resoconto della corsa vinta su Augura). Si riaprono da Opzioni (STORIA: INIZIO; STORIA: FINALE solo se gia' visto o in copia dev). Con `navigator.webdriver` non partono da sole, salvo `window.__sto=1`. Prove: `__cg.sto(k)`, `__cg.stoI(i)`, `window.__stT`.
