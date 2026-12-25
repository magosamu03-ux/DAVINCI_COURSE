// Month 1 (W01-W04): causal dependency graph, genre matrix, weekly briefs.

const NOTES={
 10:'Second camera: your phone is fine.',
 12:'Added to this week: ACES color management. Day titles are unchanged.',
 18:'To adapt: you have a black cloth, not a green screen. To be decided in month 5.',
 22:'To adapt: you have a black cloth, not a green screen. To be decided in month 5.'
};

// Short source names used in the [source · section · status] tags
const ID={yl:'Yale editing guide',rm18:'BM Reference Manual 18, ch. 16',rm12:'BM Reference Manual 12, ch. 17',pb:'Frame.io 2023',pre:'Frame.io 2024',asc:'ASC Shot Craft',bm:'BM Beginner\'s Guide 17',cg20:'BM Colorist Guide 20',fio:'Frame.io 2019',sh:'Sharman, Editing',shs:'Sharman, Sound',chi:'Chion',pur:'Purdue notes',osu:'Ohio State textbook',mur:'Murch (summary)'};
const ver=(k,sec)=>' <a class="st" href="'+SR[k][1]+'" target="_blank" rel="noopener">'+ID[k]+' · '+sec+' · VERIFIED</a>';
const unv=q=>' <span class="st u">UNVERIFIED · query: '+q+'</span>';

const M1={
1:{genre:'Coffee montage, 30 s',it:'montaggio di un processo',neu:'the whole chain',old:'nothing yet',
 pre:'Resolve Free installed, Sony a6100, formatted card.',
 theory:['A project links to your media (collegamento, not a copy), so folders come before import.'+ver('bm','§ n/r'),
  'The timeline frame rate is locked after import, so set it first.'+ver('fio','part 1'),
  'The order of shots creates meaning (Kuleshov effect).'+ver('sh','Editing'),
  'Balance before style (prima bilanci, poi stilizzi).'+ver('cg20','Lesson 1')],
 ceil:['Clipped detail is lost, so expose correctly on set.'+ver('bm','§ n/r'),
  'How much correction 8-bit tolerates before banding.'+unv('Sony or Blackmagic statement on 8-bit grading latitude')],
 drill:'Make a jump cut from two near-identical angles, then fix it with a change of 30° or more.'+ver('pur','§ n/r'),
 days:['Shoot 10 clips, create bins, import.','First assembly, 45-60 s.','Trim to 30 s with two cuts on action.','Balance every clip against one wide shot.','Clean the sound, add music and fades (dialogue about -12 dB).'+ver('bm','§ n/r')],
 brief:[['20 min','Up to 3 pickup shots that the edit showed were missing'],['70 min','Fixes: cut, color, sound'],['30 min','Export coffee_v02 and watch it from start to end']]},
2:{genre:'Macro / SFX study, 30 s',it:'studio di dettagli e suoni',neu:'speed and backup',old:'the whole W01 chain',
 pre:'W01 exported.',
 theory:['Repeating the chain without help shows what you really know (course design choice, not a sourced claim).',
  'Sound adds value to the image (valore aggiunto).'+ver('chi','excerpt'),
  'Foley fills in sounds that are missing.'+ver('shs','Sound')],
 ceil:['Dark close-ups brightened in post show noise, so add light on set.'+unv('noise behaviour of the a6100'),
  'Image noise reduction needs Studio [STUDIO-ONLY]. Free workaround: more light and correct exposure.'+ver('cg20','Lesson 8, pp. 362-363'),
  '+4 and +10 close-up filters give very thin focus.'+ver('asc','diopters')],
 drill:'Play one pour muted, then with a wrong sound, then with the right one. Name what changes.',
 days:['Reorganize project and media; shoot 8 close-ups.','J-K-L editing.'+ver('bm','Lesson 4'),'Second edit from your own checklist.','Color review.','Backup and Export Project: a .drp holds project data, not media.'+ver('bm','§ n/r')],
 brief:[['40 min','Macro and SFX shoot (CPL, +4, PavoTube)'],['80 min','Edit, export, save the .drp']]},
3:{genre:'Product spot, 20 s',it:'spot di prodotto',neu:'cataloging and template',old:'chain and backup',
 pre:'W01 and W02 finished and backed up.',
 theory:['Cataloging (catalogazione) lets you find a shot by what it is.'+ver('bm','Lesson 3')+ver('rm18','Project Libraries')+ver('pb','Power Bins'),
  'A .dra archive includes the media, a .drp does not.'+ver('bm','§ n/r')],
 ceil:['Mixed light on a product is hard to separate later, so use one color of light.'+unv('source on mixed lighting'),
  'Variable ND and polarizer can shift color.'+unv('source on VND and CPL color shift')],
 drill:'Time yourself finding 5 specific clips, add metadata, then time it again.',
 days:['Project Manager and Project Libraries.','Project presets.','Metadata and keywords on the W01-W02 clips.','Smart Bins and Power Bins.','Catalog 30 clips (old ones plus product tests).'],
 brief:[['45 min','Product shoot (polyboards, PavoTube, CPL, RS3 Mini)'],['75 min','Edit inside your new template, then save the template']]},
4:{genre:'Two-person dialogue + look, 1 min',it:'dialogo a due e look',neu:'advanced trims',old:'cutting, balance, template',
 pre:'Cuts on action (W01), template (W03), a second person. Your low-cost microphone is fine for study.',
 theory:['J-cut and L-cut separate the sound cut from the picture cut.'+ver('osu','sound and editing'),
  'Ripple changes the total duration, Roll moves the cut point.'+ver('bm','§ n/r'),
  'Slip keeps position and duration.'+ver('bm','§ n/r'),
  'Slide keeps the clip content and length and moves it.'+ver('rm12','Slide'),
  'Stay on one side of the action.'+ver('pur','§ n/r'),
  'Murch ranks emotion first.'+ver('mur','Rule of Six, secondary summary')],
 ceil:['Two faces share one white balance, so light both in the same way.'+unv('source on white balance with two subjects'),
  'Room noise is hard to remove later.'+unv('free audio noise reduction options')],
 drill:'Shoot one reverse shot from the wrong side, then explain why the eyelines break.',
 days:['J-cuts and L-cuts.','Ripple and Roll.','Slip and Slide.','Cutting on action.','Shoot the two-person dialogue (30 min) and make a rough cut.'],
 brief:[['25 min','Up to 3 reshoots'],['95 min','Final cut, look, export']]}
};

const weekHead=w=>'<p><b>Genre:</b> '+M1[w].genre+' <span class="mute">('+M1[w].it+')</span></p>';
const weekTheory=w=>{const x=M1[w];return weekHead(w)+'<p><b>Prerequisites (prerequisiti):</b> '+x.pre+'</p><h3>Core theory and causal logic</h3>'+ul(x.theory)+'<h3>Rec.709 8-bit ceiling (limite)</h3>'+ul(x.ceil)+'<h3>Error-driven diagnostic drill</h3><p>'+x.drill+'</p>'};
const briefHtml=w=>'<h3>Day 6 shoot brief (120 min)</h3>'+t(['Time','What'],M1[w].brief);

const month1Html=()=>'<details class="wk" id="m1" style="--c:var(--g1)"><summary>Month 1 map (mappa del mese 1)</summary><div style="padding:0 12px 12px">'
 +'<pre class="graph">W01  import → cut → balance → mix → deliver\n └► W02  same chain, unaided + backup\n     └► W03  organize + reusable template\n         └► W04  cut for dialogue and sound</pre>'
 +t(['Week','Genre','New','Reused'],[1,2,3,4].map(w=>['W0'+w,M1[w].genre,M1[w].neu,M1[w].old]))
 +[1,2,3,4].map(w=>'<details class="wk" style="--c:var('+['--g1','--g2','--g3','--g4'][w-1]+')"><summary>Week '+w+' · '+M1[w].genre+'</summary><div style="padding:0 12px 12px">'+weekTheory(w)+'<h3>Days 1-5</h3>'+ol(M1[w].days)+briefHtml(w)+'</div></details>').join('')
 +'<h3>After month 1</h3>'+t(['Month','Focus'],[['2 (W05-08)','B-roll, scopes, voice, delivery'],['3 (W09-13)','production planning, multicam, color management, node tree'],['4 (W14-17)','qualifiers, looks, audio mix, two-minute story'],['5 (W18-22)','pre-production, shoot, narrative editing (W20), Fusion utility work, keying'],['6 (W23-26)','finishing, sound design, delivery, capstone']])
 +'</div></details>';

{
 const inner=body;
 body=(w,d)=>{
  let h;
  if(w>=2&&w<=4&&!L[w+'-'+d]){
   h='<div class="note">The full lesson for this day is not written yet. Below is the locked plan for the week.</div>'
    +(d<6?'<h3>Today\'s task</h3><p>'+M1[w].days[d-1]+'</p>':briefHtml(w))+weekTheory(w);
  }else{
   h=inner(w,d);
   if(w>=2&&w<=4){
    if(d===1)h='<details class="wk"><summary>Week '+w+' overview: genre, prerequisites, limits, drill</summary><div style="padding:0 12px 12px">'+weekTheory(w)+'</div></details>'+h;
    if(d===6)h=briefHtml(w)+h;
   }
   if(w===1&&d===6)h=briefHtml(1)+h;
   if(NOTES[w])h='<p class="note">'+NOTES[w]+'</p>'+h;
  }
  return h+labFor(w,d);
 };
}

{
 const inner=render;
 let openMap=false;
 render=()=>{
  const old=document.getElementById('m1');
  if(old)openMap=old.open;
  inner();
  if(!open&&view==='plan'){$('main').insertAdjacentHTML('afterbegin',month1Html());$('m1').open=openMap}
 };
}
