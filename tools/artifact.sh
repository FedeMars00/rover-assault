#!/bin/bash
# copia per l'artifact (richiesta utente, 26 dicembre 2026): come il repo, ma con tutti e 5 i pianeti sbloccati (DEV_PL). GitHub Pages resta normale.
# bash tools/artifact.sh -> "artok"; poi publish_files da /home/claude/art (index.html, game.js, es.js, audio.js, suoni/*.mp3)
set -e
D="$(cd "$(dirname "$0")/.." && pwd)"; cd "$D"; O=/home/claude/art; mkdir -p $O
sed -e 's/^const DEV_PL=false;/const DEV_PL=true;/' game.js > $O/game.js; [ "$(grep -c '^const DEV_PL=true;' $O/game.js)" = 1 ]; node --check $O/game.js
# la firma ?v= deve cambiare, altrimenti il telefono tiene in cache il game.js coi pianeti chiusi
H=$(sha1sum $O/game.js | cut -c1-12); sed -E "s/(game\.js\?v=)[0-9a-f]+/\1$H/g" index.html > $O/index.html; [ "$(grep -c "game.js?v=$H" $O/index.html)" = 2 ]
mkdir -p $O/suoni; rm -f $O/suoni/*; cp suoni/*.mp3 $O/suoni/; cp es.js audio.js fonts.css three.min.js manifest.json *.png $O/
sed -E "s/(game\.js\?v=)[0-9a-f]+/\1$H/; s/(const V=')[0-9a-f]+/\1$H/" sw.js > $O/sw.js; [ "$(grep -c "game.js?v=$H" $O/sw.js)" = 1 ]; node --check $O/sw.js; echo artok
