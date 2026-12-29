# Musica ed effetti sonori

## Stato

Rifatti da zero nella 8.0.0 (29 dicembre 2026) e **approvati da Federico** all'ascolto. Nella 8.1.0, su sua richiesta, tutti i brani tranne quelli di Zarko hanno perso la melodia principale. Il resto è rimasto com'era. Claude non sente, ha soltanto misurato ([questioni aperte](in-sospeso.md)).

Riferimenti scelti dall'utente: *The Binding of Isaac* e *Hollow Knight*, per atmosfera, cura e identità. Non copiare temi, melodie o campioni. Il vecchio audio (prima della 7.12.0) è stato bocciato: non recuperarlo.

## Direzione

**Un giocattolo rotto davanti a un'orchestra da camera, con batteria e chitarre quando si combatte.** Strumenti veri registrati: carillon, kalimba, pianoforte verticale, clavicembalo, organo, archi, ottoni, armonica, marimba, tamburi arrugginiti, chitarre distorte e un coro di voci sintetiche.

**Niente melodia in primo piano (deciso).** I brani vivono di ritmo, basso, disegni ripetuti, armonie e controcanti lenti. Nessuno strumento canta un tema, né da solo né raddoppiato, in canone o a frammenti. Fanno eccezione `zarko` e `casino`, che tengono le loro melodie. Non aggiungere melodie agli altri brani.

- Restano gli ostinati che danno il carattere: il morso di Fameterna, l'organo di Candore, la marimba di Persona, il riff di Deriva, l'arpa di Augura.
- La vecchia melodia, «Il Richiamo», era un tema di undici note. Resta scritta nelle partiture ma non entra nel gioco: `Track.m` e `mel=1` segnano le parti escluse. Se ne sentono ancora le note in pochi effetti rimasti invariati, come le undici navicelle dell'inizio.
- Le note che accompagnano le morti dei nemici e le anime raccolte stanno nella scala del brano in corso.
- La base e il finale partono subito dal pianoforte (deciso, 8.1.1). Le due aperture, quasi vuote senza melodia, restano nelle partiture ma non entrano nel gioco: `salta` in `musica.json`.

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

- Ogni brano ha due gruppi suonati insieme: A sempre, B (batteria, chitarre, controcanti) che entra quando si combatte.
- I segnali che salvano la vita (`danger`, `hurt`, preavvisi, mirino, cuore, parata) hanno un canale proprio. Abbassano musica e armi per una frazione di secondo.
- In pausa, al bivio, durante l'evoluzione e con poca vita la musica si ovatta. Alla morte rallenta come un nastro che si ferma.
- Ogni pianeta ha materia propria: pietra, ghiaccio, legno, basalto e carne per colpi, versi e morti. Ogni arma, bivio, boss e oggetto ha il suo suono.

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
| `comune` | 2,75 | primo tocco |
| `base` | 0,97 | primo tocco |
| `robigo` | 3,62 | strada di Robigo |
| `manes` | 3,77 | boss di Robigo |
| `persona` | 3,28 | boss di Manes |
| `favilla` | 4,26 | boss di Persona |
| `augura` | 3,81 | boss di Favilla |
| `luoghi` | 1,19 | sei secondi di strada |
| `zarko` | 1,20 | sei secondi di strada |
| `storia` | 1,21 | inizio e finale |
| **totale** | **26,1** | |

La prima partita scarica circa 7,5 MB (comune, base, Robigo), più 2,3 MB di luoghi e Zarko dopo sei secondi di strada. Ogni altro pianeta si scarica durante il boss precedente. Prima della 8.0.0 l'audio non pesava nulla. Sul sito il service worker tiene i suoni in una cache separata ([GitHub Pages](pubblicazione-web.md#cache)): senza rete suona ciò che è già stato scaricato, un pianeta mai visitato resta muto. Nell'app iPhone è tutto a bordo.

## Licenze

Composizioni, voci sintetiche ed effetti sono originali. I campioni degli strumenti sono tutti **CC0 1.0** (pubblico dominio, vendita permessa, nessuna citazione dovuta). Prove, indirizzi e versioni esatte in [suoni/LICENZE.txt](../suoni/LICENZE.txt). Non aggiungere campioni senza scriverne lì la licenza.

## Rifare o modificare

I sorgenti sono in `tools/audio/`. **Non modificare a mano `audio.js` né i file in `suoni/`:** la regia sta in `audio.src.js`.

1. `bash tools/audio/prepara.sh` prepara `/home/claude/aud` e scarica i campioni (circa 3 GB) da GitHub alle versioni fissate.
2. Brani: `m_*.py` (strade e luoghi) e `b_*.py` (boss). Effetti: `sfx_a.py` armi, rover, corsa e menu; `sfx_b.py` nemici e ambienti; `sfx_c.py` oggetti, luoghi, Zarko e storia; `sfx_d.py` boss. Strumenti: `orch.py`. Livelli: `rendi.py` (`corr`) e `volumi.json`.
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
| `giunture.py` | giunture fra segmenti e resa sull'altoparlante del telefono |
| `tools/rev/offline.py` | avvio e musica senza rete, aggiornamento |

Misure in Chrome su server. Volumi della 8.1.0, il resto della 8.0.0 (effetti, motore e durate non sono cambiati):

- Volume: base −23 LUFS, Zarko −19, strade tra −19 e −15, boss tra −15 e −13. Picchi sotto il fondo scala.
- Segnali importanti almeno 5 dB sopra la mischia nelle bande in cui spiccano di più, provati con Fulmine e Gatling su Manes e Favilla.
- Sull'altoparlante simulato (sotto 450 Hz tagliato) i brani perdono 3–7 dB e restano presenti.
- Costo nel filo principale: circa 3 ms per secondo di gioco, contro 0,3 da muto. Memoria audio tra 70 e 90 MB.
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
| Nemici | `idle(tipo,x,z)` verso da vicino, `warp` comparsa, `eshot`, `es(id,x,z)` colpo nemico (`h_*` = impatto), `bx(id,x,z)` mosse, `danger` pericolo vicino, `fall` qualcosa cade |
| Rover | `hurt(forte)`, `heartbeat` e `alarm` con poca vita, `shield` parato, `shieldUp`, `wardUp`, `feed` vita recuperata, `lastStand` salvato dalla morte, `die`, `hop`, `land`, `tread` cingoli, `servo`, `st(id)` stato subito |
| Corsa | `intro`, `rev` ripartenza, `count(3..0)`, `wave` ondata, `arena`, `arenaClear`, `walls(su)`, `gate`, `branch`, `lvup`, `thunder`, `ambience(clima)`, `firework` |
| Boss | `bossPl(pianeta)` nasce, `ar(id,x,…)` tutto ciò che fa, `rage(2)` furia a metà vita |
| Oggetti | `rg(id)`: `take` preso, `sel` scelta, `pact` patto, `bless` santuario, `door`; gli altri sono gli effetti dei singoli oggetti |
| Evoluzione dell'arma | `evo.start scan lock clank charge beat boom part ghost pop glint milestone done` |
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
