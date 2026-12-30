# Grafica e risoluzione

## Colori e materiali

Ciano per il giocatore, rosso per il pericolo e lilla per le essenze. Il rosso a terra indica solo dove arriverà il danno. Per segnali, bagliori morbidi e intensità dei proiettili vedere [Nemici](nemici.md#preavvisi-e-luci).

| Marcatore alfa | Uso riservato |
|---|---|
| 0,15 | Nemico che si disfa a retino: niente contorno nero attorno ai fori |
| 0,25 | Tavolozza extra del pianeta |
| 0,65 | Tavolozza calda fissa come 0,75, senza contorno nero: nemico che si sbriciola in ruggine |
| 0,35 | Carne di Dilago |
| 0,75 | Chiosco di Zarko |

Evitare questi valori sugli altri materiali opachi. Usare `M`, `MS`, `GL` e `ADDM`. La primitiva è `P(geo, mat, sx, sy, sz, x, y, z, parent)`. Nello shader finale usare `exp2` perché `exp` è già un nome di variabile.

## Colpi e dissolvenza (VX)

- `VX` (`src/src_shots.js`) disegna i colpi delle armi e gli effetti degli oggetti **dopo la tavolozza**, sull'immagine finita: colori puliti e nessun contorno nero dei nemici che li taglia. La profondità della scena (`PP.rt.depthTexture`) li copre dove serve. Due draw call: quadri istanziati (`VX.add`, forme 1-23) e nastri (`VX.rib`). Se non c'è niente da disegnare non costa nulla.
- Alfa premoltiplicata: la stessa mesh fa corpi pieni e luce. Il retino è un Bayer 4x4 agganciato allo schermo, celle `dc` di 2 pixel (1 a bassa risoluzione). `dk` regola quanto pesa sulla sfumatura: 0 liscio, 1 solo pixel pieni.
- Colori in `RAMP`: anima, chiaro, corpo, bordo. Una rampa nuova allunga anche `R[64]` negli shader. Ogni modo di dissolversi ha rampa e arma in `GHR` e `GHW`, forma in `RTE`, colori in `dsR`. Il rosso resta ai pericoli.
- Dissolvenza dei nemici: stato in `userData.ds` della radice, letto da `btSync`, passato con l'attributo `iDa` e disegnato da `RTE`/`RTO` nei materiali del raggruppatore. Nei nemici vivi lo stesso numero porta insieme il colpo appena preso e lo stato di Gelo o Ruggine (`vxSt`: tipo e altezza). `iDa` si manda solo quando cambia, anche per azzerare il posto di un nemico appena dissolto: senza, un nemico vivo resta senza corpo.
- Modi 1-12 per i nemici, 11 anche per Candore, 13-16 per i boss (sabbia, gelatina, veli, perla). I boss non passano dal raggruppatore: `dsBoss(g)` prepara i loro materiali alla costruzione e tutti leggono una sola uniform, `DSU`. `bsDs(m,modo,u,x,y,z,raggio,dt)` la muove, `bsDs(m)` la azzera.
- Le ombre dei nemici raggruppati si dissolvono con il corpo (`btDepth`, `customDepthMaterial`). Per questo `three.min.js` contiene `MeshDepthMaterial`.
- **Scoppi senza effetto fumetto (richiesta dell'utente, 8.19.0).** Esplosioni, impatti, vampate, anelli e sbuffi sono solo pixel pieni o vuoti del retino (`di` nello shader): si diradano, non hanno mai un bordo più scuro, una stella a punte o una nuvola disegnata. Forma 2 = vampata tonda (con `p1` fino a 4,5 = croce di luce), 3 = anello, 25 = nuvola di materia. Il colore della nuvola dipende dal calore, uguale su tutta la nuvola, così due nuvole vicine si fondono. La forma 4, col contorno, resta solo al getto del Lanciafiamme. I colpi in volo tengono il bordo scuro, serve a leggerli sulla neve.
- In gioco anche `fx.smoke` è a retino; prima erano palline piene col contorno nero. Fuori dalla corsa restano quelle.
- **Mai una sagoma bianca.** Chi muore si vede ancora sotto il retino nei primi istanti (`RTE`). Un boss colpito si accende solo attorno al punto colpito, nel colore dell'arma (`vxHitBoss`: `DSU` e `ds` con resto 2..3).
- **Esplosioni (8.12.0).** `explode()` disegna con `vxBurst`: bagliore, vampata, nuvole, pezzetti e anello a terra color polvere (arancio e rosso a terra restano dei pericoli). La materia sta in `VXM` (`o.m`: `fuoco`, `lava`, `sabbia`, `cenere`, `acido`, `gelatina`, `ombra`); senza `o.m` la sceglie il colore. Per strada, vicino al rover, le nuvole durano meno. In gioco anche `fx.flash`, `fx.fire` e, contro un boss, `fx.ring` passano da `vo`. Le sfere di fuoco non esistono più.
- `put` trattiene il modello del nemico ucciso finché si disfa (`vxGhost`). Se serve un modello e il magazzino è vuoto, `get` chiude prima la dissolvenza più vecchia (`vxSteal`), senza costruirne altri. Pulizia in `vxClear`.
- RIDUCI LAMPI toglie il lampo bianco della morte e attenua i bagliori. EFFETTI RIDOTTI dimezza pixel e scintille. Gli shader si compilano al caricamento (`VX.warm`).

## Libreria e tavolozza

La versione del gioco usa three.js r188, retinatura e 64 colori.

- `three.min.js` si costruisce con `bash tools/three/build.sh` (esbuild): dentro ci sono SOLO le classi `THREE.X` nominate in `game.js` e `src/`. Usando una classe nuova va rilanciato, altrimenti `THREE.X is not a constructor`. 195 KB compressi (la 128 ne pesava 149). Serve WebGL2 (iOS 15 o successivo).
- `tools/three/entry.js` tiene la resa delle luci della 128: `ColorManagement` spento, luci moltiplicate per PI, attenuazione che arriva a zero alla portata, decadimento predefinito 1 per `PointLight` e `SpotLight`, niente riflesso della luce ambiente, opacità dei materiali opachi conservata (marcatori 0.25, 0.35, 0.75; lo 0.15 lo scrive lo shader). Nomi cambiati negli shader: `opaque_fragment`, `geometryNormal`, `geometryViewDir`, `vColor` è un vec4 (usare `vColor.rgb`), chiave `distance` in `ShaderLib`.
- TAVOLOZZA: i 16 colori di ogni pianeta (`PLANETS[i].pal`) restano; `pal64` ne aggiunge 48: `PALF` (giallo fulmine, ciano, lilla, rossi: uguali su tutti i pianeti) più gradini, ombre e luci delle tinte vicine, in OKLab. `palLut` prepara una tabella 32x32x32 (texture 3D, tenuta in memoria): un accesso per pixel invece di 16 confronti. Un colore da garantire ovunque va in `PALF`.
- RISOLUZIONE: larghezza disegnata circa 590 pixel (prima 300), 400 con l'opzione 30 FPS (`VIEW.nitida.w`, `wE`). `ppAuto`: sotto i 48 fotogrammi per circa 4,5 s i pixel salgono di un gradino (`PP.kx`, al massimo due); se non serve a niente torna indietro. Bagliore sempre largo circa 160 punti: stesso alone e stesso costo. Punti a grandezza fissa (stelle) scalati da `uBd[2].x`. Bestiario 400x300.
- Retinatura `spread` .032 invariata: con gradini di colore più vicini si vede molto meno.

Per simulare la densità del telefono usare `DPR=3`. `window.__pk` forza un gradino di risoluzione. Le prove simulate non misurano il comportamento termico di un telefono.
