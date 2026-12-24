# Rover Assault

Sparatutto arcade 3D per telefono, giocabile direttamente nel browser. Guidi un rover cingolato che avanza da solo: tieni premuto per sparare e trascina per cambiare corsia. Ogni giro è fatto di una corsa, un'arena con boss finale e una sosta al chiosco del mercante Zarko.

## Giocare subito (GitHub Pages)

1. Carica tutti i file di questa cartella in un repository GitHub (con `index.html` nella radice).
2. Nel repository apri **Settings → Pages**.
3. In **Build and deployment** scegli **Deploy from a branch**, poi il branch `main` e la cartella `/ (root)`, e premi **Save**.
4. Dopo un minuto circa il gioco è online all'indirizzo `https://<tuo-utente>.github.io/<nome-repo>/`. Condividi quel link con gli amici.

Si gioca meglio da telefono. Serve la connessione: three.js viene caricato da cdnjs.

## Come si gioca

- **Tieni premuto:** spari. **Trascina:** sposti il rover tra le 5 corsie.
- **Una corsa** è un pianeta in 5 giri: strada, arena col boss, sosta da Zarko. Il boss del quinto giro chiude la corsa con la vittoria.
- **Se perdi, perdi tutto quello che avevi raccolto:** armi, oggetti ed essenze. Restano i nuclei e gli sblocchi.
- **Archi sulla strada:** passaci sotto per entrare (armeria, santuario, sfida, patto oscuro, campo dei caduti), di fianco per ignorarli.
- **Cerchi e strisce rosse:** pericolo in arrivo, cambia corsia.

## Contenuti

- **5 pianeti:** Ferrox, Nivalis, Viridia, Pyros e Umbra, ognuno con nemici, boss, colonna sonora e zone proprie.
- **50 oggetti** che cambiano le regole (42 passivi, 8 attivi), 5 poteri del patto oscuro e 18 combinazioni.
- **7 trasformazioni:** tre oggetti della stessa famiglia cambiano aspetto e potere del rover.
- **6 rover** con potere, difetto e oggetto iniziale, da sbloccare con le imprese.
- **Armi che evolvono** usandole, fino al livello 10.
- **Essenze** dai nemici, da spendere in corsa; **nuclei** dai boss, da spendere alla base per sbloccare oggetti e armi.
- **Mercante Zarko,** bestiario 3D, musica ed effetti generati dal vivo, italiano e inglese, modalità risparmio batteria.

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
| `src/` | Armi, bestiario, arene, mercante, roguelite e lingue (inseriti in `game.js` da `build.py`) |
| `build.py` | Rigenera `game.js` dopo aver modificato un file in `src/` |
| `CLAUDE.md` | Regole di sviluppo e indice |
| `docs/` | Note tecniche di dettaglio, per argomento |

Dopo aver modificato un file in `src/` esegui `python3 build.py`.

## Tecnologie

- three.js r128 con post-processing personalizzato e rendering istanziato
- Web Audio API
- Salvataggi in `localStorage`
