# 문구를 바꾸면 글꼴 서브셋(font.woff2, jua-*.woff2)도 다시 만들어야 한다: pyftsubset PretendardVariable.woff2 --text-file=index.src.html --flavor=woff2 --output-file=font.woff2
# 템플릿에 벤치 실루엣을 채워 index.html을 만든다. 인자로 폴더를 주면 아티팩트용(assets/ 경로) 사본도 쓴다.
import pathlib,sys
d=pathlib.Path(__file__).resolve().parent
h=(d/'index.src.html').read_text().replace('__BENCH__',(d/'../../_work/silhouette/path.txt').read_text().strip()).replace('   <!--STEPS-->\n','')
(d/'index.html').write_text(h)
if len(sys.argv)>1: pathlib.Path(sys.argv[1],'index.html').write_text(h.replace('../../assets/','assets/'))
