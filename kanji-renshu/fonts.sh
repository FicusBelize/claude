#!/bin/bash
# Klee One（教科書体に近い手書き風フォント, SIL OFL）を .fonts/ にダウンロードする
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p .fonts && cd .fonts
[ -f klee-local.css ] && exit 0
curl -sSf -A "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36" \
  "https://fonts.googleapis.com/css2?family=Klee+One:wght@400;600&display=block" -o klee.css
grep -o 'https://[^)]*' klee.css | sort -u | xargs -P 8 -n 1 curl -sSf -O
sed -E 's#https://fonts.gstatic.com/[^)]*/([^/)]+)#\1#g' klee.css > klee-local.css
