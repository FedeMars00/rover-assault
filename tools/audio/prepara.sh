#!/bin/bash
# prepara il laboratorio dei suoni in /home/claude/aud: bash tools/audio/prepara.sh ; poi vedi docs/audio.md. Nessuna registrazione da scaricare: tutto e' calcolato
# servono python3 con numpy scipy numba soundfile samplerate playwright matplotlib, ffmpeg
set -e
D="$(cd "$(dirname "$0")" && pwd)"; mkdir -p /home/claude/aud/{cache,out,fxout,log,reg}; cp -n "$D"/*.py "$D"/*.json "$D"/*.sh "$D"/audio.src.js /home/claude/aud/; echo pronto
