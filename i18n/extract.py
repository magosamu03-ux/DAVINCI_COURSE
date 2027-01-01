# Collects the English pieces of text of some weeks that have no number yet, for translation.
# Usage: python3 i18n/extract.py OUTDIR FIRSTWEEK LASTWEEK   (needs playwright)
# New pieces are numbered after the existing ones, so the numbers in it_*.txt stay valid.
# Writes OUTDIR/en_<group>.txt and OUTDIR/index.json (copy it over i18n/index.json).
import sys,subprocess,time,json,os
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(HERE);OUT=sys.argv[1];FIRST=int(sys.argv[2]);LAST=int(sys.argv[3])
index=json.load(open(HERE+'/index.json'))
srv=subprocess.Popen([sys.executable,'-m','http.server','8767','--bind','127.0.0.1'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
# clicks around at random, then moves every slider through its values so that rare messages appear
PLAY='''async()=>{
 let seed=7;const rnd=n=>{seed=(seed*48271)%2147483647;return seed%n};
 const tick=()=>new Promise(r=>setTimeout(r,0));
 const fire=(x,v)=>{x.value=v;x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}))};
 document.querySelectorAll('#main details').forEach(e=>e.open=true);
 const boxes=[...document.querySelectorAll('#main [data-x],#main [data-tool],#main [data-w31],#main [data-lab],#main .fc')];
 for(const b of boxes){
  if(b.classList.contains('fc')){for(let i=0;i<40;i++){b.click();await tick()}continue}
  for(let i=0;i<150;i++){
   const c=[...b.querySelectorAll('button,input,select')];if(!c.length)break;const x=c[rnd(c.length)];
   if(x.type==='range')fire(x,[x.min,x.max,x.defaultValue,(+x.min+ +x.max)/2][rnd(4)]);
   else if(x.nodeName==='SELECT'){x.selectedIndex=rnd(x.options.length);fire(x,x.value)}
   else x.click();
   await tick();
  }
  const tabs=[...b.querySelectorAll('button[data-c]')];
  for(const tab of tabs.length?tabs:[null]){
   if(tab){tab.click();await tick()}
   const ranges=[...b.querySelectorAll('input[type=range]')],selects=[...b.querySelectorAll('select')];
   const combos=async(i)=>{if(i===selects.length+ranges.length){await tick();return}
    if(i<selects.length){for(let k=0;k<selects[i].options.length;k++){selects[i].selectedIndex=k;fire(selects[i],selects[i].value);await combos(i+1)}return}
    const r=ranges[i-selects.length],a=+r.min,z=+r.max;for(const v of [a,(a+z)/2,+r.defaultValue,z]){fire(r,v);await combos(i+1)}};
   if(ranges.length&&ranges.length<5)await combos(0);
   for(const r of ranges){ranges.forEach(o=>fire(o,o.defaultValue));const a=+r.min,z=+r.max,st=Math.max(+r.step||1,(z-a)/80);for(let v=a;v<=z;v+=st){fire(r,v);await tick()}}
   const ta=b.querySelector('textarea');
   if(ta)for(const txt of ['Hi.','one two three four five six seven eight nine ten eleven twelve thirteen\\nfourteen fifteen sixteen seventeen eighteen nineteen twenty\\nand more']){fire(ta,txt);for(const r of ranges){fire(r,r.min);await tick();fire(r,r.max);await tick()}}
  }
  for(const x of [...b.querySelectorAll('button')]){if(x.isConnected){x.click();await tick()}}
 }
}'''
# the one state that sliders moved one at a time do not reach: a matched clip
MATCH='''async()=>{const box=[...document.querySelectorAll('[data-x]')].find(x=>x.querySelector('[data-c]')&&x.querySelector('[data-s="off"]'));if(!box)return;box.querySelector('[data-c]').click();
 const H=[0.62,0.5,0.4],C=[0.45,0.33,0.24];let best=[9];
 for(let o=-0.3;o<=0.3;o+=0.01)for(let g=0.6;g<=1.6;g+=0.01)for(let t=-0.4;t<=0.4;t+=0.01){const d=Math.max(...C.map((k,j)=>Math.abs(Math.min(1,Math.max(0,(k+o)*g*(j===0?1+t:j===2?1-t:1)))-H[j])));if(d<best[0])best=[d,o,g,t]}
 ['off','gain','temp'].forEach((n,i)=>{const r=box.querySelector('[data-s="'+n+'"]');r.value=best[i+1].toFixed(2);r.dispatchEvent(new Event('input',{bubbles:true}))});await new Promise(r=>setTimeout(r,20))}'''
groups=[]
try:
  with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':360,'height':800});g.route('**/fonts.googleapis.com/**',lambda r:r.abort())
    g.goto('http://127.0.0.1:8767/');g.wait_for_timeout(500)
    # hide lessons after LASTWEEK, so their text is left for later
    g.evaluate('''last=>{Object.keys(L).filter(k=>+k.split('-')[0]>last).forEach(k=>delete L[k]);
      Object.keys(M2).filter(w=>+w>last).forEach(w=>{delete M2[w];delete CHECKS[w]});
      if(typeof M3!=='undefined')Object.keys(M3).filter(w=>+w>last).forEach(w=>delete M3[w]);
      for(let i=DIAG.length-1;i>=0;i--)if(DIAG[i][0]>last)DIAG.splice(i,1);
      for(let i=FULL.length-1;i>=0;i--)if(FULL[i][0]>last)FULL.splice(i,1)}''',LAST)
    g.evaluate('()=>{window.__c=new Map();i18n.collect(__c)}')
    seen=0
    def cut(name):
        global seen
        g.wait_for_timeout(100);items=g.evaluate('[...__c]');groups.append((name,items[seen:]));seen=len(items)
    for w in range(FIRST,LAST+1):
        for d in range(1,7):
            g.evaluate(f'()=>{{view="today";open=[{w},{d}];$("main").innerHTML="";delete $("main").dataset.l;render()}}');g.wait_for_timeout(50)
            g.evaluate(PLAY);g.evaluate(MATCH);g.click('#mark');g.wait_for_timeout(30);g.click('#mark')
        cut(f'w{w}')
    g.evaluate('()=>{open=null}')
    for v in ['today','plan','review','tasks']:
        g.click(f'nav button[data-v={v}]');g.evaluate('document.querySelectorAll("#main details").forEach(e=>e.open=true)');g.wait_for_timeout(100)
    cut(f'ui{FIRST}{LAST}')
    g.evaluate('()=>{open=null;view="tools";$("main").innerHTML="";delete $("main").dataset.l;render()}');g.wait_for_timeout(100);g.evaluate(PLAY);cut(f'tools{FIRST}{LAST}')
    # plan titles of later weeks wait for their turn
    num='s=>s.replace(/\\s+/g," ").replace(/\\d+(?:[.,]\\d+)?/g,"#")'
    later=g.evaluate(f'()=>[...W.slice({LAST}).flat(),...P.slice({LAST}).flat().filter(Boolean)].map({num})')
    now=g.evaluate(f'()=>[...W.slice(0,{LAST}).flat(),...P.slice(0,{LAST}).flat().filter(Boolean)].map({num})')
    later=[x for x in later if x not in now]
    groups=[(n,[(k,c) for k,c in items if not(n.startswith('ui') and any(k==x or (len(x)>12 and x in k) for x in later))]) for n,items in groups]
finally: srv.terminate()
known=set(index);n=len(index)
os.makedirs(OUT,exist_ok=True)
for name,items in groups:
    lines=[]
    for key,cls in items:
        if key in known:continue
        known.add(key);n+=1;index.append(key);lines.append(f'{n}{"q" if cls=="quote" else ""}\t{key}')
    open(f'{OUT}/en_{name}.txt','w').write(''.join(l+'\n' for l in lines))
    print(name,len(lines),sum(len(l) for l in lines),'chars')
json.dump(index,open(f'{OUT}/index.json','w'),ensure_ascii=False)
