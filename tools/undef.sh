#!/bin/bash
# nomi usati ma mai definiti in game.js. Uso: bash tools/undef.sh $PWD/game.js (avviso innocuo noto: __rsL)
F="$(realpath "$1")"; D="${LINT:-/home/claude/lint}"; mkdir -p "$D" && cd "$D" || exit 1
[ -d node_modules/eslint ] || npm i eslint@8 >/dev/null 2>&1
echo '{"root":true,"env":{"browser":true,"es2022":true},"parserOptions":{"ecmaVersion":2022},"globals":{"THREE":"readonly","SND":"readonly"},"rules":{"no-undef":"error"}}' > e.json
npx eslint --no-eslintrc -c e.json --no-ignore "$F" 2>&1 | grep no-undef | sed 's/  */ /g' | sort -u -k3 | head
