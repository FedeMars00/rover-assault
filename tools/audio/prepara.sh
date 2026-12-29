#!/bin/bash
# prepara il laboratorio dei suoni in /home/claude/aud e i campioni CC0 in /home/claude/smp (circa 3 GB). bash tools/audio/prepara.sh ; poi vedi docs/audio.md
# servono python3 con numpy scipy numba soundfile playwright matplotlib, ffmpeg, git
set -e
D="$(cd "$(dirname "$0")" && pwd)"; mkdir -p /home/claude/aud/{cache,out,fxout,log,reg} /home/claude/smp; cp -n "$D"/*.py "$D"/*.json "$D"/*.sh "$D"/audio.src.js /home/claude/aud/; cp -n "$D"/cache/*.json /home/claude/aud/cache/; cd /home/claude/smp
sp(){ u=$1; h=$2; shift 2; d=$(basename $u); [ -f $d/.fatto ] && return; rm -rf $d; git clone -q --filter=blob:none --no-checkout https://github.com/$u $d; git -C $d config core.autocrlf false; git -C $d sparse-checkout init --no-cone; printf '%s\n' "$@" > $d/.git/info/sparse-checkout; git -C $d checkout -q $h; touch $d/.fatto; echo "$d $(du -sh $d --exclude=.git | cut -f1)"; }
sp sgossner/VSCO-2-CE 52ceb8232052f43e60090dbdccc6eff7d0252ac2 '/LICENSE' '/Strings/' '/Brass/' '/Woodwinds/' '/Percussion/' '/VSCO 1 Percussion/' '/Keys/'
sp sgossner/VCSL 7f9e4b50cf48d03092cbcb8091c77bc67cd81409 '/LICENSE' '/Aerophones/Edge-blown Aerophones/' '!/Aerophones/Edge-blown Aerophones/*/Releases/' '/Aerophones/Free Aerophones/Harmonica-Hohner-Special20-C/Sustains/' '/Aerophones/Free Aerophones/Siren/' '/Aerophones/Lip Aerophones/' '/Aerophones/Reed Aerophones/' '/Chordophones/Composite Chordophones/' '/Chordophones/Zithers/Dan Tranh/' '/Chordophones/Zithers/Harpsichord, French/Sustains/' '/Chordophones/Zithers/Harpsichord, Flemish/Sustains/' '/Chordophones/Zithers/Psaltery, Bowed and Plucked/' '/Chordophones/Zithers/Upright Piano, Knight/Sustains/' '/Chordophones/Zithers/Grand Piano, Kawai/Sustains/' '/Idiophones/' '/Membranophones/' '/Electrophones/TX81Z/'
sp sfzinstruments/karoryfer.black-and-blue-basses 6e7d674cdb41be7a54dbccb15472401ad01099b9 '/license' '/Samples/babyblue/reg/' '/Samples/darkblack/reg/' '/Samples/darkblack/stac/' '/Samples/darkblack/btb/'
sp sfzinstruments/karoryfer.big-rusty-drums f07ce00df34a46b6b08375be56fe116cf15782bc '/LICENSE' '/Samples/'
sp sfzinstruments/karoryfer.war-tuba 5b62dd6ef6b00281bb734769e44a63f5e013018a '/LICENSE' '/Samples/'
sp sfzinstruments/karoryfer.meatbass ac9e859564bda286ab5ec672d00ff1aa2fef2895 '/LICENSE' '/Samples/'
# nel deposito d'origine i campioni di chitarra hanno gli a capo convertiti: fixcr.py li ripara, quelli in guasti.txt restano rotti e non si usano
if [ ! -f karoryfer.black-and-green-guitars/.fatto ]; then sp sfzinstruments/karoryfer.black-and-green-guitars b3b3249d37dc977a1a297bd2dc053e6d9b6b805c '/LICENSE' '/Samples/'; python3 "$D"/fixcr.py | tail -1; while read -r f; do rm -f "karoryfer.black-and-green-guitars/$f"; done < "$D"/guasti.txt; fi
echo pronto
