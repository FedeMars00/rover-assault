# Musica ed effetti sonori

## Stato

Dalla 8.3.0 (29 dicembre 2026) musica ed effetti sono tutti **elettronici, da sintetizzatore**. Federico ha scelto questa direzione all'ascolto fra tre (8 bit, sintetizzatori, elettronica dura), su un brano e sui suoni principali. Le partiture sono quelle approvate nella 8.0.0, senza melodia principale dalla 8.1.0. Claude non sente, ha soltanto misurato ([questioni aperte](in-sospeso.md)).

Riferimenti scelti dall'utente per atmosfera, cura e identità: *The Binding of Isaac* e *Hollow Knight*. Non copiare temi, melodie o campioni. Il vecchio audio (prima della 7.12.0) è stato bocciato: non recuperarlo.

## Direzione

**Nessuno strumento vero (deciso).** Niente violini, campane, pianoforte, coro, chitarre o altre registrazioni. Tutto è calcolato: laser pieni, bassi rotondi, impulsi, rumore filtrato, batteria elettronica.

**Nessuna chitarra (deciso, 8.4.0).** Vale per musica, armi, oggetti, boss e menu. In `banco.py` sono vietati accordi distorti, quinte sature, bassi in saturazione e note che si spengono come una corda (attacco secco, filtro che si chiude, coda esponenziale). Le note brevi sono impulsi a filtro fermo. Le parti che erano chitarre sono impulsi di basso o un muro morbido, 4 dB più indietro.

**Nessun preavviso sonoro dei colpi (deciso, 8.3.0 e 8.4.0).** Muti nemico in rotta di collisione, mirino, avviso e carica dei boss, occhio che punta, fischio di ciò che cade sul campo. Lo dicono solo i segni a terra. In `audio.src.js` gli eventi muti valgono 0. Lancio, impatto, danno, parata e cuore a poca vita conservano il loro suono.

**Motore (deciso, 8.4.0).** Ronzio elettrico leggero sempre presente (`L_motore`) e spinta (`L_gas`) che segue l'accelerazione vera: partenza, ripresa, corsa verso il bivio e dopo la scelta. Non servono eventi a parte.

**Evoluzione dell'arma (deciso, 8.6.0): «potenziamento».** Scelta da Federico fra tre. Quattro gesti legati alla scena e nient'altro: gradini che scendono con la lama (0 s), gradini che salgono sempre più fitti (1,35 s), scatto e accordo tagliato a impulsi (2,45 s), due note finali (3,75 s). Ai livelli 5 e 10 una seconda scala sale sopra lo scoppio (`milestone`). Chi salta l'animazione spegne la carica.

**Niente melodia in primo piano (deciso).** I brani vivono di ritmo, basso, disegni ripetuti, armonie e controcanti lenti. Nessuna parte canta un tema, né da sola né raddoppiata, in canone o a frammenti. Fanno eccezione `zarko` e `casino`, che tengono le loro melodie. Non aggiungere melodie agli altri brani.

- Restano gli ostinati che danno il carattere: il morso di Fameterna, gli accordi di Candore, gli impulsi di Persona, il riff di Deriva, gli arpeggi di Augura.
- La vecchia melodia, «Il Richiamo», era un tema di undici note. Resta scritta nelle partiture ma non entra nel gioco: `Track.m` e `mel=1` segnano le parti escluse. Se ne sentono ancora le note in pochi effetti, come le undici navicelle dell'inizio.
- Le note che accompagnano le morti dei nemici e le anime raccolte stanno nella scala del brano in corso.
- La base e il finale partono subito dal primo disegno (deciso, 8.1.1). Le due aperture, quasi vuote senza melodia, restano nelle partiture ma non entrano nel gioco: `salta` in `musica.json`.
- Ogni luogo ha un timbro proprio (`MONDI` in `banco.py`): Robigo ruvido, Manes vitreo, Persona gorgogliante, Favilla scuro e stonato, Augura liquido, Zarko da console da fiera. Il boss prende il timbro del pianeta, un po' più marcato.
- Le partiture chiamano ancora le parti col vecchio nome (`vni`, `pno`, `car`): `FAM` in `banco.py` dice quale sintetizzatore le suona.

| Brano (`id`) | Dove | Tonalità e passo |
|---|---|---|
| `base` | titolo e hangar | re minore, 72 |
| `m0` / `b0` | Robigo / Fameterna | re frigio di dominante, 104 / re minore, 138 |
| `m1` / `b1` | Manes / Candore | mi minore, 116 / mi minore in 3, 176 |
| `m2` / `b2` | Persona / Dilago | sol minore, 120 / 132 |
| `m3` / `b3` | Favilla / Deriva | do minore, 88 / fa minore, 100 |
| `m4` / `b4` | Augura / Numen | si minore in 6/8 / re minore, 150 |
| `zarko`, `casino` | mercante e casinò | do maggiore swing, 126 e 176 |
| `l_sant`, `l_patto`, `l_arm` | santuario, patto, armeria | re lidio 60, re minore 60, re minore 92 |
| `volo`, `vinta`, `persa`, `finale` | viaggio, fine corsa, storia | 104, 72, 58, 76 |

### Musica ed effetti insieme

- Ogni brano ha due gruppi suonati insieme: A sempre, B (batteria, bassi, controcanti) che entra quando si combatte.
- I segnali che salvano la vita (`hurt`, cuore, parata) hanno un canale proprio. Abbassano musica e armi per una frazione di secondo.
- In pausa, al bivio, durante l'evoluzione e con poca vita la musica si ovatta. Alla morte rallenta come un nastro che si ferma.
- Ogni pianeta ha impulsi propri per colpi, versi e morti, diversi per pietra, ghiaccio, legno, basalto e carne. Ogni arma, bivio, boss e oggetto ha il suo suono.

## Come funziona

Nulla viene calcolato durante la corsa. Musica ed effetti si preparano prima in Python e finiscono in `suoni/*.mp3`. Ogni file è una fila di piccoli mp3 (32 kHz). `audio.js` contiene l'indice `SU` e la regia.

- Gli effetti brevi si decodificano in anticipo. Quelli lunghi e rari quando servono: in memoria restano gli ultimi 26.
- La musica si decodifica un segmento per volta, code comprese, quindi la memoria resta costante. L'ordine dei segmenti varia un po' dopo il primo giro.
- Il ritardo iniziale che alcuni browser aggiungono agli mp3 si misura all'avvio su un segnale di prova.
- Al massimo 34 voci (46 per i segnali importanti). Con il risparmio batteria 20, senza ambiente.
- Da disco (`file:`) il gioco resta muto senza errori: il browser non lascia leggere i file.

### Pesi

| Pacchetto | MB | Quando si scarica |
|---|---|---|
| `comune` | 2,22 | primo tocco |
| `base` | 0,98 | primo tocco |
| `robigo` | 3,63 | strada di Robigo |
| `manes` | 3,81 | boss di Robigo |
| `persona` | 3,34 | boss di Manes |
| `favilla` | 4,29 | boss di Persona |
| `augura` | 3,68 | boss di Favilla |
| `luoghi` | 1,20 | sei secondi di strada |
| `zarko` | 1,19 | sei secondi di strada |
| `storia` | 1,21 | inizio e finale |
| **totale** | **25,6** | |

La prima partita scarica circa 6,9 MB (comune, base, Robigo), più 2,4 MB di luoghi e Zarko dopo sei secondi di strada. Ogni altro pianeta si scarica durante il boss precedente. Prima della 8.0.0 l'audio non pesava nulla. Sul sito il service worker tiene i suoni in una cache separata ([GitHub Pages](pubblicazione-web.md#cache)): senza rete suona ciò che è già stato scaricato, un pianeta mai visitato resta muto. Nell'app iPhone è tutto a bordo.

## Licenze

Composizioni, sintetizzatori ed effetti sono originali. Nessun campione di terzi: [suoni/LICENZE.txt](../suoni/LICENZE.txt). Non aggiungere registrazioni.

## Rifare o modificare

I sorgenti sono in `tools/audio/`. **Non modificare a mano `audio.js` né i file in `suoni/`:** la regia sta in `audio.src.js`.

1. `bash tools/audio/prepara.sh` prepara `/home/claude/aud`. Non scarica nulla.
2. Brani: `m_*.py` (strade e luoghi) e `b_*.py` (boss). Effetti: `sfx_a.py` armi, rover, corsa e menu; `sfx_b.py` nemici e ambienti; `sfx_c.py` oggetti, luoghi, Zarko e storia; `sfx_d.py` boss. `sfx_s.py` viene per ultimo e sostituisce le ricette omonime, quasi tutte di armi, colpi e corsa. Sintetizzatori e batteria: `banco.py`. Materie degli effetti: `fx.py`. Livelli: `rendi.py` (`corr`), `volumi.json` e `bilancio.json` (peso delle parti, da `bilancia.py`).
3. `python3 rendi.py nome` rifà un effetto, `python3 b_numen.py` un brano. `bash rifai.sh` riscrive pacchetti, indice e copia di prova. `bash rifai.sh tutto` ricalcola tutto.
4. Riportare in `tools/audio/` i file cambiati nel laboratorio.

## Controlli

Eseguire dal laboratorio, dopo `rifai.sh`. Claude può misurare, non giudicare se un suono è bello: dirlo sempre.

| Comando | Cosa controlla |
|---|---|
| `node tools/eventi_audio.js` | ogni evento del gioco ha un suono |
| `stati.py` | gioco vero: primo tocco, volumi a zero, pausa, pagina nascosta, telefonata, risparmio, eventi sconosciuti |
| `giro.py` | gioco vero con audio vero su cinque pianeti e boss: errori, voci, memoria |
| `perf_audio.py cartella` | costo nel filo principale; confrontare con una copia muta |
| `registra.py scena pianeta secondi`, poi `riproduci.py log.json out.wav` | gioca il bot e registra l'uscita vera del motore: volume, picchi, bande |
| `udibile.py log.json` | i segnali importanti bucano la mischia |
| `invariato.py cartella_v1 brano` | dopo un ricalcolo con `INTERO=cartella`, confronta le parti rimaste con una versione precedente |
| `bilancia.py vecchia nuova` | con `BIL=1` ogni brano scrive il volume delle parti in `bil/`; il confronto fra due versioni aggiorna `bilancio.json` |
| `giunture.py` | giunture fra segmenti e resa sull'altoparlante del telefono |
| `tools/rev/offline.py` | avvio e musica senza rete, aggiornamento |

Misure della 8.4.0 in Chrome su server:

- Volume: base −20 LUFS, Zarko −18, strade tra −17 e −16, boss tra −14,5 e −14. Ogni parte tiene il peso che aveva nella versione approvata con strumenti veri, entro 5 dB in salita. Partita vera tra −18 e −15 LUFS, picchi sotto il fondo scala.
- Danni, parata e cuore a poca vita stanno almeno 6 dB sopra la mischia (Gatling su Favilla).
- Motore: nelle accelerazioni sale di circa 10 dB sul ronzio di fondo e resta sotto la musica.
- Sull'altoparlante simulato (sotto 450 Hz tagliato) i brani perdono 3–7 dB e restano presenti.
- Costo nel filo principale: come nella 8.1.1 (4,4 ms per secondo di gioco contro 4,1, stessa macchina). Memoria audio tra 68 e 83 MB.
- **Mai provato su un iPhone vero.** Calore, batteria e interruzioni reali sono da verificare.

## Interfaccia

`game.js` chiama `window.SND`. Elenco completo degli eventi e dei valori: `node tools/eventi_audio.js -v`. Lo stesso comando fallisce se manca un evento o se uno dei nomi usati da `mk`, `ar`, `rg`, `film`, `es`, `bx`, `home` e dal casinò non fa suonare nulla.

### Ogni fotogramma

- `scene(nome, info)`: dove siamo. Nomi: `base` (titolo e hangar), `volo`, `decollo`, `strada`, `arena`, `boss`, `mercante`, `casino`, `santuario`, `armeria`, `patto`, `premio`, `fine`, `niente`.
- `info`, oggetto riusato, da non conservare: `planet` 0-4 (Robigo, Manes, Persona, Favilla, Augura), `cycle` giro di Ascesa, `clima`, `view` schermata della base, `state` stato interno, `pause`, `fork` bivio, `dying`, `cine` ingresso del boss, `bossPhase` 1-2, `bossHp` e `hp` 0..1. `rientro` 0..1 va da 0 a 1 quando un ingresso finisce e si torna a giocare. `angoscia` 0..1 cresce nell'ingresso di Numen. `sto` 1 storia iniziale, 2 finale, 0 altrimenti. `cine` resta acceso anche mentre `angoscia` è attiva.
- `engine(velocità, su, acceso, laterale)`, `rocket(livello, aria)`, `thruster(livello)` nave di Zarko, `charge(0..1)`, `tick(dt)`.
- Continui, accesi e spenti dal gioco: `spin(k)` canne della Gatling, `flame(1/0)` lanciafiamme, `forge(k)` calore dell'armatura.

### Eventi

| Gruppo | Chiamate |
|---|---|
| Armi | `shot(id,…)` sparo, colpo speciale o bivio. `charge` tiro caricato, `drone`, `droneBack` |
| Colpi e morti | `hit(x,z,grosso,arma)`, `edie(tipo,x,z)` nemico distrutto, `boom(x,z,forza,grande)`, `crate` cassa, `bossPlate` piastra rotta |
| Nemici | `idle(tipo,x,z)` verso da vicino, `warp` comparsa, `eshot`, `es(id,x,z)` colpo nemico (`h_*` = impatto), `bx(id,x,z)` mosse, `fall` qualcosa cade |
| Rover | `hurt(forte)`, `heartbeat` e `alarm` con poca vita, `shield` parato, `shieldUp`, `wardUp`, `feed` vita recuperata, `lastStand` salvato dalla morte, `die`, `hop`, `land`, `tread` cingoli, `servo`, `st(id)` stato subito |
| Corsa | `intro`, `rev` ripartenza, `count(3..0)`, `wave` ondata, `arena`, `arenaClear`, `walls(su)`, `gate`, `branch`, `lvup`, `thunder`, `ambience(clima)`, `firework` |
| Boss | `bossPl(pianeta)` nasce, `ar(id,x,…)` tutto ciò che fa, `rage(2)` furia a metà vita |
| Oggetti | `rg(id)`: `take` preso, `sel` scelta, `pact` patto, `bless` santuario, `door`; gli altri sono gli effetti dei singoli oggetti |
| Evoluzione dell'arma | `evo.start charge boom milestone done`. `clank part pop` servono a trofei e nuclei |
| Volo | `film('fly0'…'fly3')` fasi del viaggio, `film('land')`, `film('corto')`, `filmStop('fly')`, `rocketAt('ign')`, `rocketAt('boost')` |
| Luoghi | `film(id)` con `santuario`, `armeria`, `patto`, `premio`, `bivio`, `ramo` scelto, `cade` oggetto che cade, `pan1` e `pan0` pannello aperto e chiuso |
| Zarko | `shipLand`, `shipLift`, `shopBell`, `buy`, `mercHappy`, `mk(id)` gesti, banco e carte |
| Menu | `home(id)`, `ui`, `tab`, `deny`, `blip`, `toast(tipo)`, `unlock`, `select`, `armor`, `pause(on)`, `over`, `record` |

`x` va da circa -5 a 5 (sinistra e destra), `z` da -60 (lontano) a 0 (il rover).

### Ingressi dei boss

Durata in secondi della versione lunga e di quella breve. Le tappe esatte sono in `src/src_arena.js` (`WFQ`, `NIQ`, `VRQ`, `DSQ`, `VSQ`), descritte scena per scena nei commenti.

| Boss | Lunga | Breve | Eventi |
|---|---|---|---|
| Fameterna, Robigo | 9,3 | 5,0 | `ar('wf…')` |
| Candore, Manes | 10,2 | 5,2 | `ar('ni…')` |
| Dilago, Persona | 9,3 | 4,9 | `ar('vr…')` |
| Deriva, Favilla | 10,0 | 5,3 | `ar('ds…')` |
| Numen, Augura | 19,2 | 6,2 | `ar('vs…')` |

Il volo tra pianeti dura 4,6 s (`GXW`): fasi a 0,75, 1,05, 2,85 e 3,45.

## Quanto spesso suona cosa

Una corsa intera del bot, 24 minuti di gioco con gli Aculei: volte al minuto. Serve a capire cosa si sente di continuo e può stancare.

| Evento | Al minuto |
|---|---|
| `shot` con un'arma rapida | circa 750 |
| `hit` | 546 |
| `tread` | 91 |
| effetti di oggetti (`rg`), tutti insieme | circa 160, secondo gli oggetti |
| `edie`, tutti i nemici | circa 65 |
| `boom` | 14 |
| `warp` | 11 |
| `es`, tutti i colpi nemici | circa 15 |

Misura con altre armi e oggetti: `python3 tools/rev/eventi.py`. Per registrare gli eventi a mano: `window.__sndLog=[]`, poi giocare.
