# Grafica e risoluzione

## Colori e materiali

Ciano per il giocatore, rosso per il pericolo e lilla per le essenze. Il rosso a terra indica solo dove arriverà il danno. Per segnali, bagliori morbidi e intensità dei proiettili vedere [Nemici](nemici.md#preavvisi-e-luci).

| Marcatore alfa | Uso riservato |
|---|---|
| 0,25 | Tavolozza extra del pianeta |
| 0,35 | Carne di Dilago |
| 0,75 | Chiosco di Zarko |

Evitare questi valori sugli altri materiali opachi. Usare `M`, `MS`, `GL` e `ADDM`. La primitiva è `P(geo, mat, sx, sy, sz, x, y, z, parent)`. Nello shader finale usare `exp2` perché `exp` è già un nome di variabile.

## Libreria e tavolozza

La versione del gioco usa three.js r188, retinatura e 64 colori.

- `three.min.js` si costruisce con `bash tools/three/build.sh` (esbuild): dentro ci sono SOLO le classi `THREE.X` nominate in `game.js` e `src/`. Usando una classe nuova va rilanciato, altrimenti `THREE.X is not a constructor`. 195 KB compressi (la 128 ne pesava 149). Serve WebGL2 (iOS 15 o successivo).
- `tools/three/entry.js` tiene la resa delle luci della 128: `ColorManagement` spento, luci moltiplicate per PI, attenuazione che arriva a zero alla portata, decadimento predefinito 1 per `PointLight` e `SpotLight`, niente riflesso della luce ambiente, opacità dei materiali opachi conservata (marcatori 0.25, 0.35, 0.75). Nomi cambiati negli shader: `opaque_fragment`, `geometryNormal`, `geometryViewDir`, `vColor` è un vec4 (usare `vColor.rgb`), chiave `distance` in `ShaderLib`.
- TAVOLOZZA: i 16 colori di ogni pianeta (`PLANETS[i].pal`) restano; `pal64` ne aggiunge 48: `PALF` (giallo fulmine, ciano, lilla, rossi: uguali su tutti i pianeti) più gradini, ombre e luci delle tinte vicine, in OKLab. `palLut` prepara una tabella 32x32x32 (texture 3D, tenuta in memoria): un accesso per pixel invece di 16 confronti. Un colore da garantire ovunque va in `PALF`.
- RISOLUZIONE: larghezza disegnata circa 590 pixel (prima 300), 400 con l'opzione 30 FPS (`VIEW.nitida.w`, `wE`). `ppAuto`: sotto i 48 fotogrammi per circa 4,5 s i pixel salgono di un gradino (`PP.kx`, al massimo due); se non serve a niente torna indietro. Bagliore sempre largo circa 160 punti: stesso alone e stesso costo. Punti a grandezza fissa (stelle) scalati da `uBd[2].x`. Bestiario 400x300.
- Retinatura `spread` .032 invariata: con gradini di colore più vicini si vede molto meno.

Per simulare la densità del telefono usare `DPR=3`. `window.__pk` forza un gradino di risoluzione. Le prove simulate non misurano il comportamento termico di un telefono.
