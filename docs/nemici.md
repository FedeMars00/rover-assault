# Nemici, proiettili ed effetti di stato

## Leggibilità

1. **Rosso a terra = qui arriva il danno.** Nemici: un anello solo se in corsia e a z > -16 (tolti i triangoli sopra la testa e l'anello sotto i boss). Colpi: niente anello sotto il colpo; `rdShot` calcola dove attraversa z=0 (rimbalzo di `rifrazione`, `gravita`), ci mette l'anello nell'ultimo 1,2 s e una riga tratteggiata. Righe e anelli sullo stesso punto si fondono (`RD.xs`); con più di 8 colpi solo anelli. Parabole: anello fisso con uno interno che si riempie.

2. **Chi spara:** mentre carica (`e.chg`) diventa rosso (`rdTint`) e una riga scura cresce verso il rover (massimo 5). La vecchia linea in aria `e.aim` non si vede più.

3. **Colpi nemici, ognuno di chi lo lancia**: `ESB` in `src/src_read.js` dà a ogni colpo la forma del suo nemico (trapano, falcetto, zanna, corona, maschera, teschio, turibolo, ruota con l'occhio, astrolabio...). Di famiglia restano contorno rosso e un velo rosso leggero. Prova: `tools/rev/colpi_nemici.py`.

4. **Chi ti ha colpito:** `rdSrc` salva il nemico nel colpo, `rdHurt` disegna per mezzo secondo una riga chiara da lui al rover e lo fa lampeggiare. Non contro i boss.
5. **Stati sul rover, senza scritte:** brucia = fiamme e vita a scatti ogni 0,5 s (`dotHit`), lento = blocchi sui cingoli, inceppato = scintille o ghiaccio sulla canna, accecato = nube sulla torretta e velo lontano. **CORROSO tolto** (+25% di danno, non si vedeva): `STAL` manda `acido` su `veleno` e `risucchio` su `torpore`.
6. **Messaggi uno alla volta:** in corsa `toast` va in coda (`rdPush`/`rdMsg`): pericolo, avviso, buona notizia, resto; niente doppioni, massimo 4, scadono dopo 5 s; fermi durante titoli di zona, schede e ingressi. Le etichette nello stesso posto si sostituiscono.

- Costo: una InstancedMesh per le righe e una per i blocchi; draw call in corsa uguali a prima (140-175). Bot: Robigo 6/7, Manes 4/7, Persona 3/7, Augura 2/7.

## Preavvisi e luci

- **Preavvisi degli attacchi (28 dicembre 2026).** Ogni segnale deve essere leggibile dalla camera di gioco, coerente con il nemico e distinguibile dal proiettile in volo. Una sfera di carica è ammessa se rispetta queste condizioni.
- **Stato nella 7.7.0.** La vecchia sfera pulsante davanti alla bocca appariva bianca nella palette ed è stata rimossa. `charge()` in `game.js` restituisce un oggetto staccato dalla scena (`r.ch`). Restano le animazioni di carica di ogni specie (`e.chg`, canne che rinculano, anelli e antenne che accelerano, baccelli che si gonfiano) e i cerchi rossi a terra.
- Luce dei colpi nemici volutamente contenuta (richiesta dell'utente, due volte): `GLE` = colore x.95 (sotto la soglia del bloom), aloni a k*0.75*HDR (gaussiana: picco solo al centro), lampi di sparo/impatto con `eFlash` (= `SG.flash` al 55%, `EFL`), anche per le raffiche dei boss (src_arena). Non alzarli.
- Forma delle luci (richiesta dell'utente): MAI aloni a spigolo (box/oct/ico additivi). Tutte le luci dei colpi nemici passano da `SG` (un solo InstancedMesh di quad additivi con ShaderMaterial, una draw call, pool fisso di 480): `esHalo(g,c,k,sx,sy,sz,x,y,z,tl)` aggiunge al modello un `Object3D` (non una mesh, in `userData.sgl`) che `SG.sync()` disegna come cometa: testa tonda sfumata sulla punta + coda che si assottiglia all'indietro lungo la velocità proiettata sulla vista (lunghezza = parte allungata dell'alone + velocità x0,1 s, max 2,2 larghezze; `tl` 0 = solo tondo, masso .35, lamento 1.4). `userData.vis` = parte che ne comanda la visibilità. Scie, lampi e particelle degli stati sul rover: punti tondi `SG.add({...})` (stessa forma di FXG, `k` = intensità, `fade`), `sgGlow(...)` come `fx.glow`, `SG.flash`, scintille `sgSpark` (come `fx.spark`). Il materiale è `DoubleSide`: la base della cometa (X = Y x vista) ha la normale che punta via dalla camera, senza DoubleSide non si vede nulla. Il quad è spostato verso la camera di 0,2 larghezze perché il corpo del colpo non copra la testa. `SG.update` accanto a FXG, `SG.sync(vdt)` dopo `scene.updateMatrixWorld()`, `SG.clear()` con FXG. Test: `__cg.sg` (istanze), `__cg.sgR` (rapporti lunghezza/larghezza delle comete).

## Oggetti che cadono dall’alto

- Una cosa sola per tutto il gioco, in `src_arena.js`: `HZB` (forme), `arObj`, `arFall` (caduta in diagonale con scia), `arLand` (impatto), `arStick` (resta piantato, poi affonda). La usano arene, canyon, tempesta di Favilla, `rain` dei boss, salto di Deriva, pioggia di schegge del Rosone (`foShard`). Mai più colonne di luce.
- Robigo scheggia di roccia, Manes lama di ghiaccio, Persona totem dipinto che gira come un seme d'acero, Favilla masso incandescente, Augura penna di serafino con l'occhio. Contorno rosso come gli altri colpi nemici (`rdHull`), cerchio rosso solo dove arriva il danno. Tempi, raggio e danno invariati.
- I filamenti di Numen (`vfTick`) e i fulmini della tempesta di Augura erano già nuovi. Prova: `tools/rev/cadute.py out.jpg`, `__cg.cade(x,ritardo)`.

## Guardiani

`src/src_guard.js` (marcatori `GU`). Tappa `mini`. Vita 700 (era 560), `Tn` 20 (era 16); metà vita: 1,15 s di furia, poi avvisi del 10% più corti e pause più brevi. Tra una mossa e l'altra, ogni due attese, una raffica leggera (`foVolley`).

| Pianeta | Guardiano | Mosse (`GUM[pl]`) |
|---|---|---|
| Robigo | Tessidune, ragno del deserto | la tela ti tira verso il cerchio, poi arriva un masso; due pareti di roccia si chiudono e lasciano un varco; calpestio con le zampe davanti |
| Manes | Soffione, fiore di ghiaccio | bolle che rimbalzano; fila di lastre che si alza e cade con una lastra mancante; prisma, due raggi a forbice col varco che si sposta |
| Persona | Rovo Matrigno, fiore carnivoro | croce di spine (due fruste); radici cercatrici sottoterra; morso col collo che si allunga, tre volte. A metà vita due figlie (`mini2b`) che attaccano a turno (`e.dly`) |
| Favilla | Chelamaglio, granchio di basalto | martellate con la chela, quattro corsie una dopo l'altra; masso legato a un filo di magma (percorso a U); fiato di fornace, centro e lati alternati |
| Augura | Trino, tre maschere | trittico, tuffi in fila; pendolo, raggi paralleli che oscillano; costellazione, linee tra le stelle. Le copie (`mini4b`) si rimescolano ogni due mosse, il vero ha il cuore bianco |

- Tessidune, Soffione e Chelamaglio (7.8.1) hanno il disegno approvato dall'utente e nomi proposti da Claude. Hanno sostituito Magnete, Vetraio e Fucinatore: mosse, tempi, danni e collisioni (`GUM`) sono gli stessi, sono cambiati `GUB`, `GUA` e `GUO`. Il Soffione sboccia da una crepa.
- I nomi stanno sotto le 12 lettere circa: accanto, nella barra della vita, c'è «Guardiano della strada».
- Collisione: SOLO `fz*` (rosso = colpisce), avvisi `guT(e)`; contatto continuo `guBurn`. Oggetti: `guThrow` (lancio con arco o rimbalzi), `guOwn`/`guFree` (pezzi della mossa), `GUO` (geometrie). Tutto si libera con `guEnd`/`guThClear`/`foClear`.
- Animazioni `GUA[pl]`: arti a due ossa `guLeg`, collo e fruste `guRope`, `e.tchg` = carica, `e.dth` = crollo (1,25 s, `GU.cr`). Entrate in `guIntro`. `guWarm` crea i modelli prima della corsa: nessuno scatto.

## Specie per pianeta

**Regole dell'utente (dicembre 2026).** Nessun nemico umanoide in tutto il gioco, tranne la tribù delle maschere di Persona. Su Robigo niente ferro né meccanica. Gli id restano quelli di sempre: servono ai salvataggi.

- Specie per pianeta: `SPEC`, `SPX` (pianeta → ruolo → specie), `spDef`, `buildSpecies`, `spOf`. I ruoli di gioco restano `scarabeo`, `sciame`, `corazzato`, `torretta`, `bombarda`; `e.sp` è la specie, `e.pk` la chiave del pool, `e.bid` l'id del bestiario.

### Augura · creature degli abissi

- `src/src_umbra.js` (marcatori `UM`, palette `ABC`), dalla 7.8.0. Approvate dall'utente: `scheggia`=Pesce lanterna, `lucciole`=Krill luminoso (uno più due compagni piccoli: si legge come nuvola), `monolite`=Nautilo (la spirale si vede di tre quarti, `r.sh` gira da sola), `prisma`=Anemone (si chiude a pugno in carica, si spalanca allo sparo), `ombra`=Manta notturna.
- Speciali convertiti per coerenza (proposta di Claude, da confermare): `spettro`=Medusa fantasma (si stringe in un filo, `e.op`), `obelisco`=Corallo madre (polipo in cima a quota 3,05 come i fili di `bxPre`), `occhio`=Calamaro faro (apre le braccia quando mira; il gruppo rosso della corsia resta in `src_bestiary.js`).
- Luci verde lime, rosa e ambra. Il menta diventa ciano sulla tavolozza, che è del giocatore: non usarlo.

### Favilla · creature del magma

- `src/src_pyros.js` (marcatori `PY`), dalla 7.8.0. Approvate dall'utente: `tizzone`=Salamandra di lava, `faville`=Falena di brace, `basaltoide`=Tartaruga di ossidiana, `fumarola`=Conetto rabbioso, `cenerario`=Bolla di magma. Speciali convertiti per la regola «zero umanoidi» (disegno di Claude, da confermare): `magmite`=Murena di lava (sotto terra resta fuori la pinna), `golem`=Bue vulcano, `fenice`=Fenice.
- Corpi chiari o con crepe accese su strada quasi nera. Il Bue conserva `r.plates` (4) e `r.cracks` (1): `bxCrack` li spegne e li accende a metà vita.

### Persona · la tribù delle maschere di legno

- `src/src_viridia.js` (marcatori `VR`). Id invariati: `smeraldina`=Samaro (appeso a un seme che gira), `moscerini`=Mascherina urlante, `testuggine`=Mascherone, `spinarola`=Totem litigioso, `vescicola`=Mongolfiera di zucca; speciali `mantide`=Danzalama, `sporangio`=Balia delle spore, `sporina`=Piccino, `carnivora`=Maschera carnivora.
- `vrMask(a,{k,w,h,c,c2,c3,br,e,m,cr...})` disegna qualunque maschera: sagoma, sopracciglia, bocca, foglie in testa. Il carattere sta lì: cambiare quei parametri, non aggiungere pezzi.
- CREATURE SPECIALI: `SPB[tipo]={build(g,r),an(e,dt,yy,vz),spawn(e)}` (dichiarato in `src_ferrox.js`) sostituisce modello e animazione; il comportamento resta in `src_bestiary.js` (`bxBeh`). Il bestiario usa lo stesso `an`: niente particelle se `e.pv`, e i campi del comportamento possono mancare.
- Dalla 3.9.0 `buildEnemy` toglie l'ombra alle parti luminose e a quelle in `FENS` per tutti i nemici.

### Manes · cristalli

- `src/src_nivalis.js` (marcatori `NV`, palette `CRC`, cristallo `crP`), dalla 7.8.0. Approvate dall'utente: `brinalide`=Cristallo errante, `nevischio`=Nube di schegge, `zannagelo`=Granchio dei ghiacciai, `guglia`=Stalagmite viva, `aurelia`=Medusa di ghiaccio.
- Blu pieno alla base, punta quasi bianca, nucleo rosa acceso. Mai ottaedri né bipiramidi, che restano fuori dalla famiglia di Candore.
- `ENEMY.wy` = quota del segnale rosso di pericolo sopra i nemici alti. I colpi che partono da più di 1 m scendono da soli (`esStep`).
- `fePart` con sole parti luminose fa un disegno solo. Test: `ense.py` (da vicino), `enrun.py` (in gioco, draw call), `bxp.py` (schede del bestiario, con `REPO=/home/claude/dev`).

### Robigo · creature del deserto

- `src/src_ferrox.js` (marcatori `FE`, palette `FED`), dalla 7.8.0. Approvate dall'utente: `ferrocola`=Scarabeo delle dune, `limaglia`=Locusta, `trivellone`=Scarabeo macigno (le due metà della roccia si alzano in carica), `sentinella`=Scorpione sepolto (spara con la coda), `zavorra`=Formicaleone (palla di sabbia rovente dall'alto).
- Tecnica: ogni parte mobile è UNA geometria a colori per vertice (`fePart(r,id,...)`, creata una volta e condivisa) + un'eventuale figlia luminosa (`FE.gm`). Il materiale di `feMat` fa lampeggiare tutto il corpo quando è colpito. `FENS` = parti piccole che non proiettano ombra. Lastre ritagliate con `fePlate(punti, spessore)`.
- Animazioni: `feHit` = sussulto quando è colpito, `feChg` = carica (il macigno si apre, la coda si tende, il formicaleone si inclina), `e.rc.x` = contraccolpo.
- `SPEC[id].mv(e,dt,vz)` = velocità della specie con media INVARIATA (non cambia la difficoltà): lo scarabeo delle dune a 15 m si impenna 0,42 s e poi scatta, la locusta pulsa, il macigno va a passi, il formicaleone a battiti.
- Colori (`FED`): marroni poco saturi. I marroni rossicci illuminati finiscono sul rosso della tavolozza, i grigi chiari sul rosa. Rossi solo gli occhi.
- Test: `python3 tools/rev/enshot.py out.jpg 0` = ritratti dei cinque ruoli in quattro pose; `__cg.enPose(o,n,dt)`, `__cg.lastE()`, `__cg.killAll()`, `window.__cam`; `window.__still=1;window.__nosp=1` = il rover non si muove e non arrivano ondate.

## Inseguimenti

- Scelte dell'utente: solo le creature degli inseguimenti (guardiani e boss delle arene restano com'erano); mosse col corpo, che ti seguono e che trasformano la strada; NIENTE mossa speciale a metà vita; colpito solo lo SCAFO del rover (cingoli e armi laterali no); collisione precisa solo negli inseguimenti.
- `FOM[pianeta][0..2]` in `src/src_foes.js`: Armadillo = rimbalzo a zigzag, scossa delle corsie, spine a ventaglio; Rosone = carica diagonale, pioggia di petali, fioritura; Scolopendra = trenata a serpentina, arco (varco sotto la pancia), uova (si rompono a colpi); Salamandra = balzo, fiammata che insegue, colata di lava; Manta = volo radente, marea con varco, ombra sotto la strada. Il vecchio attacco comune (colpo su mezza strada + ventaglio) non c'è più.
- **Armadillo (Robigo, rifatto nella 8.13.0, scelto dall'utente fra tre bozze).** Corazza scura a due scudi (`r.fs`, `r.rs`) con quattro fasce mobili (`r.bn`), cinque file di spine chiare (`r.sk`), testa a cuneo, coda ad anelli, zampe a due ossa. `foArma`: `r.cu` 0 cammina, 1 è la palla vera `r.bl`, che subentra a metà della chiusura.
  - Rimbalzo: scende a zigzag da un bordo all'altro (`foZig`, `foZigZ`) e attraversa la riga del rover dove punta il rosso.
  - Scossa: si impenna e pesta, quattro corsie si spaccano una dopo l'altra (`foCrack`, lastre `FSL`), una resta libera.
  - Ventaglio: spine `FSP` su corsie pari e dispari alternate. Il rosso resta fermo finché le spine non sono passate: segnare subito il lancio dopo portava il giocatore sotto quelle in volo.
  - Misure del bot (`chsim.py`, tappa 1 / tappa 3): 15 / 23 danni, 31 / 36 s. Prima 14 / 30 danni, 35 / 41 s. Vita (430) e danno (16) invariati.
- **Rosone (Manes, 7.8.0, disegno approvato dall'utente, nome proposto da Claude).** Ruota di dodici schegge attorno a un nucleo acceso. In corsa rotola (`r.wh`); per le mosse 1 e 2 si gira verso il rover e si apre a fiore (`e.op`, `r.fc`), le schegge lanciate spariscono e ricrescono (`h.sc`). Mosse, tempi, danni e collisioni sono quelli del vecchio Cervo di Vetro.
- `foBag`: sacchetto mescolato, tutte e tre prima di ripetere. Una mossa è `(e,dt)=>true quando finisce`; `foPh(e,n)` cambia fase, `e.mt` tempo nella fase, `e.fv` verso, `e.jy` quota, `e.rep` ripetizioni (0/1/2 con `cycle`), `foAim` mira che segue solo nel primo 42% dell'avviso e poi si ferma.
- COLLISIONE: `RVX` .42 x `RVZ` .46 = scafo misurato sul modello. Disegno e colpo usano la stessa forma: `fzRect`/`fzBand`/`fzDisc` (disegno a fotogramma, 4 InstancedMesh in tutto, spente da `fzHide`) e `fzOver`/`fzOverD`. Un colpo per passaggio (`e.hd`). Ostacoli con `px:1` (`w`,`hz` = mezze misure vere; `tick` = danno ripetuto della lava). Se si cambia la forma di una creatura, cambiare la stessa misura in entrambi.
- `e.z` può arrivare a 15: le creature passano dietro la camera e tornano (limite di eliminazione 40 solo per `fo`+`mid`). La Manta immersa ha `e.inv`.
- L'avviso è più coprente degli altri (`FZ.fm.opacity` .5-.88): su Manes e Persona un rosso tenue diventava rosa o marrone. `PTOB.onda` è già dell'attacco del boss di Robigo: l'onda della Manta si chiama `marea`.
- Test: `chshot.py out.jpg pianeta mossa [passo]` (fotogrammi), `chhit.py` (bordo esatto del colpo), `chsim.py N pianeti` (danno medio col bot; `FOM=0..2` una sola mossa). `window.__fom` forza la mossa. Misure bot (tappa 1 / tappa 3): da 3-14 a 10-21 danni per inseguimento, come la 3.3.0.

## Proiettili e stati sul rover

- I colpi comuni sono un pezzo di chi li lancia (`ESB` in `src_read.js`): sasso, pungiglione e palla di sabbia su Robigo; cristalli e ghiaccioli su Manes; scudo di ossidiana, lapillo, goccia e masso di magma su Favilla; perla d'inchiostro, aculeo, bolla d'inchiostro e piccola medusa su Augura. Traiettorie, danni ed effetti non sono cambiati nella 7.8.0.
- **Scoppi (approvato dall'utente, 8.12.0).** Ogni bomba lanciata ad arco scoppia a retino nella propria materia: `colata` sabbia, `bolla` acido, `lapillo` e `meteora` lava, `cenere` cenere, `ombra` inchiostro, `inchiostro` (pezzi di Dilago) gelatina; anche `masso` a contatto. Raggio, danno, pozze e cerchi di pericolo invariati. Funzioni in [Grafica](grafica.md#colpi-e-dissolvenza-vx), prova `tools/rev/bombe.py`.
- Struttura di un proiettile: `mk` (modello con primitive GEO, parti luminose `GLE` più tenui di GL perché il bagliore non diventi una macchia, alone morbido `esHalo(...)` in `userData.h`, anello scuro `esRim` sui colpi tondi), `init`, `mv` (traiettoria), `an` (animazione), `tr` (scia, dimezzata senza effetti visivi), `fire`, `hit(s,ok)` o `land(s,hit)` per le parabole (`esLob`: punto d'arrivo nel riferimento del rover, `esLand()` un po' avanti in corsa così la pozza scorre verso il rover). `sc` scala, `hw`/`hy` area d'impatto, `ex` esplosivo, `rg` cerchi di pericolo propri. Il cerchio rosso a terra resta per tutti (sul punto d'arrivo per le parabole, sul bordo per le zone).
- Zone a terra (`ZN`/`EZ`/`esZone`): lava, acido, cenere, vuoto; scorrono col terreno, rinnovano lo stato e fanno danno nel tempo finché il rover è dentro. Coda di azioni `EQ`/`esQ` (raffiche), laser `ELZ`. `esClear()` e `stReset()` in `clearWorld`.
- `stApply` rinnova un effetto già presente. Possono coesistere due stati, il terzo sostituisce il più vecchio. `stTick` gestisce sterzo lento, danno nel tempo, rallentamento dell’arma e riduzione della vista. La vista è limitata per un massimo di 1,5 s. Sui primi due pianeti gli stati durano al massimo 3 s per applicazione.
- `stFirst` presenta l’effetto alla prima comparsa. I riquadri `#sts` sotto la vita mostrano icona, nome e durata. `stChip` aggiorna la barra se la scadenza si allunga di oltre 0,3 s. Per gli effetti sul modello vedere [Leggibilità](#leggibilità).
- Bestiario: sezione ATTACCO nel dossier completo (`bxAtk`, nome e descrizione del colpo + effetto `ESEF`).
- Test: `__cg.efire(tipo|specie)` fa sparare subito, `__cg.es` (colpi, stati, zone, laser, sterzo, inceppo), `__cg.stA(k,t)`, `__cg.bsT('bossN')` (raffica del boss), `__cg.esGal(lista,z,y)`/`esGalClear()` (modelli in fila per i ritratti con `window.__cam`), `window.__stLog`.
