#!/bin/bash
# costruisce three.min.js con le sole classi usate dal gioco: bash tools/three/build.sh [cartella con three ed esbuild installati]
set -e
D="$(cd "$(dirname "$0")/../.." && pwd)"; N=${1:-/tmp/t3}
[ -d $N/node_modules/three ] || (mkdir -p $N && cd $N && npm i three@0.188.0 esbuild >/dev/null)
U=$(cat $D/game.js $D/src/*.js | grep -o "THREE\.[A-Za-z0-9]*" | sort -u | sed 's/THREE\.//' | grep -v "^$" | grep -vx "PointLight\|SpotLight\|WebGLRenderer" | paste -sd, )
sed "s#/\*USATI\*/#$U#g" $D/tools/three/entry.js > $N/entry.js
cd $N && npx esbuild entry.js --bundle --minify --format=iife --global-name=THREE --target=es2020 --legal-comments=none --outfile=$D/three.min.js 2>&1 | tail -3; ls -la $D/three.min.js
