# Musica ed effetti sonori

## Tema e musica di sottofondo

- **Decisione approvata.** Un breve tema originale può comparire solo nella schermata iniziale e nel finale della storia. Il tema resta da comporre. La musica della base e di Zarko resta invariata.
- Durante la corsa e gli scontri resta il sottofondo senza melodia principale. L'arena di Augura resta senza musica, anche durante lo scontro con Numen (`VS_MUSIC=false`). Il finale della storia è una scena separata.
- Le partiture e gli strumenti solisti rimossi nella 3.6.0 restano esclusi. Quando si aggiunge il tema, verificare che si interrompa uscendo dalle due scene e che non si sovrapponga alla musica della base o del combattimento.

### Parti escluse

Restano rimossi i vecchi assoli di pianeti, boss, base, Zarko e sconfitta, i loro strumenti dedicati, gli esecutori `MEL` e `PM`, i richiami d'ocarina di Persona, il motivo di Augura e il laboratorio musicale. Prima di ogni rilascio usare il controllo indicato nella [guida](../CLAUDE.md#modifiche-e-verifiche).

### Pianeti e boss

Sopra al basso usare soltanto accordi interi o una nota fissa per brano. Evitare arpeggi e campanelle che cambiano nota. Questa restrizione riguarda i cinque pianeti e i boss. La base e Zarko mantengono gli arrangiamenti propri.

- Note ferme: Robigo oud mi (64); Manes campanelle si (83, 95) e campana del boss mi (64), arpa ad accordi interi; Persona coro sol+re (67, 74); Favilla violoncelli al galoppo sulla fondamentale, colpi in cluster su do (48); Augura campane di vetro re (86, parte del boss disattivata).
- `chH(c,o)`: accordo a voci ferme (note raccolte sempre nella stessa ottava) per cori, archi e arpa; `chT` resta per i pad.
- `tools/rev/nolead.js` (chiamato da `nolead.py`) suona a secco i brani dei pianeti e dei boss e fallisce se uno strumento sopra al basso cambia nota.

## Regia a strati

- **Idea:** ogni movimento importante ha una partitura, non un suono. Ordine di ogni gesto: risucchio che lo annuncia, scatto, corpo, dettaglio del materiale, coda; gli strati si spostano a destra e a sinistra con ciò che si vede. Niente note, motivetti, campane: la soddisfazione viene dagli scatti che si infittiscono e salgono, non da un arpeggio.
- **Strati** `l_*` in `KR`: 29 mattoni corti calcolati una volta (due varianti), senza file audio. **Partiture** `FLM`: `[secondi, strato, volume, velocita', x da, x a, velocita' finale]`; `'@'` = materiale del pianeta (ruggine, ghiaccio, legno, brace, acqua). **Volumi per scena** `FVL`.
- `SND.film(nome,{v,x,p,k,tag,d})` (d = quanto si abbassa la musica), `SND.filmStop(tag)`. Tetto 34 voci (16 con risparmio batteria, che salta i dettagli sotto .2). `ui`, `tab`, `deny`, `unlock`, `lvup`, `walls`, `es`, `evo`, `home(...)` ecc. passano da qui (`FMH`, `FMR`, `FMK`): gli arpeggi e i metalli di prima restano nel codice ma non suonano più.
- **Agganci ai tempi veri:** volo `fly0-3` sulle fasi di `GXW` (in `gxWarp`), arrivo `land` su `introLand`, `cade` alla nascita dell'oggetto che cade, luoghi in `rgPick`, bivio `bivio`/`ramo`, tendina `pan1`/`pan0`. Se si cambia la durata di un'animazione va ritoccata la partitura.
- **Prove:** `suoni.py` (cuoce gli strati), `film.py out.png [scene]` (mescola, misura la forza rispetto a un colpo, disegna il montaggio), `regia.py` (dentro il gioco: tutte partono, voci che si liberano). Boss e morti: vedi sotto.

## Boss, ingressi e morti

- **Boss** `b<pianeta>_<rise|roar|charge|shot|call|die>`: Fameterna pietra e sabbia (7.10.0, niente macchina né lamiera), Candore vetro, Dilago melma (mai animale), Deriva relitto nel vento (mai drago), Numen aria e coro. Colpi a terra `slam` col materiale del boss, seconda metà `fase`. `bossCharge` si allunga e si accorcia con la durata vera della mossa.
- **Ingressi** `a_*`: una partitura per ogni evento delle cinque cinematiche; `FLD` = durata su cui è scritta, il gioco la adatta (`k`, `q`). Test `vsType`: uno scatto per lettera e un respiro sotto.
- **Morti** `d_<ruolo>` (più `d_grande`, `d_piccolo`): il ruolo dà la forma, il pianeta dà materiale `'@'` (`FMT`) e voce `'&'` (`FMW`: macchina, vetro, respiro, ringhio, coro), quindi lo stesso ruolo suona diverso su ogni pianeta. Con molti mostri insieme restano i due strati principali, le mosse dei boss non saltano mai.
- Strati nuovi: `gw` ringhio, `sc` urlo, `ch` coro d'aria, `mc` macchina, `gl` vetro, `gu` gorgoglio, `fl` carne, `bn` ossa, `ht` battito. Morte del rover `muore`, seconda possibilità `scampo`, scudi `scudo1`/`scudo0`.
- Volumi bilanciati in automatico dalla misura di `film.py`; `regia.py` prova 77 eventi per 5 boss.

## Laser e oggetti in caduta

- `kL` in audio.js: due onde piene quasi uguali che precipitano insieme da `f` a `f2`, corpo basso leggero, filo d'aria. Lo usano Blaster, Gatling, Perforante (il più lungo e il più alto), Ventaglio, Aculei, Ricerca coi loro bivi, e il drone. Fulmine, Lanciafiamme, Onda sonica e Gelo restano com'erano.
- Regole: rapporti fm solo interi (gli altri danno il timbro di lamiera), nessuno scatto secco, caduta non troppo svelta, corpo basso piano: altrimenti si sente un tonfo e non un laser. Misura: `suoni.py` poi `laser.py` (la nota scende, sopra 280 Hz almeno l'85% per i colpi).
- `cad2/3/4`: oggetti che cadono dall'alto su Persona, Favilla, Augura.

## Motore e razzi

- `engine(speed,rev,on,lat)` (lat ora ha il segno): respiro (soffio, dipende dal suolo), cingoli (giro di maglie composto una volta, `trackBuf`, più svelto con la velocità), ronzio sordo sotto i 400 Hz che al minimo pulsa piano, sforzo (aria che si apre in accelerata e di lato). Cambio di corsia deciso: ghiaia (`skid`) dal lato giusto. Parametri scritti ogni 3 fotogrammi, un oscillatore di suono invece di tre.
- `rocket(level,air)`: suono continuo dei razzi dal decollo all'arrivo. `air` 1 = nell'aria, 0 = nello spazio (solo lo scafo). `rocketAt('ign'|'boost'|'entry')` per i momenti, `land` all'arrivo. Tolte le note della vecchia partenza (`gxGo`, `home('launch')`).
- Prova: `tools/rev/motore.py [audio.js]` (fasi del motore; `R=1` razzi), `VOLO=1 SEC=22 tools/rev/registra.py` (viaggio intero).

## Impatti e furia

- Negli impatti MAI toni puri che restano a vibrare né modulazione stonata: `kM` tolto, al suo posto `kP` (rumore stretto che si spegne subito) più un corpo che cade tra 600 e 100 Hz.
- `MT` (vecchi suoni di lamiera) sotto i 2 kHz e senza grande eco diventa da solo una botta sorda; restano intonati musica, menu, vetro e ghiaccio acuti, rintocchi lontani dei boss. `tinkle` è ghiaia, tranne su Manes e Augura. Tolto il tintinnio dei bossoli, `anvil` della musica è un colpo di legno.
- Eco di Robigo più corta e quasi senza rimbalzi separati (rimbombavano come dentro un barattolo).
- Controllo: `python3 tools/rev/suoni.py [audio.js]`, colonna `campana` sotto 0,12 per armi, impatti e danni (prima: Blaster 0,64, colpo a segno 0,49, rover colpito 0,30).
- `KSH`: quanto si alzano le frequenze sopra i 600 Hz. Serve perché gli altoparlanti dei telefoni non rendono i bassi: ogni ricetta nuova va misurata (`tools/rev/suoni.py`), con almeno un quarto dell'energia sopra i 500 Hz.
- `kPlay`: priorità (0 riempitivo, 1 armi, 2 pericolo), tetto alle voci, distanza che toglie gli acuti. Quando il rover viene colpito armi e musica si abbassano un istante (`duck`).
- **Riverbero del pianeta** (`SPACE`, `space(i)`): canyon con echi separati, sala ghiacciata, giungla secca, cratere, cattedrale.
- **Furia** (`rage(1|2)`, `rageStep`): nello scontro tamburi in più; a metà vita del boss mezzo giro di silenzio, schianto, cassa raddoppiata, basso fermo sulla nota dell'accordo, tempo +7. Nessuna melodia (`nolead.py`). Augura resta senza musica.
- Prova: `tools/rev/registra.py` registra l'audio vero di una corsa e misura picco e volume.

## Mixer

- Mixer per tema nel gioco: ogni strumento di `MI`/`UMI` passa da un involucro (in fondo ad audio.js, `MIXO` = originali) che legge `CMIX`, impostato in `playStep` dal campo `mix` del tema (menu e corsa), `bmix` (boss) o `SHOP.mix` (mercante): `{nomeStrumento:guadagno}`, 0 = muto, nomi `UMI` come `'u.strings'`. Anche le voci dirette di `DRK` sono riagganciate. Costo: due controlli per nota.
