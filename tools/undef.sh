#!/bin/bash
# nomi usati ma mai definiti in game.js. Uso: bash tools/undef.sh $PWD/game.js (avviso innocuo noto: __rsL)
F="$(realpath "$1")"; D="${LINT:-/home/claude/lint}"; mkdir -p "$D" && cd "$D" || exit 1
[ -d node_modules/eslint ] || npm i eslint@8 >/dev/null 2>&1
echo '{"root":true,"env":{"browser":true,"es2022":true},"parserOptions":{"ecmaVersion":2022},"globals":{"THREE":"readonly","SND":"readonly"},"rules":{"no-undef":"error"}}' > e.json
npx eslint --no-eslintrc -c e.json --no-ignore "$F" 2>&1 | grep no-undef | sed 's/  */ /g' | sort -u -k3 | head
# icone chiamate ma non disegnate: nel testo comparirebbe "undefined"
node - "${1:-$SRC/game.js}" <<'N'
const s=require('fs').readFileSync(process.argv[2],'utf8'),i=s.indexOf('const ICON={'),b=s.slice(i,s.indexOf('\n};',i)),K=new Set([...b.matchAll(/^ (\w+):/gm)].map(m=>m[1]));
const k=[...new Set([...s.matchAll(/\bICON\.(\w+)/g)].map(m=>m[1]))].filter(n=>!K.has(n));if(k.length){console.log('ICONE MANCANTI: '+k.join(', '));process.exitCode=1}
N
