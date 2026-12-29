# Mappa del codice

## File principali

| File | Responsabilità |
|---|---|
| [index.html](../index.html) | Interfaccia, CSS, HUD e menu |
| [game.js](../game.js) | Motore, ciclo, rendering, input e sezioni generate |
| [build.py](../build.py) | Inserimento dei moduli, generazione dello spagnolo e aggiornamento della cache |
| [audio.js](../audio.js) | Regia di musica ed effetti, `window.SND`. Generato da `tools/audio/audio.src.js` ([audio](audio.md)) |
| [suoni/](../suoni) | Musica ed effetti in pacchetti mp3, generati da `tools/audio/`, con le licenze dei campioni |
| [fonts.css](../fonts.css) | Font locali generati da `tools/fonts/mkfonts.py` |
| [src/es.json](../src/es.json) e [src/es_zarko.js](../src/es_zarko.js) | Sorgenti di `es.js` |

## Moduli di game.js

La tabella segue l'elenco di `build.py`. I moduli separano `//@@DATA` e `//@@CODE`. Per esempio `AX` corrisponde a `/*AX_DATA*/` e `/*AX_CODE*/`. Cercare il marcatore nel motore prima di scegliere dove intervenire. Per i nomi precedenti dei pianeti consultare [Storia](storia.md#sistema-cardo).

| Sorgente | Blocco | Funzione |
|---|---|---|
| [src/src_arena.js](../src/src_arena.js) | `AR` | Scenografie delle arene, pericoli, boss e varianti dei boss |
| [src/src_arsenal.js](../src/src_arsenal.js) | `AX` | Arsenale, proiettili ed effetti di stato |
| [src/src_base.js](../src/src_base.js) | `BK` | Nuclei, sblocchi, traguardi e rover caduto |
| [src/src_bestiary.js](../src/src_bestiary.js) | `BX` | Comportamenti del bestiario |
| [src/src_caldera.js](../src/src_caldera.js) | `CD` | Deriva, boss di Favilla |
| [src/src_candore.js](../src/src_candore.js) | `CN` | Candore, boss di Manes |
| [src/src_casino.js](../src/src_casino.js) | `CS` | Casinò di Zarko, polvere di stelle, premi |
| [src/src_depart.js](../src/src_depart.js) | `DP` | Razzi |
| [src/src_dilago.js](../src/src_dilago.js) | `DL` | Dilago, boss di Persona |
| [src/src_edge.js](../src/src_edge.js) | `ED` | Luoghi e scene ai bordi |
| [src/src_fame.js](../src/src_fame.js) | `FM` | Modelli di Fameterna, della Marea di pietra e delle ammoniti |
| [src/src_feel.js](../src/src_feel.js) | `FL` | Impatto dei colpi e bivi di evoluzione |
| [src/src_ferrox.js](../src/src_ferrox.js) | `FE` | Nemici di Robigo |
| [src/src_foes.js](../src/src_foes.js) | `FO` | Creature degli inseguimenti, collisione esatta `fz*` |
| [src/src_forms.js](../src/src_forms.js) | `TF` | Famiglie e trasformazioni |
| [src/src_full.js](../src/src_full.js) | `FR` | Passaggi fra pianeti, difficoltà e fine corsa |
| [src/src_goal.js](../src/src_goal.js) | `CP` | Base, trofei e completamento |
| [src/src_guard.js](../src/src_guard.js) | `GU` | Guardiani della strada (mini boss) |
| [src/src_guns.js](../src/src_guns.js) | `GN` | Armi rifatte, effetti di sparo, Gelo |
| [src/src_icons.js](../src/src_icons.js) | `IC` | Indici delle icone generati da tools/icone.py |
| [src/src_items.js](../src/src_items.js) | `RX` | Oggetti passivi e attivi, sfida e patto |
| [src/src_itemod.js](../src/src_itemod.js) | `IT` | Modelli 3D degli oggetti (attrezzi `itKit`, elenco `ITM`) |
| [src/src_lang.js](../src/src_lang.js) | `LG` | Versione inglese di dati e battute di Zarko (`LGEN`), `applyLang`, `setLang` |
| [src/src_merchant.js](../src/src_merchant.js) | `MK` | Bancone e trattativa |
| [src/src_models.js](../src/src_models.js) | `MD` | Modelli delle armi |
| [src/src_nivalis.js](../src/src_nivalis.js) | `NV` | Nemici di Manes |
| [src/src_numen.js](../src/src_numen.js) | `NM` | Numen, boss finale |
| [src/src_path.js](../src/src_path.js) | `PT` | Percorso a tappe, cambio di zona, passaggi, bivi, zone segrete |
| [src/src_planets.js](../src/src_planets.js) | `PN` | Modelli e superfici dei pianeti |
| [src/src_pyros.js](../src/src_pyros.js) | `PY` | Nemici di Favilla |
| [src/src_read.js](../src/src_read.js) | `RD` | Segnali a terra, stati e messaggi |
| [src/src_relics.js](../src/src_relics.js) | `PI` | Relitti: 5 oggetti per pianeta e combinazioni |
| [src/src_rogue.js](../src/src_rogue.js) | `RG` | Roguelite: oggetti, combinazioni, luoghi, scelte, flusso della corsa |
| [src/src_rover.js](../src/src_rover.js) | `RB` | Montaggio e animazioni del rover |
| [src/src_rover_m.js](../src/src_rover_m.js) | `RM` | Geometrie dei rover generate da Blender |
| [src/src_rust.js](../src/src_rust.js) | `RU` | Ruggine, piastre di scudo ed evoluzione |
| [src/src_shots.js](../src/src_shots.js) | `VX` | Colpi a retino, morte dei nemici a retino |
| [src/src_sign.js](../src/src_sign.js) | `SB` | Attacchi unici e limite al danno dei boss |
| [src/src_sky.js](../src/src_sky.js) | `SK` | Cieli e corpi celesti |
| [src/src_storm.js](../src/src_storm.js) | `TM` | Tempesta |
| [src/src_story.js](../src/src_story.js) | `ST` | Inizio, oblò e finale |
| [src/src_style.js](../src/src_style.js) | `SY` | Stili, gesti, patto e santuario |
| [src/src_umbra.js](../src/src_umbra.js) | `UM` | Nemici di Augura |
| [src/src_viridia.js](../src/src_viridia.js) | `VR` | Nemici di Persona |
| [src/src_worlds.js](../src/src_worlds.js) | `WM` | Modelli dei paesaggi |
| [src/src_zmod.js](../src/src_zmod.js) | `ZR` | Modello 3D di Zarko |

## Orientamento

- Il motore è racchiuso in un blocco con `'use strict'`. Seguire `startRun`, `update` e le fasi `run`, `toArena`, `arena`, `exit`. Per distinguere la logica di gioco dalle vecchie funzioni inattive vedere [Roguelite](roguelite.md).
- Il giocatore sta a z = 0. I nemici avanzano da z negativo con il davanti rivolto verso +z. Tenere separata la curvatura visiva della [strada](mondi.md#bivi).
- Le classi globali CSS `.go`, `.st`, `.bc`, `.dn`, `.sg` e il nome JavaScript `HG` sono già occupati.
- Flag di prova presenti in `game.js`: `DEV_GOLD`, `DEV_KIT`, `DEV_MAX`, `DEV_CYC`, `DEV_PL`, `DEV_BX`. I primi nomi risalgono a meccaniche precedenti. Per distinguere copie di prova, repository e artifact seguire [la guida](../CLAUDE.md#modifiche-e-verifiche).
- Codice mai usato: nella 7.8.1 una passata sull'albero sintattico ha tolto funzioni, costanti e variabili senza riferimenti né effetti, correggendo i sorgenti in `src/`. Restano le migrazioni dei salvataggi, gli strumenti e i modelli scritti a mano dei vecchi bordi. Strumento: `node tools/pota.js "$PWD" game.js` (elenca), con `--apply` corregge.
