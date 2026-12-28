# Prove e metodo di lavoro

Dettaglio di `CLAUDE.md` (regole e indice stanno li'). Aggiornato il 25 dicembre 2026.

## Script piu' usati (dopo `bash tools/dev.sh`, da `/home/claude/rev` con `REPO=/home/claude/dev`)
- `anal.sh N pianeti` = corse complete col bot: vittorie, danno medio per tappa, morti, durata dei boss. `ptsim.py` e' la singola serie.
- `ptflow.py` = flusso vero col dito (conto alla rovescia, evoluzione, bottino, Zarko, ripresa, morte, salvataggio vecchio): atteso `errs []`.
- 4.8.0: `bivio.py out.jpg pianeta forma lato` (bivio col dito, pausa, tempi), `offerta.py N pianeti` (scelte prima del primo boss), `inizio.py` (inquadrature dell'inizio), `storia_flusso.py` (inizio e finale col dito).
- Immagini: `ptshot.py` (tappe), `fkshot.py` (bivio), `enshot.py` (nemici standard), `chshot.py` (mosse delle creature), `zui.py` (Zarko); `grid.py` = collage.
- 3.5.0/3.6.0: `cd.py` (Caldera, fotogramma per fotogramma), `relv.py` (relitti in azione), `misura.py`/`combos.py` (forza degli oggetti, combinazioni), `nolead.py` (controllo delle parti soliste rimosse e dei brani di pianeti e boss, obbligatorio prima del rilascio).
- 3.7.0, guardiani: `gushot.py out.jpg pianeta mossa` (0-2 mosse, -1 entrata, 9 attesa, 8 crollo; `Z=2` da vicino), `gusim.py N pianeti` (danno e durata col bot, `FOM=k` una sola mossa), `guperf.py` (draw call).
- Misure: `ptperf.py` (draw call e picchi), `chsim.py` (danno negli inseguimenti), `chhit.py` (bordo della collisione), `bosst.py` (un boss).
- `tools/ed.py` = modifiche sicure: il testo da cambiare deve comparire una volta sola.

## Regole imparate
- Equilibrio: obiettivo dell'utente Ferrox 65% di vittorie del bot (`SK=.8`, tutto sbloccato). Con 20 corse l'errore e' di circa 10 punti: per differenze piccole ne servono almeno 150.
- Due core: al massimo 2 simulazioni insieme; un comando dura al massimo 600 s.
- Le simulazioni non dicono se una cosa si VEDE: guardare sempre i fotogrammi. Esempi veri: creature eliminate perche' passavano dietro la camera (sembravano abbattute), segni rossi nascosti sotto il rover, rosso che diventava rosa su Nivalis.
- La tavolozza a 16 colori cambia le tinte illuminate: provare ogni colore nuovo sul pianeta giusto. Ferrox: ruggini poco sature, niente grigi chiari o lucidi.
- Prima di aggiungere un ostacolo a `PTOB`, un nome CSS o una costante globale cercare se il nome esiste gia': vince in silenzio l'ultima definizione.
- Il gioco salva all'uscita e sovrascrive `localStorage`: per provare un salvataggio usare `add_init_script` di Playwright (con `rgl:1`).
- `__cg.freeze(0)` ferma il tempo; poi avanzare con `__cg.sim(1/60)`. `window.__god`, `__nosp` (niente ondate), `__still` (rover fermo).
- `SG.beam` e' un piano rivolto alla camera: lungo la strada si accorcia. Per un raggio che arriva fino al rover usare `guRay` (quattro tratti).
- Alla morte di un nemico il suo modello torna nel pool nello stesso fotogramma: per un'animazione di crollo riprenderlo dopo (`guCorpseTick`).
- `0*undefined` e' NaN e fa sparire il modello: nelle animazioni usare `(e.mt||0)` per i campi che nascono con la prima mossa.
- Due script di immagini in parallelo devono scrivere file temporanei diversi.
- Lo stato della pubblicazione su GitHub Pages non si puo' leggere dalla sessione: dirlo all'utente e indicare la versione da controllare nel gioco.

## Lavorare con l'utente
- Usa il telefono e non e' uno sviluppatore: parole semplici, risposte brevi, tono neutro, immagini prima/dopo. Per i cambi grandi poche domande a scelta, poi si fa tutto fino al rilascio.
- Dal 28 dicembre 2026 fare il push solo su `main`. Lasciare `roguelite` come riferimento storico al commit `2b3ac09`. Per il gioco aggiornare sempre lo stesso artifact ufficiale. All'utente dire "aggiornato", non "pubblicato".

## Idee rimaste aperte (da fare solo se richieste)
- Nemici standard di Nivalis, Viridia, Pyros e Umbra da rifare come quelli di Ferrox (`src/src_ferrox.js` e' il modello).

## Prove dei nemici (3.8.0 - 3.11.0)
- `tools/rev/ense.py out.jpg pianeta tipo1,tipo2 raggi alzate`: ritratti in 4 pose (la terza e' la carica; ENV `POSA='{"os":"lock","lx":0,"ot":1.1}'` aggiunge campi per le creature speciali).
- `tools/rev/enrun.py out.jpg pianeta "tipo:x:z,...;..."`: vista di gioco e conteggio dei disegni per ogni scena.
- `tools/rev/bxp.py out.jpg pianeta [en]`: tutte le schede del bestiario.
