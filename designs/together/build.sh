#!/bin/sh
# 사용: sh build.sh <PretendardVariable.woff2> <jua-korean.woff2> <jua-latin.woff2>. 문구를 바꾸면 글꼴도 다시 만들어요.
cd "$(dirname "$0")" || exit 1
python3 -c "
s=open('index.src.html',encoding='utf8').read().replace('__BENCH__',open('bench-path.txt').read().strip());open('index.html','w',encoding='utf8').write(s)"
pyftsubset "$1" --text-file=index.src.html --flavor=woff2 --layout-features='*' --output-file=assets/font.woff2
pyftsubset "$2" --text-file=index.src.html --flavor=woff2 --output-file=assets/jua.woff2
pyftsubset "$3" --unicodes=U+20-7E --flavor=woff2 --output-file=assets/jua-latin.woff2
