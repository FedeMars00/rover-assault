# Decisioni e verifiche aperte

## Prove con il giocatore

- **Ascolto.** Giudicare i suoni elettronici della 8.4.0, in cuffia e dall'altoparlante: brani di tutti i pianeti (all'ascolto è stato provato solo Robigo), spari continui, versi dei nemici, suoni che stancano. Le misure coprono solo livelli, tempi e chiarezza dei segnali.
- **Evoluzione dell'arma.** Il suono attuale è bocciato. Tre proposte da ascoltare: energia, meccanica, potenziamento (`tools/audio/evoprove.py`). Attendere la scelta.
- **Ingresso di Numen.** Senza frasi i primi dieci secondi sono quasi bui (`VSQ.full`, 19,2 s). Decidere se accorciarli.
- **Telefono reale.** Provare l'audio su iPhone: primo tocco, telefonata e Siri, blocco schermo, scatti, batteria con e senza suono. Misurare fluidità, calore e caricamento dei bordi. Provare ingresso, arena e morte di Numen. Verificare i colpi a retino della 8.2.0 (leggibilità, dimensione del dardo, fluidità) e il doppio tocco di Boreale con un pollice. Mancano dati confermati per la versione attuale.
- **Corsa.** Valutare la difficoltà dei pianeti successivi al primo, la protezione di mezzo secondo e la cura completa a ogni cambio di pianeta. I risultati del bot vanno tenuti separati dall'esperienza su telefono.
- **Base.** Verificare accesso da GIOCA, pesi del completamento e mensole dei trofei.
- **Zarko.** Valutare la trattativa, il pacco chiuso, la rimozione di sconto cliente, scanner e scorte, il ritmo delle mani, la leggibilità dei trucchi, i prezzi e la durata del casinò.

## Proposte da confermare

- [Nemici](nemici.md) · creature speciali di Augura e Favilla, nomi Rosone, Tessidune, Soffione e Chelamaglio, nomi delle zone di Robigo, testi del bestiario e dei pianeti (7.8.0-7.8.1).

- [Oggetti](roguelite.md#oggetti-e-attivazioni) · nuovi disegni dei 90 oggetti (7.9.0).
- [Boss](boss.md#fameterna--robigo) · disegno di Fameterna, nome «Marea di pietra» (7.10.0).
- [Storia](storia.md) · approvare le tre frasi del finale.
- [Interfaccia](interfaccia.md) e [mondi](mondi.md) · soggetti di pianeti ed emblemi, cieli, scene ai bordi e arrivo del rover con i razzi. Decidere se usare il decollo anche per il ritorno all'hangar.
- [Nemici](nemici.md) · forme dei colpi e degli oggetti che cadono dall'alto. Valutare la leggibilità senza CORROSO e senza emblemi a terra.
- [Armi](armi.md) · punti di attacco al rover, bivi, Gelo e Ruggine. L'eventuale decima arma è da scegliere.
- [Rover](rover-armature.md) · traguardi proposti per Rottamaia, Boreale, Simbionte e Meridiana.
- [Mercante](mercante.md) · battute di Zarko al casinò. Tre battute su Robigo parlano ancora di ruggine e trivelle: proposte pronte, in attesa di risposta.

## Dettagli da definire per le regole approvate

- [Colpi del rover](armi.md#modelli-e-colpi-del-rover) · dopo la 8.2.0 (Blaster, Fulmine, Lanciafiamme) rifare le altre sei armi, due alla volta con i bivi, poi l'aspetto di Gelo e Ruggine sui colpi, quindi controllare le 116 combinazioni. Boss, casse e guardiani muoiono ancora come prima: decidere se estendere il retino.
- [Ricompense](roguelite.md#ricompense) · quali premi importanti offriranno due oggetti.
- [Patto oscuro](roguelite.md#patto-oscuro-e-santuario) · costo di ciascun oggetto nella fascia approvata.

## Verifiche tecniche

- [Boss](boss.md) · estendere le misure degli impatti a Numen, raffiche e attacchi unici. `tools/rev/impatti.py` copre le corsie dei primi quattro boss.
- [iPhone](ios.md) · al momento di preparare l'app confermare il bundle ID definitivo e l'email di contatto, compilare in Xcode, provare su iPhone e far rivedere lo spagnolo a un madrelingua.
