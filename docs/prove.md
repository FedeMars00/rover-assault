# Strumenti e prove

## Preparazione

La configurazione di riferimento usa `/home/claude` e Chrome in `/usr/bin/google-chrome`. Dalla radice del repository preparare una copia separata degli strumenti.

```bash
export SRC="$PWD"
mkdir -p /home/claude/{tools,dev,lab,rev}
cp -R tools/. /home/claude/tools/
cp tools/rev/*.py tools/rev/*.sh /home/claude/rev/
(cd /home/claude/tools && npm install)
python3 -m pip install playwright --break-system-packages
export REPO=/home/claude/dev
```

Per le prove del gioco eseguire `bash tools/dev.sh` dalla radice. La copia di prova ha pianeti e bestiario aperti. In ambienti con percorsi diversi, adattare la copia degli script e il percorso di Chromium in `h.py`. `REPO` indica la copia di prova, `SRC` la radice con i sorgenti. Per le misure consultare [Prestazioni](prestazioni.md#prestazioni-e-batteria).

## Comandi di debug

I comandi sono in `window.__cg`. Per scegliere il pianeta usare `setPl(i)`, per concedere equipaggiamento `giveAll(L)`. Altri comandi utili sono `sel`, `god`, `jump('arena'|'shop')`, `bossNow()`, `bossHp(f)`, `setCyc(n)`, `spawn(t,x,z)`, `dps(id,L,n,sec)` e `freeze(v)`.

## Script di prova

Gli script seguenti si trovano in `tools/rev/` salvo indicazione diversa. Verificare che gli scenari dei vecchi test siano ancora applicabili alla parte modificata.

- `anal.sh N pianeti` = corse complete col bot: vittorie, danno medio per tappa, morti, durata dei boss. `ptsim.py` è la singola serie.
- `ptflow.py` = flusso vero col dito (conto alla rovescia, evoluzione, bottino, Zarko, ripresa, morte, salvataggio vecchio): atteso `errs []`.
- 4.8.0: `bivio.py out.jpg pianeta forma lato` (bivio col dito, pausa, tempi), `offerta.py N pianeti` (scelte prima del primo boss), `inizio.py` (inquadrature dell'inizio), `storia_flusso.py` (inizio e finale col dito).
- Immagini: `ptshot.py` (tappe), `fkshot.py` (bivio), `enshot.py` (nemici standard), `chshot.py` (mosse delle creature), `zui.py` (Zarko); `mosse.py out.jpg entrata tempi` (ingresso dei boss); `grid.py` = collage.
- 3.5.0/3.6.0: `cd.py` (Deriva, fotogramma per fotogramma), `relv.py` (relitti in azione), `misura.py`/`combos.py` (forza degli oggetti, combinazioni), `eventi.py` (eventi sonori al minuto in una corsa del bot) e `../eventi_audio.js` (eventi mancanti in audio.js, obbligatorio prima del rilascio).
- 3.7.0, guardiani: `gushot.py out.jpg pianeta mossa` (0-2 mosse, -1 entrata, 9 attesa, 8 crollo; `KIND=caccia` per gli inseguimenti; `Z=2` da vicino), `gusim.py N pianeti` (danno e durata col bot, `FOM=k` una sola mossa), `guperf.py` (draw call).
- Salvataggi e cache: `stile.py` (punti stile, ripresa, contatori), `ripresa.py` (acquisti da Zarko e al casinò, gioco chiuso al bancone), `offline.py` (service worker), `atterra.py` (primo atterraggio di Zarko in tempo reale: tutti i fotogrammi disegnati, 0 errori). Usare `REPO` = radice del repository, perché serve la progressione normale.
- `impatti.py` = corsie dei primi quattro boss a passi fissi di 1/60 s, atteso `14 su 14`.
- Misure: `ptperf.py` (draw call e picchi), `chsim.py` (danno negli inseguimenti), `chhit.py` (bordo della collisione), `bosst.py` (un boss).
- **Video per l'utente:** `video.py id tipo pianeta zona secondi` registra il gioco vero, `montaggio.py uscita.mp4 "clip:durata:inizio:scritta" ...` unisce le clip con l'audio vero (serve `bash tools/audio/prepara.sh`).
- 8.20.0, schermi: `schermi.py cartella 393x852:59:34,600x800:24:20 [scene]` (telefono a tocco simulato con tacca e indicatore finti, pulsanti fuori posto), `ruota.py` (rotazione e finestra ridimensionata in corsa, stessa inquadratura), `aptica.py` (vibrazione su iPhone, iPad e Android). `MOB=1 VP=393x852 SAFE=59,34` forza le stesse condizioni in tutti gli script che usano `h.py`. Hook `__cg.vista()`, `__cg.HAPT`.
- 8.19.0, scoppi: `bombe.py out.jpg 0:xff9a2f:1.6,3:lapillo:-6 2,4,7,11,16,24` (esplosioni), `morti.py`, `bivi_colpi.py` (armi), `ogg_colpi.py` (oggetti). Da controllare: nessun contorno, nessuna punta, boss leggibile mentre viene colpito.
- 8.18.0: `fame.py out.jpg` (Fameterna da vicino e dalla camera di gioco, ogni attacco), `tempesta_vel.py [prove]` (danno e durata della tempesta col bot), `archi.py out.jpg` (archi e gallerie; `L=pianeta:tipo:zona`, `T=passi`).
- 8.18.0, stella di Numen: `numen_punte.py` misura la grandezza a ogni fotogramma dell'ingresso (completo e breve). Cali attesi solo dopo l'atterraggio (13,9 s e 4,1 s). Hook `__cg.star()`, `__cg.sky()`.
- 8.16.0, bivi e arene: `arena_bordo.py out.jpg` (`PL=0..4`: arrivo, chiusura, ondata, uscita), `bivio2.py` (fotogrammi del bivio), `bivio_costo.py` (chiamate, triangoli, passo più lungo; `REPO=` per una copia vecchia). Hook `__cg.aw()`, `__cg.zf()`.
- 8.15.0, Numen: `numen_mosse.py` (Eclissi, Sguardo, Anelli: fermo, giocate bene, in movimento; atteso `[]` sulle righe «giusto»). Hook `__cg.na()` (stato delle tre mosse), `__cg.vfL()` (filamenti in volo).
- 8.2.0, colpi a retino: `bivi_colpi.py out.jpg arma pianeta livello bivi passi vita [passo del cambio corsia]` (foto di un bivio; `WM`, `COL`, `CR`, `INIT`), `dissolvenza.py` (quota di ogni specie che si dissolve, atteso 1 ovunque), `residui.py` (stati rimasti sulla scheda grafica, atteso `bad 0`), `costo_colpi.py arma pianeta livello secondi` (tempo e chiamate di disegno). `drone_colpi.py out.jpg pianeta passi vita` (colpi del Drone orfano). `danno_colpi.py` (danno in dieci secondi su bersagli fermi, per confrontare due versioni con `REPO`; `C=arma:z/z:bivi` sceglie i casi). `FK=20` o `FK=30` accende Gelo o Ruggine in `residui.py` e `costo_colpi.py`; `IT=prisma,palla` aggiunge oggetti a `costo_colpi.py`. Oggetti: `ogg_colpi.py out.jpg pianeta oggetti passi vita` (foto), `ogg_forza.py [passi]` (ogni oggetto da solo, danno per effetto ed errori; `IDS=a+b,c` sceglie; `__cg.act()` usa l'oggetto attivo, `window.__up` alza il dito). Morti: `morti.py out.jpg pianeta tipi passi` (casse, nuclei, creature; `miniN` e `cacciaN` passano dalla tappa vera), `mosse.py out.jpg morte tempi` (boss), `pezzi.py` (parti dei modelli nel raggruppatore), `__cg.uccidi(e)`. Scoppi: `bombe.py out.jpg pianeta:colpo,... passi` (`pianeta:x<colore>:grandezza` per `explode`), `__cg.bomba(k,x,z)`, `__cg.scoppia(...)`, `__cg.muori()`. `boss_colpi.py pianeta attacchi` elenca i colpi di ogni attacco di un boss sul rover fermo. `lava_bue.py` controlla che la lava lasciata dal Bue vulcano non blocchi la corsa (guasto dalla 8.10.0 alla 8.13.0). `__cg.schiva()` sposta il rover sulla corsia libera più vicina.
- `tools/ed.py` = modifiche sicure: il testo da cambiare deve comparire una volta sola.

## Controlli pratici

- Le simulazioni non dicono se una cosa si VEDE: guardare sempre i fotogrammi. Esempi veri: creature eliminate perché passavano dietro la camera (sembravano abbattute), segni rossi nascosti sotto il rover, rosso che diventava rosa su Manes.
- La tavolozza può alterare i colori illuminati. Verificare ogni nuovo colore sul pianeta di destinazione.
- Prima di aggiungere un ostacolo a `PTOB`, un nome CSS o una costante globale cercare se il nome esiste già: vince in silenzio l'ultima definizione.
- Il gioco salva all'uscita e sovrascrive `localStorage`: per provare un salvataggio usare `add_init_script` di Playwright (con `rgl:1`).
- `__cg.freeze(0)` ferma il tempo; poi avanzare con `__cg.sim(1/60)`. `window.__god`, `__nosp` (niente ondate), `__still` (rover fermo).
- `SG.beam` è un piano rivolto alla camera: lungo la strada si accorcia. Per un raggio che arriva fino al rover usare `guRay` (quattro tratti).
- Alla morte di un nemico il suo modello torna nel pool nello stesso fotogramma: per un'animazione di crollo riprenderlo dopo (`guCorpseTick`). Con le armi rifatte lo trattiene `vxGhost` finché si disfa.
- `0*undefined` è NaN e fa sparire il modello: nelle animazioni usare `(e.mt||0)` per i campi che nascono con la prima mossa.
- Due script di immagini in parallelo devono scrivere file temporanei diversi.

## Prove dei nemici (3.8.0 - 3.11.0)

- `tools/rev/ense.py out.jpg pianeta tipo1,tipo2 raggi alzate`: ritratti in 4 pose (la terza è la carica; ENV `POSA='{"os":"lock","lx":0,"ot":1.1}'` aggiunge campi per le creature speciali).
- `tools/rev/enrun.py out.jpg pianeta "tipo:x:z,...;..."`: vista di gioco e conteggio dei disegni per ogni scena.
- `tools/rev/bxp.py out.jpg pianeta [en]`: tutte le schede del bestiario.
