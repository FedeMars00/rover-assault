# REGOLA PERMANENTE: OTTIMIZZAZIONE (batteria, fluidita', caricamenti)
Ogni modifica o aggiunta, d'ora in poi, deve tenere conto del consumo di batteria, della velocita' di caricamento e della fluidita' sui telefoni:
- niente mesh separate inutili: parti statiche fuse (`optModel`/`mergeLeaves`), elementi ripetuti in `InstancedMesh`; ogni parte animata salvata nei riferimenti del rig;
- niente allocazioni nei cicli per fotogramma (riusare vettori/colori), niente scritture DOM se il valore non cambia (`hs()`), niente lavoro per oggetti invisibili o fuori scena;
- ombre solo sulle parti che si vedono, luci e passaggi di post-effetto solo se servono, texture piccole e create una volta;
- rispettare `FPSCAP`/`SV.eco`; misurare con `__cg.perf()`/`__cg.perfTop()` prima e dopo, verificare con `__cg.mergeTest()`;
- tempi di caricamento: niente risorse esterne pesanti, costruzione dei modelli pigra o in pool, shader compilati una volta.

# Rover Assault: guida al progetto per Claude

Gioco web mobile in three.js r128 (`three.min.js` servito dal repo), stile low-poly con retinatura. Interfaccia e testi in inglese (sempre la lingua di partenza), italiano e spagnolo (opzione LINGUA).
Valuta: solo "essenze"/"essence": mai monete, oro o denaro, ne' nei testi ne' nella grafica. Dettagli in `docs/roguelite.md`.
Rispondere all'utente in italiano, in modo conciso. Prima di testare, leggere solo i file necessari.

## Come usare questa guida
Questo file contiene solo regole, flusso di lavoro e indice. Il dettaglio sta in `docs/`: PRIMA di modificare una parte del gioco leggere il file corrispondente (basta la sezione interessata: `grep -n '^## ' docs/<file>.md`), non tutti. Se due sezioni si contraddicono vale la piu' recente (data nel titolo; senza data, quella piu' in basso nel file). `docs/revisione-giudici.md` e' la piu' vecchia: es. il punto A4 (partenza automatica al primo avvio) e' superato da "Navigazione al primo avvio" in `docs/interfaccia.md`.

| Se si lavora su | Leggere |
|---|---|
| Dove sta una funzione o un dato, flag `DEV_*`, munizioni, drone, canne | `docs/codice.md` |
| Fluidita', draw call, fusione delle mesh, batcher | `docs/prestazioni.md` |
| Titolo, base, hangar, arsenale della home, mappa stellare e volo, bestiario 3D, opzioni, lingue, 9:16, giro della base | `docs/interfaccia.md` |
| Essenze (nei docs vecchi: monete), chiavi, scanner, vibrazione, HUD, fine corsa, corsa sospesa, chiusura della corsa | `docs/corsa.md` |
| Armi: danni, livelli, tendina, colpi del rover, modelli Lv.10, Fulmine, Acido, schermata d'evoluzione | `docs/armi.md` |
| Aspetto del rover, armature e loro poteri | `docs/rover-armature.md` |
| Mostri non boss, colpi nemici (`ES`), stati sul rover (`STX`) | `docs/nemici.md` |
| Boss e ingressi, Ascesa e sblocco dei pianeti, Blindato, arene | `docs/boss.md` |
| Zone, cambio di zona, meteo, bordi dei 5 pianeti | `docs/mondi.md` |
| Zarko: chiosco, vetrina, battute, sfuriata | `docs/mercante.md` |
| Storia: ogni testo narrativo, inizio e finale, chi e' chi | `docs/storia.md` |
| Idee approvate ma rimandate (corsa unica, corsa del giorno) | `docs/idee.md` |
| Musica, volumi dei brani, suoni della home | `docs/audio.md` |
| Anteprima dei link, cache su GitHub Pages | `docs/pubblicazione-web.md` |
| App per iPhone (Capacitor), ponte nativo, contesto grafico perso, informativa privacy | `docs/ios.md` |
| Script di prova, regole imparate, idee rimaste aperte | `docs/prove.md` |
| Tutorial, scelte per il pubblico casual (codici A1..L6), storico | `docs/revisione-giudici.md` |

## Roguelite (dalla 2.0.0, leggere prima `docs/roguelite.md`)
Il gioco e' un roguelite: corse di 9-11 tappe mescolate (dalla 3.0.0; i giri non esistono piu'), 3 boss, oggetti, nuclei e sblocchi. `docs/roguelite.md` prevale su TUTTI gli altri file dove si contraddicono (munizioni, armi comprate da Zarko, armature, partenza avanzata, incasso delle monete, seconda possibilita', giri infiniti).

Nomi (25 dicembre 2026): Ferrox=Robigo, Nivalis=Manes, Viridia=Persona, Pyros=Favilla, Umbra=Augura, Vespera=Numen (maschile), sistema Cardo, nave di Zarko Astringuito, boss Divoraferro=Fameterna, Serafino di Cristallo=Candore, Strangoliana=Dilago, Caldera=Deriva. File e docs vecchi usano ancora i nomi di prima.

## Pubblicazione

Il gioco è pubblicato come artifact "Rover Assault":
- slug `15875b9f-0a9e-493f-bc0e-cf74a3d8ed16`
- link https://claude.ai/artifact/3fC4cCctfLUyYaTEaJioZ7

Per aggiornarlo, usa `publish_files` in modalità `patch` con `index.html`, `game.js`, `es.js`, `audio.js` e (se cambiano) `fonts.css`, `three.min.js`, `manifest.json`, `sw.js`, icone. Prendi la `base_version` corrente da `get_artifact`. Non creare un artifact nuovo.

## File

| File | Contenuto |
|---|---|
| `index.html` | Markup e tutto il CSS (HUD, menu, negozio, pausa) |
| `game.js` | Motore completo, racchiuso in un unico blocco `{ 'use strict'; ... }` |
| `fonts.css` | Font inclusi (generato da `tools/fonts/mkfonts.py`): mai richieste a Google Fonts o ad altri siti |
| `es.js` | Spagnolo, generato da `build.py` da `src/es.json` e `src/es_zarko.js`: non modificare a mano |
| `ios-app/` | Progetto iOS, usa i file del gioco dalla radice (`docs/ios.md`) |
| `audio.js` | Espone `window.SND`: Web Audio, musica procedurale ed effetti |
| `src/src_arsenal.js` | Armi aggiunte (dalla 7ª alla 20ª) |
| `src/src_bestiary.js` | Mostri di Viridia, Pyros e Umbra |
| `src/src_arena.js` | Scenografie delle arene, pericoli, boss e varianti dei boss |
| `src/src_merchant.js` | Mercante Zarko |
| `src/src_rogue.js` | Roguelite: oggetti, combinazioni, luoghi, scelte, flusso della corsa |
| `src/src_items.js` | Roguelite, tappa 2: altri 40 oggetti, oggetti attivi, sfida, patto |
| `src/src_base.js` | Roguelite, tappa 3: nuclei, sblocchi, rover e imprese |
| `src/src_forms.js` | Roguelite, tappa 4: famiglie di oggetti e trasformazioni |
| `src/src_path.js` | 3.0.0: percorso a tappe, cambio di zona, passaggi, bivi, zone segrete, 10 zone nuove |
| `src/src_foes.js` | Creature degli inseguimenti (3 mosse uniche ciascuna, 3.4.0), collisione esatta `fz*` |
| `src/src_guard.js` | 3.7.0: guardiani della strada (mini boss): modelli, 3 mosse uniche ciascuno, entrate, crolli |
| `src/src_sign.js` | 3.0.0: attacchi unici dei boss, tetto morbido al danno |
| `src/src_ferrox.js` | 3.2.0: i cinque nemici standard di Ferrox (insetti di rottami) |
| `src/src_nivalis.js` | 3.8.0: i cinque nemici standard di Nivalis (statue risvegliate) |
| `src/src_viridia.js` | 3.9.0: i nove nemici di Viridia (tribu' delle maschere di legno), comprese le creature speciali |
| `src/src_pyros.js` | 3.10.0: gli otto nemici di Pyros (demoni di cenere), comprese le creature speciali |
| `src/src_umbra.js` | 3.11.0: gli otto nemici di Umbra (occhi e anelli), comprese le creature speciali |
| `src/src_dilago.js` | 4.3.0: Dilago, boss di Persona: corpo, mosse, morte |
| `src/src_caldera.js` | 4.6.0: Deriva, boss di Favilla (modello con ossa, costruito a codice, e tutte le sue animazioni) |
| `src/src_relics.js` | 3.6.0: relitti, 5 oggetti che si trovano solo sul loro pianeta, con le loro combinazioni |
| `src/src_style.js` | 3.15.0: sei oggetti che cambiano il modo di giocare (scatto, scia, sfioro, carica, ancora, sangue), regole di patto oscuro e santuario |
| `src/src_story.js` | 4.5.0: animazione d'inizio nell'hangar, finale, chi passa fuori dall'oblo' |
| `src/src_lang.js` | Versione inglese di tutti i dati e delle battute di Zarko (`LGEN`), `applyLang`, `setLang` |

`build.py` copia il contenuto dei file in `src/` dentro `game.js`, tra i marcatori `/*AX_DATA*/ /*AX_CODE*/` (arsenale), `BX` (bestiario), `AR` (arena), `MK` (mercante) `LG` (lingua, vicino alla fine del file) `RG` (roguelite), `RX` (oggetti della tappa 2), `BK` (base, tappa 3) `TF` (trasformazioni, tappa 4), `PI` (relitti), `SY` (stili), `ST` (storia), `PT` (percorso), `FO` (creature) `GU` (guardiani) `SB` (attacchi unici) `FE` (nemici di Ferrox), `NV` `VR` `PY` `UM` (nemici di Nivalis, Viridia, Pyros e Umbra), `CD` (Deriva) e `DL` (Dilago). Ogni file sorgente ha una parte `//@@DATA` e una parte `//@@CODE`.

**Regola:** per modificare una di queste parti si lavora sul file in `src/` e poi si lancia `python3 build.py`. Non modificare `game.js` tra i marcatori, perché verrebbe sovrascritto.

Dopo ogni modifica: `node --check game.js && node --check audio.js`.

## Convenzioni

- **Colori con significato fisso:** ciano per il giocatore, rosso per il pericolo, lilla per le essenze. Mai usare il rosso per cose innocue.
- Materiali: `M`, `MS`, `GL` (luminoso) e `ADDM` (additivo). Primitive: `P(geo, mat, sx, sy, sz, x, y, z, parent)`.
- Il davanti dei nemici è `+z`; il giocatore sta a `z = 0`; i nemici arrivano da `z` negativo.
- Salvataggio in `localStorage`, chiave `cingolo_save_v1`, da non cambiare. Prima di un `location.reload()` con un salvataggio nuovo usare `svLoad`.

## Scelte dell'utente da non annullare (dettagli in `docs/`)
- Niente: velocita' 1,5x (tolta nella 3.14.0), pausa o rallentatore al dito alzato, modalita' o build per i giudici, laboratorio musicale pubblicato, evoluzione rapida (la schermata si vede sempre), collegamento tra versioni dello stesso ruolo nel bestiario.
- Niente: sfera di carica dei nemici, aloni a spigolo (solo luci morbide `SG` o texture), luce dei colpi nemici piu' alta, scenografie dietro il boss, cerchi generici attorno alle armi (solo il blaster Lv.10), aureole verticali sui boss.
- Musica SENZA melodia principale in tutto il gioco: partiture soliste e strumenti cancellati il 25 dicembre 2026, non riscriverli in nessuna forma (controllo: `python3 tools/rev/nolead.py`, prima di ogni rilascio); dalla 3.14.2, sui pianeti e nei boss (non base e Zarko), niente arpeggi o campanelle che cambiano nota: sopra al basso solo accordi interi o una nota ferma (`docs/audio.md`); arena di Umbra senza musica (`VS_MUSIC=false`).
- Boss: ingresso unico e cinematografico, mosse animate e danno uguale a cio' che si vede; Deriva mai drago, demone o corna, Dilago mai animale.
- Riferimenti (Evangelion, Dune, ecc.) solo come atmosfera, mai elementi riconoscibili.
- Battuto il boss asceso la corsa finisce: solo pianeta successivo o hangar, mai continuare o rigiocare da li' (3.14.1).
- Patto oscuro piu' probabile quanto meno ci si fa colpire, santuario celeste quante piu' tappe si ripuliscono senza far passare nemici (3.15.0). Oggetti nuovi: devono cambiare il modo di giocare, non i numeri, e partire da un gesto del giocatore invece che da un timer; possono cambiare i comandi; il prezzo si deve sentire (circa un quarto della vita massima).
- La X non e' mai obbligatoria per uscire; l'ingresso del primo boss della corsa e dell'asceso non si salta; col boss battuto il rover non spara.
- Mai due armi insieme, mai tre oggetti gratuiti o tre armi in armeria tra cui scegliere (massimo due), nessun ritorno di colpo alla strada intera dopo il bivio, nube tra i pianeti senza scritte e non saltabile (3.12.0).
- Livelli scritti sempre `Lv.X`; pubblico casual, un solo pollice, sessioni da 3-5 minuti.

## Trappole tecniche comuni
- Opacita' riservate come marcatori alfa: 0.25 (palette extra del pianeta), 0.75 (chiosco). Non usarle su altri materiali opachi.
- La strada puo' curvare nello shader (`bendW`, `docs/mondi.md`): non toccare `project_vertex`; la logica resta dritta.
- Nomi CSS globali gia' usati: `.go`, `.st`, `.bc`, `.dn`, `.sg`. In JS `HG` e' gia' preso; nello shader finale usare `exp2`, non `exp`.
- Usare `APP.w/APP.h` e `--vh`, mai `innerWidth/innerHeight` e `vh`.
- Ogni testo nuovo in italiano, inglese e spagnolo (`$t`, `LGEN`, `src/es.json`, `src/es_zarko.js`; verifica `node tools/lang/mancano.js` e `__cg.langCheck()`; `docs/interfaccia.md`, Lingue).
- Parti animate salvate nei riferimenti del rig, altrimenti vengono fuse; non usare `mergeLeaves` sui modelli registrati nel batcher.

## Test

- Hook di debug in `window.__cg`. Tra i più utili:
  - `setPl(i)`, `giveAll(L)`, `sel`, `god`, `jump('arena'|'shop')`, `bossNow()`, `bossHp(f)`, `setCyc(n)`;
  - `spawn(t, x, z)`, `dps(id, L, n, sec)`, `freeze(v)`.
- Per i ritocchi numerici basta `node --check`. Fare screenshot (Playwright con Chrome swiftshader) solo per i cambi visivi, e solo sul pianeta interessato.

## Nuova sessione (passaggio di consegne)
- Script di prova: tutti in `tools/` del repo. All'inizio di una sessione nuova copiarli dove li cercano (`/home/claude/tools`) e installare le dipendenze:
  `mkdir -p /home/claude/tools && cp -r tools/* /home/claude/tools/ && cd /home/claude/tools && npm i && pip install playwright --break-system-packages` (Chrome in `/usr/bin/google-chrome`; `h.py` legge three.js da `node_modules`). Le cartelle `/home/claude/dev` (copia dev) e `/home/claude/lab` (laboratorio) vanno ricreate con `mkdir -p`.
- Flusso dopo ogni modifica:
  1. `python3 build.py` (aggiorna anche gli hash in index.html), poi `node --check game.js && node --check audio.js`.
  2. Aggiornare la documentazione: il dettaglio nel file giusto di `docs/`; `CLAUDE.md` solo se cambiano regole, flusso, indice o stato attuale. `CLAUDE.md` deve restare breve (sotto i 15 KB).
  3. Commit e push su `main` e `roguelite` (stesso commit) con le righe finali `Co-Authored-By: Claude ... <noreply@anthropic.com>` e `Claude-Session: <link della sessione>`.
  4. Copia dev, solo per i test (pianeti e bestiario aperti): `bash tools/dev.sh` (fa anche il punto 1), cioe' `sed -e 's/^const DEV_PL=false;/const DEV_PL=true;/' -e 's/^const DEV_BX=false;/const DEV_BX=true;/' game.js > /home/claude/dev/game.js && cp index.html es.js audio.js fonts.css three.min.js manifest.json sw.js *.png /home/claude/dev/`
  5. (Laboratorio musicale: artifact ELIMINATO il 12 dicembre 2026 su richiesta dell'utente, non ripubblicarlo ne' ricrearlo.)
  6. Pubblicare il gioco (`publish_files`, patch, slug `15875b9f-0a9e-493f-bc0e-cf74a3d8ed16`): `index.html`, `game.js`, `es.js`, `audio.js` DAL REPO, senza flag `DEV_*` (dalla 2.0.0). `base_version` sempre da `get_artifact`.
  7. Breve resoconto in italiano.
- Gli script citati come `/home/claude/rev/...` stanno in `tools/rev/`: `mkdir -p /home/claude/rev && cp tools/rev/*.py tools/rev/*.sh /home/claude/rev/`. Lanciarli con `REPO=/home/claude/dev` (copia dev).
- STATO AL 26 DICEMBRE 2026: versione 4.7.0 (spagnolo, avvio sempre in inglese; 4.6.1 impatti dei boss allineati ai segnali; 4.6.0 Deriva rifatto; 4.5.0 inizio nell'hangar, finale nello spazio, oblo' vivo; 4.4.0 rover nella bocca di Fameterna; 4.3.0 Dilago rifatto; 4.2.0 Candore rifatto; nomi nuovi, boss = rover caduti, rover caduto delle corse perse, link al portfolio; la 4.0.0 con la corsa unica e' stata tolta e sta nel ramo `corsa-unica`; 3.17.0 storia nuova in tutti i testi, inizio e finale, Umbra lilla con fontane di luce al posto del mare rosso e delle croci verdi; 3.16.0 i 17 oggetti a tempo ora partono da un gesto, `GS` in `src_style.js`; 3.15.0 sei oggetti che cambiano il modo di giocare, patto oscuro a chi si fa colpire poco, santuario a chi ripulisce le tappe) su `main` e nell'artifact. Dettagli in `docs/roguelite.md`. Limite noto: l'Acido (lime) si legge poco sul verde di Viridia; il Fulmine si vede meno su Nivalis che sui pianeti scuri.
- Regole dell'utente sempre valide: niente testi grandi al centro dello schermo; alzare `VERSION` a ogni rilascio; resoconto finale breve in italiano con uno screenshot dei cambi visivi.
- Dalla 3.0.0: nessuna scelta dopo Zarko; indizi al posto degli avvisi sulla tappa dopo; niente x2 tenendo premuto nell'evoluzione (doppio tocco).
