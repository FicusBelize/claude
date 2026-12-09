#!/bin/bash
# プリントをすべて作り直す。
#   ./build.sh            … 全部
#   ./build.sh 練習帖      … 漢字練習帖だけ（make.js にある回すべて）
#   ./build.sh mondai/書きとりテスト/書きとりテスト_2年_第1回.txt  … 問題ファイル1つだけ
set -euo pipefail
cd "$(dirname "$0")"
./fonts.sh
CSS="$PWD/.fonts/klee-local.css"
quiz() { # 問題ファイル → プリント/<フォルダ>/<同じ名前>.pdf
  local f=$1 folder name
  folder=$(basename "$(dirname "$f")"); name=$(basename "$f" .txt)
  mkdir -p "プリント/$folder"
  node quiz.js "$CSS" "$f" "プリント/$folder/$name.pdf"
  echo "  プリント/$folder/$name.pdf"
}
if [ $# -eq 0 ] || [ "$1" = 練習帖 ]; then
  node make.js "$CSS"; echo "  プリント/練習帖/（全回）"
fi
if [ $# -eq 0 ]; then
  for f in mondai/*/*.txt; do quiz "$f"; done
elif [ -f "$1" ]; then
  quiz "$1"
fi
