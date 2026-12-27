# Lavoro in sospeso (26 dicembre 2026, versione 7.2.0)
Da leggere all'inizio di una chat nuova. Togliere le voci chiuse, aggiungere quelle nuove.

## Boss rifatti (26 dicembre 2026)
- Animazioni e attacchi: Fameterna (4.9.0 e 4.13.0, restano `volley` e `rain`), Candore (4.10.0), Dilago (4.11.0), Deriva (4.12.0).
- Artifact: dal 26 dicembre 2026 ha tutti e 5 i pianeti sbloccati (`tools/artifact.sh`), su richiesta dell'utente; GitHub Pages no.

## Documento di design (26 dicembre 2026): LEGGERE PRIMA DI PROPORRE MODIFICHE
- Documento vivo di Claude Docs: https://claude.ai/artifact/EMTnM1J1fPsrNh4FeAAkJC (id 6c222ecf-a6b0-477e-bb1a-323c9208ef09). Voci segnate Deciso / Proposta / Aperto: solo le prime sono approvate. Aggiornarlo a ogni decisione nuova.
- Ordine proposto dopo la 5.0.0: leggibilita', vertical slice (Blaster su Robigo), armi a ondate con bivi a Lv.5 e Lv.10, effetti di stato, Zarko, mondo e grafica.
- FATTA la vertical slice (5.2.0): Blaster e Fulmine con modelli in Blender, colpi che pesano, bivi a Lv.5 e Lv.10, suoni a strati, furia dei boss, strada aperta su Robigo. APPROVATI dall'utente dopo averci giocato: peso dei colpi, design del Blaster, qualita' generale, strada senza corsie. Suoni bocciati (metallici, campana) e rifatti nella 5.2.1: chiedere se ora vanno.
- FATTI: armi e strada libera (5.5.0), leggibilita' ed effetti di stato visibili (5.6.0, `docs/nemici.md`).
- FATTI Zarko (5.7.0, `docs/mercante.md`) e i pianeti in Blender (5.8.0, `docs/mondi.md`), la ruggine (5.9.0, `docs/armi.md`).
- FATTO Casino' di Zarko (6.0.0, `docs/mercante.md`). Da provare: ritmo delle mani, si capisce quando bara?, prezzi dei premi, durata.
- FATTI completamento fino al 111% e base riorganizzata (6.1.0, `docs/roguelite.md` e `docs/interfaccia.md`). Da provare: pesi delle voci, GIOCA diretto, mensole dei trofei.
- NO per ora all'incentivo giornaliero (l'utente vuole aspettare).
- Zarko resta con la trattativa attuale; la ruggine su tutti va bene ("ruggine cosmica").
- FATTO Numen (5.10.0, `docs/boss.md`, ultima sezione). Da provare sul telefono: scatti nell'arena finale, ingresso e morte nuovi.
- Decisi il 26 dicembre 2026: il fiore di Dilago resta com'e'; Numen si rifa', ma piu' avanti; i due rombi sulla barra del percorso restano; preferite Blaster, Fulmine e Gatling; niente copie separate del gioco, si lavora su quello attuale.
- L'utente vuole critiche oggettive e domande da studio spiegate in parole semplici.

## Domande aperte all'utente
- 7.1.0 e 7.2.0, scelte di Claude da confermare: testi del finale, punto d'attacco di ogni arma, forma dei colpi nemici, cosa si vede nei cieli.
- Mai provato su un telefono vero: fluidita', calore, arena di Numen.
- Corsa unica 7.0.0 (`docs/roguelite.md`): i pianeti dopo sono abbastanza duri? 25 minuti di corsa intera vanno bene? Vita piena a ogni pianeta (idea di Claude)?
- Rover 6.4.0 (`docs/rover-armature.md`): i traguardi di Rottamaia, Boreale, Simbionte e Meridiana sono idee di Claude. Lo scatto di Boreale col doppio tocco viene bene col pollice?
- DA PENSARE INSIEME: cosa cambia in partita secondo il rover scelto.
- Bordi 6.3.0 (`docs/mondi.md`): piacciono i luoghi nuovi (42 modelli, idee di Claude)? Da provare sul telefono: tempo di caricamento, qualche zona da rifare?
- Zarko 5.7.0: la trattativa diverte o e' un perditempo? Pacco chiuso, e tolti sconto cliente, scanner e scorte: vanno bene?
- Leggibilita' 5.6.0: colpi nemici tutti rossi, CORROSO tolto ed emblemi delle arene tolti sono scelte di Claude: vanno bene?
- Armi: lista chiusa e rifatta nella 5.5.0 (`docs/armi.md`, "Nove armi"). I rami delle armi e il funzionamento del Gelo sono idee di Claude: l'utente deve ancora provarli.
- Con la protezione di mezzo secondo il bot vince un po' di piu' (6/7 su Robigo, 3/6 su Persona): troppo facile o va bene?
- Motore, razzi e decollo della 5.3.0: vanno bene? Il decollo anche per TORNA ALL'HANGAR (idea di Claude)?
- Com'e' andata la prova della 5.1.0 sul telefono (fluidita', calore, pixel)?
- Cosa fa tornare il giocatore: corsa del giorno o missioni brevi?
- **Corsa del giorno** (`docs/idee.md`) e **App Store** (bundle id, contatto): "ci pensiamo poi".

## Approvate dall'utente (26 dicembre 2026), da non rimettere in discussione
- 27 dicembre 2026: Meridiana al posto della Fucina; occhi sul visore del rover in corsa e nell'hangar (spenti SOLO nel finale); trenta oggetti diversi da Zarko per il 111%.
- Dilago di carne livida (bolle piu' grandi: no, per ora va bene cosi'); Fucina senza corna; la parabola con una luce sola come volto di Deriva; i suoi colpi che accecano o rallentano; i testi delle quattro inquadrature dell'inizio; il nocciolo coi semi di Dilago; Zarko che disinfetta il bancone.
- Chiuse il 26 dicembre 2026: niente occhi azzurri nel finale; armeria garantita e anticipata SOLO sul pianeta 1, gli altri restano come sono; l'inizio nuovo si rivede una volta da solo.

## Provato dall'utente e dai suoi amici su telefoni veri (artifact e GitHub Pages)
- Piace. Fluidita' a posto (60 fps). DIFFICOLTA' DA NON TOCCARE: boss impegnativi e giusto cosi', duri col solo blaster, meglio con un'altra arma.

## Da verificare
- **Impatti dei boss**: misurati con `tools/rev/impatti.py` solo i colpi di corsia di Fameterna, Candore, Dilago e Deriva. Mancano Numen, raffiche e attacchi unici.
- **Ingressi dei boss**: rifatto quello di Deriva, adattato quello di Dilago; Fameterna e Candore sono quelli di prima; Numen stessa regia, corpo nuovo (5.10.0).
- **Spagnolo**: tradotto da Claude, da far leggere a un madrelingua prima dell'App Store.

## Verso l'App Store (`docs/ios.md`)
- Progetto iOS mai compilato in Xcode. Mancano l'identificativo dell'app (bundle id) e il modo di contatto. Gioco gratis, senza pubblicita' per ora, con link al portfolio.

## Come lavorare con l'utente
- Scrive e parla in italiano, spesso a voce: i messaggi vocali possono arrivare in ritardo o ripetuti, controllare prima se la richiesta e' gia' stata fatta.
- Dire sempre quali idee sono di Claude e lasciar scegliere lui. Avvisare quando un compito finisce e quando ne comincia un altro. Prove proporzionate, senza dilungarsi.
