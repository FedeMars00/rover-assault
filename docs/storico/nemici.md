# Segnali ed effetti precedenti

**Archivio.** Questi appunti possono contenere indicazioni superate. Consulta la scheda corrente [«Nemici, proiettili ed effetti di stato»](../nemici.md) o torna allo [storico](README.md).

## Leggibilita'

[Fonte alla riga 10](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/nemici.md#L10)

>    Prima: **Colpi nemici, una famiglia:** corpo rosso, cuore chiaro, contorno nero (`rdHull`, guscio BackSide) su tutti i pianeti; l'anellino colorato (`ESART`) dice l'effetto. Colpi propri dei boss: aspetto loro, contorno rosso.
> 7. **Meno rumore:** esplosioni dimezzate addosso al rover (`full` le lascia intere), anelli degli effetti color polvere per strada (`ifxAdd`), meno detriti e fumo, macchie delle strade piu' tenui (`OPE`), strada di Manes piu' scura, emblemi delle arene tolti.

## Guardiani della strada

[Fonte alla riga 34](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/nemici.md#L34)

> - Misure: 103-130 draw call durante il guardiano (prima 90-106), aggiornamento .04-.07 ms. Bot: danno medio 13-27 alla tappa 2, 25-57 alla tappa 4; durata 21-25 s e 25-40 s (prima 17-22 e 21-40). Corse complete: Ferrox 15/24, Nivalis 10/24, Viridia 8/24, Pyros 8/24, Umbra 6/24.

## Colpi nemici dedicati

[Fonte alla riga 79](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/nemici.md#L79)

> - Ogni nemico che spara ha un proiettile proprio: campo `sk` nei dati (`spDef` per le 15 specie che sparano, `ENEMY` di carnivora/golem/spettro in src_bestiary, boss in src_arena). `fireEnemy` passa a `ES[sk].fire(e,mx,my,mz,d)`; le raffiche dei boss usano `bsShot` (src_arena). Senza `sk` resta il vecchio `eShot`.
>   - Ferrox: Frantumatore `bullone` (spinta), Vedetta `tracciante` (laser di puntamento rosso 0,5 s `esLaser`, poi 3 traccianti; EMP), Benna `colata` (parabola, pozza di lava).
>   - Nivalis: Zannagelo `zanna` (GELO), Guglia `fiocco` (si spezza in 3 `scheggia` a z>-12,5; ARMA GELATA), Aurelia `aurora` (tenda larga due corsie, centrata tra la corsia del rover e una vicina; ABBAGLIO).
>   - Viridia: Testuggine `seme` (rimbalza; VELENO), Spinarola `aculeo` (5 spine a ventaglio stretto; SPINE), Vescicola `bolla` (parabola, pozza acida), Carnivora `linfa` (3 spruzzi; INVISCHIATO).
>   - Pyros: Basaltoide `masso` (rotola; spinta forte), Fumarola `lapillo` (parabola alta sulla corsia del rover; FUOCO), Cenerario `cenere` (parabola, nube: CENERE), Golem `meteora` (parabola, onda d'urto larga `hw` 1,35, lava).
>   - Umbra: Monolite `gravita` (lenta, segue e ATTIRA il rover entro z>-8,5; BUIO), Prisma `rifrazione` (mira al riflesso del rover nel bordo: rimbalza e torna sulla sua corsia; ABBAGLIO), Ombra `ombra` (parabola, crepa: RISUCCHIO), Spettro `lamento` (serpeggia e sfarfalla; TORPORE).
>   - Boss: `pungiglione` (VELENO), `grandine` (GELO), `sporamadre` (ACIDO), `fuocodrago` (esplosiva, FUOCO), `frammento` (insegue, BUIO).
> - Stati (`STX`, `ST`, `stApply(k,durata,{dps,amm,ammo})`, `stTick`): 5 meccaniche — sterzo lento (`STM.steer` al posto di 14 in `R.x=damp`), danno nel tempo (`hurtDot`: niente scossa/pausa/vibrazione, numero ogni 0,5 s), munizioni corrose (`ammoHit`/`ammoDrain`, lampeggio verde del caricatore `.drain`), arma inceppata (`STM.jam` moltiplica l'intervallo di fuoco), vista ridotta (velo `#stV` .void/.ash/.glare sotto l'HUD). Piu' spinta (`esKnock`, sposta anche il riferimento del dito) e attrazione (sfera gravitazionale). `hurt()` ora restituisce il danno inflitto (0 se assorbito dallo scudo, 1 in god mode): gli stati partono solo se il colpo e' andato a segno; (il vecchio rimbalzo del Velo `esReflect` non e' piu' usato).
> - HUD: riquadri `#sts` in basso a sinistra (icona `STIC`, nome, barretta che si consuma con animazione CSS `sxT`, classe `sxr`; si riscrivono solo se la scadenza si allunga di 0,3 s; riallineati quando l'HUD torna visibile; in pausa con la tendina aperta la barretta si ferma). Scritta sul rover all'inizio di uno stato (`dmgNum(...,'st')` classe `.dn.stl`, impilate se arrivano insieme). Resa sul rover per stato in `stFx` (aculei veri `R.spines`).
> - Suoni (audio.js `ESX`, `SND.es(nome,x,z)`): partenza per colpo, impatti `h_*`, stati `st_*`, `knock`, `zone`, `lock`, `split`, `bounce`, `ricochet`.
> - Suoni dei colpi rifatti: ogni partenza ha corpo, coda e carattere del suo mondo (niente piu' modello unico sine+FM). I colpi dei boss e quelli aggiunti senza un suono proprio (`ESAUTO` in game.js: pungiglione, grandine, sporamadre, fuocodrago, frammento, abisso, grido, nota, lacrima, baccello, inchiostro, ferraglia, gemma) suonano da `esFire`, ognuno limitato nel tempo con `ok()` (le raffiche non si sommano).
> - Voce dei boss: `SND.bossPl(pl)` (da `bsSpawn`) imposta `BP`; `bossVoice(k,p,t)` aggiunge sopra i suoni base (`bossShot/Call/Charge/Roar/Rise/Phase/Die`) uno strato per mondo: Divoraferro lamiera e idraulica, Serafino campane e coro freddo, Strangoliana legno e gorgoglio, Drago ossa e fiato di fuoco, Vespera coro e campane. Test: `tools/sfxt.py` (chiama tutti i suoni, controlla errori e stato del contesto).
