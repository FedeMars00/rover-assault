# GitHub Pages e cache

## Sito del gioco

Il gioco è statico. Per GitHub Pages usare la radice del ramo indicato nella [guida di sviluppo](../CLAUDE.md#modifiche-e-verifiche). Conservare la stessa origine per i salvataggi. Una modifica inviata a GitHub non conferma che il sito sia già aggiornato.

## Anteprima dei link

`og.png` è la copertina da 1200 × 1200 pixel. Gli strumenti sono in `tools/og/`. Se cambia l'immagine aggiornare il parametro di versione dei relativi metadati in `index.html`. I metadati Open Graph del sito non controllano l'anteprima dell'artifact.

## Cache

`build.py` aggiorna `?v=` in `index.html` con i primi 12 caratteri dello SHA del blob Git per `game.js`, `audio.js`, `three.min.js` e `fonts.css`. Le due occorrenze di ogni file devono coincidere. Per lo spagnolo lo script aggiorna `RA_ESU` a partire dai byte di `es.js`. L'artifact usa l'hash della sua copia di `game.js`.
