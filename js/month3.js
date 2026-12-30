// Month 3 (W09-W13): weekly briefs, diagnostic cards, lab and month map.
Object.assign(ID,{vpp:'Video Production Handbook',bib:'Video Production Handbook',loc:'Video Production Handbook',brk:'Videomaker',cnt:'Videomaker',lei:'University of Leicester',unc:'UNC Libraries',abb:'Abbott, Understanding Sound',rm18b:'BM Reference Manual 18, ch. 18',rm19:'BM Reference Manual 18, ch. 19',rm41:'BM Reference Manual 18, ch. 41',rm42:'BM Reference Manual 18, ch. 42',rm43:'BM Reference Manual 18, ch. 43',std:'BM Studio features 18.5'});

const M3={
9:{genre:'Two-minute story: plan and shoot',it:'storia di due minuti: pianificare e girare',neu:'breakdown, shot list, continuity, schedule, location sound',old:'180 degree rule, metadata, room tone',
 pre:'Month 2 finished. One helper, one or two places, the camera, the phone as a recorder.',
 theory:['A shot list and an ordered schedule make production efficient.'+ver('vpp','4.1'),
  'A script breakdown lists what each scene needs.'+ver('brk','breakdown'),
  'Continuity has five related types.'+ver('cnt','five types'),
  'Doubling the distance cuts the sound intensity by four in free space.'+ver('abb','6.6')],
 ceil:['A mixed light that changes between two takes cannot always be matched in an 8-bit file: shoot the shots of one scene close together in time.'+unv('source on matching changing daylight in 8-bit footage'),
  'A voice recorded far away keeps the room in it.'+ver('lei','audio recording')],
 drill:'Give your shot list to your helper and ask them to say what they will see. Fix every line they cannot picture.',
 days:['Story, breakdown and shot list.','Continuity log and line of action.','Microphone distance test.','Shooting plan and call sheet.','Catalog test clips with scene, shot and take.'],
 brief:[['30 min','Set up the first group of shots, test sound'],['70 min','Record in the planned order, with room tone'],['20 min','Copy the card twice, import and catalog']]},
10:{genre:'First assembly of the story',it:'primo montaggio della storia',neu:'multicam, Dynamic Trim, Take Selector',old:'ripple, roll, slip, slide, J K L, waveform sync, 30 degree rule',
 pre:'Week 9 finished: material cataloged. Camera and phone for the two-angle scene.',
 theory:['A multicam clip stacks angles so that you can switch between them.'+ver('rm41','Multicam editing'),
  'Angles can be aligned by sound, timecode or In and Out points.'+ver('rm41','Angle Sync'),
  'Dynamic Trim uses J K L to trim during playback.'+ver('rm43','Dynamic trimming'),
  'A Take Selector holds several takes in one place of the timeline.'+ver('rm42','Take Selectors')],
 ceil:['Two different cameras will not match perfectly: grade each angle and accept a small difference.'+unv('source on matching phone and mirrorless footage'),
  'Creating multicam clips does not need Studio.'+ver('std','feature list')],
 drill:'Cut one scene live, delete everything, and cut it again an hour later. Compare the two versions.',
 days:['Create and check a multicam clip.','Switch angles live, then trim.','Dynamic Trim on five cuts.','Three takes in a Take Selector.','Two devices, one scene.'],
 brief:[['40 min','Shoot the two-angle scene, or take it from week 9'],['60 min','Multicam, takes and assembly'],['20 min','Watch once, five notes, export']]}
};

DIAG.push(
[9,'A cup is full in one shot and empty in the next.','Continuity of objects was not written down.','Photograph the set before each angle.','V:cnt'],
[9,'A person walking right walks left after the cut.','The camera crossed the line of action.','Keep all positions on one side of the line.','V:cnt'],
[9,'The voice is far and the room is loud.','The microphone was too far from the mouth.','Bring the recorder closer, just out of frame.','V:abb'],
[9,'You cannot find the good take.','No scene, shot and take on the clips.','Fill the fields and make Smart Bins.','V:rm19'],
[9,'The day ends and half the shots are missing.','Too many setups for the time.','Group by setup and estimate before shooting.','V:vpp'],
[10,'The two angles are a few frames apart.','The automatic sync missed.','Open the multicam clip in a timeline and nudge one angle on the clap.','V:rm41'],
[10,'You switched angle and got an extra cut.','You clicked instead of Option-clicking.','Delete the cut, then Option-click to switch only.','V:rm41'],
[10,'J and L no longer play the timeline, they move a cut.','Dynamic Trim mode is on.','Press W to leave it.','V:rm43'],
[10,'Choosing a longer take covers the next shot.','Ripple Take is off.','Turn on Ripple Take in the Take Selector.','V:rm42'],
[10,'The phone angle drifts out of sync towards the end.','The phone did not keep a steady frame rate.','Cut the take into pieces and sync each one.','U']);

const theory3=w=>{const x=M3[w];return '<p><b>Genre:</b> '+x.genre+' <span class="mute">('+x.it+')</span></p><p><b>Prerequisites (prerequisiti):</b> '+x.pre+'</p><h3>Core theory and causal logic</h3>'+ul(x.theory)+'<h3>Rec.709 8-bit ceiling (limite)</h3>'+ul(x.ceil)+'<h3>Stress drill (esercizio di recupero)</h3><p>'+x.drill+'</p>'};
const brief3=w=>'<h3>Day 6 work plan (120 min)</h3>'+t(['Time','What'],M3[w].brief);
const weeks3=()=>Object.keys(M3).map(Number);
const inMonth3=w=>w>=9&&w<=13;

const month3Html=()=>'<details class="wk" id="m3" style="--c:var(--g3)"><summary>Month 3 map (mappa del mese 3)</summary><div style="padding:0 12px 12px">'
 +'<pre class="graph">W09  plan → shoot → catalog\n └► W10  two angles → takes → first assembly</pre>'
 +t(['Week','Genre','New','Reused'],weeks3().map(w=>[num3(w),M3[w].genre,M3[w].neu,M3[w].old]))
 +weeks3().map(w=>'<details class="wk" style="--c:var('+COL[(w-1)%4]+')"><summary>Week '+w+' · '+M3[w].genre+'</summary><div style="padding:0 12px 12px">'+theory3(w)+'<h3>Days 1-5</h3>'+ol(M3[w].days)+brief3(w)+'</div></details>').join('')
 +'</div></details>';
function num3(w){return 'W'+String(w).padStart(2,'0')}

{
 const inner=body;
 body=(w,d)=>{
  let h=inner(w,d);
  if(M3[w]){
   if(d===1)h='<details class="wk"><summary>Week '+w+' overview: genre, prerequisites, limits, drill</summary><div style="padding:0 12px 12px">'+theory3(w)+'</div></details>'+h;
   if(d===6)h=brief3(w)+h;
  }
  return h;
 };
}

{
 const inner=render;
 let openMap=false;
 render=()=>{
  const old=document.getElementById('m3');
  if(old)openMap=old.open;
  inner();
  if(!open&&view==='plan'){$('m2').insertAdjacentHTML('afterend',month3Html());$('m3').open=openMap}
 };
}

{
 const page=toolsPage;
 const lab3=()=>'<h2>Month 3 lab and tools</h2><details class="wk" style="--c:var(--g3)"><summary>Diagnostic cards</summary><div style="padding:0 12px">'+LAB.diag(-3)+'</div></details>';
 toolsPage=()=>page()+lab3()+FULL.filter(f=>inMonth3(f[0])).map(([w,d,tl])=>'<details class="wk"><summary>Day '+num(w,d)+': '+tl[0]+'</summary><div style="padding:0 12px 12px">'+tl[1]+'</div></details>').join('');
}
