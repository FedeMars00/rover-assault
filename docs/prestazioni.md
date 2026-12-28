# Prestazioni, batteria e batcher

Dettaglio di `CLAUDE.md` (regole e indice stanno li'). Le sezioni citate per nome possono stare in un altro file di `docs/`.

## Prestazioni e batteria
- **Quando misurare (28 dicembre 2026).** Confrontare le prestazioni prima e dopo ogni modifica a grafica, effetti, animazioni, audio o logica di gioco. Usare la stessa scena e le stesse impostazioni. Vale anche per i ritocchi numerici che incidono su questi aspetti.
- Per modifiche puramente testuali o documentali si saltano solo le misure di prestazione. Restano sempre i controlli di correttezza pertinenti, comprese le verifiche delle traduzioni quando cambiano i testi del gioco.
- `mergeLeaves/optModel`: unisce le mesh foglia sorelle con lo stesso materiale (o, con `vc`, stesso tipo di superficie tramite colori per vertice: solo decorazioni statiche come sfondo e chiosco). Restano separate le parti citate in qualunque `userData`/riferimento (rig), quelle con userData proprio, nascoste, specchiate o istanziate. Applicato a rover (`refSet(R)`), nemici/specie/boss (`buildEnemy` avvolto), sfondo, chiosco, arma montata (`ignLv`). `pruneShadows`: i pezzi piccoli non proiettano ombra. Verifica: `__cg.mergeTest()` (stessi triangoli e stesso ingombro).
- REGOLA: una parte animata singolarmente deve essere salvata in un riferimento del rig (`r.*`, `userData.*`), altrimenti puo' venire fusa.
- Cingoli: tacchetti in `InstancedMesh` (`makeTread`). Monete: segnaposto `Object3D` + `COINI` (2 mesh istanziate). Lampi/anelli senza genitore: `IFX` istanziati (additivi, opacita' nel colore).
- Pool: gli oggetti inattivi escono dalla scena (`put`) e rientrano con `get`.
- `FPSCAP`: menu/mercante/fine 30 fps, pausa 20, gioco 60 (30 con opzione "BATTERIA RISPARMIO", `SV.eco`, con due sotto-passi di fisica). HUD: `hs()` scrive nel DOM solo se il valore cambia. Anteprime pianeti: solo schede visibili, non selezionate a meta' frequenza.
- Misure: `__cg.perf()`, `__cg.perfTop()`, `__cg.perfRover()`.

## Batcher (seconda passata di ottimizzazione)
- `btReg(root)`: le mesh restano nella scena (logica, rig, visibilita' invariate) ma su `layer 31`; `btSync()` (nel loop, dopo `scene.updateMatrixWorld()`; `scene.autoUpdate=false`) copia matrice mondo, colore ed emissivo (x intensita') del materiale originale in `InstancedMesh` condivise per (geometria, classe di superficie). Classi: Standard opaco (`S`, emissivo per istanza via `iEm`), Basic opaco (`B`), Basic additivo senza depthWrite (`A`, opacita' moltiplicata nel colore). Restano normali: texture, colori per vertice, trasparenze non additive, parti specchiate (determinante <= 0), altri tipi di materiale.
- Registrati: rover (+ arma montata), nemici/boss/colpi (tutto cio' che passa da `get`), sfondo (`btUnreg` al cambio zona), chiosco, varco, muri e pilastri d'arena, efx additivi. NON fondere (`mergeLeaves`) i modelli registrati: le geometrie condivise sono cio' che li raggruppa.
- Nuovi modelli: costruirli con le primitive `GEO` e i materiali `M/MS/GL/ADDM`, poi `btReg`. Le parti che cambiano colore/emissivo/opacita' funzionano da sole (letti ogni fotogramma).
- 3.2.0: i colori per vertice passano dal batcher se il materiale ha `userData.vcb=1` (classe a parte, chiave `|V|`): una parte intera a piu' colori = un solo pezzo. E' il modo consigliato per i nemici nuovi (vedi `src/src_ferrox.js`). Misura su Ferrox con 22 nemici insieme: 342 istanze da aggiornare invece di 654, triangoli dei nemici -11%, draw call 162 invece di 123 (caso estremo; con un solo tipo a schermo sono come prima).
- Verifica visiva numerica: `__cg.btCompare()` disegna con e senza batcher e conta i pixel diversi (atteso ~0). Draw call: menu ~60, corsa ~90-160, arena ~110, mercante ~85.
- Anteprime pianeti: OffscreenCanvas + `transferToImageBitmap` verso contesti `bitmaprenderer` (niente copie GPU->CPU), con ripiego su canvas 2D.
- Caricamento: preload di three.js/game.js/audio.js, preconnect, font Google non bloccanti.
