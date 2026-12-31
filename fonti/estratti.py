# Local source extracts for the topics still to be written: one file per manual chapter,
# plus one reading list per week of the programme. The output is NOT committed: the manual is
# copyrighted, the repository keeps only this script, short quotes and our own notes.
# Setup:  git clone --depth 1 https://github.com/ltbits/davinci-resolve-manuals /tmp/manuals
#         for f in /tmp/manuals/DR18/*.pdf; do pdftotext -layout "$f" TXTDIR/$(basename "$f" .pdf).txt; done
# Run:    python3 fonti/estratti.py TXTDIR      (writes fonti/_estratti/)
import re,sys,glob,os
TXT=os.path.abspath(sys.argv[1]); here=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,here); import programma as P
OUT=here+'/_estratti'; os.makedirs(OUT,exist_ok=True)
chapters={}
for f in sorted(glob.glob(TXT+'/DR18-RM*.txt')):
    cur=None; waiting=[]
    for page in open(f).read().split('\f'):
        m=[x for pair in re.findall(r'(?:\|\s*Chapter (\d+)\b|\bChapter (\d+)\s{2,}[^\n|]*\|)',page) for x in pair if x]
        if m: cur=int(m[-1])
        if cur is None: waiting.append(page); continue
        chapters.setdefault(cur,[]).extend(waiting+[page]); waiting=[]
for n,pages in chapters.items():
    open(f'{OUT}/R{n:03d}.txt','w').write('\f'.join(pages))
inv=P.load()
for w,(goal,tools,practice,days) in sorted(P.NEW.items()):
    md=[f'# Week {w}: {goal}','']
    for d,line in enumerate(days,1):
        title,codes=(x.strip() for x in line.split('::'))
        md+=[f'## Day {(w-1)*6+d}: {title}','']
        for k in P.expand(codes,inv):
            extra=f'  -> R{int(k[1:]):03d}.txt, {len(chapters.get(int(k[1:]),[]))} pages' if k[0]=='R' else '  (book: read on the Blackmagic site)'
            md.append(f'- {k} {inv[k]}{extra}')
        md.append('')
    open(f'{OUT}/settimana_{w:02d}.md','w').write('\n'.join(md))
print('chapters',len(chapters),'pages',sum(len(p) for p in chapters.values()),'weeks',len(P.NEW))
