# Prestazioni, batteria e rendering

## Prestazioni e batteria

- **Quando misurare (28 dicembre 2026).** Confrontare le prestazioni prima e dopo ogni modifica a grafica, effetti, animazioni, audio o logica di gioco. Usare la stessa scena e le stesse impostazioni. Vale anche per i ritocchi numerici che incidono su questi aspetti.
- Per modifiche puramente testuali o documentali si saltano solo le misure di prestazione. Restano sempre i controlli di correttezza pertinenti, comprese le verifiche delle traduzioni quando cambiano i testi del gioco.
- Evitare allocazioni nel ciclo di ciascun fotogramma, riutilizzare vettori e colori, saltare il lavoro su oggetti invisibili. Limitare ombre, luci e passaggi di post-elaborazione. Creare le texture una volta e compilare gli shader una volta. Costruire i modelli su richiesta o riusarli dal pool.
- Fondere le parti statiche e usare `InstancedMesh` per le ripetizioni.
- `mergeLeaves/optModel`: unisce le mesh foglia sorelle con lo stesso materiale (o, con `vc`, stesso tipo di superficie tramite colori per vertice: solo decorazioni statiche come sfondo e chiosco). Restano separate le parti citate in qualunque `userData`/riferimento (rig), quelle con userData proprio, nascoste, specchiate o istanziate. Applicato a rover (`refSet(R)`), nemici/specie/boss (`buildEnemy` avvolto), sfondo, chiosco, arma montata (`ignLv`). `pruneShadows`: i pezzi piccoli non proiettano ombra. Verifica: `__cg.mergeTest()` (stessi triangoli e stesso ingombro).
- REGOLA: una parte animata singolarmente deve essere salvata in un riferimento del rig (`r.*`, `userData.*`), altrimenti può venire fusa.
- Pool: gli oggetti inattivi escono dalla scena (`put`) e rientrano con `get`.
- `FPSCAP`: menu/mercante/fine 30 fps, pausa 20, gioco 60 (30 con opzione "BATTERIA RISPARMIO", `SV.eco`, con due sotto-passi di fisica). HUD: `hs()` scrive nel DOM solo se il valore cambia. Anteprime pianeti: solo schede visibili, non selezionate a metà frequenza.
- Misure: `__cg.perf()`, `__cg.perfTop()`, `__cg.perfRover()`.

## Batcher (seconda passata di ottimizzazione)

- `btReg(root)`: le mesh restano nella scena (logica, rig, visibilità invariate) ma su `layer 31`; `btSync()` (nel loop, dopo `scene.updateMatrixWorld()`; `scene.autoUpdate=false`) copia matrice mondo, colore ed emissivo (x intensità) del materiale originale in `InstancedMesh` condivise per (geometria, classe di superficie). Classi: Standard opaco (`S`, emissivo per istanza via `iEm`), Basic opaco (`B`), Basic additivo senza depthWrite (`A`, opacità moltiplicata nel colore). Restano normali: texture, colori per vertice, trasparenze non additive, parti specchiate (determinante <= 0), altri tipi di materiale.
- Registrati: rover (+ arma montata), nemici/boss/colpi (tutto ciò che passa da `get`), sfondo (`btUnreg` al cambio zona), chiosco, varco, muri e pilastri d'arena, efx additivi. NON fondere (`mergeLeaves`) i modelli registrati: le geometrie condivise sono ciò che li raggruppa.
- Nuovi modelli: costruirli con le primitive `GEO` e i materiali `M/MS/GL/ADDM`, poi `btReg`. Le parti che cambiano colore/emissivo/opacità funzionano da sole (letti ogni fotogramma).
- 3.2.0: i colori per vertice passano dal batcher se il materiale ha `userData.vcb=1` (classe a parte, chiave `|V|`): una parte intera a più colori = un solo pezzo. È il modo consigliato per i nemici nuovi (vedi `src/src_ferrox.js`). Misura su Robigo con 22 nemici insieme: 342 istanze da aggiornare invece di 654, triangoli dei nemici -11%, draw call 162 invece di 123 (caso estremo; con un solo tipo a schermo sono come prima).
- Verifica visiva numerica: `__cg.btCompare()` disegna con e senza batcher e conta i pixel diversi (atteso ~0). Ripetere le misure sulla scena modificata. I conteggi delle vecchie versioni non sono obiettivi di prestazione.

## Caricamento

Font locali e risorse del repository, senza richieste a Google Fonts. Non introdurre dipendenze esterne pesanti. Per la cache vedere [GitHub Pages](pubblicazione-web.md).
