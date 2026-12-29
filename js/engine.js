// Full lessons from week 2 on: sources, renderer, diagrams and tools.
Object.assign(SR,{
cg20:['Blackmagic Design, The Colorist Guide to DaVinci Resolve 20','https://documents.blackmagicdesign.com/UserManuals/DaVinci-Resolve-20-Colorist-Guide.pdf','Manufacturer'],
yl:['Yale Film Analysis guide, editing','https://filmanalysis.yale.edu/editing/','University guide'],
rm18:['Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 16, Project Libraries (mirrored copy)','https://ltbits.github.io/davinci-resolve-manuals/DR18/DR18-RM16-ProjectLibrariesCollaborativeAndRemoteWorkflows.pdf','Manufacturer'],
rm12:['Blackmagic Design, DaVinci Resolve 12 Reference Manual, chapter 17, trimming (mirrored copy, old version)','https://ltbits.github.io/davinci-resolve-manuals/DR12/DR12-RM-17.pdf','Manufacturer, v12'],
pb:['Frame.io blog (2023), Find and enable Resolve Power Bins','https://blog.frame.io/2023/12/20/insider-tips-find-enable-resolve-power-bins/','Industry article'],
pre:['Frame.io blog (2024), Turn a project settings preset into the default settings','https://blog.frame.io/2024/01/31/turn-a-project-settings-preset-into-resolves-default-settings/','Industry article'],
asc:['American Society of Cinematographers, Shot Craft: diopters','https://theasc.com/blog/shot-craft/deep-focus-diopters','Professional society']
});

/* diagrams */
const dchain=(label,items)=>svg(items.length*40+4,label,items.map((s,i)=>bx(20,4+i*40,300,s,COL[i%4])+(i?ln('M170 '+(i*40-6)+'v10'):'')).join(''));
const drows=(label,rows)=>svg(rows.length*44+4,label,rows.map(([name,segs],i)=>{const tot=segs.reduce((a,s)=>a+s[1],0);let x=72;return '<text x="2" y="'+(23+i*44)+'">'+name+'</text>'+segs.map(([s,n,c])=>{const w=n/tot*264,h=c==='gap'?'':bx(x,4+i*44,Math.max(w-2,4),s,c);x+=w;return h}).join('')}).join(''));

/* tools */
const XCFG={};
const tool=(id,kind,cfg)=>{XCFG[id]=cfg;return '<div class="card" data-x="'+kind+'" data-id="'+id+'"></div>'};
const bar=a=>'<div class="tl">'+a.map(c=>'<span class="'+(c[2]?'g':'')+'" style="flex:'+c[1]+'">'+c[0]+'</span>').join('')+'</div>';
const XT={
 check(el,c){el.innerHTML=c.items.map(s=>'<label class="chk"><input type="checkbox"> <span>'+s+'</span></label>').join('')+'<div data-o aria-live="polite"></div>';
  const f=()=>{const n=el.querySelectorAll('input:checked').length;el.querySelector('[data-o]').innerHTML='<p><b>'+n+' of '+c.items.length+'</b> · '+(n===c.items.length?c.done:'not finished yet')+'</p>'};el.onchange=f;f()},
 sort(el,c){let i=0,ok=0;const show=msg=>{el.innerHTML=(c.ask?'<p class="mute">'+c.ask+'</p>':'')+(i<c.items.length?'<p><b>'+(i+1)+' / '+c.items.length+':</b> '+c.items[i][0]+'</p><div class="row">'+c.cats.map((n,j)=>'<button data-j="'+j+'">'+n+'</button>').join('')+'</div>':'<p><b>'+ok+' of '+c.items.length+' right.</b></p><div class="row"><button data-j="r">Start again</button></div>')+'<div aria-live="polite">'+(msg||'')+'</div>'};
  el.onclick=e=>{const b=e.target.closest('[data-j]');if(!b)return;if(b.dataset.j==='r'){i=0;ok=0;return show()}const it=c.items[i],good=+b.dataset.j===it[1];if(good)ok++;i++;show('<p><b>'+(good?'Right':'No, it is '+c.cats[it[1]])+'.</b> '+it[2]+'</p>')};show()},
 pick(el,c){const show=j=>{el.innerHTML=(c.ask?'<p class="mute">'+c.ask+'</p>':'')+'<div class="row">'+c.opts.map((o,k)=>'<button data-j="'+k+'" class="'+(k===j?'pri':'')+'" aria-pressed="'+(k===j)+'">'+o[0]+'</button>').join('')+'</div><div aria-live="polite">'+c.opts[j][1]+'</div>'};el.onclick=e=>{const b=e.target.closest('[data-j]');if(b)show(+b.dataset.j)};show(0)},
 trim(el,c){let m=c.modes[0];el.innerHTML='<div class="row">'+c.modes.map(x=>'<button data-m="'+x+'">'+x+'</button>').join('')+'</div><label>Drag the edit (frames)<input type="range" min="-40" max="40" value="0"></label><div data-o aria-live="polite"></div>';
  const f=()=>{const v=+el.querySelector('input').value;el.querySelectorAll('[data-m]').forEach(b=>{b.className=b.dataset.m===m?'pri':'';b.setAttribute('aria-pressed',b.dataset.m===m)});
   let A=100,B=100,C=100,src=50,say='';
   if(m==='Ripple'){A+=v;say='Only the end of clip A changes. B and C move, so the <b>total changes</b>.'}
   if(m==='Roll'){A+=v;B-=v;say='A gets what B loses. The cut point moves, the <b>total stays</b>.'}
   if(m==='Slip'){src+=v;say='B keeps its place and length. It now shows source frames <b>'+src+' to '+(src+100)+'</b> of a 200 frame recording.'}
   if(m==='Slide'){A+=v;C-=v;say='B keeps the same content and length and moves. A and C absorb the change, the <b>total stays</b>.'}
   el.querySelector('[data-o]').innerHTML=bar([['A '+A,A],['B '+B,B],['C '+C,C]])+'<p><b>'+m+':</b> '+say+'<br>Total: '+(A+B+C)+' frames ('+((A+B+C)/25).toFixed(1)+' s at 25 fps).</p>'};
  el.oninput=f;el.onclick=e=>{const b=e.target.closest('[data-m]');if(b){m=b.dataset.m;el.querySelector('input').value=0;f()}};f()},
 jl(el){el.innerHTML='<label>Move the sound cut (frames, left is earlier)<input type="range" min="-50" max="50" value="0"></label><div data-o aria-live="polite"></div>';
  const f=()=>{const v=+el.querySelector('input').value,n=v<0?'J-cut':v>0?'L-cut':'Straight cut';
   el.querySelector('[data-o]').innerHTML='<div class="mute">Picture</div>'+bar([['shot A',100],['shot B',100]])+'<div class="mute">Sound</div>'+bar([['sound A',100+v],['sound B',100-v]])+'<p><b>'+n+':</b> '+(v<0?'you hear B for '+(-v/25).toFixed(1)+' s before you see it.':v>0?'you still hear A for '+(v/25).toFixed(1)+' s while you already see B.':'picture and sound change on the same frame.')+'</p>'};el.oninput=f;f()},
 jkl(el){let pos=50,dir=0,sp=1,tm=null;el.innerHTML='<div data-o></div><div class="row"><button data-k="J">J</button><button data-k="K">K</button><button data-k="L">L</button><button data-k="JK">K held + J</button></div><p data-s aria-live="polite" class="mute">Press L to play forward.</p>';
  const draw=()=>el.querySelector('[data-o]').innerHTML=bar([['▮',Math.max(pos,1)],['',Math.max(100-pos,1),1]])+'<p>Frame '+Math.round(pos)+' of 100</p>';
  const stop=()=>{clearInterval(tm);tm=null};
  el.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;stop();dir=k==='L'?1:k==='K'?0:-1;sp=k==='JK'?.5:1;
   el.querySelector('[data-s]').textContent=k==='L'?'Playing forward.':k==='K'?'Stopped.':k==='J'?'Playing backward.':'Backward at half speed.';
   if(dir)tm=setInterval(()=>{if(!el.isConnected)return stop();pos=Math.max(0,Math.min(100,pos+dir*sp*2.5));draw();if(pos<=0||pos>=100)stop()},100)};draw()},
 smart(el){const all=[['001 pour macro','macro',25],['002 beans macro','macro',50],['003 cup wide','wide',25],['004 hands macro','macro',25],['005 kettle wide','wide',50]],more=[['006 steam macro','macro',25],['007 table wide','wide',25]];let list=all.slice(),kw='macro',fps=0;
  const show=()=>{const hit=list.filter(c=>(!kw||c[1]===kw)&&(!fps||c[2]===fps));el.innerHTML='<p class="mute">Set the rule of the Smart Bin.</p><div class="row">'+[['macro','keyword macro'],['wide','keyword wide'],['','any keyword']].map(a=>'<button data-kw="'+a[0]+'" class="'+(kw===a[0]?'pri':'')+'">'+a[1]+'</button>').join('')+'</div><div class="row">'+[[0,'any fps'],[25,'25 fps'],[50,'50 fps']].map(a=>'<button data-f="'+a[0]+'" class="'+(fps===a[0]?'pri':'')+'">'+a[1]+'</button>').join('')+'</div><p><b>Smart Bin content ('+hit.length+' of '+list.length+'):</b></p>'+ul(hit.length?hit.map(c=>c[0]+' · '+c[2]+' fps'):['no clip matches'])+'<div class="row"><button data-add>Import 2 new clips</button></div>'};
  el.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.kw!==undefined)kw=b.dataset.kw;else if(b.dataset.f!==undefined)fps=+b.dataset.f;else list=list.length>5?all.slice():all.concat(more);show()};show()},
 diopter(el){el.innerHTML='<label>Diopter power (+)<input type="range" min="1" max="10" value="4"></label><div data-o aria-live="polite"></div>';
  const f=()=>{const p=+el.querySelector('input').value;el.querySelector('[data-o]').innerHTML='<p><span class="big">+'+p+': about '+Math.round(100/p)+' cm</span><br>Farthest subject that can be sharp, with the lens focused at infinity.</p><p class="mute">Arithmetic from the definition: 1 divided by the power, in metres. Focusing the lens closer brings the sharp plane closer still.</p>'};el.oninput=f;f()},
 line(el){const P={'Camera 1, behind B\'s shoulder':[1,'A','right'],'Camera 2, behind A\'s shoulder':[1,'B','left'],'Camera 3, other side of the line':[0,'B','right']},K=Object.keys(P);
  const show=j=>{const[side,who,look]=P[K[j]];el.innerHTML='<div class="row">'+K.map((k,i)=>'<button data-j="'+i+'" class="'+(i===j?'pri':'')+'">'+(i+1)+'</button>').join('')+'</div><p><b>'+K[j]+'</b></p>'+svg(130,'Top view of two people and the line between them',ln('M20 65H320')+bx(40,50,60,'A','--g1')+bx(240,50,60,'B','--g2')+'<text x="170" y="58" text-anchor="middle">line of action</text>'+bx(195,95,40,'C1',j===0?'--g4':'')+bx(105,95,40,'C2',j===1?'--g4':'')+bx(105,5,40,'C3',j===2?'--g4':''))+'<p>On screen you see <b>'+who+'</b> looking to the <b>'+look+'</b>.</p><p>'+(j===0?'Shot of A: looks right. Use it with camera 2.':j===1?'Shot of B: looks left. A looks right and B looks left, so they appear to look at each other.':'Wrong side: B now looks right, the same way as A in camera 1. They seem to look the same way, not at each other.')+'</p>'};
  el.onclick=e=>{const b=e.target.closest('[data-j]');if(b)show(+b.dataset.j)};show(0)}
};
const initX=root=>root.querySelectorAll('[data-x]').forEach(el=>XT[el.dataset.x](el,XCFG[el.dataset.id]));

/* lessons */
const FULL=[];
function fullWeek(w,days){
 days.forEach((x,i)=>{
  const d=i+1,k=w+'-'+d,used=[...new Set(x.topics.flatMap(t=>t[1].map(p=>p[0])).concat(x.docs.map(r=>r[2])))];
  CARDS[k]=x.cards;FULL.push([w,d,x.tool]);
  L[k]='<p class="mute">About 2 hours: theory, tools, practice, self-check</p>'+KEYNOTE+'<h3>Where you are</h3><p>'+x.now+'</p><h3>1. Theory, and why</h3>'
   +x.topics.map(p=>'<div class="topic"><h4>'+p[0]+'</h4>'+p[1].map(passage).join('')+'<p><b>In plain words:</b> '+p[2]+'</p>'+(p[3]||'')+'</div>').join('')
   +'<h3>2. Documented commands</h3>'+(x.docs.length?t(['To do this','Command or effect','Source'],x.docs.map(r=>[r[0],r[1],SR[r[2]][2]])):'<p class="mute">No new command today: you reuse the ones you know.</p>')
   +'<div class="unv"><b>Not verified: step by step</b><p>These steps were not checked against a manual. If a button is not where described, send me a screenshot.</p>'+ol(x.steps)+'</div>'
   +'<div class="unv"><b>Not verified: craft habits</b>'+ul(x.habits)+'</div>'
   +(x.gaps?'<div class="unv"><b>Looked for, not verified</b>'+ul(x.gaps)+'</div>':'')
   +'<h3>3. Practice</h3><p>'+x.practice+'</p><p><b>Done when:</b> '+x.done+'</p><h3>Explain it in your own words</h3><p>Answer without looking back, then send your answers in chat.</p>'+ul(x.ask)
   +'<h3>Sources for this day</h3>'+ul(used.map(link))
   +'<h3>Mind map</h3>'+mind(x.map)+'<h3>Diagram: '+x.dia[0]+'</h3>'+x.dia[1]+'<h3>Tool: '+x.tool[0]+'</h3>'+x.tool[1]+'<h3>Flashcards</h3><button class="fc" data-cards="'+k+'"></button>';
 });
}
{
 const inner=initTools;
 initTools=root=>{inner(root);initX(root)};
 const page=toolsPage;
 toolsPage=()=>page()+'<h2>Tools of weeks 2-4</h2>'+FULL.filter(f=>f[0]<=4).map(([w,d,tl])=>'<details class="wk"><summary>Day '+num(w,d)+': '+tl[0]+'</summary><div style="padding:0 12px 12px">'+tl[1]+'</div></details>').join('');
}
