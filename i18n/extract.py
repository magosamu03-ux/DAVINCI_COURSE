# Collects every English piece of text that the month 1 app can show, grouped for translation.
# Usage: python3 i18n/extract.py OUTDIR   (needs playwright)
import sys,subprocess,time,json,os
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));OUT=sys.argv[1]
srv=subprocess.Popen([sys.executable,'-m','http.server','8767','--bind','127.0.0.1'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
PLAY='''async()=>{
 let seed=7;const rnd=n=>{seed=(seed*48271)%2147483647;return seed%n};
 const tick=()=>new Promise(r=>setTimeout(r,0));
 document.querySelectorAll('#main details').forEach(e=>e.open=true);
 const boxes=[...document.querySelectorAll('#main [data-x],#main [data-tool],#main [data-w20],#main [data-lab],#main .fc')];
 for(const b of boxes){
  if(b.classList.contains('fc')){for(let i=0;i<40;i++){b.click();await tick()}continue}
  for(let i=0;i<120;i++){
   const c=[...b.querySelectorAll('button,input,select')];if(!c.length)break;const x=c[rnd(c.length)];
   if(x.type==='range'){x.value=[x.min,x.max,x.defaultValue,(+x.min+ +x.max)/2][rnd(4)];x.dispatchEvent(new Event('input',{bubbles:true}))}
   else if(x.nodeName==='SELECT'){x.selectedIndex=rnd(x.options.length);x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}))}
   else x.click();
   await tick();
  }
 }
}'''
groups=[]
try:
  with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':360,'height':800});g.route('**/fonts.googleapis.com/**',lambda r:r.abort())
    g.goto('http://127.0.0.1:8767/');g.wait_for_timeout(500)
    g.evaluate('()=>{window.__c=new Map();i18n.collect(__c)}')
    seen=0
    def cut(name):
        global seen
        g.wait_for_timeout(100);items=g.evaluate('[...__c]');groups.append((name,items[seen:]));seen=len(items)
    for w in (1,2,3,4):
        for d in range(1,7):
            g.evaluate(f'()=>{{view="today";open=[{w},{d}];$("main").innerHTML="";delete $("main").dataset.l;render()}}');g.wait_for_timeout(50)
            g.evaluate(PLAY);g.click('#mark');g.wait_for_timeout(30);g.click('#mark')
        cut(f'w{w}')
    g.evaluate('()=>{open=null;Object.keys(L).filter(k=>k.startsWith("20-")).forEach(k=>delete L[k])}')
    for v in ['today','plan','review','book','tasks','backup']:
        g.click(f'nav button[data-v={v}]');g.evaluate('document.querySelectorAll("#main details").forEach(e=>e.open=true)');g.wait_for_timeout(100)
    g.click('#exp');g.set_input_files('#imp',files=[{'name':'x.json','mimeType':'application/json','buffer':b'nope'}]);g.wait_for_timeout(200)
    g.set_input_files('#imp',files=[{'name':'y.json','mimeType':'application/json','buffer':b'{"done":{},"task":{}}'}]);g.wait_for_timeout(200)
    cut('ui')
    g.evaluate('()=>{open=null;view="tools";$("main").innerHTML="";delete $("main").dataset.l;render()}');g.wait_for_timeout(100);g.evaluate(PLAY);cut('tools')
    later=g.evaluate('''()=>[...W.slice(4).flat(),...P.slice(4).flat().filter(Boolean)].map(s=>s.replace(/\\s+/g,' ').replace(/\\d+(?:[.,]\\d+)?/g,'#'))''')
    month1=g.evaluate('()=>W.slice(0,4).flat().map(s=>s.replace(/\\d+(?:[.,]\\d+)?/g,"#"))')
    later=[x for x in later if x not in month1]
    groups=[(n,[(k,c) for k,c in items if not(n=='ui' and any(k==x or (len(x)>12 and x in k) for x in later))]) for n,items in groups]
finally: srv.terminate()
n=0;index=[]
os.makedirs(OUT,exist_ok=True)
for name,items in groups:
    lines=[]
    for key,cls in items:
        n+=1;index.append(key);lines.append(f'{n}{"q" if cls=="quote" else ""}\t{key}')
    open(f'{OUT}/en_{name}.txt','w').write('\n'.join(lines)+'\n')
    print(name,len(items),sum(len(k) for k,c in items),'chars')
json.dump(index,open(f'{OUT}/index.json','w'),ensure_ascii=False)
