const MAPS={
1:['Project setup',[['Project',['Links to your media files','Frame rate 25 before import','Bins organise clips']],['Camera',['XAVC S 4K 25p 100M','Shutter 1/50','White balance','Creative Style']],['Light',['Lamps pulse 100 times a second at 50 Hz']],['Disk',['U3 card','Copy and back up first']]]],
2:['First edit',[['Meaning',['Order changes meaning','Kuleshov effect']],['Choose',['I = In point','O = Out point']],['Add',['Append: at the end','Insert F9: pushes','Overwrite F10: covers']],['Remove',['Ripple delete closes the gap','The file is never cut']]]],
3:['Pacing',[['Rhythm',['Perceived rate and regularity','Serves the story']],['Duration',['Content curve: time to read']],['Cut',['On action','30 degree rule','Murch: emotion, then story']],['Trim',['Ripple changes duration','Roll keeps duration']]]],
4:['Balance',[['Order',['Balance first','Style later']],['Measure',['Waveform: brightness','Parade: R, G, B']],['Tools',['Offset: everything','Contrast and Pivot','Temp and Tint']],['Check',['Wide reference shot','Avoid clipping']]]],
5:['Sound',[['Meaning',['Added value','Diegetic or not']],['Levels',['0 is the maximum','Dialogue about -12','Effects -10 to -30','Music -20 to -30']],['Craft',['Mixing','Foley','Fades']],['Cuts',['J-cut','L-cut']]]],
6:['Delivery',[['File',['MP4','H.264','AAC 48 kHz']],['Bitrate',['2160p: 35-45 Mbps','1080p: 8 Mbps']],['Render',['Deliver page','Render Queue']],['Keep',['.drp has no media','.dra archive','Watch the file']]]]};
const COL=['--g1','--g2','--g3','--g4'];
const mind=([root,br])=>'<div class="map"><span class="root">'+root+'</span><div class="br">'+br.map(([n,l],i)=>'<details open style="--c:var('+COL[i%4]+')"><summary>'+n+'</summary>'+ul(l)+'</details>').join('')+'</div></div>';
const svg=(h,label,inner)=>'<svg class="dia" viewBox="0 0 340 '+h+'" role="img" aria-label="'+label+'">'+inner+'</svg>';
const bx=(x,y,w,s,c)=>'<rect class="bx" x="'+x+'" y="'+y+'" width="'+w+'" height="30" rx="6" style="stroke:var('+(c||'--mute')+');stroke-width:2"/><text x="'+(x+w/2)+'" y="'+(y+19)+'" text-anchor="middle">'+s+'</text>';
const ln=d=>'<path d="'+d+'" fill="none" style="stroke:var(--mute);stroke-width:1.5"/>';
const DIA={
1:['Folder structure',svg(190,'Project folder with video, audio and export subfolders',bx(5,5,170,'YYYY-MM-DD_coffee','--g1')+ln('M20 35V170M20 70H50M20 120H50M20 170H50')+bx(50,55,110,'01_video','--g2')+bx(50,105,110,'02_audio','--g3')+bx(50,155,110,'03_export','--g4')+'<text x="175" y="74">camera files</text><text x="175" y="124">music, voice</text><text x="175" y="174">finished videos</text>')],
2:['Three ways to add clip X to A B',svg(150,'Insert splits and pushes, overwrite replaces, append adds at the end',['Insert|A,X,B','Overwrite|A,X','Append|A,B,X'].map((r,i)=>{const[n,c]=r.split('|');return '<text x="4" y="'+(25+i*48)+'">'+n+'</text>'+c.split(',').map((l,j)=>bx(80+j*82,5+i*48,78,l,l==='X'?'--g4':'--g1')).join('')}).join(''))],
3:['Ripple and Roll',svg(140,'Ripple shortens one clip and the total; roll moves the cut and keeps the total','<text x="4" y="14">Start</text>'+bx(60,0,130,'A')+bx(192,0,130,'B')+'<text x="4" y="64">Ripple</text>'+bx(60,50,90,'A','--g4')+bx(152,50,130,'B')+'<text x="4" y="114">Roll</text>'+bx(60,100,90,'A','--g2')+bx(152,100,170,'B','--g2'))],
4:['Signal flow (one working order)',svg(150,'Camera file goes into node 01: exposure, contrast, white balance, then viewer and scopes',bx(5,5,100,'Camera file')+ln('M105 20H125')+bx(125,5,90,'01 BASE','--g2')+ln('M215 20H235')+bx(235,5,100,'Viewer')+ln('M170 35V60')+bx(105,60,130,'1 Offset','--g1')+bx(105,90,130,'2 Contrast/Pivot','--g3')+bx(105,120,130,'3 Temp/Tint','--g4'))],
5:['Mixing targets on the meter (dB)',svg(170,'Maximum 0, dialogue around minus 12, effects minus 10 to minus 30, music minus 20 to minus 30',[['0','maximum level',10,'--g4'],['-12','dialogue, on average',50,'--g3'],['-10 / -30','sound effects',90,'--g2'],['-20 / -30','music',130,'--g1']].map(a=>'<text x="78" y="'+(a[2]+19)+'" text-anchor="end">'+a[0]+'</text>'+bx(90,a[2],200,a[1],a[3])).join(''))],
6:['Export chain',svg(180,'Timeline to render queue to file to check',['Timeline','Deliver settings','Render Queue','MP4 file','Watch and check'].map((s,i)=>bx(90,5+i*36,160,s,COL[i%4])+(i?ln('M170 '+(i*36-1)+'v6'):'')).join(''))]};
const CARDS={
1:[['What does a project keep?','Links to your media files and your edit decisions.'],['When do you set the timeline frame rate?','Before importing media.'],['Why 1/50 at 25 fps?','It is half the frame duration, and it spans two pulses of a 50 Hz lamp.']],
2:[['What is the Kuleshov effect?','The same shot reads differently depending on the shots around it.'],['Insert or Overwrite: which moves later clips?','Insert.'],['What does ripple delete do?','Removes and pulls the rest to close the gap.']],
3:[['What is the content curve?','The time a viewer needs to register the information in a shot.'],['Which trim keeps the total duration?','Roll.'],['Murch: what comes first?','Emotion, then story.']],
4:[['What comes before creative grading?','Balancing and shot matching.'],['What does the Parade show?','Red, green and blue separately.'],['What does Offset affect?','The whole picture evenly.']],
5:[['Around what level for dialogue?','An average of -12 dB on the meter.'],['Where does music sit?','Between -20 and -30 dB.'],['What is added value (Chion)?','The expressive and informative value a sound gives an image.']],
6:[['Does a .drp contain video?','No, only project metadata.'],['YouTube bitrate for 1080p, 24-30 fps?','8 Mbps.'],['Container and video codec?','MP4 and H.264.']]};
const card=(h,in_)=>'<div class="card">'+h+in_+'</div>';
const sl=(id,label,a,b,v,s)=>'<label>'+label+'<input data-s="'+id+'" type="range" min="'+a+'" max="'+b+'" value="'+v+'" step="'+(s||1)+'"></label>';
const out='<div data-o aria-live="polite"></div>';
const TOOLS={
1:['Frame rate simulator',card('<div data-tool="fps">',sl('f','Clip frame rate (timeline is 25)',25,50,30)+out+'</div>')],
2:['Edit simulator',card('<div data-tool="edit">','<div class="mute">Playhead is in the middle of clip B. Try each command.</div>'+out+'<div class="row">'+['Insert','Overwrite','Append','Delete','Ripple Delete','Reset'].map(x=>'<button data-a="'+x+'">'+x+'</button>').join('')+'</div></div>')],
3:['Trim simulator',card('<div data-tool="trim">','<div class="row"><button data-a="ripple" aria-pressed="true">Ripple</button><button data-a="roll" aria-pressed="false">Roll</button></div>'+sl('x','Move the end of clip A (frames)',-50,50,0)+out+'</div>')],
4:['Waveform simulator',card('<div data-tool="wave">',sl('o','Offset',-30,30,0)+sl('c','Contrast %',50,180,100)+'<canvas width="300" height="160" style="width:100%;background:#111;border-radius:6px" role="img" aria-label="Simulated waveform of a dark to bright ramp"></canvas>'+out+'</div>')],
5:['Level meter',card('<div data-tool="db">',sl('d','Peak level (dBFS)',-40,6,-12)+out+'</div>')],
6:['File size and upload time',card('<div data-tool="size">',sl('s','Video length (seconds)',10,600,30,10)+sl('b','Bitrate (Mb/s)',8,80,40)+sl('u','Your upload speed (Mb/s)',1,100,10)+out+'</div>')]};
function initTools(root){
 root.querySelectorAll('[data-tool]').forEach(t=>{
  const k=t.dataset.tool,o=t.querySelector('[data-o]'),v=n=>+t.querySelector('[data-s="'+n+'"]').value;
  const tl=a=>'<div class="tl">'+a.map(c=>'<span class="'+(c[0]?'':'g')+'" style="flex:'+c[1]+'">'+(c[0]||'gap')+'</span>').join('')+'</div>';
  let mode='ripple',seq,f;
  if(k==='fps')f=()=>{const n=v('f'),d=n-25;let h='<div class="fr">';for(let i=0;i<n;i++){const x=Math.floor((i+1)*d/n)>Math.floor(i*d/n);h+='<i class="'+(x?'x':'')+'">'+(i+1)+'</i>'}o.innerHTML=h+'</div><p>One second of a '+n+' fps clip: <b>'+d+' frames skipped</b> (red). '+(d===0?'Every frame has its place.':d===25?'Every other frame goes, a regular pattern.':'The frames with no place are spread unevenly.')+'</p>'};
  if(k==='edit'){const base=()=>[['A',4],['B',4],['C',4]];seq=base();f=a=>{if(a==='Reset')seq=base();else if(a==='Append')seq.push(['X',3]);else if(a){const i=seq.findIndex(c=>c[0]==='B');
     if(i>=0){if(a==='Insert')seq.splice(i,1,['B',2],['X',3],['B',2]);if(a==='Overwrite')seq.splice(i,2,...[['B',2],['X',3],...(seq[i+1]?[[seq[i+1][0],Math.max(1,seq[i+1][1]-1)]]:[])]);if(a==='Delete')seq[i]=['',seq[i][1]];if(a==='Ripple Delete')seq.splice(i,1)}}
     o.innerHTML=tl(seq)+'<div class="mute">Total length: '+seq.reduce((s,c)=>s+c[1],0)+' units'+(seq.some(c=>c[0]==='B')?'':' · B is gone: press Reset')+'</div>'};}
  if(k==='trim')f=a=>{if(a){mode=a;t.querySelectorAll('[data-a]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a===mode));t.querySelectorAll('[data-a]').forEach(b=>b.className=b.dataset.a===mode?'pri':'')}const x=v('x'),A=100+x,B=mode==='roll'?100-x:100;o.innerHTML=tl([['A '+A,A],['B '+B,B]])+'<p>'+mode.toUpperCase()+': total <b>'+(A+B)+' frames</b> ('+((A+B)/25).toFixed(2)+' s at 25 fps)</p>'};
  if(k==='wave')f=()=>{const off=v('o')/100,c=v('c')/100,g=t.querySelector('canvas').getContext('2d');g.clearRect(0,0,300,160);let lo=0,hi=0;for(let x=0;x<300;x++){const y=(.15+.7*x/300+off-.435)*c+.435;if(y<=0)lo++;if(y>=1)hi++;g.fillStyle=y<=0||y>=1?'#ef6a5a':'#8fe08f';g.fillRect(x,156-Math.max(0,Math.min(1,y))*152,1,3)}o.innerHTML='<p>'+(hi||lo?'<b>Clipping:</b> '+(hi?'highlights ':'')+(lo?'shadows':'')+' (red). That detail is lost on export.':'No clipping: all the detail is kept.')+'</p>'};
  if(k==='db')f=()=>{const d=v('d'),amp=Math.pow(10,d/20)*100,fit=[];if(d>=-14&&d<=-10)fit.push('dialogue');if(d>=-30&&d<=-10)fit.push('sound effects');if(d>=-30&&d<=-20)fit.push('music');o.innerHTML='<div class="prog"><i style="width:'+Math.max(0,Math.min(100,(d+40)/40*100))+'%;background:var('+(d>0?'--g4':d>-10?'--g3':'--g2')+')"></i></div><p><b>'+d+' dB</b> · '+Math.round(amp)+'% of the maximum amplitude<br>'+(d>0?'Above the maximum level.':fit.length?'Within the guide\'s range for: '+fit.join(', ')+'.':d>-10?'Higher than the guide\'s targets.':'Lower than the guide\'s targets.')+'</p>'};
  if(k==='size')f=()=>{const s=v('s'),b=v('b'),u=v('u'),mb=b*s/8;o.innerHTML='<p>Length '+s+' s · '+b+' Mb/s · upload '+u+' Mb/s<br><span class="big">about '+Math.round(mb)+' MB</span><br>Upload: about '+Math.ceil(b*s/u)+' s</p>'};
  t.oninput=()=>f();t.onclick=e=>{const b=e.target.closest('[data-a]');if(b)f(b.dataset.a)};f(k==='trim'?'ripple':undefined);
 });
 root.querySelectorAll('[data-cards]').forEach(b=>{const list=CARDS[b.dataset.cards];let i=0,back=false;const show=()=>b.innerHTML='<span class="mute">Card '+(i+1)+' of '+list.length+' · '+(back?'answer (tap for next)':'question (tap to flip)')+'</span><br><b>'+list[i][back?1:0]+'</b>';b.onclick=()=>{if(back)i=(i+1)%list.length;back=!back;show()};show()});
}
const extras=d=>'<h3>Mind map</h3>'+mind(MAPS[d])+'<h3>Diagram: '+DIA[d][0]+'</h3>'+DIA[d][1]+'<h3>Tool: '+TOOLS[d][0]+'</h3>'+TOOLS[d][1]+'<h3>Flashcards</h3><button class="fc" data-cards="'+d+'"></button>';
const baseBody=body;
body=(w,d)=>baseBody(w,d)+(w===1?extras(d):'');
const courseMap=['The course',GIRI.map(g=>[g[2].split(' · ')[1],['Weeks '+g[0]+'–'+g[1],...P.slice(g[0]-1,g[1]).filter(Boolean).slice(0,4).map(p=>p[0])]])];
function toolsPage(){return '<h2>Study tools</h2><h3>Course mind map</h3>'+mind(courseMap)+[1,2,3,4,5,6].map(d=>'<details class="wk" style="--c:var('+COL[(d-1)%4]+')"><summary>Day '+d+' · '+W[0][d-1]+'</summary><div style="padding:0 12px 12px">'+extras(d)+'</div></details>').join('')}
