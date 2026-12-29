# GitHub Pages e cache

## Sito del gioco

Il gioco è statico. Per GitHub Pages usare la radice del ramo indicato nella [guida di sviluppo](../CLAUDE.md#modifiche-e-verifiche). Conservare la stessa origine per i salvataggi. Una modifica inviata a GitHub non conferma che il sito sia già aggiornato.

## Anteprima dei link

`og.png` è la copertina da 1200 × 1200 pixel. Gli strumenti sono in `tools/og/`. Se cambia l'immagine aggiornare il parametro di versione dei relativi metadati in `index.html`. I metadati Open Graph del sito non controllano l'anteprima dell'artifact.

## Cache

`build.py` aggiorna `?v=` in `index.html` con i primi 12 caratteri dello SHA del blob Git per `game.js`, `audio.js`, `three.min.js` e `fonts.css`. Le due occorrenze di ogni file devono coincidere. Per lo spagnolo lo script aggiorna `RA_ESU` a partire dai byte di `es.js`. L'artifact usa l'hash della sua copia di `game.js`.

`build.py` riscrive anche la riga `V`/`CORE` di `sw.js`: `CORE` elenca i file per avviare il gioco senza rete, con le stesse firme di `index.html`, e `V` dà alla cache un nome nuovo a ogni versione. L'installazione riesce solo se tutti i file sono arrivati, quindi dopo una visita completa il gioco si riapre senza rete. L'attivazione cancella soltanto le cache che iniziano con `rover-assault-`, perché l'origine è condivisa con altri siti. `es.js` si salva al primo uso.

I suoni stanno in una cache a parte, `rover-assault-suoni`, che resta tra una versione e l'altra: si riscarica solo ciò che cambia. `build.py` controlla che i file corrispondano all'indice di `audio.js` e scrive `AUD` in `sw.js`. I primi `SUB` pacchetti (comune, base, luoghi, Zarko) si salvano dopo l'installazione, i pianeti al primo uso.

`tools/artifact.sh` allinea la firma di `game.js` anche in `sw.js`. Prova su server locale: `tools/rev/offline.py`.
