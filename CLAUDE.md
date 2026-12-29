# Rover Assault · guida di sviluppo

Roguelite web mobile in three.js, low-poly con retinatura. Progettare per un pubblico casual e per l'uso con un pollice. Il gioco, il progetto iOS e l'artifact condividono la stessa base di codice.

## Nuova sessione

1. Partire da `FedeMars00/rover-assault`, ramo `main`. Leggere questa guida per intero e poi [le questioni aperte](docs/in-sospeso.md). Controllare `git status -sb`, `git log -1 --oneline` e la costante `VERSION` in `game.js`.
2. Prima di intervenire, leggere soltanto la sezione pertinente nell'indice qui sotto. Per trovare le sezioni usare `grep -n '^## ' docs/<file>.md`.
3. Preparare [gli strumenti di prova](docs/prove.md#preparazione). Per una sessione di sola documentazione bastano i controlli indicati in fondo a questa guida.

## Come prendere e registrare le decisioni

- Rispettare le scelte approvate. Distinguere le proprie proposte e attendere la scelta dell'utente prima di applicarle. Non cambiare la difficoltà e non avviare attività per l'App Store senza richiesta esplicita.
- Rispondere in italiano, in modo breve e concreto. Fare una domanda alla volta. I messaggi vocali possono essere ripetuti o trascritti male. Avvisare alla fine di un compito e all'inizio del successivo. Usare «aggiornato».
- Qui risiedono regole generali, indice e flusso di lavoro. Ogni specifica ha una sola sede in `docs/`. Negli altri file inserire un rimando. Separare le decisioni approvate dal comportamento già presente nel codice. Una regola di design può precedere la sua implementazione.
- In [in-sospeso.md](docs/in-sospeso.md) tenere solo decisioni da prendere e verifiche da fare. Quando si chiude un punto, aggiornare la specifica pertinente e togliere la voce aperta. Per i casi superati usare lo [storico](docs/storico/README.md), escluso dalle istruzioni correnti.
- Prima di proporre modifiche consultare anche il [documento di design su Claude](https://claude.ai/artifact/EMTnM1J1fPsrNh4FeAAkJC) se accessibile (ID `6c222ecf-a6b0-477e-bb1a-323c9208ef09`). Solo le voci «Deciso» sono approvate. Aggiornarlo a ogni nuova decisione con un rimando alla specifica del repository. Se manca l’accesso, segnalarlo. Segnalare le divergenze senza ripristinare istruzioni superate.

## Indice delle specifiche

| Ambito | Documento |
|---|---|
| Percorso, durata, ricompense, oggetti, patto, nuclei e completamento | [Roguelite](docs/roguelite.md) |
| Comandi, HUD, chiavi, vibrazione, pausa e salvataggi | [Corsa](docs/corsa.md) |
| Arsenale, danni, bivi di evoluzione, Gelo e Ruggine | [Armi](docs/armi.md) |
| Personaggi, sblocchi, poteri e sospensioni | [Rover](docs/rover-armature.md) |
| Nemici, preavvisi, proiettili ed effetti di stato | [Nemici](docs/nemici.md) |
| Ingressi, Ascesa, sblocco dei pianeti, attacchi e arene | [Boss](docs/boss.md) |
| Zone, meteo, cieli, bordi, strada e geometria dei bivi | [Mondi](docs/mondi.md) |
| Zarko, trattativa, banco dei premi e casinò | [Mercante](docs/mercante.md) |
| Nomi attuali e storici, personaggi, inizio e finale | [Storia](docs/storia.md) |
| Titolo, home, hangar, mappa, volo, bestiario, icone e lingue | [Interfaccia](docs/interfaccia.md) |
| Musica ed effetti: direzione, motore, licenze, come rifarli e controlli | [Audio](docs/audio.md) |
| Tavolozza, risoluzione e libreria three.js | [Grafica](docs/grafica.md) |
| File, marcatori di build, flag di sviluppo e convenzioni | [Codice](docs/codice.md) |
| Fluidità, batteria, caricamenti, fusione delle mesh e misure | [Prestazioni](docs/prestazioni.md) |
| Installazione, script, simulazioni e diagnosi | [Prove](docs/prove.md) |
| Cache e anteprime dei link | [GitHub Pages](docs/pubblicazione-web.md) |
| Capacitor, ponte nativo, ripristino grafico e distribuzione | [iPhone](docs/ios.md) |
| Proposte rimandate | [Idee](docs/idee.md) |

## Regole comuni

- Curare consumi, caricamenti e fluidità sul telefono. Giudicare la grafica dalla camera di gioco. Usare riferimenti esterni solo per l'atmosfera, evitando elementi riconoscibili.
- Per le parti generate modificare il sorgente in `src/`. Le modifiche tra i marcatori di `game.js` o direttamente in `es.js` si perdono alla build. `audio.js` e `suoni/` nascono da `tools/audio/`. Tenere disattivati i flag `DEV_*` nel repository.
- Proteggere i salvataggi. Per i testi visibili seguire [Lingue](docs/interfaccia.md#lingue). Nessuna build separata per i giudici.

## Modifiche e verifiche

Durante le iterazioni fare prove locali. Usare `python3 build.py` per rigenerare il gioco e gli hash. Dopo ogni modifica eseguire `node --check game.js && node --check audio.js`. Per la copia di prova usare `bash tools/dev.sh`. Verificare sempre la correttezza e seguire [quando misurare le prestazioni](docs/prestazioni.md#prestazioni-e-batteria).

Per ogni gruppo coerente di modifiche al gioco seguire questa sequenza.

1. Aggiornare la specifica pertinente. Se cambiano armi, oggetti o classi di three.js, verificare rispettivamente [icone](docs/interfaccia.md#pianeti-e-icone) e [libreria](docs/grafica.md). Mantenere questa guida sotto 15 KB.
2. Aumentare `VERSION` una sola volta prima della build finale. Ripetere build e controlli, poi eseguire `node --check es.js`, `bash tools/undef.sh "$PWD/game.js"`, `node tools/eventi_audio.js` e le prove pertinenti.
3. Solo a lavoro ultimato e verificato, aggiornare una volta l'artifact e inviare un solo aggiornamento su GitHub. Evitare push e aggiornamenti intermedi.
4. Commit e push solo su `main`. Lasciare `roguelite` come riferimento storico. Per le sessioni Claude mantenere le righe finali `Co-Authored-By: Claude ... <noreply@anthropic.com>` e `Claude-Session: <link della sessione>`.
5. Verificare il risultato e riassumere cambiamenti, prove e limiti. Per ogni modifica visiva allegare uno screenshot dalla camera di gioco.

**Sola documentazione.** Controllare i riferimenti, la coerenza con le decisioni e il codice, `git diff --check` e i file modificati. Fare il push sul ramo di lavoro indicato sopra senza cambiare versione o artifact.

## Artifact del gioco

Aggiornare sempre [Rover Assault](https://claude.ai/artifact/3fC4cCctfLUyYaTEaJioZ7), slug `15875b9f-0a9e-493f-bc0e-cf74a3d8ed16`. Non crearne un altro.

Preparare `/home/claude/art` con `bash tools/artifact.sh`. Usare `get_artifact` per ottenere la `base_version` corrente, poi `publish_files` in modalità `patch` con `index.html`, `game.js`, `es.js`, `audio.js` e gli altri file cambiati, inclusi font, libreria, manifest, service worker, icone e `suoni/*.mp3`. Controllare il risultato. I cinque pianeti restano aperti nell'artifact, mentre su GitHub Pages vale la progressione normale.
