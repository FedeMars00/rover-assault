# REGOLA PERMANENTE: OTTIMIZZAZIONE (batteria, fluidita', caricamenti)
Ogni modifica o aggiunta, d'ora in poi, deve tenere conto del consumo di batteria, della velocita' di caricamento e della fluidita' sui telefoni:
- niente mesh separate inutili: parti statiche fuse (`optModel`/`mergeLeaves`), elementi ripetuti in `InstancedMesh`; ogni parte animata salvata nei riferimenti del rig;
- niente allocazioni nei cicli per fotogramma (riusare vettori/colori), niente scritture DOM se il valore non cambia (`hs()`), niente lavoro per oggetti invisibili o fuori scena;
- ombre solo sulle parti che si vedono, luci e passaggi di post-effetto solo se servono, texture piccole e create una volta;
- rispettare `FPSCAP`/`SV.eco`; misurare con `__cg.perf()`/`__cg.perfTop()` prima e dopo, verificare con `__cg.mergeTest()`;
- tempi di caricamento: niente risorse esterne pesanti, costruzione dei modelli pigra o in pool, shader compilati una volta.

# Rover Assault: guida al progetto per Claude

Gioco web mobile in three.js r128 (caricato da cdnjs), stile low-poly con retinatura. Interfaccia e testi in italiano e inglese (opzione LINGUA, vedi "Lingue").
Rispondere all'utente in italiano, in modo conciso. Prima di testare, leggere solo i file necessari.

## Pubblicazione

Il gioco è pubblicato come artifact "Rover Assault":
- slug `15875b9f-0a9e-493f-bc0e-cf74a3d8ed16`
- link https://claude.ai/artifact/3fC4cCctfLUyYaTEaJioZ7

Per aggiornarlo, usa `publish_files` in modalità `patch` con `index.html`, `game.js` e `audio.js`. Prendi la `base_version` corrente da `get_artifact`. Non creare un artifact nuovo.

## File

| File | Contenuto |
|---|---|
| `index.html` | Markup e tutto il CSS (HUD, menu, negozio, pausa) |
| `game.js` | Motore completo, racchiuso in un unico blocco `{ 'use strict'; ... }` |
| `audio.js` | Espone `window.SND`: Web Audio, musica procedurale ed effetti |
| `src/src_arsenal.js` | Armi aggiunte (dalla 7ª alla 20ª) |
| `src/src_bestiary.js` | Mostri di Viridia, Pyros e Umbra |
| `src/src_arena.js` | Scenografie delle arene, pericoli, boss e varianti dei boss |
| `src/src_merchant.js` | Mercante Zarko |
| `src/src_lang.js` | Versione inglese di tutti i dati e delle battute di Zarko (`LGEN`), `applyLang`, `setLang` |

`build.py` copia il contenuto dei file in `src/` dentro `game.js`, tra i marcatori `/*AX_DATA*/ /*AX_CODE*/` (arsenale), `BX` (bestiario), `AR` (arena), `MK` (mercante) e `LG` (lingua, vicino alla fine del file). Ogni file sorgente ha una parte `//@@DATA` e una parte `//@@CODE`.

**Regola:** per modificare una di queste parti si lavora sul file in `src/` e poi si lancia `python3 build.py`. Non modificare `game.js` tra i marcatori, perché verrebbe sovrascritto.

Dopo ogni modifica: `node --check game.js && node --check audio.js`.

## Dove trovare le cose

Per orientarsi basta cercare questi nomi con grep.

**In `game.js`:**
- Dati: `PLANETS` (hp, dmg, coin, cost e pal per pianeta), `WEAPONS`, `ARMORS`, `GADGETS`, `ENEMY`, `EVOTXT`, `ICON`.
- Flusso di gioco: `update()` con le fasi `run`, `toArena`, `arena`, `exit`. Le funzioni principali sono `pattern()` (ondate della corsa), `arenaWave()`, `spawnE`, `updEntities`, `fire()`, `hitE`, `killE`, `hurt`, `openShop`, `renderShop`, `renderMenu`, `hud()`.
- Grafica: `buildEnemy`, `weaponModel`, `mountWeapon`, `buildShop`, `rigLizard`, `walls`, `wallP`, `rigWalls`, `camGoal`. La pipeline di post-processing è `PP` (retinatura Bayer e palette a 16 colori).
- Anteprime dei pianeti nel menu: `PVW`, `pvBuild`, `pvCard`. Rotazione del rover in home: `ROT`, `menuRot`.

- Specie per pianeta: `SPEC`, `SPX` (pianeta → ruolo → specie), `spDef`, `buildSpecies`, `spOf`. I ruoli di gioco restano `scarabeo`, `sciame`, `corazzato`, `torretta`, `bombarda`; `e.sp` è la specie, `e.pk` la chiave del pool, `e.bid` l'id del bestiario.
- Bestiario in home: `BXI` (schede di creature speciali e boss), `PLORE` (lore dei pianeti), `bxList`, `bxInfo`, `bxSeen`, `bxKill`, `renderBX`, `bxOpen`, anteprima 3D `BXV`/`bxvShow`/`bxvDraw`. Progressi in `SV.bx` (`{id:{k}}`), soglie in `info.k`.
- Munizioni: il campo `cond` delle armi è la scorta di munizioni in % (non più usura). `wearW` la consuma, a zero l'arma non spara (`broken`, `breakWeapon` torna al blaster). Anche il blaster si scarica (`wear` .05 a colpo, x.7 con la doppia canna) e si ricarica da Zarko come le altre. Al mercante la scheda MUNIZIONI ricarica (`renderRep`, `repCost`, `repairW`). Arma scarica in corsa: `breakWeapon` passa a `wBackup()` (blaster se ha colpi, altrimenti la piu' carica, mai il drone); se e' tutto scarico niente colpi, fumo a vuoto e avviso ogni 6 s (`dryT`), le casse rare ricaricano. `startRun`: se tutto e' scarico, riserva d'emergenza del blaster al 25% (una partita non parte mai senza colpi).
- Drone: si lancia a comando (`toggleDrone`): ogni lancio costa `DRONE_COST` (25%) di munizioni e i droni volano per `droneDur(L)` secondi (14 s al livello 1, +2 s a livello, 32 s al 10), poi rientrano (`droneTick`, indicatore `#drT`). Non sostituisce l'arma; guadagna esperienza a ogni colpo a segno (`hitE`). Blaster: due canne alternate dal 5 (`R.bside`, `userData.barrels`), critici al 15% con danno doppio al 10.
- Rover: dettagli di carattere e segni distintivi per armatura in `R.sig` (visibili solo con l'armatura indossata, gestiti in `applyLook`); battito del visore in `rigRobot`.
- Modelli delle armi: `WDES` (base di ogni arma + trasformazioni ai livelli dei poteri), `wKit` (dettagli comuni per livello posizionati sui punti di aggancio restituiti da ogni arma: `B` gruppo canna verso -z, `bz`, `br`, `top`, `w`, `h`, `z0`/`z1`, `cy`, `ox`, `skip`), `wFill`/`WFB` (pezzo di riserva se un livello non aggiunge nulla). Ogni pezzo nuovo va marcato con il suo livello in `P(...,lv)`.
- Musica (`audio.js`): ogni tema è una partitura di 32 battute (intro, A, B, ripresa, ponte; `SECB`) scritta con `CH` (accordi per sigla, es. `Dm7/16`), `MEL` (melodie per nome di nota con durata in step, es. `A4/2 D5/3`) e `cn`/`chT` (note dell'accordo). `play(a,b,s,at,sp,X,soft)`: `X` = arena, `soft` = menu. Umbra è in 12/8 (`div:3`, `spb:12`).
- Sviluppo: `DEV_GOLD` (50.000 monete) e `DEV_KIT` (200.000 monete + tutte le armi al livello 5), in cima a game.js, una sola volta per dispositivo; `DEV_MAX` (tutte le armature Lv.3 e tutte le armi Lv.10 con munizioni piene, flag `SV.devMax`); `DEV_CYC` (su ogni pianeta la corsa parte dal giro `DEV_CYC+1`; 4 = giro 5, boss dell'Ascesa); `DEV_PL` (tutti i pianeti sbloccati); `DEV_AMMO` (munizioni piene per tutte le armi possedute a ogni `startRun`); vanno disattivati (`DEV_GOLD=0`, `DEV_KIT=false`, `DEV_MAX=false`, `DEV_CYC=0`, `DEV_PL=false`, `DEV_AMMO=false`) prima del rilascio. Nell'artifact (versione dev) sono attivi `DEV_GOLD`, `DEV_KIT`, `DEV_MAX`, `DEV_PL` e `DEV_AMMO`; `DEV_CYC` resta 0 (si parte dal giro 1, richiesta dell'utente). Copia dev: `sed` che porta `DEV_PL=false` a `DEV_PL=true` e `DEV_AMMO=false` a `DEV_AMMO=true`.
- Altro: varco `gate`/`rigGate`/`gateAt` (corsia casuale, si attraversa), tendina armi `armSet`/`armOpen` (mette in pausa), bordi pista `buildBorder`/`bdUpd`, impronte cingoli `tkUpd`/`TKS`, monete a rarità `COINT`/`rollCoin`, sfondo evoluzioni `EB`/`evoBgUpd` con palette `PALE`, testi evoluzione `evoText`, notifiche una alla volta in `toast`.

**Nei sorgenti:**
- Arsenale: `AXF` (fuoco), `AXB` (proiettili), `AXM` (modelli), `axZone`, `axStatus` (rallentamento, bruciatura, spinta).
- Bestiario: `BXRUN` e `BXAR` (tabelle di comparsa per pianeta), `bxBuild`, `bxBeh`, `bxAnim`, `bxDie`.
- Arena: `BOSS` (nomi, minion, colori), `bsBuild`, `bsBeh`, `bsPick`, `bsExec`, `BSMOD` (varianti dal ciclo 1), `arHazard`, `arPillar`.
- Mercante: `ZK` (tutte le battute, ~300), `ZTIER` (fedeltà), `ZBD` (scorte), `zItems`, `zClick`, `zkRig` (animazioni).

**In `audio.js`:**
- Musica: `SONGS` (un brano per pianeta), `SHOP`.
- Effetti: `SHX` (spari), `AXS`, `BXS`, `ARS`, `MKS`, `DIEX`, `IDLEX`.
- Volumi: `GSHOT`, `GDIE`, `GAIN`.

## Convenzioni

- **Colori con significato fisso:** ciano per il giocatore, rosso per il pericolo, giallo per le monete. Mai usare il rosso per cose innocue.
- Materiali: `M`, `MS`, `GL` (luminoso) e `ADDM` (additivo). Primitive: `P(geo, mat, sx, sy, sz, x, y, z, parent)`.
- Il davanti dei nemici è `+z`; il giocatore sta a `z = 0`; i nemici arrivano da `z` negativo.
- Salvataggio in `localStorage`, chiave `cingolo_save_v1`, da non cambiare.

## Test

- Hook di debug in `window.__cg`. Tra i più utili:
  - `setPl(i)`, `giveAll(L)`, `sel`, `god`, `jump('arena'|'shop')`, `bossNow()`, `bossHp(f)`, `setCyc(n)`;
  - `spawn(t, x, z)`, `dps(id, L, n, sec)`, `freeze(v)`.
- Per i ritocchi numerici basta `node --check`. Fare screenshot (Playwright con Chrome swiftshader) solo per i cambi visivi, e solo sul pianeta interessato.

## Varianti del mondo (zone per giro)
- `WVAR[pianeta]`: 4 zone coerenti col bioma; `worldRoll(i)` ne sceglie una diversa dalla precedente, `worldApply(i)` ridisegna terreno (`drawGround`, motivi dunes/cracks/lava/icecrack/patches/veins/speck), sfondo (`buildProps` con `WV.mix`, `pk`, `ps`, `px`), bordi (`bdLayer` con tag: conteggi `WV.bd[tag]`, altezze `WV.h[tag]`; tag preceduto da `=` = conteggio già scalato per layer accoppiati), nebbia, luci, sole, astro/anello e tinta (casuali solo se `WV.rnd`).
- Chiamata in `startCycle`: al primo giro dentro l'intro, poi a ogni giro con dissolvenza dal nero. Il banner mostra `Giro N · <zona>`. Menu e selezione pianeta usano `WV0` (zona base).
- Viridia = giungla (niente funghi): props `tree` (albero alto con contrafforti, chioma a due strati in `userData.sway`, liana), `palm` (tronco ad arco, 5 fronde), `fern` (4 foglie + fiore tossico); bordo `acc` = ciuffi di felci (3 foglie per ciuffo nello stesso InstancedMesh) + fiori, `far` = alberi della giungla (tronco + 2 chiome). Zone: Sottobosco, Giungla profonda (ex Fungaia, chiave di `ZK.zone`), Palude acida, Foresta fitta, ognuna col suo `mix`.
- Umbra = "fine del mondo" ispirata al Third Impact SOLO come atmosfera (niente figure o elementi riconoscibili di Evangelion): mare cremisi (suolo 0x7a1020, palette con marrone/cremisi, menta, arancio filamenti; viola e rosa tenuti per i nemici), campo di croci di luce menta (bordo `fine` = aste + traverse in 2 InstancedMesh, `far` croci alte, prop `cross`), sfere rosse su cumuli (`orb`), increspature ad anello (`patch`), stelle a quattro punte (`spark`), isole sospese. Cielo: `skyFil(n)` costruisce una volta per zona due mesh additive statiche (alone e anima) di filamenti che ricadono da un punto + stelle (`SKYF`, `WV.fil` = numero di filamenti). Zone: Riva cremisi, Campo delle croci, Cielo spezzato, Arcipelago sospeso (chiavi di `ZK.zone`). Il rosso vivo 0xff2a2a resta solo per il pericolo.
- `WV.amb` e `WV.wx` scalano frequenza di particelle ambientali e meteo.
- Debug: `__cg.zones()`, `__cg.nextCyc()`, `__cg.plan(i)`, `__cg.menu()`.

## Mercante (chiosco-navicella)
- Colori fissi su ogni pianeta: i materiali del chiosco (`ZM(c,r,m)` = tre finiture: opaca, satinata, metallo; `ZG` superfici luminose opache; `ZA` vetro additivo tenue; `zMark(root)` per le anteprime sul piedistallo) hanno `opacity` 0.75 SENZA trasparenza (`ZMK`): e' un marcatore nel canale alfa. Nello shader finale (`PP.mC`) i pixel con alfa 0.7..0.8 usano la tavolozza calda `SHOPPAL` (22 colori, uniform `sp`) invece di quella del pianeta e ignorano la tinta della zona. Le parti nuove del chiosco vanno fatte con `ZM/ZG/ZA` (mai `M/MS/GL`, che prenderebbero la palette del pianeta).
- Patch su `gl.blendFunc/blendFuncSeparate` (subito dopo il renderer): le fusioni cambiano solo il colore, mai l'alfa, cosi' i marcatori (monete 0.5, chiosco 0.75) restano esatti anche sotto i bagliori additivi. Non usare opacita' 0.5 o 0.75 su altri materiali opachi.
- Luci calde: `shopPalTick` (nel loop, prima di `draw`) porta emisfera, sole e controluce verso `SW` mentre la camera e' sul chiosco (anche in decollo) con peso `SPK.k`; rilegge i valori del pianeta se cambiano (nuova zona) e li rimette a fine sosta.
- Batcher: l'opacita' dei materiali opachi fa parte della chiave del secchio (`|o0.75`). Perline e fiorellini piccoli (`sph` < .11) diventano `ico` prima di `btReg`.
- `buildShop`: piattino in smalto crema con bordi di rame e luci da luna park (`r.bulbs`), gondole in smalto e ottone con fiamme ambra (`r.nf`, luci `r.nav` ambra/bianca), ponte in teak, retrobottega con pannelli retroilluminati e bottiglie di 6 forme (generatore fisso `zRnd`), barattoli di lucciole (`r.jars`), neon a parete (bicchiere e pianeta), bancone di bambu' con piano di noce e corrimano d'ottone, registratore di cassa d'epoca (`r.reg`, `r.drawer`, `r.crank`, `r.regFlag`: scattano a ogni vendita con `r.regT=1.1`, da `zPreview(it,true)`), cocktail, noce di cocco, barattolo delle mance, bicchieri appesi, torce tiki (`r.tor`), lucine a goccia (`r.strl`), tetto di paglia (`r.awn`), insegna "DA ZARKO" (`r.signMat`) con lampadine (`r.sb`), palma in terracotta (`r.palm`, `r.leaves`).
- `buildLizard` (Zarko, geco spaziale): camicia hawaiana rosa a ibischi, occhialoni da pilota alzati sulla fronte (`r.gog`, cinghia sul cranio), occhi da geco con pupilla a fessura e palpebra (`r.eyes`, `r.pup`, `r.lids`), dente d'oro, catena con moneta, strofinaccio, dita a ventosa, bracciali; rig invariato (`r.arms/fore/hands/frills/brows/crest/jaw/tongue/tail/glass/rag`). Niente fez.
- `rigLizard`: quando non parla sceglie un'attivita' (`st.act`: idle, polish, lean, drum). Gli umori di `zkRig` hanno priorita'. `st.poke` = sussulto quando lo tocchi.
- Tocco su Zarko nella scena (`zarkoHit`, raggio contro il suo ingombro) = stesso effetto del tocco sul fumetto (battute `poke`, poi `pokeMore`, `pokeMax`).
- Interfaccia: barra in alto (`.ztop`: SOSTA · GIRO, monete), fumetto crema staccato dal pannello con la punta verso Zarko (`.merch .bub`), pannello in legno e ottone (`.zsh`, 52% dell'altezza) con schede, merce, RIPARTI. Stili tutti sotto `#shop` (variabili `--wd --brs --gld --crm --cor`). `sayText` rimpicciolisce il carattere (`.l2`, `.l3`) finche' la frase sta su due righe.
- Camera negozio: `gP(.2,4.3,-9.6)` → `gL(.2,.9,-20)`, fov 41: testa di Zarko sotto il fumetto, bordo del bancone sul pannello. Misura: `__cg.zcam()` (frazioni verticali di testa, occhi, bancone, fumetto, pannello), `__cg.shopProbe()`.
- Test: `__cg.shopNow()`, `__cg.land()` (atterraggio), `window.__zfix=1|'polish'|'lean'|'drum'` (blocca l'attivita'), `__cg.zmood(m)` (think/show/sad/laugh/happy/wave), `__cg.regT`, `__cg.setCoins(n)`, `__cg.shopTri()` (triangoli per geometria), `__cg.zkAll()` (tutte le battute), `window.__sc=[px,py,pz,lx,ly,lz,fov]`.

## Prestazioni e batteria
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
- Verifica visiva numerica: `__cg.btCompare()` disegna con e senza batcher e conta i pixel diversi (atteso ~0). Draw call: menu ~60, corsa ~90-160, arena ~110, mercante ~85.
- Anteprime pianeti: OffscreenCanvas + `transferToImageBitmap` verso contesti `bitmaprenderer` (niente copie GPU->CPU), con ripiego su canvas 2D.
- Caricamento: preload di three.js/game.js/audio.js, preconnect, font Google non bloccanti.

## Luce dietro l'arma (evoluzione)
- Non e' una mesh: nel passaggio finale (`PP.mC`) le uniform `gw` (centro uv, raggio, forza), `gwc` (colore) aggiungono un bagliore gaussiano DOPO la palette, solo dove la profondita' e' lontana (sfondo, `ld>12..20`). Sullo sfondo scuro dell'evoluzione si usa anche il colore continuo pre-palette (`c0`), quindi niente gradini ne' retinatura; zone chiare (lampi) restano in palette. `evoBgUpd` imposta `PP.gw` ogni fotogramma; `draw()` lo azzera dopo l'uso. La cupola ha ora solo una sfumatura blu con un filo di colore.
- Nello shader finale esiste una uniform di nome `exp`: usare `exp2` per le esponenziali.

## Fulmini e particelle dell'evoluzione
- `BOLT`: pool di 28 fulmini a nastro rivolto alla camera (anima chiara + alone colorato), percorso spezzato procedurale rifatto ogni 45 ms, rami automatici sui fulmini lunghi. API: `boltSpawn(A,B,jag,life,col,w,noBr,top)`, `boltUpd`, `boltReset` (in `startEvo`).
- Fasi: carica = fulmini che convergono sul nucleo (frequenza crescente), implosione = raffica, esplosione = 7 fulmini radiali, riposo = scariche dal bordo dell'arma verso l'esterno (`boltOnWeapon`, nel piano perpendicolare alla vista) ogni 0,35-0,9 s + pulviscolo che sale lento (`EG`).

## Armature (rifatte)
- Una per pianeta, con storia (`lore`), motto (`tag`) e potere al livello 3 (`pas`, il nome e' la parte prima dei due punti):
  - `rottame` Scocca Rottamaia (Ferrox, 500): elettrocalamita, attira le monete (`R.mag`, ex magnete).
  - `brina` Rifrattore Boreale (Nivalis, 1400): lente di guardia, annulla un colpo ogni 7 s (vedi sotto).
  - `corteccia` Manto Simbionte (Viridia, 3000): fame di tossine, stati ridotti e divorati (vedi sotto).
  - `brace` Corazza della Fucina (Pyros, 6000): cuore di fucina, calore per uccisione e onda di fuoco quando vieni colpito (vedi sotto).
  - `velo` Sudario Cremisi (Umbra, 11000): non ancora, una volta per giro sopravvivi a un colpo mortale (vedi sotto).
- Salvataggi vecchi convertiti per fascia di prezzo: magnete->rottame, linfa->brina, egida->corteccia, specchio->brace, bastione->velo.
- `armorKit(id,{g,ch,hd},{B,A,G,D},live)`: pezzi per livello (`userData.alv` 0..3) e `anim(dt,lv)`. Sul rover tutti i kit sono costruiti all'avvio (`R.kits`) e `applyLook` mostra quello indossato fino al livello raggiunto; spallacci e antenna generici non si usano piu'. Il centro-fronte della scocca resta libero per l'arma. Il mercante mostra un rover in miniatura col kit del livello in vendita (`zModel`).
- Colori scelti perche' leggano nella palette del pianeta d'origine (verificato con screenshot in corsa). Diagnostica: `window.__nopal=1` (colori senza palette), `window.__cam=[px,py,pz,lx,ly,lz,fov]`, `window.__yaw`, `__cg.armor(id,lv)`, `__cg.zpv(id,k)`.

## Resa del protagonista (rover + arma montata)
- `HERO`: mappa d'ambiente per pianeta/zona (`heroEnv`: PMREM di una cupola procedurale con cielo, orizzonte, suolo, riflesso del sole nella direzione reale del sole e striscia al neon delle corsie; lo shader della cupola deve finire con `linearToOutputTexel` perche' il bersaglio PMREM e' RGBE). Al primo avvio e' rimandata di 250 ms (`heroEnvSoon`) per non rallentare il caricamento.
- `heroMat(m,ruolo)`: finiture per ruolo (`HERO_ROLE`: vernice satinata, accenti lucidi, metallo scuro riflettente), envMap e luce di contorno fresnel (`heroRim`, uniform condivise `HERO.U`). `heroize(root)` la applica a un modello clonando i materiali condivisi della cache `MC`.
- Pianeti luminosi: riflessi (`HERO.k`) e contorno piu' tenui, carrozzeria scurita per pianeta (`HERO.bodyK`, scelto con screenshot per non finire sul rosa della palette di Ferrox).
- Batcher: i materiali `hero` hanno una classe propria (`|H`+intensita' base) e i secchi copiano envMap e contorno; `heroEnv` aggiorna anche i secchi.
- Costo: solo pixel del rover, nessuna luce o passaggio in piu'; draw call invariate (~86 in corsa).

## Home a schermate
- `#menu[data-v]` con viste `.mv`: `title` (logo + TOCCA PER INIZIARE, solo all'avvio), `hub` (base: logo piccolo, statistiche, rover girevole, GIOCA + 4 riquadri Hangar/Arsenale/Bestiario/Opzioni con stato in `renderHub`), `pl` (pianeti + PARTI), `ha`, `ar`, `bx`, `op` (opzioni). Barra `#mBar` con indietro (`#mBack` -> hub), titolo, monete; audio rapido solo sulla base.
- `mNav(v,silent)` cambia vista (animazione `.mv.in`, suono tab), aggiorna barra e camera (`MVCAM[v]` = altezza del punto guardato e distanza; `MV.cy/MV.cd` smorzati). Dopo una corsa `toMenu` torna alla base.
- Base (`hub`): il logo compatto sta nella barra in alto (`#mTitle.lg`, impostato da `mNav`), i dati (`#mStat`: Lv., PV, DIF, ARMI) in una riga sottile sotto la barra, la scritta TRASCINA PER RUOTARE (`#rotH`) sotto la pedana appena sopra GIOCA: nessun elemento sopra il modello 3D.
- Schermata del titolo: camera `MVCAM.title=[1.15,8.6]` (punto guardato alzato: il rover sta a meta' tra sottotitolo e TOCCA PER INIZIARE, senza toccarli).
- Sottotitolo del titolo (`.ttag`): "YOU CAN (NOT) BE SAFE" (scelto dall'utente, in inglese di proposito); "(NOT)" e' un timbro rosso scuro (`.nt`) che sfarfalla ogni 3,6 s (spento con `prefers-reduced-motion`).
- Arsenale della home (`#mArs`): le righe possedute (`.wr.pk`) si toccano (o Invio/Spazio) per montare l'arma (`arsPick`): `SV.sel` salvato, `mountWeapon()` sul rover in vista, il rover si gira di tre quarti (`ROT.foc`), anello e lampo del colore dell'arma; la partita parte con quella (`startRun` la tiene se non e' scarica). Stato a destra (`arsChip`): IN USO / MONTA / SCARICA (rifiutata) / IN CORSA (drone, non montabile). Camera `MVCAM.ar=[-1.85,9.6]`: rover intero tra barra e pannello. Riquadro ARSENALE della base: arma in uso.
- Hangar (`#mArm`, e lo stesso `armCards()` nella scheda ARMATURE del mercante `#sArm`): ogni scheda `.ar` (div role=button) si tocca per indossare (`wearId`), il pulsante `.ai` (i) apre la scheda dell'armatura `#arD` (`arOpen`/`arClose`): potere con nome, descrizione completa e stato (ATTIVO indossata e Lv.3 / PRONTO Lv.3 non indossata / BLOCCATO con livelli mancanti), DIFESA e SALUTE col bonus di livello, scala dei livelli (Lv.1-2 difesa +5% salute +15, Lv.3 potere) con PROSSIMO, storia, pulsante INDOSSA (chiude la scheda per far vedere l'effetto sul rover). Sulla scheda dell'Hangar la riga dice Potere attivo / pronto / al Lv.3. Camera `MVCAM.ha=[-1.85,9.6]`. Test: `__cg.armLv(id,l)`.
- Pausa (`pauseGame`): il tasto `#pauseB` risponde a `pointerdown` (con un dito che tiene premuto per sparare, il secondo tocco non genera `click`), chiude la tendina armi e rilascia il dito della pista; anche Esc/P da tastiera. Test multitocco con `Input.dispatchTouchEvent` via CDP.
- Opzioni unificate: pulsanti `[data-o=mus|sfx|gfx|eco]` sia in pausa sia nella home, un solo gestore delegato, `renderOpts` aggiorna tutti.
- Il volto disegnato del mercante e' stato rimosso: il fumetto e' a tutta larghezza con la punta verso Zarko.
- Schermata d'attesa (`#wait`): sotto la manina animata la riga `.hints` con due comandi a icona (`.hn`: riquadro `.hi` + verbo `em` + azione `b`): TIENI PREMUTO / SPARA (stessa mano in piccolo che preme, anello `.rg` che si apre e colpi `.sb` che salgono, ritmo 1,2 s come la manina) e TRASCINA / STERZA (mano che scorre tra due frecce `.ar`). Ciano = giocatore (non piu' il quadratino rosso). Le animazioni CSS stanno su un `<g class="fg">` ESTERNO: la scala e la posizione della mano sono su un `<g>` interno, altrimenti l'animazione le sostituisce. Spente con `prefers-reduced-motion`.
- Test: `#goB` e' dentro la vista pianeti (nascosta finche' non ci si entra): nei test usare `document.getElementById('goB').click()`; l'intro dura ~2 s prima del tocco di partenza.

## Formato 9:16 verticale fisso
- `appFit()` (inizio di game.js) calcola il riquadro 9:16 più grande che sta nello schermo: `APP.w/h/x/y` + variabili CSS `--aw --ah --vw --vh`. Tutto il DOM sta in `#app` (centrato, `transform` = containing block). Su desktop pillarbox, su telefoni lunghi letterbox.
- Nel codice usare sempre `APP.w/APP.h` (mai `innerWidth/innerHeight`) e nel CSS `calc(var(--vh) * N)` al posto di `Nvh`.

## Sblocco dei pianeti e boss dell'Ascesa
- I pianeti NON si comprano (il campo `cost` di `PLANETS` non si usa piu'): il pianeta successivo si sblocca battendo il boss asceso del giro 5 sul pianeta piu' avanzato (`impUnlock`, chiamata a fine catena di esplosioni in `arTick` se `AR.chain.imp`; `SV.imp[pianeta]=1`, `SV.planets++`, banner + avviso dopo 2,2 s, `ZS.newP` per la battuta di Zarko). I salvataggi vecchi tengono i pianeti gia' comprati.
- Ascesa = ogni 5 giri (`IMPG`, `impCyc()` = `(cycle+1)%5===0`: giri 5, 10, 15...); lo sblocco avviene solo la prima volta e solo dal pianeta piu' avanzato. Avviso a inizio giro, banner ASCESA all'arrivo del boss con lampo rosso scuro.
- Boss asceso (`b.imp`, in `bsVariant`/`bsSpawn` di src_arena): vita x1.7, sempre Rabbioso, ricarica x.7, preavvisi x.82, corpo scurito e accenti rosso scuro, nuovo attacco `nova` (2-3 onde di 15 sfere a ventaglio largo, sfalsate di mezzo passo), tutte le raffiche diventano `ES.abisso` (`bsShot`: sfera rosso scuro con guscio nero che si apre e si chiude, anello orizzontale, luce SG che pulsa, BUIO 1,2 s).
- Aureola (`bsExtras`): SOLO un'aureola orizzontale sopra la testa, mai sfere ne' nimbi verticali che attraversano il modello (richiesta dell'utente). `r.xImp` a `BSAN.top+.8`, scala .85; `r.impT` anello `r.impM` (pulsa da nero a rosso scuro) tra due bordi neri, inclinato appena (.22) verso la camera; `r.impK` 3 anelli cinetici a tratti orizzontali. Camera: con il boss asceso vivo `camGoal` alza lo sguardo e allarga il campo (`CAMI`: +1,5 in altezza, 3 piu' lontano, fov +6) perche' l'aureola resti sotto la barra del boss. A ogni picco: onda orizzontale `fx.ring` e piccola croce di luce `SG.cross`; in carica pulsa piu' forte e gli anelli accelerano. Alla morte: croce di luce grande rosso scuro + bianca, tre anelli che si allargano, velo rosso scuro.
- `SG.cross(x,y,z,col,len,w,life,k)`: 4 raggi morbidi (testa al centro, coda verso l'esterno nel piano dello schermo), particelle con `L/dx/dy`.
- HUD: `#bossH.imp` (barra rosso scuro e nera che pulsa, sottotitolo rosso). Schede pianeta: il prossimo pianeta mostra `.ub.imp` BOSS GIRO 5 (tocco = avviso con il record del pianeta precedente); fine partita `#oNext` = progresso record/5.
- Zarko: `imp`/`impRoute` (prima del giro dell'Ascesa), `impWin`/`impNew` (dopo il boss asceso).
- Test: `__cg.setCyc(4)` + `__cg.jump('arena')` + `__cg.bossNow()`, `__cg.bossKill()`, `__cg.pls` (pianeti, `SV.imp`, giro, Ascesa); script `tools/imp2.py out.png pianeta [kill]`.

## Boss di Ferrox: Divoraferro (sostituisce lo Scorpione delle Dune)
- Design originale (NON il verme di Dune/Arrakis: niente bocca a petali). Talpa meccanica della miniera Halvar colonizzata dai batteri mangia-ferro: verme di anelli di lamiera che esce da una duna, testa con trivella rotante e magma in gola. Riferimenti: `r.wb` radice (si inabissa, `r.dv`), `r.segs` 6 anelli a catena (`userData.b0` piega di base), `r.head`, `r.cut` trivella, `r.roll` rulli, `r.core` magma, `r.eyes` sensori rossi. `BSAN[0]` {y:1.7,w:1.15,d:1.1,top:3.4}. EN: Ironmaw.
- Attacchi (`bsPick` con `b.pl===0`): `grind` (aspira: tira il rover verso la corsia del boss, `b.grind` in `bsBeh`, e sputa `ES.ferraglia` dalla trivella; particelle e sabbia che corrono verso la bocca), `burrow` (si inabissa, `e.inv` e `b.sub`; `wormMound` crea gobbe di sabbia con pinne di lamiera che corrono lungo 1-2 corsie con l'avviso rosso, `wormTick` in `arTick`, alla fine erutta la trivella `wjaw`: danno esplosivo + spinta), `volley` (ferraglia), `summon`, `lanes` (la testa si impenna e sbatte), `rain`. Ascesa: `nova` al posto di `rain`/`lanes`. `wormClear()` in `bsDie`/`arClear`. Sicurezza: se torna `idle` ancora sotto la sabbia riemerge.
- Test: `__cg.bossAtk('grind'|'burrow'|...)`, `__cg.wm` (invulnerabile, immersione, risucchio, x del rover e del boss); script `tools/wtest.py [giro]` e `tools/wser.py out.png`.

## Boss di Viridia: Strangoliana (sostituisce la Madre Spora)
- Polpo vegetale nella palude: `r.mant` mantello a bulbo di foglie (respira, si gonfia prima dell'inchiostro), `r.eye` occhio giallo a fessura con palpebre di foglia `r.lids`, `r.siph` sifone, `r.ten` 8 fruste di liana (`{segs,a,front}`, 7 segmenti con foglie e ventose rosa; `userData.b0` posa: base -.4, corpo .1, punta -.38 arricciata). EN: Stranglevine.
- Attacchi (`bsPick` con `b.pl===2`): `whip` (le fruste davanti si alzano; corsie segnate come `lanes`; `vineLash` = liana di 16 segmenti che si abbatte dal boss fino al rover lungo la corsia, danno + spinta), `grab` (`vineGrab`: anello rosso sotto il rover, dopo .8 s le radici spuntano e si chiudono, INVISCHIATO; in furia una seconda trappola accanto), `ink` (sifone: grumi `ES.inchiostro` ad arco che lasciano pozze acide), `volley` (`ES.baccello`, SPINE), `summon`, `rain`. Ascesa: `nova` al posto di `ink`/`volley`. Sistemi `VL`/`VG` in `vineTick` (da `arTick`), `vineClear()` in `bsDie`/`arClear`.
- Test: `__cg.bossAtk('whip'|'grab'|'ink'|...)`; script `tools/vtest.py` (numerico) e `tools/vser.py out.png`.

## Boss di Nivalis: Serafino di Cristallo (sostituisce il Colosso di Brina)
- Design originale (NON copiare angeli di Evangelion: niente ottaedro blu ne' apertura a stella). Bipiramide esagonale di ghiaccio sospesa (`r.body` a y 2.6) fatta di 12 petali (`r.pet=[{p,s}]`, geometrie condivise `GEO.serO/serOl` facce esterne e `GEO.serI/serIl` facce interne viola `inn`), nucleo `r.core` + luce SG `r.coreH` (in `SG.ext`), aureola di schegge `r.orb`, schegge che girano a terra `r.base`. Facce alternate chiare/azzurre sopra, blu sotto (sul suolo chiaro di Nivalis serve contrasto). `ENEMY.boss1.col` 0x6fa8e0, varianti `BSCOL[1]` azzurre/viola.
- Comportamento (`bsPick` con `b.pl===1`): `beam` (si apre a loto: `r.op` 0..1, petali in fuori e inclinati, particelle che convergono sul nucleo; corsie segnate come `lanes` e poi `SG.beam` dal nucleo a ogni corsia, GELO a chi resta sopra), `spin` (ruota e spara bracci di `ES.gemma` a spirale in ogni direzione, 4 bracci/5 in furia con verso invertito a meta'; le gemme scendono a .85 e quelle che vanno indietro spariscono a z<-34), `summon` (resta chiuso ed evoca), `rain`. Impetuoso non sostituisce la rotazione. Con l'Ascesa: `nova` al posto di `rain` e i colpi diventano `abisso` (che ora scende anche lui).
- `SG.beam(ax,ay,az,bx,by,bz,col,w,life,k)`: raggio morbido A->B (modo dello shader con `aR` negativo: alone laterale + anima chiara, estremi sfumati).
- Test: `__cg.bossAtk('beam'|'spin'|'summon'|...)` forza il prossimo attacco, `__cg.sgB` (raggi attivi); script `tools/ser.py out.png` (3 fotogrammi) e `tools/ser2.py [giro]` (controllo numerico).

## Boss di Pyros: Drago Scuoiato (sostituisce il Drago di Magma)
- Carcassa di drago morto che esce dal pozzo di lava, tono horror/uncanny (design originale). EN: Flayed Wyrm. Riferimenti: `r.tor` busto (scala 1.2, mezzo sotto la lava), `r.ribs` 10 costole a tre segmenti che si chiudono sul cuore (`userData.sd`, si aprono ruotando in z), `r.core` cuore (battito lub-dub) + `r.coreH` alone SG (in `SG.ext`), `r.wings` ali di ossa con membrane a brandelli (`GEO.tri3` = cono a 3 lati appiattito) e vene di brace, `r.arms` braccia da ragno aggrappate al bordo (`userData.h` mano), `r.neck` 6 vertebre (`userData.b0`), `r.neyes` occhi lungo il collo (`{gl,ey,pu,lid,ph,sp}`: sbattono fuori tempo, `gl` alone SG), `r.head` cranio con orbite vuote, corna e grappolo di occhietti, `r.jaw`/`r.mand` mandibola che si divide, `r.face` volto pallido in gola (visibile solo quando urla). Helper locali `sgm` (osso tra due punti) e `memb` (membrana triangolare). Niente fumo nero (copriva il collo): braci SG che salgono dal pozzo. Tic: ogni 1-3,5 s la testa cambia di scatto inclinazione (`b.twx/twy/twz`).
- Attacchi (`bsPick` con `b.pl===3`): `gaze` (gli occhi del collo si aprono, linee di mira rosse sottili seguono il rover e si bloccano nell'ultimo quarto; poi ogni occhio brucia il punto fissato con `SG.beam`, danno + FUOCO se a meno di .8), `scream` (la testa si alza, la mandibola si apre, appare il volto; 3-4 onde di `ES.grido` su tutte le corsie tranne una diversa ogni volta), `heart` (le costole si aprono, 3-4 battiti: anello, scossa, 2 pozze di lava davanti, una sulla x del rover), `volley` (`fuocodrago`), `summon`, `lanes` (le braccia si alzano e sbattono). Ascesa: `nova` al posto di `heart`/`volley`, l'urlo usa `abisso`.
- Test: `__cg.bossAtk('gaze'|'scream'|'heart'|...)`, `__cg.bz` ([x,z] del boss per i ritratti con `window.__cam`); script `tools/dtest.py [giro]`, `tools/dser.py out.png`, `tools/dcam.py out.png - attacco...` (ritratto), `tools/dheart.py`.

## Boss di Umbra: Vespera, la stella che ricade (boss finale, sostituisce il Vuoto Sovrano)
- E' l'elemento del cielo di Umbra (la stella da cui ricadono i filamenti, `skyFil`): quando entra scende dall'alto e i filamenti del cielo si spengono (`vsSky(k)`, colori di `SKYF` scalati, originali in `material.userData.c0`; `arClear` li riaccende, il giro dopo `skyFil` li ricrea). Modello fatto sul concept dato dall'utente ("Multi-Eyed Celestial", angelo dei testi antichi + ali sottili di fuoco), SENZA il corpo insanguinato sotto e senza elementi di Evangelion. EN: Vespera, The Falling Star.
- Modello (in `r.vg`, gruppo scalato .86 e abbassato; `r.cen` struttura): tre anelli a mandorla di pietra pallida che salgono da un punto comune (`r.pet`, fasce piatte sfaccettate costruite con `band`/`vesica`), un grande anello orizzontale che gira piano (`r.ring`), occhi a mandorla sulle fasce (`r.weyes {lid,ph,sp}`: sbattono schiacciandosi, `lid` = gruppo dell'occhio), grande occhio a rombo sul davanti dell'anello (`r.ceF` segue il rover, `r.ce` si apre/chiude in scala y, `r.pup`, `r.inner` stella nella pupilla in furia), stella a quattro punte in alto (`r.star` + alone `r.starH` in `SG.ext`), 16 lame di fuoco a ventaglio con venature gialle (`r.fil {root,sd,a0,ph}`, `GEO.tri3`: prima meta' stretta sulla stella, seconda a punta), due zampe a lancia piantate nel mare (`r.hug`, `vsArm`/`vsSeg`: a riposo la punta resta sul pelo dell'acqua con scintille, nell'artiglio si alzano ai lati del punto fissato e si chiudono a tenaglia), `r.rip` increspature. Pietra: colore scuro + emissivo di base `m.userData.em0` (rispettato da `axTint`).
- Attacchi (`bsPick` con `b.pl===4`): `fall` (filamenti che ricadono dalla stella uno dopo l'altro, il primo sul rover; sistema `VF`/`vfTick`: anello rosso, curva di 8 tratti `SG.beam`, croce di luce menta all'impatto, FUOCO), `lull` (ninna nanna: archi di `ES.nota` che ondeggiano tutti insieme con un varco che si sposta, TORPORE), `hug` (artiglio: le zampe a lancia si alzano ai lati del punto fissato `b.hgX` e si chiudono a tenaglia, VISCO; in furia due volte), `stars` (costellazione a terra: due catene a zigzag `vsCons`, linee rosse di preavviso e anelli dove tagliano la riga del rover `xc`, poi si accendono, EMP; in furia due), `volley` (`ES.lacrima` dagli occhi, BUIO), `summon`. Ascesa: `nova` al posto di `lull`/`stars` in parte della sequenza, l'arco della ninna nanna usa `abisso`. Niente cariche laterali. Furia: occhi aperti, anello e lame piu' veloci, stella nella pupilla. Morte: croce di luce enorme, anelli menta, `vsDie`.
- Fine del gioco: la prima vittoria sulla Vespera ascesa (`impUnlock` sull'ultimo pianeta) imposta `SV.fin`, banner "Il cielo tace" e avviso di gioco completato; Zarko usa `ZK.fin` (`ZS.fin`). Il gioco continua coi giri successivi.
- Suoni (audio.js `ARS`): `vsDesc`, `vsFall`, `vsLull`, `vsClap`, `vsOpen`, `vsStars`, `vsDie`.
- Test: `__cg.bossAtk('fall'|'lull'|'hug'|'stars'|...)`, `__cg.vs` (filamenti in volo, incroci della costellazione, mani, x fissata, stati, cielo, apertura maschera, fase); script `tools/vstest.py [giro]`, `tools/vsseq.py attacco...`, `tools/vespser.py out.png`, `tools/vfall.py out.png`, `tools/vcam.py out.png - attacco|p2...`, `tools/imp4.py out.png 4 kill` (fine del gioco).

## Chiavi per pianeta
- `SV.keys[pianeta]=1`; `hasKey()` vale solo sul pianeta corrente; `keyName()` = "Chiave di <Pianeta>". Il mercante la offre solo se manca. Migrazione: vecchia `SV.gadgets.chiave` → `SV.keys[0]`.
- Nella diramazione (branchT>0) spawn ogni `rnd(1.6,2.3)` e all'ingresso del varco ~50% dei nemici davanti (non boss/casse) viene rimosso.

## Opzioni
- Niente scelta di qualità grafica, niente auto-downgrade: `PP.on=true` sempre.
- Volumi: cursori `.vol[data-vol=mus|sfx]` (0-100 a passi di 5) nella home e in pausa, `SV.mvol`/`SV.svol` (migrati dai vecchi interruttori; `SV.mus`/`SV.sfx` ora derivati: volume > 0), `volSync()` -> `SND.setPrefs(m,s)` con valori 0..1 e curva v^2. In audio.js OGNI suono passa da un bus: effetti `busS`, ambiente `busA`, musica `busM` (x`MUSL` .34 e `musK` del filtro di pausa), e anche le mandate di riverbero/delay hanno un guadagno per bus (`revS/revM`, `dlyS/dlyM`): niente arriva all'uscita da un bus a zero. Entrambi a zero = `AudioContext` sospeso (niente CPU/batteria), `init` non lo riprende finche' un volume resta a 0. Pulsante audio rapido della base: tutto muto / ripristina `SV.lastVol`. Test: `SND._g()` (guadagni e stato), `tools/vol.py`.
- FPS 60/30 (SV.eco), EFFETTI VISIVI (SV.fx). Con SV.fx=false: niente shake, aberrazione cromatica, fovKick, meteo e particelle ambientali; scintille/detriti dimezzati; flash schermo al 45%. Il feedback di gioco resta.

## Progressione armi
- XP per livello: `need(L)=16*L^1.7` (prima 10*L^1.55).
- Lo scanner luminoso davanti al rover (R.scan) è sempre nascosto.

## Arsenale da campo (tendina armi) e livelli
- Chiuso: "caricatore" `#armTab` agganciato al bordo, DI SERIE A DESTRA (`armRight()` = `SV.armR!==false`; `.armR` su `#app`, il lato sinistro si scrive con `#app:not(.armR)`). Cornice del colore dell'arma con angolo marcato, icona su riquadro retinato, `Lv.X`, munizioni a tacche (`.sg`) ed esperienza, freccia ARMI. `.low` (munizioni <25%) fa lampeggiare la cornice di rosso, `.new` = indicatore giallo di livello nuovo. `renderTab()` tocca il DOM solo se un valore cambia (`TABC`). Modulo `#drT` (droni in volo) agganciato sotto.
- Aperto (gioco in pausa, `#armDr`, `.armO` nasconde banner e monete in volo): intestazione ARSENALE con conteggio `#armCnt`, scheda dell'arma in uso `#armHero` (icona, nome, `Lv.X` con 10 tacche, descrizione, munizioni con ∞ per il blaster, esperienza con "→ Lv.N"/MAX), RASTRELLIERA `#bar` a 4 colonne con tutte le 20 armi in `WORDER`: `.slot` (`.on` in uso, `.empty` scarica + VUOTA, `.dr` drone `rdy`/`fly`/`emp`, `.lock` non posseduta col pianeta da cui la vende Zarko, `.lvup`). `renderBar()` gira solo a tendina aperta. Entrata a cascata (`#armDr.go`), `.pick`/`.no` come risposta al tocco, `HAPT.play([7])` sulla selezione.
- Selezione solo con tocco intenzionale: `click` con guardia (dito mosso >10 px, griglia scorsa >4 px, pressione >700 ms, `pointercancel`).
- Compattazione con container query su `#armDr` (altezza reale dell'area 9:16): <=720 e <=650 px.
- Opzione `side` (ARMI: A DESTRA / A SINISTRA). A tendina aperta `#app.armO`: gli avvisi salgono sopra il pannello.
- I livelli di armi, armature, robot ed evoluzioni si scrivono sempre `Lv.X`.
- Test: `__cg.drop(id)` toglie un'arma, `__cg.drone()` lancia i droni.

## Meteo
- `weather()`: su Ferrox (`PL.amb==='dust'`) nessun evento meteo (il mulinello di sabbia ai bordi strada e' stato rimosso).

## Monete: centro per rarita'
- Il marcatore alfa e' protetto dalla patch sulle fusioni (vedi Mercante): i bagliori sopra una moneta non lo cambiano.
- `COINC` (oro, argento, verde, viola, magenta) = colore del disco interno per `COINT` (Comune..Ultra rara). `COINI.inn` usa `MeshBasicMaterial` opaco con `opacity:.5`: l'alfa 0.5 nel render target e' un marcatore. Nello shader finale (`PP.mC`), se l'alfa e' tra .4 e .6 la palette del pianeta viene estesa con `cp[5]` (= `COINC`), cosi' il colore di rarita' e' lo stesso su ogni pianeta. Non usare `opacity:.5` su altri materiali opachi.
- Bug corretto: `setColorAt` con `count=0` crea un buffer colori vuoto (centro nero). Per le monete il buffer e' creato a piena capacita'. Lo stesso schema c'e' ancora in `TK` (impronte) e `IFX` (lampi/anelli).
- Test: `__cg.coinT(t,x,z)` crea una moneta di rarita' `t`; `__cg.say(testo,tipo)` mostra un avviso.

## Scanner tattico (barre della vita dei nemici)
- Accessorio unico del mercante: `GADGETS.scanner` (pl 2 = dal pianeta 3, prezzo 1400 x `PL.coin`). In `zItems` e' sempre in vetrina (lista fissa `L`, non estratto) finche' `!SV.scan`; acquisto `it.k==='scanner'` -> `SV.scan=1`, vale su tutti i pianeti. Niente livelli ne' evoluzioni, non e' un'arma. Modello sul piedistallo in `zModel`, icona `ICON.scan`.
- `HPB`: 2 InstancedMesh (fondo nero, riempimento rosso = pericolo) da 64 istanze, piani rivolti alla camera, `depthTest:false`, aggiornati in `HPB.sync()` dopo `scene.updateMatrixWorld()`. Altezza del modello calcolata una volta per oggetto del pool (`m.userData.hbt`). Esclusi boss (barra nell'HUD), casse, nuclei, nemici invisibili o in arrivo. Senza scanner il costo e' nullo.
- Test: `__cg.scan(v)`, `__cg.hpE(f)` (vita di tutti i nemici a frazione f), `__cg.zit()` (merce che proporrebbe il mercante), `__cg.shopNow()`.

## Ferrox: mostri non boss (macchine della miniera Halvar)
- Rifatti come macchine ostili; gli id delle specie restano quelli vecchi per non perdere i progressi del bestiario: `ferrocola`=Ronzone (drone a 4 rotori, volatore), `limaglia`=Frullino (disco da taglio volante, sciame), `trivellone`=Frantumatore (frantoio cingolato con rulli, cabina e cannone, corazzato), `sentinella`=Vedetta (torretta su treppiede con radar, sentinella), `zavorra`=Benna Volante (gru a 4 rotori con benna di minerale rovente, bombardiere; `my:-.6` = il colpo parte dalla benna).
- Linguaggio visivo: scocca scura (`col` 0x3b302b, lampeggia quando colpita), strisce di pericolo gialle (`FXam`), metallo grigio scuro OPACO (`FXgy`, `FXdk`): su Ferrox grigi chiari o metallici lucidi finiscono sul rosa della palette. Occhi rossi = ostili. Helper `fxRotor` (anello + pale da far girare).
- Lore del pianeta (`PLORE[0]`) aggiornata: le macchine restano in servizio, i batteri mangia-ferro sono nelle dune profonde (aggancio col boss).
- Test: `__cg.lastE()` (posizione dell'ultimo nemico creato con `__cg.spawn`), `__cg.killAll()`; ritratti con `window.__cam`.

## Colpi: linguaggio visivo
- Rover: forme affilate che puntano avanti (-z): nucleo bianco caldo (`SHOT.hot`), guaina additiva del colore dell'arma, scia conica che sfuma all'indietro (`SHOT.tail`, nel modello: i dardi non generano piu' particelle di scia). `buildShot`: `b` dardo al plasma, `p` lancia con anelli d'urto che scorrono (`ud.sl`, `SHOT.slide`), `s` granata con fascia, alette e spoletta lampeggiante (`ud.bl`), missile con ogiva, alette e scarico che tremola (`ud.fl`). Arsenale (`AXB`): scheggia di ghiaccio, globo acido con gocce in orbita (`ud.rz`), aculeo, pallettone, cristallo con frammenti rotanti, fiamma con nucleo caldo, schegge con scia. Restano attenuati da `dimShot`.
- Nemici: forme tonde e spinose (`eModel`): [0] nucleo `GLE` (sotto la soglia del bloom), [1] alone `ADK(gc,.34)` stretto (scala .54, esplosivi .66, pulsazione ±10%), anello scuro di contorno (`GEO.erim`, `BLKM`) che si legge su ogni suolo, 3 punte che girano col colpo. `es` = ordigno scuro con fascia gialla, luce rossa lampeggiante e alette. Tipi `EKC` (ghiaccio, acido, lava, vuoto) con la stessa struttura.
- Animazioni generiche nel ciclo dei colpi del rover tramite `userData`: `rz`/`rzs` (rotazione attorno all'asse del colpo), `sl` (anelli che scorrono), `fl`/`fl0` (tremolio), `bl` (lampeggio).
- Test: `__cg.shotKinds()`, `__cg.eshot(k,x,z)`; il fuoco si simula tenendo premuto il puntatore (non aprire la tendina armi: mette in pausa).

## Vibrazione (HAPT)
- Vibration API (Android/Chrome; su iPhone Safari non esiste e il pulsante si nasconde). Opzione VIBRAZIONE (`SV.vib`, `[data-o=vib]`), all'accensione un impulso di prova.
- Disegni: colpito da proiettile = impatto secco + contraccolpo (`[a,24,a*.32]`, a = 13-38 ms secondo il danno sulla vita massima); esplosione o speronamento = botta, rimbalzo e coda; scudo = tocco da 7 ms; Velo che respinge = doppio tic; se il colpo porta sotto il 25% segue un battito (lub-dub); boss: colpo di grazia `bossBlow`, uno scoppio per esplosione della catena (`bossPop(k)`, durata secondo la dimensione), onda d'urto finale `bossFinal`; morte del rover `die`.
- Priorita' (1 piccoli, 2 colpito, 3 boss, 4 morte): un disegno non viene interrotto da uno di priorita' minore finche' dura; colpi entro 70 ms non piu' forti vengono ignorati. Si ferma quando la pagina va in background.
- Test: sostituire `navigator.vibrate` con un registratore (init script); `__cg.hurtT(d,ex)` infligge danno anche in god mode.

## Ripresa dopo l'evoluzione
- `resumeEvo()` chiude l'evoluzione (tocco o spazio). Se l'evoluzione e' partita col boss appena sconfitto (`evoCalm`, calcolato in `startEvo`: catena `AR.chain` in corso, `arena.bd===2` o fase `exit`) si torna subito in `play` senza 3-2-1 e lo stesso tocco guida e spara; altrimenti `beginCount()`.

## Bestiario: anteprima 3D girevole e grandezza uniforme
- `BXV` = giradischi: pedana (`BXV.turn`: disco, anello del colore della creatura, 24 tacche in un `InstancedMesh`, la prima piu' grande = fronte) che gira col modello (`BXV.piv`). Comandi in `bxvInput`: trascina = ruota (x) e inclina (y, `PMIN..PMAX` attorno a `P0`), lancio con inerzia, dopo 2,2 s di inattivita' riprende il giro da solo nel verso dell'ultimo lancio e torna a `P0`; doppio tocco = vista iniziale (`BXV.rst`); frecce da tastiera (canvas con `tabindex`). Suggerimento `#bxHint` (sparisce dopo 3,2 s o al primo tocco), riquadro `#bxSz` con la TAGLIA (XS..XL).
- Grandezza: `bxMeas(m,an)` misura UNA volta per modello (`userData.bxm`): cilindro verticale che lo contiene in posa di riposo + 12 pose dell'animazione (sciami che si allargano, sobbalzo) e area media della sagoma da 4 lati (render ortografico 128x128 con `overrideMaterial`, una sola lettura). Stazza `mr` = media geometrica tra radice dell'area (pieno) e ingombro del cilindro. `bxFit`: scala = `BXV.T/mr * bxSzF(mr)` (scarto voluto .85..1.15 in scala logaritmica, `BXSZ`), limitata con ricerca binaria perche' il cilindro (+6% di margine) resti nel riquadro a ogni inclinazione permessa. Le forme molto piatte e larghe (cenerario, ombra, fenice, scheggia, boss0) toccano il limite e restano un po' piu' piccole. Classi di taglia in `BXSZ.cls` sulla stazza reale.
- Camera: `bxCamAt(cam,pitch,ty)` orbita a distanza `BXV.D` attorno al centro del modello.
- Prestazioni: a riposo l'anteprima gira a 30 fps nel ciclo principale (`bxvDraw`); durante trascinamento/inerzia/ritorno un rAF proprio (`bxvRaf`) la ridisegna fino a 60 solo se la vista cambia. Con la scheda aperta la scena della home NON si ridisegna (resta l'ultimo fotogramma: e' coperta dal pannello) finche' non cambia la dimensione. Anteprima fuori vista (scheda scorsa) = niente disegno (`IntersectionObserver`, `BXV.vis`).
- Test: `__cg.bxOpen(id,yaw,pitch)` (con yaw blocca la vista per gli screenshot), `__cg.bxFit(id)` (k, k voluto, se tocca il limite, stazza, classe), `__cg.bxv` (stato dei comandi), `__cg.bxIds(p)`, `__cg.bxSizes()`.

## Colpi nemici dedicati (ES) ed effetti sul rover (STX)
- Ogni nemico che spara ha un proiettile proprio: campo `sk` nei dati (`spDef` per le 15 specie che sparano, `ENEMY` di carnivora/golem/spettro in src_bestiary, boss in src_arena). `fireEnemy` passa a `ES[sk].fire(e,mx,my,mz,d)`; le raffiche dei boss usano `bsShot` (src_arena). Senza `sk` resta il vecchio `eShot`.
  - Ferrox: Frantumatore `bullone` (spinta), Vedetta `tracciante` (laser di puntamento rosso 0,5 s `esLaser`, poi 3 traccianti; EMP), Benna `colata` (parabola, pozza di lava).
  - Nivalis: Zannagelo `zanna` (GELO), Guglia `fiocco` (si spezza in 3 `scheggia` a z>-12,5; ARMA GELATA), Aurelia `aurora` (tenda larga due corsie, centrata tra la corsia del rover e una vicina; ABBAGLIO).
  - Viridia: Testuggine `seme` (rimbalza; VELENO), Spinarola `aculeo` (5 spine a ventaglio stretto; SPINE), Vescicola `bolla` (parabola, pozza acida), Carnivora `linfa` (3 spruzzi; INVISCHIATO).
  - Pyros: Basaltoide `masso` (rotola; spinta forte), Fumarola `lapillo` (parabola alta sulla corsia del rover; FUOCO), Cenerario `cenere` (parabola, nube: CENERE), Golem `meteora` (parabola, onda d'urto larga `hw` 1,35, lava).
  - Umbra: Monolite `gravita` (lenta, segue e ATTIRA il rover entro z>-8,5; BUIO), Prisma `rifrazione` (mira al riflesso del rover nel bordo: rimbalza e torna sulla sua corsia; ABBAGLIO), Ombra `ombra` (parabola, crepa: RISUCCHIO), Spettro `lamento` (serpeggia e sfarfalla; TORPORE).
  - Boss: `pungiglione` (VELENO), `grandine` (GELO), `sporamadre` (ACIDO), `fuocodrago` (esplosiva, FUOCO), `frammento` (insegue, BUIO).
- Luce dei colpi nemici volutamente contenuta (richiesta dell'utente, due volte): `GLE` = colore x.95 (sotto la soglia del bloom), aloni a k*0.75*HDR (gaussiana: picco solo al centro), lampi di sparo/impatto con `eFlash` (= `SG.flash` al 55%, `EFL`), anche per le raffiche dei boss (src_arena). Non alzarli.
- Forma delle luci (richiesta dell'utente): MAI aloni a spigolo (box/oct/ico additivi). Tutte le luci dei colpi nemici passano da `SG` (un solo InstancedMesh di quad additivi con ShaderMaterial, una draw call, pool fisso di 480): `esHalo(g,c,k,sx,sy,sz,x,y,z,tl)` aggiunge al modello un `Object3D` (non una mesh, in `userData.sgl`) che `SG.sync()` disegna come cometa: testa tonda sfumata sulla punta + coda che si assottiglia all'indietro lungo la velocita' proiettata sulla vista (lunghezza = parte allungata dell'alone + velocita' x0,1 s, max 2,2 larghezze; `tl` 0 = solo tondo, masso .35, lamento 1.4). `userData.vis` = parte che ne comanda la visibilita'. Scie, lampi e particelle degli stati sul rover: punti tondi `SG.add({...})` (stessa forma di FXG, `k` = intensita', `fade`), `sgGlow(...)` come `fx.glow`, `SG.flash`, scintille `sgSpark` (come `fx.spark`). Il materiale e' `DoubleSide`: la base della cometa (X = Y x vista) ha la normale che punta via dalla camera, senza DoubleSide non si vede nulla. Il quad e' spostato verso la camera di 0,2 larghezze perche' il corpo del colpo non copra la testa. `SG.update` accanto a FXG, `SG.sync(vdt)` dopo `scene.updateMatrixWorld()`, `SG.clear()` con FXG. Test: `__cg.sg` (istanze), `__cg.sgR` (rapporti lunghezza/larghezza delle comete).
- Struttura di un proiettile: `mk` (modello con primitive GEO, parti luminose `GLE` piu' tenui di GL perche' il bagliore non diventi una macchia, alone morbido `esHalo(...)` in `userData.h`, anello scuro `esRim` sui colpi tondi), `init`, `mv` (traiettoria), `an` (animazione), `tr` (scia, dimezzata senza effetti visivi), `fire`, `hit(s,ok)` o `land(s,hit)` per le parabole (`esLob`: punto d'arrivo nel riferimento del rover, `esLand()` un po' avanti in corsa cosi' la pozza scorre verso il rover). `sc` scala, `hw`/`hy` area d'impatto, `ex` esplosivo, `rg` cerchi di pericolo propri. Il cerchio rosso a terra resta per tutti (sul punto d'arrivo per le parabole, sul bordo per le zone).
- Zone a terra (`ZN`/`EZ`/`esZone`): lava, acido, cenere, vuoto; scorrono col terreno, rinnovano lo stato e fanno danno nel tempo finche' il rover e' dentro. Coda di azioni `EQ`/`esQ` (raffiche), laser `ELZ`. `esClear()` e `stReset()` in `clearWorld`.
- Stati (`STX`, `ST`, `stApply(k,durata,{dps,amm,ammo})`, `stTick`): 5 meccaniche — sterzo lento (`STM.steer` al posto di 14 in `R.x=damp`), danno nel tempo (`hurtDot`: niente scossa/pausa/vibrazione, numero ogni 0,5 s), munizioni corrose (`ammoHit`/`ammoDrain`, lampeggio verde del caricatore `.drain`), arma inceppata (`STM.jam` moltiplica l'intervallo di fuoco), vista ridotta (velo `#stV` .void/.ash/.glare sotto l'HUD). Piu' spinta (`esKnock`, sposta anche il riferimento del dito) e attrazione (sfera gravitazionale). `hurt()` ora restituisce il danno inflitto (0 se assorbito dallo scudo, 1 in god mode): gli stati partono solo se il colpo e' andato a segno; (il vecchio rimbalzo del Velo `esReflect` non e' piu' usato).
- HUD: riquadri `#sts` in basso a sinistra (icona `STIC`, nome, barretta che si consuma con animazione CSS `sxT`, classe `sxr`; si riscrivono solo se la scadenza si allunga di 0,3 s; riallineati quando l'HUD torna visibile; in pausa con la tendina aperta la barretta si ferma). Scritta sul rover all'inizio di uno stato (`dmgNum(...,'st')` classe `.dn.stl`, impilate se arrivano insieme). Resa sul rover per stato in `stFx` (aculei veri `R.spines`).
- Bestiario: sezione ATTACCO nel dossier completo (`bxAtk`, nome e descrizione del colpo + effetto `ESEF`).
- Suoni (audio.js `ESX`, `SND.es(nome,x,z)`): partenza per colpo, impatti `h_*`, stati `st_*`, `knock`, `zone`, `lock`, `split`, `bounce`, `ricochet`.
- Suoni dei colpi rifatti: ogni partenza ha corpo, coda e carattere del suo mondo (niente piu' modello unico sine+FM). I colpi dei boss e quelli aggiunti senza un suono proprio (`ESAUTO` in game.js: pungiglione, grandine, sporamadre, fuocodrago, frammento, abisso, grido, nota, lacrima, baccello, inchiostro, ferraglia, gemma) suonano da `esFire`, ognuno limitato nel tempo con `ok()` (le raffiche non si sommano).
- Voce dei boss: `SND.bossPl(pl)` (da `bsSpawn`) imposta `BP`; `bossVoice(k,p,t)` aggiunge sopra i suoni base (`bossShot/Call/Charge/Roar/Rise/Phase/Die`) uno strato per mondo: Divoraferro lamiera e idraulica, Serafino campane e coro freddo, Strangoliana legno e gorgoglio, Drago ossa e fiato di fuoco, Vespera coro e campane. Test: `tools/sfxt.py` (chiama tutti i suoni, controlla errori e stato del contesto).
- Attenzione ai nomi di classe CSS gia' usati globalmente (`.go`, `.st`): hanno rotto i riquadri durante lo sviluppo.
- Test: `__cg.efire(tipo|specie)` fa sparare subito, `__cg.es` (colpi, stati, zone, laser, sterzo, inceppo), `__cg.stA(k,t)`, `__cg.bsT('bossN')` (raffica del boss), `__cg.esGal(lista,z,y)`/`esGalClear()` (modelli in fila per i ritratti con `window.__cam`), `window.__stLog`.

## Dialoghi di Zarko (src_merchant)
- `ZK`: ~300 battute. Saluto `zGreet()` per priorita': prima sosta in assoluto (`first`, poi 2 battute in coda), prima sosta su un pianeta (`plFirst` + un consiglio, `SV.zpl`), boss appena battuto (`boss[pianeta]`), tutte le armi a secco (`dry`), salute critica/bassa (`crit`/`lowhp`), arma in uso scarica o in riserva (`dryCur`/`lowAmmo`), stati ancora attivi dei colpi nemici (`status[k]`); altrimenti scelta pesata tra saluto del pianeta (`hello`), battuta della zona del giro (`zone[WV.n]`), giro avanzato (`vet`), ricco/al verde (`rich`/`broke`), senza armatura (`noArmor`), armatura del pianeta (`homeArmor`), arma al Lv.10 (`maxW`), solo blaster (`onlyBlaster`), chiave mancante (`noKey`), fedelta' (`tierHi`).
- `zPick` evita le ultime 40 frasi (`ZH`); `zFmt` riempie `{arma} {armatura} {pianeta} {giro} {monete} {manca} {boss} {zona}`; `zSay(t,umore,{manca})`.
- Senza interazioni (`zIdle`, chiamata da `zkRig`; `zAct()` azzera l'attesa): prima le battute in coda `ZS.q`, poi fino a 3 per sosta (dopo 8 s, poi ogni 13 s) tra consigli del pianeta sui colpi nemici (`tip[pianeta]`), consigli generali (`tipGen`) e chiacchiere (`chat`).
- Oggetti: `zPitch` (piu' frasi per oggetto in `pitch`, coda `pitchSale` se in offerta o `pitchHome` se viene dal pianeta); acquisti `buy[k]`, `buy.evo3` (potere sbloccato), `big`, `lastCoins`; `poor` con `{manca}`; `reroll`/`rerollMany` (dal 3°); munizioni `rep`/`repBl`/`repAll`; prima apertura delle schede MUNIZIONI/ARMATURE per sosta (`tab`); colpetti sul fumetto `poke` → `pokeMore` (dal 4°) → `pokeMax` (dal 7°); congedo `bye`/`byeLow`/`byeDry`/`byeBoost`.
- Fumetto: `sayText` scrive a macchina con il resto della frase gia' presente ma invisibile (`.gh`): altezza finale subito, niente parole che saltano di riga.
- Test: `__cg.shopNow()` (ora fa anche atterrare la navicella, necessario perche' `zkRig` giri), `__cg.zs` (parlato, attesa, coda, battute in attesa).

## Lingue (italiano / inglese)
- REGOLA: ogni testo nuovo visibile al giocatore si scrive in entrambe le lingue. Nel codice `$t('italiano','english')` (anche dentro i template HTML: `${$t(..)}`); numeri con `NF(n)` (separatori della lingua); i decimali in italiano con la virgola, in inglese col punto.
- Dati (armi, armature, accessori, evoluzioni, zone, specie, bestiario, lore, monete, stati, colpi nemici, boss e varianti, scorte, fedelta', battute di Zarko): la versione inglese sta in `LGEN` (src/src_lang.js) con la STESSA struttura degli oggetti italiani. `applyLang()` scambia i campi con `lsw` (gli originali in una proprieta' nascosta `__it`); un campo nuovo nei dati va aggiunto anche in `LGEN`. Gli id e i ruoli restano chiavi italiane: a schermo i ruoli passano da `roleT`, le zone da `wvName()` (`wvKey()` = nome italiano, chiave di `ZK.zone`).
- `LGEN.ZK` deve avere gli stessi elenchi, le stesse lunghezze e gli stessi segnaposto di `ZK`: verifica con `__cg.langCheck()` (risponde `ok`). Le battute sono adattate, non tradotte alla lettera; termini fissi: Giro=Loop, Sosta=Pit stop (nella barra del percorso: SHOP), Corsa=Run, Varco=Gate, Diramazione=Detour, Mercante=merchant, "cingolato"="tread-head", PV=HP, DIF=DEF, ARMI=GUNS.
- HTML statico: `data-en` (testo), `data-enh` (con markup), `data-en-aria` (etichetta accessibile); `applyLang` salva l'italiano in `data-it`. Testi in CSS (`content:`) con la regola `html[lang=en]`. Uno script in testa a index.html sceglie la lingua gia' per la scritta di caricamento.
- Lingua: `SV.lang`; al primo avvio quella del browser, chi aveva gia' un salvataggio resta in italiano. Selettore LINGUA / LANGUAGE (`.lsel`, pulsanti `[data-lang=it|en]` con `aria-checked`, etichetta sempre in entrambe le lingue e icona a globo) in cima alle Opzioni della home e in fondo alla pausa; `renderOpts` aggiorna la scelta attiva; in pausa il cambio non chiude la pausa (`mNav` solo nel menu). `toWait(it,en)` ricorda il testo (`waitTx`) per riscriverlo al cambio di lingua; `setLang(l)` riscrive menu, opzioni, HUD, insegna 3D del chiosco (`r.signDraw`, "DA ZARKO" / "ZARKO’S").
- Test: `__cg.lang('en'|'it')`, `window.__txtLog=[]` registra avvisi (`T:`), banner (`B:`) e battute (`Z:`); script `tools/enscan.py` (raccoglie tutto il testo visibile in inglese e segnala parole italiane).


## Ferrox — bordi narrativi Halvar
- `fhBorder` sostituisce solo il ramo `rock` di `buildBorder`: 14 famiglie di diorami low-poly, geometrie statiche con colori per vertice generate da `fhGeometry` e memorizzate in `FHB.geo`. Un InstancedMesh per famiglia, un materiale opaco condiviso, nessuna nuova luce/texture/particella; si riciclano lungo i 170 m di `bdUpd`. Rotaie, segnalatori, barriere, tubi, relitti, carrelli, sfiati, trasportatori, derrick, tramogge, stratificazioni e dune. Densità specifica delle quattro zone, con fasce laterali a partire da 4,75 m; props preesistenti spostati oltre 18 m e limitati a 28. Gli altri pianeti e le meccaniche non cambiano. Il rosso vivo resta riservato al pericolo.


## Sound design della home
- `SND.home(k,arg)` usa sintesi Web Audio one-shot sui bus esistenti, con firma melodica comune e feedback differenziati per boot/hub/pianeti/hangar/arsenale/bestiario/opzioni, dossier, equip, lancio, toggle, volume e rotazione. `SND.homeMix(v)` smussa il gain della musica originale in base alla vista, senza riavviare la partitura. `mNav` suona solo per transizioni reali; click generico escluso dai controlli con cue dedicato. Nessun file audio, loop o timer nuovo. Rispetta mute e volumi, le chiamate durante le partite rimangono invariate.


## Bilanciamento armi Lv.10
- `WMAXDMG` contiene i bonus di maestria per tutte le 20 armi (+25%..+50% rispetto al precedente Lv.10). `wDmgScale(id,L)` è la fonte comune per danno base e schermata evoluzione. Livelli 1–9, cadenza, consumo, XP, prezzi, quantità di proiettili ed effetti speciali restano invariati. Bonus applicato una sola volta alla fonte del danno; si propaga ai proiettili, danni ad area e derivati che usano `wst`. Nessun reset dei salvataggi.


## Umbra — L’eco del Divino
- Tema originale `SONGS[4]` (audio.js): 32 battute in 12/8, 72 BPM corsa / 84 arena prima del bonus di ciclo; re minore, apertura in fa maggiore e Bbmaj7#11, sospensione su A7b9 verso la ripresa. Motivo A-D-F-E, contromelodia, sezioni I/A/B/C/R. `UMI` sintetizza archi, coro senza parole, organo, ottoni, campane e tamburi, sul bus musicale esistente. Versione menu più soffusa, arena più ritmica; altri temi e SFX invariati. Titolo aggiornato nella scheda pianeta IT/EN. Nessun asset audio esterno.


## Cache degli asset su GitHub Pages
- `index.html` usa `?v=<12 caratteri SHA del blob Git>` per `game.js` e `audio.js`, sia nei preload sia negli script. `build.py` rigenera le versioni dagli effettivi file. Quando si modifica direttamente un JS via GitHub API, aggiornare contestualmente entrambe le occorrenze del suo URL usando lo SHA del nuovo blob. Non cambiare origine o chiave localStorage: i salvataggi restano intatti. Un commit su main non garantisce da solo che Pages abbia terminato il deployment.


## Velocità rigiocabilità 1,5×
- `SV.runSpeeds` salva la scelta per pianeta (default 1×). `canFast(p)` richiede il pianeta successivo già sbloccato, non soltanto un record giro 5; Umbra resta 1× perché non ha un successore. Con flag DEV serve anche `SV.imp[p]`. Il selettore nella schermata Pianeti è bloccato finché non è disponibile. `runSpeed` è acquisito a ogni `startRun`, mantenuto durante la corsa e azzerato al ritorno al menu/game over. HUD sotto GIRO: doppia freccia verde e 1.5×, solo quando attivo. Il moltiplicatore si applica al dt di simulazione in play, non a menu, conto alla rovescia, mercante, evoluzione, musica o slow-motion. A 1,5× i sottopassi sono <=21 ms, il rendering resta al cap corrente; gli indicatori degli stati seguono il tempo simulato. Salvataggi esistenti compatibili. Nessun bonus a danni, XP o monete per evento.


## Armature di Nivalis, Viridia, Pyros e Umbra (rifatte da zero)
- `brina` = **Rifrattore Boreale** (EN Boreal Refractor), mezzo di soccorso degli osservatori: imbottiture trapuntate sui parafanghi, ramponi, fari da bufera, cannocchiali con lente esagonale sui fianchi (Lv.1), coperta termica (Lv.1), astrolabio con due anelli che girano sulla testa (Lv.2), prisma d'aurora sopra il muso (Lv.3, `R.wardO`: cornice esagonale, 6 sfaccettature `tri3` che crescono con la carica, nucleo). Potere `Lente di guardia`: `R.ward` 0..1 si ricarica in `WARD_T`=7 s (`wardTick`, nel ciclo di gioco), a carica piena `hurt()` annulla del tutto il colpo (ritorna 0, quindi niente stati) e chiama `wardBreak()` (schegge, croce di luce, PARATO, `SND.ward`, `HAPT.shield`); `SND.wardUp` a ricarica completa. Non vale sul danno nel tempo (`hurtDot`). Sostituisce il vecchio `frostNova`.
- `corteccia` = **Manto Simbionte** (EN Symbiote Mantle): placche di corteccia, radici e muschio sui parafanghi, fiori tossici (Lv.0), foglie a scaglie e baccelli di spore sui fianchi (Lv.1), cappello di muschio e felci arrotolate (Lv.2), due piante carnivore a otre sul dorso con coperchio a cerniera e liquido luminoso (Lv.3, si spalancano con `R.symK`). Potere `Fame di tossine` in `stApply`: durata e danno nel tempo x0,4, corrosione munizioni x0,5; ogni stato NUOVO chiama `symFeed()` (cura 3% della salute massima, ricarica .8 s, particelle, `SND.feed`, contatore `R.symN`). Sostituisce il Carapace Iride (niente piu' `iriKill`/`iriHUD`).
- `brace` = **Corazza della Fucina** (EN Forgeheart Plate): lastre di basalto con giunture di lava e sfiati (Lv.0), costole di drago sui fianchi e ciminiere (Lv.1), elmo cornuto con griglia (Lv.2), fucina nel costato sul dorso (Lv.3: nucleo che cresce con `R.heat`, braci). Potere `Cuore di fucina`: `forgeKill` in `killE` (+1, boss +3, solo uccisioni con arma, max `HEAT_MAX`=10), `hitE` moltiplica il danno delle armi per 1+3% a tacca; in `hurt` (colpo andato a segno) `forgeBurst()`: azzera il calore, danno ai nemici entro 5,5 (5% della vita a tacca, boss 0,6%) + bruciatura (`e.dot`), anelli, `SND.forge`. Sostituisce la riduzione delle esplosioni.
- `velo` = **Sudario Cremisi** (EN Crimson Shroud): drappi cremisi con orli a punte e cuciture menta sui parafanghi (Lv.0, pieghe che ondeggiano), drappo con croce ricamata sui fianchi (Lv.1), cappuccio a punta (Lv.2), due croci di luce e una stella sul dorso (Lv.3: accese se pronto, fioche dopo l'uso). Potere `Non ancora`: `R.lastS` (pronto a ogni `startCycle` e `startRun`); in `hurt` un colpo mortale chiama `lastStand()`: 1 PV, `R.inv`=2,5 s (in `hurt` ritorna 0 subito), croce di luce, 60% della vita ai nemici entro 7 (boss 5%), `SND.lastStand`. Sostituisce il rimbalzo del 30%.
- HUD: `#apHUD` nell'area degli stati, `apHUD()` da `hud()`: `.apw` 6 tacche della lente (`.rdy` piena), `.apc` foglia + stati divorati, `.apb` 10 tacche di calore, `.apv` croce (spenta quando usata). Azzerati in `startRun` (`R.ward=1`, `R.symN`, `R.symK`, `R.symCd`).
- Colori: Nivalis bianco smalto/blu notte con lenti ciano; Viridia corteccia/muschio con lime e rosa tossico (palette del pianeta).
- Test: `__cg.ap` (carica della lente, stati divorati, stati attivi, HUD), `__cg.hurtT(d)` per la lente, `__cg.stA(k,t)` per il simbionte (solo a partita avviata); ritratti con `tools/armshot.py out.png id lv pianeta`, prova numerica `tools/aptest.py` (lente e simbionte) e `tools/aptest3.py` (fucina e sudario; il tempo scorre solo a dito premuto, a dito alzato la partita e' in attesa).


## Arene: scenografie, emblemi e furia
- `arSet(pl)` (src_arena, cache `ARSET`): scenografia di fondo dietro il boss (gruppo in `walls`, z -26, scala .8), costruita una volta, registrata nel batcher, sale dal terreno con i pilastri (`arWallsAnim`, `wallsT/wallsDown`) e ha poche parti animate in `userData.an` (`spin`, `sway`, `bob`, `wave`, `flick`). Ferrox: Pozzo Halvar (castelli di estrazione con ruote a pulegge, ponte del nastro, barriera a strisce). Nivalis: osservatorio sepolto (cupola spaccata, telescopio, guglie, aurora). Viridia: cattedrale di radici (tronchi ad arco, chioma, liane con baccelli). Pyros: colosseo di brace (colonnato, bracieri, cascate di lava, stendardi). Umbra: riva del giudizio (semicerchio di croci menta, anello mezzo affondato, pietre sospese).
- `arEmblem(pl,mt)`: emblema additivo a terra (z -9) per pianeta (ingranaggio, fiocco esagonale, spirale di foglie, sole, stella a quattro punte), gira piano.
- Furia del boss (`b.ph>1` → `AR.rage`): le luci dei pilastri pulsano rosse, l'emblema gira piu' veloce e si accende, le parti `spin` della scenografia accelerano.
- Test: `tools/arshot.py 0,1,2,3,4 out.png` (arena con boss per pianeta).