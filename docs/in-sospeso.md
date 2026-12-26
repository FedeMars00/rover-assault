# Lavoro in sospeso (26 dicembre 2026, versione 4.9.0)
Da leggere all'inizio di una chat nuova. Togliere le voci chiuse, aggiungere quelle nuove.

## Domande aperte all'utente
- **Armeria sugli altri pianeti**: l'arco dell'armeria della prima strada compare di rado anche li' (15% su Persona, vedi `docs/roguelite.md`, "Pianeta 1"). Corretto solo sul pianeta 1. Correggerlo ovunque rende i pianeti piu' facili: chiedere.
- **Finale**: tolti gli occhi azzurri (unica delle sei idee di Claude che l'utente non ha nominato tra quelle approvate). Il visore ora resta spento e lo zoom e' piu' freddo: chiedere se va bene cosi' o se li rivuole.
- **Corsa del giorno** (`docs/idee.md`) e **App Store** (bundle id, contatto): "ci pensiamo poi".

## Approvate dall'utente (26 dicembre 2026), da non rimettere in discussione
- Dilago di carne livida (bolle piu' grandi: no, per ora va bene cosi'); Fucina senza corna; la parabola con una luce sola come volto di Deriva; i suoi colpi che accecano o rallentano; i testi delle quattro inquadrature dell'inizio; il nocciolo coi semi di Dilago; Zarko che disinfetta il bancone.

## Provato dall'utente e dai suoi amici su telefoni veri (artifact e GitHub Pages)
- Piace. Fluidita' a posto (60 fps). DIFFICOLTA' DA NON TOCCARE: boss impegnativi e giusto cosi', duri col solo blaster, meglio con un'altra arma.

## Da verificare
- **Impatti dei boss**: misurati con `tools/rev/impatti.py` solo i colpi di corsia di Fameterna, Candore, Dilago e Deriva. Mancano Numen, raffiche e attacchi unici.
- **Ingressi dei boss**: rifatto quello di Deriva, adattato quello di Dilago; Fameterna, Candore e Numen sono quelli di prima.
- **Spagnolo**: tradotto da Claude, da far leggere a un madrelingua prima dell'App Store.

## Verso l'App Store (`docs/ios.md`)
- Progetto iOS mai compilato in Xcode. Mancano l'identificativo dell'app (bundle id) e il modo di contatto. Gioco gratis, senza pubblicita' per ora, con link al portfolio.

## Come lavorare con l'utente
- Scrive e parla in italiano, spesso a voce: i messaggi vocali possono arrivare in ritardo o ripetuti, controllare prima se la richiesta e' gia' stata fatta.
- Dire sempre quali idee sono di Claude e lasciar scegliere lui. Avvisare quando un compito finisce e quando ne comincia un altro. Prove proporzionate, senza dilungarsi.
