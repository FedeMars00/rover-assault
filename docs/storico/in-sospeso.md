# Appunti di sviluppo e riscontri di dicembre

**Archivio.** Questi appunti possono contenere indicazioni superate. Consulta la scheda corrente [«Decisioni e verifiche aperte»](../in-sospeso.md) o torna allo [storico](README.md).

## Boss rifatti

[Fonte alla riga 5](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/in-sospeso.md#L5)

> - Animazioni e attacchi: Fameterna (4.9.0 e 4.13.0, restano `volley` e `rain`), Candore (4.10.0), Dilago (4.11.0), Deriva (4.12.0).
> - Artifact: dal 26 dicembre 2026 ha tutti e 5 i pianeti sbloccati (`tools/artifact.sh`), su richiesta dell'utente; GitHub Pages no.

## Documento di design

[Fonte alla riga 9](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/in-sospeso.md#L9)

> - Documento vivo di Claude Docs: https://claude.ai/artifact/EMTnM1J1fPsrNh4FeAAkJC (id 6c222ecf-a6b0-477e-bb1a-323c9208ef09). Voci segnate Deciso / Proposta / Aperto: solo le prime sono approvate. Aggiornarlo a ogni decisione nuova.
> - Ordine proposto dopo la 5.0.0: leggibilita', vertical slice (Blaster su Robigo), armi a ondate con bivi a Lv.5 e Lv.10, effetti di stato, Zarko, mondo e grafica.
> - FATTA la vertical slice (5.2.0): Blaster e Fulmine con modelli in Blender, colpi che pesano, bivi a Lv.5 e Lv.10, suoni a strati, furia dei boss, strada aperta su Robigo. APPROVATI dall'utente dopo averci giocato: peso dei colpi, design del Blaster, qualita' generale, strada senza corsie. Suoni bocciati (metallici, campana) e rifatti nella 5.2.1: chiedere se ora vanno.
> - FATTI: armi e strada libera (5.5.0), leggibilita' ed effetti di stato visibili (5.6.0, `docs/nemici.md`).
> - FATTI Zarko (5.7.0, `docs/mercante.md`) e i pianeti in Blender (5.8.0, `docs/mondi.md`), la ruggine (5.9.0, `docs/armi.md`).
> - FATTO Casino' di Zarko (6.0.0, `docs/mercante.md`). Da provare: ritmo delle mani, si capisce quando bara?, prezzi dei premi, durata.
> - FATTI completamento fino al 111% e base riorganizzata (6.1.0, `docs/roguelite.md` e `docs/interfaccia.md`). Da provare: pesi delle voci, GIOCA diretto, mensole dei trofei.
> - NO per ora all'incentivo giornaliero (l'utente vuole aspettare).
> - Zarko resta con la trattativa attuale; la ruggine su tutti va bene ("ruggine cosmica").
> - FATTO Numen (5.10.0, `docs/boss.md`, ultima sezione). Da provare sul telefono: scatti nell'arena finale, ingresso e morte nuovi.
> - Decisi il 26 dicembre 2026: il fiore di Dilago resta com'e'; Numen si rifa', ma piu' avanti; i due rombi sulla barra del percorso restano; preferite Blaster, Fulmine e Gatling; niente copie separate del gioco, si lavora su quello attuale.
> - L'utente vuole critiche oggettive e domande da studio spiegate in parole semplici.

## Approvate dall'utente

[Fonte alla riga 39](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/in-sospeso.md#L39)

> - 27 dicembre 2026: Meridiana al posto della Fucina; occhi sul visore del rover in corsa e nell'hangar (spenti SOLO nel finale); trenta oggetti diversi da Zarko per il 111%.
> - Dilago di carne livida (bolle piu' grandi: no, per ora va bene cosi'); Fucina senza corna; la parabola con una luce sola come volto di Deriva; i suoi colpi che accecano o rallentano; i testi delle quattro inquadrature dell'inizio; il nocciolo coi semi di Dilago; Zarko che disinfetta il bancone.
> - Chiuse il 26 dicembre 2026: niente occhi azzurri nel finale; armeria garantita e anticipata SOLO sul pianeta 1, gli altri restano come sono; l'inizio nuovo si rivede una volta da solo.

## Provato dall'utente e dai suoi amici su telefoni veri

[Fonte alla riga 44](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/in-sospeso.md#L44)

> - Piace. Fluidita' a posto (60 fps). DIFFICOLTA' DA NON TOCCARE: boss impegnativi e giusto cosi', duri col solo blaster, meglio con un'altra arma.
