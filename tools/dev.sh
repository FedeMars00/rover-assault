#!/bin/bash
# costruisce, controlla e prepara la copia di prova: bash tools/dev.sh -> "devok"
set -e
D="$(cd "$(dirname "$0")/.." && pwd)"; cd "$D"; O=${OUT:-/home/claude/dev}; mkdir -p $O /home/claude/rev
python3 build.py >/dev/null; node --check game.js; node --check audio.js; node --check es.js
sed -e 's/^const DEV_PL=false;/const DEV_PL=true;/' -e 's/^const DEV_BX=false;/const DEV_BX=true;/' game.js > $O/game.js
mkdir -p $O/suoni; rm -f $O/suoni/*; cp suoni/*.mp3 $O/suoni/; cp index.html es.js audio.js fonts.css three.min.js manifest.json sw.js *.png $O/; cp tools/rev/*.py tools/rev/*.sh /home/claude/rev/; echo devok
