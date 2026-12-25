# Sito pubblico: anteprima dei link e cache

Dettaglio di `CLAUDE.md` (regole e indice stanno li'). Le sezioni citate per nome possono stare in un altro file di `docs/`.

## Anteprima dei link (Open Graph)
- `og.png` 1200x1200 nel repo: titolo vero del gioco (logo SVG, riga RA-07, sottotitolo CREATURE · TRA LE STELLE catturati dalla schermata del titolo con sfondo trasparente) su uno sfondo di spazio e galassie fatto apposta, retinato a 16 colori come il gioco, con angoli ciano. Generatori in `tools/og/`: `title.py` (cattura a 4x con i font del gioco da npm `@fontsource`, scrive in /home/claude/work/og), `bg.py` (nebulose, 5 galassie a spirale, stelle e scintille a 4 punte, Bayer 4x4), `compose.py` (unisce e salva `og.png`, ~65 KB). Meta `og:*`/`twitter:card summary` in testa a index.html con URL assoluto di GitHub Pages (`https://fedemars00.github.io/rover-assault/og.png?v=<sha12>`: se cambia l'immagine aggiornare il `?v`). Le anteprime dei link claude.ai degli artifact le genera claude.ai: queste meta valgono per il sito pubblicato su Pages.

## Cache degli asset su GitHub Pages
- `index.html` usa `?v=<12 caratteri SHA del blob Git>` per `game.js` e `audio.js`, sia nei preload sia negli script, e per `fonts.css` (3.13.0). `build.py` rigenera le versioni dagli effettivi file. Quando si modifica direttamente un JS via GitHub API, aggiornare contestualmente entrambe le occorrenze del suo URL usando lo SHA del nuovo blob. Non cambiare origine o chiave localStorage: i salvataggi restano intatti. Un commit su main non garantisce da solo che Pages abbia terminato il deployment.
