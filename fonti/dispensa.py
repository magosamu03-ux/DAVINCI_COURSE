# Builds the course handbook from the lessons that are written.
# Run:  python3 fonti/dispensa.py      (needs playwright)
# Writes DISPENSA.md (everything taught, day by day) and the index inside CONTENT-MAP.md.
# Run it after every block of new lessons, and read the index BEFORE writing the next ones.
import os,sys,subprocess,time,re
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# walks one lesson in the browser and returns Markdown plus a short index entry
JS='''key=>{
 const [w,d]=key.split('-').map(Number),box=document.createElement('div');box.innerHTML=body(w,d);
 const text=e=>e.textContent.replace(/\\s+/g,' ').trim();
 const SKIP='svg,canvas,button,input,select,textarea,.map,[data-x],[data-tool],[data-lab],[data-w31],[data-cards],.note,style,script';
 let out=[];
 const walk=e=>{
  if(e.nodeType===3){const s=e.textContent.trim();if(s)out.push(s);return}
  if(e.nodeType!==1||e.matches(SKIP))return;
  const n=e.nodeName;
  if(n==='H3'){const s=text(e);if(!/^(Mind map|Diagram:|Tool:|Flashcards)/.test(s))out.push('#### '+s);return}
  if(n==='H4'){out.push('**'+text(e)+'**');return}
  if(e.classList.contains('src')){const q=e.querySelector('.q'),who=e.querySelector('.who a');out.push('> '+(q?text(q):'')+(who?' ('+text(who)+')':''));return}
  if(n==='TABLE'){const rows=[...e.querySelectorAll('tr')].map(r=>'| '+[...r.children].map(text).join(' | ')+' |');if(rows.length)rows.splice(1,0,'|'+' --- |'.repeat(e.querySelector('tr').children.length));out.push(rows.join('\\n'));return}
  if(n==='UL'||n==='OL'){out.push([...e.children].map((li,i)=>(n==='OL'?(i+1)+'. ':'- ')+text(li)).join('\\n'));return}
  if(n==='P'||n==='PRE'){const s=text(e);if(s&&!/^About 2 hours/.test(s))out.push(s);return}
  if(e.classList.contains('card'))return;
  e.childNodes.forEach(walk);
 };
 box.childNodes.forEach(walk);
 const topics=[...box.querySelectorAll('.topic h4')].map(text);
 const table=[...box.querySelectorAll('table')].find(t=>/To do this/.test(t.textContent));
 const commands=table?[...table.querySelectorAll('tr')].slice(1).map(r=>r.children[0].textContent.trim()+' → '+r.children[1].textContent.trim()):[];
 const cards=(CARDS[key]||[]).map(c=>'- '+c[0]+' → '+c[1]);
 return {title:W[w-1][d-1],day:(w-1)*6+d,w,d,md:out.join('\\n\\n'),topics,commands,cards};
}'''

def main():
    srv=subprocess.Popen([sys.executable,'-m','http.server','8769','--bind','127.0.0.1'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
    try:
        with sync_playwright() as p:
            b=p.chromium.launch();g=b.new_page(service_workers='block');g.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            g.goto('http://127.0.0.1:8769/');g.wait_for_timeout(600)
            g.evaluate('localStorage.setItem("corso-davinci-lang","en")');g.reload();g.wait_for_timeout(600)
            keys=g.evaluate('Object.keys(L).sort((a,b)=>{const n=k=>{const[w,d]=k.split("-").map(Number);return (w-1)*6+d};return n(a)-n(b)})')
            days=[g.evaluate(JS,k) for k in keys]
    finally: srv.terminate()
    clean=lambda s:re.sub(r'\n{3,}','\n\n',s).strip()
    md=['# Dispensa del corso','',
        'Generata da `fonti/dispensa.py` a partire dalle lezioni scritte: non si modifica a mano.',
        'Contiene tutto ciò che è già stato spiegato, giorno per giorno, con le citazioni e le fonti. L’indice per concetto è in `CONTENT-MAP.md`; il programma fisso è in `PROGRAMMA.md`.',
        f'Lezioni presenti: {len(days)}. La settimana 31 è il campione scritto in anticipo.','']
    week=None
    for x in days:
        if x['w']!=week: week=x['w'];md+=[f'## Settimana {week}','']
        md+=[f'### Giorno {x["day"]}: {x["title"]}','',clean(x['md']),'']
        if x['cards']: md+=['#### Flashcards','','\n'.join(x['cards']),'']
    open(os.path.join(ROOT,'DISPENSA.md'),'w').write('\n'.join(md))
    ix=['| G | Titolo | Concetti spiegati | Comandi introdotti |','|---|---|---|---|']
    cell=lambda a:'; '.join(a).replace('|','/')
    for x in days: ix.append(f'| {x["day"]} | {x["title"]} | {cell(x["topics"])} | {cell(x["commands"])} |')
    path=os.path.join(ROOT,'CONTENT-MAP.md');s=open(path).read()
    a,z='<!-- indice:inizio -->','<!-- indice:fine -->'
    assert a in s and z in s
    s=s[:s.index(a)+len(a)]+'\n'+'\n'.join(ix)+'\n'+s[s.index(z):]
    open(path,'w').write(s)
    print('days',len(days),'handbook chars',len('\n'.join(md)),'index chars',len('\n'.join(ix)))
main()
