# Lavoro in sospeso (26 dicembre 2026, versione 4.7.0)
Da leggere all'inizio di una chat nuova. Togliere le voci chiuse, aggiungere quelle nuove.

## Domande aperte all'utente
- **Rosa di Dilago**: oggi e' il magenta acceso dei fiori di Persona (`0xff3cac`). L'utente non e' sicuro che gli piaccia. Proposta di Claude: spegnerlo verso una carne livida e lasciare il fluo solo alle bolle. Aspettare la risposta.
- **Idee di Claude gia' nel gioco, da confermare o togliere**: la parabola con una luce sola come volto di Deriva; i suoi colpi che accecano o rallentano invece di bruciare; gli occhi azzurri del rover nel finale; i testi delle quattro diapositive dell'inizio; il nocciolo coi semi di Dilago; Zarko che disinfetta il bancone.
- **Armatura di Favilla (Forgia)**: descritta come ossa di drago, viene dal tempo in cui il boss era un drago. Ora Deriva non lo e' piu': chiedere se va cambiata.

## Da verificare
- **Mai provato su un telefono vero**: fluidita', gesti, suono del radar nel finale, difficolta'.
- **Impatti dei boss**: misurati con `tools/rev/impatti.py` solo i colpi di corsia di Fameterna, Candore, Dilago e Deriva. Mancano Numen, raffiche e attacchi unici.
- **Ingressi dei boss**: rifatto quello di Deriva, adattato quello di Dilago; Fameterna, Candore e Numen sono quelli di prima.
- **Difficolta'**: robot con abilita' .85, 3 corse vinte su 12 sia su Persona sia su Favilla.
- **Spagnolo**: tradotto da Claude, da far leggere a un madrelingua prima dell'App Store.

## Verso l'App Store (`docs/ios.md`)
- Progetto iOS mai compilato in Xcode. Mancano l'identificativo dell'app (bundle id) e il modo di contatto. Gioco gratis, senza pubblicita' per ora, con link al portfolio.

## Come lavorare con l'utente
- Scrive e parla in italiano, spesso a voce: i messaggi vocali possono arrivare in ritardo o ripetuti, controllare prima se la richiesta e' gia' stata fatta.
- Dire sempre quali idee sono di Claude e lasciar scegliere lui. Avvisare quando un compito finisce e quando ne comincia un altro. Prove proporzionate, senza dilungarsi.
