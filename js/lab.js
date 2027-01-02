// Month 1 lab. All pictures are synthetic study material, not camera footage.
const labCard=(k,title,h,extra)=>'<div class="card" data-lab="'+k+'"'+(extra||'')+'><b>'+title+'</b>'+h+'</div>';
const range=(n,label,a,b,v,step)=>'<label>'+label+' <b data-v="'+n+'"></b><input type="range" data-s="'+n+'" min="'+a+'" max="'+b+'" value="'+v+'" step="'+(step||1)+'"></label>';
const pick=(n,label,opts)=>'<label>'+label+' <select data-s="'+n+'">'+opts.map(o=>'<option value="'+o[0]+'">'+o[1]+'</option>').join('')+'</select></label>';
const cv=(n,w,h,label)=>'<canvas class="scope" data-c="'+n+'" width="'+w+'" height="'+h+'" role="img" aria-label="'+label+'"></canvas>';
const model=s=>'<p class="mute">Simplified model: '+s+'</p>';

// Diagnostic cards: [week, symptom, cause, fix, status]
const DIAG=[
[1,'The picture jumps at the cut.','Two shots of the same subject from almost the same angle.','Change the angle by 30° or more, or cut to a different subject.','V:pur'],
[1,'Movement stutters in the timeline.','Clip frame rate and timeline frame rate do not match.','Decide the timeline frame rate before importing media.','V:fio'],
[1,'“Media Offline” appears.','The project only links to files, and the files were moved or renamed.','Keep files where you imported them from. If they were moved, use Relink Selected Clips and choose the new folder (day 65).','V:rm18r'],
[1,'The voice is hard to hear.','Dialogue level too low.','Aim for dialogue around -12 dB on the meter.','V:bm'],
[1,'A white wall is flat white and stays flat when darkened.','Clipped at capture: the file holds no detail there.','Expose again on set. Grading cannot bring it back.','V:bm'],
[2,'A sound feels detached from the action.','The sound does not match what the viewer sees.','Replace or add a sound that fits the movement, then compare.','U'],
[2,'A dark close-up is grainy after brightening.','Noise is brightened together with the picture.','Add light on set. Image noise reduction is [STUDIO-ONLY] (Colorist Guide 20, Lesson 8).','U'],
[2,'Your .drp opens without any video elsewhere.','A .drp holds project data only.','Copy the media too, or make a project archive (.dra).','V:bm'],
[3,'You cannot find a clip you know you have.','No metadata or keywords to search by.','Add keywords at import, then use bins built on them.','V:bm'],
[3,'One side of the product has a different color.','Two light colors on the same object.','Use one light color and block the other.','U'],
[4,'Two people do not seem to look at each other.','The camera crossed to the other side of the action.','Keep every angle on the same side.','V:pur'],
[4,'The dialogue cuts feel mechanical.','Sound and picture always change at the same instant.','Use J-cuts and L-cuts.','V:osu'],
[4,'You want a better reaction without moving the cut.','The wrong part of the take is showing.','Slip the clip: same position, same duration.','V:bm']];
const stamp=s=>s==='U'?'<span class="st u">UNVERIFIED</span>':'<a class="st" href="'+SR[s.slice(2)][1]+'" target="_blank" rel="noopener">'+ID[s.slice(2)]+' · VERIFIED</a>';

const CHECKS={
1:['Frame rate set before import','Up to 3 pickups shot','Two cuts on action','Every clip balanced against the wide shot','Dialogue around -12 dB','coffee_v02 watched from start to end'],
2:['8 close-ups shot, focus checked at full size','Sounds added for each visible action','Exported and watched','.drp saved'],
3:['One color of light on the product','Edited inside the new template','30 clips have metadata','Template saved'],
4:['Every angle on the same side of the action','At least one J-cut and one L-cut','Both faces balanced','Look applied after balance','Exported and watched']};

const LAB={
scope:()=>labCard('scope','Scopes: what the file keeps (8-bit)',
 '<p class="mute">First set the “camera”, which writes the 8-bit file. Then grade that file.</p>'
 +range('exp','Camera: exposure (stops)',-3,2,0,0.25)+range('cast','Camera: warm (+) or cool (-) white balance',-100,100,0,5)
 +range('off','Grade: offset',-60,60,0)+range('con','Grade: contrast %',50,200,100,5)+range('piv','Grade: pivot %',20,80,45)+range('tmp','Grade: temperature',-40,40,0)
 +'<div class="row"><button data-a="reset">Reset</button></div>'
 +cv('img',256,96,'Test picture with gradient and patches')+'<span class="mute">Waveform</span>'+cv('wave',256,128,'Waveform')+'<span class="mute">RGB parade</span>'+cv('par',258,128,'RGB parade')
 +'<div data-o aria-live="polite"></div>'+model('it shows clipping and missing levels. It does not reproduce the a6100 processing or Resolve maths.')),
noise:()=>labCard('noise','Light on set or brightening later?',
 range('light','Light on the subject (%)',10,100,35,5)+range('floor','Noise floor (8-bit steps)',1,8,3)
 +'<div class="pair"><div><span class="mute">Lit well on set</span>'+cv('a',128,80,'Well lit sample')+'</div><div><span class="mute">Dark, brightened later</span>'+cv('b',128,80,'Brightened sample')+'</div></div><div data-o aria-live="polite"></div>'
 +model('random noise of fixed size is added at capture, then the dark version is multiplied until it matches. It is not a measurement of your camera.')),
size:()=>labCard('size','Compression, file size and transfer time',
 pick('br','Bitrate',[[100,'100 Mb/s'],[60,'60 Mb/s'],[8,'8 Mb/s (1080p upload)']])+pick('fps','Frames per second',[[25,'25'],[50,'50']])+pick('bpp','Sampling used for the uncompressed figure',[[12,'8-bit 4:2:0'],[16,'8-bit 4:2:2'],[24,'8-bit 4:4:4']])
 +range('min','Length (minutes)',1,60,5)+range('net','Connection speed (Mb/s)',1,200,20)+'<div data-o aria-live="polite"></div>'
 +model('1920×1080 arithmetic only. Real files vary around the nominal bitrate and real connections are slower than advertised.')),
nodes:()=>labCard('nodes','Node map: balance, match, look',
 '<p class="mute">Tap a node to read it and switch it off or on. Clip A and clip B start different.</p><div class="nodes"><span>Camera file →</span><button data-n="0">01 BASE</button>→<button data-n="1">02 MATCH</button>→<button data-n="2">03 LOOK</button><span>→ Viewer and scopes</span></div>'
 +cv('sw',240,80,'Clip A and clip B side by side')+'<div data-o aria-live="polite"></div><h3>Audio signal map</h3>'+flow(['Clip','Track','Main output','Meter'])+'<p><span class="st u">UNVERIFIED · query: Fairlight signal flow, v20 guide</span></p>'),
diag:w=>labCard('diag','Diagnostic cards'+(w>0?' · week '+w:''),'<div data-o aria-live="polite"></div>',' data-week="'+(w||0)+'"'),
check:w=>labCard('check','Day 6 check · week '+w,CHECKS[w].map((x,i)=>'<label class="chk"><input type="checkbox" data-i="'+i+'"> '+x+'</label>').join('')+'<div data-o aria-live="polite"></div>',' data-week="'+w+'"')
};

const WIRE={'1-1':['size'],'1-4':['scope','nodes'],'1-6':['check1'],'2-4':['scope','noise'],'2-5':['size'],'2-6':['check2','noise'],'3-5':['size'],'3-6':['check3'],'4-6':['check4','scope']};
function labFor(w,d){
 if(!CHECKS[w]&&!DIAG.some(c=>c[0]===w))return '';
 const list=(WIRE[w+'-'+d]||[]).map(k=>k.startsWith('check')?LAB.check(w):LAB[k]());
 return '<h3>Lab for this day</h3>'+list.join('')+LAB.diag(w);
}
const labHtml=()=>'<h3>Month 1 lab</h3>'+[['Scopes',LAB.scope()],['Noise floor',LAB.noise()],['Compression and transfer time',LAB.size()],['Node and signal map',LAB.nodes()],['Diagnostic cards',LAB.diag(0)],['Day 6 checks',[1,2,3,4].map(LAB.check).join('')]].map(([n,h],i)=>'<details class="wk" style="--c:var('+['--g1','--g2','--g3','--g4'][i%4]+')"><summary>'+n+'</summary><div style="padding:0 12px">'+h+'</div></details>').join('');

const clamp=v=>v<0?0:v>255?255:Math.round(v);
function noiseAt(i){const x=Math.sin(i*12.9898)*43758.5453,y=Math.sin(i*78.233)*24634.6345;return Math.sqrt(-2*Math.log(x-Math.floor(x)+1e-9))*Math.cos(2*Math.PI*(y-Math.floor(y)))}
function paint(c,fn){const g=c.getContext('2d'),im=g.createImageData(c.width,c.height);for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){const p=fn(x,y),i=(y*c.width+x)*4;im.data[i]=p[0];im.data[i+1]=p[1];im.data[i+2]=p[2];im.data[i+3]=255}g.putImageData(im,0,0)}
// scene values: 1.0 is the brightest value the file can hold
function scene(x,y){
 if(y<48){const v=0.02+0.98*x/255;return[v,v,v]}
 return[[.03,.03,.03],[.18,.18,.18],[.45,.45,.45],[.72,.52,.42],[.9,.9,.9],[1.2,1.15,1]][Math.min(5,Math.floor(x/(256/6)))];
}

function initLab(root){
 root.querySelectorAll('[data-lab]').forEach(box=>{
  const kind=box.dataset.lab,o=box.querySelector('[data-o]'),el=n=>box.querySelector('[data-s="'+n+'"]'),v=n=>+el(n).value,can=n=>box.querySelector('[data-c="'+n+'"]');
  const show=()=>box.querySelectorAll('[data-v]').forEach(b=>b.textContent=el(b.dataset.v).value);
  let run;
  if(kind==='scope')run=()=>{
   const k=Math.pow(2,v('exp')),cast=v('cast')/400,off=v('off'),con=v('con')/100,piv=v('piv')*2.55,tmp=v('tmp');
   const file=[],out=[];let lostFile=0,lostOut=0;
   for(let y=0;y<96;y++)for(let x=0;x<256;x++){
    const s=scene(x,y),f=[clamp(s[0]*k*(1+cast)*255),clamp(s[1]*k*255),clamp(s[2]*k*(1-cast)*255)];
    const g=f.map((c,i)=>clamp((c+off-piv)*con+piv+(i===0?tmp:i===2?-tmp:0)));
    if(f.some(c=>c===0||c===255))lostFile++;if(g.some(c=>c===0||c===255))lostOut++;
    file.push(f);out.push(g);
   }
   paint(can('img'),(x,y)=>out[y*256+x]);
   const w=can('wave').getContext('2d'),p=can('par').getContext('2d');
   [w,p].forEach(g=>{g.clearRect(0,0,260,128);g.fillStyle='#555';[1,32,64,96,126].forEach(y=>g.fillRect(0,y,260,1))});
   const at=c=>126-c/255*125;
   w.fillStyle='rgba(143,224,143,.35)';
   out.forEach((c,i)=>w.fillRect(i%256,at(.2126*c[0]+.7152*c[1]+.0722*c[2]),1,1.5));
   ['rgba(255,100,90,.35)','rgba(100,230,120,.35)','rgba(110,160,255,.4)'].forEach((col,ch)=>{p.fillStyle=col;out.forEach((c,i)=>{if(i%3===0)p.fillRect(ch*86+(i%256)/3,at(c[ch]),1,1.5)})});
   const levels=a=>new Set(a.slice(0,256).map(c=>c[1])).size,n=out.length;
   o.innerHTML='<p>Pixels at 0 or 255 <b>in the file: '+Math.round(lostFile/n*100)+'%</b> · after grading: '+Math.round(lostOut/n*100)+'%<br>Different levels in the gradient: <b>'+levels(file)+' in the file</b>, '+levels(out)+' after grading.</p><p>Grading moves and stretches the levels that the file has. It cannot create new ones.</p>';
  };
  if(kind==='noise')run=()=>{
   const light=v('light')/100,n=v('floor');
   const base=(x,y)=>(x-40)*(x-40)+(y-40)*(y-40)<600?180:x>80&&x<112&&y>20&&y<60?70:110;
   paint(can('a'),(x,y)=>{const c=clamp(base(x,y)+noiseAt(y*128+x)*n);return[c,c,c]});
   paint(can('b'),(x,y)=>{const c=clamp(clamp(base(x,y)*light+noiseAt(y*128+x)*n)/light);return[c,c,c]});
   o.innerHTML='<p>Signal to noise on the gray area: <b>'+Math.round(110/n)+' : 1</b> lit well, <b>'+Math.round(110*light/n)+' : 1</b> when shot dark. Brightening multiplies the picture and the noise by '+(1/light).toFixed(1)+'.</p>';
  };
  if(kind==='size')run=()=>{
   const br=v('br'),fps=v('fps'),min=v('min'),net=v('net'),raw=1920*1080*v('bpp')*fps/1e6,mb=br*min*60/8,sec=br*min*60/net;
   o.innerHTML='<p><span class="big">'+(mb/1000).toFixed(2)+' GB</span><br>Transfer: about '+(sec<120?Math.ceil(sec)+' s':Math.ceil(sec/60)+' min')+'<br>Uncompressed would be '+Math.round(raw)+' Mb/s, so this is about <b>'+Math.round(raw/br)+' : 1</b> compression.</p>';
  };
  if(kind==='nodes'){
   const on=[true,true,true];let sel=0;
   const info=[['01 BASE','Brings each clip to a correct exposure and a neutral white. You judge it on the scopes.','V:cg20'],['02 MATCH','Makes clip B agree with clip A, so the cut does not show a color change.','V:cg20'],['03 LOOK','The creative style, applied after balance so that it lands the same way on every clip.','U']];
   const clips=[[[88,74,58],[150,112,88]],[[120,128,142],[176,150,140]]];
   run=()=>{
    const col=clips.map((c,i)=>c.map(px=>{let p=px.slice();
     if(on[0])p=i===0?[p[0]*1.22,p[1]*1.36,p[2]*1.62]:[p[0]*1.02,p[1]*.94,p[2]*.82];
     if(on[1]&&i===1)p=[p[0]*.9,p[1]*.86,p[2]*.84];
     if(on[2])p=[(p[0]-110)*1.2+118,(p[1]-110)*1.2+108,(p[2]-110)*1.2+100];
     return p.map(clamp)}));
    paint(can('sw'),(x,y)=>{const i=x<120?0:1,q=(x-i*120-60),r=y-40;return x===119||x===120?[0,0,0]:col[i][q*q+r*r<700?1:0]});
    box.querySelectorAll('[data-n]').forEach(b=>{b.classList.toggle('off',!on[+b.dataset.n]);b.setAttribute('aria-pressed',on[+b.dataset.n])});
    o.innerHTML='<p><b>'+info[sel][0]+'</b> ('+(on[sel]?'on':'off')+')<br>'+info[sel][1]+' '+stamp(info[sel][2])+'</p>';
   };
   box.onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;const n=+b.dataset.n;if(n===sel)on[n]=!on[n];else sel=n;run()};
   run();return;
  }
  if(kind==='diag'){
   const w=+box.dataset.week,all=DIAG.filter(c=>w>0?c[0]===w:w===-3?c[0]>8&&c[0]<=13:w<0?c[0]>4&&c[0]<=8:c[0]<=4);let queue=all.slice(),shown=false;
   const draw=()=>{
    if(!queue.length){o.innerHTML='<p>All '+all.length+' cards solved.</p><button data-a="again">Start again</button>';return}
    const c=queue[0];
    o.innerHTML='<p class="mute">'+queue.length+' left · week '+c[0]+'</p><p><b>Symptom (sintomo):</b> '+c[1]+'</p>'+(shown?'<p><b>Cause (causa):</b> '+c[2]+'<br><b>Fix (rimedio):</b> '+c[3]+' '+stamp(c[4])+'</p><div class="row"><button class="pri" data-a="ok">I had it right</button><button data-a="no">Show me again later</button></div>':'<p class="mute">Say the cause and the fix out loud first.</p><button data-a="show">Show answer</button>');
   };
   box.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
    if(a==='show')shown=true;else{shown=false;if(a==='ok')queue.shift();if(a==='no')queue.push(queue.shift());if(a==='again')queue=all.slice()}draw()};
   draw();return;
  }
  if(kind==='check'){
   const w=box.dataset.week,boxes=[...box.querySelectorAll('[data-i]')],done=S.check[w]||[];
   boxes.forEach((c,i)=>c.checked=!!done[i]);
   const draw=()=>{const n=boxes.filter(c=>c.checked).length;o.innerHTML='<p><b>'+n+' of '+boxes.length+'</b>'+(n===boxes.length?' · Ready to send for grading.':'')+'</p>'};
   box.onchange=()=>{S.check[w]=boxes.map(c=>c.checked);local();draw()};
   draw();return;
  }
  run=(f=>()=>{show();f()})(run);
  box.oninput=run;
  box.onclick=e=>{if(!e.target.closest('[data-a="reset"]'))return;box.querySelectorAll('input[type=range]').forEach(i=>i.value=i.defaultValue);run()};
  run();
 });
}

{
 const tools=initTools;
 initTools=root=>{tools(root);WEEK31.init(root);initLab(root)};
 const page=toolsPage;
 toolsPage=()=>'<h2>Study tools</h2>'+labHtml()+page().replace('<h2>Study tools</h2>','');
}
