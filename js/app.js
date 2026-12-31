const KEY='corso-davinci-v1';
let S={done:{},task:{},notes:{},check:{}},view='today',open=null;
const $=i=>document.getElementById(i);
const clean=o=>({done:Object.assign({},o&&o.done),task:Object.assign({},o&&o.task),notes:Object.assign({},o&&o.notes),check:Object.assign({},o&&o.check)});
try{const c=localStorage.getItem(KEY);if(c)S=clean(JSON.parse(c))}catch(e){}
let status=x=>$('sync').textContent=x;
function local(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){status('This browser is not saving: download a backup')}}
function change(fn){fn(S);local();render()}
function boot(){status('Saved in this browser')}
function download(name,text){const u=URL.createObjectURL(new Blob([text],{type:'application/json'})),l=document.createElement('a');l.href=u;l.download=name;document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)}
const num=(w,d)=>(w-1)*6+d;
const giro=w=>GIRI.find(g=>w>=g[0]&&w<=g[1]);
function next(){for(let w=1;w<=W.length;w++)for(let d=1;d<=6;d++)if(!S.done[w+'-'+d])return[w,d];return null}
function dayRow(w,d){const k=w+'-'+d;return `<div class="day"><input type="checkbox" id="c${k}" data-k="${k}" ${S.done[k]?'checked':''}><div><label for="c${k}">${d===6?'<b>Assignment:</b> ':''}${W[w-1][d-1]}</label><div class="mute">Day ${num(w,d)}</div></div><button data-open="${k}">Open</button></div>`}
const weekPlan=w=>(NOTES[w]?'<p><b>Note:</b> '+NOTES[w]+'</p>':'')+(P[w-1]?`<p><b>Week goal:</b> ${P[w-1][0]}<br><b>Tools:</b> ${P[w-1][1]}<br><b>Practice:</b> ${P[w-1][2]}<br><b>Assignment:</b> ${W[w-1][5]}</p>`:'');
function body(w,d){return L[w+'-'+d]||'<div class="note">The full lesson for this day has not been written yet. This is the plan for the week.</div>'+weekPlan(w)}
function render(){
 const n=Object.keys(S.done).filter(k=>S.done[k]).length;
 $('bar').style.width=(n/(W.length*6)*100)+'%';$('pct').textContent=n+' of '+W.length*6+' days';
 document.querySelectorAll('nav button').forEach(b=>{if(b.dataset.v===view)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 const m=$('main'),was=new Set([...m.querySelectorAll('details[open]')].map(e=>e.dataset.w)),had=!!m.querySelector('details');
 const mark=k=>S.done[k]?'✓ Completed (tap to undo)':'Mark as completed';
 if(open){
  const [w,d]=open,k=w+'-'+d;
  if(m.dataset.l===k){$('mark').textContent=mark(k);return}
  m.dataset.l=k;
  m.innerHTML=`<div class="row"><button id="back">← Back</button></div><h2>Day ${num(w,d)}: ${W[w-1][d-1]}</h2><div>${body(w,d)}</div><div class="row"><button class="pri" id="mark">${mark(k)}</button></div><h3>My notes (i miei appunti)</h3><textarea id="note" rows="6" aria-label="My notes for this day" placeholder="Write what you want to remember about this day"></textarea><p class="mute">Saved in this browser and included in the backup.</p>`;
  $('note').value=S.notes[k]||'';$('note').oninput=e=>{if(e.target.value)S.notes[k]=e.target.value;else delete S.notes[k];local()};
  $('back').onclick=()=>{open=null;go()};
  $('mark').onclick=()=>change(s=>{if(s.done[k])delete s.done[k];else s.done[k]=true});
  if($('min'))calc();if($('cv'))curve();initTools(m);
  return;
 }
 delete m.dataset.l;
 if(view==='today'){
  const x=next();
  if(!x)m.innerHTML='<h2>Course completed</h2>';
  else{const[w,d]=x;m.innerHTML=`<h2>Your next lesson</h2><div class="card" style="border-left:4px solid var(${giro(w)[3]})"><div class="mute">${giro(w)[2]}</div><h3 style="margin-top:4px">${W[w-1][d-1]}</h3><div class="mute">Day ${num(w,d)} · week ${w}</div><div class="row"><button class="pri" data-open="${w}-${d}">Open lesson</button></div></div><h3>This week</h3><div class="card" style="padding:0">${W[w-1].map((_,i)=>dayRow(w,i+1)).join('')}</div>`}
 }else if(view==='plan'){
  const cur=(next()||[W.length])[0];
  m.innerHTML=GIRI.map(([a,b,title,c])=>{let h=`<h2 style="color:var(${c})">${title}</h2>`;for(let w=a;w<=b;w++){const k=W[w-1].filter((_,i)=>S.done[w+'-'+(i+1)]).length;h+=`<details class="wk" data-w="${w}" style="--c:var(${c})" ${(had?was.has(String(w)):w===cur)?'open':''}><summary>Week ${w} <span class="mute">· days ${num(w,1)}–${num(w,6)} · ${k}/6</span></summary>${P[w-1]?'<div style="padding:0 12px;font-size:14px">'+weekPlan(w)+'</div>':''}${W[w-1].map((_,i)=>dayRow(w,i+1)).join('')}</details>`}return h}).join('');
 }else if(view==='tools'){
  m.innerHTML=toolsPage();initTools(m);
 }else if(view==='review'){
  m.innerHTML=reviewPage();initReview();
 }else if(view==='book'){
  m.innerHTML=bookPage();initBook();
 }else if(view==='tasks'){
  m.innerHTML='<h2>Assignments</h2><p class="mute">Send screenshots of timeline, nodes, scopes or mixer in chat. After the review, change the status here.</p>'+W.map((l,i)=>{const w=i+1,v=S.task[w]||'fare';return `<div class="card" style="border-left:4px solid var(${giro(w)[3]})"><b>${l[5]}</b><div class="mute">Day ${num(w,6)} · week ${w}</div><div class="row"><select data-t="${w}" id="t${w}" aria-label="Status of week ${w} assignment"><option value="fare">To do</option><option value="correzione" ${v==='correzione'?'selected':''}>In review</option><option value="superato" ${v==='superato'?'selected':''}>Passed</option></select><button data-copy="${w}">Copy review request</button></div></div>`}).join('');
 }else{
  m.innerHTML='<h2>Backup</h2><div class="card"><p style="margin-top:0">The backup holds your ticks, assignment status, notes and checklists. Progress lives in this browser only: download a backup now and then, and use it to move to another device.</p><div class="row"><button class="pri" id="exp">Download backup</button></div><h3>Restore</h3><input type="file" id="imp" accept=".json,application/json"><div id="msg" class="mute"></div></div>';
  $('exp').onclick=()=>{download('davinci-course-backup.json',JSON.stringify(clean(S),null,1));$('msg').textContent='Backup downloaded.'};
  $('imp').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const o=JSON.parse(await f.text());if(!o||typeof o.done!=='object'||typeof o.task!=='object')throw 0;const c=clean(o);change(s=>Object.assign(s,c));$('msg').textContent='Progress restored.'}catch(err){$('msg').textContent='This file is not a course backup. Choose the .json file you downloaded from this page.'}};
 }
}
function calc(){const f=()=>{const min=+$('min').value,br=+$('br').value,mb=br/8*60*min;$('mv').textContent=min;$('gb').textContent=(mb/1000).toFixed(2)+' GB';$('gbx').textContent='With one backup copy: '+(mb*2/1000).toFixed(2)+' GB'};$('min').oninput=f;$('br').onchange=f;f()}
function curve(){const f=()=>{const o=+$('co').value,c=+$('cc').value,p=+$('cp').value,x=$('cv').getContext('2d'),css=getComputedStyle(document.documentElement);
 x.clearRect(0,0,300,220);x.lineWidth=1;x.strokeStyle=css.getPropertyValue('--mute');x.strokeRect(0,0,300,220);x.beginPath();x.moveTo(0,220);x.lineTo(300,0);x.stroke();
 x.lineWidth=3;x.strokeStyle=css.getPropertyValue('--acc');x.beginPath();for(let i=0;i<=100;i++){const v=i/100,y=Math.max(0,Math.min(1,(v+o-p)*c+p));x[i?'lineTo':'moveTo'](v*300,220-y*220)}x.stroke();
 $('cvt').textContent='Offset '+o.toFixed(2)+' · Contrast '+c.toFixed(2)+' · Pivot '+p.toFixed(3)};['co','cc','cp'].forEach(i=>$(i).oninput=f);f()}
const go=()=>{$('main').innerHTML='';delete $('main').dataset.l;render();scrollTo(0,0)};
$('nav').onclick=e=>{const b=e.target.closest('button');if(!b)return;view=b.dataset.v;open=null;go()};
$('main').addEventListener('change',e=>{const x=e.target;if(x.dataset.k){const k=x.dataset.k,on=x.checked;change(s=>{if(on)s.done[k]=true;else delete s.done[k]})}else if(x.dataset.t){const w=x.dataset.t,v=x.value;change(s=>s.task[w]=v)}});
$('main').addEventListener('click',e=>{const o=e.target.closest('[data-open]'),c=e.target.closest('[data-copy]');
 if(o){open=o.dataset.open.split('-').map(Number);go()}
 if(c){const w=c.dataset.copy,msg='Please review my week '+w+' assignment: '+W[w-1][5]+'. I am attaching screenshots.';const fail=()=>{c.textContent=msg};try{navigator.clipboard.writeText(msg).then(()=>c.textContent='Copied',fail)}catch(err){fail()}}});
