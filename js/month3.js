// Month 3 (W09-W13): weekly briefs, diagnostic cards, lab and month map.
Object.assign(ID,{vpp:'Video Production Handbook',bib:'Video Production Handbook',loc:'Video Production Handbook',brk:'Videomaker',cnt:'Videomaker',lei:'University of Leicester',unc:'UNC Libraries',abb:'Abbott, Understanding Sound',rm18b:'BM Reference Manual 18, ch. 18',rm19:'BM Reference Manual 18, ch. 19',rm41:'BM Reference Manual 18, ch. 41',rm42:'BM Reference Manual 18, ch. 42',rm43:'BM Reference Manual 18, ch. 43',std:'BM Studio features 18.5',rm18r:'BM Reference Manual 18, ch. 18',rm22:'BM Reference Manual 18, ch. 22',rm23:'BM Reference Manual 18, ch. 23',rm34:'BM Reference Manual 18, ch. 34',rm36:'BM Reference Manual 18, ch. 36',rm38:'BM Reference Manual 18, ch. 38',rm39:'BM Reference Manual 18, ch. 39',rm40:'BM Reference Manual 18, ch. 40',rm37:'BM Reference Manual 18, ch. 37',rm46:'BM Reference Manual 18, ch. 46',rm47:'BM Reference Manual 18, ch. 47',rm50:'BM Reference Manual 18, ch. 50',rm51:'BM Reference Manual 18, ch. 51',rm53:'BM Reference Manual 18, ch. 53',rm149:'BM Reference Manual 18, ch. 149',rm164:'BM Reference Manual 18, ch. 164',rm02c:'BM Reference Manual 18, ch. 2',rm04c:'BM Reference Manual 18, ch. 4',rm16c:'BM Reference Manual 18, ch. 16',rm29:'BM Reference Manual 18, ch. 29',rm31:'BM Reference Manual 18, ch. 31',rm32:'BM Reference Manual 18, ch. 32',rm48:'BM Reference Manual 18, ch. 48'});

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
 brief:[['40 min','Shoot the two-angle scene, or take it from week 9'],['60 min','Multicam, takes and assembly'],['20 min','Watch once, five notes, export']]},
11:{genre:'Every way to put a clip on the timeline',it:'tutti i modi di montare una clip in timeline',neu:'place on top, shuffle, three and four point edits, track controls, Edit Index, relinking',old:'insert, overwrite, append, markers, linked selection',
 pre:'A first assembly of the story (week 10) and your list of notes.',
 theory:['An insert ripples the timeline, an overwrite does not.'+ver('rm39','Insert and overwrite'),
  'Three In and Out points are enough: the fourth is computed.'+ver('rm39','Three-point editing'),
  'Auto Select and Lock decide which tracks a command changes.'+ver('rm36','Auto Select, locks'),
  'A project links to files: moved files are relinked, not imported again.'+ver('rm18r','Relinking media')],
 ceil:['Changing the speed with Fit to Fill adds no new pictures: the file has the frames it has.'+unv('source on retiming limits of 25 fps 8-bit footage'),
  'Scene cut detection on the timeline is a Studio function: use the Media page version.'+ver('rm23','Scene detection')],
 drill:'Hide the toolbar buttons from yourself: do ten edits using only the keyboard, naming each one aloud before you press.',
 days:['Destination controls, insert, overwrite, append, place on top, shuffle.','Three and four point edits, replace, fit to fill.','Tracks, Auto Select, locks, linked selection.','Markers, Match Frame, Edit Index.','Relinking, clip attributes, scene detection.'],
 brief:[['30 min','Read the marker list and plan one edit for each problem'],['70 min','Re-edit the scene on assembly_v2'],['20 min','Check tracks and sync, export, write the list']]},
12:{genre:'Shaping the picture on the Edit page',it:'trasformare l’immagine nella pagina Edit',neu:'transitions, transform and crop, composite modes, speed, keyframes, adjustment clip',old:'three-point editing, shot size, 30 degree rule, 50 fps',
 pre:'A cut of the scene that works without any effect (week 11).',
 theory:['A transition needs handles: spare picture beyond the cut.'+ver('rm47','Using transitions'),
  'A composite mode is a sum of pixel values, with black 0 and white 1.'+ver('rm50','Composite modes'),
  'Transforms start from the source resolution, so a 4K clip has room on a full HD timeline.'+ver('rm50','Resolution independence'),
  'Two keyframes define a movement and the software computes the frames between.'+ver('rm53','Keyframing')],
 ceil:['Enlarging past the source pixels softens the picture, and the compression faults of the 8-bit file are enlarged with it.'+unv('source on enlargement of compressed 8-bit footage'),
  'Frame Blend and Optical Flow create pictures the camera never recorded: check moving edges.'+ver('rm51','Retime Process')],
 drill:'Without notes, on one ten second shot: an eased push to 1.2, half speed in the middle, a dissolve into the next shot. Then remove everything with the reset buttons.',
 days:['Add, align and adjust transitions.','Reframe, crop and Dynamic Zoom.','Opacity, composite modes, split screen.','Constant and variable speed.','Keyframes and easing.'],
 brief:[['30 min','Plan a 30 to 45 second sequence with one reason for each effect'],['70 min','Build it on a copy of your timeline'],['20 min','Export, screenshot, write the reasons']]},
13:{genre:'Organising and locking the cut',it:'organizzare e chiudere il montaggio',neu:'compound and nested timelines, versions and backups, title controls and safe areas, stills, Cut page trimming, Quick Export, layouts and shortcuts, picture lock',old:'titles, Source Tape, Take Selector, archive, Rule of Six',
 pre:'The scene re-edited in week 11 and shaped in week 12.',
 theory:['A nested timeline is edited once and used elsewhere, but its block does not change length by itself.'+ver('rm42','Nested timelines'),
  'Live Save keeps the present state, backups keep earlier states.'+ver('rm04c','Project Save and Load'),
  'The standard title safe area is the inner 80 per cent of the frame.'+ver('rm48','Safe areas'),
  'After picture lock no more editorial changes are made: color and sound are built on it.'],
 ceil:['A new export never adds quality to 8-bit Rec.709 footage, it can only keep or lose it.'+unv('source on re-encoding 8-bit footage'),
  'Smooth Cut invents in-between pictures: check faces and hands frame by frame.'+ver('rm31','Adding Smooth Cuts')],
 drill:'Without the mouse: set In and Out, make three edits, add a marker, a transition and a version of the timeline. Note where you had to reach for the mouse.',
 days:['Compound clips and nested timelines.','Versions, backups and comparison.','Titles, safe areas, generators, stills.','Cut page trimming, Smooth Cut, Quick Export.','Layouts, preferences, shortcuts, variables.'],
 brief:[['30 min','Three viewing passes with notes'],['60 min','Last corrections and titles'],['30 min','Lock, export, archive, send']]}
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
[10,'The phone angle drifts out of sync towards the end.','The phone did not keep a steady frame rate.','Cut the take into pieces and sync each one.','U'],
[11,'After an insert, a cut no longer falls on the music.','The music started before the edit point and did not ripple.','Use Overwrite, or move the music and check the cuts again.','V:rm39'],
[11,'The new clip went on the wrong track.','The destination control was on another track.','Set the orange control before the edit.','V:rm39'],
[11,'A ripple delete removed part of the music.','The music track had Auto Select on.','Undo, turn Auto Select off or lock the track.','V:rm36'],
[11,'A red number appears on a clip.','Picture and sound of that clip are out of sync.','Right click the number: Slip into place or Move into place.','V:rm36'],
[11,'The clips show Media Offline.','The files were moved or renamed after import.','Relink Selected Clips, choosing the new folder.','V:rm18r'],
[12,'Resolve will not add a transition.','No handles: the clip is used up to its end.','Trim the clips, change the alignment or shorten it.','V:rm47'],
[12,'The picture turns soft after reframing.','The zoom goes beyond the source pixels.','Lower the zoom, or use a 4K source.','V:rm50'],
[12,'Faces look wide or thin.','Zoom X and Y were unlinked.','Reset the zoom and keep the two linked.','V:rm50'],
[12,'After a speed change the sound is gone.','Variable speed mutes the audio of the clip.','Plan new sound, or use a constant speed.','V:rm51'],
[12,'The slow motion moves in steps.','Frames are repeated.','Shoot at 50 fps, or try Optical Flow and check it.','V:rm51'],
[12,'Every change you make creates a movement.','The setting already has a keyframe, so each new value adds another.','Reset that setting and set the keyframes again.','V:rm53'],
[12,'A watermark appears in the export.','A Studio effect is on a clip or on an adjustment clip.','Find it and remove it.','V:std'],
[13,'The master timeline shows black inside a scene.','Clips were removed or shortened in the nested timeline.','Shorten the block in the master.','V:rm42'],
[13,'A shortcut does nothing, or does something else.','Another panel has focus.','Click the right panel. Turn on the focus indicator.','V:rm02c'],
[13,'You restored a backup and your timeline did not change.','A backup returns as a new timeline.','Look in the Media Pool for the name ending in Backup.','V:rm34'],
[13,'A title is cut at the edge on the phone.','The text is outside the title safe area.','Show the safe areas and move the text inside.','V:rm48'],
[13,'The logo sits in a white box.','The image format has no transparency.','Use a PNG with transparency.','V:rm48'],
[13,'Smooth Cut deforms the face.','The two frames are too different or the transition is too long.','Use 2 to 6 frames, or cover with B-roll.','V:rm31'],
[13,'Quick Export gave only a short piece.','In and Out points were set on the timeline.','Clear them and export again.','V:rm32']);

const theory3=w=>{const x=M3[w];return '<p><b>Genre:</b> '+x.genre+' <span class="mute">('+x.it+')</span></p><p><b>Prerequisites (prerequisiti):</b> '+x.pre+'</p><h3>Core theory and causal logic</h3>'+ul(x.theory)+'<h3>Rec.709 8-bit ceiling (limite)</h3>'+ul(x.ceil)+'<h3>Stress drill (esercizio di recupero)</h3><p>'+x.drill+'</p>'};
const brief3=w=>'<h3>Day 6 work plan (120 min)</h3>'+t(['Time','What'],M3[w].brief);
const weeks3=()=>Object.keys(M3).map(Number);
const inMonth3=w=>w>=9&&w<=13;

const month3Html=()=>'<details class="wk" id="m3" style="--c:var(--g3)"><summary>Month 3 map (mappa del mese 3)</summary><div style="padding:0 12px 12px">'
 +'<pre class="graph">W09  plan → shoot → catalog\n └► W10  two angles → takes → first assembly\n     └► W11  every edit type → tracks → relink → re-edit\n         └► W12  transitions → framing → layers → speed → keyframes\n             └► W13  containers → versions → text → picture lock</pre>'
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
