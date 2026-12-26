#!/bin/sh
# 사용: sh build.sh <PretendardVariable.woff2 경로>. 문구를 바꾸면 글꼴 서브셋도 다시 만들어요.
cd "$(dirname "$0")" || exit 1
python3 - <<'P'
s=open('index.src.html',encoding='utf8').read().replace('__BENCH__',open('bench-path.txt').read().strip())
open('index.html','w',encoding='utf8').write(s)
P
pyftsubset "$1" --text-file=index.src.html --flavor=woff2 --layout-features='*' --output-file=assets/font.woff2
