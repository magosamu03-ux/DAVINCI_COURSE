// Month 2 (W05-W08): weekly briefs, diagnostic cards, day 6 checks and the month map.
Object.assign(ID,{rm4:'BM Reference Manual 18, ch. 4',rm10:'BM Reference Manual 18, ch. 10',syn:'BM Reference Manual 18.6, sync',brl:'Lumen Learning',ucl:'UCL handout',bbc:'BBC guidelines 2009',utx:'UT Austin wiki',vph:'Video Production Handbook'});

const M2={
5:{genre:'Self-interview with B-roll, about 1 min',it:'auto-intervista con B-roll',neu:'Cut page, synced sound, text on screen',old:'cutting, balance, voice level',
 pre:'Month 1 finished. Camera, tripod, phone as a recorder, a quiet room.',
 theory:['Source Tape shows every clip of a bin as one strip.'+ver('rm4','Source Tape'),
  'B-roll adds meaning to what is said.'+ver('brl','B-roll'),
  'A separate recording is matched by timecode or by waveform.'+ver('syn','Syncing audio'),
  'Subtitles: two short lines, on screen long enough to read.'+ver('ucl','handout')],
 ceil:['A face in front of a bright window forces a choice between a clipped background and a dark face, so change position before recording.'+unv('source on backlit subjects'),
  'Enlarging a shot (Close Up) loses detail.'+unv('how much enlargement a 4K file allows in this course')],
 drill:'Move the phone sound a few frames out of sync on purpose, listen, then repair it.',
 days:['Cut page and Source Tape with the week 1 clips.','B-roll over a short talk.','Record the voice separately and sync it.','Opening title and name line.','Subtitle 30 seconds by hand.'],
 brief:[['20 min','Set camera and phone, test the sound, write notes'],['40 min','Record the answers and at least six B-roll shots'],['60 min','Sync, cut, B-roll, title, subtitles, export']]},
6:{genre:'Five clips matched to one another',it:'uniformare 5 clip',neu:'scopes and primary controls',old:'balance before style',
 pre:'Week 5 finished. Five different light situations and one white sheet.',
 theory:['Scopes show the levels stored in the data.'+ver('rm10','Video scopes'),
  'Lift, Gamma, Gain and Offset move different tones.'+ver('cg20','Lesson 1'),
  'Contrast works around the pivot.'+ver('rm10','Contrast and Pivot'),
  'Matching can start from one hero shot.'+ver('cg20','Lesson 2')],
 ceil:['Detail clipped on set does not come back.'+ver('bm','§ n/r'),
  'Two clips lit with different colors of light may not match fully in an 8-bit file.'+unv('source on white balance correction limits for 8-bit files')],
 drill:'Make one shot darker and warmer with the controls, reset your eyes for a minute, then bring it back using only the scopes.',
 days:['Waveform and histogram on three clips.','Parade and vectorscope with a white sheet.','Balance with Lift, Gamma, Gain and Offset.','Contrast and pivot on three images.','Log wheels on highlights.'],
 brief:[['40 min','Shoot 5 clips in different light, white sheet in each setup'],['60 min','Balance the hero shot, match the other four'],['20 min','Export, watch, take screenshots of the parade']]}
};

DIAG.push(
[5,'The face jumps after you cut a stumble.','Two halves with the same framing are joined.','Cover the join with B-roll, or change the framing by 30° or more.','V:pur'],
[5,'Lips and voice do not match.','The separate recording is not aligned.','Sync by waveform and check on the clap.','V:syn'],
[5,'You hear the voice twice, like an echo.','Camera sound and phone sound play together, slightly apart.','Mute the camera track, or sync again.','U'],
[5,'A subtitle disappears before you can read it.','Too many words for the time.','Stay within about 140 words per minute.','V:bbc'],
[5,'You cannot create captions from the audio.','Automatic captions need Studio.','[STUDIO-ONLY] Type them by hand or import a .srt file.','V:utx'],
[6,'A white wall looks warm: red sits above blue on the parade.','A color cast.','Bring the levels of the three channels together.','V:rm10'],
[6,'The picture is grey and flat.','The trace reaches neither low nor high.','Set black with Lift and white with Gain.','V:rm10'],
[6,'Shadows lose detail when you add contrast.','The pivot is too high for a dark image.','Lower the pivot or the contrast.','V:rm10'],
[6,'Clips of one scene jump in color when played.','Each was balanced on its own.','Match all of them to one hero shot.','V:cg20'],
[6,'A log wheel barely changes anything.','The tones you want are outside its range.','Move Low Range or High Range.','V:rm10']);

Object.assign(CHECKS,{
5:['Camera sound left on','Clap recorded','Sound synced and checked on the lips','Jumps covered with B-roll','Title and subtitles readable','Dialogue around -12 dB','Exported and watched'],
6:['White sheet filmed in each light setup','Hero shot chosen and balanced first','Blacks and whites matched on the waveform','No cast on neutral things in the parade','Faces checked by eye','Five clips played in a row','Parade screenshots before and after']});

Object.assign(WIRE,{'5-6':['check5'],'6-1':['scope'],'6-2':['scope'],'6-3':['scope'],'6-4':['scope'],'6-6':['check6','nodes']});

const theory2=w=>{const x=M2[w];return '<p><b>Genre:</b> '+x.genre+' <span class="mute">('+x.it+')</span></p><p><b>Prerequisites (prerequisiti):</b> '+x.pre+'</p><h3>Core theory and causal logic</h3>'+ul(x.theory)+'<h3>Rec.709 8-bit ceiling (limite)</h3>'+ul(x.ceil)+'<h3>Error-driven diagnostic drill</h3><p>'+x.drill+'</p>'};
const brief2=w=>'<h3>Day 6 shoot brief (120 min)</h3>'+t(['Time','What'],M2[w].brief);
const weeks2=()=>Object.keys(M2).map(Number);

const month2Html=()=>'<details class="wk" id="m2" style="--c:var(--g2)"><summary>Month 2 map (mappa del mese 2)</summary><div style="padding:0 12px 12px">'
 +'<pre class="graph">W05  assemble fast → cover cuts → add words\n └► W06  measure → balance → match\n     └► W07  clean and level the voice\n         └► W08  manage files → export → compare</pre>'
 +t(['Week','Genre','New','Reused'],weeks2().map(w=>['W0'+w,M2[w].genre,M2[w].neu,M2[w].old]))
 +weeks2().map(w=>'<details class="wk" style="--c:var('+COL[(w-1)%4]+')"><summary>Week '+w+' · '+M2[w].genre+'</summary><div style="padding:0 12px 12px">'+theory2(w)+'<h3>Days 1-5</h3>'+ol(M2[w].days)+brief2(w)+'</div></details>').join('')
 +'</div></details>';

{
 const inner=body;
 body=(w,d)=>{
  let h=inner(w,d);
  if(M2[w]){
   if(d===1)h='<details class="wk"><summary>Week '+w+' overview: genre, prerequisites, limits, drill</summary><div style="padding:0 12px 12px">'+theory2(w)+'</div></details>'+h;
   if(d===6)h=brief2(w)+h;
  }
  return h;
 };
}

{
 const inner=render;
 let openMap=false;
 render=()=>{
  const old=document.getElementById('m2');
  if(old)openMap=old.open;
  inner();
  if(!open&&view==='plan'){$('m1').insertAdjacentHTML('afterend',month2Html());$('m2').open=openMap}
 };
}

{
 const page=toolsPage;
 const lab2=()=>'<h2>Month 2 lab and tools</h2>'+[['Diagnostic cards',LAB.diag(-2)],['Day 6 checks',weeks2().map(LAB.check).join('')]].map(([n,h],i)=>'<details class="wk" style="--c:var('+COL[i]+')"><summary>'+n+'</summary><div style="padding:0 12px">'+h+'</div></details>').join('');
 toolsPage=()=>page()+lab2()+FULL.filter(f=>f[0]>4).map(([w,d,tl])=>'<details class="wk"><summary>Day '+num(w,d)+': '+tl[0]+'</summary><div style="padding:0 12px 12px">'+tl[1]+'</div></details>').join('');
}
