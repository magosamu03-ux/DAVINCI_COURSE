# Builds fonti/indici.tsv (code, title) from the saved course indexes and manual chapter list.
import re,sys,glob
T=sys.argv[1]; rows=[]
def lessons(pat,prefix):
    txt=open(glob.glob(T+'/toc/'+pat)[0]).read(); n=None; k=0
    for l in txt.splitlines():
        l=l.replace('*','').replace('#','').strip()
        m=re.match(r'(?:Addendum, )?Lesson (\d+):\s*(.+)',l)
        if m: n=int(m.group(1)); k=0; rows.append((f'{prefix}{n}',m.group(2))); continue
        if l.startswith('Introduction to') or l.startswith('Front matter'): n=None
        if n and l.startswith('- ') and not re.search(r'Lesson Review|Preparing the Project',l):
            k+=1; rows.append((f'{prefix}{n}.{k}',l[2:]))
lessons('*Beginners*','B'); lessons('*Fairlight*','F'); lessons('*Fusion*','V')
for l in open(T+'/toc/'+[f for f in __import__('os').listdir(T+'/toc') if 'Colorist' in f][0]):
    l=l.replace('*','')
    m=re.match(r'\s*-\s*Lesson (\d+), ([^:]+): (.+)',l)
    if m:
        for k,x in enumerate(re.split(r', (?:and )?',m.group(3).strip()),1): rows.append((f'C{m.group(1)}.{k}',x))
for c,t in [('E1','Cutting interviews'),('E2','Cutting dramatic scenes'),('E3','Cutting documentaries'),('E4','Cutting music videos'),('E5','Automatic transcription'),('E6','Effects'),('E7','Variable speed'),('E8','Audio mixes'),('E9','Delivery')]: rows.append((c,t))
for l in open(T+'/dl/chapters.tsv'):
    n,p,t=l.rstrip('\n').split('\t')[:3]; rows.append(('R'+n,t))
open('fonti/indici.tsv','w').write(''.join(f'{c}\t{t}\n' for c,t in rows))
import collections
print(len(rows),collections.Counter(c[0] for c,t in rows))
