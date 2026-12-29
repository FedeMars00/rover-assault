# Musica ed effetti sonori: da creare da zero

## Stato

Dalla 7.12.0 il gioco è **muto**. `audio.js` contiene solo l'interfaccia: riceve gli eventi e non suona. Musica ed effetti vanno creati da capo.

## Richiesta dell'utente (29 dicembre 2026)

- Il comparto audio precedente è stato bocciato da Federico e dagli amici che provano il gioco. Musica e suoni vanno rifatti **come se non fossero mai esistiti**, con **carta bianca**.
- Basarsi su tipo di gioco, atmosfera, grafica, mostri, boss, storia, oggetti e su ciò che si fa in partita.
- Lavorare in **piena autonomia** e puntare al risultato migliore possibile: esplorare strade diverse, provarle, controllarsi da soli, scartare e rifare.
- **Riferimenti scelti dall'utente:** le colonne sonore di *The Binding of Isaac* e *Hollow Knight*. Valgono per atmosfera, cura e identità. Non copiare temi, melodie, campioni o passaggi riconoscibili.
- Agli amici è piaciuto: aspetto grafico, crescita delle armi, oggetti da comprare, scelte, immediatezza. L'audio deve rafforzare queste cose.

Nessuna regola musicale o sonora precedente resta in vigore: melodia, strumenti, stile e tecnica sono liberi.

### Cosa non guardare

Per non farsi influenzare, non aprire e non ascoltare il vecchio audio:

- la storia Git di `audio.js`, `docs/audio.md`, `docs/storico/audio.md` e dei vecchi strumenti sonori, il ramo `roguelite`, le versioni prima della 7.12.0;
- l'`audio.js` dell'artifact, che resta quello vecchio finché il nuovo non è pronto;
- i documenti in `docs/storico/`: non servono per questo lavoro.

I nomi degli eventi sono solo etichette del codice. Non descrivono il suono da fare.

## Da dove partire

1. Capire il gioco: [roguelite](roguelite.md), [storia](storia.md), [mondi](mondi.md), [nemici](nemici.md), [boss](boss.md), [armi](armi.md), [mercante](mercante.md). Guardarlo dalla camera di gioco con gli strumenti in [prove](prove.md).
2. Scegliere una direzione: identità sonora, tavolozza, palette per pianeta, rapporto tra musica ed effetti. Scriverla qui.
3. Scegliere la tecnica: sintesi nel codice, file audio originali o un misto. La scelta è libera, nei limiti qui sotto.
4. Costruire prima una fetta completa e giocabile (base, Robigo, arma iniziale, Fameterna, Zarko), controllarla e solo dopo estenderla.

Suggerimento di Claude, non vincolante: la grafica low-poly con retinatura ricorda le console degli anni Novanta. Può ispirare il suono, ma non obbliga al chiptune.

## Limiti da rispettare

- **Diritti.** Tutto originale o con licenza che permetta la vendita su App Store. Conservare la prova della licenza. Nessun servizio a pagamento, credito o acquisto senza il sì dell'utente.
- **Telefono.** Il gioco si usa soprattutto con l'altoparlante del telefono, che rende poco i bassi. Deve funzionare lì e in cuffia.
- **Prestazioni.** Nessuno scatto durante la corsa, memoria e batteria sotto controllo. Seguire [quando misurare](prestazioni.md#prestazioni-e-batteria). Indicare quanto pesa in più il gioco: oggi `audio.js` è quasi vuoto.
- **Avvio.** I browser fanno partire l'audio solo dopo un tocco: `SND.init()` arriva a ogni tocco. Su iPhone una telefonata o Siri mettono l'audio in `interrupted`: va ripreso al tocco successivo.
- **Volumi.** `SND.setPrefs(musica, effetti)` riceve due valori 0..1 dai cursori. A zero quel gruppo deve tacere del tutto, code comprese. Con entrambi a zero l'audio si sospende.
- **Pagina nascosta.** `SND.suspend()` ferma tutto. **Risparmio batteria:** `SND.setEco(true)` chiede una versione più leggera.
- **Errori.** Un errore audio non deve fermare il gioco. Un evento sconosciuto va ignorato.
- **Senza rete.** Il gioco funziona offline. Eventuali file nuovi vanno aggiunti a `build.py` (hash e lista `CORE` di `sw.js`), `tools/dev.sh`, `tools/artifact.sh` e `ios-app/prepara.mjs`.
- **Gioco invariato.** Non toccare difficoltà, tempi e meccaniche. I punti di aggancio si possono aggiungere o spostare se serve al suono.

## Interfaccia

`game.js` chiama `window.SND`. Elenco completo degli eventi e dei valori: `node tools/eventi_audio.js -v`. Lo stesso comando fallisce se in `audio.js` ne manca uno.

### Ogni fotogramma

- `scene(nome, info)`: dove siamo. Nomi: `base` (titolo e hangar), `volo`, `decollo`, `strada`, `arena`, `boss`, `mercante`, `casino`, `santuario`, `armeria`, `patto`, `premio`, `fine`, `niente`.
- `info`, oggetto riusato, da non conservare: `planet` 0-4 (Robigo, Manes, Persona, Favilla, Augura), `cycle` giro di Ascesa, `clima`, `view` schermata della base, `state` stato interno, `pause`, `fork` bivio, `dying`, `cine` ingresso del boss, `bossPhase` 1-2, `bossHp` e `hp` 0..1. `rientro` 0..1 va da 0 a 1 quando un ingresso finisce e si torna a giocare. `angoscia` 0..1 cresce nell'ingresso di Numen.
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

## Controlli da fare

Claude non sente: può misurare, non giudicare se un suono è bello. Dirlo sempre, senza dichiarare «bello» ciò che è solo misurato.

- Registrare l'uscita vera del gioco (strada, mischia, boss, base, Zarko, volo) e misurare volume medio, picchi, distorsione, bande, silenzi.
- Verificare che pericolo, danno e preavvisi dei boss restino udibili nella mischia.
- Ascolto ripetuto simulato: varietà degli spari, punti di giunzione dei loop, brani che non si ripetono troppo presto.
- Volumi a zero, pausa, pagina nascosta, telefonata, risparmio batteria, avvio senza rete, corsa ripresa.
- Prestazioni prima e dopo sulle stesse scene, muto contro sonoro.
- Consegnare all'utente registrazioni brevi e ordinate da ascoltare in cuffia e dal telefono. Il giudizio finale è suo e dei suoi amici.

Finito il lavoro, sostituire questo documento con la specifica del nuovo audio e aggiornare [le questioni aperte](in-sospeso.md).
