# Comandi, HUD e salvataggi

## Comandi

Tenere premuto per sparare e trascinare per sterzare. Alzare il dito lascia scorrere il gioco a velocità normale. Nessuna pausa automatica al rilascio, nessun rallentatore né modalità 1,5×. Per la pausa usare `#pauseB` o Esc/P. Dopo la sconfitta del boss il rover può muoversi ma smette di sparare.

Per il percorso consultare [Roguelite](roguelite.md#percorso-per-pianeta). Per la schermata di evoluzione consultare [Armi](armi.md#evoluzione).

## Protezione dopo un colpo

- Dopo ogni colpo subito (anche parato dallo scudo) `R.hi=.5`: per mezzo secondo `hurt` restituisce 0. I danni nel tempo degli stati (`hurtDot`) continuano. `R.inv` resta l'invulnerabilità lunga, con le sue scintille.
- `hitLook`: in quel mezzo secondo il rover lampeggia di bianco due volte (emissivo su `HERO.mats` e sui lotti del batcher, scritto solo quando cambia); con RIDUCI LAMPI un solo schiarimento tenue. Bordi rossi `#vig` più visibili sui lati, forza secondo il danno (`--h`).
- Prova: `tools/rev/colpito.py out.jpg [pianeta] [danno]`, `__cg.hitT(d)`, `window.__hiF` blocca il lampeggio.

## Chiavi, varchi ed emblemi

- `SV.keys[pianeta]=1`; `hasKey()` vale solo sul pianeta corrente; `keyName()` = "Chiave di <Pianeta>". Il mercante la offre solo se manca. Migrazione: vecchia `SV.gadgets.chiave` → `SV.keys[0]`.
- `rgRouteModel` usa i modelli di Blender `v_*` (`tools/blender/varchi_pianeti.py`): armeria scudo coi fucili incrociati, santuario coppa di luce alata, patto mano artigliata con la fiamma che guarda, sfida cronometro, caduti elmo spaccato, mio rover sepolto.
- Archi in strada più grandi (1,24), velo scuro dietro l'emblema al posto del cono di luce che lo sbiancava, emblema di fronte con un dondolio.

## HUD

La barra del percorso e la percentuale sono gestite da `#route` e `ptPct`. La salute critica si segnala sotto il percorso. Per i messaggi e i segnali a terra vedere [Nemici](nemici.md). Lo scanner tattico non fa parte delle offerte attuali di Zarko.

- `#over .sheet.mid` sta sempre nello schermo: `max-height:100%`, scorre al suo interno, titolo/pulsanti in proporzione all'altezza (`--vh`), consiglio di `#oDeath` al massimo su 3 righe, `#revB` su una riga.

## Vibrazione (HAPT)

- Vibration API (Android/Chrome; su iPhone Safari non esiste e il pulsante si nasconde; nell'app iPhone usa disegni propri sul motore aptico, [iPhone](ios.md#ponte-nativo-gamejs); su iPad il motore non c'è e il pulsante si nasconde). Opzione VIBRAZIONE (`SV.vib`, `[data-o=vib]`), all'accensione un impulso di prova.
- Disegni: colpito da proiettile = impatto secco + contraccolpo (`[a,24,a*.32]`, a = 13-38 ms secondo il danno sulla vita massima); esplosione o speronamento = botta, rimbalzo e coda; scudo = tocco da 7 ms; Velo che respinge = doppio tic; se il colpo porta sotto il 25% segue un battito (lub-dub); boss: colpo di grazia `bossBlow`, uno scoppio per esplosione della catena (`bossPop(k)`, durata secondo la dimensione), onda d'urto finale `bossFinal`; morte del rover `die`.
- Priorita' (1 piccoli, 2 colpito, 3 boss, 4 morte): un disegno non viene interrotto da uno di priorità minore finché dura; colpi entro 70 ms non più forti vengono ignorati. Si ferma quando la pagina va in background.
- Test: sostituire `navigator.vibrate` con un registratore (init script); `__cg.hurtT(d,ex)` infligge danno anche in god mode.

## Ripresa e fine corsa

La chiave in `localStorage` è `cingolo_save_v1`. Mantenerla invariata e usare `svLoad` prima di `location.reload()` con un nuovo salvataggio. Dalla home RIPRENDI riporta alla corsa sospesa.

- **Corsa sospesa.** Se si esce durante una tappa, si riparte dall'inizio della stessa tappa. `runCk` salva in `SV.rs` il percorso, il pianeta, il rover, vita e scudo, armi, oggetti, essenze, chiavi, scorte e obiettivi. `startRun` ripristina i valori salvati. I progressi successivi all'ultimo salvataggio possono andare persi. Durante il volo tra pianeti il punto di ripresa è già sul nuovo pianeta (`frGo`).
- In caso di sconfitta `gameOver` segna `SV.rs.dead`, la seconda possibilità lo toglie, uscire dalla schermata di fine (`toMenu` da `over`, NUOVA PARTITA) o riaprire il gioco con una corsa morta chiama `runEnd`.
- `runCk` salva anche alle soste: all'apertura, dopo ogni acquisto e dopo ogni cambio della merce. Alla sosta salva come se si ripartisse in quel momento, quindi scudo e overclock comprati (`ZB.pend`) sono già attivi. `startRun` ripristina lo stato di `SV.rs` e, se `rs.nx` è attivo presso Zarko, avanza alla tappa successiva. Prova: `tools/rev/ripresa.py`.
- `rgReset` azzera i contatori degli oggetti, compresi Settimo colpo e Ruota dei colpi (`cxReset`), a ogni `startRun`: nuova corsa, ripresa e pianeta successivo. `runEnd` chiude la corsa e ripristina le risorse temporanee. Per la distinzione tra risorse vedere [Economia](roguelite.md#economia-e-completamento).

## Decollo

`src/src_depart.js` gestisce `state='dep'`. Dopo la vittoria su un pianeta con destinazione disponibile, `frGo` attiva `depWarm` e `depGo`. La transizione prosegue con il [volo](interfaccia.md#partenza-e-volo).

- Il ciclo tratta `dep` come corsa per scorrimento, polvere e impronte (`mov`, `Sm`), non per nemici e spari. Un tocco dopo 1 s salta alla salita. Il controluce del pianeta (`rim`) si spegne, da dietro dava un riflesso rosa.
