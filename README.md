# Rover Assault

Sparatutto arcade 3D per telefono, giocabile direttamente nel browser. Guidi un rover cingolato che avanza da solo: tieni premuto per sparare e trascina per cambiare corsia. Ogni giro è fatto di una corsa, un'arena con boss finale e una sosta al chiosco del mercante Zarko.

## Giocare subito (GitHub Pages)

1. Carica tutti i file di questa cartella in un repository GitHub (con `index.html` nella radice).
2. Nel repository apri **Settings → Pages**.
3. In **Build and deployment** scegli **Deploy from a branch**, poi il branch `main` e la cartella `/ (root)`, e premi **Save**.
4. Dopo un minuto circa il gioco è online all'indirizzo `https://<tuo-utente>.github.io/<nome-repo>/`. Condividi quel link con gli amici.

Si gioca meglio da telefono. Serve la connessione: three.js viene caricato da cdnjs.

## Come si gioca

- **Tieni premuto:** spari con l'arma selezionata.
- **Trascina:** sposti il rover tra le 5 corsie.
- **Linguetta a sinistra:** apre il cassetto delle armi (il gioco si mette in pausa).
- **Cerchi e strisce rosse:** pericolo in arrivo, cambia corsia.
- **Varco con la chiave:** passaci attraverso per una diramazione con più monete e casse.
- **Drone:** si lancia con un tocco e consuma munizioni; si ricarica dal mercante.

## Contenuti

- **5 pianeti:** Ferrox, Nivalis, Viridia, Pyros e Umbra, ognuno con nemici, colonna sonora e 4 zone che cambiano a ogni giro.
- **Armi che evolvono:** salgono di livello combattendo, con animazione di evoluzione e nuovi poteri ai livelli 5 e 10. Le munizioni si comprano dal mercante, anche quelle del blaster. L'arma con cui partire si sceglie nell'Arsenale della home.
- **Armature:** 5 armature, una per pianeta, ognuna con la sua storia: crescono in 3 livelli aggiungendo pezzi al rover e al livello 3 sbloccano un potere (elettrocalamita, gelo di risposta, linfa, cuore di fornace, sfasamento).
- **Arene e boss:** un boss per pianeta, con varianti casuali dal secondo giro.
- **Bestiario:** schede dei nemici con modello 3D, che si completano sconfiggendoli.
- **Mercante Zarko:** chiosco-navicella con dialoghi, anteprima 3D degli oggetti e offerte.
- **Audio:** musica ed effetti generati dal vivo con Web Audio.
- **Opzione "Batteria":** in modalità risparmio il gioco gira a 30 fotogrammi al secondo.

## Avvio in locale

Il gioco è statico: basta aprire `index.html` nel browser, oppure servirlo con:

```bash
python3 -m http.server 8000
# poi apri http://localhost:8000
```

## Struttura

| File | Contenuto |
|---|---|
| `index.html` | Interfaccia, HUD e stile |
| `game.js` | Motore di gioco completo |
| `audio.js` | Musica procedurale ed effetti sonori |
| `src/` | Armi, bestiario, arene e mercante (inseriti in `game.js` da `build.py`) |
| `build.py` | Rigenera `game.js` dopo aver modificato un file in `src/` |
| `CLAUDE.md` | Regole di sviluppo e indice |
| `docs/` | Note tecniche di dettaglio, per argomento |

Dopo aver modificato un file in `src/` esegui `python3 build.py`.

## Tecnologie

- three.js r128 con post-processing personalizzato e rendering istanziato
- Web Audio API
- Salvataggi in `localStorage`
