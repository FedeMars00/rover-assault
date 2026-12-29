#!/bin/bash
# dal laboratorio al gioco. bash rifai.sh tutto = ricalcola ogni brano ed effetto (circa mezz'ora) ; bash rifai.sh = solo pacchetti, indice e copia di prova
set -e
cd /home/claude/aud
if [ "$1" = tutto ]; then printf '%s\n' m_base m_robigo b_fameterna m_manes b_candore m_persona b_dilago m_favilla b_deriva m_augura b_numen m_zarko m_luoghi | xargs -P2 -I{} python3 {}.py; python3 rendi.py | tail -1; fi
python3 impacchetta.py | tail -2; cd /home/claude/rover-assault; bash tools/dev.sh; node tools/eventi_audio.js
