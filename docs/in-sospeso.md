# Decisioni e verifiche aperte

## Prove con il giocatore

- **Ascolto.** Giudicare i suoni elettronici della 8.4.0, in cuffia e dall'altoparlante: brani di tutti i pianeti (all'ascolto è stato provato solo Robigo), spari continui, versi dei nemici, suoni che stancano. Le misure coprono solo livelli, tempi e chiarezza dei segnali.
- **Telefono reale.** Provare l'audio su iPhone: primo tocco, telefonata e Siri, blocco schermo, scatti, batteria con e senza suono. Misurare fluidità, calore e caricamento dei bordi. Provare ingresso, arena e morte di Numen, le tempeste più veloci (2,5 s per schivare) e la fluidità di archi e gallerie (8.18.0). Verificare i colpi a retino della 8.2.0 (leggibilità, dimensione del dardo, fluidità) e il doppio tocco di Boreale con un pollice. Mancano dati confermati per la versione attuale.
- **Tutto schermo (8.20.0).** Provare su iPhone la distanza dalla tacca, l'altezza di HUD e pulsanti e la fluidità: si disegna circa il 20% di pixel in più. Provare un iPad vero, anche in orizzontale e con la finestra ridotta.
- **Corsa.** Valutare la difficoltà dei pianeti successivi al primo, la protezione di mezzo secondo e la cura completa a ogni cambio di pianeta. I risultati del bot vanno tenuti separati dall'esperienza su telefono.
- **Base.** Verificare accesso da GIOCA, pesi del completamento e mensole dei trofei.
- **Zarko.** Valutare la trattativa, il pacco chiuso, la rimozione di sconto cliente, scanner e scorte, il ritmo delle mani, la leggibilità dei trucchi, i prezzi e la durata del casinò.

## Proposte da confermare

- [Nemici](nemici.md) · creature speciali di Augura e Favilla, nomi Rosone, Tessidune, Soffione e Chelamaglio, nomi delle zone di Robigo, testi del bestiario e dei pianeti (7.8.0-7.8.1).

- [Oggetti](roguelite.md#oggetti-e-attivazioni) · nuovi disegni dei 90 oggetti (7.9.0).
- [Grafica](grafica.md#colpi-e-dissolvenza-vx) · togliere il contorno scuro anche dal getto del Lanciafiamme: chiesto dopo la 8.19.0, in attesa di risposta.
- [Mondi](mondi.md#temi-dei-mondi) · disegno di archi e gallerie (8.18.0). Pareti dei canyon e ponti sul vuoto hanno ancora i modelli vecchi: decidere se rifarli.
- [Boss](boss.md#fameterna--robigo) · nuovo disegno di Fameterna (8.18.0), nome «Marea di pietra» (7.10.0).
- [Storia](storia.md) · approvare le tre frasi del finale.
- [Interfaccia](interfaccia.md) e [mondi](mondi.md) · soggetti di pianeti ed emblemi, cieli, scene ai bordi e arrivo del rover con i razzi. Decidere se usare il decollo anche per il ritorno all'hangar.
- [Nemici](nemici.md) · forme dei colpi e degli oggetti che cadono dall'alto. Valutare la leggibilità senza CORROSO e senza emblemi a terra.
- [Armi](armi.md) · punti di attacco al rover, bivi, Gelo e Ruggine. L'eventuale decima arma è da scegliere.
- [Rover](rover-armature.md) · traguardi proposti per Rottamaia, Boreale, Simbionte e Meridiana.
- [Mercante](mercante.md) · battute di Zarko al casinò. Tre battute su Robigo parlano ancora di ruggine e trivelle: proposte pronte, in attesa di risposta.

## Dettagli da definire per le regole approvate

- [Colpi del rover](armi.md#modelli-e-colpi-del-rover) · armi, Gelo, Ruggine e oggetti sono rifatti (8.10.0), come le morti di boss, casse e guardiani (8.11.0). Resta il controllo delle 116 combinazioni. Provare su iPhone il tempo di incandescenza della Gatling.
- [Ricompense](roguelite.md#ricompense) · quali premi importanti offriranno due oggetti.
- [Patto oscuro](roguelite.md#patto-oscuro-e-santuario) · costo di ciascun oggetto nella fascia approvata.

## Verifiche tecniche

- [Boss](boss.md) · estendere le misure degli impatti a Numen, raffiche e attacchi unici. `tools/rev/impatti.py` copre le corsie dei primi quattro boss.
- [Vibrazione su iPhone](ios.md#ponte-nativo-gamejs) · compilare il plugin in Xcode e giudicare al tatto forza e nitidezza dei disegni.
- [iPhone](ios.md#preparazione-alla-distribuzione) · uscita sull'App Store chiesta il 30 dicembre 2026. Serve un Mac con Xcode 26 o successivo. Decidere come trattare il casinò di Zarko nella fascia d'età (gioco d'azzardo simulato: 13+ se raro, 18+ se frequente, R 18+ in Australia). Nominare iPad in informativa e assistenza. Preparare testi e immagini dello store.
- [iPhone](ios.md) · al momento di preparare l'app confermare il bundle ID definitivo e l'email di contatto, compilare in Xcode, provare su iPhone e far rivedere lo spagnolo a un madrelingua.
