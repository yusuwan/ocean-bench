import re,os,subprocess
os.chdir('/home/user/scrollcraft/builds/ocean-bench')
S='/tmp/claude-0/s/325414481673/scratchpad/sil/'
s=open('index.src.html',encoding='utf8').read()
path=open(S+'path.txt').read().strip(); x0,x1,top=open(S+'meta.txt').read().split()
s=s.replace('__BENCH_PATH__',path).replace('__TOP__',top).replace('__X0__',x0).replace('__X1__',x1)
for i in range(7): s=s.replace(f'__B{i}__',str(os.path.getsize(f'assets/leg{i}.mp4')))
assert not re.findall(r'__[A-Z0-9_]+__',s)
open('index.html','w',encoding='utf8').write(s)
chars=''.join(sorted(set(re.sub(r'<[^>]+>','',s))|set(' 0123456789%')))
open('/tmp/claude-0/s/325414481673/scratchpad/chars.txt','w',encoding='utf8').write(chars)
subprocess.run(['pyftsubset','/home/user/scrollcraft/node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2','--text-file=/tmp/claude-0/s/325414481673/scratchpad/chars.txt','--flavor=woff2','--layout-features=*','--output-file=fonts/PretendardSubset.woff2'],check=True)
print('built')
