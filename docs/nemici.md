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

- Una cosa sola per tutto il gioco, in `src_arena.js`: `HZB` (forme), `arObj`, `arFall` (caduta in diagonale con scia), `arLand` (impatto), `arStick` (resta piantato, poi affonda). La usano arene, canyon, tempesta di Favilla, `rain` dei boss, salto di Deriva, pioggia di schegge del Cervo di Vetro (`foShard`). Mai più colonne di luce.
- Robigo dente di trivella, Manes lama di ghiaccio, Persona totem dipinto che gira come un seme d'acero, Favilla masso con la catena spezzata, Augura penna di serafino con l'occhio. Contorno rosso come gli altri colpi nemici (`rdHull`), cerchio rosso solo dove arriva il danno. Tempi, raggio e danno invariati.
- I filamenti di Numen (`vfTick`) e i fulmini della tempesta di Augura erano già nuovi. Prova: `tools/rev/cadute.py out.jpg`, `__cg.cade(x,ritardo)`.

## Guardiani

`src/src_guard.js` (marcatori `GU`). Tappa `mini`. Vita 700 (era 560), `Tn` 20 (era 16); metà vita: 1,15 s di furia, poi avvisi del 10% più corti e pause più brevi. Tra una mossa e l'altra, ogni due attese, una raffica leggera (`foVolley`).

| Pianeta | Guardiano | Mosse (`GUM[pl]`) |
|---|---|---|
| Robigo | Magnete, granchio-gru | attrazione + rottame scagliato; morsa di rottami dai due lati con un varco; calpestio con le zampe davanti |
| Manes | Il Vetraio, canna da soffio | bolle incandescenti che rimbalzano; vetrata che si alza e cade con una lastra mancante; prisma, due raggi a forbice col varco che si sposta |
| Persona | Rovo Matrigno, fiore carnivoro | croce di spine (due fruste); radici cercatrici sottoterra; morso col collo che si allunga, tre volte. A metà vita due figlie (`mini2b`) che attaccano a turno (`e.dly`) |
| Favilla | Il Fucinatore, gigante con la fornace nel petto | martellate, quattro corsie una dopo l'altra; incudine alla catena (percorso a U); fiato di fornace, centro e lati alternati |
| Augura | Trino, tre maschere | trittico, tuffi in fila; pendolo, raggi paralleli che oscillano; costellazione, linee tra le stelle. Le copie (`mini4b`) si rimescolano ogni due mosse, il vero ha il cuore bianco |

- Collisione: SOLO `fz*` (rosso = colpisce), avvisi `guT(e)`; contatto continuo `guBurn`. Oggetti: `guThrow` (lancio con arco o rimbalzi), `guOwn`/`guFree` (pezzi della mossa), `GUO` (geometrie). Tutto si libera con `guEnd`/`guThClear`/`foClear`.
- Animazioni `GUA[pl]`: arti a due ossa `guLeg`, collo e fruste `guRope`, `e.tchg` = carica, `e.dth` = crollo (1,25 s, `GU.cr`). Entrate in `guIntro`. `guWarm` crea i modelli prima della corsa: nessuno scatto.

## Specie per pianeta

- Specie per pianeta: `SPEC`, `SPX` (pianeta → ruolo → specie), `spDef`, `buildSpecies`, `spOf`. I ruoli di gioco restano `scarabeo`, `sciame`, `corazzato`, `torretta`, `bombarda`; `e.sp` è la specie, `e.pk` la chiave del pool, `e.bid` l'id del bestiario.

### Augura · occhi e anelli

- `src/src_umbra.js` (marcatori `UM`). Id invariati: `scheggia`=Sbircione, `lucciole`=Monocolo, `monolite`=Carro vegliante (ruote che rotolano alla velocità vera), `prisma`=Astrolabio inquieto (anelli che si allineano a bersaglio prima dello sparo), `ombra`=Serafino timido (scopre l'occhio per lanciare); speciali `spettro`=Occhiolino, `obelisco`=Burattinaia, `occhio`=L'Insonne (l'aureola scende e diventa mirino).
- Un occhio protagonista per creatura: `umEye` (bulbo), `umLid` + `umLd(sopra, sotto, apertura)` (palpebre: mezze sfere che ruotano, 0 chiuse, 1 aperte), `umBl(t, fase, ritmo)` (battito), `umRing`, `umEy2` (occhietti senza luce), `umWg` (ala di piume verticale), `umHand`. Lo sguardo punta un po' verso l'alto (`rotation.x` negativo): la camera sta sopra.
- Le parti fuse non possono sfumare: Occhiolino sparisce chiudendo le ante e stringendosi in una fessura (`e.op`), niente materiali trasparenti.
- La Burattinaia tiene l'occhio a quota 3,05 come i fili di `bxPre`; il gruppo rosso della corsia dell'Insonne (`userData.warn`) resta in `src_bestiary.js`.

### Favilla · demoni di cenere

- `src/src_pyros.js` (marcatori `PY`). Id invariati: `tizzone`=Ghignetto, `faville`=Teschietto ardente, `basaltoide`=Carceriere (gira la palla incatenata e la lancia), `fumarola`=Il Sepolto, `cenerario`=Sacrestano di cenere (turibolo a pendolo); speciali `magmite`=Scavafosse (sotto terra resta fuori solo la lama), `golem`=Colosso in catene, `fenice`=Arpia di brace.
- Cenere CHIARA (`PYC.as/al`) su strada quasi nera; corna d'osso con la punta rovente (`pyHorn`), catene ferme `pyChain`, occhi `pyEye`. Le ali rosse sono membrane scure (`br`): non schiarirle, finirebbero sul rosso del pericolo.
- Il Colosso conserva `r.plates` (4) e `r.cracks` (1): `bxCrack` li spegne e li accende a metà vita.

### Persona · la tribù delle maschere di legno

- `src/src_viridia.js` (marcatori `VR`). Id invariati: `smeraldina`=Samaro (appeso a un seme che gira), `moscerini`=Mascherina urlante, `testuggine`=Mascherone, `spinarola`=Totem litigioso, `vescicola`=Mongolfiera di zucca; speciali `mantide`=Danzalama, `sporangio`=Balia delle spore, `sporina`=Piccino, `carnivora`=Maschera carnivora.
- `vrMask(a,{k,w,h,c,c2,c3,br,e,m,cr...})` disegna qualunque maschera: sagoma, sopracciglia, bocca, foglie in testa. Il carattere sta lì: cambiare quei parametri, non aggiungere pezzi.
- CREATURE SPECIALI: `SPB[tipo]={build(g,r),an(e,dt,yy,vz),spawn(e)}` (dichiarato in `src_ferrox.js`) sostituisce modello e animazione; il comportamento resta in `src_bestiary.js` (`bxBeh`). Il bestiario usa lo stesso `an`: niente particelle se `e.pv`, e i campi del comportamento possono mancare.
- Dalla 3.9.0 `buildEnemy` toglie l'ombra alle parti luminose e a quelle in `FENS` per tutti i nemici.

### Manes · mostri non boss = statue risvegliate

- Scelte dell'utente (valgono per i quattro pianeti rifatti dopo Robigo): tono minaccioso, inquietante, maestoso, ma anche buffo e strano; solo piccoli tocchi al movimento; rifare anche le creature speciali.
- `src/src_nivalis.js` (marcatori `NV`), stessa tecnica di Robigo. Id invariati: `brinalide`=Strige di pietra, `nevischio`=Sole spento, `zannagelo`=Leone della soglia, `guglia`=Regina assisa, `aurelia`=Vittoria senza volto.
- Regola del disegno: statue rotte, i pezzi NON si toccano e li tiene insieme una luce viola nelle fessure; pietra scura (`NVC`, su strada chiara le tinte medie diventano bianche), neve in alto, occhi rosa.
- `ENEMY.wy` = quota del segnale rosso di pericolo sopra i nemici alti (prima finiva sul volto). I colpi che partono da più di 1 m scendono da soli (`esStep`).
- `fePart` con sole parti luminose fa un disegno solo. Test: `ense.py` (da vicino), `enrun.py` (in gioco, draw call), `bxp.py` (schede del bestiario).

### Robigo · mostri non boss = insetti di rottami

- Scelte dell'utente: tutti insetti, metà animale e metà macchina (sagoma animale, pezzi riconoscibili), minacciosi, solo piccoli tocchi al movimento. NIENTE droni a 4 eliche.
- Sorgente `src/src_ferrox.js` (marcatori `FE`). Id invariati per i salvataggi: `ferrocola`=Ronzone (vespa, trapano come pungiglione), `limaglia`=Mosca Limaglia (ali = mezze lame di sega), `trivellone`=Scarabeo Frantoio (cofani che si aprono, corno-cannone, rullo in bocca, zampe in due tripodi), `sentinella`=Mantide Vedetta (tubi, falci seghettate, ali con occhi dipinti), `zavorra`=Falena Fornace (caldaia, collare di punte, uova di brace; `my:-.42` = il colpo parte dalla pancia).
- Tecnica: ogni parte mobile è UNA geometria a colori per vertice (`fePart(r,id,...)`, creata una volta e condivisa) + un'eventuale figlia luminosa (`FE.gm`). Il materiale di `feMat` fa lampeggiare tutto il corpo quando è colpito. `FENS` = parti piccole che non proiettano ombra. Lamiere ritagliate con `fePlate(punti, spessore)`.
- Animazioni: `feHit` = sussulto quando è colpito, `feChg` = carica (scarabeo apre i cofani, mantide spalanca le ali, falena mostra la pancia), `e.rc.x` = contraccolpo.
- `SPEC[id].mv(e,dt,vz)` = velocità della specie con media INVARIATA (non cambia la difficoltà): la vespa a 15 m si impenna 0,42 s e poi scatta, la mosca pulsa, lo scarabeo va a passi, la falena a battiti.
- Colori (`FEC`): le ruggini devono essere poco sature (`0x5a3420`, `0x8a5230`): 0x6e2611 e 0x8a3a1a illuminate finiscono sul ROSSO della palette, 0x0a6f88 sul ciano del rover; grigi chiari o lucidi sul rosa. Rossi solo gli occhi.
- Test: `python3 tools/rev/enshot.py out.jpg 0` = ritratti dei cinque ruoli in quattro pose; `__cg.enPose(o,n,dt)`, `__cg.lastE()`, `__cg.killAll()`, `window.__cam`; `window.__still=1;window.__nosp=1` = il rover non si muove e non arrivano ondate.

## Inseguimenti

- Scelte dell'utente: solo le creature degli inseguimenti (guardiani e boss delle arene restano com'erano); mosse col corpo, che ti seguono e che trasformano la strada; NIENTE mossa speciale a metà vita; colpito solo lo SCAFO del rover (cingoli e armi laterali no); collisione precisa solo negli inseguimenti.
- `FOM[pianeta][0..2]` in `src/src_foes.js`: Falciatrice = rullata, taglio, denti; Cervo = carica diagonale, pioggia di corna, galoppo di ghiaccio; Scolopendra = trenata a serpentina, arco (varco sotto la pancia), uova (si rompono a colpi); Salamandra = balzo, fiammata che insegue, colata di lava; Manta = volo radente, marea con varco, ombra sotto la strada. Il vecchio attacco comune (colpo su mezza strada + ventaglio) non c'è più.
- `foBag`: sacchetto mescolato, tutte e tre prima di ripetere. Una mossa è `(e,dt)=>true quando finisce`; `foPh(e,n)` cambia fase, `e.mt` tempo nella fase, `e.fv` verso, `e.jy` quota, `e.rep` ripetizioni (0/1/2 con `cycle`), `foAim` mira che segue solo nel primo 42% dell'avviso e poi si ferma.
- COLLISIONE: `RVX` .42 x `RVZ` .46 = scafo misurato sul modello. Disegno e colpo usano la stessa forma: `fzRect`/`fzBand`/`fzDisc` (disegno a fotogramma, 4 InstancedMesh in tutto, spente da `fzHide`) e `fzOver`/`fzOverD`. Un colpo per passaggio (`e.hd`). Ostacoli con `px:1` (`w`,`hz` = mezze misure vere; `tick` = danno ripetuto della lava). Se si cambia la forma di una creatura, cambiare la stessa misura in entrambi.
- `e.z` può arrivare a 15: le creature passano dietro la camera e tornano (limite di eliminazione 40 solo per `fo`+`mid`). La Manta immersa ha `e.inv`.
- L'avviso è più coprente degli altri (`FZ.fm.opacity` .5-.88): su Manes e Persona un rosso tenue diventava rosa o marrone. `PTOB.onda` è già dell'attacco del boss di Robigo: l'onda della Manta si chiama `marea`.
- Test: `chshot.py out.jpg pianeta mossa [passo]` (fotogrammi), `chhit.py` (bordo esatto del colpo), `chsim.py N pianeti` (danno medio col bot; `FOM=0..2` una sola mossa). `window.__fom` forza la mossa. Misure bot (tappa 1 / tappa 3): da 3-14 a 10-21 danni per inseguimento, come la 3.3.0.

## Proiettili e stati sul rover

- Struttura di un proiettile: `mk` (modello con primitive GEO, parti luminose `GLE` più tenui di GL perché il bagliore non diventi una macchia, alone morbido `esHalo(...)` in `userData.h`, anello scuro `esRim` sui colpi tondi), `init`, `mv` (traiettoria), `an` (animazione), `tr` (scia, dimezzata senza effetti visivi), `fire`, `hit(s,ok)` o `land(s,hit)` per le parabole (`esLob`: punto d'arrivo nel riferimento del rover, `esLand()` un po' avanti in corsa così la pozza scorre verso il rover). `sc` scala, `hw`/`hy` area d'impatto, `ex` esplosivo, `rg` cerchi di pericolo propri. Il cerchio rosso a terra resta per tutti (sul punto d'arrivo per le parabole, sul bordo per le zone).
- Zone a terra (`ZN`/`EZ`/`esZone`): lava, acido, cenere, vuoto; scorrono col terreno, rinnovano lo stato e fanno danno nel tempo finché il rover è dentro. Coda di azioni `EQ`/`esQ` (raffiche), laser `ELZ`. `esClear()` e `stReset()` in `clearWorld`.
- `stApply` rinnova un effetto già presente. Possono coesistere due stati, il terzo sostituisce il più vecchio. `stTick` gestisce sterzo lento, danno nel tempo, rallentamento dell’arma e riduzione della vista. La vista è limitata per un massimo di 1,5 s. Sui primi due pianeti gli stati durano al massimo 3 s per applicazione.
- `stFirst` presenta l’effetto alla prima comparsa. I riquadri `#sts` sotto la vita mostrano icona, nome e durata. `stChip` aggiorna la barra se la scadenza si allunga di oltre 0,3 s. Per gli effetti sul modello vedere [Leggibilità](#leggibilità).
- Bestiario: sezione ATTACCO nel dossier completo (`bxAtk`, nome e descrizione del colpo + effetto `ESEF`).
- Test: `__cg.efire(tipo|specie)` fa sparare subito, `__cg.es` (colpi, stati, zone, laser, sterzo, inceppo), `__cg.stA(k,t)`, `__cg.bsT('bossN')` (raffica del boss), `__cg.esGal(lista,z,y)`/`esGalClear()` (modelli in fila per i ritratti con `window.__cam`), `window.__stLog`.
